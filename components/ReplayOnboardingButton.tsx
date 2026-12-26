"use client";

import { REPLAY_ONBOARDING_EVENT } from "./OnboardingWalkthrough";

// Reopens the walkthrough. Handy for testing and for anyone who wants another look.
export default function ReplayOnboardingButton({ className = "replay-tour" }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(REPLAY_ONBOARDING_EVENT))}
    >
      Take the tour
    </button>
  );
}
