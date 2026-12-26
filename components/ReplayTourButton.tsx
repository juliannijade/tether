"use client";

import { REPLAY_TOUR_EVENT } from "./DashboardTour";
import styles from "./ReplayTourButton.module.css";

// "Take the tour" in the app header: replays the dashboard tour at any time.
// On narrow phones the label shortens to "Tour", so the header buttons don't wrap.
export default function ReplayTourButton() {
  return (
    <button
      type="button"
      className={styles.button}
      aria-label="Take the tour"
      onClick={() => window.dispatchEvent(new Event(REPLAY_TOUR_EVENT))}
    >
      <span className={styles.long}>Take the tour</span>
      <span className={styles.short} aria-hidden>Tour</span>
    </button>
  );
}
