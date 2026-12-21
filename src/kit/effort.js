// ── Effort check for CA assignments (AssignmentShell.jsx, 2026-12-21) ──
// An assignment is done at home, so help is allowed; what we check is that the
// student spent time on each question and did not click through the hints.
//
// What the shell records per question (items[i], kept on the device with the work):
//   vms   ms the question was on screen with the page visible and focused
//   ams   ms the question was the open one while the student was away
//         (another tab or window, page hidden): looked something up, asked someone
//   leaves  times the student left the page (tab, window or app) on this question;
//         the start screen asks them to stay on the page. Not a rush flag: shown apart
//   picks multiple choice: seconds the question had been open (vms + ams) at each
//         pick, in order; every pick but the last was wrong
//   checks, runs  program written alone: from CodeExercise's pass report
//
// Flags (one question can have more than one):
//   blind   the next pick came too soon after a hint to have read it:
//           under max(3, words of the hint / 4) seconds
//           (no wait is forced after a wrong pick: Aishu 2026-12-21, a forced wait
//           only sends students to look the answer up before their first pick)
//   guess   the first pick was wrong and came faster than the question can be read:
//           under max(3, words / 5 + code lines) seconds
//   fast    a program done faster than a beginner can type it (paste is blocked):
//           more than 5 characters a second, or under 20 seconds
// Label: no flagged question "ok" (Worked through it), 1-2 "some" (Some rushing),
// 3 or more "rushed" (Clicked through). Marks are never changed by a flag.
//
// summarize() gives { v: 1, label, act, away, leaves, lq: [[n, times], ...], flags: [[n, kind, secs], ...],
// q: [[act, away, picks | "w" | "g"], ...] } (kept with the result on the device).
// The quiz_result event gets forEvent() of it, without q: the event goes by GET.
// n is the question number (1-based, answer-key order), secs one decimal.
// ClassDashboard.gs (fhEffort_) reads it; change both together.

export const LABELS = { ok: "Worked through it", some: "Some rushing", rushed: "Clicked through" };

const words = (s) => String(s || "").split(/\s+/).filter(Boolean).length;
const r1 = (x) => Math.round(x * 10) / 10;

// Seconds a student needs at least to read a hint.
export const readSecs = (hint) => Math.max(3, words(hint) / 4);
// Seconds a student needs at least before a first pick can be more than a guess.
export const firstSecs = (q) => Math.max(3, words(q.q) / 5 + (q.code ? q.code.split("\n").filter((l) => l.trim()).length : 0));
// Characters a student types for a program (code lines without spaces or comments).
export const progChars = (solution) => String(solution || "").split("\n")
  .filter((l) => l.trim() && !l.trim().startsWith("//")).join("").replace(/\s+/g, "").length;
export const MAX_CPS = 5;
export const MIN_PROG_SECS = 20;

// The flags of one question: [[kind, secs], ...].
export function flagsOf(q, it) {
  const out = [];
  if (!it) return out;
  if (q.program) {
    if (!it.done) return out;
    const secs = ((it.vms || 0) + (it.ams || 0)) / 1000;
    const cps = progChars(q.program.solution) / Math.max(secs, 1);
    if (secs < MIN_PROG_SECS || cps > MAX_CPS) out.push(["fast", r1(secs)]);
    return out;
  }
  const picks = it.picks || [];
  const wrong = it.wrong || [];
  if (picks.length && wrong.length && picks[0] < firstSecs(q)) out.push(["guess", r1(picks[0])]);
  for (let k = 1; k < picks.length; k++) {
    const gap = picks[k] - picks[k - 1];
    if (gap < readSecs(q.hints?.[k - 1] || q.explain)) out.push(["blind", r1(gap)]);
  }
  return out;
}

export function summarize(questions, items = {}) {
  const flags = [];
  let act = 0, away = 0, bad = 0, leaves = 0;
  const lq = [];
  const q = questions.map((qq, i) => {
    const it = items[i] || {};
    const a = Math.round((it.vms || 0) / 1000), w = Math.round((it.ams || 0) / 1000);
    act += a; away += w;
    if (it.leaves) { leaves += it.leaves; lq.push([i + 1, it.leaves]); }
    const f = flagsOf(qq, it);
    if (f.length) bad++;
    f.forEach(([k, s]) => flags.push([i + 1, k, s]));
    const extra = qq.program ? (it.guided ? "g" : it.done ? "w" : "") : (it.picks || []).map(r1);
    return [a, w, extra];
  });
  const label = bad === 0 ? "ok" : bad <= 2 ? "some" : "rushed";
  return { v: 1, label, act, away, leaves, lq, flags, q };
}

// What goes in the quiz_result event: everything but the per-question times.
export function forEvent(effort) {
  const { q: _q, ...rest } = effort; // eslint-disable-line no-unused-vars
  return rest;
}

// "Q3: next pick 5.4 s after the hint" etc., for the teacher.
export function flagText([n, k, s]) {
  if (k === "blind") return `Q${n}: picked again ${s} s after a hint`;
  if (k === "guess") return `Q${n}: wrong first pick after ${s} s`;
  if (k === "fast") return `Q${n}: program done in ${s} s`;
  return `Q${n}: ${k}`;
}
