/** Three beats, one loop: tap, tap again, slide. The captions light up in time with the finger. */
export default function HowItWorks() {
  return (
    <div className="how-grid">
      <svg className="how-art" viewBox="0 0 300 200" role="img" aria-label="A finger taps the left edge of a trackpad twice, then slides up along it.">
        <rect x="1" y="1" width="298" height="198" rx="22" fill="#f7f6f3" stroke="#16171a" strokeOpacity=".16" strokeWidth="2" />
        <rect x="14" y="50" width="32" height="100" rx="16" fill="#16171a" fillOpacity=".07" />
        <rect x="14" y="50" width="32" height="100" rx="16" fill="#ff9f0a" fillOpacity=".9" />
        <rect x="254" y="50" width="32" height="100" rx="16" fill="#16171a" fillOpacity=".07" />
        <rect x="70" y="14" width="160" height="32" rx="16" fill="#16171a" fillOpacity=".07" />
        <rect x="70" y="154" width="160" height="32" rx="16" fill="#16171a" fillOpacity=".07" />
        <g transform="translate(30 150)">
          <g className="how-finger">
            <circle className="how-pulse" r="22" fill="none" stroke="#16171a" strokeWidth="2" />
            <g className="how-touch">
              <circle r="15" fill="#16171a" />
              <circle cx="-4" cy="-4" r="4" fill="#fff" fillOpacity=".3" />
            </g>
          </g>
        </g>
      </svg>
      <div>
        <ol className="how-steps" aria-label="How to use an edge">
          <li>Tap an edge.</li>
          <li>Tap it again.</li>
          <li>Slide along it.</li>
        </ol>
        <p className="how-note dim">
          The first tap arms the edge, so a stray touch never changes your volume. If you’d rather skip it, turn off “Tap twice to start” in Settings.
        </p>
      </div>
    </div>
  );
}
