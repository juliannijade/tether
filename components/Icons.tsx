const base = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const HomeIcon = () => (
  <svg {...base}><path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1Z" /></svg>
);
export const ScoreIcon = () => (
  <svg {...base}><circle cx="12" cy="12" r="8.5" /><path d="M12 3.5A8.5 8.5 0 0 1 20.5 12H12Z" /></svg>
);
export const ChallengeIcon = () => (
  <svg {...base}><path d="M5 21V4M5 4h11l-2 4 2 4H5" /></svg>
);
export const CirclesIcon = () => (
  <svg {...base}><circle cx="8" cy="9" r="3" /><circle cx="16" cy="9" r="3" /><path d="M2.500 19c.8-3 3-4.500 5.500-4.500s4.700 1.500 5.500 4.500M13 15c.9-.4 1.900-.5 3-.5 2.500 0 4.700 1.500 5.500 4.500" /></svg>
);
export const PeerIcon = () => (
  <svg {...base}><path d="M21 12a8 8 0 0 1-11.800 7L4 20l1.200-4.500A8 8 0 1 1 21 12Z" /><path d="M9 11h6M9 14h4" /></svg>
);
export const MatchIcon = () => (
  <svg {...base}><path d="M12 20s-7.500-4.600-7.500-10A4.500 4.500 0 0 1 12 7.200 4.500 4.500 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10Z" /></svg>
);
export const CampusIcon = () => (
  <svg {...base}><rect x="3.500" y="5" width="17" height="15" rx="2" /><path d="M3.500 10h17M8 3v4M16 3v4" /></svg>
);
export const JourneyIcon = () => (
  <svg {...base}><path d="M4 19h16" /><path d="m5 15 4-4 3 3 6-7" /></svg>
);
export const LifebuoyIcon = () => (
  <svg {...base}><circle cx="12" cy="12" r="8.500" /><circle cx="12" cy="12" r="3.500" /><path d="m6 6 3.500 3.500M18 6l-3.500 3.500M6 18l3.500-3.500M18 18l-3.500-3.500" /></svg>
);
export const CompassIcon = () => (
  <svg {...base}><circle cx="12" cy="12" r="8.500" /><path d="m15.500 8.500-2 5-5 2 2-5 5-2Z" /></svg>
);
export const UserIcon = () => (
  <svg {...base}><circle cx="12" cy="8" r="3.800" /><path d="M4.500 20c.9-3.600 3.600-5.500 7.500-5.500s6.600 1.900 7.500 5.500" /></svg>
);
export const HeartHandIcon = () => (
  <svg {...base}><path d="M12 20s-7.500-4.600-7.500-10A4.500 4.500 0 0 1 12 7.200 4.500 4.500 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10Z" /><path d="M9 11.500h6M12 8.500v6" /></svg>
);
export const ClockIcon = () => (
  <svg {...base} width={16} height={16}><circle cx="12" cy="12" r="8.500" /><path d="M12 7.500V12l3 2" /></svg>
);
export const ChatIcon = () => (
  <svg {...base} width={16} height={16}><path d="M20 12a8 8 0 0 1-11.800 7L4 20l1.200-4.500A8 8 0 1 1 20 12Z" /></svg>
);
export const CopyIcon = () => (
  <svg {...base} width={18} height={18}><rect x="8.500" y="8.500" width="11" height="11" rx="2.500" /><path d="M15.500 8.500V6.500a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" /></svg>
);
export const VolumeIcon = () => (
  <svg {...base} width={20} height={20}><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500H4Z" /><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" /></svg>
);
export const VolumeOffIcon = () => (
  <svg {...base} width={20} height={20}><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500H4Z" /><path d="m16 9.500 5 5M21 9.500l-5 5" /></svg>
);
