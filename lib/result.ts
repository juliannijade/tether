// Rules for the Human Connection Score result screen. Plain rules, no AI.

/** The sample previous score. The prototype saves nothing, so "last week" is always sample data. */
export const SAMPLE_PREVIOUS_SCORE = 63;

/** Sample answers that give a score of 75 (average 4), for trying the screen without doing the questions. */
export const SAMPLE_ANSWERS = [4, 5, 3, 4];

export type Trend = "up" | "same" | "down" | "first";
export type Lang = "en" | "ceb";

/** Up / same / down compared with the previous score. No previous score means a first check-in. */
export function trendOf(score: number, previous: number | null): Trend {
  if (previous === null) return "first";
  if (score > previous) return "up";
  if (score < previous) return "down";
  return "same";
}

/** For the demo switch: a previous score that produces the chosen trend for the current score. */
export function previousFor(trend: Trend, score: number): number | null {
  if (trend === "first") return null;
  if (trend === "same") return score;
  if (trend === "up") return Math.max(0, score - 12);
  return Math.min(100, score + 12);
}

/** "+12 since last week", "−12 since last week", "No change since last week" or a first check-in note. */
export function changeText(score: number, previous: number | null): string {
  if (previous === null) return "First check-in, so there's nothing to compare yet.";
  const d = score - previous;
  if (d > 0) return `+${d} since last week`;
  if (d < 0) return `\u2212${Math.abs(d)} since last week`;
  return "No change since last week";
}

/** Motivational line. Bisaya wording is from the brief; English is a plain translation. */
export function motivation(trend: Trend, points: number, lang: Lang): string {
  const lines: Record<Trend, Record<Lang, string>> = {
    up: {
      ceb: `Misaka og ${points} puntos gikan sa miaging semana. Padayon!`,
      en: `Up ${points} points from last week. Keep going!`,
    },
    same: {
      ceb: "Parehas ra sa miaging semana. Padayon lang.",
      en: "The same as last week. Just keep going.",
    },
    down: {
      ceb: "Okay ra, dili tanang semana parehas. Sulayi ang usa ka gamayng lakang.",
      en: "That's okay, not every week is the same. Try one small step.",
    },
    first: {
      ceb: "Salamat sa pag-check in. Kini ang imong sinugdanan.",
      en: "Thanks for checking in. This is your starting point.",
    },
  };
  return lines[trend][lang];
}

/* ---------- Insight: strongest and room to grow ---------- */

// Short, everyday names for the 4 belonging statements (same order as belongingQuestions).
export const AREAS = [
  { id: "belong", phrase: "feeling you belong at your university" },
  { id: "talk", phrase: "having someone to talk to" },
  { id: "group", phrase: "feeling part of a group" },
  { id: "reach", phrase: "reaching out to others" },
];

/** Highest and lowest rated answers. On a tie, the first one in question order is used. Null if all are equal. */
export function strongestAndLowest(answers: number[]): { strongest: number; lowest: number } | null {
  const max = Math.max(...answers);
  const min = Math.min(...answers);
  if (max === min) return null;
  return { strongest: answers.indexOf(max), lowest: answers.indexOf(min) };
}

export function insightText(answers: number[]): string {
  const r = strongestAndLowest(answers);
  if (!r) return "Your four answers are even. No one area stands out this week.";
  return `Strongest: ${AREAS[r.strongest].phrase}. Room to grow: ${AREAS[r.lowest].phrase}.`;
}

/* ---------- One suggested action ---------- */

// Every action is a SAMPLE activity in Cebu. `area` is the belonging answer it fits; `goals` are the goal ids it fits.
export type ResultAction = { id: string; text: string; area: string; goals: string[] };

export const RESULT_ACTIONS: ResultAction[] = [
  { id: "org-booth", area: "belong", goals: ["join-group", "make-friend"], text: "Visit one student organization booth this week" },
  { id: "fresh-start", area: "belong", goals: ["join-group", "make-friend"], text: "Drop by a Fresh Start circle session" },
  { id: "campus-event", area: "belong", goals: ["in-person"], text: "Go to one campus event with a classmate" },
  { id: "coffee-20", area: "talk", goals: ["make-friend", "in-person"], text: "Invite a classmate for a 20-minute coffee on campus" },
  { id: "overdue-hello", area: "talk", goals: ["reconnect"], text: "Send an Overdue Hello to a friend you miss" },
  { id: "walk-talk", area: "talk", goals: ["in-person", "make-friend"], text: "Take a short Walk & Talk after class" },
  { id: "book-club", area: "group", goals: ["join-group"], text: "Join a book club on Thursday" },
  { id: "study-club", area: "group", goals: ["join-group", "make-friend"], text: "Sit in on a Study Club session" },
  { id: "open-seat", area: "group", goals: ["in-person", "make-friend"], text: "Ask someone to join your lunch table" },
  { id: "say-hi", area: "reach", goals: ["make-friend"], text: "Say hi to someone new in one class this week" },
  { id: "gratitude", area: "reach", goals: ["reconnect"], text: "Tell one person why you appreciate them" },
  { id: "study-buddy", area: "reach", goals: ["make-friend", "join-group"], text: "Invite someone to a study session" },
];

/**
 * Actions for this result, best first.
 * Rule: keep actions for the lowest-rated answer (or all actions if the answers are even),
 * then put those matching more of the student's goals first. Ties keep list order.
 */
export function actionsFor(answers: number[], goals: string[]): ResultAction[] {
  const r = strongestAndLowest(answers);
  const pool = r ? RESULT_ACTIONS.filter((a) => a.area === AREAS[r.lowest].id) : RESULT_ACTIONS;
  const fit = (a: ResultAction) => a.goals.filter((g) => goals.includes(g)).length;
  return pool
    .map((a, order) => ({ a, order }))
    .sort((x, y) => fit(y.a) - fit(x.a) || x.order - y.order)
    .map(({ a }) => a);
}
