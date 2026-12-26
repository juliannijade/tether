"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAppState } from "@/components/AppState";
import { useScores } from "@/components/useScores";
import ScoreRing from "@/components/ScoreRing";
import UpcomingActivities from "@/components/UpcomingActivities";
import ChallengeArt from "@/components/ChallengeArt";
import { challenges } from "@/lib/data";

const destinations = [
  { href: "/explore", title: "Explore", text: "Challenges and campus events" },
  { href: "/connect", title: "Connect", text: "Circles and Match" },
  { href: "/support", title: "Support", text: "Peer and professional support" },
  { href: "/you", title: "You", text: "Score, journey and settings" },
];

export default function Today() {
  const { nickname, done } = useAppState();
  const { answered, total } = useScores();
  const next = challenges.find((c) => !done[c.id]) ?? challenges[0];
  const name = nickname.trim() || "there";

  // Set after the page loads, so the server and browser render the same HTML.
  const [greeting, setGreeting] = useState("Hello!");
  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(h < 12 ? "Good morning!" : h < 18 ? "Good afternoon!" : "Good evening!");
  }, []);

  return (
    <div className="page">
      <div className="greeting">
        <span className="avatar" aria-hidden>{name[0].toUpperCase()}</span>
        <div className="greeting-text">
          <small>Hello, {name}</small>
          <strong>{greeting}</strong>
        </div>
      </div>
      <p className="body">One small step toward someone today is enough.</p>

      <UpcomingActivities />

      <Link href="/belonging?retake=1" className="panel hcs-mini">
        {answered && total !== null && <ScoreRing value={total} size={104} />}
        <div>
          <p className="eyebrow">HUMAN CONNECTION SCORE</p>
          <p className="body">
            {answered ? "Your latest reflection. Check in again anytime." : "4 short questions about how connected you feel."}
          </p>
          <span className="btn-link">{answered ? "Check in again" : "Start the check"}</span>
        </div>
      </Link>

      <div className="section-head">
        <h2 className="h2">Suggested for you</h2>
        <Link href="/explore?tab=challenges">See more</Link>
      </div>

      <Link href={`/challenges/${next.id}`} className="challenge-card">
        <ChallengeArt id={next.id} />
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
