"use client";

import Link from "next/link";
import { useAppState } from "@/components/AppState";
import { useScores } from "@/components/useScores";
import ScoreRing from "@/components/ScoreRing";
import { challenges } from "@/lib/data";

const destinations = [
  { href: "/explore", title: "Explore", text: "Challenges and campus events" },
  { href: "/connect", title: "Connect", text: "Circles and Match" },
  { href: "/support", title: "Support", text: "Peer and professional support" },
  { href: "/you", title: "You", text: "Score, journey and settings" },
];

export default function Today() {
  const { nickname, done } = useAppState();
  const { total, isSample } = useScores();
  const next = challenges.find((c) => !done[c.id]) ?? challenges[0];

  return (
    <div className="page">
      <h1 className="title">Hi, {nickname.trim() || "there"}</h1>
      <p className="body">One small step toward someone today is enough.</p>

      <Link href="/score/check" className="panel hcs-mini">
        <ScoreRing value={total} size={104} />
        <div>
          <p className="eyebrow">TODAY&apos;S CHECK-IN</p>
          <p className="body">{isSample ? "Sample score. Take the 4-question check-in to see yours." : "Your latest reflection. Check in again anytime."}</p>
          <span className="btn-link">{isSample ? "Start check-in" : "Check in again"}</span>
        </div>
      </Link>

      <Link href={`/challenges/${next.id}`} className="challenge-card">
        <p className="eyebrow">SUGGESTED CHALLENGE</p>
        <h2 className="h2">{next.title}</h2>
        <p>{next.text}</p>
        <p className="meta">{next.minutes} minutes · {next.tag}</p>
      </Link>

      <h2 className="h2">Where to next?</h2>
      <ul className="grid two full">
        {destinations.map((d) => (
          <li key={d.href}>
            <Link href={d.href} className="tile">
              <strong>{d.title}</strong>
              <span className="small">{d.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
