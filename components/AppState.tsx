"use client";

import { createContext, useContext, useState } from "react";

// Held in memory only. Nothing is saved, and refreshing the page clears it.
export type MatchStatus = "off" | "on" | "requested" | "mutual" | "passed";

const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

type State = {
  adult: boolean;
  setAdult: (v: boolean) => void;

  // About me
  nickname: string;
  setNickname: (v: string) => void;
  yearLevel: string;
  setYearLevel: (v: string) => void;
  interests: string[];
  toggleInterest: (id: string) => void;

  // Connection check: 4 belonging answers, each 1 to 5
  answers: (number | null)[];
  setAnswer: (i: number, v: number) => void;

  // My challenges (any number) and my goals (1 or 2)
  struggles: string[];
  toggleStruggle: (id: string) => void;
  clearStruggles: () => void;
  goals: string[];
  toggleGoal: (id: string) => void;

  done: Record<string, string>; // challenge id -> feeling
  markDone: (id: string, feeling: string) => void;
  circles: string[];
  toggleCircle: (id: string) => void;
  match: MatchStatus;
  setMatch: (v: MatchStatus) => void;
  /** Clears what was entered this visit (answers, challenges, goals, reflections, circles, Match). Keeps consent, nickname, year and interests. */
  clearVisit: () => void;
};

const Ctx = createContext<State | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [adult, setAdult] = useState(false);
  const [nickname, setNickname] = useState("");
  const [yearLevel, setYearLevel] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null, null]);
  const [struggles, setStruggles] = useState<string[]>([]);
  const [goals, setGoals] = useState<string[]>([]);
  const [done, setDone] = useState<Record<string, string>>({});
  const [circles, setCircles] = useState<string[]>([]);
  const [match, setMatch] = useState<MatchStatus>("off");

  const value: State = {
    adult,
    setAdult,
    nickname,
    setNickname,
    yearLevel,
    setYearLevel,
    interests,
    toggleInterest: (id) => setInterests((l) => toggle(l, id)),
    answers,
    setAnswer: (i, v) => setAnswers((a) => a.map((x, n) => (n === i ? v : x))),
    struggles,
    toggleStruggle: (id) => setStruggles((l) => toggle(l, id)),
    clearStruggles: () => setStruggles([]),
    // At most 2 goals: picking a third is ignored until one is unselected.
    goals,
    toggleGoal: (id) => setGoals((l) => (l.includes(id) ? l.filter((x) => x !== id) : l.length >= 2 ? l : [...l, id])),
    done,
    markDone: (id, feeling) => setDone((d) => ({ ...d, [id]: feeling })),
    circles,
    toggleCircle: (id) => setCircles((c) => toggle(c, id)),
    match,
    setMatch,
    clearVisit: () => {
      setAnswers([null, null, null, null]);
      setStruggles([]);
      setGoals([]);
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
