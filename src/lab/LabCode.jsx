// ── "Code it": one half-filled program, typed by the student ──
// The editor starts with the algorithm as // Step comments and about half the
// program filled in; each ✎ line is typed (the course's half-filled typing kit:
// CodeEditor swaps a ✎ placeholder for the first key typed on it).
// Pasting is blocked here: Ctrl/Cmd+V, Shift+Insert, the right-click menu's Paste,
// dropping text, and beforeinput insertFromPaste/insertFromDrop. Copying out stays
// allowed. There is no button that shows the solution; hints unlock as you try.

import { useEffect, useMemo, useRef, useState } from "react";
import CodeEditor from "../kit/CodeEditor.jsx";
import { memberListOn } from "../kit/memberListRule.js";
import { onStatus, warmUp } from "../kit/javaRunner.js";
import { coach, norm } from "../kit/javaCoach.js";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";
import { runLab, gradeLab } from "./labRun.js";
import { attachDisplay, detachDisplay } from "./labGui.js";
import { useTeacher } from "../shell/role.js";
import { TeacherTag } from "../shell/TeacherBanner.jsx";
import { useSavedProgram } from "../shell/programs.js";
import ResumeLater, { SavedNote } from "../kit/ResumeLater.jsx";
import { asConsole, withTyped, ConsoleInput, WaitingNote } from "../kit/RunConsole.jsx";

const PASTE_TYPES = new Set(["insertFromPaste", "insertFromPasteAsQuotation", "insertFromDrop", "insertFromYank"]);

// Blocks every way of pasting into what it wraps (and logs each try through
// onBlocked). `off`: let pastes through (a teacher account). Used around the Code it
// editor (PasteBlockedEditor) and around each Build it up program (BuildUp.jsx).
export function PasteGuard({ onBlocked, off = false, children, ...rest }) {
  const box = useRef(null);
  const [note, setNote] = useState("");
  const cb = useRef(onBlocked);
  cb.current = onBlocked;
  useEffect(() => {
    if (off) return undefined;
    const el = box.current;
    let hide = null;
    const block = (e, via) => {
      e.preventDefault();
      e.stopPropagation();
      setNote("Pasting is switched off in the lab. Type the code yourself: that is how your fingers learn Java.");
      clearTimeout(hide);
      hide = setTimeout(() => setNote(""), 3500);
      cb.current?.(via);
    };
    const onKey = (e) => {
      const k = e.key?.toLowerCase();
      if (((e.ctrlKey || e.metaKey) && !e.altKey && k === "v") || (e.shiftKey && e.key === "Insert")) block(e, "keys");
    };
    const onPaste = (e) => block(e, "paste");
    const onDrop = (e) => block(e, "drop");
    const onBefore = (e) => { if (PASTE_TYPES.has(e.inputType)) block(e, e.inputType); };
    el.addEventListener("keydown", onKey, true);
    el.addEventListener("paste", onPaste, true);
    el.addEventListener("drop", onDrop, true);
    el.addEventListener("beforeinput", onBefore, true);
    return () => {
      clearTimeout(hide);
      el.removeEventListener("keydown", onKey, true);
      el.removeEventListener("paste", onPaste, true);
      el.removeEventListener("drop", onDrop, true);
      el.removeEventListener("beforeinput", onBefore, true);
    };
  }, [off]);
  return (
    <div ref={box} style={{ position: "relative" }} {...rest}>
      {children}
      {note && (
        <div role="status" style={{ marginTop: 8, background: T.navy, color: "#fff", padding: "8px 12px", borderRadius: 8, fontSize: 13, lineHeight: 1.5 }}>
          ✋ {note}
        </div>
      )}
    </div>
  );
}

// The Code it editor: CodeEditor with every way of pasting blocked.
export function PasteBlockedEditor({ onBlocked, ...props }) {
  return (
    <PasteGuard onBlocked={onBlocked} data-lab-editor>
      <CodeEditor {...props} allowPaste={false} />
    </PasteGuard>
  );
}

function Terminal({ run, onInput }) {
  if (!run) return <div style={{ color: "#8EA0BF", fontFamily: CODE_FONT, fontSize: 13 }}>Output appears here when you press ▶ Run.</div>;
  const err = run.error;
  return (
    <>
      {(run.stdout || run.waiting) && (
        <pre style={{ margin: 0, fontFamily: CODE_FONT, fontSize: 13.5, lineHeight: 1.55, whiteSpace: "pre-wrap", color: T.termText }}>
          {run.stdout}{run.waiting && onInput && <ConsoleInput onSubmit={onInput} />}
        </pre>
      )}
      {run.waiting && onInput && <WaitingNote />}
      {!run.stdout && !run.waiting && !err && <div style={{ color: "#8EA0BF", fontFamily: CODE_FONT, fontSize: 13 }}>{run.gui ? "(your window is in the box below)" : "(the program ran but printed nothing)"}</div>}
      {err && (
        <pre style={{ margin: run.stdout ? "8px 0 0" : 0, fontFamily: CODE_FONT, fontSize: 13, whiteSpace: "pre-wrap", color: T.termErr }}>
          {err.type === "CompileError"
            ? run.compileErrors.map((e) => `${run.className}.java:${e.line}: error: ${e.msg}`).join("\n")
            : err.type === "HarnessError" ? `The lab's checker could not use your class: ${err.msg}`
              : run.trace || `Exception in thread "main" ${err.type}${err.line ? ` (line ${err.line})` : ""}`}
        </pre>
      )}
    </>
  );
}

function CoachCard({ c }) {
  return (
    <div style={{ background: tint(T.red, "10"), border: `1px solid ${tint(T.red, "44")}`, borderRadius: 10, padding: "12px 14px" }}>
      <div style={{ color: T.red, fontWeight: 700, fontSize: 14, marginBottom: 4 }}>🩺 {c.title}</div>
      {c.src && <div style={{ fontFamily: CODE_FONT, fontSize: 13, background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, padding: "4px 8px", margin: "6px 0", color: T.text }}><span style={{ color: T.muted }}>line {c.line}: </span>{c.src}</div>}
      <div style={{ color: T.slate, fontSize: 13.5, lineHeight: 1.6 }}>{c.body}</div>
      {c.tip && <div style={{ color: T.text, fontSize: 13.5, marginTop: 6 }}>👉 {c.tip}</div>}
    </div>
  );
}

const label = (t) => <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: 1.2, color: T.bronze, margin: "14px 0 4px" }}>{t}</div>;

export default function LabCode({ unitId, index, count, part, starter, passed, onPass, onCheck, onPaste }) {
  // Kept on this device and in the student's account as program p1, p2, ... of the
  // experiment (src/shell/programs.js). fh-lab-code:<unitId>:<n> is the key used
  // before programs were kept per student (still read once).
  const prog = useSavedProgram({ unitId, progId: `p${index + 1}`, starter, solved: passed, oldKey: `fh-lab-code:${unitId}:${index}` });
  const { code, setCode } = prog;
  const [status, setStatus] = useState("idle");
  const [busy, setBusy] = useState(null);
  const [lastRun, setLastRun] = useState(null);
  const [verdict, setVerdict] = useState(null);
  const [fails, setFails] = useState(0);
  const [hintsShown, setHintsShown] = useState(0);
  const slot = useRef(null);
  const hints = part.hints || [];
  const teacher = useTeacher();   // role.js: a teacher account may paste

  useEffect(() => { warmUp(); return onStatus(setStatus); }, []);
  useEffect(() => {
    if (!part.gui) return undefined;
    const el = slot.current;
    attachDisplay(el);
    return () => detachDisplay(el);
  }, [part.gui]);

  // ▶ Run is a plain Java run: no test input. The student types what the program asks for
  // in the output box (kit/RunConsole.jsx); each line runs it again with everything typed so far.
  // Only ✓ Check uses the tests' inputs.
  const typedIn = useRef([]);
  const run = async (line) => {
    if (busy) return;
    const more = typeof line === "string";
    typedIn.current = more ? [...typedIn.current, line] : [];
    setBusy("run"); setVerdict(null);
    if (more) setLastRun((r) => withTyped(r, line));
    const res = asConsole(await runLab(code, { inputs: typedIn.current, timeoutMs: part.timeoutMs || 6000, gui: part.gui }));
    setLastRun({ ...res, gui: part.gui });
    setBusy(null);
  };

  const check = async () => {
    if (busy) return;
    setBusy("check");
    const v = await gradeLab(part, code);
    setLastRun(v.first ? { ...v.first, gui: part.gui } : null);
    setVerdict(v);
    setBusy(null);
    onCheck?.({ ok: v.ok, failed: v.items.filter((i) => !i.ok).map((i) => i.label).slice(0, 6) });
    // A passed program goes to the student's account (unless it is already there as it is).
    if (v.ok) { if (!passed) onPass?.(); prog.saveSolved(code); }
    else { setFails((f) => f + 1); setHintsShown((h) => Math.min(hints.length, Math.max(h, fails))); }
  };

  const runCoach = useMemo(() => (lastRun?.error && !verdict && lastRun.error.type !== "HarnessError" ? coach(lastRun.error, code) : null), [lastRun, verdict]); // eslint-disable-line
  const btn = (bg, fg = "#fff", disabled = false) => ({
    padding: "10px 18px", borderRadius: 8, border: "none", background: disabled ? T.borderStrong : bg, color: fg,
    fontWeight: 700, fontSize: 14, cursor: disabled ? "not-allowed" : "pointer", fontFamily: "inherit",
  });
  const shownTest = (part.tests || []).find((t) => !t.hidden && t.expect !== undefined);

  return (
    <div style={{ background: T.card, border: `1.5px solid ${passed ? tint(T.green, "66") : T.border}`, borderRadius: 14, padding: 18, marginTop: 18 }}>
      <div className="fh-ex">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
            <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.2, fontWeight: 700, color: "#fff", background: T.blue, padding: "3px 8px", borderRadius: 5 }}>
              CODE IT{count > 1 ? ` · PROGRAM ${index + 1} OF ${count}` : ""}
            </span>
            {passed && <span style={{ fontSize: 12, fontWeight: 700, color: T.green }}>✓ Passed</span>}
          </div>
          <div style={{ fontSize: 17, fontWeight: 700, color: T.text, fontFamily: CODE_FONT }}>{part.file}</div>
          <div style={{ fontSize: 14.5, color: T.slate, lineHeight: 1.65, marginTop: 6 }}>{part.task}</div>
          <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.6, marginTop: 8 }}>
            The // Step comments are your algorithm. Type each ✎ line yourself (the first key you type replaces the ✎ note).{teacher ? "" : " Pasting is switched off."}
          </div>
          {teacher && (
            <div style={{ fontSize: 13, color: T.slate, lineHeight: 1.6, marginTop: 8 }}>
              <TeacherTag>Pasting is on because this is a teacher account</TeacherTag>{" "}
              The full program is in the Model program tab (sent by the backend to teacher accounts only; it is not in the published site).
            </div>
          )}

          {shownTest && (
            <>
              {label(shownTest.checkClass ? `WHAT THE CHECKER SHOULD SEE: ${shownTest.label?.toUpperCase() || ""}` : `EXPECTED OUTPUT${shownTest.inputs?.length ? ` (WHEN THE USER TYPES ${shownTest.inputs.map((x) => `"${x}"`).join(", ")})` : ""}`)}
              <pre style={{ margin: 0, fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13.5, lineHeight: 1.55, background: T.termBg, color: T.termText, borderRadius: 8, padding: "10px 12px", whiteSpace: "pre-wrap", maxHeight: 300, overflow: "auto" }}>{norm(shownTest.expect)}</pre>
            </>
          )}
          {part.expectNote && (<>{label("EXPECTED OUTPUT")}<div style={{ fontSize: 14, color: T.slate, lineHeight: 1.6, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 12px" }}>{part.expectNote}</div></>)}
          {part.images?.length > 0 && (
            <>
              {label("WHAT YOUR WINDOW SHOULD LOOK LIKE")}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {part.images.map((im) => (
                  <figure key={im.src} style={{ margin: 0 }}>
                    <img src={im.src} alt={im.caption} style={{ maxWidth: "100%", border: `1px solid ${T.border}`, borderRadius: 8, display: "block" }} />
                    <figcaption style={{ fontSize: 12.5, color: T.muted, marginTop: 4 }}>{im.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}

          {hints.length > 0 && (
            <div style={{ marginTop: 14 }}>
              {hints.slice(0, hintsShown).map((h, i) => (
                <div key={i} style={{ background: tint(T.amber, "1A"), border: `1px solid ${tint(T.amber, "66")}`, borderRadius: 8, padding: "8px 12px", fontSize: 13.5, color: T.text, marginBottom: 6, lineHeight: 1.55 }}>
                  💡 <strong>Hint {i + 1}:</strong> {h}
                </div>
              ))}
              {hintsShown < hints.length && (
                <button onClick={() => setHintsShown((h) => h + 1)} disabled={fails === 0 && !lastRun}
                  style={{ background: "none", border: "none", color: fails === 0 && !lastRun ? T.muted : T.bronze, fontWeight: 700, fontSize: 13, cursor: "pointer", padding: 0, fontFamily: "inherit" }}>
                  {fails === 0 && !lastRun ? "💡 Hints unlock after your first Run or Check" : `💡 I'm stuck: show hint ${hintsShown + 1}`}
                </button>
              )}
            </div>
          )}
        </div>

        <div style={{ minWidth: 0 }}>
          {teacher
            ? <CodeEditor value={code} onChange={setCode} onRun={() => run()} minLines={18} label={part.file} members={memberListOn({ unitId, teacher })} allowPaste />
            : <PasteBlockedEditor value={code} onChange={setCode} onRun={() => run()} minLines={18} label={part.file} members={memberListOn({ unitId, teacher })} onBlocked={(via) => onPaste?.(via)} />}
          <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap", alignItems: "center" }}>
            <button onClick={() => run()} disabled={!!busy || status === "failed"} style={btn(T.navy, "#fff", !!busy)}>{busy === "run" ? "Running…" : "▶ Run"}</button>
            <button onClick={check} disabled={!!busy || status === "failed"} style={btn(T.green, "#fff", !!busy)}>{busy === "check" ? "Checking…" : "✓ Check my program"}</button>
            {code !== starter && (
              <button onClick={() => { if (window.confirm("Start again from the half-filled program? What you typed in this program is lost.")) { setCode(starter); setLastRun(null); setVerdict(null); } }}
                style={{ ...btn("transparent", T.slate), border: `1px solid ${T.border}`, fontWeight: 600 }}>↺ Reset</button>
            )}
            <span style={{ fontSize: 12, color: T.muted, marginLeft: "auto" }}>
              {status === "loading" && !busy && "⏳ Starting Java (the first visit takes about 30 s)…"}
              {busy && status !== "ready" && "⏳ Waiting for Java to start…"}
              {busy && status === "ready" && part.gui && "⏳ Windows take a few seconds (longer the first time)…"}
              {status === "failed" && <span style={{ color: T.red }}>Java couldn't start. Check your internet and reload.</span>}
            </span>
          </div>

          <div style={{ marginTop: 10, background: T.termBg, borderRadius: 10, padding: "10px 14px", minHeight: 70, maxHeight: 340, overflow: "auto" }}>
            <div style={{ fontFamily: MONO, fontSize: 10, letterSpacing: 1.4, color: "#8EA0BF", marginBottom: 6 }}>OUTPUT</div>
            <Terminal run={lastRun} onInput={run} />
          </div>

          {part.gui && (
            <>
              {label("YOUR WINDOW (PRESS ▶ RUN, THEN USE IT HERE)")}
              <div ref={slot} style={{ border: `1.5px solid ${T.borderStrong}`, borderRadius: 10, overflow: "hidden", background: "#eee", minHeight: 380, maxWidth: 560 }} />
            </>
          )}

          {runCoach && <div style={{ marginTop: 10 }}><CoachCard c={runCoach} /></div>}
          {verdict && (
            <div style={{ marginTop: 10 }}>
              {verdict.ok ? (
                <div style={{ background: tint(T.green, "14"), border: `1.5px solid ${T.green}`, borderRadius: 10, padding: "12px 14px", color: T.green, fontWeight: 700, fontSize: 14.5 }}>
                  🎉 Every check passed.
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
          {/* "passed" is kept per device by LabPage; with the account in reach, its solved copy decides. */}
          {!verdict?.ok && <ResumeLater prog={prog} passed={passed && (!prog.available || prog.accountSolved)} where="experiment" />}
        </div>
      </div>
    </div>
  );
}
