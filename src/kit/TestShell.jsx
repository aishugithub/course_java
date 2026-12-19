// ── TestShell: a timed, one-attempt class test (CA tests, 2026-12-19) ──
// A unit file supplies the questions (same shape as a lesson quiz:
// { q, code?, options, answer, explain }, in a `const quiz = [...]` so the
// course manifest and the class dashboard can name them) and the time allowed.
//
// How it differs from a lesson quiz:
//   - no feedback while answering; answers can be changed until "Submit";
//   - a timer (default 30 minutes) that submits by itself at zero;
//   - one attempt per student: the attempt is kept in the account as the
//     pseudo-unit "<unitId>@test:<score>of<total>" (Progress tab, resent later
//     if the network fails) and as a quiz_result event (first try = the mark
//     on the class dashboard); a reload keeps the answers and the clock;
//   - question order and option order are shuffled per student (seeded by
//     the login), so neighbours see different screens; wrong answers are
//     reported by the ORIGINAL question number;
//   - the student sees only the score, never the answer key, so the paper
//     can be given to another class later;
//   - a teacher account sees the answer key (tagged) and can try the test;
//     a teacher's try is not recorded.
// The module that holds a test is defaultOff in course.config.js: the
// teacher opens it from the admin console when the class sits the test.

import { useEffect, useMemo, useRef, useState } from "react";
import { P, H, Note, CodeBlock, btnStyle } from "./Lesson.jsx";
import { T, FONT, MONO, tint } from "./theme.js";
import { logEvent } from "../shell/analytics.js";
import { useTeacher } from "../shell/role.js";
import { TeacherTag } from "../shell/TeacherBanner.jsx";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

// Small seeded shuffle, so the same student always gets the same order.
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function shuffled(n, rand) { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

const readJson = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
const writeJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } };
const clock = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

function Card({ children, color = T.border, bg = T.card, style }) {
  return <div style={{ background: bg, border: `1.5px solid ${color}`, borderRadius: 14, padding: "18px 20px", maxWidth: 860, ...style }}>{children}</div>;
}

// The answer key, for a teacher account only.
function AnswerKey({ questions }) {
  return (
    <div style={{ maxWidth: 900 }}>
      <div style={{ marginBottom: 12 }}><TeacherTag /></div>
      {questions.map((q, i) => (
        <div key={i} style={{ borderTop: `1px solid ${T.border}`, padding: "14px 0" }}>
          <div style={{ fontWeight: 700, fontSize: 15.5, marginBottom: 8 }}>Q{i + 1}. {q.q}</div>
          {q.code && <div style={{ marginBottom: 8 }}><CodeBlock code={q.code} /></div>}
          {q.options.map((o, j) => (
            <div key={j} style={{ fontSize: 14, padding: "3px 0", color: j === q.answer ? T.green : T.slate, fontWeight: j === q.answer ? 700 : 400, fontFamily: /[;{}=]/.test(o) ? MONO : "inherit" }}>
              {j === q.answer ? "✓ " : "\u00a0\u00a0 "}{LETTERS[j]}. {o}
            </div>
          ))}
          <div style={{ marginTop: 6, fontSize: 13.5, color: T.slate, background: tint(T.purple, "10"), borderRadius: 8, padding: "8px 12px" }}>💡 {q.explain}</div>
        </div>
      ))}
    </div>
  );
}

export default function TestShell({ unitId, crumb, title, about, minutes = 30, quiz: questions, student, challengeProgress = [], onStageComplete, onUnitComplete }) {
  const teacher = useTeacher();
  const login = student?.rollNo || "";
  const key = `fh-test:${login || "guest"}:${unitId}`;
  const total = questions.length;

  // Per-student order of questions and of the options inside each question.
  const order = useMemo(() => {
    const rand = rng(hash(`${login}|${unitId}`));
    const qs = shuffled(total, rand);
    return qs.map((qi) => ({ qi, opts: shuffled(questions[qi].options.length, rand) }));
  }, [login, unitId, total, questions]);

  const [saved, setSaved] = useState(() => readJson(key));          // { startedAt, answers, result }
  const [cur, setCur] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [confirming, setConfirming] = useState(false);
  const [sending, setSending] = useState(null);                     // null | "busy" | "ok" | "fail"
  const [view, setView] = useState("test");                         // teacher: "test" | "key"
  const submittedRef = useRef(false);

  // The account already holds an attempt (another computer, or a cleared browser).
  const doneInAccount = challengeProgress.find((p) => p.startsWith(`${unitId}@test`));
  const accountScore = doneInAccount && /@test:(\d+)of(\d+)$/.exec(doneInAccount);
  const answers = saved?.answers || {};
  const result = saved?.result || null;
  const started = !!saved?.startedAt && !result;
  const left = started ? Math.min(minutes * 60000, saved.startedAt + minutes * 60000 - now) : minutes * 60000;

  const store = (next) => { setSaved(next); writeJson(key, next); };

  const start = () => { const t = Date.now(); setNow(t); store({ startedAt: t, answers: {} }); setCur(0); window.scrollTo({ top: 0 }); };
  const choose = (qi, oi) => store({ ...saved, answers: { ...answers, [qi]: oi } });

  const send = (res) => {
    if (teacher || !student) return;
    setSending("busy");
    const p = onStageComplete?.(`${unitId}@test:${res.score}of${res.total}`, res);
    Promise.resolve(p).then((r) => setSending(r && r.success ? "ok" : "fail"), () => setSending("fail"));
  };

  const submit = (auto = false) => {
    if (submittedRef.current || !saved?.startedAt || saved.result) return;
    submittedRef.current = true;
    let score = 0;
    const wrong = [];
    questions.forEach((q, i) => { if (answers[i] === q.answer) score += 1; else wrong.push(i + 1); });
    const secs = Math.round((Math.min(Date.now(), saved.startedAt + minutes * 60000) - saved.startedAt) / 1000);
    const res = { score, total, wrong, answered: Object.keys(answers).length, secs, auto, at: new Date().toISOString() };
    store({ ...saved, result: res });
    setConfirming(false);
    window.scrollTo({ top: 0 });
    if (!teacher && student) {
      logEvent("quiz_result", { unitId, userId: login, detail: JSON.stringify({ score, total, wrong }) });
      send(res);
    }
  };

  // The clock: tick every second while the test is on; submit at zero.
  useEffect(() => {
    if (!started) return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [started]);
  useEffect(() => { if (started && left <= 0) submit(true); }); // eslint-disable-line react-hooks/exhaustive-deps

  const answeredCount = Object.keys(answers).length;
  const low = started && left < 5 * 60000;

  // ── Header ──
  const header = (
    <div style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,.96)", backdropFilter: "blur(6px)", borderBottom: `1px solid ${T.border}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px var(--pad) 10px calc(var(--pad) + 44px)" }}>
        <div style={{ fontSize: 24 }} aria-hidden>📝</div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.4, color: T.bronze }}>{crumb}</div>
          <div style={{ fontSize: 17, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{title}</div>
        </div>
        {started && (
          <div style={{ marginLeft: "auto", textAlign: "right", whiteSpace: "nowrap" }}>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 700, color: low ? T.red : T.text }} aria-live="polite">⏱ {clock(left)}</div>
            <div style={{ fontSize: 12, color: T.slate }}>{answeredCount} of {total} answered</div>
          </div>
        )}
      </div>
      {teacher && (
        <div style={{ display: "flex", gap: 6, padding: "0 var(--pad) 8px" }}>
          {[["test", "The test"], ["key", "Answer key"]].map(([v, label]) => (
            <button key={v} onClick={() => setView(v)} style={{ padding: "7px 14px", borderRadius: 999, border: `1.5px solid ${view === v ? T.navy : T.border}`, background: view === v ? T.navy : T.card, color: view === v ? "#fff" : T.slate, fontSize: 13, fontWeight: view === v ? 700 : 500, cursor: "pointer", fontFamily: "inherit" }}>{label}</button>
          ))}
        </div>
      )}
    </div>
  );

  let body;
  if (teacher && view === "key") {
    body = <><H kicker="TEACHER ACCOUNT">Answer key</H><P>Questions in their original order. Each student sees them in a shuffled order, with the options shuffled too; the class dashboard names wrong answers by these numbers.</P><AnswerKey questions={questions} /></>;
  } else if (!student) {
    body = (
      <Card color={T.amber} bg={tint(T.amber, "12")}>
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>🔐 Sign in to take this test</div>
        <P>This is a class test: your mark goes to your teacher, so it needs your account. Go back to the dashboard and sign in first.</P>
      </Card>
    );
  } else if (result) {
    body = (
      <Card color={T.green} bg={`linear-gradient(135deg, ${tint(T.amber, "18")}, ${tint(T.green, "14")})`}>
        <div style={{ fontSize: 40 }}>✅</div>
        <div style={{ fontWeight: 700, fontSize: 22, margin: "4px 0 6px" }}>Test submitted{result.auto ? " (time ran out)" : ""}</div>
        <div style={{ fontSize: 30, fontWeight: 700, margin: "4px 0 10px" }}>Your score: {result.score} / {result.total}</div>
        <P>You answered {result.answered} of {result.total} questions. Your teacher will go through the answers in class.</P>
        {teacher ? (
          <Note color={T.blue} icon="🎓">Teacher account: this try is not recorded. <button onClick={() => { submittedRef.current = false; store(null); }} style={{ background: "none", border: "none", color: T.blue, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 14.5, padding: 0 }}>Take it again</button></Note>
        ) : sending === "busy" ? (
          <P>⏳ Saving your answers in your account…</P>
        ) : sending === "fail" ? (
          <Note color={T.red} icon="📡">Your answers are kept on this computer, but the course server could not be reached just now. They will be sent the next time this browser opens the course. If you can, press <button onClick={() => send(result)} style={{ background: "none", border: "none", color: T.blue, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 14.5, padding: 0 }}>Try again</button>, and tell your teacher.</Note>
        ) : (
          <P>✔️ Your answers are saved in your account.</P>
        )}
        {!teacher && <button onClick={() => onUnitComplete?.({ test: true, score: result.score, of: result.total })} style={{ ...btnStyle(T.green), marginTop: 6 }}>Back to the dashboard</button>}
      </Card>
    );
  } else if (doneInAccount && !teacher) {
    body = (
      <Card color={T.green}>
        <div style={{ fontWeight: 700, fontSize: 19, marginBottom: 6 }}>✅ You have already taken this test</div>
        {accountScore && <div style={{ fontSize: 22, fontWeight: 700, margin: "4px 0 10px" }}>Your score: {accountScore[1]} / {accountScore[2]}</div>}
        <P>A test can be taken once. Your answers are saved in your account.</P>
        <button onClick={() => onUnitComplete?.({ test: true })} style={btnStyle(T.green)}>Back to the dashboard</button>
      </Card>
    );
  } else if (!started) {
    body = (
      <>
        <H kicker="CLASS TEST">{title}</H>
        {about && <P>{about}</P>}
        <Card color={T.navy} style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Before you start</div>
          <ul style={{ margin: 0, paddingLeft: 20, color: T.slate, fontSize: 14.5, lineHeight: 1.8 }}>
            <li><strong>{total} questions</strong>, one mark each, no negative marks.</li>
            <li><strong>{minutes} minutes.</strong> The clock starts when you press Start and keeps running if you close the page. At 0:00 the test submits itself.</li>
            <li>Move between questions freely and change any answer until you press <strong>Submit test</strong>.</li>
            <li><strong>One attempt only.</strong> Do not run any code: work it out in your head or on paper.</li>
          </ul>
        </Card>
        {teacher && <Note color={T.blue} icon="🎓">Teacher account: you can try the test; your try is not recorded. The <strong>Answer key</strong> tab above has every answer with its explanation.</Note>}
        <button onClick={start} style={{ ...btnStyle(T.green), marginTop: 16, fontSize: 16, padding: "13px 26px" }}>Start the test →</button>
      </>
    );
  } else {
    const { qi, opts } = order[cur];
    const q = questions[qi];
    body = (
      <div style={{ maxWidth: 860 }}>
        {/* question palette */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }} aria-label="Questions">
          {order.map((o, i) => {
            const on = i === cur, done = answers[o.qi] !== undefined;
            return (
              <button key={i} onClick={() => setCur(i)} aria-current={on ? "true" : undefined} title={done ? "Answered" : "Not answered yet"}
                style={{ width: 38, height: 38, borderRadius: 9, border: `2px solid ${on ? T.amber : done ? T.navy : T.border}`, background: done ? T.navy : T.card, color: done ? "#fff" : T.slate, fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>
                {i + 1}
              </button>
            );
          })}
        </div>

        <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.4, marginBottom: 8 }}>QUESTION {cur + 1} OF {total}</div>
        <div style={{ color: T.text, fontWeight: 700, fontSize: 17, marginBottom: 12, lineHeight: 1.5 }}>{q.q}</div>
        {q.code && <div style={{ marginBottom: 12 }}><CodeBlock code={q.code} /></div>}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }} role="radiogroup">
          {opts.map((oi, k) => {
            const picked = answers[qi] === oi;
            const text = q.options[oi];
            return (
              <button key={oi} role="radio" aria-checked={picked} onClick={() => choose(qi, oi)}
                style={{ textAlign: "left", padding: "11px 14px", borderRadius: 9, background: picked ? tint(T.blue, "14") : T.card, border: `1.5px solid ${picked ? T.blue : T.border}`, color: T.text, fontSize: 14.5, cursor: "pointer", fontFamily: "inherit", display: "flex", gap: 10, alignItems: "baseline" }}>
                <span style={{ fontWeight: 700, color: picked ? T.blue : T.muted, flexShrink: 0 }}>{picked ? "●" : "○"} {LETTERS[k]}.</span>
                <span style={{ fontFamily: /[;{}=]/.test(text) ? MONO : "inherit", whiteSpace: "pre-wrap" }}>{text}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap", alignItems: "center" }}>
          <button disabled={cur === 0} onClick={() => setCur(cur - 1)} style={{ ...btnStyle(T.card, T.text, cur === 0), border: `1px solid ${T.border}` }}>← Previous</button>
          {cur < total - 1
            ? <button onClick={() => setCur(cur + 1)} style={btnStyle()}>Next →</button>
            : <button onClick={() => setConfirming(true)} style={btnStyle(T.green)}>Submit test</button>}
          {cur < total - 1 && <button onClick={() => setConfirming(true)} style={{ ...btnStyle(T.card, T.green), border: `1.5px solid ${T.green}`, marginLeft: "auto" }}>Submit test</button>}
        </div>

        {confirming && (
          <Card color={T.amber} bg={tint(T.amber, "14")} style={{ marginTop: 18 }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>Submit the test?</div>
            <P>You have answered <strong>{answeredCount} of {total}</strong> questions.{answeredCount < total ? " Unanswered questions get no mark." : ""} After submitting you cannot change any answer.</P>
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
