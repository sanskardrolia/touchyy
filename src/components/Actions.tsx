import type { ReactNode } from "react";

type Item = { name: string; color: string; what: ReactNode };
type Group = { title: string; items: Item[] };

const GROUPS: Group[] = [
  {
    title: "Levels",
    items: [
      { name: "Brightness", color: "var(--orange)", what: <>Moves in 5% or 10% steps. Falls back to the brightness keys on displays that can’t be set directly.</> },
      { name: "Volume", color: "var(--green)", what: <>Moves in 5% or 10% steps, and mutes at zero.</> },
    ],
  },
  {
    title: "Scroll",
    items: [
      { name: "Smooth Scroll", color: "var(--blue)", what: <>Scrolls the window under the pointer. Reverse it or change its speed.</> },
      { name: "Horizontal Scroll", color: "var(--purple)", what: <>Scrolls sideways through wide tables and timelines.</> },
      { name: "Page Up / Down", color: "var(--slate)", what: <>Sends <kbd>Page Up</kbd> and <kbd>Page Down</kbd>.</> },
    ],
  },
  {
    title: "Media",
    items: [
      { name: "Video Seek", color: "var(--purple)", what: <>Arrow keys, <kbd>J</kbd> and <kbd>L</kbd>, or the media keys.</> },
      { name: "Previous / Next Track", color: "var(--pink)", what: <>Skips tracks with the media keys.</> },
    ],
  },
  {
    title: "Keys",
    items: [
      { name: "Zoom", color: "var(--yellow)", what: <><kbd>⌘</kbd> <kbd>+</kbd> and <kbd>⌘</kbd> <kbd>−</kbd></> },
      { name: "Switch Tabs", color: "var(--cyan)", what: <><kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>]</kbd> and <kbd>[</kbd></> },
      { name: "Switch Desktops", color: "var(--teal)", what: <><kbd>⌃</kbd> <kbd>→</kbd> and <kbd>←</kbd>. Keep those shortcuts on in Keyboard settings.</> },
      { name: "Undo / Redo", color: "var(--brown)", what: <><kbd>⌘</kbd> <kbd>Z</kbd> and <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>Z</kbd></> },
    ],
  },
  {
    title: "System",
    items: [{ name: "Mission Control", color: "var(--teal)", what: <>Slide to open it.</> }],
  },
];

export default function Actions() {
  return (
    <div className="actions-list">
      {GROUPS.map((g, gi) => (
        <div className="act-group" key={g.title} data-reveal style={{ "--i": gi % 3 } as React.CSSProperties}>
          <h3>{g.title}</h3>
          <dl>
            {g.items.map((it) => (
              <div className="act" key={it.name}>
                <dt style={{ "--c": it.color } as React.CSSProperties}>{it.name}</dt>
                <dd>{it.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
