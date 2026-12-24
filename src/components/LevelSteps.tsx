"use client";
import { useId, useState, type CSSProperties } from "react";

/** Try the stepping: drag, and the value only lands on round numbers. */
export default function LevelSteps() {
  const [step, setStep] = useState<5 | 10>(5);
  const [value, setValue] = useState(45);
  const [tick, setTick] = useState(0);
  const id = useId();

  const onChange = (v: number) => {
    if (v !== value) {
      setValue(v);
      setTick((n) => n + 1);
    }
  };
  const pickStep = (s: 5 | 10) => {
    setStep(s);
    setValue((v) => Math.round(v / s) * s);
  };

  return (
    <div className="levels">
      <div className="level-readout" aria-hidden="true">
        <output htmlFor={id}>
          {value}
          <span key={tick} className={`click-ring${tick ? " go" : ""}`} />
        </output>
        <span className="unit">%</span>
      </div>

      <div className="meter" style={{ "--step": `calc((100% - 16px) * ${step / 100})` } as CSSProperties}>
        <label className="sr-only" htmlFor={id}>Brightness, in steps of {step} percent</label>
        <input id={id} type="range" min={0} max={100} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
        <div className="ticks" aria-hidden="true">
          {[0, 25, 50, 75, 100].map((n) => <span key={n}><em>{n}</em></span>)}
        </div>
      </div>

      <div className="seg" role="group" aria-label="Step size">
        <button aria-pressed={step === 5} onClick={() => pickStep(5)}>5% steps</button>
        <button aria-pressed={step === 10} onClick={() => pickStep(10)}>10% steps</button>
      </div>
    </div>
  );
}
