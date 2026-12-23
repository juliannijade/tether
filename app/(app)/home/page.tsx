"use client";

import Link from "next/link";
import { useAppState } from "@/components/AppState";
import { useScores } from "@/components/useScores";
import ScoreRing from "@/components/ScoreRing";
import { challenges } from "@/lib/data";

const features = [
  { href: "/challenges", title: "Reconnection Challenges", text: "Small offline actions, 5 to 45 minutes." },
  { href: "/circles", title: "TETHER Circles", text: "Small groups of 4–8 with a shared purpose." },
  { href: "/match", title: "TETHER Match", text: "Opt-in. Connect through shared intentions.", tag: "Opt-in" },
  { href: "/campus", title: "TETHER Campus", text: "Find activities and events on campus." },
  { href: "/peer-support", title: "Peer Support", text: "Trained, supervised peer listeners.", tag: "Planned" },
  { href: "/journey", title: "My Connection Journey", text: "Your private progress and reflections." },
];

export default function Home() {
  const { nickname, done } = useAppState();
  const { total, isSample } = useScores();
  const next = challenges.find((c) => !done[c.id]) ?? challenges[0];

  return (
    <div className="page">
      <h1 className="title">Hi, {nickname.trim() || "there"}</h1>
      <p className="body">One small step toward someone today is enough.</p>

      <Link href="/score" className="panel hcs-mini">
        <ScoreRing value={total} size={104} />
        <div>
          <p className="eyebrow">HUMAN CONNECTION SCORE</p>
          <p className="body">{isSample ? "Sample score. Take the 4-question check-in to see yours." : "Your latest reflection. Tap to see the details."}</p>
          <span className="btn-link">{isSample ? "Start check-in" : "View details"}</span>
        </div>
      </Link>

      <Link href={`/challenges/${next.id}`} className="challenge-card">
        <p className="eyebrow">SUGGESTED CHALLENGE</p>
        <h2 className="h2">{next.title}</h2>
        <p>{next.text}</p>
        <p className="meta">{next.minutes} minutes · {next.tag}</p>
      </Link>

      <h2 className="h2">Explore TETHER</h2>
      <ul className="grid full">
        {features.map((f) => (
          <li key={f.href}>
            <Link href={f.href} className="tile">
              <strong>{f.title}</strong>
              <span className="small">{f.text}</span>
              {f.tag && <span className="badge-planned">{f.tag}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
