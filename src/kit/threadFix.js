// ── Threads in CheerpJ: what the runner fixes before compiling (Module 11, lab Exp 5 and 7) ──
// Checked in the browser engine 2026-12-22:
//  · t.start() leaves t.isAlive() false until the thread is first scheduled, so t.join()
//    returns at once. Statements `x.join();` become `FhThreads.join(x);` and `x.isAlive()`
//    becomes `FhThreads.alive(x)`: both look at getState(), which is right for NEW,
//    RUNNABLE (after start) and TERMINATED. (BLOCKED and TIMED_WAITING show as RUNNABLE.)
//  · The main thread is called "Thread-0": main gets its real name back.
//  · Threads still running when main returns printed after the run had ended (their output
//    was lost, or landed in the next run). As in real Java, the program now ends only when
//    those threads have finished: main's body is wrapped in try/finally and FhThreads.end()
//    sleeps until Thread.activeCount() is back where it was. A deadlock then runs out of
//    time ("ran too long"), as a real JVM would hang. (A sleep(1) takes ~20 ms here, so each
//    wait also calls FhGuard.tick() 1024 times: the guard looks at the clock once per 1024.)
//  · Thread.getAllStackTraces() and ThreadGroup.enumerate() do not work; activeCount() does.
//  · Threads are not pre-empted: a thread runs until it sleeps, yields, waits or ends. A plain
//    count++ race never loses an update here; Thread.yield() between the read and the write does.
//  · Default thread names go on counting across runs (Thread-6, ...): name threads yourself.
// Everything is added on existing lines or at the END of the file, so the student's line
// numbers do not move. The engine-side fix (engine/FhGuard.java) needs a JDK 17 rebuild.

const HELPER = `class FhThreads {
    static int base = 0;
    static void pause() throws InterruptedException {
        Thread.sleep(1);
        for (int k = 0; k < 1024; k++) {
            FhGuard.tick();
        }
    }
    static void begin() {
        Thread.currentThread().setName("main");
        base = Thread.activeCount();
    }
    static void end() {
        try {
            while (Thread.activeCount() > base) {
                pause();
            }
        } catch (InterruptedException e) {
        }
    }
    static void join(Thread t) throws InterruptedException {
        while (t.getState() != Thread.State.NEW && t.getState() != Thread.State.TERMINATED) {
            pause();
        }
    }
    static boolean alive(Thread t) {
        return t.getState() != Thread.State.NEW && t.getState() != Thread.State.TERMINATED;
    }
}`;

// x.join();  t[i].join();  this.worker.join();   (only statements: join() returns nothing)
const RECV = String.raw`([A-Za-z_]\w*(?:\[[^\]\n]*\])?(?:\.[A-Za-z_]\w*(?:\[[^\]\n]*\])?)*)`;
const JOIN_RE = new RegExp(String.raw`(^|[;{}\s])${RECV}\.join\(\s*\)\s*;`, "gm");
const ALIVE_RE = new RegExp(String.raw`(^|[^\w.])${RECV}\.isAlive\(\s*\)`, "gm");

export const usesThreads = (code) => /\b(Thread|Runnable)\b/.test(code);

// The { and the matching } of main's body, skipping strings, chars and comments. null when unsure.
export function mainBody(code) {
  const m = /\bstatic\s+void\s+main\s*\([^)]*\)[^{;]*\{/.exec(code);
  if (!m) return null;
  const open = m.index + m[0].length - 1;
  let depth = 0;
  for (let i = open; i < code.length; i++) {
    const c = code[i], n = code[i + 1];
    if (c === "/" && n === "/") { i = code.indexOf("\n", i); if (i < 0) return null; continue; }
    if (c === "/" && n === "*") { i = code.indexOf("*/", i + 2); if (i < 0) return null; i++; continue; }
    if (c === '"' || c === "'") {
      for (i++; i < code.length && code[i] !== c; i++) { if (code[i] === "\\") i++; if (code[i] === "\n") return null; }
      continue;
    }
    if (c === "{") depth++;
    else if (c === "}" && --depth === 0) return { open, close: i };
  }
  return null;
}

// → { src, extraFrom } (extraFrom: first line number that is the runner's, or null if nothing changed)
// wrapMain false: a window program (guiFix.js). Java's event thread lives as long as the window, so
// waiting for every thread to end would never finish.
export function withThreadFix(code, { wrapMain = true } = {}) {
  if (!usesThreads(code) || /\bclass\s+FhThreads\b/.test(code)) return { src: code, extraFrom: null };
  let src = code.replace(JOIN_RE, (m, pre, recv) => `${pre}FhThreads.join(${recv});`)
    .replace(ALIVE_RE, (m, pre, recv) => `${pre}FhThreads.alive(${recv})`);
  const b = wrapMain ? mainBody(src) : null;
  if (b) src = src.slice(0, b.open + 1) + " FhThreads.begin(); try {" + src.slice(b.open + 1, b.close) + "} finally { FhThreads.end(); }" + src.slice(b.close);
  const lines = code.split("\n").length;
  return { src: src + "\n" + HELPER, extraFrom: lines + 1 };
}
