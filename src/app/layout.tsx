import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";

const display = Newsreader({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500"], style: ["normal", "italic"] });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "touchyy: use the edges of your Mac trackpad",
  description:
    "touchyy is a Mac menu bar app. Slide along an edge of the trackpad to change volume or brightness, scroll, zoom, switch tabs or skip through video. Free download.",
  applicationName: "touchyy",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "touchyy: use the edges of your Mac trackpad",
    description: "Slide along a trackpad edge to change volume, brightness, scroll, zoom and more. Free download.",
    type: "website",
    images: [{ url: "/icon.png", width: 512, height: 512, alt: "touchyy logo" }],
  },
};

export const viewport: Viewport = { themeColor: "#fdfcfa", colorScheme: "light dark" };

// Runs before first paint: reveal animations only hide content when JS runs, and the saved theme is applied without a flash.
const boot = `document.documentElement.classList.add('js');try{var t=localStorage.getItem('touchyy-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;else document.documentElement.dataset.theme='light'}catch(e){document.documentElement.dataset.theme='light'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body>{children}</body>
    </html>
  );
}
