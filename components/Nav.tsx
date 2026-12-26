"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CirclesIcon, CompassIcon, HeartHandIcon, HomeIcon, UserIcon } from "./Icons";
import { TetherMark } from "./TetherLogo";

// Five primary destinations. Each one groups related features as tabs on its own page.
// `also` lists other routes that belong to the destination, so it stays highlighted there.
const items = [
  { href: "/today", label: "Today", desc: "Check-in and recommendations", icon: <HomeIcon />, also: [] as string[] },
  { href: "/explore", label: "Explore", desc: "Challenges and campus events", icon: <CompassIcon />, also: ["/challenges"] },
  { href: "/connect", label: "Connect", desc: "Circles and Match", icon: <CirclesIcon />, also: [] },
  { href: "/support", label: "Support", desc: "Peer and professional support", icon: <HeartHandIcon />, also: [] },
  { href: "/you", label: "You", desc: "Score, journey and settings", icon: <UserIcon />, also: ["/score", "/how-it-works"] },
];

export default function Nav() {
  const path = usePathname();
  const isActive = (it: (typeof items)[number]) =>
    [it.href, ...it.also].some((h) => path === h || path.startsWith(h + "/"));

  return (
    <nav className="nav" aria-label="Main">
      <Link href="/today" className="nav-brand" aria-label="tether. home">
        <TetherMark size={26} />
        <span>tether.</span>
      </Link>
      <ul className="nav-list">
        {items.map((it) => {
          const active = isActive(it);
          return (
            <li key={it.href}>
              <Link
                href={it.href}
                className={`nav-link${active ? " is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {it.icon}
                <span className="nav-label-short">{it.label}</span>
                <span className="nav-text">
                  <span className="nav-label">{it.label}</span>
                  <span className="nav-desc">{it.desc}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
