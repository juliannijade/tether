"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppState } from "@/components/AppState";
import { dimensions, scale } from "@/lib/data";

// HCS check-in: one draft question per dimension, one per screen
export default function Check() {
  const router = useRouter();
  const { answers, setAnswer } = useAppState();
  const [i, setI] = useState(0);
  const chosen = answers[i];
  const last = i === dimensions.length - 1;

  return (
    <div className="page single">
      <div className="flow-top">
        {i === 0 ? (
          <Link href="/you?tab=score" className="back">← Back</Link>
        ) : (
          <button className="back" onClick={() => setI(i - 1)}>← Back</button>
        )}
        <span className="step">Question {i + 1} of {dimensions.length}</span>
      </div>

      <div className="progress" aria-hidden>
        {dimensions.map((_, n) => <span key={n} className={n <= i ? "done" : ""} />)}
      </div>

      {/* key={i} re-mounts these on each question so they animate in again */}
      <span key={`tag-${i}`} className="draft-tag">Draft question · {dimensions[i].label}</span>
      <h1 key={`q-${i}`} className="title question">{dimensions[i].question}</h1>

      <div key={`a-${i}`} className="stack" role="radiogroup" aria-label="Choose one answer">
        {scale.map((label, n) => (
          <button
            key={label}
            role="radio"
            aria-checked={chosen === n + 1}
            className="option"
            onClick={() => setAnswer(i, n + 1)}
          >
            <span className="num">{n + 1}</span>
            {label}
          </button>
        ))}
      </div>

      <button
        className="btn-primary"
        disabled={chosen == null}
        onClick={() => (last ? router.push("/you?tab=score") : setI(i + 1))}
      >
        {last ? "See my reflection" : "Next"}
      </button>
    </div>
  );
}
