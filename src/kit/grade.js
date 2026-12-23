// ── Grading: run a spec's tests against some code ──
// Shared by CodeExercise (the learner's Check button) and selfTest (the author's check
// that every model solution passes and every starter fails). Same rules as Foothold Python.
//
// spec.tests[]:   { inputs[], expect?, check?(stdout, res, code) => msg|null, hidden?, why?, label? }
// spec.requires[]: { re: RegExp, msg }  — must appear in the code (comments ignored)
// spec.forbids[]:  { re: RegExp, msg }  — must NOT appear in the code
// spec.setup: { code, inputs? }    — a program run before every test (e.g. it writes the file this one reads)
// spec.gui: true   — a window program: the display is made first (javaWindow.js). Its tests use
//   look: "statements" (or checkClass), which open the student's window and print what they see
// spec.validate(code, firstRun) => msg|null

import { runJava } from "./javaRunner.js";
import { ensureDisplay, runProgram } from "./javaWindow.js";
import { coach, diffHint, norm } from "./javaCoach.js";

const stripComments = (c) => c.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");

// A hidden test failed: reveal the input it used and the first wrong line, so the learner
// can reproduce it — but say plainly that the example alone passed.
function hiddenHint(t, got) {
  const gl = norm(got).split("\n"), el = norm(t.expect).split("\n");
  const i = el.findIndex((l, k) => l !== gl[k]);
  const when = t.inputs?.length ? `when the user types ${t.inputs.map((x) => `"${x}"`).join(", ")}` : "with different values";
  const line = i >= 0 ? ` Expected "${el[i]}" but got "${gl[i] ?? "(nothing)"}".` : "";
  return `Works for the example, but not ${when}.${line} ${t.why || "Check edge cases — or is something hard-coded?"}`;
}

const errorText = (res) => (res.error?.type === "CompileError" ? "" : res.error ? res.trace || `Exception in thread "main" java.lang.${res.error.type}` : "");

// kind "predict": the learner types the OUTPUT they expect from spec.code (no running
// allowed). Java runs spec.code; the prediction must match. The verdict says where the
// prediction first goes wrong, never what's right.
async function gradePrediction(spec, text, onPhase) {
  if (spec.gui) await ensureDisplay();
  const res = await runJava(spec.code, { inputs: spec.inputs || [], timeoutMs: spec.timeoutMs || 4000, onPhase });
  const err = errorText(res);
  const want = norm(res.stdout + (err ? `${res.stdout && !res.stdout.endsWith("\n") ? "\n" : ""}${err.split("\n")[0]}` : ""));
  const got = norm(text || "");
  if (got === want) return { ok: true, items: [{ ok: true, label: "Prediction" }], coach: null, first: res, errors: [] };
  const w = want.split("\n"), g = got ? got.split("\n") : [];
  const i = w.findIndex((l, k) => l !== g[k]);
  const upTo = (n) => (n === 1 ? "Line 1 is" : `Lines 1–${n} are`);
  const squash = (l) => l.replace(/\s+/g, " ").trim();
  let msg;
  if (!got) msg = "Type the output you predict — every line, exactly as Java would print it.";
  else if (i === -1) msg = `Your first ${w.length} line${w.length > 1 ? "s are" : " is"} right, but Java stops there — you predicted ${g.length} lines.`;
  else if (g[i] === undefined) msg = `${upTo(i)} right, but Java prints more: ${w.length} lines in all.`;
  else if (squash(g[i]) === squash(w[i])) msg = `Line ${i + 1} has the right values but the wrong spacing.`;
  else msg = `Line ${i + 1} isn't what Java prints.${i > 0 ? ` (${upTo(i)} right.)` : ""} Java prints ${w.length} line${w.length > 1 ? "s" : ""} in all.`;
  return { ok: false, items: [{ ok: false, label: "Prediction", msg }], coach: null, first: null, errors: [] };
}

// Code rules (requires / forbids) are checked before running: they are about how the
// program is written, not what it prints.
export function staticRules(spec, code) {
  const bare = stripComments(code);
  const out = [];
  (spec.requires || []).forEach((r) => { if (!r.re.test(bare)) out.push(r.msg); });
  (spec.forbids || []).forEach((r) => { if (r.re.test(bare)) out.push(r.msg); });
  return out;
}

export async function grade(spec, code, { onPhase } = {}) {
  if (spec.kind === "predict") return gradePrediction(spec, code, onPhase);
  const tests = spec.tests?.length ? spec.tests : [{ inputs: [] }];
  const items = [];
  const errors = [];
  let first = null, errCoach = null, visibleFailed = false;
  for (let i = 0; i < tests.length; i++) {
    const t = tests[i];
    // Hidden tests only matter once the visible ones pass — otherwise their
    // "did you hard-code?" message is noise on top of the real problem.
    if (t.hidden && visibleFailed) continue;
    const setup = t.setup || spec.setup;
    if (setup) await runJava(setup.code, { inputs: setup.inputs || [], timeoutMs: 6000 });
    const res = await runProgram(code, { inputs: t.inputs || [], timeoutMs: spec.timeoutMs || (spec.gui ? 20000 : 4000), onPhase, gui: spec.gui, look: t.look, checkClass: t.checkClass });
    if (i === 0) first = t.look && !res.error ? { ...res, looked: true } : res;
    const label = t.label || (t.hidden ? `Hidden test ${i + 1}` : tests.length > 1 ? `Test ${i + 1}` : "Output");
    if (res.error?.type === "CompileError") {
      errors.push("CompileError");
      errCoach = coach(res.error, code);
      const n = res.compileErrors.length;
      items.push({ ok: false, label: "Compiles", msg: `Java found ${n} problem${n > 1 ? "s" : ""} before running anything.` });
      break;
    }
    if (res.error?.type === "HarnessError") {
      items.push({ ok: false, label, msg: `The checker could not use your program (${res.error.msg}). Keep the class, field and method names the task gives you.` });
      visibleFailed ||= !t.hidden;
      continue;
    }
    if (res.error?.type === "NeedsInput") {
      const n = (t.inputs || []).length;
      items.push({ ok: false, label, msg: `Your program asked for more input than the test types in (${n} line${n === 1 ? "" : "s"}). Does it read the same things the task says?` });
      visibleFailed ||= !t.hidden;
      continue;
    }
    if (res.error) {
      errors.push(res.error.type);
      errCoach = coach(res.error, code);
      items.push({ ok: false, label, msg: `Stopped with ${res.error.type}.${t.hidden && t.why ? " " + t.why : ""}` });
      break;
    }
    let msg = null;
    if (t.expect !== undefined && norm(res.stdout) !== norm(t.expect)) {
      msg = t.look ? `${t.why ? t.why + " " : ""}${diffHint(res.stdout, t.expect)}` : t.hidden ? hiddenHint(t, res.stdout) : diffHint(res.stdout, t.expect);
    }
    if (!msg && t.check) msg = t.check(res.stdout, res, code);
    items.push({ ok: !msg, label, msg });
    if (msg && !t.hidden) visibleFailed = true;
  }
  staticRules(spec, code).forEach((m) => items.push({ ok: false, label: "Rule", msg: m }));
  if (spec.validate && first && !first.error) {
    const m = spec.validate(code, first);
    if (m) items.push({ ok: false, label: "Rule", msg: m });
  }
  return { ok: items.length > 0 && items.every((x) => x.ok), items, coach: errCoach, first, errors };
}
