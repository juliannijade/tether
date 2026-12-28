"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AmbientSound } from "@/lib/ambient";

// Calm sound for the whole app. It lives at the top of the app, so it keeps playing as the student
// moves between screens. It is OFF by default, and always starts from a tap on a sound button.
type SoundState = {
  on: boolean;
  volume: number; // 0 to 1
  unavailable: boolean; // true if this browser can't play audio
  toggle: () => void;
  setVolume: (v: number) => void;
};

const Ctx = createContext<SoundState | null>(null);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const engine = useRef<AmbientSound | null>(null);
  const [on, setOn] = useState(false);
  const [volume, setVolumeState] = useState(0.5);
  const [unavailable, setUnavailable] = useState(false);

  const getEngine = () => (engine.current ??= new AmbientSound());

  const toggle = useCallback(() => {
    if (on) {
      getEngine().stop();
      setOn(false);
      return;
    }
    getEngine()
      .start(volume)
      .then(() => setOn(true))
      .catch(() => setUnavailable(true));
  }, [on, volume]);

  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    engine.current?.setVolume(v);
  }, []);

  // Pause while the tab is hidden, and pick up again when it comes back.
  useEffect(() => {
    const onVisibility = () => (document.hidden ? engine.current?.pause() : engine.current?.resume());
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Release the audio when the app closes.
  useEffect(() => () => engine.current?.destroy(), []);

  return <Ctx.Provider value={{ on, volume, unavailable, toggle, setVolume }}>{children}</Ctx.Provider>;
}

export function useSound() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSound must be used inside SoundProvider");
  return v;
}
