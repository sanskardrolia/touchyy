"use client";

import { useEffect, useRef } from "react";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);

/**
 * A glass trackpad with an action on each edge. Scrolling grows it from its place under the buttons to the full
 * screen, holds, then fades it out with the hero background. CSS does the layout from two variables on the hero:
 * --p (0 = card, 1 = full screen) and --f (1 = visible, 0 = gone).
 */
export default function HeroPad() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    const hero = el?.closest<HTMLElement>(".hero");
    const pin = el?.firstElementChild;
    if (!el || !hero || !pin) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      let p = 0, f = 1;
      if (!still.matches) {
        const vh = pin.clientHeight;
        const box = el.getBoundingClientRect();
        const pinned = box.top + window.scrollY;                    // scroll position where the pad starts to stick
        const released = pinned + box.height - vh;                  // …and where it lets go
        p = ease(clamp01(window.scrollY / (pinned + vh * 0.35)));
        f = 1 - clamp01((window.scrollY - (released - vh * 0.75)) / (vh * 0.45));
      }
      hero.style.setProperty("--p", p.toFixed(4));
      hero.style.setProperty("--f", f.toFixed(4));
      hero.classList.toggle("gone", f === 0);
    };
    const queue = () => { frame ||= requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    still.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      still.removeEventListener("change", queue);
    };
  }, []);

  return (
    <div className="pad-track" ref={track}>
      <div className="pad-pin">
        <div className="hero-pad" role="img" aria-label="A trackpad with an action on each edge: brightness on the left, scroll on the right, video seek on top and volume at the bottom.">
          <span className="hp-edge top">Video seek</span>
          <span className="hp-edge left"><i className="hp-finger" /></span>
          <span className="hp-edge right">Scroll</span>
          <span className="hp-edge bottom">Volume</span>
          <div className="hp-level">
            <span>Brightness</span>
            <i><b /></i>
          </div>
        </div>
      </div>
    </div>
  );
}
