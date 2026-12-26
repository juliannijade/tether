// All content for the prototype. Nothing here is real user data.

/* ---------- Feature 1: Human Connection Score ---------- */
// The "Connection check": 4 belonging statements, each rated 1 (strongly disagree) to 5 (strongly agree).
// These are untested draft questions, not a validated measure.
export const belongingQuestions = [
  "I feel I belong at my university.",
  "I have someone I can talk to openly.",
  "I feel included in a group or community.",
  "I feel comfortable reaching out to others.",
];

export const scale = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"];

export const SCORE_DISCLAIMER = "An untested self-reflection, not a diagnosis.";

/** Average of the answers, 1 to 5. */
export const average = (answers: number[]) => answers.reduce((s, n) => s + n, 0) / answers.length;

/** Connection check score: ((average - 1) / 4) x 100, rounded. Challenges and goals never change it. */
export const connectionScore = (answers: number[]) => Math.round(((average(answers) - 1) / 4) * 100);

/* ---------- Onboarding choices ---------- */
export const yearLevels = ["1st year", "2nd year", "3rd year", "4th year", "5th year or higher", "Graduate student"];

export const interestOptions = [
  { id: "coffee-food", label: "Coffee & food" },
  { id: "study", label: "Study groups" },
  { id: "fitness-sports", label: "Fitness & sports" },
  { id: "music", label: "Music" },
  { id: "art", label: "Art & creativity" },
  { id: "outdoors", label: "Outdoors" },
  { id: "volunteering", label: "Volunteering" },
  { id: "gaming", label: "Gaming" },
  { id: "reading", label: "Reading" },
];

export const struggleOptions = [
  { id: "start-conversations", label: "Hard to start conversations" },
  { id: "little-time", label: "Little free time" },
  { id: "new-to-campus", label: "New to campus" },
  { id: "losing-touch", label: "Losing touch with friends" },
];

export const goalOptions = [
  { id: "make-friend", label: "Make a friend" },
  { id: "reconnect", label: "Reconnect" },
  { id: "join-group", label: "Join a group" },
  { id: "in-person", label: "Spend more time with people in person" },
];

export const labelOf = (options: { id: string; label: string }[], id: string) =>
  options.find((o) => o.id === id)?.label ?? id;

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

/* ---------- Upcoming activities on the homepage (all SAMPLE events, not real listings) ---------- */
export const upcomingActivities = [
  { id: "coffee-conversations", month: "JAN", day: "20", title: "Coffee & Conversations", place: "UP Cebu" },
  { id: "open-conversations-session", month: "JAN", day: "23", title: "Open Conversations circle session", place: "UP Cebu" },
  { id: "study-buddy-session", month: "JAN", day: "27", title: "Study Buddy session", place: "UP Cebu" },
];

/* ---------- Support contacts (none verified yet) ---------- */
export const urgentContacts = [
  "Emergency services",
  "Crisis hotline",
  "University guidance and counselling office",
  "University health service",
];
