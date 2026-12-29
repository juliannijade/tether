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
// Each challenge guides the student with: why to try it, 3 little steps, and a suggested message they can copy.
// The Overdue Hello wording comes from the manager's example. The other five follow the same pattern (drafts to review).
export type Challenge = {
  id: string;
  title: string;
  text: string;
  minutes: number;
  tag: string;
  mode: string;    // where it happens, e.g. "Online or in person"
  why: string;
  steps: string[]; // 3 little steps
  script: string;  // "Don't know what to say?"
};

export const challenges: Challenge[] = [
  {
    id: "overdue-hello", title: "The Overdue Hello", text: "Message someone you haven't spoken to recently.",
    minutes: 5, tag: "Low effort", mode: "Online or in person",
    why: "Reconnecting with someone familiar can be a manageable way to nurture an existing relationship.",
    steps: [
      "Think of someone you haven't talked to recently.",
      "Send a simple message without expecting an immediate response.",
      "Reflect on how the experience made you feel.",
    ],
    script: "Hey! It's been a while. I randomly thought of you today. How have you been?",
  },
  {
    id: "coffee-for-two", title: "Coffee for Two", text: "Invite someone for a coffee conversation.",
    minutes: 30, tag: "In person", mode: "In person",
    why: "A short, relaxed conversation over coffee gives you time to get to know someone without pressure.",
    steps: [
      "Pick one person you'd like to know better, like a classmate or orgmate.",
      "Invite them for a short coffee, and suggest a simple time and place.",
      "Reflect on how the conversation made you feel.",
    ],
    script: "Hey! Want to grab a quick coffee after class this week? My treat if you pick the place.",
  },
  {
    id: "walk-and-talk", title: "Walk & Talk", text: "Take a short walk with a classmate.",
    minutes: 15, tag: "In person", mode: "In person",
    why: "Walking side by side can make talking feel easier, and it fits into a short break.",
    steps: [
      "Ask a classmate who's heading the same way after class.",
      "Walk together for a few minutes and chat about anything.",
      "Reflect on how the walk made you feel.",
    ],
    script: "Are you heading out too? Want to walk together for a bit?",
  },
  {
    id: "little-gratitude", title: "A Little Gratitude", text: "Tell someone why you appreciate them.",
    minutes: 5, tag: "Flexible", mode: "Online or in person",
    why: "Telling someone you appreciate them can strengthen a connection, and it often brightens both your days.",
    steps: [
      "Think of someone who helped you or made your day better.",
      "Tell them one specific thing you appreciate, by message or face to face.",
      "Reflect on how sharing it made you feel.",
    ],
    script: "Hey, I just wanted to say thank you for helping me out. It really meant a lot to me.",
  },
  {
    id: "study-buddy", title: "Study Buddy", text: "Invite someone to a study session.",
    minutes: 45, tag: "Academic", mode: "In person or online",
    why: "Studying together gives you a shared goal, so spending time together feels natural.",
    steps: [
      "Think of a classmate taking the same subject.",
      "Invite them to review together, and suggest a time and place.",
      "Reflect on how studying together made you feel.",
    ],
    script: "Hey! Want to review together for the next quiz? We could meet at the library this week.",
  },
  {
    id: "open-seat", title: "The Open Seat", text: "Invite someone to join you for lunch.",
    minutes: 30, tag: "Campus", mode: "In person",
    why: "Sharing a meal is an easy, everyday way to spend time with someone new or someone you'd like to know better.",
    steps: [
      "Notice someone eating alone or someone you'd like to know better.",
      "Invite them to sit with you, with no pressure if they say no.",
      "Reflect on how the lunch made you feel.",
    ],
    script: "Hi! Want to join me for lunch? There's an open seat here.",
  },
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

/* ---------- Feature 5: tether Match ---------- */
// Match starts from what the student wants to DO with someone, never from a profile picture or a person.
// "event" activities happen at a set place and date, so the place and free-time answers don't apply to them.
export type MatchActivity = { id: string; label: string; short: string; kind: "ongoing" | "event"; hint?: string };

export const matchActivities: MatchActivity[] = [
  { id: "study", label: "A study companion", short: "Study companion", kind: "ongoing", hint: "Someone to study or review with" },
  { id: "paskuhan", label: "A friend to go with to UP Paskuhan", short: "UP Paskuhan", kind: "event" },
  { id: "walkout", label: "A friend who might be interested in UP Walkout", short: "UP Walkout", kind: "event" },
];

/** "Something else": the student types their own activity. Kept short so it reads well on a card. */
export const MATCH_OTHER_ID = "other";
export const MATCH_OTHER_MAX = 60;

// Getting to know you: light, tap-to-choose questions. All optional.
export type MatchQuestion = { id: "groupSize" | "place" | "times" | "chat"; label: string; multi: boolean; options: { id: string; label: string }[] };

export const matchQuestions: MatchQuestion[] = [
  {
    id: "groupSize", label: "One-on-one or a small group?", multi: false,
    options: [
      { id: "one", label: "One-on-one" },
      { id: "small", label: "A small group (3–5)" },
      { id: "any", label: "No preference" },
    ],
  },
  {
    id: "place", label: "On campus or online?", multi: false,
    options: [
      { id: "campus", label: "On campus" },
      { id: "online", label: "Online" },
      { id: "any", label: "Either is fine" },
    ],
  },
  {
    id: "times", label: "When are you usually free?", multi: true,
    options: [
      { id: "wd-am", label: "Weekday mornings" },
      { id: "wd-pm", label: "Weekday afternoons" },
      { id: "wd-eve", label: "Weekday evenings" },
      { id: "weekend", label: "Weekends" },
    ],
  },
  {
    id: "chat", label: "How chatty would you like it to be?", multi: false,
    options: [
      { id: "quiet", label: "Mostly quiet, just being there together" },
      { id: "some", label: "Some chatting" },
      { id: "lots", label: "Lots of chatting" },
    ],
  },
];

/** Sample students for the prototype. Not real people: every card that shows one is marked "Sample". */
export type MatchStudent = {
  id: string;
  nickname: string;
  year: string;
  activities: string[];
  /** What they typed under "Something else", if anything. */
  other?: string;
  groupSize: string;
  place: string;
  times: string[];
  chat: string;
};

export const sampleMatchStudents: MatchStudent[] = [
  { id: "mika", nickname: "Mika", year: "1st year", activities: ["study", "paskuhan"], other: "badminton on weekends", groupSize: "small", place: "campus", times: ["wd-pm", "weekend"], chat: "some" },
  { id: "jun", nickname: "Jun", year: "3rd year", activities: ["study", "walkout"], other: "photography walks around campus", groupSize: "one", place: "campus", times: ["wd-am", "wd-pm"], chat: "quiet" },
  { id: "ria", nickname: "Ria", year: "2nd year", activities: ["study"], other: "trying food spots near campus", groupSize: "one", place: "online", times: ["wd-eve"], chat: "some" },
  { id: "kai", nickname: "Kai", year: "4th year", activities: ["paskuhan", "walkout"], other: "playing basketball after class", groupSize: "small", place: "any", times: ["wd-pm", "weekend"], chat: "lots" },
  { id: "bea", nickname: "Bea", year: "2nd year", activities: ["paskuhan"], other: "learning guitar together", groupSize: "small", place: "campus", times: ["weekend"], chat: "lots" },
  { id: "nico", nickname: "Nico", year: "1st year", activities: ["walkout", "study"], other: "board games and card games", groupSize: "small", place: "any", times: ["wd-eve", "weekend"], chat: "some" },
  { id: "sam", nickname: "Sam", year: "5th year", activities: ["study"], other: "jogging in the mornings", groupSize: "any", place: "campus", times: ["wd-am"], chat: "quiet" },
  { id: "lea", nickname: "Lea", year: "3rd year", activities: ["paskuhan", "walkout"], other: "volunteering for community projects", groupSize: "any", place: "any", times: ["weekend", "wd-eve"], chat: "some" },
];

/* ---------- Feature 6: Campus ---------- */
export const campusTypes = [
  "Organization events",
  "Wellness activities",
  "Study sessions",
  "Volunteer opportunities",
  "tether-hosted experiences",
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
