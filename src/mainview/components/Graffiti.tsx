import type { CSSProperties } from "react";

export type Background = "full" | "subtle" | "off";

const strength: Record<Background, number> = { full: 0.42, subtle: 0.2, off: 0 };
const drips = [
	{ left: 110, top: 168, height: 120 },
	{ left: 330, top: 160, height: 86 },
	{ left: 548, top: 172, height: 140 },
	{ left: 770, top: 158, height: 72 },
];
const tagGlow: CSSProperties = { textShadow: "0 0 2px #7dd3fc, 0 0 30px rgb(125 211 252 / 0.5)" };
const outline: CSSProperties = { color: "transparent", WebkitTextStroke: "3px #c8ff1a" };
const markerGlow: CSSProperties = { textShadow: "0 0 18px rgb(200 255 26 / 0.45)" };

export function Graffiti({ level }: { level: Background }) {
	return (
		<div aria-hidden="true" className="concrete pointer-events-none fixed inset-0 -z-10 overflow-hidden">
			<div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: strength[level] }}>
				<div className="absolute -left-6 top-4 -rotate-6">
					<span className="block font-tag text-[11rem] leading-none text-primary" style={tagGlow}>
						SUPERSET
					</span>
					{drips.map((drip) => (
						<i key={drip.left} className="absolute w-3 rounded-b-full bg-primary" style={drip} />
					))}
				</div>
				<span className="absolute -right-8 bottom-10 rotate-6 font-tag text-[9rem] leading-none" style={outline}>
					PUMP
				</span>
				<span
					className="absolute left-[44%] top-[19rem] -rotate-3 font-marker text-6xl text-highlight"
					style={markerGlow}
				>
					no excuses
				</span>
				<svg
					className="absolute right-28 top-20 h-24 w-32 text-highlight"
					viewBox="0 0 120 80"
					fill="currentColor"
					aria-hidden="true"
				>
					<path d="M6 70 L18 22 L44 50 L60 8 L76 50 L102 22 L114 70 Z" />
					<rect x="6" y="66" width="108" height="10" rx="5" />
				</svg>
				<svg
					aria-hidden="true"
					className="absolute bottom-56 left-[36%] h-28 w-60 text-highlight"
					viewBox="0 0 240 110"
					fill="none"
					stroke="currentColor"
					strokeWidth="10"
					strokeLinecap="round"
					strokeLinejoin="round"
				>
					<path d="M12 96 C 80 10, 170 10, 214 60" />
					<path d="M190 40 L216 62 L184 74" />
				</svg>
				<div className="spray absolute left-[56%] top-[4%] h-80 w-80" />
				<div className="spray absolute bottom-[6%] left-[2%] h-72 w-72" />
				<div className="absolute -bottom-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-highlight/15 blur-3xl" />
				<div className="absolute -right-24 -top-24 h-[26rem] w-[26rem] rounded-full bg-primary/15 blur-3xl" />
			</div>
		</div>
	);
}
