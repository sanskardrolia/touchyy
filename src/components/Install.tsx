"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

// Windows betas are pre-releases, which GitHub's /latest/ link skips: update this for each one.
const EXE = "https://github.com/sanskardrolia/touchyy/releases/download/windows-v0.9.1/touchyy-windows-setup.exe";

type OS = "mac" | "windows";
const noop = () => () => {};
const detect = (): OS => (location.hash === "#windows" || /Windows/.test(navigator.userAgent) ? "windows" : "mac");

/** Install guide with a Mac / Windows switch. Starts on the visitor's system; links to #windows open the Windows guide. */
export default function Install({ dmg, macButton, windowsIcon }: { dmg: string; macButton: React.ReactNode; windowsIcon: React.ReactNode }) {
  const detected = useSyncExternalStore<OS>(noop, detect, () => "mac");
  const [picked, setPicked] = useState<OS | null>(null);
  const os = picked ?? detected;

  useEffect(() => {
    const onHash = () => { if (location.hash === "#windows") setPicked("windows"); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const pick = (next: OS) => {
    setPicked(next);
    if (location.hash) history.replaceState(history.state, "", location.pathname);   // so a #windows link works again
  };

  return (
    <div className="sheet" id="windows" data-reveal>
      <div className="seg" role="group" aria-label="Your computer">
        <button type="button" aria-pressed={os === "mac"} onClick={() => pick("mac")}>Mac</button>
        <button type="button" aria-pressed={os === "windows"} onClick={() => pick("windows")}>Windows <small>beta</small></button>
      </div>
      {os === "mac" ? (
        <>
          <h2 className="h2" id="install-h">On your Mac in a minute.</h2>
          <p className="dim">Needs an Apple silicon Mac with macOS 14 or later. Works with the built-in trackpad and Magic Trackpad.</p>
          <ol className="install-steps">
            <li><b>Download</b> <a href={dmg}>touchyy.dmg</a> and open the disk image.</li>
            <li><b>Drag touchyy.app into Applications</b>, then open it from there.</li>
            <li>
              If macOS shows <b>“touchyy” Not Opened</b>, click <b>Done</b>, open{" "}
              <b>System Settings → Privacy &amp; Security</b> and click <b>Open Anyway</b>. Or run{" "}
              <code>xattr -cr /Applications/touchyy.app</code> in Terminal.
            </li>
            <li>Allow <b>Accessibility</b> if you use Scroll, Zoom, Tabs, Video Seek, Screenshot or Clipboard.</li>
          </ol>
          {macButton}
        </>
      ) : (
        <>
          <h2 className="h2" id="install-h">On your PC in a minute.</h2>
          <p className="dim">
            Needs 64-bit Windows 10 or 11 and a laptop with a Precision Touchpad. This is an early beta that hasn’t been tested on real laptops yet, so expect problems.
          </p>
          <ol className="install-steps">
            <li><b>Download</b> <a href={EXE}>touchyy-windows-setup.exe</a> and open it. It’s under 1 MB.</li>
            <li>If Windows shows <b>Windows protected your PC</b>, click <b>More info</b>, then <b>Run anyway</b>. The beta isn’t code-signed yet.</li>
            <li><b>Follow the installer.</b> It installs for your account only and doesn’t need an administrator.</li>
            <li>Find touchyy in the <b>system tray</b>, by the clock. Click the icon to choose what each edge does.</li>
          </ol>
          <a className="btn-tile" href={EXE}><i>{windowsIcon}</i>Download for Windows</a>
        </>
      )}
    </div>
  );
}
