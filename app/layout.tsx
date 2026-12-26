import type { Metadata, Viewport } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { AppStateProvider } from "@/components/AppState";
import OnboardingWalkthrough from "@/components/OnboardingWalkthrough";
import "./globals.css";

// Body font (DM Sans) and heading font (Plus Jakarta Sans).
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const heading = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "tether.",
  description: "The Human Reconnection Platform. Life is better, connected.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3F1FF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${heading.variable}`}>
      <body>
        <AppStateProvider>{children}</AppStateProvider>
        <OnboardingWalkthrough />
      </body>
    </html>
  );
}
