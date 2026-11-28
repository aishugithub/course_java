// ── Foothold Java runner client ── (the twin of Foothold Python's pyRunner.js)
// One JVM for the whole page: CheerpJ (OpenJDK 17 compiled to WebAssembly) + ECJ compiler +
// our FhRunner. Every call goes through a queue, because the JVM runs one job at a time.
//
//   warmUp()                         start the JVM early (first visit downloads the runtime)
//   onStatus(fn)                     "idle" | "loading" | "warming" | "ready" | "failed"
//   runJava(code, {inputs, timeoutMs}) → { stdout, echo:true, error, compileErrors[], className }
//       error: null | { type, line, msg }  — type is a Java exception name, or
//              "NeedsInput" | "Timeout" | "TooMuchOutput" | "NoMain" | "CompileError" | "RunnerError"

const HERE = new URL(".", import.meta.url).pathname.replace(/kit\/$/, "");
let R = null;
let status = "idle";
let booting = null;
let queue = Promise.resolve();
const listeners = new Set();
const setStatus = (s) => { status = s; listeners.forEach((fn) => fn(s)); };

export function onStatus(fn) { listeners.add(fn); fn(status); return () => listeners.delete(fn); }

export function warmUp() {
  if (!booting) booting = (async () => {
    try {
      setStatus("loading");
      await cheerpjInit({ version: 17, status: "none" });
      const lib = await cheerpjRunLibrary(`/app${HERE}fhrunner.jar:/app${HERE}ecj.jar`);
      R = await lib.FhRunner;
      setStatus("warming");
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

async function job(code, inputs, timeoutMs) {
  await warmUp();
  if (!R) return { stdout: "", error: { type: "RunnerError", msg: "Java could not start in this browser." }, compileErrors: [] };
  const className = mainClassOf(code);
  if (!className) return { stdout: "", className, error: { type: "NoClass", msg: "No class found" }, compileErrors: [] };
  const c = await R.compile(className + ".java", code);
  if (c.startsWith("ERR")) {
    const compileErrors = c.split("\n").slice(1).filter(Boolean).map((l) => {
      const [line, pos, ...msg] = l.split("|");
      return { line: +line || null, pos: +pos, msg: msg.join("|") };
    });
    return { stdout: "", className, error: { type: "CompileError", line: compileErrors[0]?.line, msg: compileErrors[0]?.msg }, compileErrors };
  }
  const stdin = inputs.length ? inputs.join("\n") + "\n" : "";
  const r = await R.run(className, stdin, timeoutMs);
  const nl = r.indexOf("\n");
  const head = r.slice(0, nl), stdout = r.slice(nl + 1);
  const [kind, ...rest] = head.split(" ");
  const MAP = { OK: null, NEEDS_INPUT: "NeedsInput", TIMEOUT: "Timeout", TOO_MUCH_OUTPUT: "TooMuchOutput" };
  let error = null;
  if (kind === "EXCEPTION") {
    const type = rest[0].split(".").pop();
    const line = +rest[1] > 0 ? +rest[1] : null;
    error = { type, line, full: rest[0] };
  } else if (kind === "RUNNER") {
    error = { type: rest[0] === "no" ? "NoMain" : "RunnerError", msg: rest.join(" ") };
  } else if (MAP[kind]) error = { type: MAP[kind] };
  // the exception text is shown by the error panel, not as program output
  const shown = kind === "EXCEPTION" ? stdout.replace(/Exception in thread "main"[\s\S]*$/, "") : stdout;
  const trace = kind === "EXCEPTION" ? (stdout.match(/Exception in thread "main"[\s\S]*$/) || [""])[0] : "";
  return { stdout: shown, trace, className, error, compileErrors: [] };
}

export function runJava(code, { inputs = [], timeoutMs = 4000 } = {}) {
  const p = queue.then(() => job(code, inputs, timeoutMs));
  queue = p.catch(() => {});
  return p;
}

// The runner marks each line the program read between \u0001 and \u0002.
export const plain = (s) => s.replace(/[\u0001\u0002]/g, "");
