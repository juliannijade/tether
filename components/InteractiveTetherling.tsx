"use client";

import { useState } from "react";
import TetherlingMascot, { type TetherlingExpression } from "./TetherlingMascot";
import styles from "./InteractiveTetherling.module.css";

// Tetherling on the start page: each tap (or Enter/Space) shows the next expression with a little bounce.
const CYCLE: { expression: TetherlingExpression; mood: string }[] = [
  { expression: "neutral", mood: "calm" },
  { expression: "happy", mood: "happy" },
  { expression: "excited", mood: "excited" },
  { expression: "wink", mood: "winking" },
  { expression: "curious", mood: "curious" },
];

export default function InteractiveTetherling({ className }: { className?: string }) {
  const [taps, setTaps] = useState(0);
  const current = CYCLE[taps % CYCLE.length];
  // Two identical animations, alternated, so the bounce replays on every tap without remounting the images.
  const bounce = taps === 0 ? undefined : taps % 2 ? styles.bounceA : styles.bounceB;

  return (
    <button
      type="button"
      className={styles.button}
      onClick={() => setTaps((n) => n + 1)}
      aria-label="Tetherling, the tether. mascot. Tap to change its expression."
    >
      <span className={bounce} style={{ display: "block" }}>
        <TetherlingMascot expression={current.expression} className={className} />
      </span>
      <span className="sr-only" aria-live="polite">{taps > 0 ? `Tetherling looks ${current.mood}.` : ""}</span>
    </button>
  );
}
