import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "../styles/font.css";
import "../styles/menu.css";
import "./globals.css";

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

export const viewport: Viewport = { themeColor: "#eeece7", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Reveal animations only hide content when JS is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <Script src="/menu.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
