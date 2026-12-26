"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export type TabItem = { id: string; label: string; content: React.ReactNode };

// Segmented tabs. The active tab lives in the URL (?tab=...), so links from other screens can open a
// specific tab. Pages that use this must wrap it in <Suspense>.
export default function Tabs({ tabs, label }: { tabs: TabItem[]; label: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const requested = params.get("tab");
  const active = tabs.find((t) => t.id === requested) ?? tabs[0];

  return (
    <>
      <div className="tabs" role="tablist" aria-label={label}>
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={t.id === active.id}
            aria-controls={`panel-${t.id}`}
            className={`tab${t.id === active.id ? " is-on" : ""}`}
            onClick={() => router.replace(`${pathname}?tab=${t.id}`, { scroll: false })}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div key={active.id} role="tabpanel" id={`panel-${active.id}`} aria-labelledby={`tab-${active.id}`}>
        {active.content}
      </div>
    </>
  );
}
