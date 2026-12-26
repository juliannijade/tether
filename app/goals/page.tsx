"use client";

import Link from "next/link";
import { useAppState } from "@/components/AppState";
import FlowTop from "@/components/FlowTop";
import { queueDashboardTour } from "@/components/DashboardTour";
import { goalOptions } from "@/lib/data";

// Step 7: My goals. Choose 1 or 2.
export default function Goals() {
  const { goals, toggleGoal } = useAppState();
  const full = goals.length >= 2;
  const ready = goals.length >= 1;

  return (
    <main className="flow">
      <FlowTop back="/my-challenges" step="Step 7 of 8" />
      <h1 className="title">What would you like to do?</h1>
      <p className="body">Choose 1 or 2 goals.</p>

      <div className="stack" role="group" aria-label="My goals">
        {goalOptions.map((o) => {
          const on = goals.includes(o.id);
          const locked = full && !on;
          return (
            <button
              key={o.id}
              role="checkbox"
              aria-checked={on}
              aria-disabled={locked}
              className={`option${locked ? " is-locked" : ""}`}
              onClick={() => toggleGoal(o.id)}
            >
              <span className="num" aria-hidden>{on ? "✓" : ""}</span>
              {o.label}
            </button>
          );
        })}
      </div>
      <p className="small">{goals.length} of 2 chosen{full ? ". Unselect one to change it." : "."}</p>

      <div className="actions">
        {/* Creating the profile starts the dashboard tour as soon as the profile opens. */}
        <Link href="/you?tab=profile" className="btn-primary" aria-disabled={!ready} tabIndex={ready ? 0 : -1} onClick={queueDashboardTour}>
          See my profile
        </Link>
      </div>
    </main>
  );
}
