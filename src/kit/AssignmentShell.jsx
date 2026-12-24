// ── AssignmentShell: a CA assignment that everyone finishes (CA3 Component 2, 2026-12-21) ──
// Like a class test (TestShell.jsx: one sitting, a clock, one attempt, opened by
// the teacher in the admin console, retests, teacher answer key), but it TEACHES:
//
//   - multiple choice: a wrong pick is crossed out and a hint appears; the
//     student picks again until right, then sees the explanation.
//     Mark: 1 on the first try, 0.75 after one hint, 0.5 after two, 0.25 after three.
//   - write a program: the student picks "I'll write it myself" (the normal
//     editor: Run, Check, error coach, hints unlock after failed checks) or
//     "Guide me line by line" (GuidedTyping.jsx: every line with a comment that
//     explains it). Mark: 1 with no hint, 0.75 after one hint, 0.5 after two or
//     more, 0.5 when guided. A program can switch to the guide at any time.
//   - an unfinished question at submit (or when the clock runs out) gets 0.
//
// The unit file lists the questions in `const quiz = [...]` (double-quoted q:,
// read by the course manifest for the class dashboard):
//   { q, code?, options, answer, hints: [h1, h2], explain }        multiple choice
//   { q, program: { kind: "write", id, title, task, tests, hints, solution } }
// In a program spec `kind` comes BEFORE `id`, so the manifest does not count the
// programs as lesson programs. The solution carries teaching comments: comment
// lines belong to the code line under them (the guide shows them).
//
// Records: the mark goes to the account as "<unitId>@test<k>:<score>of<total>"
// (part marks, e.g. 17.25of20; Admin.gs and ClassDashboard.gs read them) and a
// quiz_result event: { score, total, wrong (questions below full mark), marks,
// attempt, kind: "assignment" }. Nothing to review later: every student saw
// every answer. The work in progress is kept on this computer
// (fh-test:<login>:<unitId>[:try<k>]), so a reload keeps it and the clock.
//
// Effort check (2026-12-21, src/kit/effort.js): the time each question was open,
// the time away from the page, the time of every pick, and the program typing
// speed go into the quiz_result event as `effort`, with flags for picks made too
// soon after a hint ("blind"), fast wrong first picks ("guess") and programs done
// faster than a beginner can type ("fast"). No wait is forced after a wrong pick
// (it would only send students to look the answer up first). The teacher sees it
// on the class dashboard (Class tests); the student does not. The question,
// options, hints and task cannot be selected or copied (a screenshot still can;
// that is accepted): the editor and the guide's typing box stay normal.

import { useEffect, useMemo, useRef, useState } from "react";
import { P, H, Note, CodeBlock, btnStyle } from "./Lesson.jsx";
import { T, FONT, MONO, CODE_FONT, tint } from "./theme.js";
import { logEvent } from "../shell/analytics.js";
import { useTeacher } from "../shell/role.js";
import { testOpen, useVisibility } from "../shell/visibility.js";
import { attemptOf, markOf, earlierMark, markRecord } from "./testAttempts.js";
import { TeacherTag } from "../shell/TeacherBanner.jsx";
import { LETTERS, hash, rng, shuffled, readJson, writeJson, clock, Card } from "./TestShell.jsx";
import CodeExercise from "./CodeExercise.jsx";
import GuidedTyping from "./GuidedTyping.jsx";
import { norm } from "./javaCoach.js";
import { LABELS, summarize, forEvent, flagText } from "./effort.js";

const isProg = (q) => !!q.program;
// The question, options, hints and task cannot be selected or copied (so not
// pasted into a chatbot); the code editor and the guide's typing box can.
const NOSELECT_CSS = ".fh-noselect{-webkit-user-select:none;user-select:none}"
  + ".fh-noselect textarea,.fh-noselect input{-webkit-user-select:text;user-select:text}";
const typing = (el) => !!el?.closest?.("textarea, input");
const noCopy = (e) => { if (!typing(e.target)) e.preventDefault(); };
const round2 = (x) => Math.round(x * 100) / 100;
const fmt = (x) => String(round2(x));

// The mark of one question from its state.
export function markOfItem(q, it) {
  if (!it?.done) return 0;
  if (isProg(q)) return it.guided ? 0.5 : Math.max(0.5, 1 - 0.25 * (it.hints || 0));
  return Math.max(0.25, 1 - 0.25 * (it.wrong?.length || 0));
}
function howDone(q, it) {
  if (!it?.done) return "not finished";
  if (isProg(q)) return it.guided ? "guided line by line" : it.hints ? `after ${it.hints} hint${it.hints > 1 ? "s" : ""}` : "on your own";
  const w = it.wrong?.length || 0;
  return w ? `after ${w} hint${w > 1 ? "s" : ""}` : "first try";
}

// The answer key, for a teacher account only.
function AnswerKey({ questions }) {
  return (
    <div style={{ maxWidth: 900 }}>
      <div style={{ marginBottom: 12 }}><TeacherTag /></div>
      {questions.map((q, i) => (
        <div key={i} style={{ borderTop: `1px solid ${T.border}`, padding: "14px 0" }}>
          <div style={{ fontWeight: 700, fontSize: 15.5, marginBottom: 8 }}>Q{i + 1}. {q.q}</div>
          {isProg(q) ? (
            <>
              <div style={{ fontSize: 14, color: T.slate, marginBottom: 8, lineHeight: 1.6 }}>{q.program.task}</div>
              {(q.program.hints || []).map((h, j) => <div key={j} style={{ fontSize: 13.5, color: T.slate, padding: "2px 0" }}>💡 Hint {j + 1}: {h}</div>)}
              <div style={{ marginTop: 8 }}><CodeBlock code={q.program.solution} /></div>
            </>
          ) : (
            <>
              {q.code && <div style={{ marginBottom: 8 }}><CodeBlock code={q.code} /></div>}
              {q.options.map((o, j) => (
                <div key={j} style={{ fontSize: 14, padding: "3px 0", color: j === q.answer ? T.green : T.slate, fontWeight: j === q.answer ? 700 : 400, fontFamily: /[;{}=]/.test(o) ? MONO : "inherit" }}>
                  {j === q.answer ? "✓ " : "\u00a0\u00a0 "}{LETTERS[j]}. {o}
                </div>
              ))}
              {(q.hints || []).map((h, j) => <div key={j} style={{ fontSize: 13.5, color: T.slate, padding: "2px 0" }}>💡 Hint {j + 1}: {h}</div>)}
              <div style={{ marginTop: 6, fontSize: 13.5, color: T.slate, background: tint(T.purple, "10"), borderRadius: 8, padding: "8px 12px" }}>✓ {q.explain}</div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

function ChoiceQuestion({ q, opts, it, onPick }) {
  const wrong = it?.wrong || [];
  const done = !!it?.done;
  return (
    <>
      {q.code && <div style={{ marginBottom: 12 }}><CodeBlock code={q.code} /></div>}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }} role="radiogroup">
        {opts.map((oi, k) => {
          const isWrong = wrong.includes(oi), isRight = done && oi === q.answer;
          const c = isRight ? T.green : isWrong ? T.red : null;
          const text = q.options[oi];
          return (
            <button key={oi} role="radio" aria-checked={isRight} disabled={done || isWrong} onClick={() => onPick(oi)}
              style={{ textAlign: "left", padding: "11px 14px", borderRadius: 9, background: c ? tint(c, "12") : T.card, border: `1.5px solid ${c || T.border}`, color: isWrong ? T.muted : T.text, fontSize: 14.5, cursor: done || isWrong ? "default" : "pointer", fontFamily: "inherit", display: "flex", gap: 10, alignItems: "baseline", opacity: done && !isRight ? 0.6 : 1 }}>
              <span style={{ fontWeight: 700, color: c || T.muted, flexShrink: 0 }}>{isRight ? "✓" : isWrong ? "✗" : "○"} {LETTERS[k]}.</span>
              <span style={{ fontFamily: /[;{}=]/.test(text) ? MONO : "inherit", whiteSpace: "pre-wrap", textDecoration: isWrong ? "line-through" : "none" }}>{text}</span>
            </button>
          );
        })}
      </div>
      {wrong.map((_, k) => (
        <div key={k} style={{ marginTop: 10, background: tint(T.amber, "1A"), border: `1px solid ${tint(T.amber, "66")}`, borderRadius: 10, padding: "10px 14px", fontSize: 14, lineHeight: 1.6, color: T.text }}>
          <strong style={{ color: T.red }}>✗ Not that one.</strong> 💡 <strong>Hint {k + 1}:</strong> {q.hints?.[k] || q.explain}
          {k === wrong.length - 1 && !done && <div style={{ color: T.slate, marginTop: 4 }}>Read the hint, think it through, then choose again.</div>}
        </div>
      ))}
      {done && (
        <div style={{ marginTop: 10, background: tint(T.green, "12"), border: `1.5px solid ${T.green}`, borderRadius: 10, padding: "10px 14px", fontSize: 14, lineHeight: 1.6, color: T.text }}>
          <strong style={{ color: T.green }}>✓ Correct.</strong> {q.explain}
        </div>
      )}
    </>
  );
}

// What the class dashboard gets for this attempt (a teacher's own try only: a
// student never sees the effort check).
function EffortCard({ effort }) {
  const c = effort.label === "ok" ? T.green : effort.label === "some" ? T.amber : T.red;
  const m = (s) => (s >= 60 ? `${Math.round(s / 60)} min` : `${s} s`);
  return (
    <Card color={c} bg={tint(c, "10")} style={{ marginTop: 16 }}>
      <div style={{ marginBottom: 6 }}><TeacherTag /></div>
      <div style={{ fontWeight: 700, fontSize: 16 }}>Effort check: {LABELS[effort.label]}</div>
      <div style={{ fontSize: 14, color: T.slate, margin: "4px 0 6px" }}>{m(effort.act)} on the page, {m(effort.away)} away from it. This is what the class dashboard shows for a student.</div>
      {effort.flags.length
        ? <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14, lineHeight: 1.7 }}>{effort.flags.map((f, i) => <li key={i}>{flagText(f)}</li>)}</ul>
        : <div style={{ fontSize: 14 }}>No question was rushed.</div>}
    </Card>
  );
}

function ProgramQuestion({ q, it, setIt }) {
  const spec = q.program;
  const mode = it?.done && !it.guided ? "write" : it?.guided ? "guided" : it?.mode;
  const startGuide = () => setIt({ ...it, mode: "guided", guided: true, gstep: it?.gstep || 0 });
  if (!mode) {
    return (
      <>
        <div style={{ fontSize: 14.5, color: T.slate, lineHeight: 1.65, marginBottom: 12 }}>{spec.task}</div>
        <Card color={T.navy} style={{ marginBottom: 6 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 10 }}>How would you like to do this program?</div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button onClick={() => setIt({ ...it, mode: "write" })} style={{ ...btnStyle(T.green), textAlign: "left", lineHeight: 1.4 }}>✍️ I'll write it myself<div style={{ fontWeight: 400, fontSize: 12.5 }}>Full mark (1) if it passes without a hint</div></button>
            <button onClick={startGuide} style={{ ...btnStyle(T.purple), textAlign: "left", lineHeight: 1.4 }}>🧭 Guide me line by line<div style={{ fontWeight: 400, fontSize: 12.5 }}>Every line explained, you type it: ½ mark</div></button>
          </div>
        </Card>
      </>
    );
  }
  if (mode === "guided") {
    const t0 = spec.tests?.[0];
    return (
      <>
        <div style={{ fontSize: 14.5, color: T.slate, lineHeight: 1.65 }}>{spec.task}</div>
        {t0?.expect !== undefined && (
          <div style={{ marginTop: 10 }}>
            <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: 1.2, color: T.bronze, marginBottom: 4 }}>{t0.look ? "WHAT THE CHECKER SHOULD SEE" : "EXPECTED OUTPUT"}{t0.inputs?.length ? ` (when the user types ${t0.inputs.map((x) => `"${x}"`).join(", ")})` : ""}</div>
            <pre style={{ margin: 0, fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13.5, lineHeight: 1.55, background: T.termBg, color: T.termText, borderRadius: 8, padding: "10px 12px", whiteSpace: "pre-wrap" }}>{norm(t0.expect) || " "}</pre>
          </div>
        )}
        <GuidedTyping solution={spec.solution} gui={!!spec.gui} inputs={t0?.inputs || []} step={it?.gstep || 0} done={!!it?.done}
          onStep={(n) => setIt((cur) => ({ ...cur, gstep: n }))} onDone={() => setIt((cur) => ({ ...cur, done: true }))} />
      </>
    );
  }
  return (
    <>
      <CodeExercise key={spec.id} spec={spec} solved={!!it?.done}
        exam={{ code: it?.code ?? spec.starter ?? "", setCode: (c) => setIt((cur) => ({ ...cur, code: c })), hints: it?.hints || 0,
          onHints: (n) => { if (n > (it?.hints || 0)) setIt((cur) => (cur.done ? cur : { ...cur, hints: Math.max(cur.hints || 0, n) })); } }}
        onPass={(p) => setIt((cur) => ({ ...cur, done: true, hints: Math.max(cur.hints || 0, p?.hints || 0), checks: p?.attempts || 0, runs: p?.runs || 0 }))} />
      {!it?.done && (
        <div style={{ marginTop: 10, fontSize: 13.5, color: T.slate }}>
          Stuck? <button onClick={startGuide} style={{ background: "none", border: "none", color: T.purple, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5, padding: 0 }}>🧭 Switch to the line-by-line guide</button> (this program then counts ½ mark).
        </div>
      )}
    </>
  );
}

export default function AssignmentShell({ unitId, crumb, title, about, minutes = 60, quiz: questions, student, challengeProgress = [], onStageComplete, onUnitComplete }) {
  const teacher = useTeacher();
  useVisibility();
  const login = student?.rollNo || "";
  const total = questions.length;
  const attempt = teacher ? 1 : attemptOf(challengeProgress, unitId);
  const key = `fh-test:${login || "guest"}:${unitId}` + (attempt > 1 ? `:try${attempt}` : "");

  // Per-student order of the options inside each multiple-choice question.
  const opts = useMemo(() => {
    const rand = rng(hash(`${login}|${unitId}`));
    return questions.map((q) => (isProg(q) ? null : shuffled(q.options.length, rand)));
  }, [login, unitId, questions]);

  const [saved, setSaved] = useState(() => readJson(key));          // { startedAt, items, result }
  const [savedKey, setSavedKey] = useState(key);
  if (savedKey !== key) { setSavedKey(key); setSaved(readJson(key)); }
  const savedRef = useRef(saved);
  savedRef.current = saved;
  const [cur, setCur] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [confirming, setConfirming] = useState(false);
  const [sending, setSending] = useState(null);
  const [view, setView] = useState("work");
  const submittedRef = useRef(false);

  const accountMark = markOf(challengeProgress, unitId, attempt);
  const before = attempt > 1 ? earlierMark(challengeProgress, unitId, attempt) : null;
  const open = testOpen(unitId);
  const items = saved?.items || {};
  const result = saved?.result || null;
  const started = !!saved?.startedAt && !result;
  const left = started ? Math.min(minutes * 60000, saved.startedAt + minutes * 60000 - now) : minutes * 60000;

  const store = (next) => { savedRef.current = next; setSaved(next); writeJson(key, next); };
  // Update one question's state (a value or a function of the current one).
  const setItem = (i) => (v) => {
    const s = savedRef.current;
    if (!s || s.result) return;
    const prev = s.items?.[i] || {};
    const nextIt = typeof v === "function" ? v(prev) : v;
    store({ ...s, items: { ...(s.items || {}), [i]: nextIt } });
  };

  const start = () => { const t = Date.now(); setNow(t); store({ startedAt: t, items: {} }); setCur(0); window.scrollTo({ top: 0 }); };

  // Effort check (effort.js): the open question's time, split into time on the
  // page (vms) and time away from it (ams). A segment runs from one change
  // (question, page shown or hidden, focus) to the next, and is closed every
  // 10 seconds too, so a reload loses little.
  const seg = useRef(null);                 // { i, start, present }
  const present = () => typeof document === "undefined" || (document.visibilityState === "visible" && document.hasFocus());
  const closeSeg = () => {
    const g = seg.current;
    seg.current = null;
    if (!g) return;
    const d = Date.now() - g.start;
    if (d > 0) setItem(g.i)((it) => ({ ...it, [g.present ? "vms" : "ams"]: ((g.present ? it.vms : it.ams) || 0) + d }));
  };
  const openSeg = () => { seg.current = { i: cur, start: Date.now(), present: present() }; };
  useEffect(() => {
    if (!started || teacher && view === "key") return undefined;
    openSeg();
    // Each move from the page to elsewhere (another tab, window or app) counts once
    // as a leave on the open question; blur and visibilitychange of one move add one.
    const flip = () => {
      const was = seg.current?.present;
      closeSeg(); openSeg();
      if (was && !seg.current.present) setItem(cur)((it) => ({ ...it, leaves: (it.leaves || 0) + 1 }));
    };
    const id = setInterval(flip, 10000);
    document.addEventListener("visibilitychange", flip);
    window.addEventListener("focus", flip);
    window.addEventListener("blur", flip);
    window.addEventListener("pagehide", closeSeg);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", flip);
      window.removeEventListener("focus", flip);
      window.removeEventListener("blur", flip);
      window.removeEventListener("pagehide", closeSeg);
      closeSeg();
    };
  }, [started, cur, view]); // eslint-disable-line react-hooks/exhaustive-deps
  // Seconds question i has been open (on the page or away) up to now.
  const openSecs = (i, it) => {
    const g = seg.current;
    const live = g && g.i === i ? Date.now() - g.start : 0;
    return Math.round(((it.vms || 0) + (it.ams || 0) + live) / 100) / 10;
  };

  const pick = (i) => (oi) => setItem(i)((it) => {
    if (it.done || (it.wrong || []).includes(oi)) return it;
    const picks = [...(it.picks || []), openSecs(i, it)];
    return oi === questions[i].answer ? { ...it, done: true, picks } : { ...it, wrong: [...(it.wrong || []), oi], picks };
  });

  const send = (res) => {
    if (teacher || !student) return;
    setSending("busy");
    const { effort: _e, ...brief } = res;   // the effort check goes with quiz_result only
    const p = onStageComplete?.(markRecord(unitId, attempt, res.score, res.total), brief);
    Promise.resolve(p).then((r) => setSending(r && r.success ? "ok" : "fail"), () => setSending("fail"));
  };

  const submit = (auto = false) => {
    const s = savedRef.current;
    if (submittedRef.current || !s?.startedAt || s.result) return;
    submittedRef.current = true;
    closeSeg();
    const s2 = savedRef.current || s;
    const effort = summarize(questions, s2.items || {});
    const marks = questions.map((q, i) => markOfItem(q, s2.items?.[i]));
    const score = round2(marks.reduce((a, b) => a + b, 0));
    const wrong = marks.map((m, i) => (m < 1 ? i + 1 : 0)).filter(Boolean);
    const secs = Math.round((Math.min(Date.now(), s.startedAt + minutes * 60000) - s.startedAt) / 1000);
    const res = { score, total, wrong, marks, attempt, kind: "assignment", finished: marks.filter((m) => m > 0).length, secs, auto, at: new Date().toISOString(), effort };
    store({ ...s2, result: res });
    setConfirming(false);
    window.scrollTo({ top: 0 });
    if (!teacher && student) {
      logEvent("quiz_result", { unitId, userId: login, detail: JSON.stringify({ score, total, wrong, marks, attempt, kind: "assignment", effort: forEvent(effort) }) });
      send(res);
    }
  };

  useEffect(() => {
    if (!started) return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [started]);
  useEffect(() => { if (started && left <= 0) submit(true); }); // eslint-disable-line react-hooks/exhaustive-deps

  const doneCount = questions.filter((_, i) => items[i]?.done).length;
  const running = round2(questions.reduce((a, q, i) => a + markOfItem(q, items[i]), 0));
  const low = started && left < 5 * 60000;
  const firstProg = questions.findIndex(isProg);

  const header = (
    <div style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,.96)", backdropFilter: "blur(6px)", borderBottom: `1px solid ${T.border}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px var(--pad) 10px calc(var(--pad) + 44px)" }}>
        <div style={{ fontSize: 24 }} aria-hidden>📘</div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.4, color: T.bronze }}>{crumb}</div>
          <div style={{ fontSize: 17, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{title}</div>
        </div>
        {started && (
          <div style={{ marginLeft: "auto", textAlign: "right", whiteSpace: "nowrap" }}>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 700, color: low ? T.red : T.text }} aria-live="polite">⏱ {clock(left)}</div>
            <div style={{ fontSize: 12, color: T.slate }}>{doneCount} of {total} done · {fmt(running)} marks so far</div>
          </div>
        )}
      </div>
      {teacher && (
        <div style={{ display: "flex", gap: 6, padding: "0 var(--pad) 8px" }}>
          {[["work", "The assignment"], ["key", "Answer key"]].map(([v, label]) => (
            <button key={v} onClick={() => setView(v)} style={{ padding: "7px 14px", borderRadius: 999, border: `1.5px solid ${view === v ? T.navy : T.border}`, background: view === v ? T.navy : T.card, color: view === v ? "#fff" : T.slate, fontSize: 13, fontWeight: view === v ? 700 : 500, cursor: "pointer", fontFamily: "inherit" }}>{label}</button>
          ))}
        </div>
      )}
    </div>
  );

  let body;
  if (teacher && view === "key") {
    body = <><H kicker="TEACHER ACCOUNT">Answer key</H><P>Every question with its answer, its hints in order, and the model programs with the comments the line-by-line guide shows. Students see the options shuffled.</P><AnswerKey questions={questions} /></>;
  } else if (!student) {
    body = (
      <Card color={T.amber} bg={tint(T.amber, "12")}>
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>🔐 Sign in to do this assignment</div>
        <P>Your mark goes to your teacher, so the assignment needs your account. Go back to the dashboard and sign in first.</P>
      </Card>
    );
  } else if (result) {
    body = (
      <>
        <Card color={T.green} bg={`linear-gradient(135deg, ${tint(T.amber, "18")}, ${tint(T.green, "14")})`}>
          <div style={{ fontSize: 40 }}>✅</div>
          <div style={{ fontWeight: 700, fontSize: 22, margin: "4px 0 6px" }}>Assignment submitted{result.auto ? " (time ran out)" : ""}</div>
          <div style={{ fontSize: 30, fontWeight: 700, margin: "4px 0 10px" }}>Your mark: {fmt(result.score)} / {result.total}</div>
          <P>You finished {result.finished} of {result.total} questions.</P>
          {teacher ? (
            <Note color={T.blue} icon="🎓">Teacher account: this try is not recorded. <button onClick={() => { submittedRef.current = false; store(null); }} style={{ background: "none", border: "none", color: T.blue, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 14.5, padding: 0 }}>Do it again</button></Note>
          ) : sending === "busy" ? <P>⏳ Saving your mark in your account…</P>
            : sending === "fail" ? <Note color={T.red} icon="📡">Your mark is kept on this computer, but the course server could not be reached just now. It will be sent the next time this browser opens the course. If you can, press <button onClick={() => send(result)} style={{ background: "none", border: "none", color: T.blue, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 14.5, padding: 0 }}>Try again</button>, and tell your teacher.</Note>
            : <P>✔️ Your mark is saved in your account.</P>}
          {!teacher && <button onClick={() => onUnitComplete?.({ test: true, score: result.score, of: result.total })} style={{ ...btnStyle(T.green), marginTop: 6 }}>Back to the dashboard</button>}
        </Card>
        {teacher && result.effort && <EffortCard effort={result.effort} />}
        <div style={{ height: 22 }} />
        <H kicker="YOUR MARKS">Question by question</H>
        <div style={{ maxWidth: 760, border: `1px solid ${T.border}`, borderRadius: 12, overflow: "hidden", background: T.card }}>
          {questions.map((q, i) => {
            const m = result.marks?.[i] ?? markOfItem(q, items[i]);
            return (
              <div key={i} style={{ display: "flex", gap: 10, padding: "8px 14px", borderTop: i ? `1px solid ${T.border}` : "none", fontSize: 14, alignItems: "baseline" }}>
                <span style={{ fontWeight: 700, width: 36 }}>Q{i + 1}</span>
                <span style={{ flex: 1, color: T.slate }}>{q.q}</span>
                <span style={{ color: T.muted, fontSize: 13, whiteSpace: "nowrap" }}>{howDone(q, items[i])}</span>
                <span style={{ fontWeight: 700, width: 44, textAlign: "right", color: m === 1 ? T.green : m > 0 ? T.amber : T.red }}>{fmt(m)}</span>
              </div>
            );
          })}
        </div>
      </>
    );
  } else if (accountMark && !teacher) {
    body = (
      <Card color={T.green}>
        <div style={{ fontWeight: 700, fontSize: 19, marginBottom: 6 }}>✅ You have already done this assignment</div>
        <div style={{ fontSize: 22, fontWeight: 700, margin: "4px 0 10px" }}>Your mark: {fmt(accountMark.score)} / {accountMark.total}</div>
        <button onClick={() => onUnitComplete?.({ test: true })} style={btnStyle(T.green)}>Back to the dashboard</button>
      </Card>
    );
  } else if (!started && !open) {
    body = (
      <Card color={T.amber} bg={tint(T.amber, "12")}>
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>🔒 This assignment is closed</div>
        <P>Your teacher has not opened this assignment for you. If you should do it, ask your teacher to open it for you.</P>
        <button onClick={() => onUnitComplete?.({ test: true })} style={btnStyle(T.navy)}>Back to the dashboard</button>
      </Card>
    );
  } else if (!started) {
    const nProg = questions.filter(isProg).length;
    body = (
      <>
        <H kicker="CLASS ASSIGNMENT">{title}</H>
        {about && <P>{about}</P>}
        {attempt > 1 && <Note color={T.blue} icon="🔁">Your teacher has given you another attempt.{before ? ` Your earlier mark was ${fmt(before.score)} / ${before.total}.` : ""} You start afresh, and the mark of this attempt replaces the earlier one.</Note>}
        <Card color={T.navy} style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>How this assignment works</div>
          <ul style={{ margin: 0, paddingLeft: 20, color: T.slate, fontSize: 14.5, lineHeight: 1.8 }}>
            <li><strong>{total} questions</strong>, 1 mark each: <strong>{total - nProg} to choose</strong> the answer, then <strong>{nProg} programs to write</strong>.</li>
            <li><strong>Everyone can finish every question.</strong> Choose a wrong answer and you get a hint; read it and choose again. Each hint you need takes ¼ mark off that question.</li>
            <li>For each program, choose: <strong>write it yourself</strong> (hints open after a failed check; ¼ mark off per hint, never below ½), or <strong>be guided line by line</strong>: every line is explained and you type it (½ mark).</li>
            <li><strong>{minutes} minutes, in one sitting.</strong> The clock starts when you press Start and keeps running if you close the page. At 0:00 the assignment submits itself; an unfinished question gets 0.</li>
            <li>Move between questions freely with the numbers at the top. Press <strong>Submit</strong> when you are done.</li>
            <li><strong>Stay on this page until you submit.</strong> Your teacher sees how long you spent on each question and how many times you left this tab or window.</li>
          </ul>
        </Card>
        {teacher && <Note color={T.blue} icon="🎓">Teacher account: you can try the assignment; your try is not recorded. The <strong>Answer key</strong> tab has every answer, hint and model program.</Note>}
        <button onClick={start} style={{ ...btnStyle(T.green), marginTop: 16, fontSize: 16, padding: "13px 26px" }}>Start the assignment →</button>
      </>
    );
  } else {
    const q = questions[cur];
    const it = items[cur];
    body = (
      <div style={{ maxWidth: isProg(q) ? 1200 : 860 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18, alignItems: "center" }} aria-label="Questions">
          {questions.map((qq, i) => {
            const on = i === cur, m = markOfItem(qq, items[i]), done = !!items[i]?.done;
            const c = done ? (m === 1 ? T.green : T.amber) : null;
            return (
              <span key={i} style={{ display: "contents" }}>
                {i === firstProg && firstProg > 0 && <span style={{ width: 10 }} aria-hidden />}
                <button onClick={() => { setCur(i); window.scrollTo({ top: 0 }); }} aria-current={on ? "true" : undefined}
                  title={`${isProg(qq) ? "Program" : "Choose"}: ${done ? `done, ${fmt(m)} mark` : "not done yet"}`}
                  style={{ width: 38, height: 38, borderRadius: 9, border: `2px solid ${on ? T.navy : c || T.border}`, background: c || T.card, color: c ? "#fff" : T.slate, fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>
                  {i + 1}
                </button>
              </span>
            );
          })}
        </div>

        <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.4, marginBottom: 8 }}>
          QUESTION {cur + 1} OF {total} · {isProg(q) ? "WRITE THE PROGRAM" : "CHOOSE THE ANSWER"}
          {it?.done && <span style={{ color: T.green }}> · DONE ({fmt(markOfItem(q, it))} MARK)</span>}
        </div>
        <div className="fh-noselect" onCopy={noCopy} onCut={noCopy} onDragStart={noCopy} onContextMenu={noCopy}>
          <style>{NOSELECT_CSS}</style>
          <div style={{ color: T.text, fontWeight: 700, fontSize: 17, marginBottom: 12, lineHeight: 1.5 }}>{q.q}</div>
          {isProg(q)
            ? <ProgramQuestion key={cur} q={q} it={it} setIt={setItem(cur)} />
            : <ChoiceQuestion q={q} opts={opts[cur]} it={it} onPick={pick(cur)} />}
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap", alignItems: "center" }}>
          <button disabled={cur === 0} onClick={() => { setCur(cur - 1); window.scrollTo({ top: 0 }); }} style={{ ...btnStyle(T.card, T.text, cur === 0), border: `1px solid ${T.border}` }}>← Previous</button>
          {cur < total - 1 && <button onClick={() => { setCur(cur + 1); window.scrollTo({ top: 0 }); }} style={btnStyle()}>Next →</button>}
          <button onClick={() => setConfirming(true)} style={{ ...btnStyle(cur === total - 1 ? T.green : T.card, cur === total - 1 ? "#fff" : T.green), border: `1.5px solid ${T.green}`, marginLeft: "auto" }}>Submit the assignment</button>
        </div>

        {confirming && (
          <Card color={T.amber} bg={tint(T.amber, "14")} style={{ marginTop: 18 }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>Submit the assignment?</div>
            <P>You have finished <strong>{doneCount} of {total}</strong> questions ({fmt(running)} marks so far).{doneCount < total ? " An unfinished question gets 0, and there is still time on the clock to finish it." : ""} After submitting you cannot change anything.</P>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button onClick={() => submit(false)} style={btnStyle(T.green)}>Yes, submit</button>
              <button onClick={() => setConfirming(false)} style={{ ...btnStyle(T.card, T.text), border: `1px solid ${T.border}` }}>Go back to the questions</button>
            </div>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div className="fh-lesson" style={{ background: T.bg, minHeight: "100vh", fontFamily: FONT, color: T.text, paddingBottom: 60, "--pad": "clamp(16px, 3.2vw, 44px)" }}>
      {header}
      <div style={{ padding: "26px var(--pad) 0" }}>{body}</div>
    </div>
  );
}
