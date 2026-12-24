"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Edge = "left" | "right" | "top" | "bottom";
type DemoId = "brightness" | "volume" | "scroll" | "zoom" | "tabs" | "seek" | "desktops";

type Demo = {
  id: DemoId;
  label: string;
  edge: Edge;
  color: string;
  steps: number; // discrete steps across one slide; 0 = continuous
  caption: ReactNode;
};

const DEMOS: Demo[] = [
  { id: "brightness", label: "Brightness", edge: "left", color: "#ff9f0a", steps: 10, caption: <><b>Left edge, slide up.</b> Brightness rises in 5% steps. Each step clicks.</> },
  { id: "volume", label: "Volume", edge: "bottom", color: "#30d158", steps: 10, caption: <><b>Bottom edge, slide right.</b> Volume rises in 5% steps and lands on round numbers.</> },
  { id: "scroll", label: "Scroll", edge: "right", color: "#0a84ff", steps: 0, caption: <><b>Right edge, slide down.</b> The page under your pointer scrolls. Reverse it, or change the speed, in Settings.</> },
  { id: "zoom", label: "Zoom", edge: "right", color: "#f5bf00", steps: 6, caption: <><b>Right edge, slide up.</b> Each step sends <kbd>⌘</kbd> <kbd>+</kbd> to the app in front.</> },
  { id: "tabs", label: "Tabs", edge: "bottom", color: "#32ade6", steps: 3, caption: <><b>Bottom edge, slide right.</b> Each step moves to the next tab with <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>]</kbd>.</> },
  { id: "seek", label: "Video seek", edge: "top", color: "#bf5af2", steps: 0, caption: <><b>Top edge, slide right.</b> Scrub through a video in your browser or player.</> },
  { id: "desktops", label: "Desktops", edge: "top", color: "#00bdae", steps: 2, caption: <><b>Top edge, slide right.</b> Each step moves to the next desktop with <kbd>⌃</kbd> <kbd>→</kbd>.</> },
];

const LOOP_MS = 7200;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** One shared timeline for the finger and the screen: tap, lift, tap, slide, hold, lift. */
function timeline(t: number) {
  const tapDown1 = t >= 0.05 && t < 0.12;
  const touching = tapDown1 || (t >= 0.2 && t < 0.88);
  const sliding = t >= 0.3 && t < 0.88;
  const p = ease(clamp((t - 0.3) / 0.52));
  // A short ring when a finger lands.
  const land = t >= 0.05 && t < 0.1 ? (t - 0.05) / 0.05 : t >= 0.2 && t < 0.25 ? (t - 0.2) / 0.05 : -1;
  return { touching, sliding, p, land };
}

const PAD_W = 300;
const PAD_H = 200;

function fingerAt(edge: Edge, p: number, id: DemoId) {
  switch (edge) {
    case "left": return { x: 17, y: lerp(150, 50, p) };
    case "right": return id === "scroll" ? { x: PAD_W - 17, y: lerp(50, 150, p) } : { x: PAD_W - 17, y: lerp(150, 50, p) };
    case "bottom": return { x: lerp(70, 230, p), y: PAD_H - 17 };
    case "top": return { x: lerp(70, 230, p), y: 17 };
  }
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/* ---------- Screen pieces ---------- */

function Hud({ kind, level }: { kind: "sun" | "speaker"; level: number }) {
  const color = kind === "sun" ? "#ff9f0a" : "#30d158";
  return (
    <div className="hud" aria-hidden="true">
      <div className="tile" style={{ background: color }}>
        {kind === "sun" ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="4.2" fill="#fff" /><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" /><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" fill="none" /></svg>
        )}
      </div>
      <div className="meta">
        <div className="row"><span>{kind === "sun" ? "Brightness" : "Volume"}</span><span>{Math.round(level * 100)}%</span></div>
        <div className="track"><div className="fill" style={{ width: `${level * 100}%`, background: color }} /></div>
      </div>
    </div>
  );
}

const Bars = ({ n, seed = 0, width = 100 }: { n: number; seed?: number; width?: number }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const w = 55 + ((i * 37 + seed * 17) % 45);
      return <div key={i} style={{ height: "1.5cqw", margin: "1.3cqw 0", width: `${(w * width) / 100}%`, borderRadius: "1cqw", background: i % 7 === 0 ? "#cfd2d8" : "#e3e4e7" }} />;
    })}
  </>
);

function ScreenContent({ id, p, k }: { id: DemoId; p: number; k: number }) {
  switch (id) {
    case "brightness": {
      const level = 0.3 + 0.05 * k;
      return (
        <>
          <div className="win" style={{ left: "13cqw", top: "9cqw", width: "46cqw", height: "34cqw" }}>
            <div className="bar"><b /><b /><b /><span>Photos</span></div>
            <div style={{ height: "100%", background: "linear-gradient(160deg,#ffe3b3,#ff8f70 50%,#7a5cff)" }} />
          </div>
          <div className="win" style={{ left: "50cqw", top: "22cqw", width: "38cqw", height: "30cqw" }}>
            <div className="bar"><b /><b /><b /><span>Notes</span></div>
            <div style={{ padding: "2cqw" }}><Bars n={6} seed={2} /></div>
          </div>
          <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${(1 - level) * 0.82})`, zIndex: 4, transition: "background 130ms" }} />
          <Hud kind="sun" level={level} />
        </>
      );
    }
    case "volume": {
      const level = 0.2 + 0.05 * k;
      return (
        <>
          <div className="win" style={{ left: "17cqw", top: "10cqw", width: "50cqw", height: "34cqw" }}>
            <div className="bar"><b /><b /><b /><span>Music</span></div>
            <div style={{ padding: "3cqw", display: "flex", gap: "3cqw" }}>
              <div style={{ width: "16cqw", height: "16cqw", borderRadius: "1.6cqw", background: "linear-gradient(135deg,#30d158,#0a84ff)" }} />
              <div style={{ flex: 1 }}><Bars n={4} seed={1} /></div>
            </div>
          </div>
          <Hud kind="speaker" level={level} />
        </>
      );
    }
    case "scroll":
      return (
        <div className="win" style={{ left: "16cqw", top: "8cqw", width: "58cqw", height: "46cqw" }}>
          <div className="bar"><b /><b /><b /><span>Article</span></div>
          <div style={{ position: "relative", height: "42.8cqw", overflow: "hidden" }}>
            <div style={{ padding: "3cqw 4cqw", transform: `translateY(${-p * 52}cqw)` }}>
              <div style={{ height: "3.4cqw", width: "60%", background: "#1b1c20", borderRadius: "1cqw" }} />
              <Bars n={9} seed={3} />
              <div style={{ height: "14cqw", borderRadius: "1.4cqw", background: "linear-gradient(135deg,#ffd9a8,#f59ca6)", margin: "2cqw 0" }} />
              <Bars n={12} seed={5} />
              <div style={{ height: "12cqw", borderRadius: "1.4cqw", background: "linear-gradient(135deg,#a8d8ff,#7a5cff)", margin: "2cqw 0" }} />
              <Bars n={12} seed={9} />
            </div>
            <div style={{ position: "absolute", right: ".8cqw", top: `${1 + p * 28}cqw`, width: ".8cqw", height: "10cqw", borderRadius: "1cqw", background: "rgba(0,0,0,.28)" }} />
          </div>
        </div>
      );
    case "zoom": {
      const scale = 1 + 0.15 * k;
      return (
        <div className="win" style={{ left: "16cqw", top: "8cqw", width: "58cqw", height: "46cqw" }}>
          <div className="bar"><b /><b /><b /><span>Design</span><em style={{ fontStyle: "normal", fontSize: "1.5cqw", color: "#555" }}>{Math.round(scale * 100)}%</em></div>
          <div style={{ position: "relative", height: "42.8cqw", overflow: "hidden", background: "#f0efec" }}>
            <div style={{ position: "absolute", inset: 0, transform: `scale(${scale})`, transition: "transform 140ms var(--ease)" }}>
              <div style={{ position: "absolute", left: "10cqw", top: "9cqw", width: "20cqw", height: "20cqw", borderRadius: "50%", background: "#f5bf00" }} />
              <div style={{ position: "absolute", left: "27cqw", top: "14cqw", width: "22cqw", height: "16cqw", borderRadius: "2cqw", background: "#0a84ff" }} />
              <div style={{ position: "absolute", left: "20cqw", top: "27cqw", width: "0", height: "0", borderLeft: "7cqw solid transparent", borderRight: "7cqw solid transparent", borderBottom: "12cqw solid #bf5af2" }} />
              <div style={{ position: "absolute", left: "36cqw", top: "5cqw", width: "10cqw", height: "1.4cqw", background: "#1b1c20", borderRadius: "1cqw" }} />
            </div>
          </div>
        </div>
      );
    }
    case "tabs": {
      const titles = ["Inbox", "Docs", "Maps", "Photos"];
      const hues = ["#0a84ff", "#30d158", "#ff9f0a", "#bf5af2"];
      return (
        <div className="win" style={{ left: "12cqw", top: "8cqw", width: "66cqw", height: "46cqw" }}>
          <div style={{ display: "flex", background: "#dfdedb", paddingTop: "1.2cqw", paddingInline: "1.2cqw", gap: ".6cqw" }}>
            {titles.map((t, i) => (
              <div key={t} style={{ padding: "1cqw 2.4cqw", borderRadius: "1cqw 1cqw 0 0", fontSize: "1.6cqw", fontWeight: 600, background: i === k ? "#fbfbfa" : "transparent", color: i === k ? "#1b1c20" : "#777", transition: "background 120ms" }}>{t}</div>
            ))}
          </div>
          <div style={{ padding: "3cqw 4cqw" }}>
            <div style={{ fontSize: "3.6cqw", fontWeight: 700, color: hues[k], letterSpacing: "-.02em" }}>{titles[k]}</div>
            <div style={{ height: "14cqw", borderRadius: "1.4cqw", margin: "2cqw 0", background: `linear-gradient(135deg, ${hues[k]}33, ${hues[k]}88)` }} />
            <Bars n={5} seed={k + 2} />
          </div>
        </div>
      );
    }
    case "seek": {
      const secs = lerp(42, 128, p);
      return (
        <div style={{ position: "absolute", inset: "4.2cqw 0 0", background: "linear-gradient(180deg,#1d2a5b 0%,#8a4fa8 45%,#ff8a5c 78%,#ffc27a 100%)", zIndex: 2 }}>
          <div style={{ position: "absolute", left: `${lerp(20, 70, p)}%`, top: "30%", width: "9cqw", height: "9cqw", borderRadius: "50%", background: "#fff3c4", transition: "left 120ms linear" }} />
          <div style={{ position: "absolute", inset: "auto 0 0 0", height: "22cqw", background: "linear-gradient(0deg,#0a0b12 0%,#161a33 70%)", clipPath: "polygon(0 60%,18% 30%,34% 55%,52% 20%,70% 50%,86% 28%,100% 48%,100% 100%,0 100%)" }} />
          <div style={{ position: "absolute", left: "4cqw", right: "4cqw", bottom: "3.4cqw", color: "#fff", fontSize: "1.8cqw", fontVariantNumeric: "tabular-nums" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".8cqw" }}><span>{mmss(secs)}</span><span>3:00</span></div>
            <div style={{ height: ".9cqw", background: "rgba(255,255,255,.3)", borderRadius: "1cqw", position: "relative" }}>
              <div style={{ width: `${(secs / 180) * 100}%`, height: "100%", background: "#fff", borderRadius: "1cqw" }} />
              <div style={{ position: "absolute", left: `${(secs / 180) * 100}%`, top: "50%", width: "2.2cqw", height: "2.2cqw", background: "#fff", borderRadius: "50%", translate: "-50% -50%" }} />
            </div>
          </div>
        </div>
      );
    }
    case "desktops": {
      const names = ["Desktop 1", "Desktop 2", "Desktop 3"];
      const hues = ["#ffd9a8", "#a8d8ff", "#c9f2d0"];
      return (
        <>
          <div style={{ position: "absolute", inset: "4.2cqw 0 0", width: "300%", display: "flex", transform: `translateX(${-k * 33.3333}%)`, transition: "transform 420ms var(--ease)", zIndex: 1 }}>
            {names.map((n, i) => (
              <div key={n} style={{ position: "relative", width: "33.3333%", background: `linear-gradient(160deg, ${hues[i]}, #6b6bd6)` }}>
                <div className="win" style={{ left: "14cqw", top: "6cqw", width: "50cqw", height: "34cqw" }}>
                  <div className="bar"><b /><b /><b /><span>{n}</span></div>
                  <div style={{ padding: "2.4cqw" }}><Bars n={6} seed={i * 3 + 1} /></div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: "2.6cqw", display: "flex", justifyContent: "center", gap: "1.2cqw", zIndex: 5 }}>
            {names.map((_, i) => <i key={i} style={{ width: "1.4cqw", height: "1.4cqw", borderRadius: "50%", background: i === k ? "#fff" : "rgba(255,255,255,.45)" }} />)}
          </div>
        </>
      );
    }
  }
}

/* ---------- Trackpad ---------- */

function Pad({ demo, p, k, touching, sliding, land }: { demo: Demo; p: number; k: number; touching: boolean; sliding: boolean; land: number }) {
  const strip = (edge: Edge): CSSProperties & { x: number; y: number; w: number; h: number } =>
    edge === "left" ? { x: 8, y: 44, w: 18, h: 112 }
    : edge === "right" ? { x: PAD_W - 26, y: 44, w: 18, h: 112 }
    : edge === "top" ? { x: 64, y: 8, w: 172, h: 18 }
    : { x: 64, y: PAD_H - 26, w: 172, h: 18 };
  const f = fingerAt(demo.edge, sliding || p > 0 ? p : 0, demo.id);
  const frac = demo.steps ? p * demo.steps - Math.floor(p * demo.steps + 1e-6) : 0;
  const stepPulse = sliding && demo.steps > 0 && k > 0 && frac < 0.34 ? frac / 0.34 : -1;
  const pulse = stepPulse >= 0 ? stepPulse : land;
  return (
    <svg className="pad-svg" viewBox={`0 0 ${PAD_W} ${PAD_H}`} role="img" aria-label={`Trackpad: finger on the ${demo.edge} edge.`}>
      <rect x="1" y="1" width={PAD_W - 2} height={PAD_H - 2} rx="22" fill="#24252a" stroke="rgba(255,255,255,.16)" strokeWidth="2" />
      {(["left", "right", "top", "bottom"] as Edge[]).map((e) => {
        const s = strip(e);
        const on = e === demo.edge;
        return <rect key={e} x={s.x} y={s.y} width={s.w} height={s.h} rx={9} fill={on ? demo.color : "rgba(255,255,255,.1)"} opacity={on ? (touching ? 1 : 0.72) : 1} style={{ transition: "opacity 160ms" }} />;
      })}
      <g style={{ opacity: touching ? 1 : 0, transition: "opacity 140ms" }}>
        {pulse >= 0 && <circle cx={f.x} cy={f.y} r={12 + 26 * pulse} fill="none" stroke="#fff" strokeWidth="2" opacity={0.75 * (1 - pulse)} />}
        <circle cx={f.x} cy={f.y} r="12" fill="#f3f1ec" />
        <circle cx={f.x - 3.5} cy={f.y - 3.5} r="3.5" fill="#fff" opacity=".7" />
      </g>
    </svg>
  );
}

/* ---------- Stage ---------- */

export default function DemoStage() {
  const [index, setIndex] = useState(0);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [auto, setAuto] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const demo = DEMOS[index];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) { setPlaying(false); setT(0.86); }
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const next = useCallback(() => setIndex((i) => (i + 1) % DEMOS.length), []);

  useEffect(() => {
    if (!playing || !inView) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      setT((prev) => {
        const n = prev + dt / LOOP_MS;
        if (n >= 1) {
          if (auto) queueMicrotask(next);
          return n - 1;
        }
        return n;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, inView, auto, next]);

  const choose = (i: number) => {
    setIndex(i);
    setAuto(false);
    setT(reduced ? 0.86 : 0);
    if (!reduced) setPlaying(true);
  };

  const { touching, sliding, p, land } = timeline(t);
  const k = demo.steps ? Math.min(demo.steps, Math.floor(p * demo.steps + 1e-6)) : 0;

  return (
    <div className="stage" ref={rootRef}>
      <div className="demo-tabs" role="tablist" aria-label="Choose an action to preview">
        {DEMOS.map((d, i) => (
          <button key={d.id} role="tab" id={`tab-${d.id}`} aria-selected={i === index} aria-controls="demo-panel" className="demo-tab" onClick={() => choose(i)}>
            {d.label}
          </button>
        ))}
      </div>

      <div className="stage-body" id="demo-panel" role="tabpanel" aria-labelledby={`tab-${demo.id}`}>
        <div className="screen" role="img" aria-label={`A Mac screen showing the ${demo.label} action as the trackpad edge is used.`}>
          <div className="wall" />
          <div className="mbar"><span>●</span><span>Finder</span><span style={{ fontWeight: 400 }}>File</span><span style={{ fontWeight: 400 }}>View</span><i>9:41</i></div>
          <ScreenContent id={demo.id} p={p} k={k} />
        </div>

        <div className="pad-wrap">
          <Pad demo={demo} p={p} k={k} touching={touching} sliding={sliding} land={land} />
          <p className="pad-caption" aria-live="polite">{demo.caption}</p>
        </div>
      </div>

      <div className="stage-ctl">
        <button className="play" onClick={() => { setPlaying((v) => !v); setAuto(false); }} aria-pressed={playing}>
          {playing ? "Pause" : "Play"}
        </button>
        <label className="sr-only" htmlFor="scrub">Scrub the animation</label>
        <input id="scrub" className="scrub" type="range" min={0} max={1000} value={Math.round(t * 1000)}
          onChange={(e) => { setPlaying(false); setAuto(false); setT(Number(e.target.value) / 1000); }} />
      </div>
    </div>
  );
}
