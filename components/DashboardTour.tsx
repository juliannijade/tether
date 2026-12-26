"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import TetherlingMascot, { type TetherlingExpression } from "./TetherlingMascot";
import styles from "./DashboardTour.module.css";

// Spotlight tour of the dashboard, led by Tetherling. The screen is dimmed except for the element
// being explained, and a speech popover sits next to it. It starts by itself on the first visit
// to the dashboard (/today), never on the public landing page. "Take the tour" replays it from
// anywhere in the app by firing REPLAY_TOUR_EVENT.
export const TOUR_STORAGE_KEY = "tether_dashboard_tour_completed";
export const REPLAY_TOUR_EVENT = "tether:replay-dashboard-tour";
// Set when someone finishes creating their profile, so the tour starts the moment the profile appears.
const PENDING_KEY = "tether_dashboard_tour_pending";
const DASHBOARD_PATH = "/today";

/** Call when a new profile is created. The tour then starts right away on the next app screen,
 *  even if this browser already finished it for an earlier profile. */
export function queueDashboardTour() {
  try {
    window.localStorage.setItem(PENDING_KEY, "1");
  } catch {
    // Storage blocked: the first-visit rule on /today still applies.
  }
}

type Side = "top" | "bottom" | "left" | "right";

type Step = {
  key: string;
  /** Elements to spotlight. Each entry lists alternatives, tried in order, so the same step works on
   *  the dashboard (/today) and on the new profile (/you). The popover points at all of them together. */
  targets: string[][];
  /** Preferred sides for the popover, in order. */
  sides: Side[];
  expression: TetherlingExpression;
  title: string;
  body: string;
};

const PAGE_SIDES: Side[] = ["bottom", "top", "right", "left"];
const NAV_SIDES: Side[] = ["right", "top", "bottom", "left"];

const STEPS: Step[] = [
  {
    key: "welcome",
    targets: [[".page > .greeting"]],
    sides: PAGE_SIDES,
    expression: "happy",
    title: "Hi, I'm Tetherling!",
    body: "I'm your companion for taking small, low-pressure steps toward the people around you. Let me show you around.",
  },
  {
    key: "score",
    // Dashboard score card, or the score panel at the top of the profile.
    targets: [[".page > .hcs-mini", ".page > section.panel"]],
    sides: PAGE_SIDES,
    expression: "curious",
    title: "Your Human Connection Score",
    body: "A private score from 0 to 100. It's an untested self-reflection, not a diagnosis, and you can check in on your social wellness anytime.",
  },
  {
    key: "challenges",
    // Dashboard "Suggested for you" card, or the first suggested activity on the profile.
    targets: [[".page > .challenge-card", ".page > .grid.full > li:first-child > .card"]],
    sides: ["top", "bottom", "right", "left"],
    expression: "excited",
    title: "Reconnection Challenges",
    body: "Quick, low-effort prompts like \"The Overdue Hello\", which takes about 5 minutes. They're matched to your goals and interests by simple rules, not AI.",
  },
  {
    key: "connect",
    targets: [['.nav a[href="/connect"]']],
    sides: NAV_SIDES,
    expression: "wink",
    title: "Connect and Tether Circles",
    body: "Connect is where you'll find Tether Circles and peer matching: small, welcoming spaces for real-world conversations and shared activities.",
  },
  {
    key: "more",
    targets: [['.nav a[href="/explore"]'], ['.nav a[href="/support"]']],
    sides: NAV_SIDES,
    expression: "happy",
    title: "Explore, Support and You",
    body: "Browse campus events in Explore, reach peer or professional resources in Support, and view your reflection history in You. You're all set!",
  },
];

// Layout constants (px)
const PAD = 6; // space between an element and its spotlight ring
const GAP = 16; // space between the spotlight and the popover (room for the arrow)
const EDGE = 12; // minimum distance from the viewport edge
const PERCH = 46; // how far Tetherling pokes out above the popover
const MAX_W = 340;
const MASCOT_ZONE = 116; // keep the arrow clear of Tetherling on the popover's top edge

type Rect = { top: number; left: number; width: number; height: number; radius: number };
type Layout = {
  holes: Rect[];
  top: number;
  left: number;
  width: number;
  side: Side | null; // null: no target on screen, popover is centred
  arrow: number; // arrow offset along the popover edge
};

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), Math.max(min, max));

// The part of an element you can actually see. Sidebar links hold labels that are hidden
// (collapsed desktop rail) or not shown (phone bar), which would otherwise make the spotlight
// a tall empty box. For those, only the visible children count.
function visibleBox(el: HTMLElement): DOMRect | null {
  if (!el.closest(".nav")) return el.getBoundingClientRect();
  let box: { l: number; t: number; r: number; b: number } | null = null;
  for (const child of Array.from(el.children)) {
    const cs = getComputedStyle(child);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) continue;
    const r = child.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    box = box
      ? { l: Math.min(box.l, r.left), t: Math.min(box.t, r.top), r: Math.max(box.r, r.right), b: Math.max(box.b, r.bottom) }
      : { l: r.left, t: r.top, r: r.right, b: r.bottom };
  }
  return box ? new DOMRect(box.l, box.t, box.r - box.l, box.b - box.t) : el.getBoundingClientRect();
}

// First element on the page matching one of the alternatives.
function resolve(alternatives: string[]): HTMLElement | null {
  for (const sel of alternatives) {
    const el = document.querySelector<HTMLElement>(sel);
    if (el) return el;
  }
  return null;
}

// True when every step can find its elements on the current screen.
function screenHasTargets(): boolean {
  return STEPS.every((s) => s.targets.every((alts) => resolve(alts)));
}

function measureHoles(step: Step): Rect[] {
  const rects: Rect[] = [];
  for (const alts of step.targets) {
    const el = resolve(alts);
    if (!el) continue;
    const r = visibleBox(el);
    if (!r || (r.width === 0 && r.height === 0)) continue;
    const nav = !!el.closest(".nav");
    const pad = nav ? 10 : PAD;
    const width = r.width + pad * 2;
    const height = r.height + pad * 2;
    // Sidebar items get a soft rounded pill; page cards follow their own corner radius.
    const radius = nav ? Math.min(width, height) / 2 : (parseFloat(getComputedStyle(el).borderTopLeftRadius) || 12) + pad;
    rects.push({ top: r.top - pad, left: r.left - pad, width, height, radius });
  }
  return rects;
}

function computeLayout(step: Step, popH: number): Layout {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = Math.min(MAX_W, vw - EDGE * 2);
  const holes = measureHoles(step);

  if (holes.length === 0) {
    return { holes, width, side: null, arrow: 0, left: (vw - width) / 2, top: Math.max(EDGE + PERCH, (vh - popH) / 2) };
  }

  // One box around every spotlighted element.
  const u = {
    top: Math.min(...holes.map((h) => h.top)),
    left: Math.min(...holes.map((h) => h.left)),
    right: Math.max(...holes.map((h) => h.left + h.width)),
    bottom: Math.max(...holes.map((h) => h.top + h.height)),
  };
  const cx = (u.left + u.right) / 2;
  const cy = (u.top + u.bottom) / 2;
  const minTop = EDGE + PERCH;
  const maxTop = vh - popH - EDGE;

  const place = (side: Side) => {
    switch (side) {
      case "right": {
        const left = u.right + GAP;
        return { fits: left + width <= vw - EDGE, left, top: clamp(cy - popH / 2, minTop, maxTop) };
      }
      case "left": {
        const left = u.left - GAP - width;
        return { fits: left >= EDGE, left, top: clamp(cy - popH / 2, minTop, maxTop) };
      }
      case "bottom": {
        const top = u.bottom + GAP;
        return { fits: top + popH <= vh - EDGE, top, left: clamp(cx - width * 0.65, EDGE, vw - width - EDGE) };
      }
      case "top": {
        const top = u.top - GAP - popH;
        return { fits: top >= minTop, top, left: clamp(cx - width * 0.65, EDGE, vw - width - EDGE) };
      }
    }
  };

  for (const side of step.sides) {
    const p = place(side);
    if (!p.fits) continue;
    const vertical = side === "left" || side === "right";
    const arrow = vertical
      ? clamp(cy - p.top, 24, popH - 24)
      : clamp(cx - p.left, MASCOT_ZONE, width - 24);
    return { holes, width, side, arrow, top: p.top, left: p.left };
  }

  // Nothing fits (for example a very tall card on a small phone): rest the popover at the bottom.
  const left = (vw - width) / 2;
  const top = Math.max(minTop, maxTop);
  return { holes, width, side: null, arrow: 0, left, top };
}

const sameLayout = (a: Layout | null, b: Layout) =>
  !!a &&
  a.side === b.side &&
  Math.abs(a.top - b.top) < 0.5 &&
  Math.abs(a.left - b.left) < 0.5 &&
  Math.abs(a.width - b.width) < 0.5 &&
  Math.abs(a.arrow - b.arrow) < 0.5 &&
  a.holes.length === b.holes.length &&
  a.holes.every((h, i) => {
    const o = b.holes[i];
    return Math.abs(h.top - o.top) < 0.5 && Math.abs(h.left - o.left) < 0.5 && Math.abs(h.width - o.width) < 0.5 && Math.abs(h.height - o.height) < 0.5;
  });

const FOCUSABLE = 'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

export default function DashboardTour() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [layout, setLayout] = useState<Layout | null>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const primaryRef = useRef<HTMLButtonElement>(null);
  const layoutRef = useRef<Layout | null>(null);
  const navigatingRef = useRef(false);
  const tourPathRef = useRef<string | null>(null); // the screen the tour is running on
  const titleId = useId();
  const bodyId = useId();

  const step = STEPS[index];
  const isLast = index === STEPS.length - 1;

  // Start on this screen if it has every element the tour points at; otherwise go to the dashboard.
  // A screen that has only just opened may still be rendering, so keep checking for up to ~1.5s.
  const waitRef = useRef(0);
  const start = useCallback((waitForScreen: boolean) => {
    cancelAnimationFrame(waitRef.current);
    const here = window.location.pathname;
    let frames = 0;
    const attempt = () => {
      if (here === DASHBOARD_PATH || screenHasTargets()) {
        navigatingRef.current = false;
        tourPathRef.current = here;
      } else if (waitForScreen && ++frames < 90) {
        waitRef.current = requestAnimationFrame(attempt);
        return;
      } else {
        navigatingRef.current = true;
        tourPathRef.current = DASHBOARD_PATH;
        router.push(DASHBOARD_PATH);
      }
      setIndex(0);
      setOpen(true);
    };
    attempt();
  }, [router]);
  useEffect(() => () => cancelAnimationFrame(waitRef.current), []);

  // Automatic start. Storage is read after mount so server and browser render the same HTML.
  //  1. Right after a new profile is created (queued by queueDashboardTour), on whatever app screen opens.
  //  2. Otherwise, on the first visit to the dashboard, unless the tour was already finished or dismissed.
  useEffect(() => {
    if (pathname === tourPathRef.current) navigatingRef.current = false;
    let pending = false;
    let done = false;
    try {
      pending = window.localStorage.getItem(PENDING_KEY) === "1";
      done = window.localStorage.getItem(TOUR_STORAGE_KEY) === "true";
      if (pending) window.localStorage.removeItem(PENDING_KEY);
    } catch {
      // Storage blocked (for example private mode): treat as a first visit.
    }
    if (pending) {
      start(true);
      return;
    }
    if (pathname === DASHBOARD_PATH && !done) {
      tourPathRef.current = DASHBOARD_PATH;
      setIndex(0);
      setOpen(true);
    }
  }, [pathname, start]);

  // If the person leaves the tour's screen mid-tour (for example with the browser's back button), stop.
  // Switching tabs on the same screen only changes the query string, so it doesn't count.
  useEffect(() => {
    if (open && tourPathRef.current && pathname !== tourPathRef.current && !navigatingRef.current) setOpen(false);
  }, [open, pathname]);

  // "Take the tour" in the header.
  useEffect(() => {
    const replay = () => start(false);
    window.addEventListener(REPLAY_TOUR_EVENT, replay);
    return () => window.removeEventListener(REPLAY_TOUR_EVENT, replay);
  }, [start]);

  // ×, End tour, Esc and Done all count as finished, so it doesn't start again on the next visit.
  const finish = useCallback(() => {
    try {
      window.localStorage.setItem(TOUR_STORAGE_KEY, "true");
    } catch {
      // Nothing to do if storage is blocked.
    }
    setOpen(false);
  }, []);

  // Scroll the step's element into a spot where both it and the popover fit on screen.
  // Sidebar items are fixed in place, so they never need scrolling.
  useEffect(() => {
    if (!open || pathname !== tourPathRef.current) return;
    const t = window.setTimeout(() => {
      const el = resolve(step.targets[0]);
      if (!el || el.closest(".nav")) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const headerBottom = document.querySelector(".app-header")?.getBoundingClientRect().bottom ?? 0;
      const visible = r.top >= headerBottom + PAD && r.bottom <= vh - EDGE;
      const popH = popRef.current?.offsetHeight ?? 240;
      if (visible && computeLayout(step, popH).side) return;

      // Tuck the element under the header so the popover has room below it, if that's enough.
      // Otherwise centre it and let the popover pick the best spot.
      const offset = headerBottom + PAD + EDGE;
      const fitsBelow = offset + r.height + PAD + GAP + popH + EDGE <= vh;
      const delta = fitsBelow ? r.top - offset : r.top + r.height / 2 - vh / 2;
      window.scrollBy({ top: delta, behavior: "smooth" });
    }, 60);
    return () => window.clearTimeout(t);
  }, [open, index, pathname, step]);

  // Follow the target every frame while open. This keeps the spotlight glued to it through
  // scrolling, resizing, smooth scroll and the page's own entrance animations.
  useLayoutEffect(() => {
    if (!open) {
      layoutRef.current = null;
      setLayout(null);
      return;
    }
    let raf = 0;
    const tick = () => {
      const popH = popRef.current?.offsetHeight ?? 220;
      const next = computeLayout(step, popH);
      if (!sameLayout(layoutRef.current, next)) {
        layoutRef.current = next;
        setLayout(next);
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [open, step]);

  // Focus the main button on every step, trap Tab inside the popover, close on Escape, restore focus after.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        finish();
        return;
      }
      if (e.key !== "Tab" || !popRef.current) return;
      const items = Array.from(popRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const inside = popRef.current.contains(active);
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
      if (previouslyFocused && document.contains(previouslyFocused)) previouslyFocused.focus();
    };
  }, [open, finish]);

  useEffect(() => {
    if (open) primaryRef.current?.focus({ preventScroll: true });
  }, [open, index]);

  if (!open) return null;

  const vw = typeof window === "undefined" ? 0 : window.innerWidth;
  const vh = typeof window === "undefined" ? 0 : window.innerHeight;
  const holes = layout?.holes ?? [];
  const maskId = `${titleId.replace(/[^a-zA-Z0-9]/g, "")}-mask`;

  return (
    <div className={styles.root}>
      {/* Dimmed backdrop with a rounded cut-out over each spotlighted element. It also blocks clicks. */}
      <svg className={styles.backdrop} width={vw} height={vh} aria-hidden>
        <defs>
          <mask id={maskId}>
            <rect width="100%" height="100%" fill="#fff" />
            {holes.map((h, i) => (
              <rect
                key={i}
                className={styles.cutout}
                style={{ x: h.left, y: h.top, width: h.width, height: h.height } as React.CSSProperties}
                rx={h.radius}
                fill="#000"
              />
            ))}
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="rgba(15, 23, 42, 0.45)" mask={`url(#${maskId})`} />
      </svg>

      {/* Soft white glow ring around each spotlighted element */}
      {holes.map((h, i) => (
        <div
          key={i}
          className={styles.ring}
          style={{ transform: `translate(${h.left}px, ${h.top}px)`, width: h.width, height: h.height, borderRadius: h.radius }}
          aria-hidden
        />
      ))}

      <div
        ref={popRef}
        className={styles.popover}
        data-side={layout?.side ?? "none"}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={bodyId}
        style={{
          width: layout?.width ?? MAX_W,
          transform: `translate(${layout?.left ?? 0}px, ${layout?.top ?? 0}px)`,
          visibility: layout ? "visible" : "hidden",
          ["--arrow" as string]: `${layout?.arrow ?? 0}px`,
        }}
      >
        {layout?.side && <span className={styles.arrow} aria-hidden />}

        <div className={styles.perch} aria-hidden>
          <TetherlingMascot expression={step.expression} className={styles.mascot} />
        </div>

        <button type="button" className={styles.close} onClick={finish} aria-label="Close tour">
          ×
        </button>

        {/* The live region stays mounted and only its contents change, so each step is announced. */}
        <div aria-live="polite">
          <div key={step.key} className={styles.copy}>
            <p className={styles.count}>Step {index + 1} of {STEPS.length}</p>
            <h2 id={titleId} className={styles.title}>{step.title}</h2>
            <p id={bodyId} className={styles.body}>{step.body}</p>
          </div>
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.end} onClick={finish}>
            End tour
          </button>
          <button
            ref={primaryRef}
            type="button"
            className={styles.primary}
            onClick={() => (isLast ? finish() : setIndex(index + 1))}
          >
            {isLast ? "Done" : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}
