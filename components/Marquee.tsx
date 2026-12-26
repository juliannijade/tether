// Edge-to-edge scrolling brand band: "tether. ✦ THE HUMAN RECONNECTION PLATFORM ✦" on repeat.
// The track holds two identical halves and slides left by exactly one half, so the loop is seamless.
const REPEATS = 3; // per half; enough to cover very wide screens

function Phrase() {
  return (
    <span className="marquee-phrase">
      <span className="marquee-solid">tether.</span>
      <span className="marquee-star">✦</span>
      <span className="marquee-outline">THE HUMAN RECONNECTION PLATFORM</span>
      <span className="marquee-star">✦</span>
    </span>
  );
}

function Half() {
  return (
    <div className="marquee-half">
      {Array.from({ length: REPEATS }, (_, i) => <Phrase key={i} />)}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee">
      <p className="sr-only">tether., the Human Reconnection Platform</p>
      <div className="marquee-track" aria-hidden>
        <Half />
        <Half />
      </div>
    </div>
  );
}
