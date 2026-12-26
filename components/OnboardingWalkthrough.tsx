"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import TetherlingMascot, { type TetherlingExpression } from "./TetherlingMascot";
import { TetherMark } from "./TetherLogo";

// First-time walkthrough. Shows once per browser (until finished or skipped) and can be replayed
// from any "Take the tour" button, which fires REPLAY_ONBOARDING_EVENT.
export const ONBOARDING_STORAGE_KEY = "tether_onboarding_completed";
export const REPLAY_ONBOARDING_EVENT = "tether:replay-onboarding";

type Slide = { key: string; expression: TetherlingExpression; eyebrow: string; title: string; body: string };

const SLIDES: Slide[] = [
  {
    key: "welcome",
    expression: "happy",
    eyebrow: "Welcome",
    title: "Hi, I'm Tetherling",
    body: "tether. is a low-pressure space to reconnect with the people who matter to you. No feeds, no followers, and nothing to prove.",
  },
  {
    key: "connect",
    expression: "excited",
    eyebrow: "Connect",
    title: "Close the distance",
    body: "Send a warm check-in to someone you've lost touch with and stay in contact, without the noise of social media.",
  },
  {
    key: "support",
    expression: "wink",
    eyebrow: "Support",
    title: "Support that goes both ways",
    body: "Gentle reminders nudge you when someone comes to mind, and easy conversation starters take the worry out of the first message.",
  },
  {
    key: "scores",
    expression: "thinking",
    eyebrow: "Your score",
    title: "What your score means",
    body: "Your connection score and streaks reflect consistency and meaningful check-ins. They are private to you: no vanity metrics and no public comparison.",
  },
];

const FOCUSABLE = 'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

export default function OnboardingWalkthrough() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const bodyId = useId();

  // First visit: open unless it was already completed. Reading storage after mount keeps server and client markup identical.
  useEffect(() => {
    let done = false;
    try {
      done = window.localStorage.getItem(ONBOARDING_STORAGE_KEY) === "true";
    } catch {
      // Storage blocked (for example private mode): treat as first visit.
    }
    if (!done) setOpen(true);
  }, []);

  // Replay from the "Take the tour" button.
  useEffect(() => {
    const replay = () => {
      setIndex(0);
      setOpen(true);
    };
    window.addEventListener(REPLAY_ONBOARDING_EVENT, replay);
    return () => window.removeEventListener(REPLAY_ONBOARDING_EVENT, replay);
  }, []);

  // Skip and Get started both count as completed.
  const close = useCallback(() => {
    try {
      window.localStorage.setItem(ONBOARDING_STORAGE_KEY, "true");
    } catch {
      // Nothing to do if storage is blocked.
    }
    setOpen(false);
  }, []);

  // While open: lock page scroll, move focus into the dialog, trap Tab, close on Escape, then restore focus.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    nextRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !dialogRef.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !dialogRef.current.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && document.contains(previouslyFocused)) previouslyFocused.focus();
    };
  }, [open, close]);

  if (!open) return null;

  const slide = SLIDES[index];
  const isLast = index === SLIDES.length - 1;

  return (
    <div className="ob-overlay">
      <div
        ref={dialogRef}
        className="ob-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={bodyId}
      >
        <div className="ob-head">
          <span className="ob-brand" aria-hidden>
            <TetherMark size={18} />
            <span>tether.</span>
          </span>
          <button type="button" className="ob-skip" onClick={close} aria-label="Skip walkthrough">
            Skip
          </button>
        </div>

        <div className="ob-stage">
          <TetherlingMascot expression={slide.expression} className="ob-mascot" />
        </div>

        {/* The live region stays mounted; only its contents are swapped, so each new slide is announced. */}
        <div aria-live="polite">
          <div key={slide.key} className="ob-copy">
            <p className="eyebrow">{slide.eyebrow.toUpperCase()}</p>
            <h2 id={titleId} className="ob-title">{slide.title}</h2>
            <p id={bodyId} className="ob-body">{slide.body}</p>
          </div>
        </div>

        <ol className="ob-dots" aria-label="Progress">
          {SLIDES.map((s, i) => (
            <li key={s.key} className={i === index ? "is-current" : i < index ? "is-done" : undefined} aria-current={i === index ? "step" : undefined}>
              <span className="sr-only">Step {i + 1} of {SLIDES.length}{i === index ? ", current" : ""}</span>
            </li>
          ))}
        </ol>

        <div className="ob-actions">
          {index > 0 ? (
            <button type="button" className="ob-back" onClick={() => setIndex(index - 1)}>
              Back
            </button>
          ) : (
            <span />
          )}
          <button
            ref={nextRef}
            type="button"
            className="ob-next"
            onClick={() => (isLast ? close() : setIndex(index + 1))}
          >
            {isLast ? "Get started" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
