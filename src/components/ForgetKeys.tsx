import type { ReactNode } from "react";

type KeyItem = {
  fn: string;
  label: string;
  icon: ReactNode;
};

type BentoGroup = {
  index: string;
  title: string;
  edge: string;
  accent: string;
  keys: KeyItem[];
};

const GROUPS: BentoGroup[] = [
  {
    index: "01",
    title: "Brightness",
    edge: "Left edge",
    accent: "#ff9f0a",
    keys: [
      {
        fn: "F1",
        label: "Brightness down",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <circle cx="12" cy="12" r="2.7" />
            <path d="M12 5.5v1.3M12 17.2v1.3M5.5 12h1.3M17.2 12h1.3M7.4 7.4l.9.9M15.7 15.7l.9.9M7.4 16.6l.9-.9M15.7 8.3l.9-.9" />
          </svg>
        ),
      },
      {
        fn: "F2",
        label: "Brightness up",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="12" cy="12" r="3.6" />
            <path d="M12 3.2v2.1M12 18.7v2.1M3.2 12h2.1M18.7 12h2.1M5.8 5.8l1.5 1.5M16.7 16.7l1.5 1.5M5.8 18.2l1.5-1.5M16.7 7.3l1.5-1.5" />
          </svg>
        ),
      },
    ],
  },
  {
    index: "02",
    title: "Media & Seek",
    edge: "Top edge",
    accent: "#bf5af2",
    keys: [
      {
        fn: "F7",
        label: "Previous / Rewind",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M11.5 7.2v9.6L4.2 12l7.3-4.8zm8.3 0v9.6L12.5 12l7.3-4.8z" />
          </svg>
        ),
      },
      {
        fn: "F9",
        label: "Next / Fast-forward",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M4.2 7.2v9.6L11.5 12 4.2 7.2zm8.3 0v9.6L19.8 12l-7.3-4.8z" />
          </svg>
        ),
      },
    ],
  },
  {
    index: "03",
    title: "Volume",
    edge: "Bottom edge",
    accent: "#30d158",
    keys: [
      {
        fn: "F10",
        label: "Mute",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M6.5 9.6H9.8L14.5 5.8v12.4l-4.7-3.8H6.5z" />
          </svg>
        ),
      },
      {
        fn: "F11",
        label: "Volume down",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5.5 9.6H8.8L13.5 5.8v12.4l-4.7-3.8H5.5z" fill="currentColor" stroke="none" />
            <path d="M16.2 9.5a3.8 3.8 0 0 1 0 5" />
          </svg>
        ),
      },
      {
        fn: "F12",
        label: "Volume up",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 9.6H7.8L12.5 5.8v12.4l-4.7-3.8H4.5z" fill="currentColor" stroke="none" />
            <path d="M15.2 9.6a3.6 3.6 0 0 1 0 4.8M17.5 7.4a6.6 6.6 0 0 1 0 9.2" />
          </svg>
        ),
      },
    ],
  },
];

export default function ForgetKeys() {
  return (
    <div className="forget-bento-wrap" data-reveal style={{ ["--i" as string]: 5 }}>
      <p className="forget-label">Forget about the top row</p>
      <div className="cred-bento" role="group" aria-label="Mac function keys replaced by touchyy: F1, F2, F7, F9, F10, F11, F12">
        {GROUPS.map((g) => (
          <div key={g.index} className="cred-card" style={{ ["--c" as string]: g.accent }}>
            <div className="cred-head">
              <span className="cred-idx">{g.index}</span>
              <span className="cred-edge">
                <i className="cred-dot" aria-hidden="true" />
                {g.edge}
              </span>
            </div>
            <h3 className="cred-title">{g.title}</h3>
            <div className="apple-kbd">
              {g.keys.map((k) => (
                <div key={k.fn} className="apple-key" title={k.label}>
                  <span className="apple-key-ico" aria-hidden="true">{k.icon}</span>
                  <span className="apple-key-fn">{k.fn}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
