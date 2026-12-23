// Next.js re-mounts a template on navigation, so its fade-in plays on every top-level page change
// (Welcome, Consent, Nickname, Support, and entering the app).
// Opacity only: a transform here would break the fixed bottom nav while it animates.
export default function RootTemplate({ children }: { children: React.ReactNode }) {
  return <div className="route-fade">{children}</div>;
}
