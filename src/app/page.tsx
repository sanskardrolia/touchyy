import Actions from "@/components/Actions";
import DemoStage from "@/components/DemoStage";
import EdgeArt from "@/components/EdgeArt";
import FootWord from "@/components/FootWord";
import ForgetKeys from "@/components/ForgetKeys";
import HeroPad from "@/components/HeroPad";
import { AppleIcon, ArrowIcon, Logo } from "@/components/Icons";
import Reveals from "@/components/Reveals";
import Silk from "@/components/Silk";
import ThemeToggle from "@/components/ThemeToggle";
import TopSections from "@/components/TopSections";

const DMG = "https://github.com/sanskardrolia/touchyy/releases/latest/download/touchyy.dmg";
const RELEASES = "https://github.com/sanskardrolia/touchyy/releases";
const LINKEDIN = "https://www.linkedin.com/in/sanskardrolia";

const STEPS = [
  { title: "Tap", line: "Touch any edge once.", body: "This arms the edge. A stray touch on its own never changes anything." },
  { title: "Tap again", line: "Keep your finger down.", body: "You feel a click from the trackpad, so you know the edge is yours." },
  { title: "Slide", line: "Move along the edge.", body: "Volume and brightness move in 5% or 10% steps, with a click for each one." },
] as const;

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
    q: "How do I turn on the three top sections?",
    a: <>Open <b>Settings → Edges → Top</b> and set <b>Use as</b> to <b>3 Sections</b>. The top edge stays a slider until you do.</>,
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

const DownloadButton = ({ href = DMG, label = "Download for Mac" }: { href?: string; label?: string }) => (
  <a className="btn-tile" href={href}><i><AppleIcon /></i>{label}</a>
);

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav-pill" id="top">
        <a className="brand" href="#top"><Logo />touchyy</a>
        <nav aria-label="Main">
          <a className="link" href="#how">How it works</a>
          <a className="link" href="#install">Install</a>
          <a className="link" href="#faq">FAQ</a>
          <ThemeToggle />
          <a className="btn-gloss" href={DMG}>Download<i><ArrowIcon /></i></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-h">
          <div className="hero-bg" aria-hidden="true">
            <div><div className="wash"><i /><i /><i /><i /></div><Silk /></div>
          </div>
          <div className="wrap">
            <p className="hero-tag" data-reveal>
              Free for a limited time
            </p>
            <h1 id="hero-h" data-reveal style={{ ["--i" as string]: 1 }}>Use the edges of your trackpad.</h1>
            <p className="lede" data-reveal style={{ ["--i" as string]: 2 }}>
              Slide along an edge to change volume and brightness, scroll, zoom or skip through video.
            </p>
            <div className="hero-cta" data-reveal style={{ ["--i" as string]: 3 }}>
              <DownloadButton href="#install" />
              <a className="btn-soft" href="#demo">Try it here</a>
            </div>
          </div>
          <HeroPad />
        </section>

        <section className="sec" id="how" aria-labelledby="how-h">
          <div className="wrap">
            <h2 className="h2 big center" id="how-h" data-reveal><u>Tap</u>, <u>tap again</u>, <u>slide</u>.</h2>
            <ol className="step-cards">
              {STEPS.map((s, i) => (
                <li key={s.title} data-reveal style={{ ["--i" as string]: i }}>
                  <h3>{s.title}</h3>
                  <b>{s.line}</b>
                  <p>{s.body}</p>
                  <EdgeArt step={(i + 1) as 1 | 2 | 3} />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec" id="demo" aria-labelledby="demo-h">
          <div className="wrap center">
            <h2 className="h2" id="demo-h" data-reveal>Try it <span>right here.</span></h2>
            <p className="lede" data-reveal>Pick an action, then use the drawn trackpad.</p>
            <div className="glow-frame" data-reveal><div className="stage-card"><DemoStage /></div></div>
          </div>
        </section>

        <section className="sec" id="sections" aria-labelledby="sections-h">
          <div className="wrap"><TopSections /></div>
        </section>

        <section className="sec" id="actions" aria-labelledby="actions-h">
          <div className="wrap center">
            <h2 className="h2" id="actions-h" data-reveal>Four edges. <span>You choose what they do.</span></h2>
            <ForgetKeys />
            <Actions />
          </div>
        </section>

        <section className="sec washed" id="install" aria-labelledby="install-h">
          <div className="wash" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="wrap">
            <div className="sheet" data-reveal>
              <h2 className="h2" id="install-h">On your Mac in a minute.</h2>
              <p className="dim">Needs an Apple silicon Mac with macOS 14 or later. Works with the built-in trackpad and Magic Trackpad.</p>
              <ol className="install-steps">
                <li><b>Download</b> <a href={DMG}>touchyy.dmg</a> and open the disk image.</li>
                <li><b>Drag touchyy.app into Applications</b>, then open it from there.</li>
                <li>
                  If macOS shows <b>“touchyy” Not Opened</b>, click <b>Done</b>, open{" "}
                  <b>System Settings → Privacy &amp; Security</b> and click <b>Open Anyway</b>. Or run{" "}
                  <code>xattr -cr /Applications/touchyy.app</code> in Terminal.
                </li>
                <li>Allow <b>Accessibility</b> if you use Scroll, Zoom, Tabs, Video Seek, Screenshot or Clipboard.</li>
              </ol>
              <DownloadButton label="Download touchyy.dmg" />
            </div>
          </div>
        </section>

        <section className="sec" id="faq" aria-labelledby="faq-h">
          <div className="wrap faq-grid">
            <h2 className="h2" id="faq-h" data-reveal>Questions, <span>answered.</span></h2>
            <div className="faq" data-reveal>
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
        <div className="foot-call">
          <h2 className="h2">Keep your hand <span>on the trackpad.</span></h2>
          <DownloadButton />
        </div>
        <div className="foot-panels">
          <div>
            <p>Made with love by</p>
            <a className="foot-big" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Sanskar Drolia<ArrowIcon /></a>
          </div>
          <nav aria-label="Footer">
            <p>Menu</p>
            <a href="#how">How it works</a>
            <a href="#install">Install</a>
            <a href="#demo">Demo</a>
            <a href="#faq">FAQ</a>
            <a href={RELEASES} target="_blank" rel="noopener noreferrer">Releases</a>
            <a href="#top">Back to top</a>
          </nav>
        </div>
        <FootWord />
      </footer>
      <Reveals />
    </>
  );
}
