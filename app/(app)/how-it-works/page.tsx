"use client";

import Link from "next/link";
import SupportNudge from "@/components/SupportNudge";
import { useScores } from "@/components/useScores";
import { SCORE_DISCLAIMER, belongingQuestions } from "@/lib/data";

// How the Human Connection Score is calculated.
export default function HowItWorks() {
  const { answered, total, average, items } = useScores();

  return (
    <div className="page">
      <div className="flow-top"><Link href="/you?tab=score" className="back">← Back</Link></div>
      <h1 className="title">How is this calculated?</h1>
      <p className="body">The Human Connection Score is a simple average of your own answers, turned into a number from 0 to 100.</p>

      <section className="panel">
        <ol className="steps">
          <li>You rate {belongingQuestions.length} statements from 1 (strongly disagree) to 5 (strongly agree).</li>
          <li>We take the average of your four ratings.</li>
          <li>Score = ((average − 1) ÷ 4) × 100, rounded to the nearest whole number.</li>
        </ol>
        <p className="small">Example: ratings of 4, 3, 5 and 4 average 4, and ((4 − 1) ÷ 4) × 100 = 75.</p>
      </section>

      {answered && total !== null && average !== null && (
        <section className="callout">
          <strong>Your numbers</strong>
          <p>
            Your ratings: {items.map((d) => d.answer).join(", ")}. Average: {average.toFixed(2)}. Score: ((
            {average.toFixed(2)} − 1) ÷ 4) × 100 = {total}.
          </p>
        </section>
      )}

      <section className="callout warm">
        <strong>Good to know</strong>
        <ul className="bullets">
          <li>Your challenges, goals and interests do not change the score. They only help suggest activities.</li>
          <li>There are no rankings and no &quot;good&quot; or &quot;bad&quot; scores.</li>
          <li>{SCORE_DISCLAIMER}</li>
        </ul>
      </section>

      <SupportNudge />
    </div>
  );
}
