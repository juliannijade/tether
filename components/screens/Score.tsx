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

// "Does this number feel true to you?" The student, not the number, is the judge.
// Their answer is only for their own self-awareness: it never changes the score and nobody else sees it.
const FEELINGS = [
  { id: "right", label: "About right", reply: "Good to know. You are the best judge of your own connections." },
  { id: "high", label: "Higher than I feel", reply: "That's useful to notice. Your own sense matters more than the number. A few words below can help." },
  { id: "low", label: "Lower than I feel", reply: "That's useful to notice. The number is only four quick answers, so it can miss things. How you feel matters more." },
  { id: "unsure", label: "Not sure", reply: "That's okay. It can take time to know. You can check in again anytime." },
] as const;

// Feature 1: Human Connection Score, result screen.
export default function Score() {
  const { answers, setAnswer, goals, note, setNote, scoreFeeling, setScoreFeeling } = useAppState();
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
  // The answer only counts for the score it was given for, so a retake starts fresh.
  const feeling = scoreFeeling && scoreFeeling.score === total ? scoreFeeling.value : null;
  const feelingReply = FEELINGS.find((f) => f.id === feeling)?.reply;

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
            <p className="small">A snapshot of how you feel right now, not a grade. There is no target score.</p>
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

      {/* Your own view: you are the judge of your connections, not the number. Never scored or analysed. */}
      <section className="panel result-block">
        <p className="eyebrow">YOUR OWN VIEW</p>
        <h2 className="h3">Does this number feel true to you?</h2>
        <div className="stack" role="radiogroup" aria-label="Does this number feel true to you?">
          {FEELINGS.map((f) => (
            <button
              key={f.id}
              role="radio"
              aria-checked={feeling === f.id}
              className="option"
              onClick={() => setScoreFeeling({ score: total, value: f.id })}
            >
              {f.label}
            </button>
          ))}
        </div>
        {feelingReply && <p className="small" aria-live="polite">{feelingReply}</p>}
        <div className="field">
          <label htmlFor="score-note">In your own words (optional)</label>
          <textarea
            id="score-note"
            value={note}
            maxLength={1000}
            placeholder="What's been on your mind about your connections lately?"
            onChange={(e) => setNote(e.target.value)}
          />
          <p className="small">Only you can see this. It isn&apos;t scored or analysed, and it stays in this browser tab.</p>
        </div>
      </section>

      <section className="callout warm result-block">
        <strong>Good to remember</strong>
        <p>
          Feeling disconnected, having misunderstandings and even conflicts are a normal part of relationships, and they
          can help us learn and grow. A lower number is not a bad result.
        </p>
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
