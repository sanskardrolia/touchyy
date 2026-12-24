import Actions from "@/components/Actions";
import DemoStage from "@/components/DemoStage";
import HeroTrackpad from "@/components/HeroTrackpad";
import HowItWorks from "@/components/HowItWorks";
import LevelSteps from "@/components/LevelSteps";
import DownloadCard from "@/components/DownloadCard";
import Reveals from "@/components/Reveals";
import SettingsMock from "@/components/SettingsMock";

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

      <div className="hero-bg" id="top">
        <section className="ts-exploded">
          <nav className="menu" data-ts-menu="Menu">
            <a href="#top" rel="home">touchyy</a>
            <a href="#demo">Demo</a>
            <a href="#actions">Actions</a>
            <a href="#faq">FAQ</a>
            <a href="#download" data-ts-keep>Download free</a>
          </nav>
          <h1 className="title">Use the edges of your trackpad.</h1>
          <div className="work"><HeroTrackpad /></div>
          <p className="context">
            touchyy is a Mac menu bar app. Slide along an edge to change volume or brightness, scroll, zoom, switch tabs or skip through video.
          </p>
          <div className="action"><a className="ts-button" href="#download">Download free</a></div>
        </section>
      </div>

      <main id="main">
        <section className="sec" id="how" aria-labelledby="how-h">
          <div className="wrap">
            <h2 className="h2" id="how-h" data-reveal>Tap twice, then slide.</h2>
            <p className="lede dim" data-reveal style={{ ["--i" as string]: 1 }}>Each edge of the trackpad is its own control.</p>
            <div data-reveal style={{ ["--i" as string]: 2 }}><HowItWorks /></div>
          </div>
        </section>

        <section className="sec night" id="demo" aria-labelledby="demo-h">
          <div className="wrap">
            <div className="stage-head">
              <h2 className="h2" id="demo-h" data-reveal>Try the edges.</h2>
              <p className="lede" data-reveal style={{ ["--i" as string]: 1 }}>Pick an action. The finger on the trackpad is doing what yours would.</p>
            </div>
            <DemoStage />
          </div>
        </section>

        <section className="sec" id="actions" aria-labelledby="actions-h">
          <div className="wrap">
            <h2 className="h2" id="actions-h" data-reveal>Twelve things an edge can do.</h2>
            <p className="lede dim" data-reveal style={{ ["--i" as string]: 1 }}>Give any edge any action. Left, right, top and bottom are set separately.</p>
            <Actions />
          </div>
        </section>

        <section className="sec" id="steps" aria-labelledby="steps-h" style={{ background: "var(--paper-2)" }}>
          <div className="wrap split">
            <div className="stack">
              <h2 className="h2" id="steps-h" data-reveal>Whole steps, with a click.</h2>
              <p className="lede dim" data-reveal style={{ ["--i" as string]: 1 }}>
                Brightness and volume jump by 5% or 10% and always land on a round number. You feel a click on every step, so you can set a level without looking.
              </p>
              <p className="dim" data-reveal style={{ ["--i" as string]: 2 }}>The click needs a Force Touch trackpad, and you can turn it off.</p>
            </div>
            <div data-reveal style={{ ["--i" as string]: 1 }}><LevelSteps /></div>
          </div>
        </section>

        <section className="sec" id="custom" aria-labelledby="custom-h">
          <div className="wrap split flip">
            <div data-reveal><SettingsMock /></div>
            <div className="stack">
              <h2 className="h2" id="custom-h" data-reveal>Make each edge yours.</h2>
              <p className="lede dim" data-reveal style={{ ["--i" as string]: 1 }}>
                Choose the action, the width of the zone and how sensitive it is. Reverse one edge, or all scrolling at once. Follow your Mac’s light or dark theme, or pick one.
              </p>
              <p className="dim" data-reveal style={{ ["--i" as string]: 2 }}>The window beside this text is a working preview. Change something.</p>
            </div>
          </div>
        </section>

        <section className="sec" id="access" aria-labelledby="access-h" style={{ background: "var(--paper-2)" }}>
          <div className="wrap split">
            <h2 className="h2" id="access-h" data-reveal>What it asks for.</h2>
            <dl className="facts" data-reveal style={{ ["--i" as string]: 1 }}>
              <div><dt>Nothing, for levels</dt><dd>Brightness, volume, track skipping and Mission Control need no permissions.</dd></div>
              <div><dt>Accessibility, once</dt><dd>Scroll, zoom, tabs, desktops, undo and seek send key presses and scroll events, so macOS asks for Accessibility access. touchyy uses it for nothing else.</dd></div>
              <div><dt>No network</dt><dd>touchyy doesn’t connect to the internet. There’s no account to make.</dd></div>
              <div><dt>Private interfaces</dt><dd>Reading the trackpad and setting brightness use macOS interfaces that Apple doesn’t document. A macOS update can break them, and touchyy would need an update to match.</dd></div>
            </dl>
          </div>
        </section>

        <section className="sec" id="install" aria-labelledby="install-h">
          <div className="wrap split">
            <h2 className="h2" id="install-h" data-reveal>Installed in a minute.</h2>
            <div className="stack">
              <ol className="install-steps" data-reveal style={{ ["--i" as string]: 1 }}>
                <li>Download <b>touchyy.dmg</b> from this page.</li>
                <li>Open it and drag touchyy into Applications.</li>
                <li>Open touchyy. macOS asks you to confirm, because the app isn’t notarized yet: right-click it, choose Open, then Open again.</li>
                <li>If you want scroll and the key actions, turn on Accessibility when touchyy asks.</li>
              </ol>
              <dl className="facts" data-reveal style={{ ["--i" as string]: 2, marginTop: "2rem" }}>
                <div><dt>Mac</dt><dd>Apple silicon (M1 or later)</dd></div>
                <div><dt>macOS</dt><dd>14 Sonoma or later</dd></div>
                <div><dt>Trackpad</dt><dd>Built-in, or a Magic Trackpad</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="sec" id="download" aria-labelledby="download-h" style={{ background: "var(--paper-2)" }}>
          <div className="wrap split">
            <div className="stack">
              <h2 className="h2" id="download-h" data-reveal>Free to download.</h2>
              <ul className="includes" data-reveal style={{ ["--i" as string]: 1 }}>
                <li>No payment, no account</li>
                <li>All twelve actions</li>
                <li>Light and dark themes</li>
                <li>The installer for Apple silicon Macs</li>
              </ul>
            </div>
            <div data-reveal style={{ ["--i" as string]: 1 }}><DownloadCard /></div>
          </div>
        </section>

        <section className="sec" id="faq" aria-labelledby="faq-h">
          <div className="wrap split">
            <h2 className="h2" id="faq-h" data-reveal>Questions.</h2>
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
          <span>© 2026 touchyy</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
      <Reveals />
    </>
  );
}
