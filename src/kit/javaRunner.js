// ── Java runner client ── (the twin of Foothold Python's pyRunner.js)
// One JVM for the whole page: CheerpJ (OpenJDK 17 compiled to WebAssembly) + the ECJ
// compiler + our FhRunner (engine/). The JVM runs on the page's own thread and does one
// job at a time, so every call goes through a queue. Endless loops are stopped by the
// loop guard FhRunner compiles into every loop body (see docs/FEASIBILITY.md).
//
//   warmUp()                 start Java early (first visit downloads the runtime, ~30 s)
//   onStatus(fn)             "idle" | "loading" | "ready" | "failed"
//   runJava(code, {inputs, timeoutMs, onPhase})
//       → { stdout, trace, className, error, compileErrors[] }
//       error: null | { type, line, msg } — type is a Java exception name, or
//              "CompileError" | "NeedsInput" | "Timeout" | "TooMuchOutput" | "NoMain" | "NoClass" | "RunnerError"

import { withThreadFix } from "./threadFix.js";
import { withFileFix } from "./fileFix.js";
import { usesWindows, withGuiFix } from "./guiFix.js";

const CHEERPJ_LOADER = "https://cjrtnc.leaningtech.com/4.2/loader.js";
// The jars are served from public/engine/. CheerpJ reads same-origin files under /app/.
const ENGINE = `/app${new URL(import.meta.env.BASE_URL + "engine/", location.href).pathname}`;

let R = null;
let LIB = null;
let status = "idle";
let booting = null;
let queue = Promise.resolve();
// The last file compiled and ECJ's answer. ▶ Run re-runs the same code once per line the
// student types (RunConsole.jsx): the classes are still loaded, so skip the compile.
let lastCompile = { file: null, code: null, answer: null };
const listeners = new Set();
const setStatus = (s) => { status = s; listeners.forEach((fn) => fn(s)); };

export function onStatus(fn) { listeners.add(fn); fn(status); return () => listeners.delete(fn); }

function loadScript(src) {
  if (window.cheerpjInit) return Promise.resolve();
  return new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = src; s.onload = ok; s.onerror = fail;
    document.head.appendChild(s);
  });
}

export function warmUp() {
  if (!booting) booting = (async () => {
    try {
      setStatus("loading");
      await loadScript(CHEERPJ_LOADER);
      await window.cheerpjInit({ version: 17, status: "none" });
      const lib = await window.cheerpjRunLibrary(`${ENGINE}fhrunner.jar:${ENGINE}ecj.jar`);
      LIB = lib;
      R = await lib.FhRunner;
      // The compiler is slow only the first time it runs: do that now, not on the learner's first Run.
      await R.compile("Main.java", "public class Main { public static void main(String[] a) { for (int i = 0; i < 2; i++) System.out.println(i); } }");
      await R.run("Main", "", 2000);
      setStatus("ready");
    } catch (e) {
      console.error(e);
      setStatus("failed");
    }
  })();
  return booting;
}

// Java needs the file to be named after its public class: find that name.
export function mainClassOf(code) {
  const noComments = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  const m = noComments.match(/public\s+(?:final\s+)?class\s+([A-Za-z_]\w*)/) || noComments.match(/\bclass\s+([A-Za-z_]\w*)/);
  return m ? m[1] : null;
}

// The runner marks each line the program read between \u0001 and \u0002.
export const plain = (s) => s.replace(/[\u0001\u0002]/g, "");

async function job(code, inputs, timeoutMs, onPhase, mainClass) {
  await warmUp();
  if (!R) return { stdout: "", error: { type: "RunnerError", msg: "Java could not start in this browser." }, compileErrors: [] };
  const className = mainClassOf(code);
  // mainClass (optional): run another class of the same file, e.g. the lab's hidden GUI check.
  const runClass = mainClass || className;
  if (!className) return { stdout: "", className, error: { type: "NoClass", msg: "No class found" }, compileErrors: [] };
  onPhase?.("compiling");
  const file = className + ".java";
  // Threads: join(), isAlive() and unjoined threads fixed in the source (threadFix.js).
  // Files: append mode and readObject() fixed in the source (fileFix.js).
  // Windows: listeners get their own time limit, their output is kept, closing is safe (guiFix.js).
  const files = withFileFix(code);
  const gui = withGuiFix(files.src);
  const threads = withThreadFix(gui.src, { wrapMain: !usesWindows(code) });
  const src = threads.src, extraFrom = files.extraFrom || gui.extraFrom || threads.extraFrom;
  const same = lastCompile.file === file && lastCompile.code === src;
  const c = same ? lastCompile.answer : await R.compile(file, src);
  lastCompile = { file, code: src, answer: c };
  if (c.startsWith("ERR")) {
    let compileErrors = c.split("\n").slice(1).filter(Boolean).map((l) => {
      const [line, pos, ...msg] = l.split("|");
      return { line: +line || null, pos: +pos, msg: msg.join("|") };
    });
    // a problem only in the runner's own lines (e.g. the student's own class FhThreads) stays visible
    if (extraFrom && compileErrors.some((e) => !e.line || e.line < extraFrom)) compileErrors = compileErrors.filter((e) => !e.line || e.line < extraFrom);
    return { stdout: "", className, error: { type: "CompileError", line: compileErrors[0]?.line, msg: compileErrors[0]?.msg }, compileErrors };
  }
  onPhase?.("running");
  const stdin = inputs.length ? inputs.join("\n") + "\n" : "";
  const r = await R.run(runClass, stdin, timeoutMs);
  const nl = r.indexOf("\n");
  const head = r.slice(0, nl), out = r.slice(nl + 1);
  const [kind, ...rest] = head.split(" ");
  const MAP = { NEEDS_INPUT: "NeedsInput", TIMEOUT: "Timeout", TOO_MUCH_OUTPUT: "TooMuchOutput" };
  let error = null;
  if (kind === "EXCEPTION") {
    const type = rest[0].split(".").pop();
    error = { type, line: +rest[1] > 0 ? +rest[1] : null, msg: "", full: rest[0] };
  } else if (kind === "RUNNER") {
    error = { type: rest[0] === "no" ? "NoMain" : "RunnerError", msg: rest.join(" ") };
  } else if (MAP[kind]) error = { type: MAP[kind], msg: "" };
  // the exception text is shown by the error panel, not as program output
  const stdout = kind === "EXCEPTION" ? out.replace(/Exception in thread "main"[\s\S]*$/, "") : out;
  const trace = kind === "EXCEPTION" ? (out.match(/Exception in thread "main"[\s\S]*$/) || [""])[0] : "";
  return { stdout: plain(stdout), trace, className, error, compileErrors: [] };
}

export function runJava(code, { inputs = [], timeoutMs = 4000, onPhase, mainClass } = {}) {
  const p = queue.then(() => job(code, inputs, timeoutMs, onPhase, mainClass));
  queue = p.catch(() => {});
  return p;
}

// What the listeners of the open window have printed since main ended (guiFix.js). It waits its
// turn in the same queue, so it never runs beside a compile or a run.
export function readLiveOutput() {
  const p = queue.then(async () => {
    if (!LIB) return "";
    const System = await LIB.java.lang.System;
    return (await System.getProperty("fh.live")) || "";
  });
  queue = p.catch(() => {});
  return p.catch(() => "");
}
