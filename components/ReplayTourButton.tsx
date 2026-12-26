"use client";

import { REPLAY_TOUR_EVENT } from "./DashboardTour";
import styles from "./ReplayTourButton.module.css";

// "Take the tour" in the app header: reopens the dashboard tour at any time.
export default function ReplayTourButton() {
  return (
    <button type="button" className={styles.button} onClick={() => window.dispatchEvent(new Event(REPLAY_TOUR_EVENT))}>
      Take the tour
    </button>
  );
}
