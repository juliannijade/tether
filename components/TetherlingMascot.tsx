import { useId } from "react";

// Tetherling: a plump, cloud-like purple owl. Its eyes are the two interlocking circles
// from the tether. logo, and the overlap between them doubles as a small almond beak.
// Soft clay look: gradient body, blurred highlight and shade, and an inner shadow inside each eye.

export type TetherlingExpression = "neutral" | "happy" | "wink" | "excited" | "thinking";

type Props = {
  expression?: TetherlingExpression;
  className?: string;
  /** Floating idle motion and blinking. Reduced-motion users never see it (see globals.css). */
  animated?: boolean;
  /** Accessible name. When omitted the mascot is treated as decoration and hidden from screen readers. */
  label?: string;
};

// Brand palette
const BRAND = "#5B46F6";
const SOFT = "#7C69FF";
const TINT = "#F3F1FF";
const RING = "#4B38E0";

// Eye geometry: two circles of radius 50 whose centres are 76 apart, so they overlap by 24.
const LEFT = { x: 122, y: 112 };
const RIGHT = { x: 198, y: 112 };
const R = 50;

const BODY =
  "M70 205 C40 205 22 182 34 160 C20 138 34 108 62 104 C64 66 100 40 144 42 " +
  "C180 28 232 44 244 82 C278 84 298 118 282 148 C304 172 288 205 252 205 Q160 218 70 205 Z";

function Marks({ expression }: { expression: TetherlingExpression }) {
  const stroke = { stroke: SOFT, strokeWidth: 6, strokeLinecap: "round" as const, fill: "none" };
  switch (expression) {
    case "excited":
      return (
        <g className="tetherling-marks" stroke={BRAND} strokeWidth="8" strokeLinecap="round" fill={BRAND}>
          <path d="M256 18 L260 48" fill="none" />
          <circle cx="261" cy="62" r="4.5" stroke="none" />
          <path d="M280 22 L283 48" fill="none" />
          <circle cx="284" cy="62" r="4.5" stroke="none" />
        </g>
      );
    case "thinking":
      return (
        <g className="tetherling-marks" fill={TINT} stroke={SOFT} strokeWidth="3.5">
          <circle cx="262" cy="64" r="4" />
          <circle cx="277" cy="46" r="6.5" />
          <circle cx="296" cy="22" r="10" />
        </g>
      );
    case "wink":
      return (
        <path
          className="tetherling-marks"
          d="M268 18 l4.5 11 11 4.500 -11 4.500 -4.500 11 -4.500 -11 -11 -4.500 11 -4.500Z"
          fill={SOFT}
        />
      );
    case "happy":
      return (
        <g className="tetherling-marks">
          <path d="M262 50 l10 -9 M272 68 l15 -4" {...stroke} />
          <path d="M44 38 l3.500 9 9 3.500 -9 3.500 -3.500 9 -3.500 -9 -9 -3.500 9 -3.500Z" fill={SOFT} opacity="0.8" />
        </g>
      );
    default:
      return <path className="tetherling-marks" d="M262 50 l10 -9 M272 68 l15 -4" {...stroke} opacity="0.7" />;
  }
}

function Pupil({ x, y, r = 11, glints = 1 }: { x: number; y: number; r?: number; glints?: 1 | 2 }) {
  return (
    <g className="tetherling-pupil">
      <circle cx={x} cy={y} r={r} fill={BRAND} />
      <circle cx={x - r * 0.35} cy={y - r * 0.38} r={r * 0.32} fill="#fff" />
      {glints === 2 && <circle cx={x + r * 0.38} cy={y + r * 0.35} r={r * 0.17} fill="#fff" opacity="0.85" />}
    </g>
  );
}

function Eyes({ expression }: { expression: TetherlingExpression }) {
  const arc = { stroke: RING, strokeWidth: 7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  switch (expression) {
    case "happy":
      return (
        <g>
          <path d="M104 122 Q122 96 140 122" {...arc} />
          <path d="M180 122 Q198 96 216 122" {...arc} />
          <ellipse cx="94" cy="136" rx="9" ry="5.500" fill="#FF9EC4" opacity="0.55" />
          <ellipse cx="226" cy="136" rx="9" ry="5.500" fill="#FF9EC4" opacity="0.55" />
        </g>
      );
    case "wink":
      return (
        <g>
          <Pupil x={126} y={116} />
          <path d="M212 98 L186 113 L212 128" {...arc} />
        </g>
      );
    case "excited":
      return (
        <g>
          <Pupil x={125} y={113} r={16} glints={2} />
          <Pupil x={195} y={113} r={16} glints={2} />
        </g>
      );
    case "thinking":
      return (
        <g>
          <Pupil x={131} y={97} r={10} />
          <Pupil x={202} y={97} r={10} />
        </g>
      );
    default:
      return (
        <g>
          <Pupil x={127} y={116} />
          <Pupil x={193} y={116} />
        </g>
      );
  }
}

export default function TetherlingMascot({ expression = "neutral", className, animated = true, label }: Props) {
  // Unique ids so several mascots on one page never share gradients, filters or clip paths.
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `tl-${uid}-${name}`;
  const ref = (name: string) => `url(#${id(name)})`;

  return (
    <svg
      viewBox="0 0 320 250"
      className={`tetherling${animated ? " is-animated" : ""}${className ? ` ${className}` : ""}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={id("body")} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#9486FF" />
          <stop offset="0.5" stopColor={BRAND} />
          <stop offset="1" stopColor="#4733D4" />
        </linearGradient>
        <radialGradient id={id("eye")} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.7" stopColor="#F7F5FF" />
          <stop offset="1" stopColor="#E3DEFF" />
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
      <ellipse className="tetherling-ground" cx="160" cy="232" rx="104" ry="9" fill={BRAND} opacity="0.2" filter={ref("blur-sm")} />

      <g className="tetherling-float">
        <g transform={expression === "thinking" ? "rotate(-4 160 140)" : undefined}>
          {/* ear tufts */}
          <path d="M80 72 C72 50 78 32 92 30 C104 28 110 42 116 54 Z" fill={BRAND} />
          <path d="M240 72 C248 50 242 32 228 30 C216 28 210 42 204 54 Z" fill={BRAND} />
          <path d="M88 56 C86 46 90 38 96 37 C100 40 102 46 104 52 Z" fill={SOFT} opacity="0.65" />

          {/* cloud body */}
          <path d={BODY} fill={ref("body")} />
          <g clipPath={ref("body-clip")}>
            <ellipse cx="108" cy="70" rx="62" ry="20" fill="#fff" opacity="0.32" filter={ref("blur-lg")} />
            <ellipse cx="160" cy="226" rx="150" ry="34" fill="#2A1B9A" opacity="0.4" filter={ref("blur-lg")} />
            <ellipse cx="50" cy="172" rx="16" ry="30" fill="#2A1B9A" opacity="0.18" filter={ref("blur-lg")} />
          </g>
          <path d="M44 150 C38 140 42 126 52 118" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.22" />

          {/* interlocking eyes */}
          <circle cx={LEFT.x} cy={LEFT.y} r={R} fill={ref("eye")} />
          <circle cx={RIGHT.x} cy={RIGHT.y} r={R} fill={ref("eye")} />
          <g clipPath={ref("eye-l")}>
            <circle cx={LEFT.x} cy={LEFT.y} r={R} fill="none" stroke={BRAND} strokeWidth="12" opacity="0.28" filter={ref("blur-sm")} />
          </g>
          <g clipPath={ref("eye-r")}>
            <circle cx={RIGHT.x} cy={RIGHT.y} r={R} fill="none" stroke={BRAND} strokeWidth="12" opacity="0.28" filter={ref("blur-sm")} />
          </g>
          <circle cx={LEFT.x} cy={LEFT.y} r={R} fill="none" stroke={RING} strokeWidth="6" />
          <circle cx={RIGHT.x} cy={RIGHT.y} r={R} fill="none" stroke={RING} strokeWidth="6" />

          {/* almond beak in the overlap */}
          <path d="M160 102 C153 112 153 126 160 136 C167 126 167 112 160 102Z" fill={BRAND} />
          <path d="M158 108 C156 114 156 120 158 125" fill="none" stroke="#fff" strokeWidth="2.500" strokeLinecap="round" opacity="0.5" />

          {/* The key restarts the small pop-in each time the expression changes. */}
          <g key={expression} className="tetherling-face">
            <Eyes expression={expression} />
          </g>
          <g key={`m-${expression}`}><Marks expression={expression} /></g>
        </g>
      </g>
    </svg>
  );
}
