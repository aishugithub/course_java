// ── The window area for the GUI experiments (Swing in CheerpJ) ──
// CheerpJ draws Swing windows into ONE display element, made once with
// cheerpjCreateDisplay. Without it, new JFrame(...) fails with a NullPointerException.
// The element lives for the whole visit: the Code tab of a GUI experiment moves it
// into its "Your window" box, and moves it back to a hidden holder when it closes.

import { warmUp, runJava } from "../kit/javaRunner.js";

let host = null;
let creating = null;

function holder() {
  let h = document.getElementById("fh-lab-display-holder");
  if (!h) {
    h = document.createElement("div");
    h.id = "fh-lab-display-holder";
    h.style.cssText = "position:fixed;left:-10000px;top:0;width:560px;height:380px;overflow:hidden;";
    document.body.appendChild(h);
  }
  return h;
}

export function ensureDisplay() {
  if (!creating) creating = (async () => {
    await warmUp();
    host = document.createElement("div");
    host.className = "fh-lab-display";
    host.style.cssText = "width:560px;height:380px;max-width:100%;";
    holder().appendChild(host);
    window.cheerpjCreateDisplay(-1, -1, host);
  })();
  return creating;
}

export async function attachDisplay(slot) {
  await ensureDisplay();
  if (slot && host.parentNode !== slot) slot.appendChild(host);
}

export function detachDisplay(slot) {
  if (host && slot && host.parentNode === slot) holder().appendChild(host);
}

// Closes every window the earlier runs opened, so each Run shows one fresh window.
const CLOSE_ALL = `public class FhClose { public static void main(String[] a) { for (java.awt.Window w : java.awt.Window.getWindows()) w.dispose(); } }`;
export const closeWindows = () => runJava(CLOSE_ALL, { timeoutMs: 4000 });
