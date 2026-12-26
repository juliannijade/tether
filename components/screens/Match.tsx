"use client";

import { useAppState } from "@/components/AppState";
import { sampleMatch as m } from "@/lib/data";

// Feature 5: TETHER Match (opt-in, sample profile only)
export default function Match() {
  const { match, setMatch } = useAppState();

  return (
    <div className="page">
      <p className="eyebrow">FEATURE 5</p>
      <h1 className="title">TETHER Match</h1>
      <p className="body">
        An opt-in friendship and activity matching system. Instead of swiping through people&apos;s faces, you
        discover potential connections through shared intentions.
      </p>

      {match === "off" ? (
        <>
          <section className="panel">
            <h2 className="h2">Match is off</h2>
            <p className="body">Turn it on to see a sample connection suggestion.</p>
            <button className="btn-primary" onClick={() => setMatch("on")}>Turn on TETHER Match</button>
          </section>
          <section className="callout">
            <strong>How Match works</strong>
            <ul className="bullets">
              <li>It is opt-in. You can turn it off anytime.</li>
              <li>Matching prioritizes shared goals, interests, schedules, comfort levels and consent, rather than physical appearance or perceived popularity.</li>
              <li>Both students must accept before private messaging becomes available.</li>
            </ul>
          </section>
        </>
      ) : (
        <>
          <section className="panel">
            <div className="match-head">
              <span className="avatar" aria-hidden>{m.name[0]}</span>
              <div>
                <p className="eyebrow">YOUR CONNECTION SUGGESTION</p>
                <h2 className="h2">{m.name}</h2>
                <p className="small">{m.detail} · <span className="pending">Sample profile</span></p>
              </div>
            </div>
            <ul className="chips">
              {m.interests.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
            <div>
              <strong>Why you might connect</strong>
              <p className="body">{m.why}</p>
            </div>
          </section>

          <section className="panel">
            <div className="callout warm">
              <strong>Suggested first activity</strong>
              <p>{m.activity}</p>
            </div>

            {match === "on" && (
              <div className="stack">
                <button className="btn-primary" onClick={() => setMatch("requested")}>I&apos;d like to connect</button>
                <button className="btn-secondary" onClick={() => setMatch("passed")}>Not now</button>
              </div>
            )}
            {match === "requested" && (
              <div className="stack">
                <p className="body">You accepted. Waiting for {m.name} to accept too. Messaging stays locked until then.</p>
                <button className="btn-secondary" onClick={() => setMatch("mutual")}>Demo: {m.name} accepts</button>
              </div>
            )}
            {match === "mutual" && (
              <div className="callout">
                <strong>You both accepted.</strong>
                <p>Private messaging would open here. It is not part of this prototype.</p>
              </div>
            )}
            {match === "passed" && (
              <div className="stack">
                <p className="body">No problem. {m.name} is not told.</p>
                <button className="btn-secondary" onClick={() => setMatch("on")}>Undo</button>
              </div>
            )}
          </section>
          <p className="small full">
            Matching prioritizes shared goals, interests, schedules, comfort levels and consent, rather than physical
            appearance or perceived popularity. Both students must accept before private messaging becomes available.
          </p>
          <button className="btn-link" onClick={() => setMatch("off")}>Turn off TETHER Match</button>
        </>
      )}
    </div>
  );
}
