// Slowly drifting, twinkling star particles behind every screen.
// Positions come from a fixed seed so the server and browser draw the same stars.

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

type Star = {
  left: number; top: number; size: number; sparkle: boolean; light: boolean;
  dx: number; dy: number; drift: number; twinkle: number; delay: number;
};

function makeStars(count: number): Star[] {
  const r = seeded(42);
  return Array.from({ length: count }, () => {
    const sparkle = r() < 0.3;
    return {
      left: r() * 100,
      top: r() * 100,
      size: sparkle ? 8 + r() * 8 : 2 + r() * 3,
      sparkle,
      light: r() < 0.5,
      dx: (r() - 0.5) * 60,
      dy: -20 - r() * 50,
      drift: 14 + r() * 18,
      twinkle: 2.5 + r() * 3.5,
      delay: -r() * 20,
    };
  });
}

const stars = makeStars(150);

export default function StarField() {
  return (
    <div className="starfield" aria-hidden>
      {stars.map((s, i) => (
        <span
          key={i}
          className="star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            ["--dx" as string]: `${s.dx.toFixed(1)}px`,
            ["--dy" as string]: `${s.dy.toFixed(1)}px`,
            animationDuration: `${s.drift.toFixed(1)}s`,
            animationDelay: `${s.delay.toFixed(1)}s`,
          }}
        >
          <span
            className={`star-dot${s.sparkle ? " sparkle" : ""}${s.light ? " light" : ""}`}
            style={{
              width: `${s.size.toFixed(1)}px`,
              height: `${s.size.toFixed(1)}px`,
              animationDuration: `${s.twinkle.toFixed(1)}s`,
              animationDelay: `${s.delay.toFixed(1)}s`,
            }}
          />
        </span>
      ))}
    </div>
  );
}
