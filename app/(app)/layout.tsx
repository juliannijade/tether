import Nav from "@/components/Nav";
import HelpLink from "@/components/HelpLink";
import { TetherMark } from "@/components/TetherLogo";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <Nav />
      <div className="app-main">
        <header className="app-header">
          <span className="app-header-brand"><TetherMark size={22} /><span>TETHER</span></span>
          <HelpLink />
        </header>
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}
