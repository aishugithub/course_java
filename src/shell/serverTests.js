// ── Class tests kept and marked in the backend (Tests.gs, 2026-12-28) ──
// The site holds no question and no answer of these tests. TestShell.jsx asks for
// the questions when the student presses Start (testStart), keeps the paper and the
// picks on this device while the test runs, and sends the picks to be marked
// (testSubmit). The right answers come only with a published review, or for a
// teacher account (testResult).
//
// The device copy, under the test's own key (testAttempts.js, "fh-test:<login>:<unit>"):
//   { server: 1, unitId, startedAt, minutes, attempt, resumed, paper, answers, order?,
//     out?: { picks, warn, closed, auto, answered }     submitted, the server has not taken it yet
//     result?: { score, total, parts, ... } }           marked; the paper is then removed
// Answers in `out` are sent again until the server takes them: by the test page while
// it is open, and by App.jsx the next time this student opens the course here.

import COURSE_CONFIG from '../../config/course.config.js';
import { postTest } from './api.js';
import { readJson, writeJson } from '../kit/deviceStore.js';

// The config entry of a test kept in the backend, or null.
export const serverUnit = (unitId) => {
  for (const m of COURSE_CONFIG.modules) { const u = m.units.find((x) => x.unitId === unitId); if (u) return u.server ? u : null; }
  return null;
};

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// A busy server answers with an error page (30 requests at a time) or not at all. Each
// computer waits a different time, so a whole class does not come back together.
const pause = (n) => (0.5 + Math.random()) * Math.min(20000, 1500 * 2 ** n);
const again = (r) => !r || r.network || r.code === 'DOWN';

// The questions. Tries again by itself while the server is busy; `alive()` stops it.
export async function startTest(student, unitId, alive = () => true) {
  let r;
  for (let n = 0; n < 6 && alive(); n++) {
    r = await postTest('testStart', student, { unitId });
    if (!again(r)) return r;
    await wait(pause(n));
  }
  return r || { success: false, network: true };
}

// The mark, and with a published review (or for a teacher) the questions with answers.
export async function testResult(student, unitId) {
  let r;
  for (let n = 0; n < 3; n++) {
    r = await postTest('testResult', student, { unitId });
    if (!again(r)) return r;
    await wait(pause(n));
  }
  return r;
}

// Sends a submitted paper once. Resolves to { ok, state (the new device copy), records, code }.
// Two callers at the same moment (App.jsx and the open test page) share one request.
const going = {};
export function deliver(student, key, state) {
  if (!going[key]) going[key] = send(student, key, state).finally(() => { delete going[key]; });
  return going[key];
}
async function send(student, key, state) {
  const { out } = state;
  const r = await postTest('testSubmit', student, { unitId: state.unitId, attempt: state.attempt, picks: out.picks, warn: out.warn, closed: out.closed, ...(state.order ? { order: state.order } : {}) });
  if (!r || !r.success) return { ok: false, code: r?.code || '' };
  const next = { server: 1, unitId: state.unitId, startedAt: state.startedAt, attempt: state.attempt,
    result: { score: r.score, total: r.total, ...(r.parts ? { parts: r.parts } : {}), answered: out.answered, auto: out.auto, closed: out.closed, attempt: state.attempt } };
  writeJson(key, next);
  return { ok: true, state: next, records: r.records || [] };
}

// Every submitted paper of this student still waiting on this device. Resolves to the
// Progress records the server wrote.
export async function deliverWaiting(student) {
  const pre = `fh-test:${student.rollNo}:`, keys = [], records = [];
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(pre) && !k.endsWith(':watch')) keys.push(k); } } catch { return records; }
  for (const k of keys) {
    const s = readJson(k);
    if (!s || !s.server || !s.out || s.result) continue;
    const r = await deliver(student, k, s);
    if (r.ok) records.push(...r.records);
  }
  return records;
}
