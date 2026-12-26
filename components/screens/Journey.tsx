"use client";

import Link from "next/link";
import { useAppState } from "@/components/AppState";
import SupportNudge from "@/components/SupportNudge";
import { challenges, circles, monthlyReport as r } from "@/lib/data";

// Feature 7: My Connection Journey (private)
function Chart({ values }: { values: number[] }) {
  const w = 320, h = 180, left = 32, bottom = 26, top = 10;
  const x = (i: number) => left + (i * (w - left - 16)) / (values.length - 1);
  const y = (v: number) => top + ((100 - v) / 100) * (h - top - bottom);
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="chart" role="img" aria-label="Illustrative chart rising across four weeks">
      {[0, 25, 50, 75, 100].map((v) => (
        <g key={v}>
          <line x1={left} x2={w - 8} y1={y(v)} y2={y(v)} stroke="#e4edf8" />
          <text x={left - 8} y={y(v) + 4} textAnchor="end" className="axis">{v}</text>
        </g>
      ))}
      <polyline points={points} fill="none" stroke="#2f8cf0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {values.map((v, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(v)} r="4.5" fill="#fff" stroke="#2f8cf0" strokeWidth="2.5" />
          <text x={x(i)} y={h - 6} textAnchor="middle" className="axis">Week {i + 1}</text>
        </g>
      ))}
    </svg>
  );
}

export default function Journey() {
  const { done, circles: mine } = useAppState();
  const doneList = challenges.filter((c) => done[c.id]);
  const myCircles = circles.filter((c) => mine.includes(c.id));

  return (
    <div className="page">
      <p className="eyebrow">FEATURE 7</p>
      <h1 className="title">My Connection Journey</h1>
      <p className="body">Private to you. It celebrates meaningful moments, not how many people you meet.</p>

      <section className="panel report">
        <p className="eyebrow">YOUR MONTH WITH <span className="brandword">tether.</span></p>
        <h2 className="h2">{r.headline}</h2>
        <ul className="stats">
          {r.stats.map((s) => (
            <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>
          ))}
        </ul>
        <h3 className="h3">Your connection journey</h3>
        <Chart values={r.weeks} />
        <span className="badge-planned">Illustrative monthly report</span>
        <p className="body">You made time for meaningful connections this month. Every small step matters.</p>
      </section>

      <section className="panel">
        <h2 className="h2">This visit</h2>
        {doneList.length === 0 && myCircles.length === 0 ? (
          <div className="empty-state">
            <span className="icon" aria-hidden>✦</span>
            <p className="body">Nothing yet. Try a challenge, then come back here to see your reflection.</p>
            <Link href="/explore?tab=challenges" className="btn-link">Browse challenges</Link>
          </div>
        ) : (
          <ul className="stack">
            {doneList.map((c) => (
              <li key={c.id} className="row"><span>✓ {c.title}</span><span className="small">{done[c.id]}</span></li>
            ))}
            {myCircles.map((c) => (
              <li key={c.id} className="row"><span>Interested in {c.name}</span><span className="small">Circle</span></li>
            ))}
          </ul>
        )}
        <p className="small">Kept in this browser tab only. Cleared when you close the tab.</p>
      </section>

      <SupportNudge />
    </div>
  );
}
