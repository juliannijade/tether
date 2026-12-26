"use client";

import { useAppState } from "./AppState";
import { average, belongingQuestions, connectionScore } from "@/lib/data";

/** The Connection check result. `total` is null until all 4 questions are answered. */
export function useScores() {
  const { answers } = useAppState();
  const answered = answers.every((a) => a != null);
  const given = answers as number[];
  return {
    answered,
    total: answered ? connectionScore(given) : null,
    average: answered ? average(given) : null,
    items: belongingQuestions.map((statement, i) => ({ statement, answer: answers[i] })),
  };
}
