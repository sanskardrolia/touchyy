/** Small trackpad drawings for the tap, tap again, slide cards. */
export default function EdgeArt({ step }: { step: 1 | 2 | 3 }) {
  return (
    <svg className={`edge-art step-${step}`} viewBox="0 0 280 170" aria-hidden="true">
      <rect x="46" y="16" width="188" height="138" rx="18" className="ea-pad" />
      <rect x="56" y="44" width="16" height="82" rx="8" className={step === 1 ? "ea-strip" : "ea-strip on"} />
      <rect x="208" y="44" width="16" height="82" rx="8" className="ea-strip" />
      <rect x="92" y="26" width="96" height="14" rx="7" className="ea-strip" />
      <rect x="92" y="130" width="96" height="14" rx="7" className="ea-strip" />
      {step === 3 && <path d="M64 116V60" className="ea-trail" />}
      <g transform={`translate(64 ${step === 3 ? 58 : 104})`}>
        {step !== 3 && <circle r="13" className="ea-ring" />}
        {step === 2 && <circle r="13" className="ea-ring late" />}
        <circle r="11" className="ea-dot" />
      </g>
    </svg>
  );
}
