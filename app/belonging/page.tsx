"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import FlowTop from "@/components/FlowTop";
import { useAppState } from "@/components/AppState";
import { SCORE_DISCLAIMER, belongingQuestions, scale } from "@/lib/data";

// Step 5: Belonging. 4 questions, one per screen, rated 1 (strongly disagree) to 5 (strongly agree).
// Also used to retake the check from the Score tab (?retake=1).
function Belonging() {
  const router = useRouter();
  const retake = useSearchParams().get("retake") === "1";
  const { answers, setAnswer } = useAppState();
  const [i, setI] = useState(0);
  const chosen = answers[i];
  const last = i === belongingQuestions.length - 1;
  const leave = retake ? "/you?tab=score" : "/my-challenges";

  return (
    <main className="flow">
      {i === 0 ? (
        <FlowTop back={retake ? "/you?tab=score" : "/about"} step={retake ? undefined : "Step 5 of 8"} />
      ) : (
        <div className="flow-top">
          <button className="back" onClick={() => setI(i - 1)}>← Back</button>
        </div>
      )}

      <p className="step">Human Connection Score · Question {i + 1} of {belongingQuestions.length}</p>
      <div className="progress" aria-hidden>
        {belongingQuestions.map((_, n) => <span key={n} className={n <= i ? "done" : ""} />)}
      </div>

      {/* key={i} re-mounts these on each question so they animate in again */}
      <h1 key={`q-${i}`} className="title question">{belongingQuestions[i]}</h1>

      <div key={`a-${i}`} className="stack" role="radiogroup" aria-label="Rate from 1 (strongly disagree) to 5 (strongly agree)">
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

      <p className="small">{SCORE_DISCLAIMER}</p>

      <div className="actions">
        <button
          className="btn-primary"
          disabled={chosen == null}
          onClick={() => (last ? router.push(leave) : setI(i + 1))}
        >
          {last ? "Continue" : "Next"}
        </button>
      </div>
    </main>
  );
}

export default function BelongingPage() {
  return (
    <Suspense>
      <Belonging />
    </Suspense>
  );
}
