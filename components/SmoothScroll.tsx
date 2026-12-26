"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

// Smooth, gliding scroll for mouse wheels and the keyboard, using Lenis (https://github.com/darkroomengineering/lenis).
// Phones and trackpads keep their own natural scrolling. Turns itself off when "reduce motion" is on.
export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const instance = new Lenis({
      autoRaf: true,             // runs its own animation loop
      lerp: 0.1,               // how quickly it catches up to the target: lower = softer and longer glide
      wheelMultiplier: 1,
      smoothKeyboard: true,      // arrows, Page Up/Down, Space, Home and End glide too
      anchors: true,             // links to #sections glide
      allowNestedScroll: true,   // inner scroll areas (tab row, text boxes) scroll normally
      stopInertiaOnNavigate: true,
    });
    lenis.current = instance;
    return () => {
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  // Each new page starts at the top straight away, without gliding up through the old one.
  useEffect(() => {
    lenis.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
