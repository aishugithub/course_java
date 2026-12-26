// ============================================================
//  TUTOR.JS — the AI tutor: where it may appear, what it is told about the
//  exercise, and how a question is sent. The box itself is kit/TutorBox.jsx;
//  the backend (key, limits, rules for the AI, check of each reply) is Tutor.gs.
//
//  Rules (Aishu, 2026-12-26):
//  - Lessons only: never class tests, retests or assignments; not the lab,
//    Extra Mile pages or Crucibles for now. The backend refuses those too.
//  - Signed-in students only, and only while the teacher's switch is on
//    (admin console, AI tutor tab). A teacher account always has it.
//  - Hints only, never the full program. The box never types into the editor.
//  - What is sent never holds the model solution, the lesson's own hints, the
//    lines a TYPE IT student has to type, or the student's name.
// ============================================================

import { norm } from '../kit/javaCoach.js';
import { postTutor } from './api.js';
import { loadSession } from './session.js';
import { tutorSwitch } from './visibility.js';
import { useSyncExternalStore } from 'react';

const LESSON = /^Unit(\d+|CT\d+|TK)_\d+$/;   // the same rule as TUTOR_UNITS in Tutor.gs
export const MAX_QUESTION = 500;

// A component that calls this also calls useVisibility() and useTeacher(), to follow the switch.
export function tutorOn({ unitId, exam, spec, teacher }) {
  if (exam || !LESSON.test(unitId || '') || /^xm/.test(spec.id)) return false;   // xm...: Extra Mile programs
  const s = tutorSwitch();
  return s === 'on' || (s === 'off' && !!teacher);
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
// The checker's "Rule" messages often hold the answer ("Cast total: (double) total / 3").
// Sent along, the AI repeats them, and Tutor.gs lets it: "already in front of the student"
// (found on the live site, 2026-12-26). So the tutor hears only that a rule is not met.
const RULE_UNMET = "a rule about how the program is written is not met yet; the student can read it under the program";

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
    ...(verdict && !verdict.ok ? { failed: cut(verdict.items.filter((i) => !i.ok).map((i) => `${i.label}: ${i.label === "Rule" ? RULE_UNMET : i.msg || ""}`).join('\n'), 1000) } : {}),
    changed: !!changed,
  };
}

// The friendly line for each way a question can fail (the codes of Tutor.gs).
export const TROUBLE = {
  BUSY: 'The tutor is busy with other students. Please try again in a minute.',
  LIMIT: 'You have used all your tutor questions for today. The hints under the task are still there, and you get new questions tomorrow.',
  FULL: 'The tutor has answered all the questions it can for today. The hints under the task are still there. Please try again tomorrow.',
  OFF: 'The tutor is switched off just now. The hints under the task are still there.',
  SESSION: 'Your sign-in has expired. Sign in again to ask the tutor.',
  DOWN: 'The tutor cannot answer just now. Please try again later. Everything else works as usual.',
};

// Questions left today: one number, shown by every tutor box on the page. null: not known yet.
let left = null;
const watchers = new Set();
function setLeft(n) { left = n; watchers.forEach((f) => f()); }
export const useQuestionsLeft = () =>
  useSyncExternalStore((f) => { watchers.add(f); return () => watchers.delete(f); }, () => left);

// The last check on a reply, here because the model solution never leaves the site: does it
// hold a line of the solution (TRACE IT: of the output) that the student has not got yet?
const squash = (s) => String(s || '').replace(/\s+/g, '');
export function leaks(reply, spec, code) {
  // All of it, in order, though each line alone is already in front of the student.
  const all = squash(spec.solution);
  if (/\n/.test(String(spec.solution || '').trim()) && squash(reply).includes(all) && !squash(code).includes(all)) return true;
  const wanted = String(spec.solution || '').split('\n').map((l) => l.trim()).filter(Boolean);
  if (spec.kind === 'predict') {
    const given = `${spec.code}\n${code}\n${plainText(spec.task)}`;
    const holds = (text, line) => new RegExp(`(^|[^\\w.-])${line.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w]|\\.\\d)`).test(text);
    return wanted.some((l) => holds(reply, l) && !holds(given, l));
  }
  const text = squash(reply), mine = squash(code) + squash(plainText(spec.task));
  return wanted.map(squash).some((l) => l.length >= 8 && text.includes(l) && !mine.includes(l));
}
const HELD = 'That reply would have given too much away, so I held it back. Which line are you working on, and what do you think each part of that line does?';

// Resolves to { ok: true, reply } or { ok: false, why } with why a key of TROUBLE.
// history: the earlier turns, [{ me, text }].
export async function askTutor({ question, context, history, spec, code }) {
  const student = loadSession();
  if (!student) return { ok: false, why: 'SESSION' };
  const { unitId, exId, ...about } = context;
  const r = await postTutor(student, { unitId, exId, question, context: about, history });
  if (!r || !r.success || !r.reply) {
    const why = r && TROUBLE[r.code] ? r.code : 'DOWN';
    if (why === 'LIMIT') setLeft(0);
    return { ok: false, why };
  }
  if (typeof r.left === 'number') setLeft(r.left);
  return { ok: true, reply: leaks(r.reply, spec, code) ? HELD : r.reply };
}
