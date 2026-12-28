import type { Metadata, Viewport } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { AppStateProvider } from "@/components/AppState";
import SmoothScroll from "@/components/SmoothScroll";
import { SoundProvider } from "@/components/SoundProvider";
import "lenis/dist/lenis.css";
import "./globals.css";

// Body font (DM Sans) and heading font (Plus Jakarta Sans).
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const heading = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "tether",
  description: "The Human Reconnection Platform. Life is better, connected.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f1f2f5",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${heading.variable}`}>
      <body>
        <SmoothScroll />
        <SoundProvider>
          <AppStateProvider>{children}</AppStateProvider>
        </SoundProvider>
      </body>
    </html>
  );
}
