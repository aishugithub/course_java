// ============================================================
//  PROGRAMS.JS — a student's typed programs: on this device and in their
//  account (Programs.gs). Design: CLAUDE.md, "Saved programs, Resume later
//  and module PDF" (approved by Aishu 2026-12-17).
//
//  - This device keeps every program as it is typed, under a key that names
//    the student:  fh-prog:<login or "guest">:<unitId>:<programId>
//    → { c: code, t: when typed (this computer's clock), at: the account copy
//        it matches or was saved as (server time), solved: true when it passed }
//    So on a shared lab PC the next student no longer sees the last one's code.
//  - The account keeps a solved copy (sent with the "solved" message) and the
//    latest draft (sent only when the student presses "Resume later").
//  - Opening a lesson or experiment reads that student's one row; the editor
//    shows the newer of the device copy and the account copy.
//  - Old device copies (fh-code:<unitId>:<id>, fh-lab-code:<unitId>:<n>) are
//    still shown when nothing newer exists; when the account has nothing for
//    that program they are uploaded once and the old key is removed.
//  - A backend without Programs.gs answers success: false: the row is "off",
//    no button appears and everything works as before.
// ============================================================

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { loadSession } from './session.js';
import { getPrograms, savePrograms } from './api.js';

// ── This device ──
const ls = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage full or blocked */ } },
  drop(k) { try { localStorage.removeItem(k); } catch { /* blocked */ } },
};

export const whoAmI = () => {
  const s = loadSession();
  return s ? String(s.rollNo).trim().toLowerCase() : 'guest';
};
const devKey = (who, unitId, id) => `fh-prog:${who}:${unitId}:${id}`;

export function readDevice(who, unitId, id) {
  try {
    const r = JSON.parse(ls.get(devKey(who, unitId, id)) || 'null');
    return r && typeof r.c === 'string' ? r : null;
  } catch { return null; }
}
export function writeDevice(who, unitId, id, rec) { ls.set(devKey(who, unitId, id), JSON.stringify(rec)); }
export const readOld = (oldKey) => (oldKey ? ls.get(oldKey) : null);
const dropOld = (oldKey) => { if (oldKey) ls.drop(oldKey); };

// ── Times ──
let skew = 0;   // server clock minus this computer's clock (from getPrograms' "now")
const ms = (iso) => { const t = Date.parse(iso || ''); return isNaN(t) ? 0 : t; };

// The newer of an account record's solved copy and draft: { c, t, solved } or null.
export function accountBest(rec) {
  if (!rec) return null;
  const s = rec.s && typeof rec.s.c === 'string' ? rec.s : null;
  const d = rec.d && typeof rec.d.c === 'string' ? rec.d : null;
  if (s && (!d || ms(s.t) >= ms(d.t))) return { c: s.c, t: s.t, solved: true };
  return d ? { c: d.c, t: d.t, solved: false } : null;
}

// Is the device copy newer than the account copy?
export function deviceWins(dev, best) {
  if (!dev) return false;
  if (!best) return true;
  if (dev.at && ms(dev.at) >= ms(best.t)) return true;   // made from (or saved as) this account copy or a later one
  return dev.t + skew > ms(best.t);
}

// "Saved at 10:42", or "Saved on 14 Dec at 10:42" on another day.
export function savedLabel(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return 'Saved';
  const time = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  if (d.toDateString() === new Date().toDateString()) return `Saved at ${time}`;
  return `Saved on ${d.toLocaleDateString([], { day: 'numeric', month: 'short' })} at ${time}`;
}

// ── The account: one row per lesson / experiment, shared by every editor on the page ──
const FRESH_MS = 60000;   // a row read in the last minute is not read again
const GUEST = { state: 'guest', programs: {} };
const LOADING = { state: 'loading', programs: {} };
const rows = new Map();   // "<who>|<unitId>" → { state: 'loading'|'ready'|'off', programs, at }
const listeners = new Set();
const emit = () => listeners.forEach((f) => f());
const subscribe = (f) => { listeners.add(f); return () => listeners.delete(f); };
const rowKey = (who, unitId) => `${who}|${unitId}`;
function setRow(k, row) { rows.set(k, row); emit(); }

function takeReply(who, unitIds, r) {
  if (r && r.success && r.programs && typeof r.programs === 'object') {
    if (ms(r.now)) skew = ms(r.now) - Date.now();
    unitIds.forEach((u) => setRow(rowKey(who, u), { state: 'ready', programs: r.programs[u] || {}, at: Date.now() }));
    return true;
  }
  // No Programs.gs yet, no network, or an expired sign-in: work as before.
  unitIds.forEach((u) => { const k = rowKey(who, u); if (rows.get(k)?.state !== 'ready') setRow(k, { state: 'off', programs: {}, at: Date.now() }); });
  return false;
}

function ensureRow(unitId) {
  const student = loadSession();
  if (!student) return;
  const who = whoAmI();
  const k = rowKey(who, unitId);
  const row = rows.get(k);
  if (row && (row.state === 'loading' || Date.now() - row.at < FRESH_MS)) return;
  if (!row) rows.set(k, { ...LOADING, at: Date.now() });
  getPrograms(student, [unitId]).then((r) => takeReply(who, [unitId], r));
}

// Reads several units in one request (the module PDF). Resolves to
// { ok, programs: { unitId: { programId: { s, d } } } }.
export async function fetchPrograms(unitIds) {
  const student = loadSession();
  if (!student || !unitIds.length) return { ok: false, programs: {} };
  const who = whoAmI();
  const r = await getPrograms(student, unitIds);
  const ok = takeReply(who, unitIds, r);
  return { ok, programs: ok ? r.programs : {} };
}

// React: this student's account row for a unit ({ state, programs }).
export function useProgramsRow(unitId) {
  const who = useMemo(whoAmI, []);
  const k = rowKey(who, unitId);
  // No unitId (an assignment's editor): nothing in the account, like a guest.
  useEffect(() => { if (who !== 'guest' && unitId) ensureRow(unitId); }, [k]); // eslint-disable-line react-hooks/exhaustive-deps
  return useSyncExternalStore(subscribe, () => (who === 'guest' || !unitId ? GUEST : rows.get(k) || LOADING));
}

// After a save: the row on this page knows about it at once.
function noteSaved(who, unitId, id, solved, code, at) {
  const k = rowKey(who, unitId);
  const row = rows.get(k);
  if (!row || row.state !== 'ready') return;
  const rec = { ...(row.programs[id] || {}), [solved ? 's' : 'd']: { c: code, t: at } };
  setRow(k, { ...row, programs: { ...row.programs, [id]: rec } });
}

// Old device copies and solved copies the account lacks, sent once. Uploads
// from the editors of one page go together, one request per unit.
const queues = new Map();
function queueUpload(unitId, prog) {
  return new Promise((resolve) => {
    let q = queues.get(unitId);
    if (!q) {
      q = { list: [], waiters: [] };
      queues.set(unitId, q);
      setTimeout(async () => {
        queues.delete(unitId);
        const student = loadSession();
        const r = student ? await savePrograms(student, unitId, q.list) : null;
        q.waiters.forEach((w, i) => w((r && r.success && r.saved && r.saved[q.list[i].id]) || null));
      }, 400);
    }
    q.list.push(prog);
    q.waiters.push(resolve);
  });
}

// ── One editor's program ──
// unitId / progId: where it is kept; starter: what the editor starts with;
// solved: the program counts as solved (progress); oldKey: the device key
// used before this change. Returns the editor's code and everything the
// "Resume later" row needs.
export function useSavedProgram({ unitId, progId, starter, solved = false, oldKey }) {
  const who = useMemo(whoAmI, []);
  const row = useProgramsRow(unitId);
  const realOld = () => {
    const o = readOld(oldKey);
    return o != null && o.trim() && o !== starter ? o : null;
  };
  const [code, setCodeState] = useState(() => {
    const dev = readDevice(who, unitId, progId);
    if (dev) return dev.c;
    const old = readOld(oldKey);
    return old != null && (old.trim() || !starter) ? old : starter;
  });
  const codeRef = useRef(code);
  codeRef.current = code;
  const typed = useRef(false);
  const reconciled = useRef(false);
  const [saved, setSaved] = useState(null);   // { code, at }: the copy known to be in the account
  const [status, setStatus] = useState('');   // '' | 'saving' | 'error' | 'expired'

  const setCode = useCallback((c) => {
    typed.current = true;
    setCodeState(c);
    const dev = readDevice(who, unitId, progId);
    writeDevice(who, unitId, progId, { ...(dev || {}), c, t: Date.now(), solved: false });
  }, [who, unitId, progId]);

  // A copy is now in the account as `at`: remember it on this device too.
  const settle = (c, at, isSolved) => {
    const dev = readDevice(who, unitId, progId);
    if (!dev || dev.c === c) writeDevice(who, unitId, progId, { c, t: dev ? dev.t : Date.now(), at, solved: isSolved || !!dev?.solved });
    noteSaved(who, unitId, progId, isSolved, c, at);
    if (codeRef.current === c) setSaved({ code: c, at });
  };

  // The account row arrived: show the newer copy; send what the account lacks.
  useEffect(() => {
    if (row.state !== 'ready' || reconciled.current) return;
    reconciled.current = true;
    const acc = row.programs[progId] || null;
    const best = accountBest(acc);
    const dev = readDevice(who, unitId, progId);
    if (best) {
      if (!typed.current && !deviceWins(dev, best)) {
        setCodeState(best.c);
        writeDevice(who, unitId, progId, { c: best.c, t: Date.now(), at: best.t, solved: best.solved });
      }
      setSaved({ code: best.c, at: best.t });
      if (dev && dev.solved && !acc.s && deviceWins(dev, best)) {
        queueUpload(unitId, { id: progId, code: dev.c, solved: true }).then((at) => at && settle(dev.c, at, true));
      }
      return;
    }
    if (dev && dev.solved) {
      queueUpload(unitId, { id: progId, code: dev.c, solved: true }).then((at) => at && settle(dev.c, at, true));
    } else if (!dev) {
      const old = realOld();
      if (old != null) {
        queueUpload(unitId, { id: progId, code: old, solved: !!solved }).then((at) => {
          if (!at) return;
          if (!readDevice(who, unitId, progId)) writeDevice(who, unitId, progId, { c: old, t: Date.now(), at, solved: !!solved });
          dropOld(oldKey);
          settle(old, at, !!solved);
        });
      }
    }
  }, [row.state]); // eslint-disable-line react-hooks/exhaustive-deps

  // "Resume later": the program as it is now goes to the account as a draft.
  const resume = async () => {
    const student = loadSession();
    if (!student || status === 'saving') return;
    const c = codeRef.current;
    setStatus('saving');
    const r = await savePrograms(student, unitId, [{ id: progId, code: c, solved: false }]);
    const at = r && r.success && r.saved && r.saved[progId];
    if (at) { settle(c, at, false); setStatus(''); }
    else setStatus(r && r.code === 'SESSION' ? 'expired' : 'error');
  };

  // The program passed. `at`: the time the account took it (if it did).
  const markSolved = (c, at) => {
    const dev = readDevice(who, unitId, progId);
    writeDevice(who, unitId, progId, { c, t: Date.now(), at: at || dev?.at, solved: true });
    if (at) settle(c, at, true);
  };

  // The lab sends a passed program itself (lessons send it with the "solved" message).
  const saveSolved = async (c) => {
    markSolved(c);
    const student = loadSession();
    const acc = row.programs[progId];
    if (!student || row.state !== 'ready' || (acc && acc.s && acc.s.c === c)) return;
    const r = await savePrograms(student, unitId, [{ id: progId, code: c, solved: true }]);
    const at = r && r.success && r.saved && r.saved[progId];
    if (at) markSolved(c, at);
  };

  return {
    code, setCode, starter, saved, status, resume, markSolved, saveSolved,
    available: row.state === 'ready',                 // signed in, and the backend keeps programs
    accountSolved: !!(row.programs[progId] && row.programs[progId].s),
  };
}
