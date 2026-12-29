"use client";

import { useState } from "react";
import Link from "next/link";
import { useAppState } from "@/components/AppState";
import { matchIsReady } from "@/lib/match";

// Settings: only things this prototype can actually do.
export default function Settings() {
  const { nickname, setNickname, match, setMatch, matchPrefs, clearVisit } = useAppState();
  const [cleared, setCleared] = useState(false);
  // The switch only appears once Match is set up (consent given and an activity chosen).
  const matchReady = matchIsReady(matchPrefs);
  const matchOn = matchReady && match === "on";

  return (
    <div className="page">
      <h1 className="title">Settings</h1>
      <p className="body">Your choices stay in this browser tab only and clear when you close it.</p>

      <section className="panel">
        <div className="field">
          <label htmlFor="settings-nick">Nickname</label>
          <input
            id="settings-nick"
            value={nickname}
            maxLength={20}
            autoComplete="off"
            placeholder="A nickname you like"
            onChange={(e) => setNickname(e.target.value)}
          />
          <p className="small">Please don&apos;t use your real name.</p>
        </div>
      </section>

      <section className="panel">
        {matchReady ? (
          <div className="setting-row">
            <div>
              <strong className="h3">tether Match</strong>
              <p className="small">Opt-in. Turn it off anytime and no suggestions are shown. Your choices are kept for this visit.</p>
            </div>
            <button
              role="switch"
              aria-checked={matchOn}
              aria-label="tether Match"
              className={`switch${matchOn ? " is-on" : ""}`}
              onClick={() => setMatch(matchOn ? "off" : "on")}
            >
              <span />
            </button>
          </div>
        ) : (
          <>
            <strong className="h3">tether Match</strong>
            <p className="small">Off. To turn it on, first choose what you&apos;d like to do with someone.</p>
            <Link href="/connect?tab=match" className="btn-secondary">Set up tether Match</Link>
          </>
        )}
      </section>

      <section className="panel">
        <strong className="h3">Feature guide</strong>
        <p className="small">The three-card introduction to what tether does.</p>
        <Link href="/guide?reopen=1" className="btn-secondary">View the feature guide</Link>
      </section>

      <section className="panel">
        <strong className="h3">Clear this visit</strong>
        <p className="small">
          Removes your check-in answers, your own words about your score, challenge reflections, Circle interests and Match choices from this visit.
        </p>
        <button
          className="btn-secondary"
          onClick={() => { clearVisit(); setCleared(true); }}
        >
          {cleared ? "Cleared ✓" : "Clear this visit"}
        </button>
      </section>

      <p className="small full">
        tether is a self-reflection tool. It is not a diagnosis or a substitute for professional care.
      </p>
    </div>
  );
}
