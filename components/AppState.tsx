"use client";

import { createContext, useContext, useState } from "react";

// Held in memory only. Nothing is saved, and refreshing the page clears it.
export type MatchStatus = "off" | "on" | "requested" | "mutual" | "passed";

type State = {
  adult: boolean;
  setAdult: (v: boolean) => void;
  nickname: string;
  setNickname: (v: string) => void;
  answers: (number | null)[];
  setAnswer: (i: number, v: number) => void;
  done: Record<string, string>; // challenge id -> feeling
  markDone: (id: string, feeling: string) => void;
  circles: string[];
  toggleCircle: (id: string) => void;
  match: MatchStatus;
  setMatch: (v: MatchStatus) => void;
  /** Clears everything entered this visit (answers, reflections, circles, Match). Keeps the 18+ consent and nickname. */
  clearVisit: () => void;
};

const Ctx = createContext<State | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [adult, setAdult] = useState(false);
  const [nickname, setNickname] = useState("");
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null, null]);
  const [done, setDone] = useState<Record<string, string>>({});
  const [circles, setCircles] = useState<string[]>([]);
  const [match, setMatch] = useState<MatchStatus>("off");

  const value: State = {
    adult,
    setAdult,
    nickname,
    setNickname,
    answers,
    setAnswer: (i, v) => setAnswers((a) => a.map((x, n) => (n === i ? v : x))),
    done,
    markDone: (id, feeling) => setDone((d) => ({ ...d, [id]: feeling })),
    circles,
    toggleCircle: (id) =>
      setCircles((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id])),
    match,
    setMatch,
    clearVisit: () => {
      setAnswers([null, null, null, null]);
      setDone({});
      setCircles([]);
      setMatch("off");
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppState() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAppState must be used inside AppStateProvider");
  return v;
}
