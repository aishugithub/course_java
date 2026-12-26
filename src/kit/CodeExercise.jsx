// ── CodeExercise ──
// The heart of the redesign: the learner TYPES real Java, compiles and runs it in the
// browser, and is checked against tests (incl. hidden ones). Errors are
// explained by the error coach; hints unlock one per failed check; a model
// solution appears only after repeated failures — and must still be typed.
//
// Spec fields (see .claude/skills/foothold-code-lesson/SKILL.md):
//   id, kind ("type"|"write"|"fix"|"complete"|"modify"|"make"), title, task (JSX)
//   show (reference code for type-along; showLabel renames its header, e.g. a file the program reads), starter, solution, hints[]
//   typeLines[] (kind "type"): line numbers of `show` the learner types; the rest is pre-filled (see typeLines.js)
//   tests[]: { inputs[], expect?, check?(stdout, res) => msg|null, hidden?, label? }
//   requires[] / forbids[]: { re: RegExp, msg } — checked on the code without comments
//   validate(code, firstRun) => msg|null
//   setup: { code } — a program run first, before every Run and Check: it writes the file
//   this program reads, so the file is there on any computer (say so in the task)
//   allowPaste (default false), minLines, timeoutMs
//   expectNote: { sample, note?, label? } shown as the expected output when tests[0] has no
//   expect (thread programs: the check accepts any order, the sample shows one)
//   gui: true: a window program (Module 13, lab Exp 9 and 10). A "Your window" box under the
//   output holds its JFrame (WindowBox.jsx); picture: <JSX> shows how the window should look;
//   tests use look (javaWindow.js)
//   kind "predict": code (the program to trace), inputs[] (what the user types);
//   the editor holds the predicted OUTPUT; solution = the exact output.

import { useEffect, useMemo, useRef, useState } from "react";
import CodeEditor from "./CodeEditor.jsx";
import { runJava, onStatus, warmUp } from "./javaRunner.js";
import { coach, norm } from "./javaCoach.js";
import { memberListOn } from "./memberListRule.js";
import { grade } from "./grade.js";
import { starterOf } from "./typeLines.js";
import { T, CODE_FONT, MONO, tint } from "./theme.js";
import { useTeacher } from "../shell/role.js";
import { TeacherTag } from "../shell/TeacherBanner.jsx";
import { useSavedProgram } from "../shell/programs.js";
import ResumeLater, { SavedNote } from "./ResumeLater.jsx";
import { copyText } from "./copyText.js";
import { useJavaWindow, WindowBox } from "./WindowBox.jsx";
import { runProgram } from "./javaWindow.js";
import { asConsole, withTyped, ConsoleInput, WaitingNote } from "./RunConsole.jsx";
import TutorBox from "./TutorBox.jsx";
import { tutorOn, tutorContext } from "../shell/tutor.js";
import { useVisibility } from "../shell/visibility.js";

const KIND = {
  type: { label: "TYPE IT", color: T.blue, verb: "Type this program yourself, then run it." },
  typeGaps: { label: "TYPE IT", color: T.blue, verb: "Type the missing ✎ lines yourself, then run it." },
  write: { label: "WRITE IT", color: T.green, verb: "Write the program from scratch." },
  fix: { label: "FIX IT", color: T.red, verb: "This code is broken. Run it, read the error, fix it." },
  complete: { label: "COMPLETE IT", color: T.purple, verb: "Fill in the missing part." },
  modify: { label: "MODIFY IT", color: T.orange, verb: "Change the working program to do something new." },
  make: { label: "MAKE IT", color: T.amber, verb: "Your own program, start to finish." },
  predict: { label: "TRACE IT", color: T.teal, verb: "Don't run it — read it the way Java would, then type exactly what it prints." },
};

function Terminal({ run, onInput, live }) {
  if (!run) return (
    <div style={{ color: "#8EA0BF", fontFamily: CODE_FONT, fontSize: 13 }}>Output appears here when you press ▶ Run.</div>
  );
  return (
    <>
      {(run.stdout || run.waiting) && (
        <pre style={{ margin: 0, fontFamily: CODE_FONT, fontSize: 13.5, lineHeight: 1.55, whiteSpace: "pre-wrap", color: T.termText }}>
          {run.stdout}{run.waiting && onInput && <ConsoleInput onSubmit={onInput} />}
        </pre>
      )}
      {run.waiting && onInput && <WaitingNote />}
      {live && <pre data-live style={{ margin: 0, fontFamily: CODE_FONT, fontSize: 13.5, lineHeight: 1.55, whiteSpace: "pre-wrap", color: T.termText }}>{live}</pre>}
      {!run.stdout && !live && run.gui && !run.waiting && !run.error && (
        <div style={{ color: "#8EA0BF", fontFamily: CODE_FONT, fontSize: 13 }}>(nothing printed: look at your window below)</div>
      )}
      {!run.stdout && !run.gui && !run.waiting && !run.error && !run.images?.length && !run.html?.length && (
        <div style={{ color: "#8EA0BF", fontFamily: CODE_FONT, fontSize: 13 }}>(the program ran but printed nothing)</div>
      )}
      {run.images?.map((b64, i) => (
        <img key={i} alt={`plot ${i + 1}`} src={`data:image/png;base64,${b64}`} style={{ maxWidth: "100%", background: "#fff", borderRadius: 6, marginTop: 8 }} />
      ))}
      {run.html?.map((h, i) => (
        <iframe key={`h${i}`} title={`interactive chart ${i + 1}`} srcDoc={h} sandbox="allow-scripts" style={{ width: "100%", height: 420, border: 0, background: "#fff", borderRadius: 6, marginTop: 8 }} />
      ))}
      {run.error && (
        <pre style={{ margin: run.stdout ? "8px 0 0" : 0, fontFamily: CODE_FONT, fontSize: 13, whiteSpace: "pre-wrap", color: T.termErr }}>
          {run.error.type === "CompileError"
            ? run.compileErrors.map((e) => `${run.className}.java:${e.line}: error: ${e.msg}`).join("\n")
            : run.trace || `Exception in thread "main" ${run.error.type}${run.error.line ? ` (line ${run.error.line})` : ""}`}
        </pre>
      )}
    </>
  );
}

function CoachCard({ c }) {
  return (
    <div style={{ background: tint(T.red, "10"), border: `1px solid ${tint(T.red, "44")}`, borderRadius: 10, padding: "12px 14px" }}>
      <div style={{ color: T.red, fontWeight: 700, fontSize: 14, marginBottom: 4 }}>🩺 {c.title}</div>
      {c.src && (
        <div style={{ fontFamily: CODE_FONT, fontSize: 13, background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, padding: "4px 8px", margin: "6px 0", color: T.text }}>
          <span style={{ color: T.muted }}>line {c.line}: </span>{c.src}
        </div>
      )}
      <div style={{ color: T.slate, fontSize: 13.5, lineHeight: 1.6 }}>{c.body}</div>
      {c.tip && <div style={{ color: T.text, fontSize: 13.5, marginTop: 6 }}>👉 {c.tip}</div>}
    </div>
  );
}

// ── Effort tracking (for the teacher's class dashboard) ──
// Each program counts its own active seconds: a second counts when the tab is
// visible, the learner touched the page in the last 60 s, and this program is
// the one they last clicked or typed in. With it go the checks, runs, hints,
// whether the solution was opened, the error types and the last failed test.
// What happened since the last report is sent:
//   - with the pass (onPass payload, logged as challenge_stage_complete), or
//   - as a "program_attempt" (onReport) when the learner leaves an unsolved
//     program they worked on (lesson closed, tab hidden or closed).
// Fire-and-forget, like every other event: it never slows the learner.
const IDLE_MS = 60000;
const MIN_REPORT_SECS = 10;
let lastInput = Date.now();
let focusEx = null;
if (typeof window !== "undefined") {
  ["keydown", "pointerdown", "pointermove", "wheel", "touchstart", "scroll"].forEach((ev) =>
    window.addEventListener(ev, () => { lastInput = Date.now(); }, { passive: true, capture: true }));
}
const freshStat = () => ({ secs: 0, checks: 0, runs: 0, errors: [], lastFail: "", hints: 0, solution: false });
const plainMsg = (s) => String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, 120);

// The reference program with the lines to type highlighted and marked ✎.
function ShowLines({ code, lines }) {
  const set = new Set(lines);
  return code.split("\n").map((l, i) => (
    <div key={i} style={set.has(i + 1) ? { background: tint(T.amber, "2E"), boxShadow: `inset 3px 0 0 ${T.amber}`, margin: "0 -12px", padding: "0 12px", fontWeight: 600 } : undefined}>
      {l || " "}{set.has(i + 1) && <span style={{ color: T.bronze, fontWeight: 400 }}>{"   ✎"}</span>}
    </div>
  ));
}

// unitId / storageKey: where the program is kept. On this device and in the
// student's account (src/shell/programs.js): the editor opens on the newer of
// the two; "Resume later" sends an unsolved program, a pass sends the solved one
// with the "solved" message (onPass returns that request's reply).
// exam (AssignmentShell.jsx): { code, setCode, onHints(n) }. The program lives in
// the assignment's own record, not in saved programs; no model solution and no
// "Resume later" (the assignment has its own line-by-line guide instead).
export default function CodeExercise({ spec, solved = false, onPass, onReport, storageKey, unitId, exam }) {
  const kind = (spec.kind === "type" && spec.typeLines?.length ? KIND.typeGaps : KIND[spec.kind]) || KIND.write;
  const starter = useMemo(() => starterOf(spec), [spec]);
  // fh-code:<unitId>:<id> is the key used before programs were kept per student (still read once).
  const prog = useSavedProgram({ unitId: exam ? "" : unitId || "lesson", progId: spec.id, starter, solved, oldKey: `fh-code:${storageKey || spec.id}` });
  const { code, setCode } = exam || prog;
  const [pyStatus, setPyStatus] = useState("idle");
  const [busy, setBusy] = useState(null); // null | "run" | "check"
  const [phase, setPhase] = useState("");
  const [lastRun, setLastRun] = useState(null);
  const [verdict, setVerdict] = useState(null); // { ok, items[], coach }
  const [fails, setFails] = useState(0);
  const [hintsShown, setHintsShown] = useState(exam?.hints || 0);
  const [showSolution, setShowSolution] = useState(false);
  const teacher = useTeacher();
  useVisibility();   // the tutor follows the teacher's switch
  const [copied, setCopied] = useState("");
  const copySolution = async () => {
    const ok = await copyText(spec.solution);
    setCopied(ok ? "Copied ✓" : "Copy did not work: select the code and press Ctrl+C");
    setTimeout(() => setCopied(""), 2500);
  };
  const [passed, setPassed] = useState(solved);
  const errorsSeen = useRef([]);
  const ranCode = useRef(null);   // the code of the last Run or Check (for the tutor)
  const runs = useRef(0);

  // Effort since the last report (see "Effort tracking" above).
  const me = useRef({});
  const stat = useRef(freshStat());
  const passedRef = useRef(solved);
  const reportRef = useRef(onReport);
  reportRef.current = onReport;
  useEffect(() => { stat.current.hints = Math.max(stat.current.hints, hintsShown); exam?.onHints?.(hintsShown); }, [hintsShown]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (showSolution) stat.current.solution = true; }, [showSolution]);
  useEffect(() => {
    const tick = setInterval(() => {
      if (!passedRef.current && focusEx === me.current && document.visibilityState === "visible" && Date.now() - lastInput < IDLE_MS) stat.current.secs += 1;
    }, 1000);
    const report = () => {
      const s = stat.current;
      if (passedRef.current || (s.secs < MIN_REPORT_SECS && !s.checks && !s.runs)) return;
      reportRef.current?.({ ...s, errors: [...new Set(s.errors)].slice(0, 8), solved: false });
      stat.current = { ...freshStat(), hints: s.hints, solution: s.solution };
    };
    const onHide = () => { if (document.visibilityState === "hidden") report(); };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", report);
    return () => {
      clearInterval(tick);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", report);
      report();
    };
  }, []);

  const mark = () => { focusEx = me.current; };
  useEffect(() => { warmUp(); return onStatus(setPyStatus); }, []);
  useEffect(() => { setPassed((p) => p || solved); if (solved) passedRef.current = true; }, [solved]);

  const tests = spec.tests || [];
  const sampleInputs = tests[0]?.inputs || [];   // shown with the expected output; only ✓ Check feeds them
  const hints = spec.hints || [];
  // A teacher account (role.js) gets the solution from the start, and may paste.
  const canSolution = !exam && spec.solution && (teacher || fails >= Math.max(2, hints.length + 1));
  const predict = spec.kind === "predict";

  const gui = !!spec.gui && !predict;
  const win = useJavaWindow(gui);
  const exec = async (inputs) => {
    if (spec.setup) await runJava(spec.setup.code, { timeoutMs: 6000 });
    if (!gui) return runJava(code, { inputs, timeoutMs: spec.timeoutMs || 4000, onPhase: setPhase });
    win.watch(false);
    await win.show();
    const res = await runProgram(code, { inputs, timeoutMs: spec.timeoutMs || 20000, onPhase: setPhase, gui });
    win.watch(true);
    return { ...res, gui };
  };

  // ▶ Run is a plain Java run: no test input. The student types what the program asks for
  // in the output box (RunConsole.jsx); each line runs it again with everything typed so far.
  const typedIn = useRef([]);
  const run = async (line) => {
    if (busy) return;
    const more = typeof line === "string";
    typedIn.current = more ? [...typedIn.current, line] : [];
    setBusy("run"); setVerdict(null); ranCode.current = code;
    if (more) setLastRun((r) => withTyped(r, line));
    else { runs.current++; stat.current.runs++; }
    const res = asConsole(await exec(typedIn.current));
    if (res.error) { errorsSeen.current.push(res.error.type); stat.current.errors.push(res.error.type); }
    setLastRun(res); setBusy(null); setPhase("");
  };

  const check = async () => {
    if (busy) return;
    setBusy("check"); runs.current++; ranCode.current = code;
    if (gui) { win.watch(false); await win.show(); }
    const { ok, items, coach: errCoach, first, errors } = await grade(spec, code, { onPhase: setPhase });
    errorsSeen.current.push(...errors);
    stat.current.errors.push(...errors);
    setLastRun(first); setVerdict({ ok, items, coach: errCoach }); setBusy(null); setPhase("");
    if (ok) {
      if (!passed) {
        setPassed(true);
        passedRef.current = true;
        // attempts / runs / errors / secs are counted since the last report, so
        // the dashboard can add a learner's events for a program together.
        const s = stat.current;
        const sent = onPass?.({ attempts: s.checks + 1, runs: s.runs, errors: [...new Set(s.errors)].slice(0, 8), secs: s.secs, hints: s.hints, solution: s.solution }, code);
        const solvedCode = code;
        if (!exam) Promise.resolve(sent).then((r) => prog.markSolved(solvedCode, r && r.programSaved), () => prog.markSolved(solvedCode));
      }
    } else {
      stat.current.checks++;
      const bad = items.find((it) => !it.ok);
      if (bad) stat.current.lastFail = plainMsg(bad.label + (bad.msg ? ": " + bad.msg : ""));
      setFails((f) => f + 1);
      // 1st failed check: the coach/diff is enough. From the 2nd on, auto-reveal one hint each time.
      setHintsShown((h) => Math.min(hints.length, Math.max(h, fails)));
    }
  };

  const runCoach = useMemo(() => (lastRun?.error && !verdict ? coach(lastRun.error, code) : null), [lastRun, verdict]); // eslint-disable-line

  const btn = (bg, fg = "#fff", disabled = false) => ({
    padding: "10px 18px", borderRadius: 8, border: "none", background: disabled ? T.borderStrong : bg, color: fg,
    fontWeight: 700, fontSize: 14, cursor: disabled ? "not-allowed" : "pointer", fontFamily: "inherit",
  });

  return (
    <div onPointerDownCapture={mark} onKeyDownCapture={mark} onFocusCapture={mark}
      style={{ background: T.card, border: `1.5px solid ${passed ? tint(T.green, "66") : T.border}`, borderRadius: 14, padding: 18, marginTop: 18, boxShadow: "0 1px 0 rgba(22,41,74,.04)" }}>
      <div className="fh-ex">
        {/* ── left: the task ── */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
            <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.2, fontWeight: 700, color: "#fff", background: kind.color, padding: "3px 8px", borderRadius: 5 }}>{kind.label}</span>
            {passed && <span style={{ fontSize: 12, fontWeight: 700, color: T.green }}>✓ Solved</span>}
          </div>
          <div style={{ fontSize: 17, fontWeight: 700, color: T.text, marginBottom: 6 }}>{spec.title}</div>
          <div style={{ fontSize: 13, color: T.muted, marginBottom: 10 }}>{kind.verb}</div>
          <div style={{ fontSize: 14.5, color: T.slate, lineHeight: 1.65 }}>{spec.task}</div>

          {(spec.show || predict) && (
            <div style={{ marginTop: 12 }}>
              <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: 1.2, color: T.bronze, marginBottom: 4 }}>
                {predict ? `TRACE THIS PROGRAM${spec.inputs?.length ? ` — THE USER TYPES ${spec.inputs.map((x) => `"${x}"`).join(", ")}` : ""}` : spec.showLabel || (spec.typeLines?.length ? "TYPE THE ✎ LINES — DON'T COPY" : "TYPE THIS — DON'T COPY")}
              </div>
              <pre style={{ margin: 0, fontFamily: CODE_FONT, fontSize: 14, lineHeight: 1.6, background: T.surface, border: `1px dashed ${T.borderStrong}`, borderRadius: 8, padding: "10px 12px", color: T.text, userSelect: "none", whiteSpace: "pre-wrap", overflowWrap: "anywhere", fontVariantLigatures: "none" }}>{predict ? spec.code : spec.typeLines?.length ? <ShowLines code={spec.show} lines={spec.typeLines} /> : spec.show}</pre>
            </div>
          )}

          {spec.picture && (
            <div style={{ marginTop: 12 }}>
              <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: 1.2, color: T.bronze, marginBottom: 4 }}>WHAT YOUR WINDOW SHOULD LOOK LIKE</div>
              {spec.picture}
            </div>
          )}

          {tests[0]?.expect !== undefined && !tests[0]?.hidden && (
            <div style={{ marginTop: 12 }}>
              <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: 1.2, color: T.bronze, marginBottom: 4 }}>
                {tests[0].look ? "WHAT THE CHECKER SHOULD SEE" : "EXPECTED OUTPUT"}{sampleInputs.length ? ` (when the user types ${sampleInputs.map((x) => `"${x}"`).join(", ")})` : ""}
              </div>
              <pre style={{ margin: 0, fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13.5, lineHeight: 1.55, background: T.termBg, color: T.termText, borderRadius: 8, padding: "10px 12px", whiteSpace: "pre-wrap" }}>{norm(tests[0].expect) || " "}</pre>
            </div>
          )}

          {tests[0]?.expect === undefined && spec.expectNote && (
            <div style={{ marginTop: 12 }}>
              <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: 1.2, color: T.bronze, marginBottom: 4 }}>
                {spec.expectNote.label || "EXPECTED OUTPUT (ONE POSSIBLE ORDER: THREADS TAKE TURNS AS THE SCHEDULER DECIDES)"}
              </div>
              <pre style={{ margin: 0, fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13.5, lineHeight: 1.55, background: T.termBg, color: T.termText, borderRadius: 8, padding: "10px 12px", whiteSpace: "pre-wrap" }}>{spec.expectNote.sample}</pre>
              {spec.expectNote.note && <div style={{ fontSize: 13, color: T.slate, marginTop: 4 }}>{spec.expectNote.note}</div>}
            </div>
          )}

          {/* hints */}
          {hints.length > 0 && (
            <div style={{ marginTop: 14 }}>
              {hints.slice(0, hintsShown).map((h, i) => (
                <div key={i} style={{ background: tint(T.amber, "1A"), border: `1px solid ${tint(T.amber, "66")}`, borderRadius: 8, padding: "8px 12px", fontSize: 13.5, color: T.text, marginBottom: 6, lineHeight: 1.55 }}>
                  💡 <strong>Hint {i + 1}:</strong> {h}
                </div>
              ))}
              {hintsShown < hints.length && (
                <button onClick={() => setHintsShown((h) => h + 1)} disabled={fails === 0 && runs.current === 0}
                  style={{ background: "none", border: "none", color: fails === 0 && runs.current === 0 ? T.muted : T.bronze, fontWeight: 700, fontSize: 13, cursor: "pointer", padding: 0, fontFamily: "inherit" }}>
                  {fails === 0 && runs.current === 0 ? "💡 Hints unlock after your first try" : `💡 I'm stuck — show hint ${hintsShown + 1}`}
                </button>
              )}
            </div>
          )}
          {canSolution && !passed && (
            <div style={{ marginTop: 10 }}>
              {!showSolution ? (
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <button onClick={() => setShowSolution(true)} style={{ background: "none", border: "none", color: T.slate, fontSize: 13, cursor: "pointer", textDecoration: "underline", padding: 0, fontFamily: "inherit" }}>
                    {teacher && fails < Math.max(2, hints.length + 1) ? "Show solution" : "Still stuck? Show one correct solution (you'll still type it)"}
                  </button>
                  {teacher && <TeacherTag />}
                </div>
              ) : (
                <div>
                  {teacher && <TeacherTag style={{ marginTop: 4 }} />}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", margin: "6px 0 4px" }}>
                    <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: 1.2, color: T.bronze }}>{predict ? "WHAT JAVA PRINTS — FIND WHERE YOUR TRACE WENT WRONG, THEN TYPE IT" : "ONE CORRECT SOLUTION — STUDY IT, THEN TYPE IT"}</div>
                    {/* A teacher can select and copy the solution; a student still types it. */}
                    {teacher && (
                      <button onClick={copySolution} data-copy-solution style={{ marginLeft: "auto", padding: "4px 10px", borderRadius: 7, border: `1.5px solid ${T.green}`, background: T.green, color: "#fff", fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>📋 Copy</button>
                    )}
                  </div>
                  {copied && <div role="status" style={{ fontSize: 12.5, fontWeight: 700, color: copied.startsWith("Copied") ? T.green : T.red, marginBottom: 4 }}>{copied}</div>}
                  <pre data-solution style={{ margin: 0, fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13.5, lineHeight: 1.6, background: T.surface, border: `1px dashed ${T.borderStrong}`, borderRadius: 8, padding: "10px 12px", userSelect: teacher ? "text" : "none", cursor: teacher ? "text" : "default", whiteSpace: "pre-wrap", overflowWrap: "anywhere", color: T.text }}>{spec.solution}</pre>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── right: editor + terminal ── */}
        <div style={{ minWidth: 0 }}>
          {predict && <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: 1.2, color: T.bronze, marginBottom: 4 }}>YOUR PREDICTION — TYPE THE OUTPUT, LINE BY LINE</div>}
          <CodeEditor value={code} onChange={setCode} onRun={predict ? check : () => run()} allowPaste={spec.allowPaste || teacher} minLines={spec.minLines || (predict ? 4 : 6)}
            members={!predict && memberListOn({ unitId, exam: !!exam, teacher })} />
          <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap", alignItems: "center" }}>
            {!predict && <button onClick={() => run()} disabled={!!busy || pyStatus === "failed"} style={btn(T.navy, "#fff", !!busy)}>{busy === "run" ? "Running…" : "▶ Run"}</button>}
            <button onClick={check} disabled={!!busy || pyStatus === "failed"} style={btn(T.green, "#fff", !!busy)}>{busy === "check" ? "Checking…" : predict ? "✓ Check my prediction" : "✓ Check my answer"}</button>
            {(spec.starter !== undefined || spec.typeLines?.length) && code !== starter && (
              <button onClick={() => { setCode(starter); setLastRun(null); setVerdict(null); }} style={{ ...btn("transparent", T.slate), border: `1px solid ${T.border}`, fontWeight: 600 }}>↺ Reset</button>
            )}
            <span style={{ fontSize: 12, color: T.muted, marginLeft: "auto" }}>
              {pyStatus === "loading" && !busy && "⏳ Starting Java (the first visit takes about 30 s)…"}
              {busy && pyStatus !== "ready" && "⏳ Waiting for Java to start…"}
              {busy && pyStatus === "ready" && gui && "⏳ Windows take a few seconds (longer the first time)…"}
              {pyStatus === "failed" && <span style={{ color: T.red }}>Java couldn't start — check your internet and reload.</span>}
            </span>
          </div>

          <div style={{ marginTop: 10, background: T.termBg, borderRadius: 10, padding: "10px 14px", minHeight: 70, maxHeight: 340, overflow: "auto" }}>
            <div style={{ fontFamily: MONO, fontSize: 10, letterSpacing: 1.4, color: "#8EA0BF", marginBottom: 6 }}>
              {predict ? "JAVA'S OUTPUT" : lastRun?.looked ? "WHAT THE CHECKER SAW" : "OUTPUT"}
            </div>
            {predict && !lastRun
              ? <div style={{ color: "#8EA0BF", fontFamily: CODE_FONT, fontSize: 13 }}>Java's real output appears here once your prediction is right.</div>
              : <Terminal run={lastRun} onInput={predict ? null : run} live={gui ? win.live : ""} />}
          </div>
          {gui && <WindowBox win={win} />}

          {runCoach && <div style={{ marginTop: 10 }}><CoachCard c={runCoach} /></div>}

          {verdict && (
            <div style={{ marginTop: 10 }}>
              {verdict.ok ? (
                <div style={{ background: tint(T.green, "14"), border: `1.5px solid ${T.green}`, borderRadius: 10, padding: "12px 14px", color: T.green, fontWeight: 700, fontSize: 14.5 }}>
                  🎉 Correct! {spec.success || (predict ? "Your trace matches Java exactly." : "Every test passed.")}
                  {prog.available && prog.accountSolved && <SavedNote style={{ marginTop: 6 }} />}
                </div>
              ) : (
                <>
                  {verdict.coach && <CoachCard c={verdict.coach} />}
                  <div style={{ marginTop: verdict.coach ? 8 : 0, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, padding: "10px 14px" }}>
                    {verdict.items.map((it, i) => (
                      <div key={i} style={{ fontSize: 13.5, color: it.ok ? T.green : T.red, padding: "3px 0", lineHeight: 1.55 }}>
                        {it.ok ? "✓" : "✗"} <strong>{it.label}</strong>{it.msg ? <span style={{ color: T.slate }}> — {it.msg}</span> : ""}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
          {tutorOn({ unitId, exam, spec, teacher }) && (
            <TutorBox passed={passed}
              getContext={() => ({ spec, code, context: tutorContext({ spec, unitId, code, lastRun, verdict, changed: ranCode.current !== null && ranCode.current !== code }) })} />
          )}
          {!exam && !(passed && verdict?.ok) && <ResumeLater prog={prog} passed={passed} />}
        </div>
      </div>
    </div>
  );
}
