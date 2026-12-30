export const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v13m0 0-5-5m5 5 5-5" /></svg>
);
export const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" /></svg>
);
export const WindowsIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3 3h8.4v8.4H3zM12.6 3H21v8.4h-8.4zM3 12.6h8.4V21H3zM12.6 12.6H21V21h-8.4z" />
  </svg>
);

export const AppleIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.36 12.7c-.02-2.23 1.82-3.3 1.9-3.35-1.04-1.52-2.66-1.73-3.23-1.76-1.36-.14-2.68.81-3.38.81-.71 0-1.79-.79-2.95-.77-1.51.02-2.91.88-3.68 2.23-1.58 2.74-.4 6.79 1.13 9 .75 1.09 1.64 2.31 2.81 2.27 1.14-.05 1.57-.73 2.95-.73 1.37 0 1.76.73 2.95.71 1.22-.02 1.99-1.1 2.73-2.2.87-1.26 1.22-2.49 1.24-2.55-.03-.01-2.37-.91-2.47-3.66zM14.15 6.1c.62-.76 1.05-1.8.93-2.85-.9.04-2 .6-2.64 1.35-.57.66-1.08 1.73-.94 2.75 1 .08 2.03-.5 2.65-1.25z" />
  </svg>
);
export const Logo = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <rect width="32" height="32" rx="8" fill="#1b1c20" />
    <rect x="1" y="1" width="30" height="30" rx="7" fill="none" stroke="#fff" strokeOpacity=".14" />
    <rect x="7" y="9" width="18" height="14" rx="3.5" fill="none" stroke="#f3f3f4" strokeWidth="1.6" />
    <rect x="9" y="12" width="2.6" height="8" rx="1.3" fill="#ff9f0a" />
  </svg>
);
const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className: "ico", "aria-hidden": true };
export const IconLock = () => (<svg {...p}><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>);
export const IconKey = () => (<svg {...p}><rect x="3.5" y="5.5" width="17" height="13" rx="3" /><path d="M7 10h.01M10 10h.01M13 10h.01M17 10h.01M8 14h8" /></svg>);
export const IconOff = () => (<svg {...p}><path d="M3.5 9.5a12 12 0 0 1 17 0M6.5 12.8a8 8 0 0 1 11 0M10 16a4 4 0 0 1 4 0M12 19.5h.01M4 4l16 16" /></svg>);
export const IconGear = () => (<svg {...p}><circle cx="12" cy="12" r="3.2" /><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" /></svg>);
export const IconTap = () => (<svg {...p}><path d="M9 11V6.5a1.8 1.8 0 0 1 3.6 0V11M12.6 10.5a1.7 1.7 0 0 1 3.4.3M16 11.2a1.7 1.7 0 0 1 3.2.6V15a6 6 0 0 1-6 6h-1.4a6 6 0 0 1-4.7-2.3L4.5 15.5a1.7 1.7 0 0 1 2.6-2.2L9 15" /></svg>);
export const IconFingers = () => (<svg {...p}><path d="M7 20V9m5 11V5m5 15V9" /></svg>);
