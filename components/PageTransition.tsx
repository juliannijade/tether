"use client";

import { usePathname } from "next/navigation";

// Re-mounts the page content whenever the URL changes, so its enter animation plays.
// The sidebar and header sit outside this, so they stay still.
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
