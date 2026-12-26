// ============================================================
//  VISIBILITY.JS — which modules, lessons and lesson pages are open.
//
//  The teacher switches items on and off in the admin console (Admin.gs,
//  Visibility tab). The site asks the backend once at load and again after
//  sign-in / sign-off (action getVisibility), and keeps the last answer on
//  this device so a slow or unreachable backend still shows the last known
//  settings. With no answer at all, every item follows its default.
//
//  Keys:   M:<moduleId>   U:<unitId>   S:<unitId>:<n>  (n = page number, from 1)
//          R:<unitId>     the review of a class test (off until published)
//  States: 'on' / 'off'. No entry → on, unless the config entry has
//  defaultOff: true (then off until the teacher switches it on).
//  An item is shown only if it AND everything above it is on.
//  Two exceptions, for class tests (admin console, Class tests tab):
//    - a switch set for this ONE student (the backend's `own` map) decides a
//      lesson by itself: on opens it even inside a closed module, off closes it;
//    - a test whose review is published stays on the dashboard, so the
//      students who took it can read the review.
//
//  Hidden items keep their saved progress; they just leave the course %
//  and the certificate rules (Dashboard.jsx, completion.js).
//  A teacher account (role.js) sees every item; what is off for students
//  is tagged "Off for students" (the ...OffForStudents checks).
//  A module with `guestsOpen: true` in the config (the lab, Aishu 2026-12-22) is
//  open, with all its units, to a guest (nobody signed in), whatever the
//  switches say. A signed-in student still follows the teacher's switches.
// ============================================================

import { useSyncExternalStore } from 'react';
import COURSE_CONFIG from '../../config/course.config.js';
import { fetchVisibility } from './api.js';
import { isTeacher, onRoleChange } from './role.js';
import { loadSession } from './session.js';

const CACHE_KEY = 'foothold_visibility_v1';

const MODULE_OF = {};
const UNIT_CFG = {};
COURSE_CONFIG.modules.forEach((m) => m.units.forEach((u) => { MODULE_OF[u.unitId] = m; UNIT_CFG[u.unitId] = u; }));

function readCache() {
  try { const c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); return c && c.states && typeof c.states === 'object' ? c : {}; }
  catch { return {}; }
}

const cached = readCache();
let states = cached.states || {};
let own = cached.own && typeof cached.own === 'object' ? cached.own : {};
let version = 0;
// The AI tutor for this learner: 'on', 'off', or '' (signed out, or a backend without a
// tutor). Never kept on the device: with no answer from the backend there is no tutor.
let tutor = '';
export const tutorSwitch = () => tutor;
const listeners = new Set();
// Nobody signed in? Set again by refreshVisibility at every sign-in and sign-off.
let guest = !loadSession();
const guestOpen = (mod) => guest && !!mod && !!mod.guestsOpen;

// Replace the whole map (from the backend, or a test). Re-renders every user.
// `mine`: the switches set for this one student (backend `own`).
export function setVisibilityStates(next, mine) {
  states = next && typeof next === 'object' ? next : {};
  own = mine && typeof mine === 'object' ? mine : {};
  version += 1;
  listeners.forEach((f) => f());
}

export function stateOf(key, defaultOff = false) {
  const s = states[key];
  return s === 'on' || s === 'off' ? s : defaultOff ? 'off' : 'on';
}

// What students see. A teacher account (role.js) sees everything; the
// ...OffForStudents checks below tag what students do not see.
const moduleSwitch = (mod) => guestOpen(mod) || stateOf('M:' + mod.moduleId, mod.defaultOff) === 'on';
// Open to work in (for a test: may be taken).
function unitOn(unitId) {
  const mod = MODULE_OF[unitId];
  if (!mod) return true;   // a unit that is not in the config (an old link) is left alone
  if (guestOpen(mod)) return true;
  const mine = own['U:' + unitId];
  if (mine === 'on' || mine === 'off') return mine === 'on';
  return moduleSwitch(mod) && stateOf('U:' + unitId, UNIT_CFG[unitId].defaultOff) === 'on';
}
const reviewOn = (unitId) => !!UNIT_CFG[unitId]?.test && stateOf('R:' + unitId, true) === 'on';
// On the dashboard: open, or a test whose review is out.
const unitShown = (unitId) => unitOn(unitId) || reviewOn(unitId);
const moduleOn = (mod) => moduleSwitch(mod) || mod.units.some((u) => unitShown(u.unitId));
// n is the page's 1-based position in the lesson's own list of sections.
const sectionOn = (unitId, n) => stateOf(`S:${unitId}:${n}`) === 'on';

export const moduleVisible = (mod) => !!mod && (isTeacher() || moduleOn(mod));
export const unitVisible = (unitId) => isTeacher() || unitShown(unitId);
// Class tests (TestShell.jsx): may the student sit it now, and is the review out?
export const testOpen = (unitId) => isTeacher() || unitOn(unitId);
export const reviewPublished = (unitId) => reviewOn(unitId);
export const sectionVisible = (unitId, n) => isTeacher() || sectionOn(unitId, n);

export const moduleOffForStudents = (mod) => !!mod && !moduleOn(mod);
export const unitOffForStudents = (unitId) => !unitShown(unitId);
export const sectionOffForStudents = (unitId, n) => !sectionOn(unitId, n);

// React: re-render when the map (or the teacher role) changes. Returns a
// number that changes with either.
const subscribe = (f) => { listeners.add(f); const off = onRoleChange(f); return () => { listeners.delete(f); off(); }; };
export function useVisibility() {
  return useSyncExternalStore(subscribe, () => version * 2 + (isTeacher() ? 1 : 0));
}

// Ask the backend for the switches that apply to this learner (their class,
// or All classes when signed out). On failure, keep what we have.
export async function refreshVisibility(student) {
  const isGuest = !student;
  if (tutor) { tutor = ''; version += 1; listeners.forEach((f) => f()); }
  if (isGuest !== guest) { guest = isGuest; version += 1; listeners.forEach((f) => f()); }
  const r = await fetchVisibility(student && student.token);
  if (!r || !r.success || !r.states || typeof r.states !== 'object') return false;
  const mine = r.own && typeof r.own === 'object' ? r.own : {};
  tutor = !isGuest && (r.tutor === 'on' || r.tutor === 'off') ? r.tutor : '';
  setVisibilityStates(r.states, mine);
  try { localStorage.setItem(CACHE_KEY, JSON.stringify({ states: r.states, own: mine, cls: r.cls || '', at: new Date().toISOString() })); } catch { /* storage blocked */ }
  return true;
}
