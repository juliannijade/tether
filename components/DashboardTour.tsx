"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import TetherlingMascot, { type TetherlingExpression } from "./TetherlingMascot";
import { TetherMark } from "./TetherLogo";
import styles from "./DashboardTour.module.css";

// Guided tour of the dashboard, led by Tetherling. It opens by itself the first time someone
// reaches the dashboard (/today), never on the public landing page, and any
// "Take the tour" button can replay it by firing REPLAY_TOUR_EVENT.
export const TOUR_STORAGE_KEY = "tether_dashboard_tour_completed";
export const REPLAY_TOUR_EVENT = "tether:replay-dashboard-tour";
const DASHBOARD_PATH = "/today";

type Step = { key: string; expression: TetherlingExpression; eyebrow: string; title: string; body: string };

const STEPS: Step[] = [
  {
    key: "welcome",
    expression: "happy",
    eyebrow: "Welcome",
    title: "Welcome to your dashboard",
    body: "I'm Tetherling, your friendly companion. I'll help you take small, low-pressure steps to stay connected with the people around you.",
  },
  {
    key: "score",
    expression: "neutral",
    eyebrow: "Human Connection Score",
    title: "A private score from 0 to 100",
    body: "It reflects your latest social wellness check-in and your reflections over time. It's a self-awareness tool to notice how connected you feel, not a public ranking or a competition.",
  },
  {
    key: "challenges",
    expression: "excited",
    eyebrow: "Reconnection Challenges",
    title: "Small prompts, big hellos",
    body: "Challenges like \"The Overdue Hello\" are bite-sized, 5 to 10 minute prompts that help you reach out to someone you haven't spoken to lately, without the awkwardness.",
  },
  {
    key: "connect",
    expression: "wink",
    eyebrow: "Connect and Tether Circles",
    title: "Find your people",
    body: "Circles are safe, small-group spaces. Campus and community events like Open Conversations or Study Buddy sessions help you meet peers, share support and build real-world bonds.",
  },
  {
    key: "sidebar",
    expression: "happy",
    eyebrow: "Around the app",
    title: "Explore, Support and You",
    body: "Use the sidebar: Explore for campus events, Support for peer and professional resources, and You to track your journey. That's it. Dive in whenever you're ready.",
  },
];

const FOCUSABLE = 'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

export default function DashboardTour() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const bodyId = useId();

  // First visit to the dashboard: open unless the tour was already finished or skipped.
  // Storage is read after mount so server and client markup match.
  useEffect(() => {
    if (pathname !== DASHBOARD_PATH) return;
    let done = false;
    try {
      done = window.localStorage.getItem(TOUR_STORAGE_KEY) === "true";
    } catch {
      // Storage blocked (for example private mode): treat as a first visit.
    }
    if (!done) {
      setIndex(0);
      setOpen(true);
    }
  }, [pathname]);

  // Replay from the "Take the tour" button.
  useEffect(() => {
    const replay = () => {
      setIndex(0);
      setOpen(true);
    };
    window.addEventListener(REPLAY_TOUR_EVENT, replay);
    return () => window.removeEventListener(REPLAY_TOUR_EVENT, replay);
  }, []);

  // Skip, Esc and the last button all count as finished.
  const close = useCallback(() => {
    try {
      window.localStorage.setItem(TOUR_STORAGE_KEY, "true");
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
      const inside = dialogRef.current.contains(active);
      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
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

  const step = STEPS[index];
  const isLast = index === STEPS.length - 1;

  return (
    <div className={styles.overlay}>
      <div
        ref={dialogRef}
        className={styles.card}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={bodyId}
      >
        <div className={styles.head}>
          <span className={styles.brand} aria-hidden>
            <TetherMark size={18} />
            <span>tether.</span>
          </span>
          <button type="button" className={styles.skip} onClick={close} aria-label="Skip tour">
            Skip
          </button>
        </div>

        <div className={styles.stage}>
          <TetherlingMascot expression={step.expression} className={styles.mascot} />
        </div>

        {/* The live region stays mounted and only its contents change, so each new step is announced. */}
        <div aria-live="polite">
          <div key={step.key} className={styles.copy}>
            <p className={styles.eyebrow}>{step.eyebrow.toUpperCase()}</p>
            <h2 id={titleId} className={styles.title}>{step.title}</h2>
            <p id={bodyId} className={styles.body}>{step.body}</p>
          </div>
        </div>

        <ol className={styles.dots} aria-label="Progress">
          {STEPS.map((s, i) => (
            <li
              key={s.key}
              className={i === index ? styles.current : i < index ? styles.done : undefined}
              aria-current={i === index ? "step" : undefined}
            >
              <span className="sr-only">Step {i + 1} of {STEPS.length}{i === index ? ", current" : ""}</span>
            </li>
          ))}
        </ol>

        <div className={styles.actions}>
          {index > 0 ? (
            <button type="button" className={styles.back} onClick={() => setIndex(index - 1)}>
              Back
            </button>
          ) : (
            <span />
          )}
          <button
            ref={nextRef}
            type="button"
            className={styles.next}
            onClick={() => (isLast ? close() : setIndex(index + 1))}
          >
            {isLast ? "Got it" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
