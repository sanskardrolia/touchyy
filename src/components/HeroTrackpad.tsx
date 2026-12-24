"use client";
import { useEffect, useState, type CSSProperties } from "react";

type Offset = CSSProperties & { "--dx"?: string; "--dy"?: string; "--d"?: string };
const off = (dx: number, dy: number, d: number): Offset => ({ "--dx": `${dx}px`, "--dy": `${dy}px`, "--d": `${d}ms` });

/**
 * A trackpad drawn as its parts: aluminium body, glass surface, four edge strips, one fingertip.
 * The parts settle into place on load; with motion off (or no JS) it simply shows the assembled pad, joins visible.
 */
export default function HeroTrackpad() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <svg
      className={`trackpad-art${ready ? " ready" : ""}`}
      viewBox="0 0 800 520"
      role="img"
      aria-label="A trackpad drawn in parts: a metal body, a glass surface, four coloured edge strips and a fingertip."
    >
      <defs>
        <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dcdde0" />
          <stop offset="1" stopColor="#b9bbc1" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbfbfa" />
          <stop offset="1" stopColor="#ecebe7" />
        </linearGradient>
      </defs>

      {/* body: lowest layer */}
      <g className="part" style={off(0, 70, 0)}>
        <rect x="60" y="64" width="680" height="404" rx="46" fill="#16171a" opacity=".16" transform="translate(0 14)" />
        <rect x="60" y="64" width="680" height="404" rx="46" fill="url(#body)" />
        <rect x="60.5" y="64.5" width="679" height="403" rx="45.5" fill="none" stroke="#fff" strokeOpacity=".55" />
      </g>

      {/* glass surface with four recessed slots: the joins stay visible when assembled */}
      <g className="part" style={off(0, 26, 140)}>
        <rect x="92" y="96" width="616" height="340" rx="30" fill="url(#glass)" />
        <rect x="92.5" y="96.5" width="615" height="339" rx="29.5" fill="none" stroke="#16171a" strokeOpacity=".12" />
        <g fill="#16171a" fillOpacity=".09">
          <rect x="114" y="160" width="46" height="212" rx="23" />
          <rect x="640" y="160" width="46" height="212" rx="23" />
          <rect x="188" y="118" width="424" height="46" rx="23" />
          <rect x="188" y="368" width="424" height="46" rx="23" />
        </g>
      </g>

      {/* edge strips: same colours as the actions they trigger */}
      <rect className="part" style={off(-110, 0, 300)} x="121" y="167" width="32" height="198" rx="16" fill="#ff9f0a" />
      <rect className="part" style={off(110, 0, 380)} x="647" y="167" width="32" height="198" rx="16" fill="#0a84ff" />
      <rect className="part" style={off(0, -96, 460)} x="195" y="125" width="410" height="32" rx="16" fill="#bf5af2" />
      <rect className="part" style={off(0, 96, 540)} x="195" y="375" width="410" height="32" rx="16" fill="#30d158" />

      {/* fingertip */}
      <g className="part" style={off(0, -90, 760)}>
        <circle className="finger-ring" cx="400" cy="266" r="34" fill="none" stroke="#16171a" strokeOpacity=".5" strokeWidth="2" />
        <circle cx="400" cy="266" r="20" fill="#16171a" />
        <circle cx="394" cy="259" r="6" fill="#fff" fillOpacity=".28" />
      </g>
    </svg>
  );
}
