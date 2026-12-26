# tether. — Prototype Documentation

**The Human Reconnection Platform** · *Life is better, connected.*

A clickable, frontend-only prototype that helps university students in Cebu reflect on their social wellness and take small, real-world steps to reconnect with people.

| | |
|---|---|
| Repository | https://github.com/juliannijade/tether (branch `main`) |
| Type | Clickable prototype (mockup). Not a working product. |
| Audience | University students in Cebu, 18 or older |
| Languages | English, with a Bisaya option for the score result message |
| Last updated | December 26, 2026 |

---

## Contents

1. [Purpose and scope](#1-purpose-and-scope)
2. [Ground rules for the prototype](#2-ground-rules-for-the-prototype)
3. [How to run it](#3-how-to-run-it)
4. [User flow](#4-user-flow)
5. [Navigation](#5-navigation)
6. [Features](#6-features)
7. [Human Connection Score](#7-human-connection-score)
8. [Suggestion rules](#8-suggestion-rules)
9. [Design](#9-design)
10. [Ethics and safety](#10-ethics-and-safety)
11. [Placeholders to confirm](#11-placeholders-to-confirm)
12. [Limitations](#12-limitations)
13. [Development history](#13-development-history)
14. [Technical reference](#14-technical-reference)
15. [Future work](#15-future-work)

---

## 1. Purpose and scope

tether. helps students notice how connected and included they feel, then guides them toward small offline actions such as saying hello, having a coffee, or joining a study session.

**In scope (this prototype)**

- Onboarding with consent, a short feature guide and a short profile
- A 4-question self-reflection, the Human Connection Score
- Guided reconnection challenges with steps and suggested messages
- Circles, Match, Campus, Peer Support and Journey shown as clickable mockups
- Support contacts reachable from every screen
- Phone and desktop layouts

**Out of scope**

- Backend, database, user accounts or saved data
- Real events, real contacts or real users
- Messaging, live peer support or AI features

---

## 2. Ground rules for the prototype

These rules came from the project brief and guided every decision.

| Rule | How the prototype follows it |
|---|---|
| Frontend only, nothing saved | All answers are held in memory. A page refresh clears everything. Screens say "Nothing you enter is saved." |
| Don't invent contacts, users, partners or results | Support contacts show **[to be confirmed]**. Events, profiles, activities and the previous score are labelled **Sample**. |
| Nickname only | The About me screen asks for a nickname and says "Please don't use your real name." |
| 18 or older | Consent cannot be completed without ticking "I am 18 or older". |
| Not a diagnosis | The score always shows "An untested self-reflection, not a diagnosis." |
| No rankings, streaks or good/bad labels | The score is never compared with anyone. No streaks or league tables exist. Up and down changes use the same neutral colour, with no red warnings. |
| No AI | Suggestions use simple, visible point rules (see [section 8](#8-suggestion-rules)). |
| Support always reachable | A "Need help now?" button appears on every screen, including before onboarding. |

---

## 3. How to run it

**Requirements:** Node.js 18 or newer (developed on Node 23.8) and npm.

```
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:3000).

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build and checks types |
| `npm start` | Runs the production build |

**Troubleshooting**

- **A page shows a 500 error** (for example `GET /explore 500`). Stop the dev server with Ctrl + C, delete the `.next` folder, then run `npm run dev` again. This happens when the build cache gets out of date, such as when `npm run build` runs while the dev server is also running. Deleting `.next` only removes temporary build files, not code.
- **Warning about multiple lockfiles.** Next.js may notice another `package-lock.json` in the user's home folder. This is only a warning. Removing the extra file (if it isn't needed) silences it.

---

## 4. User flow

```
1 Welcome → 2 Consent → 3 Feature guide → 4 About me → 5 Belonging (4 questions)
  → 6 My challenges → 7 My goals → 8 My profile → app (Today, Explore, Connect, Support, You)
```

| Step | Screen | Route | What the student does |
|---|---|---|---|
| 1 | Welcome | `/` | Sees the waving mascot, the "tether. ✦ THE HUMAN RECONNECTION PLATFORM" band and "Life is better, connected." Taps **Get started**. |
| 2 | Consent | `/consent` | Reads 4 short points and ticks **I am 18 or older** to continue. |
| 3 | Feature guide | `/guide` | Three cards: *What we measure*, *Challenges* and *Support* (peer support marked Planned). Can be skipped, and reopened from Settings. |
| 4 | About me | `/about` | Enters a nickname, picks a year level and taps any interests. Nickname and year level are required. |
| 5 | Belonging | `/belonging` | Rates 4 statements from 1 (strongly disagree) to 5 (strongly agree), one per screen. |
| 6 | My challenges | `/my-challenges` | Chooses any of: hard to start conversations, little free time, new to campus, losing touch with friends. Can skip. |
| 7 | My goals | `/goals` | Chooses 1 or 2: make a friend, reconnect, join a group, spend more time with people in person. |
| 8 | My profile | `/you?tab=profile` | Sees nickname, score, goals and 3 suggested activities, plus the support line. |

The Belonging questions are also used to retake the check from the Score tab (`/belonging?retake=1`).

---

## 5. Navigation

The sidebar was reduced from 8 items to **5 destinations**, following the manager's proposal. Related features are grouped as tabs.

| Destination | Subtitle | Contents | Route |
|---|---|---|---|
| Today | Check-in and recommendations | Greeting, upcoming activities, score card, suggested challenge, shortcuts | `/today` |
| Explore | Challenges and campus events | Tabs: **Challenges**, **Campus** | `/explore` |
| Connect | Circles and Match | Tabs: **Circles**, **Match** | `/connect` |
| Support | Peer and professional support | Urgent and professional contacts, then Peer Support | `/support` |
| You | Score, journey and settings | Tabs: **Profile**, **Score**, **Journey**, **Settings** | `/you` |

- **Phone:** a rounded bottom bar with the 5 destinations.
- **Desktop:** a slim icon rail on the left. On hover or keyboard focus it opens to show each name and subtitle, and the content slides over and re-centres.
- **Tabs** keep the active tab in the web address (`?tab=...`), so links can open a specific tab.

---

## 6. Features

The seven features follow the leader's feature brief.

### Feature 1 — Human Connection Score
TETHER's signature feature, "like a fitness tracker for your social wellness". See [section 7](#7-human-connection-score).

### Feature 2 — Reconnection Challenges
Six small offline actions. Each challenge page guides the student step by step, so they aren't overwhelmed.

| Challenge | Time · Place · Effort | Suggested message ("Don't know what to say?") |
|---|---|---|
| The Overdue Hello | 5 min · Online or in person · Low effort | "Hey! It's been a while. I randomly thought of you today. How have you been?" |
| Coffee for Two | 30 min · In person | "Hey! Want to grab a quick coffee after class this week? My treat if you pick the place." |
| Walk & Talk | 15 min · In person | "Are you heading out too? Want to walk together for a bit?" |
| A Little Gratitude | 5 min · Online or in person · Flexible | "Hey, I just wanted to say thank you for helping me out. It really meant a lot to me." |
| Study Buddy | 45 min · In person or online · Academic | "Hey! Want to review together for the next quiz? We could meet at the library this week." |
| The Open Seat | 30 min · In person · Campus | "Hi! Want to join me for lunch? There's an open seat here." |

Each challenge page shows, in order:

1. An illustration, the title and a one-line description, with time, place and effort at the bottom
2. **Why try this?** (one short reason)
3. **Your little steps** (3 numbered steps, the last always a short reflection)
4. **Don't know what to say?** (a suggested message with a **Copy message** button)
5. **I've done it**, which leads to the reflection: "Did it make you feel more connected?" (Yes, more connected / A little / Not really) and an optional note that is not saved

No photos, proof or public posting are required. The Challenges tab can filter by available time (Any, 5 min, up to 15 min, up to 30 min).

### Feature 3 — TETHER Circles
Eight small, purpose-driven communities: Fresh Start, The Study Club, After Class, Creative Minds, Working Together, Active Together, Away From Home and Open Conversations. Each shows "Small group · 4–8 people" and "Session times [to be confirmed]". Tapping **I'm interested** is a demo only: no one is notified, and there are no member lists or chats.

### Feature 4 — Supervised Peer Support (Planned)
Shown as a five-step pathway: student requests support → trained peer listener → peer support → professional referral → qualified professional supervision. It lists what peer listeners will do (be selected, trained and supervised; listen, follow up and refer) and will not do (diagnose, provide therapy, promise absolute confidentiality). The request button is disabled and marked Planned.

### Feature 5 — TETHER Match (opt-in)
Off until the student turns it on. Shows one **sample profile** (Alex, UP Cebu, 3rd year; Coffee, Marketing, Fitness), "Why you might connect" and a suggested first activity. Both students must accept before messaging would open, and a demo button shows the "both accepted" state. Messaging itself is not built. Matching is described as prioritizing shared goals, interests, schedules, comfort levels and consent, not appearance or popularity.

### Feature 6 — TETHER Campus
Filters for organization events, wellness activities, study sessions, volunteer opportunities and TETHER-hosted experiences. Every listing is a "Sample activity" with name, host, date and place marked [to be confirmed]. Hosting your own activity is marked Planned.

### Feature 7 — My Connection Journey
A private monthly report ("December, a little closer.") with illustrative numbers (8 challenges, 3 campus activities, 4 reconnections, 2 circle sessions) and an illustrative 4-week chart. A "This visit" section lists the challenges and circles from the current session.

### Homepage: Your upcoming activities
A calendar-style card on Today, requested by the manager. Each row shows a date block (month and day), a title and "Sample event · UP Cebu". The three sample events are Coffee & Conversations (JAN 20), Open Conversations circle session (JAN 23) and Study Buddy session (JAN 27).

### Support
Four urgent and professional contacts (emergency services, crisis hotline, university guidance and counselling office, university health service), each marked **[to be confirmed]**, then Peer Support (Planned). Reachable without onboarding.

---

## 7. Human Connection Score

### Questions
Rated 1 (strongly disagree) to 5 (strongly agree):

1. I feel I belong at my university.
2. I have someone I can talk to openly.
3. I feel included in a group or community.
4. I feel comfortable reaching out to others.

### Formula

```
score = round( ((average of the 4 answers − 1) ÷ 4) × 100 )
```

Example: answers 4, 5, 3, 4 → average 4 → ((4 − 1) ÷ 4) × 100 = **75**.

Challenges, goals and interests **never** change the score. A "How is this calculated?" page (`/how-it-works`) explains the steps and shows the student's own numbers.

### Result screen (You → Score)

| Order | Section | Content |
|---|---|---|
| 1 | Score | Score ring labelled "Connection check", with "An untested self-reflection, not a diagnosis." and the "How is this calculated?" link |
| 2 | Change | For example "+12 since last week", compared with a **sample previous score of 63**, tagged "Sample data" |
| 3 | Motivational line | One of four messages, with an English / Bisaya toggle (below) |
| 4 | Insight | "Strongest: … Room to grow: …", or "Your four answers are even." |
| 5 | One thing to try | One sample action, with **I'll try it** and **Show another** |

The support contacts line and link appear below these. A **Demo** switch (Up, Same, Down, First check-in) lets testers see every message. A **Try with sample answers** button fills in 4, 5, 3, 4 for demonstrations.

### Motivational messages

| Change | Bisaya (from the brief) | English |
|---|---|---|
| Up | Misaka og 12 puntos gikan sa miaging semana. Padayon! | Up 12 points from last week. Keep going! |
| Same | Parehas ra sa miaging semana. Padayon lang. | The same as last week. Just keep going. |
| Down | Okay ra, dili tanang semana parehas. Sulayi ang usa ka gamayng lakang. | That's okay, not every week is the same. Try one small step. |
| First check-in | Salamat sa pag-check in. Kini ang imong sinugdanan. | Thanks for checking in. This is your starting point. |

The number of points in the "Up" message follows the actual difference.

### Insight names

| Question | Short name used in the insight |
|---|---|
| I feel I belong at my university. | feeling you belong at your university |
| I have someone I can talk to openly. | having someone to talk to |
| I feel included in a group or community. | feeling part of a group |
| I feel comfortable reaching out to others. | reaching out to others |

---

## 8. Suggestion rules

All suggestions use simple, visible rules. No AI is used.

### Profile: 3 suggested activities (`lib/suggest.ts`)
Each of the 14 sample activities (6 challenges and 8 circles) is tagged with goals, challenges, interests and, for some, a year level. Points are added for each match:

| Match | Points |
|---|---|
| Goal | 3 |
| Challenge (what makes connecting hard) | 2 |
| Interest | 1 |
| Year level | 1 |

The three highest-scoring activities are shown. Ties keep list order. Each card shows why it was picked, for example "Why: goal: make a friend, interest: coffee & food."

### Result screen: one thing to try (`lib/result.ts`)
1. Find the lowest-rated of the 4 answers. On a tie, the first in question order is used.
2. Keep only the sample actions written for that area. If all answers are equal, keep all 12.
3. Put the actions matching more of the student's goals first.
4. **Show another** moves to the next one.

### Result screen: change and message
- **Up / Down / Same:** the current score compared with the previous score. **First check-in:** no previous score.
- The demo switch sets the previous score to score − 12, the score itself, score + 12, or none.

---

## 9. Design

### Theme
White surfaces with tether.'s signature indigo-purple as the brand colour.

| Token | Value | Used for |
|---|---|---|
| Brand purple (`--brand`) | `#5b46f6` | Primary buttons, active tabs and nav, logo, score ring, chart, focus rings |
| Soft purple (`--brand-soft`) | `#7c69ff` | Soft highlights, 3D shading, bar gradients |
| Brand tint (`--brand-tint`) | `#f3f1ff` | Tags, notes, info boxes, tinted surfaces |
| Page background | `#f4f3fa` | So white cards stand out |
| Cards | `#ffffff` | Panels, tiles, cards |
| Ink | `#0a0a0c` | Text |
| Muted | `#6c7080` | Secondary text |

**Fonts:** Plus Jakarta Sans for headings, DM Sans for body text.

### Look and feel
- Rounded cards with soft shadows, and purple pill buttons
- Tabs styled like a segmented switch, with the active tab in brand purple
- A "Need help now?" pill with a small red dot, like a notification bell
- The `tether.` wordmark (bold lowercase) with the two-circle Venn "eye" mark, both in brand purple
- Tetherling, a cloud-like purple owl mascot (`TetherlingMascot`) whose eyes are the logo's interlocking circles. It has five expressions (`neutral`, `happy`, `wink`, `excited`, `thinking`) and a floating idle animation
- A first-time walkthrough modal (4 slides, skippable). Completion is stored in `localStorage` under `tether_onboarding_completed`. "Take the tour" buttons on the Welcome screen and in the app header replay it
- Code-drawn illustrations for each challenge (no photos, faceless people)

### Motion
- Pages fade in, and their sections rise into place one after another
- The Welcome screen band scrolls edge to edge and pauses on hover
- Buttons glow softly and lift on hover. Cards lift on hover.
- The desktop sidebar slides open on hover
- All motion turns off when the device's "reduce motion" setting is on

### Responsive behaviour
- **Phone:** single column with a bottom navigation bar
- **Desktop (1024px and wider):** an icon sidebar, with content centred up to 1200px and cards side by side in two columns. Long single-question screens stay one column for easy reading.

### Accessibility
- Visible keyboard focus outlines, and the sidebar opens with the keyboard
- Buttons use proper roles (radio, checkbox, switch, tab) and states
- Illustrations and the score ring have text descriptions for screen readers
- Plain, gentle language throughout

---

## 10. Ethics and safety

- **Private by default.** The score and journey are only shown to the student, never ranked or compared, and never shared with the university.
- **Not clinical.** The score is labelled an untested self-reflection, not a diagnosis. Draft questions are marked as needing validation with established measures, permissions and psychometric testing.
- **No pressure.** No streaks, leaderboards, red warnings or good/bad labels. The suggested action never claims it will raise the score.
- **Consent.** Users must confirm they are 18 or older. Match is opt-in and needs both students to accept.
- **Minimal data.** Nickname only, with no real names, and nothing is saved.
- **Help is always one tap away.** Support contacts are reachable from every screen without onboarding.
- **Peer support boundaries.** Listeners must be selected, trained and supervised, and must not diagnose, provide therapy or promise absolute confidentiality.

---

## 11. Placeholders to confirm

These need real information before the prototype is shown as final.

| Item | Where | Status |
|---|---|---|
| Support contacts (4) | Support | **[to be confirmed]** |
| Campus listings (name, host, date, place) | Explore → Campus | **[to be confirmed]** |
| Circle session times | Connect → Circles | **[to be confirmed]** |
| Upcoming activities (3) | Today | Sample events |
| Match profile (Alex) | Connect → Match | Sample profile |
| Previous score (63) | You → Score | Sample data |
| Journey report numbers and chart | You → Journey | Illustrative |
| The 4 belonging questions | Onboarding, Score | Untested drafts |
| Year levels and interest options | About me | Team to review |
| Challenge steps and messages (except The Overdue Hello) | Challenge pages | Drafts to review |
| 12 result actions and suggestion tags | `lib/result.ts`, `lib/suggest.ts` | Drafts to review |
| English translations of the Bisaya messages | You → Score | To review |

---

## 12. Limitations

- **Nothing is saved.** A refresh clears everything, including the score and choices.
- **No real comparison over time.** "Last week" is always sample data.
- **Not built:** messaging, live peer support, real events, accounts, notifications and the full challenge recommendation system. The Challenges tab filters only by time. Comfort level, goals, history and feedback are noted as future inputs.
- **Bisaya** covers only the score result message.
- **Score validity.** The questions and formula are illustrative and not validated.

---

## 13. Development history

Built in an AI-assisted session in the Kiro IDE, working through the team's briefs one request at a time. Commits are on `main` in the order below.

### Before the first feature commit
- Copied a reference mobile layout (welcome, reflections, mood check-in) into a responsive Next.js app
- Rebuilt it as the TETHER prototype: an 8-screen flow following the first brief, then the seven features from the leader's brief

### Commit timeline

| Commit | Date | Milestone |
|---|---|---|
| `51214c7` | 2026-12-23 | Initial commit (repository created) |
| `3614158` | 2026-12-23 | Initialize boilerplate + template inspiration |
| `68bdce9` | 2026-12-23 | Added features (the seven features, onboarding, support) |
| `2442c49` | 2026-12-23 | Add TETHER mascot and logo (by a teammate) |
| `8768498` | 2026-12-23 | Layout fix: two-column desktop layout |
| `177fc1e` | 2026-12-23 | Sidebar: collapsible icon rail that opens on hover |
| `02f3da6` | 2026-12-23 | Text layout fix inside cards |
| `95f2e48` | 2026-12-23 | Welcome screen scrolling band (marquee) |
| `485c877` | 2026-12-23 | Welcome layout: band on top, help button bottom right |
| `3ddd176` | 2026-12-23 | Button hover glow |
| `a806af6` | 2026-12-23 | Uniform hover lift on all boxes |
| `f3da531` | 2026-12-23 | More background stars (later removed) |
| `3441329` | 2026-12-26 | Five-destination navigation (Today, Explore, Connect, Support, You) |
| `f958b56` | 2026-12-26 | Feature wording aligned with the product spec |
| `36993b0` | 2026-12-26 | App renamed to "tether." |
| `b9b36f6` | 2026-12-26 | White, black and light-blue theme; stars removed (on branch `white-theme`) |
| `d3ad8cd` | 2026-12-26 | 8-step onboarding flow with score and profile |
| `ecb3a9b` | 2026-12-26 | Upcoming activities calendar on the homepage |
| `c0f1d31` | 2026-12-26 | Box text starts at the top |
| `b56f24c` | 2026-12-26 | Merge: white theme brought into `main` |
| `e6f3f81` | 2026-12-26 | Human Connection Score result screen |

### Latest changes (committed with this document)
- Guided challenges: why try this, 3 little steps, a suggested message with Copy, and "I've done it"
- An illustration for every challenge on the challenge page, the Explore cards and Today
- Challenge header text kept at the top, with time, place and effort at the bottom

### Key decisions

| Decision | Reason |
|---|---|
| One score instead of two | The 4-question formula replaced an earlier four-dimension sample score, to avoid confusion. |
| 8 menu items → 5 destinations | The manager found 8 icons overwhelming. |
| Purple theme → white, black and light blue | The manager's reference design. |
| Illustrations drawn in code | No licensing issues and no invented people. |
| Sample data always labelled | The brief forbids inventing contacts, users or results. |

---

## 14. Technical reference

**Stack:** Next.js 15 (App Router), React 19, TypeScript and plain CSS. No other libraries.

```
app/
  page.tsx                 Welcome
  consent/ guide/ about/ belonging/ my-challenges/ goals/   Onboarding screens
  (app)/                   Screens with the sidebar / bottom bar
    layout.tsx             App shell (navigation, header, page transitions)
    today/                 Today
    explore/ connect/ you/ Hub pages with tabs
    support/               Support contacts and Peer Support
    challenges/[id]/       Guided challenge page
    how-it-works/          How the score is calculated
  globals.css              All styles (theme, layout, components, motion)
  template.tsx             Page fade-in on navigation
components/
  screens/                 Score, Profile, Journey, Settings, Challenges, Campus, Circles, Match, PeerSupport
  AppState.tsx             In-memory state (nothing saved)
  Nav.tsx  Tabs.tsx  FlowTop.tsx  HelpLink.tsx  SupportNudge.tsx
  ScoreRing.tsx  ChallengeArt.tsx  Mascot.tsx  Marquee.tsx  TetherLogo.tsx  UpcomingActivities.tsx  Icons.tsx
lib/
  data.ts                  Content: questions, options, challenges, circles, contacts, sample events
  result.ts                Score result rules (change, messages, insight, action)
  suggest.ts               Profile suggestion rules
docs/
  PROTOTYPE_DOCUMENTATION.md   This file
```

**Where to change content**

| To change… | Edit |
|---|---|
| Questions, scale, options, challenges, circles, contacts, sample events | `lib/data.ts` |
| Result messages, Bisaya text, insight names, result actions | `lib/result.ts` |
| Suggestion tags and points | `lib/suggest.ts` |
| Colours and spacing | `:root` at the top of `app/globals.css` |
| Sidebar items and subtitles | `components/Nav.tsx` |

---

## 15. Future work

- Validate the score using established social connection, loneliness and social support measures, with permissions and psychometric testing
- Replace every [to be confirmed] and sample item with verified information
- Add secure storage so check-ins can be compared week to week
- Build the supervised peer support service, with training, safeguarding and escalation protocols, before turning on the feature
- Expand Bisaya to the whole app
- Extend challenge recommendations to use comfort level, goals, past activities and feedback
- Test with students for usability and accessibility
