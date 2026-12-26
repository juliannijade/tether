"use client";

import Link from "next/link";
import { useAppState } from "@/components/AppState";
import FlowTop from "@/components/FlowTop";
import { interestOptions, yearLevels } from "@/lib/data";

// Step 4: About me. Nickname only (no real names), year level, and interests.
export default function About() {
  const { nickname, setNickname, yearLevel, setYearLevel, interests, toggleInterest } = useAppState();
  const ready = nickname.trim().length > 0 && yearLevel !== "";

  return (
    <main className="flow">
      <FlowTop back="/guide" step="Step 4 of 8" />
      <h1 className="title">About me</h1>

      <div className="panel">
        <div className="field">
          <label htmlFor="nick">Nickname</label>
          <input
            id="nick"
            value={nickname}
            maxLength={20}
            autoComplete="off"
            placeholder="A nickname you like"
            onChange={(e) => setNickname(e.target.value)}
          />
          <p className="small">Please don&apos;t use your real name.</p>
        </div>

        <div className="field">
          <span id="year-label" className="label">Year level</span>
          <div className="chips" role="radiogroup" aria-labelledby="year-label">
            {yearLevels.map((y) => (
              <button
                key={y}
                role="radio"
                aria-checked={yearLevel === y}
                className={`chip${yearLevel === y ? " is-on" : ""}`}
                onClick={() => setYearLevel(y)}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <span id="interests-label" className="label">Interests <span className="small">(tap to choose, any number)</span></span>
          <div className="chips" role="group" aria-labelledby="interests-label">
            {interestOptions.map((o) => {
              const on = interests.includes(o.id);
              return (
                <button key={o.id} className={`chip${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => toggleInterest(o.id)}>
                  {o.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="actions">
        <Link href="/belonging" className="btn-primary" aria-disabled={!ready} tabIndex={ready ? 0 : -1}>Continue</Link>
        {!ready && <p className="small center">Add a nickname and choose your year level to continue.</p>}
      </div>
    </main>
  );
}
