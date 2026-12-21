// ── Proctoring for class tests (TestShell.jsx; Aishu, 2026-12-21) ──
// A class test runs in full screen. Leaving the test page (another tab, window
// or app, closing the tab, a reload) gives a warning. WARNINGS warnings are
// allowed; the next time the student leaves, the test is submitted with the
// answers given so far ("pushed out").
//
// An absence counts only when it lasts longer than GRACE_MS, so a Windows
// notification or a stray click costs nothing. THE GRACE IS A SECRET: no text
// on screen may mention it, its length, or that any grace exists.
//
// Leaving full screen while staying on the page is not a warning: the questions
// are hidden behind a "Continue in full screen" screen until the student goes
// back. Where the browser has no full screen (iPhone) or refuses it, the test
// runs without it. Assignments (AssignmentShell.jsx, done at home) do NOT use
// this: they only count leaves (effort.js).
//
// State `p`, kept on the device under "<test key>:watch" so a reload keeps it:
//   w        warnings counted (w > WARNINGS: pushed out)
//   ack      warnings the student has seen (the warning screen shows while w > ack)
//   seen     last time the student was on the page (heartbeat)
//   out      start of the current absence, or null while on the page
//   counted  the current absence has already been counted
//   log      times of the warnings (ms)

import { useEffect, useRef, useState } from "react";

export const GRACE_MS = 3000;
export const WARNINGS = 3;

export const fresh = () => ({ w: 0, ack: 0, seen: null, out: null, counted: false, log: [] });

// ── Pure steps (tools/test-proctor.mjs) ──
export function away(p, t) { return p.out != null ? p : { ...p, out: t, counted: false }; }
export function check(p, t) {
  if (p.out == null || p.counted || t - p.out <= GRACE_MS) return p;
  return { ...p, w: p.w + 1, counted: true, log: [...p.log, t] };
}
export function back(p, t) { const q = check(p, t); return { ...q, out: null, counted: false, seen: t }; }
export function heartbeat(p, t) { return p.out != null ? check(p, t) : { ...p, seen: t }; }
// The page opens on a test already started: the time since it was last seen is an absence
// (the tab was closed, the browser crashed or the computer slept).
export function opened(p, t) {
  if (p.out == null && p.seen != null) p = { ...p, out: p.seen, counted: false };
  return back(p, t);
}
export const pushedOut = (p) => p.w > WARNINGS;

const read = (k) => { try { return { ...fresh(), ...JSON.parse(localStorage.getItem(k) || "null") }; } catch { return fresh(); } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } };
const present = () => document.visibilityState === "visible" && document.hasFocus();
const fsAvailable = () => typeof document !== "undefined" && !!document.fullscreenEnabled && !!document.documentElement.requestFullscreen;

// active: the test is running. onWarn(n): a new warning was counted. onOut(): pushed out
// (called once; never for a teacher account, whose try only shows what would happen).
export function useProctor({ storeKey, active, teacher, onWarn, onOut }) {
  const [p, setP] = useState(() => read(storeKey));
  const pRef = useRef(p);
  const [keyNow, setKeyNow] = useState(storeKey);
  if (keyNow !== storeKey) { setKeyNow(storeKey); const q = read(storeKey); pRef.current = q; setP(q); }
  const cb = useRef({ onWarn, onOut, teacher });
  cb.current = { onWarn, onOut, teacher };
  const outDone = useRef(false);

  const update = (fn) => {
    const prev = pRef.current, next = fn(prev);
    if (next === prev) return;
    pRef.current = next; write(storeKey, next); setP(next);
    if (next.w > prev.w) {
      cb.current.onWarn?.(next.w, next);
      if (pushedOut(next) && !cb.current.teacher && !outDone.current) { outDone.current = true; cb.current.onOut?.(next); }
    }
  };

  // ── Full screen ──
  const [isFs, setIsFs] = useState(() => typeof document !== "undefined" && !!document.fullscreenElement);
  const [fsRefused, setFsRefused] = useState(false);
  useEffect(() => {
    const f = () => setIsFs(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", f);
    return () => document.removeEventListener("fullscreenchange", f);
  }, []);
  const enterFs = () => {
    if (!fsAvailable() || document.fullscreenElement) return;
    try { Promise.resolve(document.documentElement.requestFullscreen()).catch(() => setFsRefused(true)); } catch { setFsRefused(true); }
    // A browser that neither enters full screen nor refuses (an embedded view) must not trap the student.
    setTimeout(() => { if (!document.fullscreenElement) setFsRefused(true); }, 2500);
  };
  // The test is over: leave full screen.
  useEffect(() => {
    if (!active && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
  }, [active]);

  // ── Watching the page ──
  useEffect(() => {
    if (!active) return undefined;
    outDone.current = pushedOut(pRef.current);
    update((q) => opened(q, Date.now()));
    const look = () => {
      const t = Date.now();
      update((q) => {
        const here = present();
        if (here && q.out != null) return back(q, t);
        if (!here && q.out == null) return check(away(q, t), t);
        return heartbeat(q, t);
      });
    };
    const gone = () => update((q) => away(q, Date.now()));
    look();
    const id = setInterval(look, 500);
    document.addEventListener("visibilitychange", look);
    window.addEventListener("blur", look);
    window.addEventListener("focus", look);
    window.addEventListener("pagehide", gone);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", look);
      window.removeEventListener("blur", look);
      window.removeEventListener("focus", look);
      window.removeEventListener("pagehide", gone);
    };
  }, [active, storeKey]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    warnings: p.w,
    out: pushedOut(p),
    warning: active && p.w > p.ack ? p.w : 0,                    // the warning screen to show (its number)
    acknowledge: () => { update((q) => ({ ...q, ack: q.w })); enterFs(); },
    needFs: active && fsAvailable() && !fsRefused && !isFs,
    enterFs,
    log: p.log,
    reset: () => { const q = fresh(); pRef.current = q; write(storeKey, q); setP(q); outDone.current = false; },
  };
}
