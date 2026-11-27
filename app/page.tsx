"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowClockwise, ArrowUpRight } from "@phosphor-icons/react";
import { HalftoneBackground } from "@/app/animation/halftone-bg";

// Mon 30 Nov 2026, 4:00 PM CAT (UTC+2)
const RELEASE = new Date("2026-11-30T16:00:00+02:00").getTime();

const pad = (n: number) => String(n).padStart(2, "0");

function useCountdown() {
	const [left, setLeft] = useState<number | null>(null);

	useEffect(() => {
		const tick = () => setLeft(Math.max(0, RELEASE - Date.now()));
		tick();
		const id = setInterval(tick, 1000);
		return () => clearInterval(id);
	}, []);

	if (left === null) {
		return {
			parts: [
				{ label: "Days", value: "--" },
				{ label: "Hours", value: "--" },
				{ label: "Mins", value: "--" },
				{ label: "Secs", value: "--" },
			],
			done: false,
		};
	}

	const s = Math.floor(left / 1000);
	const r = s % 86400;
	return {
		parts: [
			{ label: "Days", value: pad(Math.floor(s / 86400)) },
			{ label: "Hours", value: pad(Math.floor(r / 3600)) },
			{ label: "Mins", value: pad(Math.floor((r % 3600) / 60)) },
			{ label: "Secs", value: pad(r % 60) },
		],
		done: left === 0,
	};
}

export default function Page() {
	const { parts, done } = useCountdown();

	return (
		<div className="fixed inset-0 isolate flex flex-col overflow-hidden bg-background text-foreground lg:flex-row">
			{/* Left half: halftone */}
			<aside className="relative h-36 w-full shrink-0 overflow-hidden border-b border-border lg:h-full lg:w-1/2 lg:border-r lg:border-b-0">
				<HalftoneBackground />

				<div className="relative z-10 flex h-full flex-col justify-between p-6 lg:p-10">
					<div className="flex items-center gap-3">
						<Image
							src="https://github.com/ColbemLLC.png"
							alt="Colbe"
							width={36}
							height={36}
							unoptimized
							priority
							className="rounded-nav ring-1 ring-foreground/15"
						/>
						<span className="font-[family-name:var(--font-instrument-serif)] text-3xl leading-none">
							Colbe
						</span>
					</div>

					<div className="inline-flex w-fit items-center gap-2 rounded-full border border-foreground/15 bg-background/40 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase backdrop-blur-md">
						<span className="relative flex size-1.5">
							<span className="absolute inline-flex size-full animate-ping rounded-full bg-chart-4 opacity-75" />
							<span className="relative inline-flex size-1.5 rounded-full bg-chart-4" />
						</span>
						Maintenance
					</div>
				</div>
			</aside>

			{/* Right half: content */}
			<section className="relative min-h-0 flex-1 overflow-y-auto lg:w-1/2">
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle_at_center,var(--foreground)_1px,transparent_1px)] [background-size:4px_4px] opacity-[0.034]"
				/>

				<main className="relative flex min-h-full flex-col items-center justify-center gap-8 px-6 py-10 text-center sm:px-12 lg:items-start lg:px-16 lg:text-left xl:px-24">
					<Image
						src="/placeholder/maintenance.svg"
						alt="Maintenance in progress"
						width={720}
						height={606}
						priority
						unoptimized
						className="h-auto w-40 sm:w-48"
					/>

					<div className="flex max-w-xl flex-col items-center gap-4 lg:items-start">
						<h1 className="font-[family-name:var(--font-instrument-serif)] text-5xl leading-[1.04] tracking-[-0.01em] text-balance sm:text-6xl">
							We&apos;re tuning things up{" "}
							<span className="italic opacity-60">right now.</span>
						</h1>

						{done ? (
							<p className="max-w-md text-xl font-medium sm:text-2xl">
								Please wait! The launch will begin shortly
							</p>
						) : (
							<p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
								Nothing is lost. We&apos;re making Colbe better and we&apos;ll
								be back on November 30 at 4:00 PM CAT.
							</p>
						)}
					</div>

					{!done && (
						<div
							role="timer"
							aria-label="Time until launch"
							className="grid w-full max-w-sm grid-cols-4 gap-2"
						>
							{parts.map((p) => (
								<div
									key={p.label}
									className="flex flex-col items-center gap-1 rounded-nav border border-border bg-foreground/[0.03] px-2 py-3 backdrop-blur-sm"
								>
									<span className="font-mono text-3xl leading-none tabular-nums tracking-tight">
										{p.value}
									</span>
									<span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
										{p.label}
									</span>
								</div>
							))}
						</div>
					)}

					<div className="flex flex-row flex-wrap items-center justify-center gap-2 lg:justify-start">
						<a
							href="https://status.colbe.cc"
							target="_blank"
							rel="noreferrer"
							className="inline-flex items-center gap-2 rounded-nav border border-foreground/25 bg-foreground/10 px-5 py-3 text-sm font-medium backdrop-blur-md transition-colors hover:bg-foreground/15 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
						>
							Check status
							<ArrowUpRight size={16} weight="bold" />
						</a>
						<button
							type="button"
							onClick={() => window.location.reload()}
							className="inline-flex items-center gap-2 rounded-nav bg-cta px-5 py-3 text-sm font-medium text-cta-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
						>
							<ArrowClockwise size={16} weight="bold" />
							Refresh page
						</button>
					</div>
				</main>
			</section>
		</div>
	);
}