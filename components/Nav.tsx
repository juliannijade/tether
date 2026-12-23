"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CampusIcon, ChallengeIcon, CirclesIcon, HomeIcon, JourneyIcon,
  LifebuoyIcon, MatchIcon, PeerIcon, ScoreIcon,
} from "./Icons";
import { TetherMark } from "./TetherLogo";

// `mobile: true` items appear in the bottom bar on phones.
// Everything appears in the left sidebar on desktop. The rest are reachable from Home on phones.
const items = [
  { href: "/home", label: "Home", icon: <HomeIcon />, mobile: true },
  { href: "/score", label: "Connection Score", short: "Score", icon: <ScoreIcon />, mobile: true },
  { href: "/challenges", label: "Challenges", icon: <ChallengeIcon />, mobile: true },
  { href: "/circles", label: "Circles", icon: <CirclesIcon />, mobile: true },
  { href: "/journey", label: "My Journey", short: "Journey", icon: <JourneyIcon />, mobile: true },
  { href: "/match", label: "TETHER Match", icon: <MatchIcon />, mobile: false },
  { href: "/campus", label: "TETHER Campus", icon: <CampusIcon />, mobile: false },
  { href: "/peer-support", label: "Peer Support", icon: <PeerIcon />, mobile: false },
];

export default function Nav() {
  const path = usePathname();
  const isActive = (href: string) => path === href || path.startsWith(href + "/");

  return (
    <nav className="nav" aria-label="Main">
      <Link href="/home" className="nav-brand" aria-label="TETHER home">
        <TetherMark size={26} />
        <span>TETHER</span>
      </Link>
      <ul className="nav-list">
        {items.map((it) => (
          <li key={it.href} className={it.mobile ? "" : "desktop-only"}>
            <Link
              href={it.href}
              className={`nav-link${isActive(it.href) ? " is-active" : ""}`}
              aria-current={isActive(it.href) ? "page" : undefined}
            >
              {it.icon}
              <span className="nav-label-short">{it.short ?? it.label}</span>
              <span className="nav-label">{it.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/support" className="nav-help desktop-only">
        <LifebuoyIcon />
        <span>Support contacts</span>
      </Link>
    </nav>
  );
}
