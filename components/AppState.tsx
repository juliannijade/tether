"use client";

import { createContext, useContext, useEffect, useState } from "react";

// Answers are kept in this browser tab's sessionStorage, so they survive a page reload.
// Nothing is sent to a server. The browser clears it automatically when the tab is closed.
export type MatchStatus = "off" | "on" | "requested" | "mutual" | "passed";

const STORAGE_KEY = "tether-session";

type Saved = {
  adult: boolean;
  nickname: string;
  yearLevel: string;
  interests: string[];
  answers: (number | null)[];
  struggles: string[];
  goals: string[];
  done: Record<string, string>;
  circles: string[];
  match: MatchStatus;
  note: string;
  scoreFeeling: ScoreFeeling | null;
};

/** How the student feels about their own number. `score` ties the answer to the score it was given for. */
export type ScoreFeeling = { score: number; value: "right" | "high" | "low" | "unsure" };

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

  // Reflection on the score, for the student's own self-awareness. Never scored or analysed.
  note: string;
  setNote: (v: string) => void;
  scoreFeeling: ScoreFeeling | null;
  setScoreFeeling: (v: ScoreFeeling | null) => void;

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
  const [note, setNote] = useState("");
  const [scoreFeeling, setScoreFeeling] = useState<ScoreFeeling | null>(null);

  // Restore this tab's answers after a reload. Runs once, after the first render,
  // so the server and the browser start with the same empty values.
  const [restored, setRestored] = useState(false);
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const s = JSON.parse(raw) as Partial<Saved>;
        if (typeof s.adult === "boolean") setAdult(s.adult);
        if (typeof s.nickname === "string") setNickname(s.nickname);
        if (typeof s.yearLevel === "string") setYearLevel(s.yearLevel);
        if (Array.isArray(s.interests)) setInterests(s.interests);
        if (Array.isArray(s.answers) && s.answers.length === 4) setAnswers(s.answers);
        if (Array.isArray(s.struggles)) setStruggles(s.struggles);
        if (Array.isArray(s.goals)) setGoals(s.goals.slice(0, 2));
        if (s.done && typeof s.done === "object") setDone(s.done);
        if (Array.isArray(s.circles)) setCircles(s.circles);
        if (typeof s.match === "string") setMatch(s.match);
        if (typeof s.note === "string") setNote(s.note.slice(0, 1000));
        if (s.scoreFeeling && typeof s.scoreFeeling.score === "number") setScoreFeeling(s.scoreFeeling);
      }
    } catch {
      // Storage blocked or unreadable: carry on with an empty session.
    }
    setRestored(true);
  }, []);

  // Keep this tab's copy up to date. Waits until restore has run, so it never overwrites saved answers with blanks.
  useEffect(() => {
    if (!restored) return;
    const saved: Saved = { adult, nickname, yearLevel, interests, answers, struggles, goals, done, circles, match, note, scoreFeeling };
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Storage full or blocked: the app still works for this page view.
    }
  }, [restored, adult, nickname, yearLevel, interests, answers, struggles, goals, done, circles, match, note, scoreFeeling]);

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
    note,
    setNote: (v) => setNote(v.slice(0, 1000)),
    scoreFeeling,
    setScoreFeeling,
    clearVisit: () => {
      setNote("");
      setScoreFeeling(null);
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
