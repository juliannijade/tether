// All content for the prototype. Nothing here is real user data.

/* ---------- Feature 1: Human Connection Score ---------- */
export type Dimension = { id: string; label: string; sample: number; question: string };

// Sample values come from the project brief. Questions are DRAFTS, not validated measures.
export const dimensions: Dimension[] = [
  { id: "belonging", label: "Belonging", sample: 75, question: "I feel I belong in at least one group or place on campus." },
  { id: "relationship", label: "Relationship quality", sample: 80, question: "The relationships I have feel warm and meaningful." },
  { id: "support", label: "Social support", sample: 65, question: "I have someone I could turn to if I needed help." },
  { id: "satisfaction", label: "Satisfaction", sample: 68, question: "I am happy with my social life right now." },
];

export const scale = ["Strongly disagree", "Disagree", "Not sure", "Agree", "Strongly agree"];

/** Illustrative only: maps a 1–5 answer to 0–100. */
export const toPoints = (answer: number) => (answer - 1) * 25;

/** Equal weighting, for demonstration only. */
export const overall = (values: number[]) =>
  Math.round(values.reduce((s, n) => s + n, 0) / values.length);

/* ---------- Feature 2: Reconnection Challenges ---------- */
export type Challenge = { id: string; title: string; text: string; minutes: number; tag: string };

export const challenges: Challenge[] = [
  { id: "overdue-hello", title: "The Overdue Hello", text: "Message someone you haven't spoken to recently.", minutes: 5, tag: "Low effort" },
  { id: "coffee-for-two", title: "Coffee for Two", text: "Invite someone for a coffee conversation.", minutes: 30, tag: "In person" },
  { id: "walk-and-talk", title: "Walk & Talk", text: "Take a short walk with a classmate.", minutes: 15, tag: "In person" },
  { id: "little-gratitude", title: "A Little Gratitude", text: "Tell someone why you appreciate them.", minutes: 5, tag: "Flexible" },
  { id: "study-buddy", title: "Study Buddy", text: "Invite someone to a study session.", minutes: 45, tag: "Academic" },
  { id: "open-seat", title: "The Open Seat", text: "Invite someone to join you for lunch.", minutes: 30, tag: "Campus" },
];

export const feelings = ["Yes, more connected", "A little", "Not really"];

/* ---------- Feature 3: Circles ---------- */
export const circles = [
  { id: "fresh-start", name: "Fresh Start", purpose: "First-year students adjusting to university" },
  { id: "study-club", name: "The Study Club", purpose: "Academic companionship" },
  { id: "after-class", name: "After Class", purpose: "Casual social interactions" },
  { id: "creative-minds", name: "Creative Minds", purpose: "Art, music and creativity" },
  { id: "working-together", name: "Working Together", purpose: "Working students" },
  { id: "active-together", name: "Active Together", purpose: "Fitness and outdoor activities" },
  { id: "away-from-home", name: "Away From Home", purpose: "Students studying away from their hometown" },
  { id: "open-conversations", name: "Open Conversations", purpose: "Facilitated conversations" },
];

/* ---------- Feature 4: Supervised Peer Support ---------- */
export const peerSteps = [
  { title: "Student requests support", text: "Voluntary and confidential within disclosed limits" },
  { title: "Trained peer listener", text: "Active listening and appropriate boundaries" },
  { title: "Peer support", text: "Listening and follow-up" },
  { title: "Professional referral", text: "When needs exceed peer support" },
  { title: "Qualified professional supervision", text: "Training, safeguarding and escalation protocols" },
];

/* ---------- Feature 5: Match (sample profile from the brief) ---------- */
export const sampleMatch = {
  name: "Alex",
  detail: "UP Cebu · 3rd year",
  interests: ["Coffee", "Marketing", "Fitness"],
  why: "You both enjoy coffee conversations, prefer small-group interactions and are interested in finding study companions.",
  activity: "A 20-minute coffee conversation on campus.",
};

/* ---------- Feature 6: Campus ---------- */
export const campusTypes = [
  "Organization events",
  "Wellness activities",
  "Study sessions",
  "Volunteer opportunities",
  "TETHER-hosted experiences",
];

/* ---------- Feature 7: Journey (illustrative numbers from the brief) ---------- */
export const monthlyReport = {
  month: "December",
  headline: "December, a little closer.",
  stats: [
    { value: 8, label: "Connection challenges" },
    { value: 3, label: "Campus activities" },
    { value: 4, label: "Reconnections" },
    { value: 2, label: "Circle sessions" },
  ],
  // Weekly values are illustrative placeholders for the chart shape.
  weeks: [58, 64, 69, 72],
};

/* ---------- Support contacts (none verified yet) ---------- */
export const urgentContacts = [
  "Emergency services",
  "Crisis hotline",
  "University guidance and counselling office",
  "University health service",
];
