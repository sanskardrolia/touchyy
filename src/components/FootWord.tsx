"use client";

import { useEffect, useRef, type PointerEvent } from "react";

const REACH = 0.24; // how far the lift spreads, as a fraction of the word's width

/** The footer wordmark behaves like a trackpad edge: slide across it and the letters rise under your finger. */
export default function FootWord() {
  const root = useRef<HTMLDivElement>(null);

  // One soft wave the first time it scrolls into view, so it reads as touchable.
  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("wave"); io.disconnect(); }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const paint = (x: number | null) => {
    const el = root.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    for (const letter of Array.from(el.children) as HTMLElement[]) {
      const r = letter.getBoundingClientRect();
      const d = x === null ? 1 : Math.abs(x - (r.left + r.width / 2)) / (box.width * REACH);
      letter.style.setProperty("--k", d >= 1 ? "0" : ((1 + Math.cos(Math.PI * d)) / 2).toFixed(3));
    }
  };
  const follow = (e: PointerEvent) => paint(e.clientX);
  const rest = () => paint(null);

  return (
    <div ref={root} className="foot-word" aria-hidden="true" onPointerDown={follow} onPointerMove={follow} onPointerLeave={rest} onPointerCancel={rest}>
      {Array.from("touchyy", (c, i) => <span key={i} style={{ ["--i" as string]: i }}>{c}</span>)}
    </div>
  );
}
