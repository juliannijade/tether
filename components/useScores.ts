"use client";

import { useAppState } from "./AppState";
import { dimensions, overall, toPoints } from "@/lib/data";

/** Uses the student's check-in answers if complete, otherwise the sample values from the brief. */
export function useScores() {
  const { answers } = useAppState();
  const complete = answers.every((a) => a != null);
  const values = dimensions.map((d, i) => (complete ? toPoints(answers[i] as number) : d.sample));
  return {
    isSample: !complete,
    total: overall(values),
    items: dimensions.map((d, i) => ({ ...d, value: values[i] })),
  };
}
