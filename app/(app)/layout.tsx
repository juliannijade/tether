import Nav from "@/components/Nav";
import PageTransition from "@/components/PageTransition";
import HelpLink from "@/components/HelpLink";
import { TetherWordmark } from "@/components/TetherLogo";
import DashboardTour from "@/components/DashboardTour";
import ReplayTourButton from "@/components/ReplayTourButton";
import SoundToggle from "@/components/SoundToggle";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <Nav />
      <div className="app-main">
        <header className="app-header">
          <div className="app-header-inner">
            <span className="app-header-brand"><TetherWordmark size={22} /></span>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <SoundToggle />
              <ReplayTourButton />
              <HelpLink />
            </div>
          </div>
        </header>
        <main className="app-content"><PageTransition>{children}</PageTransition></main>
      </div>
      <DashboardTour />
    </div>
  );
}
