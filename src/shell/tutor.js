// ============================================================
//  TUTOR.JS — the AI tutor: where it may appear, what it is told about the
//  exercise, and how a question is sent. The box itself is kit/TutorBox.jsx.
//
//  STEP 1 (2026-12-26): replies are PRETEND ones, made here, and the box shows
//  only on a local development server. The published site shows nothing.
//  Next step: Tutor.gs on the backend answers, and askTutor() posts to it.
//
//  Rules (Aishu, 2026-12-26):
//  - Lessons only: never class tests, retests or assignments; not the lab,
//    Extra Mile pages or Crucibles for now.
//  - Hints only, never the full program. The box never types into the editor.
//  - What is sent never holds the model solution, the lesson's own hints, the
//    lines a TYPE IT student has to type, or the student's name or login.
// ============================================================

import { useSyncExternalStore } from 'react';
import { norm } from '../kit/javaCoach.js';

const PILOT = ['Unit4_2'];
export const MAX_QUESTION = 500;
export const DAILY_LIMIT = 5;   // for each student (Groq free plan); the backend will do the counting

export function tutorOn({ unitId, exam, spec }) {
  if (!import.meta.env.DEV) return false;
  return !exam && PILOT.includes(unitId) && !/^xm/.test(spec.id);   // xm...: Extra Mile programs
}

// The words of a piece of JSX (a task is written as JSX).
export function plainText(node) {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(plainText).join('');
  return plainText(node.props?.children);
}

const cut = (s, n) => { s = String(s ?? ''); return s.length > n ? s.slice(0, n) + '\n[cut]' : s; };

// What the tutor is told, so that the student need not explain or paste anything.
// `changed`: the code was edited after the last Run or Check, so its result may be old.
export function tutorContext({ spec, unitId, code, lastRun, verdict, changed }) {
  const predict = spec.kind === 'predict';
  const t = spec.tests?.[0];
  const err = lastRun?.error;
  return {
    unitId, exId: spec.id, kind: spec.kind, title: spec.title,
    task: cut(plainText(spec.task).replace(/\s+/g, ' ').trim(), 1500),
    code: cut(code, 6000),   // TRACE IT: the output the student predicts
    ...(predict ? { program: cut(spec.code, 6000) } : {}),
    ...(spec.typeLines?.length ? { typeLines: spec.typeLines } : {}),
    ...(!predict && t?.expect !== undefined && !t.hidden ? { expected: cut(norm(t.expect), 1000) } : {}),
    ...(!predict && lastRun?.stdout ? { output: cut(lastRun.stdout, 1000) } : {}),
    ...(err ? { error: cut(err.type === 'CompileError'
      ? (lastRun.compileErrors || []).slice(0, 5).map((e) => `line ${e.line}: ${e.msg}`).join('\n')
      : `${err.type}${err.line ? ` at line ${err.line}` : ''}`, 1000) } : {}),
    ...(verdict && !verdict.ok ? { failed: cut(verdict.items.filter((i) => !i.ok).map((i) => `${i.label}: ${i.msg || ''}`).join('\n'), 1000) } : {}),
    changed: !!changed,
  };
}

// The friendly line for each way a question can fail.
export const TROUBLE = {
  busy: 'The tutor is busy with other students. Please try again in a minute.',
  limit: 'You have used all your tutor questions for today. The hints under the task are still there, and you get new questions tomorrow.',
  off: 'The tutor is switched off just now. The hints under the task are still there.',
  session: 'Your sign-in has expired. Sign in again to ask the tutor.',
  down: 'The tutor cannot answer just now. Please try again later. Everything else works as usual.',
};

// Questions left today: one number, shown by every tutor box on the page.
let left = DAILY_LIMIT;
const watchers = new Set();
function setLeft(n) { left = n; watchers.forEach((f) => f()); }
export const useQuestionsLeft = () =>
  useSyncExternalStore((f) => { watchers.add(f); return () => watchers.delete(f); }, () => left);

// ── Pretend replies (step 1 only) ──
function pretend(question, ctx) {
  const q = question.toLowerCase();
  if (/\b(full|whole|complete|entire)\b.*\b(code|program|answer|solution)\b|\bgive me the (code|answer|solution)\b/.test(q))
    return 'I can\'t give you the program, but I can help you find the next step. Which line are you least sure about?';
  if (ctx.kind === 'predict')
    return 'Take the program one line at a time and write down each variable\'s value and its type. At which line do you stop being sure?';
  if (ctx.error)
    return `Java stopped with this message:\n${ctx.error.split('\n')[0]}\nRead that line of your code slowly. What type is the value, and what type is the box it goes into?`;
  if (ctx.failed)
    return 'Your program runs, so the grammar is fine. Compare your output with the expected one. Which line of your code makes the first part that differs, and what are the types on its right side?';
  return 'Press ▶ Run first and read what Java says. Then tell me which part surprised you.';
}

// Resolves to { ok: true, reply } or { ok: false, why } with why a key of TROUBLE.
// Pretend mode: typing /busy, /off, /session or /down shows that message.
export async function askTutor({ question, context }) {
  await new Promise((r) => setTimeout(r, 900));
  const cmd = /^\/(busy|off|session|down)$/.exec(question.trim());
  if (cmd) return { ok: false, why: cmd[1] };
  if (left <= 0) return { ok: false, why: 'limit' };
  setLeft(left - 1);
  return { ok: true, reply: pretend(question, context) };
}
