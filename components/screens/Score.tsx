"use client";

import Link from "next/link";
import { useScores } from "@/components/useScores";
import ScoreRing from "@/components/ScoreRing";
import SupportNudge from "@/components/SupportNudge";
import { SCORE_DISCLAIMER, scale } from "@/lib/data";

// Feature 1: Connection check (the Human Connection Score)
export default function Score() {
  const { answered, total, items } = useScores();

  return (
    <div className="page">
      <p className="eyebrow">FEATURE 1</p>
      <h1 className="title">Connection check</h1>
      <p className="body">
        Like a fitness tracker for your social wellness. It helps you notice how connected and included you feel, privately.
      </p>

      {answered && total !== null ? (
        <section className="panel">
          <div className="hcs-head">
            <ScoreRing value={total} />
            <div className="stack">
              <p className="small">{SCORE_DISCLAIMER}</p>
              <Link href="/how-it-works" className="btn-link">How is this calculated?</Link>
            </div>
          </div>
          <ul className="bars">
            {items.map((d) => (
              <li key={d.statement}>
                <div className="bar-row"><span>{d.statement}</span><strong>{d.answer} of 5</strong></div>
                <div className="bar"><span style={{ width: `${(((d.answer as number) - 1) / 4) * 100}%` }} /></div>
                <p className="small">{scale[(d.answer as number) - 1]}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="panel">
          <div className="empty-state">
            <p className="body">You haven&apos;t done the connection check yet. It takes 4 short questions.</p>
          </div>
          <p className="small">{SCORE_DISCLAIMER}</p>
        </section>
      )}

      <section className="callout warm">
        <strong>What this is not</strong>
        <ul className="bullets">
          <li>Not a popularity score, and never ranked or compared with anyone</li>
          <li>Not a diagnostic tool</li>
          <li>Not something your university sees or uses to judge you</li>
        </ul>
      </section>

      <Link href="/belonging?retake=1" className="btn-primary">
        {answered ? "Retake the check" : "Take the connection check"}
      </Link>

      <p className="small">
        The questions here are untested drafts. A final version should be developed using established social connection,
        loneliness and social support measures, subject to appropriate permissions and psychometric validation.
      </p>

      <SupportNudge />
    </div>
  );
}
