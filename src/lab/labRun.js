// ── Lab runner and grader ──
// Wraps the course runner (src/kit/javaRunner.js) with what the lab needs:
//
// 1. Threads. In CheerpJ, t.start() leaves t.isAlive() false until the thread is
//    first scheduled, so t.join() returns at once and the threads print after main
//    has ended (docs: notes in LAB_README.md). Before running, every statement
//    `x.join();` becomes `FhLab.join(x);`, and a small helper class is added on new
//    lines at the END of the file, so the student's line numbers do not move.
//    FhLab.join sleeps 1 ms at a time (a real switch point in CheerpJ) until the
//    thread is TERMINATED.
// 2. Check classes. A test with `checkClass` (Java members of a class) has them
//    put inside the student's public class as `public static class FhCheck`, again
//    on new lines before the last }, and runs FhCheck.main instead of the
//    student's main. This drives Swing panels without a window (fill a field,
//    doClick() a button, print the label) and tests equals()/clone() with new data.
// 3. Setup and after-programs. `setup: { code, inputs }` runs another program first
//    (e.g. one that writes student.dat); `after: { code, expect, msg }` runs a
//    program afterwards (e.g. one that reads student.dat back).
//
// Test spec: { label, inputs[], expect, check(stdout) => msg|null, hidden, why,
//              checkClass, setup, after }
// Part spec: { tests[], requires[], forbids[], timeoutMs, gui }

import { runJava, mainClassOf, plain } from "../kit/javaRunner.js";
import { coach, diffHint, norm } from "../kit/javaCoach.js";
import { staticRules } from "../kit/grade.js";
import { ensureDisplay, closeWindows } from "./labGui.js";

const FHLAB = `class FhLab {
    static void join(Thread t) throws InterruptedException {
        while (t.getState() != Thread.State.NEW && t.getState() != Thread.State.TERMINATED) {
            Thread.sleep(1);
        }
    }
}`;

// x.join();  t[i].join();  this.worker.join();   (only statements: the value of join() is void)
const JOIN_RE = /(^|[;{}\s])([A-Za-z_][\w]*(?:\[[^\]\n]*\])?(?:\.[A-Za-z_]\w*(?:\[[^\]\n]*\])?)*)\.join\(\s*\)\s*;/gm;

export function withJoinFix(code) {
  if (!/\.join\(\s*\)/.test(code) || !/Thread/.test(code)) return { src: code, extraFrom: null };
  const lines = code.split("\n").length;
  const src = code.replace(JOIN_RE, (m, pre, recv) => `${pre}FhLab.join(${recv});`) + "\n" + FHLAB;
  return { src, extraFrom: lines + 1 };
}

// Puts `public static class FhCheck { … }` inside the public class, before its last }.
export function withCheckClass(code, members) {
  const cls = mainClassOf(code);
  const at = code.lastIndexOf("}");
  if (!cls || at < 0) return null;
  const before = code.slice(0, at);
  const extraFrom = before.split("\n").length + 1;
  const src = `${before}\npublic static class FhCheck {\n${members}\n}\n${code.slice(at)}`;
  return { src, extraFrom, mainClass: `${cls}$FhCheck` };
}

// Runs the student's program (or a check class inside it). Compile errors on the
// lines the lab added are reported apart, as `harnessErrors`.
export async function runLab(code, { inputs = [], timeoutMs = 6000, checkClass, gui, onPhase } = {}) {
  if (gui) { await ensureDisplay(); if (!checkClass) await closeWindows(); }
  let src = code, extraFrom = null, mainClass;
  if (checkClass) {
    const c = withCheckClass(code, checkClass);
    if (c) ({ src, extraFrom, mainClass } = c);
  }
  const j = withJoinFix(src);
  if (j.extraFrom) { src = j.src; extraFrom = extraFrom || j.extraFrom; }
  const res = await runJava(src, { inputs, timeoutMs, onPhase, mainClass });
  if (res.error?.type === "CompileError" && extraFrom) {
    const mine = res.compileErrors.filter((e) => !e.line || e.line < extraFrom);
    const harness = res.compileErrors.filter((e) => e.line && e.line >= extraFrom);
    if (!mine.length && harness.length) return { ...res, error: { type: "HarnessError", msg: harness[0].msg }, compileErrors: [], harnessErrors: harness };
    return { ...res, compileErrors: mine, error: { ...res.error, line: mine[0]?.line, msg: mine[0]?.msg }, harnessErrors: harness };
  }
  return res;
}

// The program run for a test: a check class, or the student's own main.
const runTest = (code, part, t, onPhase) =>
  runLab(code, { inputs: t.inputs || [], timeoutMs: part.timeoutMs || 6000, checkClass: t.checkClass, gui: part.gui, onPhase });

export async function gradeLab(part, code, { onPhase } = {}) {
  const tests = part.tests?.length ? part.tests : [{ inputs: [] }];
  const items = [];
  let first = null, errCoach = null, visibleFailed = false;
  for (let i = 0; i < tests.length; i++) {
    const t = tests[i];
    if (t.hidden && visibleFailed) continue;
    const label = t.label || (t.hidden ? `Hidden test ${i + 1}` : tests.length > 1 ? `Test ${i + 1}` : "Output");
    if (t.setup) await runJava(t.setup.code, { inputs: t.setup.inputs || [], timeoutMs: 6000 });
    const res = await runTest(code, part, t, onPhase);
    if (!first && !t.checkClass) first = res;
    if (res.error?.type === "CompileError") {
      first = res;
      errCoach = coach(res.error, code);
      const n = res.compileErrors.length;
      items.push({ ok: false, label: "Compiles", msg: `Java found ${n} problem${n > 1 ? "s" : ""} before running anything.` });
      break;
    }
    if (res.error?.type === "HarnessError") {
      items.push({ ok: false, label, msg: `The checker could not use your class (${res.error.msg}). Keep the class, field and method names the starter gave you.` });
      visibleFailed ||= !t.hidden;
      continue;
    }
    if (res.error?.type === "NeedsInput") {
      const n = (t.inputs || []).length;
      items.push({ ok: false, label, msg: `Your program asked for more input than the test types in (${n} line${n === 1 ? "" : "s"}). Does it read the same things, in the same order?` });
      visibleFailed ||= !t.hidden;
      continue;
    }
    if (res.error) {
      errCoach = coach(res.error, code);
      items.push({ ok: false, label, msg: `Stopped with ${res.error.type}.${t.hidden && t.why ? " " + t.why : ""}` });
      if (!first) first = res;
      break;
    }
    let msg = null;
    if (t.expect !== undefined && norm(res.stdout) !== norm(t.expect)) {
      msg = t.hidden
        ? `Works for the example, but not ${t.inputs?.length ? `when the user types ${t.inputs.map((x) => `"${x}"`).join(", ")}` : "with other data"}. ${t.why || "Is something hard-coded?"}`
        : t.checkClass ? `${t.why || "The checker tried your class with its own data."} ${diffHint(res.stdout, t.expect)}` : diffHint(res.stdout, t.expect);
    }
    if (!msg && t.check) msg = t.check(plain(res.stdout), res, code);
    if (!msg && t.after) {
      const a = await runJava(t.after.code, { timeoutMs: 6000 });
      if (a.error || norm(a.stdout) !== norm(t.after.expect)) msg = t.after.msg;
    }
    items.push({ ok: !msg, label, msg });
    if (msg && !t.hidden) visibleFailed = true;
  }
  staticRules(part, code).forEach((m) => items.push({ ok: false, label: "Rule", msg: m }));
  return { ok: items.length > 0 && items.every((x) => x.ok), items, coach: errCoach, first };
}
