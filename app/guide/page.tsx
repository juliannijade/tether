"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import FlowTop from "@/components/FlowTop";

// Step 3: short feature guide. 3 cards, can be skipped, and reopened from Settings.
const cards = [
  {
    title: "What we measure",
    text: "How connected and included you feel right now, based on your own answers.",
    note: "A short self-reflection. It is not a test and not a diagnosis.",
  },
  {
    title: "Challenges",
    text: "Small offline actions, then a short reflection.",
    note: "You choose what to try and when. No photos or posting needed.",
  },
  {
    title: "Support",
    text: "Contacts you can view anytime.",
    note: "Peer support is planned and not available yet.",
    planned: true,
  },
];

function Guide() {
  const reopened = useSearchParams().get("reopen") === "1";
  const [i, setI] = useState(0);
  const card = cards[i];
  const last = i === cards.length - 1;
  const exit = reopened ? "/you?tab=settings" : "/about";

  return (
    <main className="flow">
      {reopened ? <FlowTop back="/you?tab=settings" /> : <FlowTop back="/consent" step="Step 3 of 8" />}

      <div className="guide-head">
        <h1 className="title">How tether. works</h1>
        <Link href={exit} className="btn-link">Skip</Link>
      </div>

      <div className="progress" aria-hidden>
        {cards.map((_, n) => <span key={n} className={n <= i ? "done" : ""} />)}
      </div>

      <section key={i} className="panel guide-card" aria-live="polite">
        <p className="eyebrow">{i + 1} OF {cards.length}</p>
        <h2 className="h2">{card.title}</h2>
        <p className="lead">{card.text}</p>
        <p className="small">
          {card.planned && <span className="badge-planned" style={{ marginRight: 8 }}>Planned</span>}
          {card.note}
        </p>
      </section>

      <div className="actions">
        {last ? (
          <Link href={exit} className="btn-primary">{reopened ? "Done" : "Continue"}</Link>
        ) : (
          <button className="btn-primary" onClick={() => setI(i + 1)}>Next</button>
        )}
        {i > 0 && <button className="btn-secondary" onClick={() => setI(i - 1)}>Previous card</button>}
      </div>
    </main>
  );
}

export default function GuidePage() {
  return (
    <Suspense>
      <Guide />
    </Suspense>
  );
}
