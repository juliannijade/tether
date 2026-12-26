"use client";

import { useState } from "react";
import Link from "next/link";
import { useAppState } from "@/components/AppState";
import { challenges } from "@/lib/data";
import ChallengeArt from "@/components/ChallengeArt";

// Feature 2: Reconnection Challenges
const timeFilters = [
  { label: "Any time", max: Infinity },
  { label: "5 min", max: 5 },
  { label: "Up to 15 min", max: 15 },
  { label: "Up to 30 min", max: 30 },
];

export default function Challenges() {
  const { done } = useAppState();
  const [max, setMax] = useState(Infinity);
  const list = challenges.filter((c) => c.minutes <= max);

  return (
    <div className="page">
      <p className="eyebrow">FEATURE 2</p>
      <h1 className="title">Reconnection Challenges</h1>
      <p className="body">Small, offline actions that turn awareness into real connection.</p>

      <div className="chips" role="group" aria-label="How much time do you have?">
        {timeFilters.map((f) => (
          <button key={f.label} className={`chip${max === f.max ? " is-on" : ""}`} aria-pressed={max === f.max} onClick={() => setMax(f.max)}>
            {f.label}
          </button>
        ))}
      </div>

      <ul className="grid full">
        {list.map((c) => (
          <li key={c.id}>
            <Link href={`/challenges/${c.id}`} className="card">
              <ChallengeArt id={c.id} />
              <div className="card-top">
                <span className="tag">{c.tag}</span>
                {done[c.id] && <span className="badge-planned on">Done</span>}
              </div>
              <strong className="h3">{c.title}</strong>
              <p className="small">{c.text}</p>
              <div className="card-foot">
                <span className="meta">{c.minutes} minutes</span>
                <span className="card-cta">{done[c.id] ? "View" : "Start"} →</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <p className="small">
        In this prototype, suggestions only use the time you have. Later, they could also consider your comfort
        level, connection goals, previous activities and feedback.
      </p>
    </div>
  );
}
