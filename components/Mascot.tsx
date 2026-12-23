// The TETHER guide: a friendly lavender blob with a ring orbiting its body.
export default function Mascot({ className }: { className?: string }) {
  const line = "#7a68d6";
  return (
    <svg viewBox="0 0 320 320" className={className} aria-hidden>
      <defs>
        <linearGradient id="mascot-body" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#ece7ff" />
          <stop offset="1" stopColor="#c9bdf6" />
        </linearGradient>
      </defs>

      {/* Everything except the ground glow floats gently. */}
      <g className="mascot-bob">
      {/* sparkles, droplet and motion marks */}
      <path d="M40 90 l5 14 14 5 -14 5 -5 14 -5 -14 -14 -5 14 -5Z" fill="#fff" opacity="0.9" />
      <path d="M268 262 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4Z" fill="#fff" opacity="0.8" />
      <path d="M130 30 q12 -14 22 0 q-4 12 -11 12 q-9 0 -11 -12Z" fill="#e3dcff" stroke={line} strokeWidth="3" />
      <path className="mascot-marks" d="M250 64 l12 -10 M262 84 l16 -4" stroke={line} strokeWidth="6" strokeLinecap="round" />

      {/* ring, back half */}
      <g transform="rotate(-14 160 195)">
        <ellipse cx="160" cy="195" rx="118" ry="34" fill="none" stroke="#b3a4f0" strokeWidth="12" />
      </g>

      {/* waving arm (behind body). The outer group swings around the shoulder at about (242, 170). */}
      <g className="mascot-wave">
        <ellipse cx="258" cy="140" rx="22" ry="38" transform="rotate(28 258 140)" fill="url(#mascot-body)" stroke={line} strokeWidth="4" />
      </g>

      {/* body */}
      <path
        d="M160 58 C228 58 262 112 256 176 C251 228 208 262 160 262 C112 262 69 228 64 176 C58 112 92 58 160 58Z"
        fill="url(#mascot-body)"
        stroke={line}
        strokeWidth="4"
      />
      <ellipse cx="112" cy="104" rx="16" ry="9" fill="#fff" opacity="0.8" transform="rotate(-30 112 104)" />

      {/* face */}
      <ellipse cx="124" cy="150" rx="15" ry="20" fill="#1f1b3a" />
      <ellipse cx="196" cy="150" rx="15" ry="20" fill="#1f1b3a" />
      <circle cx="129" cy="142" r="5" fill="#fff" />
      <circle cx="201" cy="142" r="5" fill="#fff" />
      <path d="M146 178 Q160 208 176 178 Z" fill="#8f7ee0" stroke="#1f1b3a" strokeWidth="3" strokeLinejoin="round" />

      {/* small arm */}
      <ellipse cx="82" cy="226" rx="26" ry="20" transform="rotate(-20 82 226)" fill="url(#mascot-body)" stroke={line} strokeWidth="4" />

      {/* ring, front half with clasp */}
      <g transform="rotate(-14 160 195)">
        <path d="M42 195 A118 34 0 0 0 278 195" fill="none" stroke="#9c8bea" strokeWidth="12" strokeLinecap="round" />
        <circle cx="160" cy="229" r="14" fill="#e3dcff" stroke={line} strokeWidth="4" />
      </g>
      </g>

      {/* ground glow */}
      <ellipse className="mascot-glow" cx="160" cy="300" rx="78" ry="8" fill="none" stroke="#b3a4f0" strokeWidth="3" opacity="0.7" />
    </svg>
  );
}
