// tether Match rules. Simple, readable rules, no AI.
// A suggestion is always for an ACTIVITY first ("Study companion"), and a sample student second.
// "Why this fits" only ever uses the activity and the student's own answers: never looks or popularity.

import {
  MATCH_OTHER_ID,
  matchActivities,
  matchQuestions,
  sampleMatchStudents,
  type MatchActivity,
  type MatchStudent,
} from "./data";

export type MatchPrefs = {
  /** Ticked "I understand and agree" on the first screen. */
  agreed: boolean;
  /** Chosen activity ids. May include MATCH_OTHER_ID. */
  activities: string[];
  /** What the student typed under "Something else". */
  other: string;
  groupSize: string | null;
  place: string | null;
  times: string[];
  chat: string | null;
};

export const emptyMatchPrefs: MatchPrefs = {
  agreed: false,
  activities: [],
  other: "",
  groupSize: null,
  place: null,
  times: [],
  chat: null,
};

/* ---------- "Something else": matching typed activities ---------- */

// Words that don't say what the activity is, so they never count as a match on their own.
// Includes time and place words: "badminton on weekends" and "study on weekends" are different activities.
const IGNORED = new Set([
  "a", "an", "the", "and", "or", "but", "to", "of", "on", "in", "at", "for", "with", "by", "from", "into",
  "after", "before", "during", "around", "near", "about", "over", "under", "up", "out",
  "i", "me", "my", "we", "us", "our", "you", "your", "someone", "somebody", "people", "person", "friend", "friends",
  "buddy", "buddies", "partner", "partners", "companion", "together", "group", "groups",
  "go", "going", "do", "doing", "play", "playing", "try", "trying", "learn", "learning", "practice", "practicing",
  "practise", "practising", "watch", "watching", "join", "joining", "hang", "hanging", "get", "getting", "make", "making",
  "want", "would", "like", "love", "maybe", "also", "just", "really", "some", "any", "more", "new", "fun", "thing",
  "things", "stuff", "something", "else", "other", "etc",
  "weekend", "weekday", "morning", "afternoon", "evening", "night", "day", "daily", "week", "weekly",
  "time", "times", "every", "sometimes", "class", "school", "campus", "online", "up", "cebu",
]);

/** Singular form for simple English plurals, so "games" and "game" match. */
function singular(word: string): string {
  if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

/** The meaningful words in a typed activity, lowercased and singular. */
export function keywords(text: string): string[] {
  const words = text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // drop accents, so "ñ" and "n" compare the same
    .split(/[^a-z0-9]+/)
    .map(singular)
    .filter((w) => w.length >= 3 && !IGNORED.has(w));
  return [...new Set(words)];
}

/** Meaningful words two typed activities have in common. */
export function sharedKeywords(a: string, b: string): string[] {
  const other = new Set(keywords(b));
  return keywords(a).filter((w) => other.has(w));
}

/* ---------- Labels ---------- */

const optionLabel = (questionId: string, optionId: string | null | undefined) =>
  matchQuestions.find((q) => q.id === questionId)?.options.find((o) => o.id === optionId)?.label ?? "";

export const timeLabel = (id: string) => optionLabel("times", id);
export const answerLabel = optionLabel;

/** The activity as shown on a card and in headings. "Something else" uses the student's own words. */
export function activityTitle(id: string, other: string): string {
  if (id === MATCH_OTHER_ID) return other.trim() ? `“${other.trim()}”` : "Something else";
  return matchActivities.find((a) => a.id === id)?.short ?? id;
}

const findActivity = (id: string): MatchActivity | undefined => matchActivities.find((a) => a.id === id);

/** The "Something else" answer is only usable if it has at least one meaningful word. */
export const otherIsUsable = (text: string) => keywords(text).length > 0;

/* ---------- Suggestions ---------- */

export type Suggestion = {
  /** Unique per student and activity, used to remember "I'd like to join" or "Not this one". */
  id: string;
  activityId: string;
  student: MatchStudent;
  /** Short plan line: when, where and group size. */
  plan: string[];
  /** "Why this fits" lines. */
  reasons: string[];
  /** For "Something else": the words both students used. */
  sharedWords: string[];
  score: number;
};

const lc = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Online-only and campus-only can't meet each other; "either" fits both. */
const placesFit = (a: string | null, b: string) => !a || a === "any" || b === "any" || a === b;

function build(prefs: MatchPrefs, activityId: string, student: MatchStudent): Suggestion | null {
  const activity = findActivity(activityId);
  const isEvent = activity?.kind === "event";
  const reasons: string[] = [];
  const plan: string[] = [];
  let score = 0;
  let sharedWords: string[] = [];

  // 1. The shared activity. This is the only thing that makes someone a suggestion at all.
  if (activityId === MATCH_OTHER_ID) {
    if (!student.other) return null;
    sharedWords = sharedKeywords(prefs.other, student.other);
    if (sharedWords.length === 0) return null;
    const list = sharedWords.map((w) => `“${w}”`).join(" and ");
    reasons.push(`You both mentioned ${list}. ${student.nickname} wrote “${student.other}”.`);
    score += 3 * sharedWords.length;
  } else {
    if (!student.activities.includes(activityId)) return null;
    reasons.push(
      activityId === "study"
        ? "You're both looking for a study companion."
        : activityId === "paskuhan"
          ? "You'd both like company for UP Paskuhan."
          : "You're both interested in UP Walkout.",
    );
    score += 3;
  }

  // 2. Where and when. Events happen at UP Cebu on a set date, so these only apply to ongoing activities.
  if (isEvent) {
    plan.push("At UP Cebu", "Event date [to be confirmed]");
  } else {
    if (!placesFit(prefs.place, student.place)) return null;
    const sharedTimes = student.times.filter((t) => prefs.times.includes(t));
    if (sharedTimes.length) {
      reasons.push(`You're both free on ${sharedTimes.map((t) => lc(timeLabel(t))).join(" and ")}.`);
      score += 2 * sharedTimes.length;
      plan.push(timeLabel(sharedTimes[0]));
    } else if (student.times.length) {
      plan.push(`Usually free ${lc(timeLabel(student.times[0]))}`);
    }
    const place = prefs.place && prefs.place !== "any" ? prefs.place : student.place;
    if (place !== "any") plan.push(answerLabel("place", place));
    if (prefs.place && prefs.place !== "any" && prefs.place === student.place) {
      reasons.push(`You both prefer meeting ${lc(answerLabel("place", prefs.place))}.`);
      score += 1;
    }
  }

  // 3. Comfort: group size and how chatty. Only mentioned when both students picked the same thing.
  if (prefs.groupSize && prefs.groupSize !== "any" && prefs.groupSize === student.groupSize) {
    reasons.push(`You both prefer ${lc(answerLabel("groupSize", prefs.groupSize))}.`);
    score += 1;
  }
  const size = prefs.groupSize && prefs.groupSize !== "any" ? prefs.groupSize : student.groupSize;
  if (size !== "any") plan.push(size === "one" ? "One-on-one" : "Small group");
  if (prefs.chat && prefs.chat === student.chat) {
    reasons.push(
      prefs.chat === "quiet"
        ? "You'd both be happy with a quiet, low-pressure meetup."
        : prefs.chat === "some"
          ? "You'd both like a bit of chatting."
          : "You'd both enjoy plenty of chatting.",
    );
    score += 1;
  }

  return { id: `${student.id}:${activityId}`, activityId, student, plan, reasons, sharedWords, score };
}

/** Up to `perActivity` suggestions for each chosen activity, best fit first. */
export function matchSuggestions(prefs: MatchPrefs, perActivity = 3): { activityId: string; suggestions: Suggestion[] }[] {
  return prefs.activities.map((activityId) => ({
    activityId,
    suggestions: sampleMatchStudents
      .map((s) => build(prefs, activityId, s))
      .filter((s): s is Suggestion => s !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, perActivity),
  }));
}

/** Set up enough to show suggestions: agreed, and at least one usable activity. */
export function matchIsReady(prefs: MatchPrefs): boolean {
  if (!prefs.agreed || prefs.activities.length === 0) return false;
  if (prefs.activities.includes(MATCH_OTHER_ID) && !otherIsUsable(prefs.other)) return false;
  return true;
}
