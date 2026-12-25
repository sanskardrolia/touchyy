"use client";

import { useEffect, useState } from "react";
import { AppleIcon, DownloadIcon } from "@/components/Icons";

export default function StickyDownloadCta({ href }: { href: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById("hero-cta");
    if (!heroCta) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        // Show only once the hero CTA has scrolled above the viewport.
        setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
      },
      { threshold: 0 }
    );
    io.observe(heroCta);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`sticky-cta ${visible ? "is-visible" : ""}`} role="region" aria-label="Download touchyy" aria-hidden={!visible}>
      <div className="sticky-cta-inner">
        <span className="sticky-cta-text">
          <AppleIcon />
          <span><b>touchyy</b> · $3 (UPI, Card, Apple Pay)</span>
        </span>
        <a className="btn small" href={href} tabIndex={visible ? 0 : -1}>
          <DownloadIcon />Pay $3 &amp; Download
        </a>
      </div>
    </div>
  );
}
