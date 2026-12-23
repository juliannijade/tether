"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChatIcon, CompassIcon, HeartIcon, PlusIcon, UserIcon } from "./Icons";

const items = [
  { href: "/reflections", label: "Reflections", icon: <ChatIcon /> },
  { href: "/saved", label: "Saved", icon: <HeartIcon /> },
  { href: "/explore", label: "Explore", icon: <CompassIcon /> },
  { href: "/profile", label: "Profile", icon: <UserIcon /> },
];

/** Bottom pill on mobile, left rail on desktop. */
export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="nav" aria-label="Primary">
      <span className="nav-brand">Tether</span>
      <ul className="nav-list">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`nav-link${active ? " is-active" : ""}`}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
              >
                {item.icon}
                <span className="nav-label">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <Link
        href="/check-in"
        className={`nav-add${pathname === "/check-in" ? " is-active" : ""}`}
        aria-label="New check-in"
      >
        <PlusIcon />
        <span className="nav-label">Check in</span>
      </Link>
    </nav>
  );
}
