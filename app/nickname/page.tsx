"use client";

import Link from "next/link";
import { useAppState } from "@/components/AppState";
import HelpLink from "@/components/HelpLink";

export default function Nickname() {
  const { nickname, setNickname } = useAppState();
  const ready = nickname.trim().length > 0;
  return (
    <main className="flow">
      <div className="flow-top">
        <Link href="/consent" className="back">← Back</Link>
        <HelpLink />
      </div>
      <p className="step">Step 2 of 2</p>
      <h1 className="title">What should we call you?</h1>
      <div className="panel">
        <div className="field">
          <label htmlFor="nick">Nickname</label>
          <input
            id="nick"
            value={nickname}
            maxLength={20}
            autoComplete="off"
            placeholder="A nickname you like"
            onChange={(e) => setNickname(e.target.value)}
          />
          <p className="small">Please don&apos;t use your real name.</p>
        </div>
      </div>
      <div className="actions">
        <Link href="/today" className="btn-primary" aria-disabled={!ready} tabIndex={ready ? 0 : -1}>
          Continue
        </Link>
      </div>
    </main>
  );
}
