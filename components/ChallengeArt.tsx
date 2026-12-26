// A small friendly illustration for each reconnection challenge. Drawn in code (no photos, no real people),
// using the app's white, black and brand-purple colours with one warm yellow accent.

const C = {
  sky: "#f3f1ff",
  blue: "#7c69ff",
  deep: "#5b46f6",
  ink: "#0a0a0c",
  white: "#ffffff",
  sun: "#ffd166",
  line: "#2b3a5c",
};

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 320 160" className="challenge-art" role="img" aria-label={label}>
      <rect width="320" height="160" rx="20" fill={C.sky} />
      <circle cx="285" cy="28" r="34" fill={C.white} opacity="0.7" />
      <circle cx="30" cy="140" r="44" fill={C.white} opacity="0.6" />
      {children}
    </svg>
  );
}

// Simple, faceless person: round head and a rounded body.
function Person({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="13" fill={color} />
      <path d={`M${x - 20} ${y + 48} q0 -30 20 -30 q20 0 20 30 Z`} fill={color} />
    </g>
  );
}

function OverdueHello() {
  return (
    <Frame label="A phone with a friendly hello message">
      <rect x="118" y="18" width="84" height="128" rx="16" fill={C.ink} />
      <rect x="124" y="30" width="72" height="104" rx="10" fill={C.white} />
      <rect x="132" y="42" width="48" height="20" rx="10" fill={C.blue} />
      <text x="156" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.white}>Hey!</text>
      <rect x="146" y="70" width="42" height="16" rx="8" fill={C.sky} />
      <rect x="132" y="94" width="40" height="16" rx="8" fill={C.blue} opacity="0.6" />
      <path d="M232 62 c0 -8 12 -8 12 0 c0 -8 12 -8 12 0 c0 10 -12 16 -12 20 c0 -4 -12 -10 -12 -20Z" fill={C.sun} />
      <path d="M70 60 l12 -6 M66 78 h14 M70 96 l12 6" stroke={C.deep} strokeWidth="4" strokeLinecap="round" />
    </Frame>
  );
}

function CoffeeForTwo() {
  return (
    <Frame label="Two cups of coffee side by side">
      <rect x="60" y="120" width="200" height="8" rx="4" fill={C.line} opacity="0.2" />
      {[100, 190].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 72 h52 v34 a18 18 0 0 1 -18 18 h-16 a18 18 0 0 1 -18 -18 Z`} fill={i ? C.white : C.deep} stroke={C.line} strokeWidth="3" />
          <path d={`M${x + 52} 82 h8 a10 10 0 0 1 0 20 h-8`} fill="none" stroke={C.line} strokeWidth="3" />
          <path d={`M${x + 16} 60 q-6 -10 0 -20 M${x + 32} 60 q-6 -10 0 -20`} fill="none" stroke={C.blue} strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <path d="M160 40 c0 -7 10 -7 10 0 c0 -7 10 -7 10 0 c0 8 -10 13 -10 17 c0 -4 -10 -9 -10 -17Z" fill={C.sun} />
    </Frame>
  );
}

function WalkAndTalk() {
  return (
    <Frame label="Two people walking together on a path">
      <path d="M0 140 q160 -40 320 0 v20 h-320 Z" fill={C.blue} opacity="0.45" />
      <circle cx="262" cy="70" r="26" fill={C.deep} opacity="0.8" />
      <rect x="258" y="90" width="8" height="34" rx="3" fill={C.line} />
      <Person x={120} y={70} color={C.ink} />
      <Person x={168} y={70} color={C.deep} />
      <rect x="128" y="36" width="34" height="16" rx="8" fill={C.white} />
      <circle cx="137" cy="44" r="2.5" fill={C.line} /><circle cx="145" cy="44" r="2.5" fill={C.line} /><circle cx="153" cy="44" r="2.5" fill={C.line} />
      <circle cx="56" cy="40" r="14" fill={C.sun} />
    </Frame>
  );
}

function LittleGratitude() {
  return (
    <Frame label="A thank-you card with a heart">
      <rect x="92" y="40" width="136" height="88" rx="10" fill={C.white} stroke={C.line} strokeWidth="3" />
      <path d="M92 48 l68 46 l68 -46" fill="none" stroke={C.line} strokeWidth="3" />
      <path d="M146 66 c0 -10 14 -10 14 0 c0 -10 14 -10 14 0 c0 12 -14 18 -14 24 c0 -6 -14 -12 -14 -24Z" fill={C.deep} />
      <path d="M60 50 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4Z" fill={C.sun} />
      <path d="M258 96 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3Z" fill={C.blue} />
    </Frame>
  );
}

function StudyBuddy() {
  return (
    <Frame label="An open book with a pencil and a lamp">
      <path d="M86 58 q37 -14 74 0 v62 q-37 -14 -74 0 Z" fill={C.white} stroke={C.line} strokeWidth="3" />
      <path d="M160 58 q37 -14 74 0 v62 q-37 -14 -74 0 Z" fill={C.white} stroke={C.line} strokeWidth="3" />
      <path d="M100 74 h44 M100 88 h44 M176 74 h44 M176 88 h30" stroke={C.blue} strokeWidth="3" strokeLinecap="round" />
      <rect x="244" y="44" width="10" height="72" rx="4" transform="rotate(20 249 80)" fill={C.sun} />
      <path d="M40 120 h40 M60 120 v-44 l-16 -18 h32 l-16 18" fill="none" stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="60" cy="58" r="10" fill={C.sun} opacity="0.6" />
    </Frame>
  );
}

function OpenSeat() {
  return (
    <Frame label="A lunch table with an open seat">
      <rect x="70" y="86" width="180" height="10" rx="5" fill={C.line} />
      <rect x="90" y="96" width="8" height="34" fill={C.line} /><rect x="222" y="96" width="8" height="34" fill={C.line} />
      <ellipse cx="124" cy="80" rx="26" ry="7" fill={C.white} stroke={C.line} strokeWidth="2" />
      <ellipse cx="196" cy="80" rx="26" ry="7" fill={C.white} stroke={C.line} strokeWidth="2" />
      <circle cx="124" cy="76" r="8" fill={C.sun} />
      <Person x={60} y={58} color={C.ink} />
      <rect x="252" y="56" width="10" height="74" rx="4" fill={C.deep} />
      <rect x="236" y="96" width="34" height="10" rx="4" fill={C.deep} />
      <text x="214" y="44" fontSize="12" fontWeight="700" fill={C.deep}>Open seat</text>
    </Frame>
  );
}

const ART: Record<string, () => React.JSX.Element> = {
  "overdue-hello": OverdueHello,
  "coffee-for-two": CoffeeForTwo,
  "walk-and-talk": WalkAndTalk,
  "little-gratitude": LittleGratitude,
  "study-buddy": StudyBuddy,
  "open-seat": OpenSeat,
};

export default function ChallengeArt({ id }: { id: string }) {
  const Art = ART[id];
  return Art ? <Art /> : null;
}
