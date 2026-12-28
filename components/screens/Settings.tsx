"use client";

import { useState } from "react";
import Link from "next/link";
import { useAppState } from "@/components/AppState";
import { useSound } from "@/components/SoundProvider";

// Settings: only things this prototype can actually do.
export default function Settings() {
  const { nickname, setNickname, match, setMatch, clearVisit } = useAppState();
  const sound = useSound();
  const [cleared, setCleared] = useState(false);
  const matchOn = match !== "off";

  return (
    <div className="page">
      <h1 className="title">Settings</h1>
      <p className="body">Your choices stay in this browser tab only and clear when you close it.</p>

      <section className="panel">
        <div className="field">
          <label htmlFor="settings-nick">Nickname</label>
          <input
            id="settings-nick"
            value={nickname}
            maxLength={20}
            autoComplete="off"
            placeholder="A nickname you like"
            onChange={(e) => setNickname(e.target.value)}
          />
          <p className="small">Please don&apos;t use your real name.</p>
        </div>
      </section>

      <section className="panel">
        <div className="setting-row">
          <div>
            <strong className="h3">tether Match</strong>
            <p className="small">Opt-in. Turn it off anytime and no suggestions are shown.</p>
          </div>
          <button
            role="switch"
            aria-checked={matchOn}
            aria-label="tether Match"
            className={`switch${matchOn ? " is-on" : ""}`}
            onClick={() => setMatch(matchOn ? "off" : "on")}
          >
            <span />
          </button>
        </div>
      </section>

      <section className="panel">
        <div className="setting-row">
          <div>
            <strong className="h3">Calm sound</strong>
            <p className="small">
              Soft, relaxing ambience made right in your browser. It is off by default, and you can turn it off anytime.
            </p>
          </div>
          {!sound.unavailable && (
            <button
              role="switch"
              aria-checked={sound.on}
              aria-label="Calm sound"
              className={`switch${sound.on ? " is-on" : ""}`}
              onClick={sound.toggle}
            >
              <span />
            </button>
          )}
        </div>
        {sound.unavailable ? (
          <p className="small">Sound isn&apos;t available in this browser.</p>
        ) : (
          <div className="volume-row">
            <label htmlFor="sound-volume" className="label">Volume</label>
            <input
              id="sound-volume"
              type="range"
              className="volume"
              min={0}
              max={100}
              step={1}
              value={Math.round(sound.volume * 100)}
              onChange={(e) => sound.setVolume(Number(e.target.value) / 100)}
              aria-valuetext={`${Math.round(sound.volume * 100)} percent`}
            />
          </div>
        )}
      </section>

      <section className="panel">
        <strong className="h3">Feature guide</strong>
        <p className="small">The three-card introduction to what tether does.</p>
        <Link href="/guide?reopen=1" className="btn-secondary">View the feature guide</Link>
      </section>

      <section className="panel">
        <strong className="h3">Clear this visit</strong>
        <p className="small">
          Removes your check-in answers, your own words about your score, challenge reflections, Circle interests and Match choices from this visit.
        </p>
        <button
          className="btn-secondary"
          onClick={() => { clearVisit(); setCleared(true); }}
        >
          {cleared ? "Cleared ✓" : "Clear this visit"}
        </button>
      </section>

      <p className="small full">
        tether is a self-reflection tool. It is not a diagnosis or a substitute for professional care.
      </p>
    </div>
  );
}
