"use client";

import { useSound } from "./SoundProvider";
import { VolumeIcon, VolumeOffIcon } from "./Icons";

// Small round speaker button: turns the calm sound on or off. Shown on every screen.
export default function SoundToggle() {
  const { on, toggle, unavailable } = useSound();
  if (unavailable) return null; // this browser can't play audio, so don't offer a button that can't work
  return (
    <button
      type="button"
      className={`sound-btn${on ? " is-on" : ""}`}
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Turn calm sound off" : "Turn calm sound on"}
      title={on ? "Calm sound is on. Tap to turn off." : "Calm sound is off. Tap to turn on."}
    >
      {on ? <VolumeIcon /> : <VolumeOffIcon />}
    </button>
  );
}
