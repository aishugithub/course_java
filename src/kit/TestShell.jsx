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
//   - the student sees only the score until the teacher publishes the review
//     for their class (admin console, Class tests): then every question with
//     the right answer, their own answer and whether it was right. So the
//     paper can still go to another class (or an absent student) first;
//   - the answers go to the account too ("<unitId>@ans:..."), so the review
//     works on any computer; the teacher can open the test for single
//     students and allow a retest (a new attempt k: "@test<k>:", "@ans<k>:",
//     testAttempts.js); the latest attempt's mark counts;
//   - a teacher account sees the answer key (tagged) and can try the test;
//     a teacher's try is not recorded;
//   - proctored (proctor.js, 2026-12-21): full screen; leaving the page gives
//     a warning, 3 warnings, the 4th leave submits the answers so far;
//   - a question may name its part (part: "Syntax" / "Logic", the Unit I
//     retest, 2026-12-21): each question shows its part, and the result gives
//     the score of each part (also in the quiz_result event as `parts`).
// The module that holds a test is defaultOff in course.config.js: the
// teacher opens it from the admin console when the class sits the test.

import { useEffect, useMemo, useRef, useState } from "react";
import { P, H, Note, CodeBlock, btnStyle } from "./Lesson.jsx";
import { T, FONT, MONO, tint } from "./theme.js";
import { logEvent } from "../shell/analytics.js";
import { useTeacher } from "../shell/role.js";
import { testOpen, reviewPublished, useVisibility } from "../shell/visibility.js";
import { attemptOf, markOf, earlierMark, answersOf, markRecord, answersRecord, encodeAnswers } from "./testAttempts.js";
import { TeacherTag } from "../shell/TeacherBanner.jsx";
import { useProctor, WARNINGS } from "./proctor.js";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

// Small seeded shuffle, so the same student always gets the same order.
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function shuffled(n, rand) { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

const readJson = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
const writeJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } };
// The score of each part, in the order the parts first appear: [{ part, score, total }].
// `right(i)`: was question i answered right? [] when the questions name no part.
function partScores(questions, right) {
  if (!questions.some((q) => q.part)) return [];
  const out = [];
  questions.forEach((q, i) => {
    const name = q.part || "Other";
    let p = out.find((x) => x.part === name);
    if (!p) out.push(p = { part: name, score: 0, total: 0 });
    p.total += 1;
    if (right(i)) p.score += 1;
  });
  return out;
}
const PART_COLOR = { Syntax: T.blue, Logic: T.purple };
function PartTag({ part }) {
  if (!part) return null;
  const c = PART_COLOR[part] || T.bronze;
  return <span style={{ fontFamily: MONO, fontSize: 11, fontWeight: 700, letterSpacing: 1.2, color: c, background: tint(c, "12"), border: `1px solid ${tint(c, "55")}`, borderRadius: 999, padding: "2px 9px", whiteSpace: "nowrap" }}>{part.toUpperCase()}</span>;
}
function PartLine({ parts, style }) {
  if (!parts || !parts.length) return null;
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", margin: "0 0 10px", ...style }}>
      {parts.map((p) => (
        <span key={p.part} style={{ display: "inline-flex", gap: 8, alignItems: "center", fontSize: 16, fontWeight: 700 }}>
          <PartTag part={p.part} /> {p.score} / {p.total}
        </span>
      ))}
    </div>
  );
}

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
          <div style={{ fontWeight: 700, fontSize: 15.5, marginBottom: 8 }}>Q{i + 1}. {q.q} <PartTag part={q.part} /></div>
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

// The review: every question in the paper's own order, the right answer, the
// student's answer and whether it was right. `ans`: the answer string
// (testAttempts.js); null when no answers are known at all.
function Review({ questions, ans }) {
  const [onlyWrong, setOnlyWrong] = useState(false);
  const rows = questions.map((q, i) => {
    const ch = ans ? ans.charAt(i) : "";
    const picked = /^\d$/.test(ch) ? Number(ch) : ch === "c" ? q.answer : null;
    const right = ch === "c" || picked === q.answer;
    const state = right ? "right" : ch === "x" ? "wrong-unknown" : picked === null ? "none" : "wrong";
    return { q, i, picked, right, state };
  });
  const nRight = rows.filter((r) => r.right).length;
  const parts = ans ? partScores(questions, (i) => rows[i].right) : [];
  const shown = onlyWrong ? rows.filter((r) => !r.right) : rows;
  const chip = (r) => {
    const [txt, c] = r.right ? ["✓ Correct", T.green]
      : r.state === "none" ? ["Not answered", T.amber]
      : ["✗ Wrong", T.red];
    return <span style={{ fontSize: 12.5, fontWeight: 700, color: c, background: tint(c, "14"), border: `1px solid ${tint(c, "55")}`, borderRadius: 999, padding: "2px 10px", whiteSpace: "nowrap" }}>{txt}</span>;
  };
  return (
    <div style={{ maxWidth: 900 }}>
      {!ans && <Note color={T.amber} icon="ℹ️">Your answers were not saved in your account, so this review shows the right answers only.</Note>}
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", margin: "6px 0 10px" }}>
        {ans && <span style={{ fontSize: 14.5, color: T.slate }}><strong style={{ color: T.green }}>{nRight} correct</strong> · <strong style={{ color: T.red }}>{questions.length - nRight} not correct</strong></span>}
        {ans && nRight < questions.length && (
          <span style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
            {[[false, "All questions"], [true, "Only the ones I got wrong"]].map(([v, label]) => (
              <button key={label} onClick={() => setOnlyWrong(v)} style={{ padding: "6px 12px", borderRadius: 999, border: `1.5px solid ${onlyWrong === v ? T.navy : T.border}`, background: onlyWrong === v ? T.navy : T.card, color: onlyWrong === v ? "#fff" : T.slate, fontSize: 13, fontWeight: onlyWrong === v ? 700 : 500, cursor: "pointer", fontFamily: "inherit" }}>{label}</button>
            ))}
          </span>
        )}
      </div>
      <PartLine parts={parts} />
      {shown.map(({ q, i, picked, right, state }) => (
        <div key={i} style={{ borderTop: `1px solid ${T.border}`, padding: "14px 0" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "baseline", marginBottom: 8 }}>
            <div style={{ fontWeight: 700, fontSize: 15.5, flex: 1 }}>Q{i + 1}. {q.q} <PartTag part={q.part} /></div>
            {ans && chip({ right, state })}
          </div>
          {q.code && <div style={{ marginBottom: 8 }}><CodeBlock code={q.code} /></div>}
          {q.options.map((o, j) => {
            const isKey = j === q.answer, mine = ans && picked === j;
            const c = isKey ? T.green : mine ? T.red : null;
            return (
              <div key={j} style={{ display: "flex", gap: 10, alignItems: "baseline", fontSize: 14, padding: "6px 10px", margin: "3px 0", borderRadius: 8, border: `1.5px solid ${c ? tint(c, "66") : "transparent"}`, background: c ? tint(c, "10") : "transparent", color: c || T.slate }}>
                <span style={{ fontWeight: 700, flexShrink: 0, width: 22 }}>{isKey ? "✓" : mine ? "✗" : ""}</span>
                <span style={{ flex: 1, fontFamily: /[;{}=]/.test(o) ? MONO : "inherit", whiteSpace: "pre-wrap", fontWeight: isKey || mine ? 700 : 400 }}>{o}</span>
                <span style={{ fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>
                  {isKey && mine ? "Your answer, correct" : isKey ? "Correct answer" : mine ? "Your answer" : ""}
                </span>
              </div>
            );
          })}
          {state === "wrong-unknown" && <div style={{ fontSize: 13, color: T.slate, marginTop: 4 }}>You did not get this one. Which option you chose was not saved.</div>}
          <div style={{ marginTop: 6, fontSize: 13.5, color: T.slate, background: tint(T.purple, "10"), borderRadius: 8, padding: "8px 12px" }}>💡 {q.explain}</div>
        </div>
      ))}
    </div>
  );
}

export default function TestShell({ unitId, crumb, title, about, minutes = 30, quiz: questions, student, challengeProgress = [], onStageComplete, onUnitComplete }) {
  const teacher = useTeacher();
  useVisibility();   // re-render when the teacher opens/closes the test or publishes the review
  const login = student?.rollNo || "";
  const total = questions.length;
  // The attempt the student is on (a retest from the teacher starts attempt 2, ...).
  const attempt = teacher ? 1 : attemptOf(challengeProgress, unitId);
  const key = `fh-test:${login || "guest"}:${unitId}` + (attempt > 1 ? `:try${attempt}` : "");

  // Per-student order of questions and of the options inside each question.
  const order = useMemo(() => {
    const rand = rng(hash(`${login}|${unitId}`));
    const qs = shuffled(total, rand);
    return qs.map((qi) => ({ qi, opts: shuffled(questions[qi].options.length, rand) }));
  }, [login, unitId, total, questions]);

  const [saved, setSaved] = useState(() => readJson(key));          // { startedAt, answers, result }
  const [savedKey, setSavedKey] = useState(key);
  if (savedKey !== key) { setSavedKey(key); setSaved(readJson(key)); }   // a retest arrived while the page was open
  const [cur, setCur] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [confirming, setConfirming] = useState(false);
  const [sending, setSending] = useState(null);                     // null | "busy" | "ok" | "fail"
  const [view, setView] = useState("test");                         // teacher: "test" | "key"
  const submittedRef = useRef(false);

  // The account already holds an attempt (another computer, or a cleared browser).
  const accountMark = markOf(challengeProgress, unitId, attempt);
  const doneInAccount = !!accountMark;
  const before = attempt > 1 ? earlierMark(challengeProgress, unitId, attempt) : null;
  const open = testOpen(unitId);
  const review = teacher || reviewPublished(unitId);
  const answers = saved?.answers || {};
  const result = saved?.result || null;
  const started = !!saved?.startedAt && !result;
  const left = started ? Math.min(minutes * 60000, saved.startedAt + minutes * 60000 - now) : minutes * 60000;

  const store = (next) => { setSaved(next); writeJson(key, next); };

  const start = () => { proctor.enterFs(); const t = Date.now(); setNow(t); store({ startedAt: t, answers: {} }); setCur(0); window.scrollTo({ top: 0 }); };
  const choose = (qi, oi) => store({ ...saved, answers: { ...answers, [qi]: oi } });

  // The mark first (it is what counts), then the answers (for the review).
  // A record the server does not take is kept on this device and sent again
  // later (App.jsx, unsent units).
  const send = (res) => {
    if (teacher || !student) return;
    setSending("busy");
    const p = onStageComplete?.(markRecord(unitId, attempt, res.score, res.total), res);
    Promise.resolve(p).then((r) => {
      setSending(r && r.success ? "ok" : "fail");
      if (res.ans && !answersOf(challengeProgress, unitId, attempt)) onStageComplete?.(answersRecord(unitId, attempt, res.ans));
    }, () => setSending("fail"));
  };

  // `closed`: pushed out for leaving the page after the last warning (`warnNow`: the count
  // that did it; the proctor's state has not re-rendered yet).
  const submit = (auto = false, closed = false, warnNow = null) => {
    if (submittedRef.current || !saved?.startedAt || saved.result) return;
    submittedRef.current = true;
    let score = 0;
    const wrong = [];
    questions.forEach((q, i) => { if (answers[i] === q.answer) score += 1; else wrong.push(i + 1); });
    const secs = Math.round((Math.min(Date.now(), saved.startedAt + minutes * 60000) - saved.startedAt) / 1000);
    const ans = encodeAnswers(answers, total);
    const warn = warnNow ?? proctor.warnings;
    const split = partScores(questions, (i) => answers[i] === questions[i].answer);
    const parts = split.length ? Object.fromEntries(split.map((p) => [p.part, [p.score, p.total]])) : null;
    const res = { score, total, wrong, ans, attempt, answered: Object.keys(answers).length, secs, auto, closed, warn, ...(parts ? { parts } : {}), at: new Date().toISOString() };
    store({ ...saved, result: res });
    setConfirming(false);
    window.scrollTo({ top: 0 });
    if (!teacher && student) {
      logEvent("quiz_result", { unitId, userId: login, detail: JSON.stringify({ score, total, wrong, ans, attempt, ...(parts ? { parts } : {}), ...(warn ? { warn } : {}), ...(closed ? { closed: 1 } : {}) }) });
      send(res);
    }
  };

  // Proctoring: full screen, warnings for leaving the page, pushed out after the last one.
  const proctor = useProctor({
    storeKey: `${key}:watch`,
    active: started && !!student,
    teacher,
    onWarn: (n) => { if (!teacher) logEvent("test_warning", { unitId, userId: login, detail: JSON.stringify({ n, attempt }) }); },
    onOut: (p) => submit(true, true, p.w),
  });

  // The clock: tick every second while the test is on; submit at zero.
  useEffect(() => {
    if (!started) return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [started]);
  useEffect(() => { if (started && left <= 0) submit(true); }); // eslint-disable-line react-hooks/exhaustive-deps

  // Answers for the review: this computer's copy of a submitted paper when its
  // score agrees, else the account's (any computer). A copy found here that
  // the account lacks (a test sat before answers were saved) is sent up once.
  const localAns = result ? (result.ans || encodeAnswers(answers, total)) : null;
  const localOk = localAns && [...localAns].filter((c, i) => c === String(questions[i].answer)).length === result.score
    && (!accountMark || accountMark.score === result.score);
  const accountAns = answersOf(challengeProgress, unitId, attempt);
  const reviewAns = localOk ? localAns : accountAns;
  const uploadedRef = useRef(false);
  useEffect(() => {
    if (uploadedRef.current || teacher || !student || !localOk || !accountMark || sending === "busy") return;
    if (accountAns && !/[cx]/.test(accountAns)) return;
    uploadedRef.current = true;
    onStageComplete?.(answersRecord(unitId, attempt, localAns));
  }, [teacher, student, localOk, accountMark, accountAns, sending]); // eslint-disable-line react-hooks/exhaustive-deps

  const answeredCount = Object.keys(answers).length;
  const partList = partScores(questions, () => false);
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
            {proctor.warnings > 0 && <div style={{ fontSize: 12, fontWeight: 700, color: T.red }}>⚠ Warnings: {Math.min(proctor.warnings, WARNINGS)} of {WARNINGS}</div>}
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
        <div style={{ fontWeight: 700, fontSize: 22, margin: "4px 0 6px" }}>Test submitted{result.closed ? "" : result.auto ? " (time ran out)" : ""}</div>
        {result.closed && <Note color={T.red} icon="⚠️">You left the test page again after {WARNINGS} warnings, so your test was submitted with the answers you had given.</Note>}
        <div style={{ fontSize: 30, fontWeight: 700, margin: "4px 0 10px" }}>Your score: {result.score} / {result.total}</div>
        <PartLine parts={result.parts ? Object.entries(result.parts).map(([part, [score, total]]) => ({ part, score, total })) : partScores(questions, (i) => localAns && localAns.charAt(i) === String(questions[i].answer))} />
        <P>You answered {result.answered} of {result.total} questions.{review ? "" : " The review (the right answers, and which of yours were right) opens here once your teacher publishes it, after everyone in your class has taken the test."}</P>
        {teacher ? (
          <Note color={T.blue} icon="🎓">Teacher account: this try is not recorded. <button onClick={() => { submittedRef.current = false; proctor.reset(); store(null); }} style={{ background: "none", border: "none", color: T.blue, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 14.5, padding: 0 }}>Take it again</button></Note>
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
    if (review) body = (
      <>
        {body}
        <div style={{ height: 26 }} /><H kicker="REVIEW">Your answers, question by question</H>
        {teacher && <div style={{ marginBottom: 10 }}><TeacherTag /></div>}
        <P>The questions are in the paper's own order (you saw them shuffled), with the options as written in the paper.</P>
        <Review questions={questions} ans={reviewAns} />
      </>
    );
  } else if (doneInAccount && !teacher) {
    body = (
      <>
        <Card color={T.green}>
          <div style={{ fontWeight: 700, fontSize: 19, marginBottom: 6 }}>✅ You have already taken this test</div>
          <div style={{ fontSize: 22, fontWeight: 700, margin: "4px 0 10px" }}>Your score: {accountMark.score} / {accountMark.total}</div>
          {reviewAns && <PartLine parts={partScores(questions, (i) => reviewAns.charAt(i) === "c" || reviewAns.charAt(i) === String(questions[i].answer))} />}
          <P>{review ? "Your teacher has published the review: it is below." : "A test can be taken once. The review (the right answers, and which of yours were right) opens here once your teacher publishes it, after everyone in your class has taken the test."}</P>
          <button onClick={() => onUnitComplete?.({ test: true })} style={btnStyle(T.green)}>Back to the dashboard</button>
        </Card>
        {review && <>
          <div style={{ height: 26 }} /><H kicker="REVIEW">Your answers, question by question</H>
          <P>The questions are in the paper's own order (you saw them shuffled), with the options as written in the paper.</P>
          <Review questions={questions} ans={reviewAns} />
        </>}
      </>
    );
  } else if (!started && !open) {
    body = (
      <Card color={T.amber} bg={tint(T.amber, "12")}>
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>🔒 This test is closed</div>
        <P>{reviewPublished(unitId) ? "The review is for the students who took the test, and you have not taken it." : "Your teacher has not opened this test for you."} If you should take it, ask your teacher to open it for you.</P>
        <button onClick={() => onUnitComplete?.({ test: true })} style={btnStyle(T.navy)}>Back to the dashboard</button>
      </Card>
    );
  } else if (!started) {
    body = (
      <>
        <H kicker="CLASS TEST">{title}</H>
        {about && <P>{about}</P>}
        {attempt > 1 && (
          <Note color={T.blue} icon="🔁">Your teacher has given you another attempt at this test.{before ? ` Your earlier score was ${before.score} / ${before.total}.` : ""} You start with a fresh paper, and the mark of this attempt replaces the earlier one.</Note>
        )}
        <Card color={T.navy} style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Before you start</div>
          <ul style={{ margin: 0, paddingLeft: 20, color: T.slate, fontSize: 14.5, lineHeight: 1.8 }}>
            <li><strong>{total} questions</strong>, one mark each, no negative marks.</li>
            {partList.length > 0 && <li><strong>{partList.map((p) => `${p.total} ${p.part}`).join(" and ")}</strong> questions, mixed together. Each question shows its part, and at the end you see your score in each part.</li>}
            <li><strong>{minutes} minutes.</strong> The clock starts when you press Start and keeps running if you close the page. At 0:00 the test submits itself.</li>
            <li>Move between questions freely and change any answer until you press <strong>Submit test</strong>.</li>
            <li><strong>One attempt only.</strong> Do not run any code: work it out in your head or on paper.</li>
            <li><strong>The test runs in full screen. Stay on the test page.</strong> If you leave it (another tab, window or app, or you close the page), you get a warning. You get {WARNINGS} warnings. The next time you leave, your test is submitted with the answers you have given so far.</li>
            <li>Your score shows as soon as you submit. The full review comes later, when your teacher publishes it.</li>
          </ul>
        </Card>
        {teacher && <Note color={T.blue} icon="🎓">Teacher account: you can try the test; your try is not recorded. The <strong>Answer key</strong> tab above has every answer with its explanation.</Note>}
        <button onClick={start} style={{ ...btnStyle(T.green), marginTop: 16, fontSize: 16, padding: "13px 26px" }}>Start the test in full screen →</button>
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

        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.4 }}>QUESTION {cur + 1} OF {total}</span>
          <PartTag part={q.part} />
        </div>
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

  // Proctoring screens: they cover the questions (the clock keeps running).
  // Never mention how long an absence may last before it counts (proctor.js).
  let cover = null;
  if (started && proctor.warning) {
    const n = proctor.warning, last = n >= WARNINGS;
    cover = (
      <>
        <div style={{ fontSize: 46 }} aria-hidden>⚠️</div>
        <div style={{ fontWeight: 700, fontSize: 24, color: T.red, margin: "6px 0 10px" }}>Warning {Math.min(n, WARNINGS)} of {WARNINGS}: you left the test page</div>
        {teacher && n > WARNINGS ? (
          <Note color={T.blue} icon="🎓">Teacher account: a student's test would have been submitted now. Your try goes on.</Note>
        ) : last ? (
          <P><strong>This was your last warning.</strong> If you leave the test page again, your test is submitted with the answers you have given so far.</P>
        ) : (
          <P>Stay on the test page until you submit. You have {WARNINGS - n} warning{WARNINGS - n === 1 ? "" : "s"} left. After that, leaving the page submits your test with the answers you have given so far.</P>
        )}
        <button onClick={proctor.acknowledge} style={{ ...btnStyle(T.navy), marginTop: 8, fontSize: 16, padding: "12px 24px" }}>I understand, back to the test</button>
      </>
    );
  } else if (started && proctor.needFs) {
    cover = (
      <>
        <div style={{ fontSize: 46 }} aria-hidden>🖥️</div>
        <div style={{ fontWeight: 700, fontSize: 22, margin: "6px 0 10px" }}>The test runs in full screen</div>
        <P>Press the button to go back to your questions. The clock keeps running.</P>
        <button onClick={proctor.enterFs} style={{ ...btnStyle(T.green), marginTop: 8, fontSize: 16, padding: "12px 24px" }}>Continue in full screen</button>
      </>
    );
  }

  return (
    <div className="fh-lesson" style={{ background: T.bg, minHeight: "100vh", fontFamily: FONT, color: T.text, paddingBottom: 60, "--pad": "clamp(16px, 3.2vw, 44px)" }}>
      {header}
      <div style={{ padding: "26px var(--pad) 0" }}>{body}</div>
      {cover && (
        <div role="dialog" aria-modal="true" data-proctor-cover style={{ position: "fixed", inset: 0, zIndex: 1000, background: T.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: FONT, color: T.text }}>
          <div style={{ maxWidth: 620, textAlign: "center" }}>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 700, marginBottom: 14, color: low ? T.red : T.text }}>⏱ {clock(left)}</div>
            {cover}
          </div>
        </div>
      )}
    </div>
  );
}

// Shared with AssignmentShell.jsx (CA3 Component 2).
export { LETTERS, hash, rng, shuffled, readJson, writeJson, clock, Card };
