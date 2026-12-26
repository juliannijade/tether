"use client";

import { useState } from "react";
import Link from "next/link";
import { useAppState } from "@/components/AppState";
import { useScores } from "@/components/useScores";
import ScoreRing from "@/components/ScoreRing";
import SupportNudge from "@/components/SupportNudge";
import { SCORE_DISCLAIMER } from "@/lib/data";
import {
  SAMPLE_ANSWERS, SAMPLE_PREVIOUS_SCORE, actionsFor, changeText, insightText, motivation, previousFor, trendOf,
  type Lang, type Trend,
} from "@/lib/result";

const DEMO_OPTIONS: { id: Trend; label: string }[] = [
  { id: "up", label: "Up" },
  { id: "same", label: "Same" },
  { id: "down", label: "Down" },
  { id: "first", label: "First check-in" },
];

// Feature 1: Human Connection Score, result screen.
export default function Score() {
  const { answers, setAnswer, goals } = useAppState();
  const { answered, total } = useScores();

  const [lang, setLang] = useState<Lang>("en");
  const [demo, setDemo] = useState<Trend | null>(null); // null = use the sample previous score of 63
  const [actionIndex, setActionIndex] = useState(0);
  const [trying, setTrying] = useState<string | null>(null);

  const fillSampleAnswers = () => SAMPLE_ANSWERS.forEach((v, i) => setAnswer(i, v));

  if (!answered || total === null) {
    return (
      <div className="page">
        <p className="eyebrow">FEATURE 1</p>
        <h1 className="title">Human Connection Score</h1>
        <section className="panel">
          <div className="empty-state">
            <p className="body">You haven&apos;t checked in yet. It takes 4 short questions.</p>
            <Link href="/belonging?retake=1" className="btn-link">Start the check-in</Link>
          </div>
          <p className="small">{SCORE_DISCLAIMER}</p>
          <button className="btn-secondary" onClick={fillSampleAnswers}>Try with sample answers</button>
        </section>
        <SupportNudge />
      </div>
    );
  }

  const given = answers as number[];
  const previous = demo === null ? SAMPLE_PREVIOUS_SCORE : previousFor(demo, total);
  const trend = trendOf(total, previous);
  const points = previous === null ? 0 : Math.abs(total - previous);
  const actions = actionsFor(given, goals);
  const action = actions[actionIndex % actions.length];

  return (
    <div className="page">
      <p className="eyebrow">FEATURE 1</p>
      <h1 className="title">Human Connection Score</h1>

      {/* 1. Score */}
      <section className="panel result-block">
        <p className="eyebrow">CONNECTION CHECK</p>
        <div className="hcs-head">
          <ScoreRing value={total} />
          <div className="stack">
            <p className="small">{SCORE_DISCLAIMER}</p>
            <Link href="/how-it-works" className="btn-link">How is this calculated?</Link>
          </div>
        </div>
      </section>

      {/* 2. Change since last week (sample) */}
      <section className="panel result-block">
        <div className="result-row">
          <strong className="h3 change">{changeText(total, previous)}</strong>
          <span className="badge-planned">Sample data</span>
        </div>
        {previous !== null && <p className="small">Compared with a sample previous score of {previous}.</p>}
      </section>

      {/* 3. Motivational line, English or Bisaya */}
      <section className="callout result-block">
        <div className="result-row">
          <p className="lead">{motivation(trend, points, lang)}</p>
          <div className="lang-toggle" role="group" aria-label="Language">
            <button className={`chip${lang === "en" ? " is-on" : ""}`} aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button>
            <button className={`chip${lang === "ceb" ? " is-on" : ""}`} aria-pressed={lang === "ceb"} onClick={() => setLang("ceb")}>Bisaya</button>
          </div>
        </div>
      </section>

      {/* 4. Insight */}
      <section className="panel result-block">
        <p className="eyebrow">INSIGHT</p>
        <p className="body">{insightText(given)}</p>
      </section>

      {/* 5. One suggested action */}
      <section className="panel result-block">
        <p className="eyebrow">ONE THING TO TRY</p>
        <p className="lead">
          {action.text} <span className="small">(sample activity)</span>
        </p>
        {trying === action.id ? (
          <p className="small">Nice. Try it when it suits you, and see how it feels.</p>
        ) : (
          <div className="result-actions">
            <button className="btn-primary" onClick={() => setTrying(action.id)}>I&apos;ll try it</button>
            {actions.length > 1 && (
              <button className="btn-secondary" onClick={() => { setActionIndex((n) => n + 1); setTrying(null); }}>
                Show another
              </button>
            )}
          </div>
        )}
      </section>

      <SupportNudge />

      {/* Demo switch: for testing each message only. */}
      <section className="demo-box full">
        <p className="small"><strong>Demo:</strong> pick a change to test each message.</p>
        <div className="chips" role="group" aria-label="Demo change">
          {DEMO_OPTIONS.map((o) => (
            <button key={o.id} className={`chip${trend === o.id ? " is-on" : ""}`} aria-pressed={trend === o.id} onClick={() => setDemo(o.id)}>
              {o.label}
            </button>
          ))}
        </div>
      </section>

      <Link href="/belonging?retake=1" className="btn-link">Retake the check-in</Link>
    </div>
  );
}
