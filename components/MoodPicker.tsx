"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Mascot, { type Mood } from "./Mascot";
import { ArrowLeftIcon, CheckIcon } from "./Icons";

const moods: Mood[] = ["Anxious", "Happy", "Upset", "Calm", "Tired"];

export default function MoodPicker() {
  const [mood, setMood] = useState<Mood>("Happy");
  const [saved, setSaved] = useState(false);
  const selectedRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    selectedRef.current?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [mood]);

  return (
    <section className="checkin">
      <div className="checkin-top">
        <Link href="/reflections" className="icon-btn" aria-label="Back">
          <ArrowLeftIcon />
        </Link>
        <button
          className={`icon-btn${saved ? " is-on" : ""}`}
          onClick={() => setSaved(true)}
          aria-label="Save check-in"
        >
          <CheckIcon />
        </button>
      </div>

      <div className="mascot-wrap"><Mascot mood={mood} /></div>

      <h1 className="title">How are you<br />feeling right now?</h1>
      <p className="subtitle">{saved ? `Saved. You're feeling ${mood.toLowerCase()}.` : "Select the closest match"}</p>

      <div className="wave" aria-hidden>
        {Array.from({ length: 31 }).map((_, i) => (
          <span key={i} style={{ height: `${10 + Math.abs(15 - i) * -1.200 + 18}px`, opacity: 1 - Math.abs(15 - i) / 18 }} />
        ))}
      </div>

      <div className="mood-row" role="radiogroup" aria-label="Mood">
        {moods.map((m) => (
          <button
            key={m}
            ref={m === mood ? selectedRef : undefined}
            role="radio"
            aria-checked={m === mood}
            className={`mood${m === mood ? " is-selected" : ""}`}
            onClick={() => { setMood(m); setSaved(false); }}
          >
            {m}
          </button>
        ))}
      </div>
    </section>
  );
}
