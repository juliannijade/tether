"use client";

import Link from "next/link";
import { useScores } from "@/components/useScores";
import ScoreRing from "@/components/ScoreRing";
import SupportNudge from "@/components/SupportNudge";

// Feature 1: Human Connection Score
export default function Score() {
  const { total, items, isSample } = useScores();

  return (
    <div className="page">
      <p className="eyebrow">FEATURE 1</p>
      <h1 className="title">Human Connection Score</h1>
      <p className="body">
        Like a fitness tracker for your social wellness. It helps you notice how connected you feel, privately.
      </p>

      <section className="panel">
        <div className="hcs-head">
          <ScoreRing value={total} />
          <div>
            <span className={`badge-planned${isSample ? "" : " on"}`}>{isSample ? "Sample" : "Your reflection"}</span>
            <p className="small" style={{ marginTop: 8 }}>
              Illustrative scoring model — equal weighting for demonstration only.
            </p>
          </div>
        </div>
        <ul className="bars">
          {items.map((d) => (
            <li key={d.id}>
              <div className="bar-row"><span>{d.label}</span><strong>{d.value}</strong></div>
              <div className="bar"><span style={{ width: `${d.value}%` }} /></div>
            </li>
          ))}
        </ul>
        <p className="small">This is a self-reflection, not a diagnosis.</p>
      </section>

      <section className="callout warm">
        <strong>What this score is not</strong>
        <ul className="bullets">
          <li>Not a popularity score</li>
          <li>Not a leaderboard. It is never compared with anyone.</li>
          <li>Not a diagnostic tool</li>
          <li>Not something your university sees or uses to judge you</li>
        </ul>
      </section>

      <Link href="/score/check" className="btn-primary">
        {isSample ? "Take the 4-question check-in" : "Retake the check-in"}
      </Link>

      <p className="small">
        The final HCS should be developed using established social connection, loneliness and social support
        measures, subject to appropriate permissions and psychometric validation. The questions in this prototype are drafts.
      </p>

      <SupportNudge />
    </div>
  );
}
