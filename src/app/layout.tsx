import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";

const display = Inter_Tight({ subsets: ["latin"], variable: "--font-display", weight: ["600", "700", "800"] });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "touchyy: use the edges of your Mac trackpad",
  description:
    "touchyy is a Mac menu bar app. Slide along an edge of the trackpad to change volume or brightness, scroll, zoom, switch tabs or skip through video. Free download.",
  applicationName: "touchyy",
  openGraph: {
    title: "touchyy: use the edges of your Mac trackpad",
    description: "Slide along a trackpad edge to change volume, brightness, scroll, zoom and more. Free download.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0e0f11", colorScheme: "dark light" };

// Runs before first paint: reveal animations only hide content when JS runs, and the saved theme is applied without a flash.
const boot = `document.documentElement.classList.add('js');try{var t=localStorage.getItem('touchyy-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;else document.documentElement.dataset.theme='dark'}catch(e){document.documentElement.dataset.theme='dark'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body>{children}</body>
    </html>
  );
}
