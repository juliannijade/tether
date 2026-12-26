"use client";

import { useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useAppState } from "@/components/AppState";
import SupportNudge from "@/components/SupportNudge";
import { ChatIcon, ClockIcon, CopyIcon } from "@/components/Icons";
import ChallengeArt from "@/components/ChallengeArt";
import { challenges, feelings } from "@/lib/data";

const replies: Record<string, string> = {
  "Yes, more connected": "That's lovely. Small moments like this add up.",
  "A little": "Every little bit counts. You showed up for someone.",
  "Not really": "That's okay. Not every moment clicks, and trying still matters.",
};

export default function ChallengeDetail() {
  const { id } = useParams<{ id: string }>();
  const challenge = challenges.find((c) => c.id === id);
  const { done, markDone } = useAppState();
  const [stage, setStage] = useState<"intro" | "reflect" | "thanks">(done[id] ? "thanks" : "intro");
  const [feeling, setFeeling] = useState<string | null>(done[id] ?? null);
  const [copied, setCopied] = useState(false);

  if (!challenge) notFound();

  // Copies the suggested message. Falls back quietly if the browser blocks clipboard access.
  const copyScript = async () => {
    try {
      await navigator.clipboard.writeText(challenge.script);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="page">
      <div className="flow-top"><Link href="/explore?tab=challenges" className="back">← All challenges</Link></div>

      <div className="challenge-card">
        <ChallengeArt id={challenge.id} />
        <p className="eyebrow">RECONNECTION CHALLENGE</p>
        <h1 className="title">{challenge.title}</h1>
        <p className="lead">{challenge.text}</p>
        <ul className="challenge-meta" aria-label="Challenge details">
          <li><ClockIcon /> {challenge.minutes} minutes</li>
          <li><ChatIcon /> {challenge.mode}</li>
          <li>{challenge.tag}</li>
        </ul>
      </div>

      {stage === "intro" && (
        <div className="panel guide-panel">
          <section>
            <h2 className="h3">Why try this?</h2>
            <p className="body">{challenge.why}</p>
          </section>

          <section>
            <h2 className="h3">Your little steps</h2>
            <ol className="steps">
              {challenge.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </section>

          <section className="script-box" aria-labelledby="script-label">
            <p id="script-label" className="eyebrow">DON&apos;T KNOW WHAT TO SAY?</p>
            <p className="lead">{challenge.script}</p>
            <button className="btn-secondary" onClick={copyScript} aria-live="polite">
              <CopyIcon /> {copied ? "Copied" : "Copy message"}
            </button>
            <p className="small">Change the words so they sound like you.</p>
          </section>

          <p className="small">Go at your own pace. No photos, proof or public posting needed.</p>
          <button className="btn-primary" onClick={() => setStage("reflect")}>I&apos;ve done it</button>
        </div>
      )}

      {stage === "reflect" && (
        <div className="panel">
          <h2 className="h2">Did it make you feel more connected?</h2>
          <div className="stack" role="radiogroup" aria-label="How did it feel">
            {feelings.map((f) => (
              <button key={f} role="radio" aria-checked={feeling === f} className="option" onClick={() => setFeeling(f)}>
                {f}
              </button>
            ))}
          </div>
          <div className="field">
            <label htmlFor="note">One thing you noticed (optional)</label>
            <textarea id="note" />
            <p className="small">This stays on this screen and is not saved.</p>
          </div>
          <button
            className="btn-primary"
            disabled={!feeling}
            onClick={() => { if (feeling) { markDone(challenge.id, feeling); setStage("thanks"); } }}
          >
            Save reflection
          </button>
        </div>
      )}

      {stage === "thanks" && feeling && (
        <div className="stack">
          <div className="callout warm">
            <strong>Thanks for reflecting.</strong>
            <p>{replies[feeling]}</p>
          </div>
          <SupportNudge />
          <Link href="/you?tab=journey" className="btn-primary">See my journey</Link>
          <Link href="/explore?tab=challenges" className="btn-secondary">Try another challenge</Link>
        </div>
      )}
    </div>
  );
}
