import DemoStage from "@/components/DemoStage";
import { AppleIcon, DownloadIcon, Logo } from "@/components/Icons";
import Reveals from "@/components/Reveals";
import ThemeToggle from "@/components/ThemeToggle";

const DMG = "https://github.com/sanskardrolia/touchyy/releases/latest/download/touchyy.dmg";
const LINKEDIN = "https://www.linkedin.com/in/sanskardrolia";

const HERO_FEATURES = [
  "Volume & Brightness",
  "Smooth Scroll",
  "Video Seek & Tracks",
  "Zoom, Tabs & Desktops",
  "Haptic Clicks",
  "Auto-Updates",
];

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "Why does macOS say “touchyy” Not Opened?",
    a: (
      <>
        touchyy isn’t notarized by Apple yet. Click <b>Done</b>, open{" "}
        <b>System Settings → Privacy &amp; Security</b>, scroll to Security and click <b>Open Anyway</b> — or run{" "}
        <code>xattr -cr /Applications/touchyy.app</code> in Terminal. You only do this once.
      </>
    ),
  },
  {
    q: "Why do I tap twice before sliding?",
    a: <>So a stray touch near the edge never changes your volume. The first tap arms the edge, the second starts the slide. You can turn it off in Settings.</>,
  },
  {
    q: "Will it interfere with two-finger scrolling?",
    a: <>No. By default touchyy ignores any touch with more than one finger down, so two-finger gestures work as usual.</>,
  },
  {
    q: "Does it work with a Magic Trackpad?",
    a: <>Yes. touchyy detects both built-in MacBook trackpads and external Magic Trackpads, including ones connected later.</>,
  },
  {
    q: "How do updates work?",
    a: <>touchyy checks for new releases automatically (or from the menu bar), downloads the latest DMG, updates the app, and removes the installer file.</>,
  },
  {
    q: "How do I uninstall it?",
    a: <>Quit touchyy from the menu bar, then drag it from Applications to the Trash.</>,
  },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="topbar" id="top">
        <div className="wrap">
          <a className="brand" href="#top"><Logo />touchyy</a>
          <nav className="nav" aria-label="Main">
            <a className="link" href="#install">Install</a>
            <a className="link" href="#faq">FAQ</a>
            <ThemeToggle />
            <a className="btn small" href={DMG}>Download</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-h">
          <p className="kicker hero-kicker" data-reveal>
            <AppleIcon />
            <span>Free Mac menu bar app · Apple silicon · macOS 14+</span>
          </p>
          <h1 id="hero-h" data-reveal style={{ ["--i" as string]: 1 }}>Use the edges of your trackpad.</h1>
          <p className="lede" data-reveal style={{ ["--i" as string]: 2 }}>
            Tap twice and slide any edge to adjust volume, brightness, scroll, zoom, or video.
          </p>
          <ul className="hero-pills" data-reveal style={{ ["--i" as string]: 3 }} aria-label="Key capabilities">
            {HERO_FEATURES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="hero-cta" data-reveal style={{ ["--i" as string]: 4 }}>
            <a className="btn big" href={DMG}><AppleIcon />Download for Mac</a>
            <a className="btn big ghost" href="#install"><DownloadIcon />How to install</a>
          </div>

          <div className="stage-card hero-stage" id="demo" data-reveal style={{ ["--i" as string]: 5 }}>
            <DemoStage />
          </div>

          <p className="hero-promo" data-reveal style={{ ["--i" as string]: 6 }}>
            <span className="promo-badge">FREE FOR A LIMITED TIME</span>
            <span>Download now.</span>
          </p>
        </section>

        <section className="sec" id="install" aria-labelledby="install-h">
          <div className="wrap split">
            <div className="stack">
              <p className="kicker">How to download &amp; install</p>
              <h2 className="h2" id="install-h" data-reveal>On your Mac in a minute.</h2>
              <dl className="facts" data-reveal style={{ ["--i" as string]: 1 }}>
                <div><dt>Mac</dt><dd>Apple silicon (M1 or later)</dd></div>
                <div><dt>macOS</dt><dd>14 Sonoma or later</dd></div>
                <div><dt>Trackpad</dt><dd>Built-in or Magic Trackpad</dd></div>
                <div><dt>Price</dt><dd>Free for a limited time</dd></div>
              </dl>
            </div>
            <ol className="install-steps" data-reveal style={{ ["--i" as string]: 1 }}>
              <li>
                <b>Download</b> <a href={DMG}>touchyy.dmg</a> and open the disk image.
              </li>
              <li>
                <b>Drag touchyy.app into Applications</b>, then open it from Applications.
              </li>
              <li>
                If macOS shows <b>“touchyy” Not Opened</b>: click <b>Done</b>, open{" "}
                <b>System Settings → Privacy &amp; Security</b>, and click <b>Open Anyway</b> (or run{" "}
                <code>xattr -cr /Applications/touchyy.app</code> in Terminal).
              </li>
              <li>
                Allow <b>Accessibility</b> when prompted if you use Scroll, Zoom, Tabs, or Video Seek.
              </li>
            </ol>
          </div>
        </section>

        <section className="sec center" id="faq" aria-labelledby="faq-h">
          <div className="wrap">
            <p className="kicker">FAQ</p>
            <h2 className="h2" id="faq-h" data-reveal>Questions</h2>
            <div className="faq" data-reveal style={{ ["--i" as string]: 1 }}>
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <span>
            Made with love by{" "}
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              Sanskar Drolia
            </a>{" "}
            ·{" "}
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/sanskardrolia
            </a>
          </span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
      <div className="sticky-cta" role="region" aria-label="Download touchyy">
        <div className="sticky-cta-inner">
          <span className="sticky-cta-text">
            <AppleIcon />
            <span><b>touchyy</b> · Free for a limited time</span>
          </span>
          <a className="btn small" href={DMG}><DownloadIcon />Download for Mac</a>
        </div>
      </div>
      <Reveals />
    </>
  );
}
