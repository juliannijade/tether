import Nav from "@/components/Nav";
import PageTransition from "@/components/PageTransition";
import HelpLink from "@/components/HelpLink";
import { TetherMark } from "@/components/TetherLogo";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <Nav />
      <div className="app-main">
        <header className="app-header">
          <div className="app-header-inner">
            <span className="app-header-brand"><TetherMark size={22} /><span>tether.</span></span>
            <HelpLink />
          </div>
        </header>
        <main className="app-content"><PageTransition>{children}</PageTransition></main>
      </div>
    </div>
  );
}
