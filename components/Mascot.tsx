export type Mood = "Anxious" | "Happy" | "Upset" | "Calm" | "Tired";

const mouths: Record<Mood, React.ReactNode> = {
  Happy: (
    <>
      <path d="M150 232c0-16 100-16 100 0 0 22-22 38-50 38s-50-16-50-38Z" fill="#fff" />
      <path d="M180 258c6-10 34-10 40 0-6 8-34 8-40 0Z" fill="#f08a8a" />
    </>
  ),
  Calm: <path d="M165 244q35 22 70 0" stroke="#fff" strokeWidth="12" strokeLinecap="round" fill="none" />,
  Anxious: <path d="M165 252q8-10 17 0t17 0 17 0 17 0" stroke="#fff" strokeWidth="10" strokeLinecap="round" fill="none" />,
  Upset: <path d="M165 262q35-26 70 0" stroke="#fff" strokeWidth="12" strokeLinecap="round" fill="none" />,
  Tired: <ellipse cx="200" cy="252" rx="16" ry="10" fill="#fff" />,
};

const colors: Record<Mood, string> = {
  Happy: "#b9a8f5",
  Calm: "#a9d3ee",
  Anxious: "#f3c98b",
  Upset: "#f1a5b4",
  Tired: "#c9c4dc",
};

export default function Mascot({ mood }: { mood: Mood }) {
  const lids = mood === "Tired";
  return (
    <svg viewBox="0 0 400 320" className="mascot" role="img" aria-label={`Mascot feeling ${mood.toLowerCase()}`}>
      <defs>
        <radialGradient id="mascot-shine" cx="35%" cy="25%" r="80%">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M30 320C20 190 70 90 150 80c-4-30 16-50 40-50 30 0 38 22 40 36 4 0 8 0 10 1 20-14 50-6 54 18 60 26 76 120 76 235Z"
        fill={colors[mood]}
        style={{ transition: "fill .4s ease" }}
      />
      <path
        d="M30 320C20 190 70 90 150 80c-4-30 16-50 40-50 30 0 38 22 40 36 4 0 8 0 10 1 20-14 50-6 54 18 60 26 76 120 76 235Z"
        fill="url(#mascot-shine)"
      />
      {[135, 265].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="170" rx="30" ry="38" fill="#26222d" />
          <circle cx={cx - 8} cy="160" r="9" fill="#fff" />
          <circle cx={cx + 9} cy="186" r="4.500" fill="#fff" />
          {lids && <rect x={cx - 32} y="128" width="64" height="38" fill={colors[mood]} />}
        </g>
      ))}
      {mouths[mood]}
    </svg>
  );
}
