"use client";

import { useAppState } from "@/components/AppState";
import { circles } from "@/lib/data";

// Feature 3: tether Circles
export default function Circles() {
  const { circles: mine, toggleCircle } = useAppState();

  return (
    <div className="page">
      <p className="eyebrow">FEATURE 3</p>
      <h1 className="title">tether Circles</h1>
      <p className="body">
        Small, purpose-driven communities instead of traditional social media groups. Facilitated circles start
        with about 4–8 participants per session, so everyone has more chances to take part.
      </p>

      {/* Draft house rules, so every circle feels welcoming. These are guidelines, not a moderation system. */}
      <section className="callout full">
        <strong>Our circle promise <span className="badge-planned">Draft</span></strong>
        <ul className="bullets">
          <li>Everyone belongs here, whatever your course, year, background or confidence.</li>
          <li>Listen kindly. There is no judging, and no wrong way to take part.</li>
          <li>Nobody has to share. Passing is always okay.</li>
        </ul>
      </section>

      <ul className="grid four full">
        {circles.map((c) => {
          const on = mine.includes(c.id);
          return (
            <li key={c.id} className="tile">
              <strong>{c.name}</strong>
              <span className="small">{c.purpose}</span>
              <span className="meta">Small group · 4–8 people</span>
              <span className="meta">Session times [to be confirmed]</span>
              <button className={`chip${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => toggleCircle(c.id)}>
                {on ? "✓ Interested" : "I'm interested"}
              </button>
            </li>
          );
        })}
      </ul>

      <p className="small">
        Marking interest is a demo only. No one is notified, and there are no member lists or group chats in this prototype.
      </p>
    </div>
  );
}
