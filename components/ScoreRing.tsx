export default function ScoreRing({ value, size = 160 }: { value: number; size?: number }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={`Human Connection Score ${value} out of 100`}>
      <circle cx="50" cy="50" r={r} fill="none" stroke="#e8e4ff" strokeWidth="9" />
      <circle
        cx="50" cy="50" r={r} fill="none" stroke="#5b46f6" strokeWidth="9" strokeLinecap="round"
        strokeDasharray={`${(value / 100) * c} ${c}`} transform="rotate(-90 50 50)"
      />
      <text x="50" y="52" textAnchor="middle" className="ring-value">{value}</text>
      <text x="50" y="65" textAnchor="middle" className="ring-label">OUT OF 100</text>
    </svg>
  );
}
