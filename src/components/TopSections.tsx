"use client";

import { useState, type ReactNode } from "react";

const SECTIONS: { name: string; color: string; line: string; detail: string; scene: ReactNode }[] = [
  {
    name: "Screenshot",
    color: "var(--blue)",
    line: "Capture what you need.",
    detail: "An area, the whole screen, the screenshot toolbar, or your own key combination.",
    scene: (
      <>
        <div className="win" style={{ left: "12cqw", top: "10cqw", width: "58cqw", height: "40cqw" }}>
          <div className="bar"><b /><b /><b /><span>Photos</span></div>
          <div style={{ height: "100%", background: "linear-gradient(160deg,#ffe3b3,#ff8f70 50%,#7a5cff)" }} />
        </div>
        <div className="snap-area"><i /><i /><i /><i /></div>
      </>
    ),
  },
  {
    name: "Clipboard",
    color: "var(--orange)",
    line: "Find what you copied earlier.",
    detail: "Opens your Mac’s own clipboard history. Needs macOS 26 or later.",
    scene: (
      <div className="clip-panel">
        <p>Clipboard</p>
        {["Meeting moved to 3:30", "https://touchyy.vercel.app", "#ff9f0a", "Flight AI 302, seat 14C"].map((t, i) => (
          <div key={t} className={i === 0 ? "on" : ""}>{t}</div>
        ))}
      </div>
    ),
  },
  {
    name: "Lock",
    color: "var(--pink)",
    line: "Step away safely.",
    detail: "Locks your Mac right away. No menu, no shortcut to remember.",
    scene: (
      <div className="lock-scene">
        <span>9:41</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
      </div>
    ),
  },
];

/** The top edge split in three: pick a section on the left, or on the drawn trackpad, to see what it does. */
export default function TopSections() {
  const [active, setActive] = useState(0);
  return (
    <div className="tri">
      <div className="tri-copy">
        <p className="kicker">New in 2.2</p>
        <h2 className="h2" id="sections-h">Three shortcuts along the top.</h2>
        <p className="lede">Keep the top edge as a slider, or split it into three. Double-tap a section to run it.</p>
        <ol className="tri-list">
          {SECTIONS.map((s, i) => (
            <li key={s.name} className={i === active ? "on" : ""}>
              <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
                <span className="num">{i + 1}</span>{s.name}
              </button>
              {i === active && <div><b>{s.line}</b><p>{s.detail}</p></div>}
            </li>
          ))}
        </ol>
      </div>

      <div className="glow-frame">
        <div className="tri-stage">
          <div className="screen" role="img" aria-label={`Mac screen showing the ${SECTIONS[active].name} action.`}>
            <div className="wall" />
            <div className="mbar"><span>●</span><span>Finder</span><span style={{ fontWeight: 400 }}>File</span><i>9:41</i></div>
            <div className="scene" key={active}>{SECTIONS[active].scene}</div>
          </div>
          <div className="tri-pad">
            {SECTIONS.map((s, i) => (
              <button key={s.name} type="button" aria-pressed={i === active} style={{ ["--c" as string]: s.color }} onClick={() => setActive(i)}>
                {s.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
