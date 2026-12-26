import { useId } from "react";
import styles from "./TetherlingMascot.module.css";

// Tetherling: a plump, fluffy cloud mound with a smooth dome top and a scalloped bottom edge.
// Its two oversized eyes overlap like the circles in the tether. logo, and a tiny sideways
// triangle sits in the almond-shaped overlap as a subtle beak.

export type TetherlingExpression = "neutral" | "happy" | "wink" | "curious" | "excited";

type Props = {
  expression?: TetherlingExpression;
  className?: string;
  /** Floating idle motion and blinking. Reduced-motion users never see it. */
  animated?: boolean;
  /** Accessible name. When omitted the mascot is treated as decoration and hidden from screen readers. */
  label?: string;
};

// Brand purples
const BRAND = "#5B46F6";
const BODY_MID = "#6355F5";
const SOFT = "#8B7DFF";

// Eye geometry: two circles of radius 52 whose centres are 78 apart, so they overlap by 26.
const R = 52;
const LEFT = { x: 121, y: 116 };
const RIGHT = { x: 199, y: 116 };

// Dome on top, rounded corners, and five soft scallops along the bottom.
const BODY =
  "M28 170 C20 100 70 48 160 48 C250 48 300 100 292 170 C314 176 316 204 292 208 " +
  "Q262 240 232 214 Q196 242 160 216 Q124 242 88 214 Q58 240 36 208 C12 204 12 178 28 170 Z";

const SPARKLE = "M36 38 Q38 50 50 52 Q38 54 36 66 Q34 54 22 52 Q34 50 36 38Z";

function Accents({ expression }: { expression: TetherlingExpression }) {
  const bar = { stroke: BRAND, strokeWidth: 8, strokeLinecap: "round" as const, fill: "none" };
  return (
    <g className={styles.accent}>
      <path d={SPARKLE} fill={SOFT} />
      {expression === "excited" ? (
        <g>
          <path d="M258 14 L262 42" {...bar} />
          <circle cx="263.500" cy="56" r="4.500" fill={BRAND} />
          <path d="M280 20 L283 44" {...bar} />
          <circle cx="284.500" cy="58" r="4.500" fill={BRAND} />
          <path d="M296 84 l2.500 6.500 6.500 2.500 -6.500 2.500 -2.500 6.500 -2.500 -6.500 -6.500 -2.500 6.500 -2.500Z" fill={SOFT} />
        </g>
      ) : (
        <g>
          <path d="M250 46 L264 20" {...bar} />
          <path d="M274 54 L286 32" {...bar} />
          {expression === "curious" && (
            <path d="M298 92 l2.500 6.500 6.500 2.500 -6.500 2.500 -2.500 6.500 -2.500 -6.500 -6.500 -2.500 6.500 -2.500Z" fill={SOFT} />
          )}
        </g>
      )}
    </g>
  );
}

function Pupil({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  return (
    <g className={styles.pupil}>
      <circle cx={x} cy={y} r={r} fill={BRAND} />
      <circle cx={x - r * 0.34} cy={y - r * 0.38} r={r * 0.28} fill="#fff" opacity="0.9" />
    </g>
  );
}

function Eyes({ expression }: { expression: TetherlingExpression }) {
  const arc = { stroke: BRAND, strokeWidth: 8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  switch (expression) {
    case "happy":
      return (
        <g>
          <path d="M101 126 Q121 98 141 126" {...arc} />
          <path d="M179 126 Q199 98 219 126" {...arc} />
          <ellipse cx="96" cy="142" rx="10" ry="6" fill="#FF8FB8" opacity="0.6" />
          <ellipse cx="224" cy="142" rx="10" ry="6" fill="#FF8FB8" opacity="0.6" />
        </g>
      );
    case "wink":
      return (
        <g>
          <Pupil x={114} y={120} />
          <path d="M210 98 L187 116 L210 134" {...arc} />
        </g>
      );
    case "curious":
      return (
        <g>
          <Pupil x={130} y={100} r={11} />
          <Pupil x={208} y={100} r={11} />
        </g>
      );
    case "excited":
      return (
        <g>
          <Pupil x={118} y={116} r={16} />
          <Pupil x={196} y={116} r={16} />
        </g>
      );
    default:
      return (
        <g>
          <Pupil x={114} y={120} />
          <Pupil x={192} y={120} />
        </g>
      );
  }
}

export default function TetherlingMascot({ expression = "neutral", className, animated = true, label }: Props) {
  // Unique ids, so several mascots on one page never share gradients, filters or clip paths.
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `tl-${uid}-${name}`;
  const ref = (name: string) => `url(#${id(name)})`;

  const classes = [styles.root, animated ? styles.animated : "", className ?? ""].filter(Boolean).join(" ");

  return (
    <svg
      viewBox="0 0 320 250"
      className={classes}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={id("body")} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#8173FA" />
          <stop offset="0.45" stopColor={BODY_MID} />
          <stop offset="1" stopColor={BRAND} />
        </linearGradient>
        <radialGradient id={id("eye")} cx="0.4" cy="0.32" r="0.85">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.75" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#ECE8FF" />
        </radialGradient>
        <filter id={id("blur-lg")} x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id={id("blur-sm")} x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="3.500" />
        </filter>
        <clipPath id={id("body-clip")}><path d={BODY} /></clipPath>
        <clipPath id={id("eye-l")}><circle cx={LEFT.x} cy={LEFT.y} r={R} /></clipPath>
        <clipPath id={id("eye-r")}><circle cx={RIGHT.x} cy={RIGHT.y} r={R} /></clipPath>
      </defs>

      {/* soft ground shadow */}
      <ellipse className={styles.shadow} cx="160" cy="236" rx="108" ry="9" fill={BRAND} opacity="0.2" filter={ref("blur-sm")} />

      <g className={styles.float}>
        {/* cloud body with soft clay-style shading */}
        <path d={BODY} fill={ref("body")} />
        <g clipPath={ref("body-clip")}>
          <ellipse cx="108" cy="58" rx="64" ry="20" fill="#fff" opacity="0.3" filter={ref("blur-lg")} />
          <ellipse cx="160" cy="236" rx="160" ry="30" fill="#3A27C4" opacity="0.38" filter={ref("blur-lg")} />
          <ellipse cx="22" cy="190" rx="14" ry="30" fill="#3A27C4" opacity="0.16" filter={ref("blur-lg")} />
        </g>
        <path d="M40 150 C34 138 38 122 50 112" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.22" />

        {/* eye whites, each with a soft inner shadow */}
        <circle cx={LEFT.x} cy={LEFT.y} r={R} fill={ref("eye")} />
        <circle cx={RIGHT.x} cy={RIGHT.y} r={R} fill={ref("eye")} />
        <g clipPath={ref("eye-l")}>
          <circle cx={LEFT.x} cy={LEFT.y} r={R} fill="none" stroke={BRAND} strokeWidth="12" opacity="0.22" filter={ref("blur-sm")} />
        </g>
        <g clipPath={ref("eye-r")}>
          <circle cx={RIGHT.x} cy={RIGHT.y} r={R} fill="none" stroke={BRAND} strokeWidth="12" opacity="0.22" filter={ref("blur-sm")} />
        </g>

        {/* thick purple rings, with a faint drop shadow so they lift off the body */}
        <g opacity="0.4" filter={ref("blur-sm")} transform="translate(0 3)">
          <circle cx={LEFT.x} cy={LEFT.y} r={R} fill="none" stroke="#2F1EA8" strokeWidth="8" />
          <circle cx={RIGHT.x} cy={RIGHT.y} r={R} fill="none" stroke="#2F1EA8" strokeWidth="8" />
        </g>
        <circle cx={LEFT.x} cy={LEFT.y} r={R} fill="none" stroke={BRAND} strokeWidth="8" />
        <circle cx={RIGHT.x} cy={RIGHT.y} r={R} fill="none" stroke={BRAND} strokeWidth="8" />

        {/* tiny sideways triangle beak in the overlap */}
        <path d="M154 116 L166 109.500 L166 122.500 Z" fill={BRAND} stroke={BRAND} strokeWidth="2.500" strokeLinejoin="round" />

        {/* The key restarts the small pop-in each time the expression changes. */}
        <g key={expression} className={styles.face}>
          <Eyes expression={expression} />
        </g>
      </g>

      <g key={`a-${expression}`}>
        <Accents expression={expression} />
      </g>
    </svg>
  );
}
