"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { MATCH_OTHER_MAX, matchActivities, MATCH_OTHER_ID, matchQuestions } from "@/lib/data";
import { emptyMatchPrefs, type MatchPrefs } from "@/lib/match";

// Answers are kept in this browser tab's sessionStorage, so they survive a page reload.
// Nothing is sent to a server. The browser clears it automatically when the tab is closed.

/** tether Match on or off. Turning it off keeps the student's choices, so turning it on again is one tap. */
export type MatchStatus = "off" | "on";
/** The student's answer to one suggestion. "mutual" is reached with the demo button. */
export type MatchReply = "requested" | "mutual" | "passed";

const MATCH_ACTIVITY_IDS = [...matchActivities.map((a) => a.id), MATCH_OTHER_ID];
const optionIds = (q: string) => matchQuestions.find((x) => x.id === q)?.options.map((o) => o.id) ?? [];

/** Restores saved Match answers, keeping only values the app knows about. */
function readMatchPrefs(v: unknown): MatchPrefs {
  if (!v || typeof v !== "object") return emptyMatchPrefs;
  const p = v as Partial<Record<keyof MatchPrefs, unknown>>;
  const pick = (q: string, x: unknown) => (typeof x === "string" && optionIds(q).includes(x) ? x : null);
  return {
    agreed: p.agreed === true,
    activities: Array.isArray(p.activities) ? p.activities.filter((a): a is string => typeof a === "string" && MATCH_ACTIVITY_IDS.includes(a)) : [],
    other: typeof p.other === "string" ? p.other.slice(0, MATCH_OTHER_MAX) : "",
    groupSize: pick("groupSize", p.groupSize),
    place: pick("place", p.place),
    times: Array.isArray(p.times) ? p.times.filter((t): t is string => typeof t === "string" && optionIds("times").includes(t)) : [],
    chat: pick("chat", p.chat),
  };
}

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
  matchPrefs: MatchPrefs;
  matchReplies: Record<string, MatchReply>;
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
  /** What the student wants to do with someone, their consent and their getting-to-know-you answers. */
  matchPrefs: MatchPrefs;
  setMatchPrefs: (v: MatchPrefs) => void;
  /** Answers to individual suggestions, keyed by suggestion id. */
  matchReplies: Record<string, MatchReply>;
  setMatchReply: (id: string, v: MatchReply | null) => void;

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
  const [matchPrefs, setMatchPrefs] = useState<MatchPrefs>(emptyMatchPrefs);
  const [matchReplies, setMatchReplies] = useState<Record<string, MatchReply>>({});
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
        // Older saves used "requested", "mutual" and "passed" here; those start over as "off".
        if (s.match === "on") setMatch("on");
        setMatchPrefs(readMatchPrefs(s.matchPrefs));
        if (s.matchReplies && typeof s.matchReplies === "object") {
          const ok: Record<string, MatchReply> = {};
          for (const [k, v] of Object.entries(s.matchReplies)) if (v === "requested" || v === "mutual" || v === "passed") ok[k] = v;
          setMatchReplies(ok);
        }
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
    const saved: Saved = { adult, nickname, yearLevel, interests, answers, struggles, goals, done, circles, match, matchPrefs, matchReplies, note, scoreFeeling };
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Storage full or blocked: the app still works for this page view.
    }
  }, [restored, adult, nickname, yearLevel, interests, answers, struggles, goals, done, circles, match, matchPrefs, matchReplies, note, scoreFeeling]);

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
    matchPrefs,
    setMatchPrefs: (v) => setMatchPrefs({ ...v, other: v.other.slice(0, MATCH_OTHER_MAX) }),
    matchReplies,
    setMatchReply: (id, v) =>
      setMatchReplies((r) => {
        const next = { ...r };
        if (v) next[id] = v;
        else delete next[id];
        return next;
      }),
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
      setMatchPrefs(emptyMatchPrefs);
      setMatchReplies({});
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppState() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAppState must be used inside AppStateProvider");
  return v;
}
