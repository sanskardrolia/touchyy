import Actions from "@/components/Actions";
import DemoStage from "@/components/DemoStage";
import { DownloadIcon, IconFingers, IconGear, IconKey, IconLock, IconOff, IconTap, Logo } from "@/components/Icons";
import HowItWorks from "@/components/HowItWorks";
import LevelSteps from "@/components/LevelSteps";
import Reveals from "@/components/Reveals";
import SettingsMock from "@/components/SettingsMock";
import ThemeToggle from "@/components/ThemeToggle";

const DMG = "https://github.com/sanskardrolia/touchyy/releases/latest/download/touchyy.dmg";

const FAQ: { q: string; a: React.ReactNode }[] = [
  { q: "Why do I tap twice?", a: <>So a stray touch near the edge never changes your volume. The first tap arms the edge, the second starts the slide. You can turn it off in Settings.</> },
  { q: "Will it fight with two-finger scrolling?", a: <>No. By default touchyy ignores any touch that has more than one finger down, so two-finger gestures work as they always did.</> },
  { q: "Does it work with a Magic Trackpad?", a: <>It’s built to. touchyy looks for trackpads when it starts and every few seconds after, so one that connects later is picked up.</> },
  { q: "Does it run on an Intel Mac?", a: <>Not yet. The installer is for Apple silicon Macs (M1 and later) running macOS 14 or newer.</> },
  { q: "Which apps do Zoom and Switch Tabs work in?", a: <>Any app that uses the standard shortcuts: <kbd>⌘</kbd> <kbd>+</kbd> and <kbd>⌘</kbd> <kbd>−</kbd> for zoom, <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>]</kbd> and <kbd>[</kbd> for tabs. If an app uses different ones, those actions do nothing there.</> },
  { q: "Why does macOS warn me when I open it?", a: <>touchyy isn’t notarized by Apple yet, so macOS asks you to confirm the first launch. Right-click the app, choose Open, then Open again. You only do this once.</> },
  { q: "How do I remove it?", a: <>Quit it from the menu bar icon, then drag touchyy from Applications to the Trash.</> },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="topbar" id="top">
        <div className="wrap">
          <a className="brand" href="#top"><Logo />touchyy</a>
          <nav className="nav" aria-label="Main">
            <a className="link" href="#how">How it works</a>
            <a className="link" href="#actions">Actions</a>
            <a className="link" href="#details">Details</a>
            <a className="link" href="#faq">FAQ</a>
            <ThemeToggle />
            <a className="btn small" href="#download">Download</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-h">
          <p className="kicker" data-reveal>A free menu bar app for Mac</p>
          <h1 id="hero-h" data-reveal style={{ ["--i" as string]: 1 }}>Use the edges of your trackpad.</h1>
          <p className="lede" data-reveal style={{ ["--i" as string]: 2 }}>
            Slide along an edge to change volume or brightness, scroll, zoom, switch tabs or skip through video.
          </p>
          <div className="hero-cta" data-reveal style={{ ["--i" as string]: 3 }}>
            <a className="btn big" href={DMG}><DownloadIcon />Download for Mac</a>
            <a className="btn big ghost" href="#demo">Try the demo</a>
          </div>
          <p className="hero-note" data-reveal style={{ ["--i" as string]: 4 }}>
            Free. Apple silicon, macOS 14 or later. First launch: <b>right-click the app, choose Open</b>, then Open again.
          </p>
        </section>

        <section className="wrap" id="demo" aria-label="Interactive demo" style={{ paddingBottom: "clamp(3.5rem, 8vw, 6rem)" }}>
          <div className="stage-card" data-reveal>
            <DemoStage />
          </div>
        </section>

        <section className="sec center" id="how" aria-labelledby="how-h">
          <div className="wrap">
            <p className="kicker">How it works</p>
            <h2 className="h2" id="how-h" data-reveal>Tap twice, then slide.</h2>
            <p className="lede" data-reveal style={{ ["--i" as string]: 1 }}>Each edge of the trackpad is its own control.</p>
            <div data-reveal style={{ ["--i" as string]: 2 }}><HowItWorks /></div>
          </div>
        </section>

        <section className="sec center" id="actions" aria-labelledby="actions-h">
          <div className="wrap">
            <p className="kicker">Actions</p>
            <h2 className="h2" id="actions-h" data-reveal>Twelve things an edge can do.</h2>
            <p className="lede" data-reveal style={{ ["--i" as string]: 1 }}>Give any edge any action. Left, right, top and bottom are set separately.</p>
            <Actions />
          </div>
        </section>

        <section className="sec" id="steps" aria-labelledby="steps-h">
          <div className="wrap split">
            <div className="stack">
              <p className="kicker">Levels</p>
              <h2 className="h2" id="steps-h" data-reveal>Whole steps, with a click.</h2>
              <p className="lede" data-reveal style={{ ["--i" as string]: 1 }}>
                Brightness and volume jump by 5% or 10% and always land on a round number. You feel a click on every step, so you can set a level without looking.
              </p>
              <p className="dim" data-reveal style={{ ["--i" as string]: 2 }}>The click needs a Force Touch trackpad, and you can turn it off.</p>
            </div>
            <div className="panel" data-reveal style={{ ["--i" as string]: 1 }}><LevelSteps /></div>
          </div>
        </section>

        <section className="sec" id="custom" aria-labelledby="custom-h">
          <div className="wrap split">
            <div data-reveal><SettingsMock /></div>
            <div className="stack">
              <p className="kicker">Settings</p>
              <h2 className="h2" id="custom-h" data-reveal>Make each edge yours.</h2>
              <p className="lede" data-reveal style={{ ["--i" as string]: 1 }}>
                Choose the action, the width of the zone and how sensitive it is. Reverse one edge, or all scrolling at once. Follow your Mac’s light or dark theme, or pick one.
              </p>
              <p className="dim" data-reveal style={{ ["--i" as string]: 2 }}>The window beside this text is a working preview. Change something.</p>
            </div>
          </div>
        </section>

        <section className="sec center" id="details" aria-labelledby="details-h">
          <div className="wrap">
            <p className="kicker">Details</p>
            <h2 className="h2" id="details-h" data-reveal>Careful with your touch</h2>
            <p className="lede" data-reveal style={{ ["--i" as string]: 1 }}>What it does, what it asks for, and what it doesn’t do.</p>
            <div className="cells">
              <div className="cell" data-reveal><IconTap /><h3>Tap twice to start</h3><p>The first tap arms the edge, so a stray touch never changes your volume. Turn it off in Settings.</p></div>
              <div className="cell" data-reveal style={{ ["--i" as string]: 1 }}><IconFingers /><h3>Two fingers still scroll</h3><p>touchyy ignores any touch with more than one finger down, so two-finger gestures work as they always did.</p></div>
              <div className="cell" data-reveal style={{ ["--i" as string]: 2 }}><IconKey /><h3>No permission for levels</h3><p>Brightness, volume, track skipping and Mission Control need no permissions.</p></div>
              <div className="cell" data-reveal><IconLock /><h3>Accessibility, once</h3><p>Scroll, zoom, tabs, desktops, undo and seek send key presses and scroll events, so macOS asks for access. touchyy uses it for nothing else.</p></div>
              <div className="cell" data-reveal style={{ ["--i" as string]: 1 }}><IconOff /><h3>No network</h3><p>touchyy doesn’t connect to the internet. There’s no account to make.</p></div>
              <div className="cell" data-reveal style={{ ["--i" as string]: 2 }}><IconGear /><h3>Private interfaces</h3><p>Reading the trackpad and setting brightness use macOS interfaces Apple doesn’t document. A macOS update can break them, and touchyy would need an update to match.</p></div>
            </div>
          </div>
        </section>

        <section className="sec" id="install" aria-labelledby="install-h">
          <div className="wrap split">
            <div className="stack">
              <p className="kicker">Install</p>
              <h2 className="h2" id="install-h" data-reveal>Installed in a minute.</h2>
              <dl className="facts" data-reveal style={{ ["--i" as string]: 1 }}>
                <div><dt>Mac</dt><dd>Apple silicon (M1 or later)</dd></div>
                <div><dt>macOS</dt><dd>14 Sonoma or later</dd></div>
                <div><dt>Trackpad</dt><dd>Built-in, or a Magic Trackpad</dd></div>
                <div><dt>Price</dt><dd>Free</dd></div>
              </dl>
            </div>
            <ol className="install-steps" data-reveal style={{ ["--i" as string]: 1 }}>
              <li><b>Download</b> touchyy.dmg from this page.</li>
              <li>Open it and <b>drag touchyy into Applications</b>.</li>
              <li>Open touchyy. macOS asks you to confirm, because the app isn’t notarized yet: <b>right-click it, choose Open</b>, then Open again.</li>
              <li>If you want scroll and the key actions, turn on <b>Accessibility</b> when touchyy asks.</li>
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

        <section className="sec final" id="download" aria-labelledby="download-h">
          <div className="wrap">
            <h2 className="h2" id="download-h" data-reveal>Free to download.</h2>
            <p className="lede" data-reveal style={{ ["--i" as string]: 1 }}>No payment, no account. For Apple silicon Macs with macOS 14 or later.</p>
            <div className="hero-cta" data-reveal style={{ ["--i" as string]: 2 }}>
              <a className="btn big" href={DMG}><DownloadIcon />Download touchyy.dmg</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <span>© 2026 touchyy</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
      <Reveals />
    </>
  );
}
