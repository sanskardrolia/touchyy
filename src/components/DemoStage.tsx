"use client";

import { useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

type Edge = "left" | "right" | "top" | "bottom";
type DemoId = "brightness" | "volume" | "scroll" | "zoom" | "tabs" | "seek" | "desktops";
type GesturePhase = "idle" | "armed" | "active";

type Demo = {
  id: DemoId;
  label: string;
  edge: Edge;
  color: string;
  steps: number; // discrete steps across one slide; 0 = continuous
  caption: ReactNode;
};

const DEMOS: Demo[] = [
  { id: "brightness", label: "Brightness", edge: "left", color: "#ff9f0a", steps: 10, caption: <><b>Left edge, drag up.</b> Brightness rises in 5% steps with a haptic click.</> },
  { id: "volume", label: "Volume", edge: "bottom", color: "#30d158", steps: 10, caption: <><b>Bottom edge, drag right.</b> Volume rises in 5% steps on round numbers.</> },
  { id: "scroll", label: "Scroll", edge: "right", color: "#0a84ff", steps: 0, caption: <><b>Right edge, drag down.</b> Smoothly scrolls the window under your pointer.</> },
  { id: "zoom", label: "Zoom", edge: "right", color: "#f5bf00", steps: 6, caption: <><b>Right edge, drag up.</b> Sends <kbd>⌘</kbd> <kbd>+</kbd> / <kbd>⌘</kbd> <kbd>−</kbd> in steps.</> },
  { id: "tabs", label: "Tabs", edge: "bottom", color: "#32ade6", steps: 3, caption: <><b>Bottom edge, drag right.</b> Switches tabs with <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>]</kbd>.</> },
  { id: "seek", label: "Video seek", edge: "top", color: "#bf5af2", steps: 0, caption: <><b>Top edge, drag right.</b> Scrubs through video in browsers or players.</> },
  { id: "desktops", label: "Desktops", edge: "top", color: "#00bdae", steps: 2, caption: <><b>Top edge, drag right.</b> Moves between spaces with <kbd>⌃</kbd> <kbd>→</kbd>.</> },
];

const DEFAULT_DEMO_FOR_EDGE: Record<Edge, DemoId> = {
  left: "brightness",
  bottom: "volume",
  right: "scroll",
  top: "seek",
};

const PAD_W = 300;
const PAD_H = 200;
const ARM_WINDOW_MS = 950;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function fingerAt(edge: Edge, p: number, id: DemoId) {
  switch (edge) {
    case "left": return { x: 17, y: lerp(156, 44, p) };
    case "right": return id === "scroll" ? { x: PAD_W - 17, y: lerp(44, 156, p) } : { x: PAD_W - 17, y: lerp(156, 44, p) };
    case "bottom": return { x: lerp(64, 236, p), y: PAD_H - 17 };
    case "top": return { x: lerp(64, 236, p), y: 17 };
  }
}

function progressFromPoint(edge: Edge, id: DemoId, x: number, y: number): number {
  switch (edge) {
    case "left": return clamp((156 - y) / (156 - 44));
    case "right": return id === "scroll" ? clamp((y - 44) / (156 - 44)) : clamp((156 - y) / (156 - 44));
    case "bottom":
    case "top": return clamp((x - 64) / (236 - 64));
  }
}

function hitEdge(x: number, y: number): Edge | null {
  if (x <= 42) return "left";
  if (x >= PAD_W - 42) return "right";
  if (y <= 42) return "top";
  if (y >= PAD_H - 42) return "bottom";
  return null;
}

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
          <div style={{ position: "absolute", left: `${lerp(20, 70, p)}%`, top: "30%", width: "9cqw", height: "9cqw", borderRadius: "50%", background: "#fff3c4", transition: "left 80ms linear" }} />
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

/* ---------- Interactive Trackpad ---------- */

export default function DemoStage() {
  const [index, setIndex] = useState(0);
  const [p, setP] = useState(0.3);
  const [phase, setPhase] = useState<GesturePhase>("idle");
  const [requireDoubleTap, setRequireDoubleTap] = useState(true);
  const [hint, setHint] = useState<string>("Tap the highlighted edge twice, hold on the 2nd tap, and drag.");
  const [pulseKey, setPulseKey] = useState(0);

  const svgRef = useRef<SVGSVGElement>(null);
  const armTimer = useRef<number | null>(null);
  const lastTapTime = useRef(0);
  const isHolding = useRef(false);
  const lastStep = useRef(-1);

  const demo = DEMOS[index];
  const k = demo.steps ? Math.min(demo.steps, Math.floor(p * demo.steps + 1e-6)) : 0;

  const toPadCoords = (e: ReactPointerEvent<SVGSVGElement>) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return { x: PAD_W / 2, y: PAD_H / 2 };
    return {
      x: ((e.clientX - rect.left) / rect.width) * PAD_W,
      y: ((e.clientY - rect.top) / rect.height) * PAD_H,
    };
  };

  const clearArmTimer = () => {
    if (armTimer.current !== null) {
      window.clearTimeout(armTimer.current);
      armTimer.current = null;
    }
  };

  const engageDrag = (targetDemo: Demo, x: number, y: number) => {
    clearArmTimer();
    isHolding.current = true;
    setPhase("active");
    const nextP = progressFromPoint(targetDemo.edge, targetDemo.id, x, y);
    lastStep.current = targetDemo.steps ? Math.min(targetDemo.steps, Math.floor(nextP * targetDemo.steps + 1e-6)) : 0;
    setP(nextP);
    setPulseKey((v) => v + 1);
    setHint("Holding — drag along the edge!");
  };

  const handlePointerDown = (e: ReactPointerEvent<SVGSVGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const { x, y } = toPadCoords(e);
    const tappedEdge = hitEdge(x, y);

    let activeDemo = demo;
    if (tappedEdge && tappedEdge !== demo.edge) {
      const nextIdx = DEMOS.findIndex((d) => d.id === DEFAULT_DEMO_FOR_EDGE[tappedEdge]);
      if (nextIdx >= 0) {
        setIndex(nextIdx);
        activeDemo = DEMOS[nextIdx];
      }
    }

    if (!requireDoubleTap) {
      engageDrag(activeDemo, x, y);
      return;
    }

    const now = performance.now();
    if (phase === "armed" && now - lastTapTime.current <= ARM_WINDOW_MS) {
      engageDrag(activeDemo, x, y);
    } else {
      lastTapTime.current = now;
      clearArmTimer();
      setPhase("armed");
      setPulseKey((v) => v + 1);
      setHint("Armed! Tap again and hold to drag.");
      armTimer.current = window.setTimeout(() => {
        setPhase((cur) => (cur === "armed" ? "idle" : cur));
        setHint("Tap the highlighted edge twice, hold on the 2nd tap, and drag.");
      }, ARM_WINDOW_MS);
    }
  };

  const handlePointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (!isHolding.current) return;
    const { x, y } = toPadCoords(e);
    const nextP = progressFromPoint(demo.edge, demo.id, x, y);
    setP(nextP);

    if (demo.steps > 0) {
      const nextStep = Math.min(demo.steps, Math.floor(nextP * demo.steps + 1e-6));
      if (nextStep !== lastStep.current) {
        lastStep.current = nextStep;
        setPulseKey((v) => v + 1);
      }
    }
  };

  const handlePointerUp = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (isHolding.current) {
      isHolding.current = false;
      setPhase("idle");
      setHint(requireDoubleTap ? "Double-tap and hold any edge to drag again." : "Click and drag along the edge.");
    }
  };

  const choose = (i: number) => {
    clearArmTimer();
    isHolding.current = false;
    setIndex(i);
    setPhase("idle");
    setP(0.3);
    setHint(requireDoubleTap ? "Tap the highlighted edge twice, hold on the 2nd tap, and drag." : "Click and drag along the highlighted edge.");
  };

  const strip = (edge: Edge): CSSProperties & { x: number; y: number; w: number; h: number } =>
    edge === "left" ? { x: 8, y: 44, w: 18, h: 112 }
    : edge === "right" ? { x: PAD_W - 26, y: 44, w: 18, h: 112 }
    : edge === "top" ? { x: 64, y: 8, w: 172, h: 18 }
    : { x: 64, y: PAD_H - 26, w: 172, h: 18 };

  const f = fingerAt(demo.edge, p, demo.id);

  return (
    <div className="stage">
      <div className="demo-tabs" role="tablist" aria-label="Choose an action to test">
        {DEMOS.map((d, i) => (
          <button key={d.id} role="tab" id={`tab-${d.id}`} aria-selected={i === index} aria-controls="demo-panel" className="demo-tab" onClick={() => choose(i)}>
            {d.label}
          </button>
        ))}
      </div>

      <div className="stage-body" id="demo-panel" role="tabpanel" aria-labelledby={`tab-${demo.id}`}>
        <div className="screen" role="img" aria-label={`Interactive Mac screen preview for ${demo.label}.`}>
          <div className="wall" />
          <div className="mbar"><span>●</span><span>Finder</span><span style={{ fontWeight: 400 }}>File</span><span style={{ fontWeight: 400 }}>View</span><i>9:41</i></div>
          <ScreenContent id={demo.id} p={p} k={k} />
        </div>

        <div className="pad-wrap">
          <svg
            ref={svgRef}
            className={`pad-svg pad-interactive ${phase === "active" ? "is-active" : ""}`}
            viewBox={`0 0 ${PAD_W} ${PAD_H}`}
            role="application"
            aria-label={`Interactive trackpad for ${demo.label}. ${hint}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <rect x="1" y="1" width={PAD_W - 2} height={PAD_H - 2} rx="22" fill="#24252a" stroke={phase === "active" ? demo.color : "rgba(255,255,255,.16)"} strokeWidth="2" />
            {(["left", "right", "top", "bottom"] as Edge[]).map((e) => {
              const s = strip(e);
              const on = e === demo.edge;
              return (
                <rect
                  key={e}
                  x={s.x}
                  y={s.y}
                  width={s.w}
                  height={s.h}
                  rx={9}
                  fill={on ? demo.color : "rgba(255,255,255,.12)"}
                  opacity={on ? (phase === "idle" ? 0.8 : 1) : 0.7}
                  style={{ transition: "opacity 140ms" }}
                />
              );
            })}
            {pulseKey > 0 && (
              <circle
                key={pulseKey}
                cx={f.x}
                cy={f.y}
                r="14"
                fill="none"
                stroke={demo.color}
                strokeWidth="2.5"
                className="pad-pulse"
              />
            )}
            <g className="pad-dot" style={{ opacity: phase === "idle" ? 0.45 : 1, transition: "opacity 140ms" }}>
              <circle cx={f.x} cy={f.y} r={phase === "active" ? 14 : 11} fill={phase === "active" ? demo.color : "#f3f1ec"} stroke="#fff" strokeWidth="2" />
              <circle cx={f.x - 3} cy={f.y - 3} r="3" fill="#fff" opacity=".8" />
            </g>
          </svg>
          <p className="pad-caption" aria-live="polite">{demo.caption}</p>
        </div>
      </div>

      <div className="stage-ctl">
        <span className="stage-status">
          <i className={`status-dot ${phase}`} style={{ ["--c" as string]: demo.color }} />
          {hint}
        </span>
        <div className="stage-actions">
          <button
            type="button"
            className="play"
            aria-pressed={requireDoubleTap}
            onClick={() => {
              const next = !requireDoubleTap;
              setRequireDoubleTap(next);
              setPhase("idle");
              isHolding.current = false;
              setHint(next ? "Tap the highlighted edge twice, hold on the 2nd tap, and drag." : "Click and drag along the highlighted edge.");
            }}
          >
            Double-tap: {requireDoubleTap ? "On" : "Off"}
          </button>
          <button
            type="button"
            className="play"
            onClick={() => {
              setP(0.3);
              setPhase("idle");
              isHolding.current = false;
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
