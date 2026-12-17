// ── Lab model programs for a teacher account ──
// The full lab programs are NOT in the site (solutions.js is never imported).
// A teacher account asks the backend for them (LabModelPrograms.gs,
// getLabSolutions); the backend answers only when the session token belongs
// to a login with Role = Teacher. A student never calls this (LabPage checks
// the role first), and the answer is kept in memory only, never in
// localStorage, so nothing stays behind on a shared lab PC.
//
// fetchModelPrograms(student, unitId) → array of program strings, or null
// (not a teacher, old backend without the action, refused, or offline).
// It never throws and never shows an error.

import GAS_URL from "../../config/gas.config.js";

const cache = new Map();   // `${token}|${unitId}` → Promise<string[] | null>

async function ask(token, unitId) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(GAS_URL, {
      method: "POST",
      body: JSON.stringify({ action: "getLabSolutions", token, unitId }),
      signal: controller.signal,
    });
    const data = await res.json();
    const list = data && data.success && data.programs ? data.programs[unitId] : null;
    return Array.isArray(list) && list.length && list.every((s) => typeof s === "string") ? list : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function fetchModelPrograms(student, unitId) {
  const token = student && student.token;
  if (!token || !GAS_URL) return Promise.resolve(null);
  const key = `${token}|${unitId}`;
  if (!cache.has(key)) {
    const p = ask(token, unitId);
    cache.set(key, p);
    p.then((r) => { if (!r) cache.delete(key); });   // a refusal or a network blip: ask again next time
  }
  return cache.get(key);
}
