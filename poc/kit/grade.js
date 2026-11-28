// ── Grading ── (same rules as Foothold Python's grade.js)
// spec.tests[]: { inputs[], expect?, check?(stdout, res, code) => msg|null, hidden?, why?, label? }
// spec.requires[]: { re: RegExp (tested on the code without comments), msg }

import { runJava, plain } from "./javaRunner.js";
import { coachCompile, coachRuntime } from "./javaCoach.js";

export const norm = (s) => s.replace(/\r/g, "").split("\n").map((l) => l.replace(/\s+$/, "")).join("\n").replace(/\n+$/, "");

export function diffHint(got, expected) {
  const g = norm(got), e = norm(expected);
  if (g === e) return null;
  if (g === "") return "Your program printed nothing. Did you use System.out.println( )?";
  if (g.toLowerCase() === e.toLowerCase()) return "So close — the letters match but the capitals don't. Output must match exactly.";
  if (g.replace(/\s+/g, "") === e.replace(/\s+/g, "")) return "The characters are right but the spacing differs — check spaces, and print vs println.";
  const gl = g.split("\n"), el = e.split("\n");
  const i = el.findIndex((l, k) => l !== gl[k]);
  if (i === -1) return `Your output has ${gl.length} lines; the expected output has ${el.length}. Each println makes one line.`;
  return `Line ${i + 1} differs. Expected "${el[i]}" but got "${gl[i] ?? "(nothing)"}".`;
}

function hiddenHint(t, got) {
  const gl = norm(got).split("\n"), el = norm(t.expect).split("\n");
  const i = el.findIndex((l, k) => l !== gl[k]);
  const when = t.inputs?.length ? `when the user types ${t.inputs.map((x) => `"${x}"`).join(", ")}` : "with different values";
  const line = i >= 0 ? ` Expected "${el[i]}" but got "${gl[i] ?? "(nothing)"}".` : "";
  return `Works for the example, but not ${when}.${line} ${t.why || "Is something hard-coded?"}`;
}

const stripComments = (c) => c.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");

export async function grade(spec, code) {
  const tests = spec.tests?.length ? spec.tests : [{ inputs: [] }];
  const items = [];
  let first = null, coach = null, visibleFailed = false;
  for (let i = 0; i < tests.length; i++) {
    const t = tests[i];
    if (t.hidden && visibleFailed) continue;
    const res = await runJava(code, { inputs: t.inputs || [], timeoutMs: spec.timeoutMs || 4000 });
    if (i === 0) first = res;
    const label = t.label || (t.hidden ? `Hidden test ${i + 1}` : tests.length > 1 ? `Test ${i + 1}` : "Output");
    if (res.error?.type === "CompileError") {
      coach = coachCompile(res.compileErrors[0], code);
      items.push({ ok: false, label: "Compiles", msg: `Java found ${res.compileErrors.length} problem${res.compileErrors.length > 1 ? "s" : ""} before running anything.` });
      break;
    }
    if (res.error?.type === "NeedsInput") {
      items.push({ ok: false, label, msg: `Your program asked for more input than the test types in (${(t.inputs || []).length} line${(t.inputs || []).length === 1 ? "" : "s"}). Does it read the same things as the task says?` });
      visibleFailed ||= !t.hidden;
      continue;
    }
    if (res.error) {
      coach = coachRuntime(res.error, code);
      items.push({ ok: false, label, msg: `Stopped with ${res.error.type}.${t.hidden && t.why ? " " + t.why : ""}` });
      break;
    }
    const out = plain(res.stdout);
    let msg = null;
    if (t.expect !== undefined && norm(out) !== norm(t.expect)) msg = t.hidden ? hiddenHint(t, out) : diffHint(out, t.expect);
    if (t.check) msg = t.check(out, res, code) || msg;
    items.push({ ok: !msg, label, msg });
    if (msg && !t.hidden) visibleFailed = true;
  }
  const bare = stripComments(code);
  (spec.requires || []).forEach((r) => { if (!r.re.test(bare)) items.push({ ok: false, label: "Rule", msg: r.msg }); });
  return { ok: items.length > 0 && items.every((x) => x.ok), items, coach, first };
}
