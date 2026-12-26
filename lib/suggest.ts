import { goalOptions, interestOptions, labelOf, struggleOptions } from "./data";

// Simple, visible rules that match sample activities to what the student chose. No AI.
// Each match adds points: goal 3, challenge 2, interest 1, year level 1. Highest three win;
// ties keep the order of the list below.

export type Activity = {
  id: string;
  kind: "Challenge" | "Circle";
  title: string;
  text: string;
  href: string;
  goals: string[];
  struggles: string[];
  interests: string[];
  years?: string[];
};

const CIRCLES = "/connect?tab=circles";

export const activities: Activity[] = [
  { id: "overdue-hello", kind: "Challenge", title: "The Overdue Hello", text: "Message someone you haven't spoken to recently.", href: "/challenges/overdue-hello",
    goals: ["reconnect"], struggles: ["losing-touch", "little-time", "start-conversations"], interests: [] },
  { id: "coffee-for-two", kind: "Challenge", title: "Coffee for Two", text: "Invite someone for a coffee conversation.", href: "/challenges/coffee-for-two",
    goals: ["make-friend", "reconnect", "in-person"], struggles: ["start-conversations", "losing-touch"], interests: ["coffee-food"] },
  { id: "walk-and-talk", kind: "Challenge", title: "Walk & Talk", text: "Take a short walk with a classmate.", href: "/challenges/walk-and-talk",
    goals: ["in-person", "make-friend"], struggles: ["little-time", "start-conversations"], interests: ["outdoors", "fitness-sports"] },
  { id: "little-gratitude", kind: "Challenge", title: "A Little Gratitude", text: "Tell someone why you appreciate them.", href: "/challenges/little-gratitude",
    goals: ["reconnect"], struggles: ["losing-touch", "little-time"], interests: [] },
  { id: "study-buddy", kind: "Challenge", title: "Study Buddy", text: "Invite someone to a study session.", href: "/challenges/study-buddy",
    goals: ["make-friend", "join-group"], struggles: ["new-to-campus"], interests: ["study"] },
  { id: "open-seat", kind: "Challenge", title: "The Open Seat", text: "Invite someone to join you for lunch.", href: "/challenges/open-seat",
    goals: ["make-friend", "in-person"], struggles: ["new-to-campus", "start-conversations"], interests: ["coffee-food"] },

  { id: "fresh-start", kind: "Circle", title: "Fresh Start", text: "First-year students adjusting to university.", href: CIRCLES,
    goals: ["join-group", "make-friend"], struggles: ["new-to-campus"], interests: [], years: ["1st year"] },
  { id: "study-club", kind: "Circle", title: "The Study Club", text: "Academic companionship.", href: CIRCLES,
    goals: ["join-group"], struggles: [], interests: ["study", "reading"] },
  { id: "after-class", kind: "Circle", title: "After Class", text: "Casual social interactions.", href: CIRCLES,
    goals: ["join-group", "in-person"], struggles: ["start-conversations"], interests: [] },
  { id: "creative-minds", kind: "Circle", title: "Creative Minds", text: "Art, music and creativity.", href: CIRCLES,
    goals: ["join-group"], struggles: [], interests: ["art", "music"] },
  { id: "working-together", kind: "Circle", title: "Working Together", text: "Working students.", href: CIRCLES,
    goals: ["join-group"], struggles: ["little-time"], interests: [] },
  { id: "active-together", kind: "Circle", title: "Active Together", text: "Fitness and outdoor activities.", href: CIRCLES,
    goals: ["join-group", "in-person"], struggles: [], interests: ["fitness-sports", "outdoors", "volunteering"] },
  { id: "away-from-home", kind: "Circle", title: "Away From Home", text: "Students studying away from their hometown.", href: CIRCLES,
    goals: ["make-friend", "reconnect"], struggles: ["new-to-campus", "losing-touch"], interests: [] },
  { id: "open-conversations", kind: "Circle", title: "Open Conversations", text: "Facilitated conversations.", href: CIRCLES,
    goals: ["join-group", "make-friend"], struggles: ["start-conversations"], interests: ["gaming"] },
];

export type Suggestion = { activity: Activity; score: number; reasons: string[] };

export function suggest(input: { goals: string[]; struggles: string[]; interests: string[]; yearLevel: string }): Suggestion[] {
  const scored = activities.map((activity, order) => {
    const reasons: string[] = [];
    let score = 0;
    for (const g of activity.goals) if (input.goals.includes(g)) { score += 3; reasons.push(`goal: ${labelOf(goalOptions, g).toLowerCase()}`); }
    for (const s of activity.struggles) if (input.struggles.includes(s)) { score += 2; reasons.push(`challenge: ${labelOf(struggleOptions, s).toLowerCase()}`); }
    for (const i of activity.interests) if (input.interests.includes(i)) { score += 1; reasons.push(`interest: ${labelOf(interestOptions, i).toLowerCase()}`); }
    if (activity.years?.includes(input.yearLevel)) { score += 1; reasons.push(`year level: ${input.yearLevel}`); }
    return { activity, score, reasons, order };
  });
  scored.sort((a, b) => b.score - a.score || a.order - b.order);
  return scored.slice(0, 3).map(({ activity, score, reasons }) => ({ activity, score, reasons }));
}
