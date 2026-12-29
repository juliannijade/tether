"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useAppState, type MatchReply } from "@/components/AppState";
import { MATCH_OTHER_ID, MATCH_OTHER_MAX, matchActivities, matchQuestions, type MatchQuestion } from "@/lib/data";
import {
  activityTitle,
  answerLabel,
  matchIsReady,
  matchSuggestions,
  otherIsUsable,
  timeLabel,
  type MatchPrefs,
  type Suggestion,
} from "@/lib/match";

// Feature 5: tether Match. It starts from what the student wants to DO with someone (a study companion,
// company for a campus event, or something they type), asks for consent and a few light questions, and only
// then suggests sample students, grouped by activity. It is not a dating feature: no photos, no swiping,
// and nothing is shared until both students say yes.

type Step = 0 | 1 | 2 | 3;
const STEP_COUNT = 4;

export default function Match() {
  const { match, setMatch, matchPrefs, setMatchPrefs, matchReplies, setMatchReply, nickname, yearLevel } = useAppState();
  const ready = matchIsReady(matchPrefs);
  // The setup steps. Changes are kept in a draft until the last step, so "Cancel" really cancels.
  const [wizard, setWizard] = useState<{ step: Step; draft: MatchPrefs } | null>(null);

  // Not set up yet: the setup steps are the screen.
  const setup = wizard ?? (ready ? null : { step: 0 as Step, draft: matchPrefs });

  const changeChoices = () => setWizard({ step: matchPrefs.agreed ? 1 : 0, draft: matchPrefs });

  return (
    <div className={`page${setup ? " single" : ""}`}>
      <p className="eyebrow">FEATURE 5</p>
      <h1 className="title">tether Match</h1>
      <p className="body">
        Find someone to do something with: a study companion, a friend for a campus event, or anything else you&apos;d
        like company for.
      </p>

      {setup ? (
        <Setup
          step={setup.step}
          draft={setup.draft}
          nickname={nickname}
          yearLevel={yearLevel}
          canCancel={ready}
          onChange={(draft) => setWizard({ step: setup.step, draft })}
          onStep={(step) => setWizard({ step, draft: setup.draft })}
          onCancel={() => setWizard(null)}
          onFinish={() => {
            setMatchPrefs(setup.draft);
            setMatch("on");
            setWizard(null);
          }}
        />
      ) : match === "off" ? (
        <section className="panel full">
          <h2 className="h2">tether Match is off</h2>
          <p className="body">Your choices are kept for this visit. Turn it on again to see suggestions.</p>
          <div className="stack">
            <button className="btn-primary" onClick={() => setMatch("on")}>Turn on tether Match</button>
            <button className="btn-secondary" onClick={changeChoices}>Change what I&apos;m looking for</button>
          </div>
        </section>
      ) : (
        <Suggestions
          prefs={matchPrefs}
          replies={matchReplies}
          onReply={setMatchReply}
          onChange={changeChoices}
          onTurnOff={() => setMatch("off")}
        />
      )}
    </div>
  );
}

/* ---------- Setup: consent, activities, getting to know you, review ---------- */

function Setup({
  step,
  draft,
  nickname,
  yearLevel,
  canCancel,
  onChange,
  onStep,
  onCancel,
  onFinish,
}: {
  step: Step;
  draft: MatchPrefs;
  nickname: string;
  yearLevel: string;
  canCancel: boolean;
  onChange: (d: MatchPrefs) => void;
  onStep: (s: Step) => void;
  onCancel: () => void;
  onFinish: () => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Move focus to the new step's heading, so keyboard and screen reader users start at the top of it.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const otherOn = draft.activities.includes(MATCH_OTHER_ID);
  const activitiesOk = draft.activities.length > 0 && (!otherOn || otherIsUsable(draft.other));

  const toggleActivity = (id: string) =>
    onChange({
      ...draft,
      activities: draft.activities.includes(id) ? draft.activities.filter((a) => a !== id) : [...draft.activities, id],
    });

  return (
    <section className="panel full match-setup" aria-labelledby="match-step-title">
      <div className="progress" aria-hidden>
        {Array.from({ length: STEP_COUNT }, (_, n) => <span key={n} className={n <= step ? "done" : ""} />)}
      </div>
      <p className="step">Step {step + 1} of {STEP_COUNT}</p>

      {step === 0 && (
        <>
          <h2 id="match-step-title" ref={headingRef} tabIndex={-1} className="h2">Before you start</h2>
          <p className="body">
            tether Match helps you find someone to do a specific activity with.
          </p>
          <div className="stack">
            <strong>What other students will see</strong>
            <ul className="bullets">
              <li>Your nickname and year level</li>
              <li>The activities you choose</li>
              <li>Your answers to a few getting-to-know-you questions</li>
              <li>No photos, no real name and no contact details</li>
            </ul>
          </div>
          <div className="stack">
            <strong>How it works</strong>
            <ul className="bullets">
              <li>You only see students who chose the same activity as you.</li>
              <li>Nothing else is shared until you both say yes.</li>
              <li>You can turn Match off anytime, here or in Settings. Nobody is told if you pass on a suggestion.</li>
              <li>In this prototype, every suggested student is a sample, and nothing is sent anywhere.</li>
            </ul>
          </div>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={draft.agreed}
              onChange={(e) => onChange({ ...draft, agreed: e.target.checked })}
            />
            I understand and agree
          </label>
          <div className="actions">
            <button className="btn-primary" disabled={!draft.agreed} onClick={() => onStep(1)}>Continue</button>
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <h2 id="match-step-title" ref={headingRef} tabIndex={-1} className="h2">What would you like to do with someone?</h2>
          <p className="small">Choose as many as you like.</p>
          <div className="stack" role="group" aria-labelledby="match-step-title">
            {[...matchActivities, { id: MATCH_OTHER_ID, label: "Something else", hint: "Type your own activity" }].map((a) => {
              const on = draft.activities.includes(a.id);
              return (
                <button
                  key={a.id}
                  role="checkbox"
                  aria-checked={on}
                  className="option"
                  onClick={() => toggleActivity(a.id)}
                >
                  <span className="num" aria-hidden>{on ? "✓" : ""}</span>
                  <span className="option-text">
                    {a.label}
                    {a.hint && <span className="small">{a.hint}</span>}
                  </span>
                </button>
              );
            })}
          </div>

          {otherOn && <OtherField value={draft.other} onChange={(other) => onChange({ ...draft, other })} />}

          <div className="actions">
            <button className="btn-primary" disabled={!activitiesOk} onClick={() => onStep(2)}>Continue</button>
            <button className="btn-secondary" onClick={() => onStep(0)}>Back</button>
          </div>
          {draft.activities.length === 0 && <p className="small center">Choose at least one to continue.</p>}
        </>
      )}

      {step === 2 && (
        <>
          <h2 id="match-step-title" ref={headingRef} tabIndex={-1} className="h2">Getting to know you</h2>
          <p className="small">
            All optional, so skip any you like. These help suggest someone who&apos;d be comfortable doing the same thing.
          </p>
          {matchQuestions.map((q) => (
            <QuestionChips key={q.id} question={q} draft={draft} onChange={onChange} />
          ))}
          <div className="actions">
            <button className="btn-primary" onClick={() => onStep(3)}>Continue</button>
            <button className="btn-secondary" onClick={() => onStep(1)}>Back</button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h2 id="match-step-title" ref={headingRef} tabIndex={-1} className="h2">This is what other students will see</h2>
          <Preview prefs={draft} nickname={nickname} yearLevel={yearLevel} />
          {!nickname.trim() && (
            <p className="small">
              You haven&apos;t set a nickname yet. You can add one in{" "}
              <Link href="/you?tab=settings" className="btn-link">You → Settings</Link>.
            </p>
          )}
          <p className="small">Only students who turned on Match and chose a matching activity see this.</p>
          <div className="actions">
            <button className="btn-primary" onClick={onFinish}>Turn on tether Match</button>
            <button className="btn-secondary" onClick={() => onStep(2)}>Back</button>
          </div>
        </>
      )}

      {canCancel && (
        <button className="btn-link" onClick={onCancel}>Cancel and keep my previous choices</button>
      )}
    </section>
  );
}

function OtherField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const id = useId();
  const typed = value.trim().length > 0;
  const usable = otherIsUsable(value);
  return (
    <div className="field">
      <label htmlFor={id}>What would you like to do?</label>
      <input
        id={id}
        value={value}
        maxLength={MATCH_OTHER_MAX}
        autoComplete="off"
        placeholder="For example: badminton on weekends"
        aria-describedby={`${id}-help`}
        onChange={(e) => onChange(e.target.value)}
      />
      <p id={`${id}-help`} className="small">
        {typed && !usable
          ? "Add a word that says what the activity is, like “badminton” or “guitar”."
          : "Students who typed something similar can be suggested to you. Others can see what you type, so please don't include names or contact details."}
        {" "}
        <span aria-hidden>({value.length}/{MATCH_OTHER_MAX})</span>
      </p>
    </div>
  );
}

function QuestionChips({ question: q, draft, onChange }: { question: MatchQuestion; draft: MatchPrefs; onChange: (d: MatchPrefs) => void }) {
  const labelId = useId();
  const selected = (id: string) => (q.multi ? draft.times.includes(id) : draft[q.id] === id);

  const pick = (id: string) => {
    if (q.multi) {
      onChange({ ...draft, times: draft.times.includes(id) ? draft.times.filter((t) => t !== id) : [...draft.times, id] });
    } else {
      // Tapping the chosen answer again clears it, so every question can be left unanswered.
      onChange({ ...draft, [q.id]: draft[q.id] === id ? null : id });
    }
  };

  return (
    <div className="match-question" role="group" aria-labelledby={labelId}>
      <strong id={labelId} className="label">
        {q.label}
        {q.multi && <span className="small"> Choose any.</span>}
      </strong>
      <div className="chips">
        {q.options.map((o) => {
          const on = selected(o.id);
          return (
            <button key={o.id} className={`chip${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => pick(o.id)}>
              {on ? "✓ " : ""}{o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** The student's own card, exactly as other students would see it. */
function Preview({ prefs, nickname, yearLevel }: { prefs: MatchPrefs; nickname: string; yearLevel: string }) {
  const name = nickname.trim() || "Your nickname";
  const answers = [
    prefs.groupSize && answerLabel("groupSize", prefs.groupSize),
    prefs.place && answerLabel("place", prefs.place),
    prefs.times.length ? `Free: ${prefs.times.map(timeLabel).join(", ")}` : null,
    prefs.chat && answerLabel("chat", prefs.chat),
  ].filter(Boolean) as string[];

  return (
    <article className="match-preview" aria-label="Preview of what other students will see">
      <div className="match-who">
        <span className="avatar sm" aria-hidden>{name[0].toUpperCase()}</span>
        <span className="greeting-text">
          <strong>{name}</strong>
          {yearLevel && <small>{yearLevel}</small>}
        </span>
      </div>
      <div className="stack">
        <span className="label">Would like to do</span>
        <ul className="chips">
          {prefs.activities.map((a) => <li key={a} className="chip">{activityTitle(a, prefs.other)}</li>)}
        </ul>
      </div>
      {answers.length > 0 ? (
        <ul className="match-answers">
          {answers.map((a) => <li key={a} className="small">{a}</li>)}
        </ul>
      ) : (
        <p className="small">No getting-to-know-you answers shared.</p>
      )}
    </article>
  );
}

/* ---------- Suggestions, grouped by activity ---------- */

function Suggestions({
  prefs,
  replies,
  onReply,
  onChange,
  onTurnOff,
}: {
  prefs: MatchPrefs;
  replies: Record<string, MatchReply>;
  onReply: (id: string, v: MatchReply | null) => void;
  onChange: () => void;
  onTurnOff: () => void;
}) {
  const groups = matchSuggestions(prefs);

  return (
    <>
      <section className="callout full">
        <strong>You&apos;re looking for</strong>
        <ul className="chips">
          {prefs.activities.map((a) => <li key={a} className="chip">{activityTitle(a, prefs.other)}</li>)}
        </ul>
        <button className="btn-link" onClick={onChange}>Change what I&apos;m looking for</button>
      </section>

      {groups.map(({ activityId, suggestions }) => {
        const headingId = `match-group-${activityId}`;
        const heading = activityId === MATCH_OTHER_ID ? `Something else: ${activityTitle(activityId, prefs.other)}` : activityTitle(activityId, prefs.other);
        return (
          <section key={activityId} className="full match-group" aria-labelledby={headingId}>
            <h2 id={headingId} className="h2">{heading}</h2>
            {suggestions.length > 0 ? (
              <ul className="grid">
                {suggestions.map((s) => (
                  <li key={s.id}>
                    <SuggestionCard s={s} reply={replies[s.id]} onReply={(v) => onReply(s.id, v)} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty-state">
                {activityId === MATCH_OTHER_ID ? (
                  <>
                    <p className="body">No sample student has typed something similar yet.</p>
                    <p className="small">Matching looks for a word you both used, so you could try describing it differently.</p>
                  </>
                ) : (
                  <>
                    <p className="body">No sample students fit this yet.</p>
                    <p className="small">Choosing &quot;Either is fine&quot; for on campus or online shows more people.</p>
                  </>
                )}
                <button className="btn-link" onClick={onChange}>Change what I&apos;m looking for</button>
              </div>
            )}
          </section>
        );
      })}

      <p className="small full">
        Suggestions only use the activities and answers you both chose, never looks or popularity. Every suggested
        student here is a sample profile.
      </p>
      <button className="btn-link" onClick={onTurnOff}>Turn off tether Match</button>
    </>
  );
}

function SuggestionCard({ s, reply, onReply }: { s: Suggestion; reply?: MatchReply; onReply: (v: MatchReply | null) => void }) {
  const titleId = useId();
  const n = s.student.nickname;
  // Activity first: for "Something else", the other student's own words; otherwise the activity name.
  const title =
    s.activityId === MATCH_OTHER_ID && s.student.other
      ? s.student.other.charAt(0).toUpperCase() + s.student.other.slice(1)
      : activityTitle(s.activityId, "");

  return (
    <article className="card match-card" aria-labelledby={titleId}>
      <div className="card-top">
        <strong id={titleId} className="h3">{title}</strong>
        <span className="badge-planned">Sample</span>
      </div>
      {s.plan.length > 0 && <p className="meta">{s.plan.join(" · ")}</p>}
      <div className="match-who">
        <span className="avatar sm" aria-hidden>{n[0]}</span>
        <span className="small">with {n} · {s.student.year}</span>
      </div>
      <div className="stack">
        <span className="label">Why this fits</span>
        <ul className="bullets small">
          {s.reasons.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </div>

      <div className="match-reply" aria-live="polite">
        {!reply && (
          <div className="match-actions">
            <button className="btn-primary" onClick={() => onReply("requested")}>I&apos;d like to join</button>
            <button className="btn-secondary" onClick={() => onReply("passed")}>Not this one</button>
          </div>
        )}
        {reply === "requested" && (
          <div className="stack">
            <p className="small">You said yes. Waiting for {n} to say yes too. Nothing is shared until you both agree.</p>
            <button className="btn-secondary" onClick={() => onReply("mutual")}>Demo: {n} says yes</button>
            <button className="btn-link" onClick={() => onReply(null)}>Take back my yes</button>
          </div>
        )}
        {reply === "mutual" && (
          <div className="callout">
            <strong>You both said yes.</strong>
            <p className="small">A simple way to plan your first meetup would open here. It isn&apos;t part of this prototype.</p>
          </div>
        )}
        {reply === "passed" && (
          <div className="stack">
            <p className="small">Okay. {n} isn&apos;t told.</p>
            <button className="btn-link" onClick={() => onReply(null)}>Undo</button>
          </div>
        )}
      </div>
    </article>
  );
}
