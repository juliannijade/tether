import Nav from "@/components/Nav";
import HelpLink from "@/components/HelpLink";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <Nav />
      <div className="app-main">
        <header className="app-header">
          <span className="app-header-brand">TETHER</span>
          <HelpLink />
        </header>
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}
