"use client";
import { useEffect, useState } from "react";

type Edge = "left" | "right" | "top" | "bottom";
type ActionKey = "brightness" | "volume" | "scroll" | "hscroll" | "seek" | "zoom" | "tabs" | "desktops" | "none";

const ACTIONS: Record<ActionKey, { name: string; color: string }> = {
  brightness: { name: "Brightness", color: "#ff9f0a" },
  volume: { name: "Volume", color: "#30d158" },
  scroll: { name: "Smooth Scroll", color: "#0a84ff" },
  hscroll: { name: "Horizontal Scroll", color: "#5956d6" },
  seek: { name: "Video Seek", color: "#bf5af2" },
  zoom: { name: "Zoom", color: "#f5bf00" },
  tabs: { name: "Switch Tabs", color: "#32ade6" },
  desktops: { name: "Switch Desktops", color: "#00bdae" },
  none: { name: "None", color: "#8e8e93" },
};

type EdgeState = { action: ActionKey; width: number; sens: number; reverse: boolean };
const INITIAL: Record<Edge, EdgeState> = {
  left: { action: "brightness", width: 0.11, sens: 1, reverse: false },
  right: { action: "scroll", width: 0.11, sens: 1, reverse: false },
  bottom: { action: "volume", width: 0.14, sens: 1, reverse: false },
  top: { action: "seek", width: 0.14, sens: 1, reverse: false },
};
const EDGE_NAMES: Record<Edge, string> = { left: "Left", right: "Right", top: "Top", bottom: "Bottom" };

type Theme = "system" | "light" | "dark";

export default function SettingsMock() {
  const [edge, setEdge] = useState<Edge>("left");
  const [state, setState] = useState(INITIAL);
  const [theme, setTheme] = useState<Theme>("system");
  const [systemDark, setSystemDark] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => setSystemDark(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const effective = theme === "system" ? (systemDark ? "dark" : "light") : theme;
  const cur = state[edge];
  const patch = (p: Partial<EdgeState>) => setState((s) => ({ ...s, [edge]: { ...s[edge], ...p } }));

  const W = 300, H = 200;
  const zone = (e: Edge) => {
    const t = state[e].width;
    return e === "left" ? { x: 0, y: 0, w: W * t, h: H }
      : e === "right" ? { x: W - W * t, y: 0, w: W * t, h: H }
      : e === "top" ? { x: 0, y: 0, w: W, h: H * t }
      : { x: 0, y: H - H * t, w: W, h: H * t };
  };

  return (
    <div>
      <div className="mock" data-theme={effective}>
        <div className="mock-bar"><b /><b /><b /><span>touchyy Settings</span></div>
        <div className="mock-body">
          <div className="mock-left">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Trackpad with four edge zones. Zone size follows the width slider.">
              <defs><clipPath id="padclip"><rect width={W} height={H} rx="18" /></clipPath></defs>
              <rect width={W} height={H} rx="18" fill="var(--m-panel)" />
              <g clipPath="url(#padclip)">
                {(Object.keys(state) as Edge[]).map((e) => {
                  const z = zone(e);
                  const c = ACTIONS[state[e].action].color;
                  return (
                    <rect key={e} x={z.x} y={z.y} width={z.w} height={z.h} fill={c} fillOpacity={e === edge ? 0.38 : 0.2}
                      stroke={c} strokeOpacity={e === edge ? 1 : 0.4} strokeWidth={e === edge ? 2 : 1}
                      style={{ transition: "all 220ms cubic-bezier(.16,1,.3,1)", cursor: "pointer" }} onClick={() => setEdge(e)} />
                  );
                })}
              </g>
              <rect width={W} height={H} rx="18" fill="none" stroke="var(--m-line)" strokeWidth="2" />
              <text x={W / 2} y={H / 2 + 4} textAnchor="middle" fontSize="12" fill="var(--m-dim)">{EDGE_NAMES[edge]} edge: {ACTIONS[cur.action].name}</text>
            </svg>
            <div className="edge-pick" role="group" aria-label="Edge">
              {(Object.keys(EDGE_NAMES) as Edge[]).map((e) => (
                <button key={e} aria-pressed={e === edge} onClick={() => setEdge(e)}>{EDGE_NAMES[e]}</button>
              ))}
            </div>
          </div>

          <div className="mock-right">
            <h4>{EDGE_NAMES[edge]} edge</h4>
            <label>
              Action
              <select value={cur.action} onChange={(e) => patch({ action: e.target.value as ActionKey })}>
                {(Object.keys(ACTIONS) as ActionKey[]).map((a) => <option key={a} value={a}>{ACTIONS[a].name}</option>)}
              </select>
            </label>
            <label>
              <span>Zone width<span className="v">{(cur.width * 100).toFixed(1)}%</span></span>
              <input type="range" min={0.04} max={0.22} step={0.005} value={cur.width} onChange={(e) => patch({ width: Number(e.target.value) })} />
            </label>
            <label>
              <span>Sensitivity<span className="v">{cur.sens.toFixed(2)}×</span></span>
              <input type="range" min={0.25} max={2.5} step={0.05} value={cur.sens} onChange={(e) => patch({ sens: Number(e.target.value) })} />
            </label>
            <div className="row">
              <span>Reverse direction</span>
              <input type="checkbox" aria-label="Reverse direction" checked={cur.reverse} onChange={(e) => patch({ reverse: e.target.checked })} />
            </div>
          </div>
        </div>
      </div>

      <div className="mock-theme">
        <span className="dim">Theme in the app</span>
        <div className="seg" role="group" aria-label="Theme preview">
          {(["system", "light", "dark"] as Theme[]).map((t) => (
            <button key={t} aria-pressed={theme === t} onClick={() => setTheme(t)}>{t[0].toUpperCase() + t.slice(1)}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
