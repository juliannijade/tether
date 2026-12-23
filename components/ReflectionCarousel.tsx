"use client";

import { useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, HeartIcon } from "./Icons";

type Reflection = {
  name: string;
  role: string;
  question: string;
  answers: string;
  views: string;
  tags: string[];
};

const reflections: Reflection[] = [
  {
    name: "Mara",
    role: "Psychology Student",
    question: "Why do I feel exhausted even after a full night's sleep?",
    answers: "1k answers",
    views: "40k views",
    tags: ["anxiety", "energy", "sleep"],
  },
  {
    name: "Jon",
    role: "Product Designer",
    question: "How do you stop overthinking small social interactions?",
    answers: "16 answers",
    views: "400 views",
    tags: ["social", "overthinking"],
  },
  {
    name: "Ayo",
    role: "Nurse",
    question: "What helps when I want to lose it for everything at once?",
    answers: "1k answers",
    views: "55k views",
    tags: ["stress", "overwhelm"],
  },
];

export default function ReflectionCarousel() {
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const r = reflections[index];
  const last = reflections.length - 1;

  return (
    <div className="carousel">
      <button
        className="icon-btn carousel-arrow"
        onClick={() => setIndex((i) => Math.max(0, i - 1))}
        disabled={index === 0}
        aria-label="Previous reflection"
      >
        <ArrowLeftIcon />
      </button>

      <div className="stack">
        <div className="stack-layer stack-layer-2" />
        <div className="stack-layer stack-layer-1" />
        <article className="reflection-card" key={index}>
          <header className="reflection-author">
            <span className="avatar" aria-hidden>{r.name[0]}</span>
            <div>
              <strong>{r.name}</strong>
              <span>{r.role}</span>
            </div>
            <button
              className={`icon-btn small${liked[index] ? " is-on" : ""}`}
              onClick={() => setLiked((l) => ({ ...l, [index]: !l[index] }))}
              aria-pressed={!!liked[index]}
              aria-label="Save reflection"
            >
              <HeartIcon filled={!!liked[index]} />
            </button>
          </header>
          <h2 className="reflection-question">{r.question}</h2>
          <p className="meta">{r.answers} <i /> {r.views}</p>
          <ul className="tags">
            {r.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </article>
      </div>

      <button
        className="icon-btn carousel-arrow accent"
        onClick={() => setIndex((i) => Math.min(last, i + 1))}
        disabled={index === last}
        aria-label="Next reflection"
      >
        <ArrowRightIcon />
      </button>
    </div>
  );
}
