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
      <p className="body">Discover things to do on your campus and meet people along the way.</p>

      <div className="chips" role="group" aria-label="Activity type">
        {["All", ...campusTypes].map((t) => (
          <button key={t} className={`chip${type === t ? " is-on" : ""}`} aria-pressed={type === t} onClick={() => setType(t)}>
            {t}
          </button>
        ))}
      </div>

      <ul className="stack">
        {shown.map((t) => (
          <li key={t} className="card-link">
            <div>
              <span className="meta">{t}</span>
              <strong className="h3">Sample activity</strong>
              <p className="small">Name, host, date and place <span className="pending">[to be confirmed]</span></p>
            </div>
          </li>
        ))}
      </ul>

      <div className="callout">
        <strong>Hosting your own activity</strong>
        <span className="badge-planned">Planned</span>
        <p className="small">
          Later, students and accredited organizations could host activities, subject to moderation and safety requirements.
        </p>
      </div>
    </div>
  );
}
