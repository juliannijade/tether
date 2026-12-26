"use client";

import Link from "next/link";
import { useAppState } from "@/components/AppState";
import ScoreRing from "@/components/ScoreRing";
import SupportNudge from "@/components/SupportNudge";
import { useScores } from "@/components/useScores";
import { SCORE_DISCLAIMER, goalOptions, interestOptions, labelOf, struggleOptions } from "@/lib/data";
import { suggest } from "@/lib/suggest";

// Step 8: My profile. Nickname, score, goals and 3 suggested activities.
export default function Profile() {
  const { nickname, yearLevel, goals, struggles, interests } = useAppState();
  const { answered, total } = useScores();
  const name = nickname.trim() || "there";
  const picks = suggest({ goals, struggles, interests, yearLevel });

  return (
    <div className="page">
      <div className="greeting full">
        <span className="avatar" aria-hidden>{name[0].toUpperCase()}</span>
        <div className="greeting-text">
          <h1 className="title">{name}</h1>
          {yearLevel && <small>{yearLevel}</small>}
        </div>
      </div>

      <section className="panel">
        <p className="eyebrow">CONNECTION CHECK</p>
        {answered && total !== null ? (
          <div className="hcs-head">
            <ScoreRing value={total} />
            <div className="stack">
              <p className="small">{SCORE_DISCLAIMER}</p>
              <Link href="/how-it-works" className="btn-link">How is this calculated?</Link>
              <Link href="/belonging?retake=1" className="btn-link">Retake the check</Link>
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <p className="body">You haven&apos;t done the connection check yet. It takes 4 short questions.</p>
            <Link href="/belonging?retake=1" className="btn-link">Start the check</Link>
          </div>
        )}
      </section>

      <section className="panel">
        <div className="profile-group">
          <strong className="h3">My goals</strong>
          {goals.length ? (
            <ul className="chips">{goals.map((g) => <li key={g} className="chip is-on">{labelOf(goalOptions, g)}</li>)}</ul>
          ) : (
            <p className="small">None chosen yet. <Link href="/goals" className="btn-link">Choose goals</Link></p>
          )}
        </div>
        <div className="profile-group">
          <strong className="h3">What makes connecting hard</strong>
          {struggles.length ? (
            <ul className="chips">{struggles.map((s) => <li key={s} className="chip">{labelOf(struggleOptions, s)}</li>)}</ul>
          ) : (
            <p className="small">Skipped.</p>
          )}
        </div>
        <div className="profile-group">
          <strong className="h3">Interests</strong>
          {interests.length ? (
            <ul className="chips">{interests.map((i) => <li key={i} className="chip">{labelOf(interestOptions, i)}</li>)}</ul>
          ) : (
            <p className="small">None chosen.</p>
          )}
        </div>
        <Link href="/about" className="btn-link">Edit my profile</Link>
      </section>

      <h2 className="h2">Suggested activities</h2>
      <p className="small">
        These are sample activities. They are picked by simple rules that match your goals, challenges and interests. No AI is used.
      </p>
      <ul className="grid full">
        {picks.map(({ activity, reasons }) => (
          <li key={activity.id}>
            <Link href={activity.href} className="card">
              <div className="card-top">
                <span className="tag">{activity.kind}</span>
                <span className="badge-planned">Sample</span>
              </div>
              <strong className="h3">{activity.title}</strong>
              <p className="small">{activity.text}</p>
              <p className="small">
                {reasons.length ? `Why: ${reasons.join(", ")}.` : "A good place to start."}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <SupportNudge />
    </div>
  );
}
