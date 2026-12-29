# tether — Prototype Documentation

**The Human Reconnection Platform** · *Life is better, connected.*

A clickable, frontend-only prototype that helps university students in Cebu reflect on their social wellness and take small, real-world steps to reconnect with people.

| | |
|---|---|
| Repository | https://github.com/juliannijade/tether (branch `main`) |
| Type | Clickable prototype (mockup). Not a working product. |
| Audience | University students in Cebu, 18 or older |
| Languages | English, with a Bisaya option for the score result message |
| Contributors (commit authors) | Metach1 (features, flow, theme, documentation) and Juliah (logo and mascot, Tetherling mascot, dashboard tour) |
| Last updated | December 29, 2026 |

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
16. [Data privacy, security and safeguards (plan)](#16-data-privacy-security-and-safeguards-plan)
17. [Six-month roadmap](#17-six-month-roadmap)

---

## 1. Purpose and scope

tether helps students notice how connected and included they feel, then guides them toward small offline actions such as saying hello, having a coffee, or joining a study session.

**In scope (this prototype)**

- Onboarding with consent, a short feature guide and a short profile
- A 4-question self-reflection, the Human Connection Score
- Guided reconnection challenges with steps and suggested messages
- Circles, Match, Campus, Peer Support and Journey shown as clickable mockups
- Tetherling, the friendly mascot, and a first-time guided tour of the dashboard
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
| Frontend only, nothing sent or stored online | Answers are kept only in the browser tab's session storage, so they survive a page reload. Nothing is sent to a server, and the browser clears it when the tab is closed. Screens say so. The one exception is a small "tour finished" marker kept in the browser's local storage so the dashboard tour doesn't repeat. It holds no personal information (see [section 12](#12-limitations)). |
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
| 1 | Welcome | `/` | Sees Tetherling the mascot (floats gently, and changes expression each time it's tapped), the "tether ✦ THE HUMAN RECONNECTION PLATFORM" band and "Life is better, connected." Taps **Get started**. |
| 2 | Consent | `/consent` | Reads 4 short points and ticks **I am 18 or older** to continue. |
| 3 | Feature guide | `/guide` | Three cards: *What we measure*, *Challenges* and *Support* (peer support marked Planned). Can be skipped, and reopened from Settings. |
| 4 | About me | `/about` | Enters a nickname, picks a year level and taps any interests. Nickname and year level are required. |
| 5 | Belonging | `/belonging` | Rates 4 statements from 1 (strongly disagree) to 5 (strongly agree), one per screen. |
| 6 | What makes connecting hard? | `/my-challenges` | Chooses at least one of: hard to start conversations, little free time, new to campus, losing touch with friends. **Continue** stays disabled until something is chosen. If none fit, **Skip** moves on. |
| 7 | My goals | `/goals` | Chooses 1 or 2: make a friend, reconnect, join a group, spend more time with people in person. |
| 8 | My profile | `/you?tab=profile` | Sees nickname, score, goals and 3 suggested activities, plus the support line. Tetherling's **dashboard tour** starts as soon as the profile opens. |

The Belonging questions are also used to retake the check from the Score tab (`/belonging?retake=1`). The dashboard tour is described in [section 6](#tetherling-and-the-dashboard-tour).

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
- **Header (every app screen):** a **Take the tour** button (shortened to **Tour** on narrow phones) replays the dashboard tour, next to **Need help now?**.

---

## 6. Features

The seven features follow the leader's feature brief.

### Feature 1 — Human Connection Score
tether's signature feature, "like a fitness tracker for your social wellness". See [section 7](#7-human-connection-score).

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

### Feature 3 — tether Circles
Eight small, purpose-driven communities: Fresh Start, The Study Club, After Class, Creative Minds, Working Together, Active Together, Away From Home and Open Conversations. Each shows "Small group · 4–8 people" and "Session times [to be confirmed]". Tapping **I'm interested** is a demo only: no one is notified, and there are no member lists or chats.

A **circle promise** (marked Draft) sits above the circles so every group feels welcoming: everyone belongs whatever their course, year, background or confidence; listen kindly with no judging; nobody has to share, and passing is always okay. These are draft house rules, not a moderation system.

### Feature 4 — Supervised Peer Support (Planned)
Shown as a five-step pathway: student requests support → trained peer listener → peer support → professional referral → qualified professional supervision. It lists what peer listeners will do (be selected, trained and supervised; listen, follow up and refer) and will not do (diagnose, provide therapy, promise absolute confidentiality). The request button is disabled and marked Planned.

### Feature 5 — tether Match (opt-in)
*Reworked by Juliah (branch `feat/tether-match-intent`).* Match starts from what the student wants to **do** with someone, not from a person's profile. It is off until the student sets it up:

1. **Before you start (consent).** Explains what other students will see (nickname, year level, chosen activities and getting-to-know-you answers; no photos, real names or contact details), that only students who chose the same activity are suggested, that nothing else is shared until both say yes, and that Match can be turned off anytime. **Continue** stays disabled until "I understand and agree" is ticked.
2. **What would you like to do with someone?** Choose one or more: a study companion, a friend to go with to UP Paskuhan, a friend who might be interested in UP Walkout, or **Something else** (typed, up to 60 characters).
3. **Getting to know you.** Optional tap-to-choose questions: one-on-one or a small group, on campus or online, free times (several allowed) and how chatty. Tapping a chosen answer again clears it.
4. **Review.** A preview of exactly what other students will see, then **Turn on tether Match**.

**Suggestions** are grouped by activity, up to 3 per activity, best fit first. Each card leads with the activity, then a plan line (for example "Weekday afternoons · On campus · Small group"), then "with [nickname] · [year]", then **Why this fits**. Students answer each card with **I'd like to join** or **Not this one**. "I'd like to join" shows a waiting message until a demo button makes the other student say yes; "Not this one" says the other student isn't told, with Undo. Planning the meetup itself is not built.

**Matching rules (`lib/match.ts`, simple rules, no AI):**
- A student is only suggested for an activity they also chose. For **Something else**, both typed activities must share a meaningful word (for example "badminton"). Filler, time and place words like "a", "with", "weekends" and "campus" don't count, and simple plurals match ("games" and "game"). Different words for the same thing, like "hoops" and "basketball", won't match.
- For study and typed activities, campus-only and online-only students are never paired; "Either is fine" fits both. Shared free times, the same place, the same group size and the same chattiness add to the fit and appear as reasons.
- UP Paskuhan and UP Walkout are events at UP Cebu on a set date, so place and free times aren't used for them.
- Reasons only ever mention the shared activity and the students' own answers, never looks or popularity.

**Other details:** all 8 suggested students are sample profiles, marked **Sample**, and no images are used. Choices and answers are kept in the tab's session storage like the rest of the app. **Change what I'm looking for** reopens the steps with the current choices filled in (Cancel keeps the old ones). **Turn off tether Match** keeps the choices, so it can be turned on again in one tap, here or with the switch in **You → Settings**. Settings shows a **Set up tether Match** link instead of the switch until Match is set up. **Clear this visit** resets Match completely.

### Feature 6 — tether Campus
Filters for organization events, wellness activities, study sessions, volunteer opportunities and tether-hosted experiences. Every listing is a "Sample activity" with name, host, date and place marked [to be confirmed]. Hosting your own activity is marked Planned.

### Feature 7 — My Connection Journey
A private monthly report ("December, a little closer.") with illustrative numbers (8 challenges, 3 campus activities, 4 reconnections, 2 circle sessions) and an illustrative 4-week chart. A "This visit" section lists the challenges and circles from the current session.

### Homepage: Your upcoming activities
A calendar-style card on Today, requested by the manager. Each row shows a date block (month and day), a title and "Sample event · UP Cebu". The three sample events are Coffee & Conversations (JAN 20), Open Conversations circle session (JAN 23) and Study Buddy session (JAN 27).

### Support
Four urgent and professional contacts (emergency services, crisis hotline, university guidance and counselling office, university health service), each marked **[to be confirmed]**, then Peer Support (Planned). Reachable without onboarding.

### Tetherling and the dashboard tour
*Added by Juliah (branch `feat/tether-branding-onboarding`, merged in `b040f8e`).*

**Tetherling, the mascot**
- A friendly cloud-shaped companion drawn from the supplied artwork in `public/mascot/`: one transparent WebP image per expression, with the original SVG exports kept alongside.
- Five expressions: **neutral, happy, wink, curious, excited**. All five are loaded up front and stacked on the same 808 × 566 canvas, so the body never moves and switching expressions is instant.
- It floats gently (the movement is switched off for people who use "reduce motion").
- **On the Welcome screen** each tap, or Enter or Space, shows the next expression (calm → happy → excited → winking → curious) with a small bounce. Screen readers are told how Tetherling looks ("Tetherling looks happy.").
- It also appears on every step of the tour.

**The dashboard tour**
A five-step spotlight tour led by Tetherling. The screen is dimmed except for the element being explained, which gets a soft glowing ring. A speech popover with an arrow sits beside it, with Tetherling perched on top. Each step has a "Step 1 of 5" counter, an **End tour** button and a **×** button.

| Step | Title | What is highlighted | Tetherling |
|---|---|---|---|
| 1 | Hi, I'm Tetherling! | The greeting row | happy |
| 2 | Your Human Connection Score | The score card (Today) or the score panel (Profile) | curious |
| 3 | Reconnection Challenges | The suggested challenge (Today) or the first suggested activity (Profile) | excited |
| 4 | Connect and tether Circles | **Connect** in the navigation | wink |
| 5 | Explore, Support and You | **Explore** and **Support** in the navigation | happy |

**When it runs**
- **Right after the profile is created:** pressing **See my profile** on the goals screen queues the tour, so it starts the moment the profile opens (even if this browser finished the tour for an earlier profile).
- **First visit to the dashboard (`/today`)** if the tour hasn't been finished or closed before.
- **Never on the public Welcome page.**
- **Replay anytime** with **Take the tour** in the app header. If the current screen doesn't contain every highlighted element, the tour moves to Today first.
- If the student leaves the tour's screen halfway (for example with the browser's back button), the tour stops.

**How it ends:** **Done**, **End tour**, **×** and the **Esc** key all count as finished, so the tour does not start again by itself.

**How it behaves**
- The popover picks the side with room (below, above, right or left of the element), and rests at the bottom of the screen if nothing fits, such as a very tall card on a small phone.
- The element is scrolled into view when needed. Sidebar items are fixed in place, so they are never scrolled.
- In the collapsed desktop sidebar and the phone bar, only the visible icon and label are highlighted, not the hidden text.

**Accessibility:** the popover is a labelled dialog. Focus moves to its main button on each step, Tab stays inside it, Esc closes it, focus returns to where it was, and each step's text is announced by screen readers.

**What it stores:** two small markers in the browser's local storage, `tether_dashboard_tour_completed` (the tour was finished or closed) and `tether_dashboard_tour_pending` (a new profile was just created). Neither contains personal information.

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
| 3 | Motivational line | One of four messages, with an English / Bisaya toggle (below). Sections 2 and 3 share one box, with the motivational line under the change figure. |
| 4 | Insight | "Strongest: … Room to grow: …", or "Your four answers are even." |
| 5 | One thing to try | One sample action, with **I'll try it** and **Show another** |
| + | Your own view | "Does this number feel true to you?" (about right / higher than I feel / lower than I feel / not sure) and an optional "In your own words" box. Neither is scored, analysed or shared, and the answer only applies to the score it was given for. |
| + | Good to remember | "Feeling disconnected, having misunderstandings and even conflicts are a normal part of relationships… A lower number is not a bad result." |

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
A white, black and light-blue look, following the manager's reference design.

| Token | Value | Used for |
|---|---|---|
| Page background | `#f1f2f5` (light grey) | So white cards stand out |
| Cards | `#ffffff` | Panels, tiles, cards |
| Ink | `#0a0a0c` | Text, primary buttons, active tabs |
| Muted | `#6c7080` | Secondary text |
| Light blue | `#7cc4ff` | Accents, illustrations |
| Blue | `#2f8cf0` | Score ring, bars, chart, link hover |
| Tint | `#e8f2ff` | Tags, notes, info boxes |
| Logo purple | `#5b46f6` | The "tether" wordmark in the sidebar, the app header and the logo lockup, and the "Take the tour" button |

**Fonts:** Plus Jakarta Sans for headings, DM Sans for body text.

### Look and feel
- Rounded cards with soft shadows, and black pill buttons
- Tabs styled like a segmented switch, with the active tab in black
- A "Need help now?" pill with a small red dot, like a notification bell
- Tetherling, a friendly cloud-shaped mascot, on the Welcome screen and in the dashboard tour
- The "tether" logo in purple, while the rest of the app stays white, black and light blue
- Code-drawn illustrations for each challenge (no photos, faceless people)

### Motion
- Pages fade in, and their sections rise into place one after another
- The Welcome screen band scrolls edge to edge and pauses on hover
- Buttons glow softly and lift on hover. Cards lift on hover.
- The desktop sidebar slides open on hover
- Tetherling floats gently and pops softly when its expression changes
- Mouse-wheel and keyboard scrolling glide smoothly (using the small open-source library Lenis). Phones and trackpads keep their own natural scrolling, and each new page starts at the top.
- All motion turns off when the device's "reduce motion" setting is on

### Logo (final)

| Part | Details |
|---|---|
| Mark | Two overlapping circles, like two people tethered together, with three dots: one in each circle and one where they meet |
| Wordmark | **tether** in lowercase, with no dot, in Plus Jakarta Sans extra bold |
| Colour | Logo purple `#5b46f6` |
| Naming rule | The name is always written **tether**, in lowercase and with no dot, in the logo, in sentences and in feature names: "tether helps you reflect…", "tether Circles", "tether Match", "tether Campus", "tether-hosted experiences". |
| Where it appears | Sidebar, app header, the scrolling band on the Welcome screen, the browser tab and the page title |
| Files | `components/TetherLogo.tsx` (the mark, the wordmark and the full lockup with tagline, defined once and reused), `app/icon.svg` (browser-tab icon) and `public/logo/tether-mark.svg` (the mark on its own) |

The tagline, used with the full lockup and in the scrolling band, is **The Human Reconnection Platform**.

### Responsive behaviour
- **Phone:** single column with a bottom navigation bar
- **Desktop (1024px and wider):** an icon sidebar, with content centred up to 1200px and cards side by side in two columns. Long single-question screens stay one column for easy reading.

### Accessibility
- Visible keyboard focus outlines, and the sidebar opens with the keyboard
- Buttons use proper roles (radio, checkbox, switch, tab) and states
- Illustrations and the score ring have text descriptions for screen readers
- The dashboard tour is a labelled dialog with focus handling, Esc to close and announced steps
- Plain, gentle language throughout

---

## 10. Ethics and safety

### A welcoming space for everyone
The brief asks that everyone feels safe, welcome and free to express themselves in a digital app. The prototype does this through its branding, wording and design, and it does not claim any moderation that doesn't exist yet.

- **Welcome line.** The consent screen opens with "You are welcome here exactly as you are. Share only what feels right, and skip anything you like."
- **Choice everywhere.** Challenges, goals, interests and the feature guide can be skipped. Match is opt-in and Circles are marked "I'm interested", never "join now". Nobody is told if you pass on a match.
- **No real names, photos or personal details.** A nickname and a year level are all that is asked for.
- **Gentle tone.** Friendly mascot, plain language, soft colours, and no red warnings, streaks, rankings or good/bad labels.
- **Circle promise (draft).** Everyone belongs, listen kindly without judging, and nobody has to share.
- **Help is never hidden.** "Need help now?" is on every screen.

**Still needed before launch:** real community guidelines, a way to report concerns, trained facilitators for the circles, and moderation of anything students write to each other. The prototype has none of these because it has no messaging.

### Self-awareness, not score optimization

*This section answers questions raised in review about the Human Connection Score (HCS).*

**The principle.** The HCS is a mirror for self-awareness and personal growth. It is not a goal to optimize. A higher number is not a measure of success, and a lower number is not a failure.

**Question 1: How can the HCS reflect a person's real situation rather than their ability to give desirable answers?**

The HCS is self-reported, so it can never be fully protected from people answering the way they think they should. What the design does about it:

- **Remove the reasons to inflate.** The score is private. It is never shared, ranked, compared, rewarded or seen by the university, and it unlocks nothing. With nothing to gain, there is little reason to exaggerate. The screens say this plainly.
- **Let the student be the judge.** After the score, the student is asked "Does this number feel true to you?" (about right, higher than I feel, lower than I feel, not sure). Their own sense is treated as more important than the number.
- **Keep the score honest about itself.** It is labelled "An untested self-reflection, not a diagnosis", described as a snapshot, and the "How is this calculated?" page lists what can move it (a hard week, exams, a new campus, wanting to look a certain way).
- **Show change in context.** Over time, compare a person with their own earlier check-ins, never with other people.

*Planned for the final version, with the research team:*
- Replace the four draft questions with established measures, with permission and psychometric validation (examples: the UCLA Loneliness Scale, the Multidimensional Scale of Perceived Social Support, the Lubben Social Network Scale, the De Jong Gierveld Loneliness Scale).
- Include some reverse-worded items (for example "I often feel left out"), which makes it harder to answer on autopilot or to pick only the "good" end of every scale.
- Test for socially desirable responding (for example with a short social desirability scale) during validation, not in the live app.

**Would reflective, essay-type questions be more meaningful? How would they be evaluated objectively?**

They are more meaningful, but they should **not be evaluated by the system**. Scoring free text objectively is not realistic here:
- Reading words as a number needs either AI or text analysis (which the brief rules out, and which misreads Bisaya, Taglish, humour and understatement), or human raters (slow, subjective and a serious privacy risk for personal writing).
- A score drawn from someone's private words would also add pressure to write "correctly".

So the prototype keeps the two kinds of answer separate:
- **Ratings** give a simple number that can be tracked over time.
- **Reflection** is an optional box, "In your own words", on the result screen. It is for the student's own self-awareness. It is never scored, analysed or shared, and it stays in the browser tab.

*If reflections are ever used for research,* that should be a separate, consented study using standard qualitative methods: trained coders working from a written coding guide, two people coding the same sample, and a check of how often they agree (for example Cohen's kappa), with the words anonymised.

**Question 2: Why encourage a high HCS, and how can the app tell unhealthy disconnection from normal challenges without making a low score feel bad?**

The app should not encourage a high score, and the prototype is built not to:
- There is **no target score**. The result screen says "A snapshot of how you feel right now, not a grade. There is no target score."
- **No rankings, streaks, badges or rewards** are attached to the score, and nothing unlocks at a certain number.
- The one suggested action is gentle and optional ("One thing to try"), and never claims it will raise the score.
- The result screen says: "Feeling disconnected, having misunderstandings and even conflicts are a normal part of relationships, and they can help us learn and grow. A lower number is not a bad result."
- The score does not decide what the student does next. Their own goals do.

**On telling normal challenges from unhealthy disconnection:** a four-question self-rating **cannot** do this, and it should not pretend to. One low number can mean a rough week, exams or a new campus. The HCS is not a screening or diagnostic tool, and the brief rules out risk detection. What the app does instead:
- It **normalizes** the experience, so a low number never reads as a verdict.
- It **never labels** a number as good or bad.
- It keeps **support contacts one tap away** on every screen, so anyone who feels it is more than a rough patch can reach a person without being judged by an app.
- It lets the student **say it in their own words**.

*For the final version, with guidance counsellors and psychologists:* decide whether a short, clearly non-diagnostic self-reflection about how long this has lasted and how much it affects daily life would help students decide whether to reach out. That needs professional input and ethical review before it is built.

**Decisions for the team**
- The leader's brief set some wording that can still read as "keep improving". Review whether to soften: the "Misaka og 12 puntos… Padayon!" and "Keep going!" lines for an increase, the insight label "Room to grow", and the "+12 since last week" headline. Suggested alternatives: describe a change without praise or alarm (for example "Your number is 12 higher than last week"), and rename "Room to grow" to "Something to notice".
- Consider showing the score as a gentle band or range (for example "mostly connected", "mixed", "feeling distant") next to or instead of an exact number, so small changes aren't over-read.

### Principles

- **Private by default.** The score and journey are only shown to the student, never ranked or compared, and never shared with the university.
- **Not clinical.** The score is labelled an untested self-reflection, not a diagnosis. Draft questions are marked as needing validation with established measures, permissions and psychometric testing.
- **No pressure.** No streaks, leaderboards, red warnings or good/bad labels. The suggested action never claims it will raise the score.
- **Consent.** Users must confirm they are 18 or older. Match is opt-in and needs both students to accept.
- **Minimal data.** Nickname only, with no real names. Answers stay in the browser tab and are never sent anywhere. The only longer-lived item is the "tour finished" marker, which holds no personal information.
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
| Match students (8: Mika, Jun, Ria, Kai, Bea, Nico, Sam, Lea) and their answers | Connect → Match | Sample profiles |
| Match activity options, consent wording and getting-to-know-you questions | Connect → Match | New wording to review |
| Previous score (63) | You → Score | Sample data |
| Journey report numbers and chart | You → Journey | Illustrative |
| The 4 belonging questions | Onboarding, Score | Untested drafts |
| Year levels and interest options | About me | Team to review |
| Challenge steps and messages (except The Overdue Hello) | Challenge pages | Drafts to review |
| 12 result actions and suggestion tags | `lib/result.ts`, `lib/suggest.ts` | Drafts to review |
| English translations of the Bisaya messages | You → Score | To review |
| "Does this feel true to you?" options, "In your own words" prompt, "Good to remember" and "What this number can and can't tell you" wording | You → Score, How is this calculated? | New wording to review |
| Dashboard tour wording (5 steps) | Tour | Team to review. Step 4 says "tether Circles and peer matching", while the rest of the app says "tether Circles" and "tether Match". |
| Circle promise (3 house rules) | Connect → Circles | Draft to review |
| Consent welcome line | Consent | Wording to review |

---

## 12. Limitations

- **Self-report only.** The score depends on what the student chooses to answer. The design lowers the pressure to answer "well" (private, no rewards, "does this feel true?" check), but it can't remove it. Real validation is needed (see [section 10](#self-awareness-not-score-optimization)).
- **Tab-only memory.** Answers survive a reload but are cleared when the browser tab closes. Nothing carries over to another tab or device.
- **The tour marker lasts longer.** The "tour finished" marker lives in the browser's local storage, so it stays after the tab closes. A tester who has already finished the tour on a computer won't see it start by itself again on that browser, but can replay it with **Take the tour**, or clear the site's data to reset it.
- **No real comparison over time.** "Last week" is always sample data.
- **Not built:** messaging, live peer support, real events, accounts, notifications and the full challenge recommendation system. The Challenges tab filters only by time. Comfort level, goals, history and feedback are noted as future inputs.
- **Bisaya** covers only the score result message.
- **Score validity.** The questions and formula are illustrative and not validated.

---

## 13. Development history

Built in an AI-assisted session in the Kiro IDE, working through the team's briefs one request at a time. Commits are on `main` in the order below.

### Before the first feature commit
- Copied a reference mobile layout (welcome, reflections, mood check-in) into a responsive Next.js app
- Rebuilt it as the tether prototype: an 8-screen flow following the first brief, then the seven features from the leader's brief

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
| `36993b0` | 2026-12-26 | App renamed to "tether" (the dot was removed later) |
| `b9b36f6` | 2026-12-26 | White, black and light-blue theme; stars removed (on branch `white-theme`) |
| `d3ad8cd` | 2026-12-26 | 8-step onboarding flow with score and profile |
| `ecb3a9b` | 2026-12-26 | Upcoming activities calendar on the homepage |
| `c0f1d31` | 2026-12-26 | Box text starts at the top |
| `b56f24c` | 2026-12-26 | Merge: white theme brought into `main` |
| `e6f3f81` | 2026-12-26 | Human Connection Score result screen |
| `79ee584` | 2026-12-26 | Guided reconnection challenges (why, little steps, suggested message with Copy) |
| `e2ca121` | 2026-12-26 | Challenge illustrations; header text kept at the top |
| `14d4250` | 2026-12-26 | Prototype documentation (this file) and README |
| `fa713f2` | 2026-12-26 | Smooth scrolling (Lenis) |
| `fb3e980` | 2026-12-26 | Removed a stray type-check log committed by mistake |
| `270be6f` | 2026-12-26 | Answers kept after a page reload (session storage); wording updated |
| `7915831` | 2026-12-26 | "What makes connecting hard?": Continue disabled until something is chosen, so Skip has a purpose |
| `016d28a` | 2026-12-26 | *Juliah, branch `feat/tether-branding-onboarding`:* first version of the brand identity, Tetherling mascot and onboarding walkthrough |
| `f3b190c` | 2026-12-26 | *Juliah:* narrowed to the logo colour, the Tetherling mascot and a dashboard-only tour. The landing page, dashboard, theme, fonts and docs were restored to match `main`. |
| `bace0db` | 2026-12-26 | *Juliah:* supplied Tetherling artwork (`public/mascot`), tap-to-change expressions on the Welcome screen, and the spotlight tour that starts right after the profile is created |
| `b040f8e` | 2026-12-26 | *Merge of `feat/tether-branding-onboarding` into `main`:* Tetherling mascot, purple logo and dashboard spotlight tour |

### Recent changes in detail
- **Guided challenges:** why try this, 3 little steps, a suggested message with Copy, and "I've done it", plus an illustration for every challenge
- **Smooth scrolling:** gliding mouse-wheel and keyboard scrolling with Lenis, and a solid-colour header and bars (the see-through blur caused stutter)
- **Answers survive a reload:** the nickname and other answers were lost on a full page reload, so Profile showed a blank name. They now live in the tab's session storage.
- **"What makes connecting hard?":** Continue needs at least one choice, otherwise use Skip
- **Tetherling and the dashboard tour (Juliah):** the new mascot, the five-step spotlight tour, the **Take the tour** button and the purple "tether" logo colour. The earlier code-drawn waving mascot (`Mascot.tsx`) was removed.

### Key decisions

| Decision | Reason |
|---|---|
| One score instead of two | The 4-question formula replaced an earlier four-dimension sample score, to avoid confusion. |
| 8 menu items → 5 destinations | The manager found 8 icons overwhelming. |
| Purple theme → white, black and light blue | The manager's reference design. |
| Challenge illustrations drawn in code | No licensing issues and no invented people. |
| Sample data always labelled | The brief forbids inventing contacts, users or results. |
| Answers kept in session storage | A full page reload wiped the nickname. Session storage fixes that while nothing is sent anywhere and the browser clears it when the tab closes. |
| Smooth scrolling with Lenis | Plain CSS can't soften a Windows mouse wheel, which moves in fixed steps. |
| Tetherling uses supplied artwork | It replaced the earlier code-drawn mascot with the team's own mascot art. |
| Tour only on the dashboard | It never appears on the public Welcome page, and it starts right after a new profile is created. |
| Purple logo only | The brand purple applies to the "tether" logo. The rest of the app keeps the manager's white, black and light-blue theme. |

---

## 14. Technical reference

**Stack:** Next.js 15 (App Router), React 19, TypeScript and plain CSS (plus CSS modules for the mascot and the tour). The only extra library is Lenis, for smooth scrolling.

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
  icon.svg                 Browser-tab icon (the logo mark)
components/
  screens/                 Score, Profile, Journey, Settings, Challenges, Campus, Circles, Match, PeerSupport
  AppState.tsx             App state, kept in the browser tab's session storage
  Nav.tsx  Tabs.tsx  FlowTop.tsx  HelpLink.tsx  SupportNudge.tsx  PageTransition.tsx  SmoothScroll.tsx
  ScoreRing.tsx  ChallengeArt.tsx  Marquee.tsx  TetherLogo.tsx  UpcomingActivities.tsx  Icons.tsx
  TetherlingMascot.tsx     The mascot (one image per expression), with TetherlingMascot.module.css
  InteractiveTetherling.tsx  Tap-to-change mascot on the Welcome screen
  DashboardTour.tsx        The five-step spotlight tour (STEPS list at the top), with DashboardTour.module.css
  ReplayTourButton.tsx     "Take the tour" button in the app header
public/
  mascot/                  Tetherling artwork: neutral, happy, wink, curious, excited (.webp and original .svg)
  logo/                    tether-mark.svg (the logo mark on its own)
lib/
  data.ts                  Content: questions, options, challenges, circles, contacts, sample events
  result.ts                Score result rules (change, messages, insight, action)
  suggest.ts               Profile suggestion rules
  match.ts                 tether Match rules (who is suggested for which activity, and why)
docs/
  PROTOTYPE_DOCUMENTATION.md   This file
```

**Housekeeping note:** `app/globals.css` still contains the styles for the earlier waving mascot (the `.mascot-*` rules). Nothing uses them any more, and they can be removed safely.

**Where to change content**

| To change… | Edit |
|---|---|
| Questions, scale, options, challenges, circles, contacts, sample events | `lib/data.ts` |
| Result messages, Bisaya text, insight names, result actions | `lib/result.ts` |
| Suggestion tags and points | `lib/suggest.ts` |
| Colours and spacing | `:root` at the top of `app/globals.css` |
| The logo (mark, wordmark, tagline) | `components/TetherLogo.tsx`. The tab icon is `app/icon.svg`. |
| Sidebar items and subtitles | `components/Nav.tsx` |
| Tour steps, wording and what each step highlights | `STEPS` in `components/DashboardTour.tsx` |
| Mascot artwork | `public/mascot/` |
| How soft the scrolling feels | `lerp` in `components/SmoothScroll.tsx` (lower is softer) |
| Logo colour | `--logo-purple` in `app/globals.css` |

---

## 15. Future work

- Validate the score using established social connection, loneliness and social support measures, with permissions and psychometric testing
- Replace every [to be confirmed] and sample item with verified information
- Add secure storage so check-ins can be compared week to week
- Build the supervised peer support service, with training, safeguarding and escalation protocols, before turning on the feature
- Expand Bisaya to the whole app
- Extend challenge recommendations to use comfort level, goals, past activities and feedback
- Test with students for usability and accessibility
- Review the tour wording (for example, align "tether Circles and peer matching" with the feature names)

The privacy and safety plan for a real version is in [section 16](#16-data-privacy-security-and-safeguards-plan), and which of these items can realistically be done in the first six months is in [section 17](#17-six-month-roadmap).

---

## 16. Data privacy, security and safeguards (plan)

*This section answers a review question: **how will data privacy, security and user safeguards be implemented?** It is the plan for a real version. It does not describe what the prototype does today.*

**The principle:** collect the least, protect what is kept, give students control, and keep humans responsible for safety.

### What the prototype does today, and what the plan changes

| Topic | The prototype today | The real version (plan) |
|---|---|---|
| Accounts | None | Pseudonymous accounts |
| Where answers live | Only in the browser tab (session storage). The browser clears them when the tab closes. | Stored securely on a server against a random ID, so check-ins can be compared week to week |
| Personal details | Nickname and year level only | The same, plus an email used only to log in and stored apart from answers |
| Sent to a server | No | Yes, over HTTPS, with the controls below |
| Browser local storage | Only a "tour finished" marker, with no personal information | The same marker, and nothing else |
| Free-text notes ("In your own words") | Stay in the browser tab | Encrypted and visible only to the student |
| University access | None | Anonymous, combined reports only |
| Support contacts | Placeholders marked **[to be confirmed]** | Verified and always visible |

### The plan

| Area | What we will do |
|---|---|
| **Law and ethics** | Treat check-ins and notes as sensitive personal information. Follow the Data Privacy Act of 2012 (RA 10173) and the rules of the National Privacy Commission. Involve the university's Data Protection Officer, carry out a Privacy Impact Assessment, and get ethics review before any real student uses the app. Confirm current requirements, such as breach notification timelines, with the Data Protection Officer. |
| **Collect less** | A nickname and a year level only. No real name, photo, phone number or location. An email is used only to log in, and it is stored apart from answers. |
| **Consent** | Separate, optional consents for the account, for saving history and for research use. Each can be withdrawn at any time. The 18-or-older confirmation stays. The privacy notice is written in plain English and Bisaya. |
| **Pseudonymous storage** | Answers are stored against a random ID. Staff can't link them to an email without a step that is audited and justified. |
| **Security basics** | HTTPS everywhere and encryption of stored data. Passwordless login (a one-time code sent by email) or university sign-in. Each student can only read their own rows. Staff get the least access they need, admin actions are logged, and secrets are kept out of the code. Backups, rate limiting, regular dependency updates, and a basic penetration test before the pilot. |
| **Free-text notes** | The most sensitive item. Encrypted, visible only to the student, never read or analysed by staff, and deletable. In the pilot they could stay on the student's own device. |
| **Control** | Export my data, delete my data, and automatic deletion of inactive accounts after a stated period. |
| **University reporting** | Anonymous and combined only, never for groups below a minimum size, and never an individual score. Staff roles are technically blocked from reading individual rows. |
| **No profiling** | No ads, no trackers and no selling of data. Any analytics hold no personal data. |
| **Safeguards for people** | Verified support contacts are always visible. Circles are run by trained facilitators, with written guidelines and report and block tools. Match is double opt-in, with no photos or location and no messaging in the pilot. Peer support starts only after the service exists: selected, trained and supervised listeners, an escalation protocol, and honest limits of confidentiality. No automatic risk detection, in line with the brief. |
| **Accountability** | A named privacy lead and a named safeguarding lead, an incident-response plan, and a yearly review. |

The principles behind these choices (private by default, not clinical, no pressure, consent, help always reachable) are in [section 10](#10-ethics-and-safety). The reasoning about the score being a mirror for self-awareness and not a target is in [Self-awareness, not score optimization](#self-awareness-not-score-optimization).

### Open items to confirm

None of these has been decided yet.

| Item | Status |
|---|---|
| The university's Data Protection Officer and ethics review body | **[to be confirmed]** |
| Hosting provider and region | **[to be confirmed]** |
| Login method (one-time email code or university sign-in) | **[to be confirmed]** |
| How long inactive accounts are kept before deletion | **[to be confirmed]** |
| Minimum group size for combined reports | **[to be confirmed]** |
| The named privacy lead and safeguarding lead | **[to be confirmed]** |
| The counselling or guidance partner for support contacts and safety back-up | **[to be confirmed]** |

---

## 17. Six-month roadmap

*This section answers a review question: **what can realistically be developed within six months?** It is a plan, and it will change if the assumptions below change.*

### Assumptions

- A team of **2 to 3 people, working part-time**.
- About **one academic semester**, plus a small pilot.
- A **Philippine university** setting, with students aged **18 or older**.
- Partners are **not yet confirmed**: the counselling or guidance office, campus organisations and circle facilitators. Anything that depends on them is marked as a dependency below.

### Month by month

| Month | Focus | What we will do |
|---|---|---|
| **1** | Foundations | Ask for permission to use a validated scale (start in week 1, as permissions can take time). Start the privacy and ethics paperwork. Verify the support contacts. Interview and test with 8 to 10 students. Choose hosting and login. Write a threat model. Have the Bisaya wording reviewed. |
| **2** | Core build | Accounts, saved check-ins, and a real week-to-week trend that replaces the sample previous score of 63. Privacy settings, and export and delete. |
| **3** | Core build, part 2 | Saved challenges and reflections. A Journey built from real data. A verified support directory. A simple staff editor for content. An accessibility pass. |
| **4** | Community, carefully | Campus events entered by staff or partner organisations. Circles as facilitated, sign-up-only sessions with no chat. A report form. Facilitator training. |
| **5** | Pilot | 30 to 60 students, after ethics approval. Measure usability, completion, how safe students feel and how reliable the score is. Weekly counsellor check-ins if the partnership is confirmed. A penetration test, and fixes. |
| **6** | Evaluate | A pilot report. A privacy and security review. A plan for the next phase. |

### What fits in six months

| Verdict | Items |
|---|---|
| **Realistic** | Accounts. Saved check-ins and trends. Challenges and reflections. Journey. Curated Campus. Facilitated Circles. A Bisaya interface. Verified Support. Privacy controls. |
| **Stretch** | tether Match suggestions with no messaging, and only after a safety review. |
| **Not in six months** | Supervised peer support (recruit and design only). Full psychometric validation (instead, use an existing validated scale and test its reliability in the pilot). Student-hosted events. Messaging. AI. |

**Why those are left out:** peer support needs selected, trained and supervised listeners and an escalation protocol, which is a service and not only software. Validating a new score takes longer than a semester, and using a validated scale is the safer route. Messaging and student-hosted events need moderation that a small part-time team can't provide safely yet.

### Risks and dependencies

| Risk | Why it matters | What we will do about it |
|---|---|---|
| Permission to use a validated scale | Without it the score stays an untested draft | Ask in week 1, shortlist 2 or 3 scales, and keep the current score clearly labelled as untested if permission isn't granted in time |
| Ethics approval takes longer than planned | The pilot can't start without it | Submit by the end of month 1, prepare the consent materials early, and keep the pilot date flexible |
| Counselling partnership **(to be confirmed)** | Support contacts and safety back-up depend on it | Approach the office early. If there is no partner by the end of month 1, pilot without Circles and Match and show only publicly listed, verified contacts. |
| Facilitator capacity | Circles can't run safely without trained facilitators | Start with two or three circles, and train facilitators before sign-ups open |
| Part-time availability | The team could fall behind | Cut scope in this order: Circles, then Campus, then extra challenges |
| Support contacts go out of date | A wrong number is a safety problem | Verify each contact with the service, record the date checked, and check again before the pilot |
| A small team handling sensitive data | Mistakes are easier to make | Use a managed backend with built-in login and per-user access rules instead of building them from scratch, and run a penetration test |

**Never cut:** the privacy controls, the verified support contacts and the ethics approval.

### How we will know it worked

- Most pilot students finish the check-in and come back for a second one
- Students report that the app feels safe and welcoming
- Usability feedback from the pilot shows no major problems
- The score is reasonably reliable across the pilot, using the checks that suit the scale chosen
- No privacy incidents, and every report or concern is followed up
- The team has a clear, evidence-based plan for what comes next

See also [section 11](#11-placeholders-to-confirm) for what is still a placeholder, [section 12](#12-limitations) for the prototype's limits, and [section 15](#15-future-work) for the longer-term list.
