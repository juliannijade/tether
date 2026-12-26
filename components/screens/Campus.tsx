"use client";

import { useState } from "react";
import { campusTypes } from "@/lib/data";

// Feature 6: TETHER Campus. No real events, hosts or venues are shown.
export default function Campus() {
  const [type, setType] = useState<string>("All");
  const shown = type === "All" ? campusTypes : campusTypes.filter((t) => t === type);

  return (
    <div className="page">
      <p className="eyebrow">FEATURE 6</p>
      <h1 className="title">TETHER Campus</h1>
      <p className="body">
        A campus-specific activity discovery platform. Find organization events, wellness activities, study
        sessions, volunteer opportunities and TETHER-hosted experiences.
      </p>

      <div className="chips" role="group" aria-label="Activity type">
        {["All", ...campusTypes].map((t) => (
          <button key={t} className={`chip${type === t ? " is-on" : ""}`} aria-pressed={type === t} onClick={() => setType(t)}>
            {t}
          </button>
        ))}
      </div>

      <ul className="grid full">
        {shown.map((t) => (
          <li key={t} className="card">
            <div className="card-top"><span className="tag">{t}</span></div>
            <strong className="h3">Sample activity</strong>
            <p className="small">Name, host, date and place <span className="pending">[to be confirmed]</span></p>
          </li>
        ))}
        {/* Fills the last grid slot so the row doesn't end with a gap. */}
        <li className="card card-soft">
          <div className="card-top"><span className="badge-planned">Planned</span></div>
          <strong className="h3">Host your own activity</strong>
          <p className="small">
            Later, students and accredited organizations could host activities, subject to moderation and safety requirements.
          </p>
        </li>
      </ul>
    </div>
  );
}
