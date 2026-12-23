// ── "Your window": where a window program's JFrame appears on the page ──
// useJavaWindow(gui): { slot, show(), live, reset() }.
//   show()   moves the one Java display (javaWindow.js) into this box: call it before ▶ Run.
//   live     what the program's listeners have printed since main ended (guiFix.js): the
//            OUTPUT box shows it after the run's own output.
// Pictures of windows in a lesson are drawn by FakeWindow: plain HTML, no Java.

import { useCallback, useEffect, useRef, useState } from "react";
import { T, MONO } from "./theme.js";
import { attachDisplay, detachDisplay, displayIn, onDisplayMoved, DISPLAY_W, DISPLAY_H } from "./javaWindow.js";
import { readLiveOutput } from "./javaRunner.js";

const POLL_MS = 500;

export function useJavaWindow(gui) {
  const slot = useRef(null);
  const [here, setHere] = useState(false);
  const [live, setLive] = useState("");
  const [watching, setWatching] = useState(false);
  useEffect(() => {
    if (!gui) return undefined;
    const el = slot.current;
    const off = onDisplayMoved(() => setHere(displayIn(el)));
    return () => { off(); detachDisplay(el); };
  }, [gui]);
  useEffect(() => {
    if (!gui || !here || !watching) return undefined;
    let on = true, timer = null;
    const look = async () => {
      if (document.visibilityState === "visible") { const t = await readLiveOutput(); if (on) setLive(t); }
      if (on) timer = setTimeout(look, POLL_MS);
    };
    timer = setTimeout(look, POLL_MS);
    return () => { on = false; clearTimeout(timer); };
  }, [gui, here, watching]);
  const show = useCallback(async () => { if (gui) await attachDisplay(slot.current); }, [gui]);
  // watch(true) after a run (its window is open), watch(false) before the next one.
  const watch = useCallback((yes) => { setLive(""); setWatching(yes); }, []);
  return { slot, here, live, show, watch };
}

export function WindowBox({ win }) {
  return (
    <div style={{ marginTop: 12 }}>
      <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: 1.2, color: T.bronze, marginBottom: 4 }}>YOUR WINDOW (PRESS ▶ RUN, THEN USE IT HERE)</div>
      <div style={{ border: `1.5px solid ${T.borderStrong}`, borderRadius: 10, overflowX: "auto", overflowY: "hidden", background: "#eee", maxWidth: DISPLAY_W + 3, height: win.here ? DISPLAY_H + 16 : "auto" }}>
        {!win.here && <div style={{ padding: "16px 14px", fontSize: 13.5, color: T.slate }}>🪟 Your window opens here. The first window takes several seconds.</div>}
        <div ref={win.slot} data-java-window />
      </div>
    </div>
  );
}

// A drawn window: a title bar and whatever the lesson puts inside.
export function FakeWindow({ title, width = 300, height, children, caption, style }) {
  return (
    <figure style={{ margin: 0, maxWidth: "100%" }}>
      <div style={{ width, maxWidth: "100%", border: "1px solid #555", background: "#eee", boxShadow: "0 3px 10px rgba(22,41,74,.18)", fontFamily: "Arial, Helvetica, sans-serif", color: "#222" }}>
        <div style={{ background: "#5B9BD5", color: "#fff", fontSize: 13, padding: "3px 6px", display: "flex", justifyContent: "space-between" }}><span>{title}</span><span aria-hidden="true">□ ×</span></div>
        <div style={{ height, position: "relative", overflow: "hidden", ...style }}>{children}</div>
      </div>
      {caption && <figcaption style={{ fontSize: 12.5, color: T.muted, marginTop: 4 }}>{caption}</figcaption>}
    </figure>
  );
}
const swingBtn = { background: "linear-gradient(#fff, #C9DBEE)", border: "1px solid #7A8A99", fontSize: 13, fontWeight: 700, color: "#333", padding: "4px 14px", fontFamily: "Arial, Helvetica, sans-serif", textAlign: "center" };
export const FakeButton = ({ children, style, ...rest }) => <div style={{ ...swingBtn, ...style }} {...rest}>{children}</div>;
