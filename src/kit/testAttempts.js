// ── Class test attempts and saved answers (TestShell.jsx, Dashboard.jsx) ──
// The account keeps a class test in Progress records (see Admin.gs):
//   <unitId>@test:<score>of<total>     attempt 1        (@test<k>: attempt k)
//   <unitId>@ans:<answers>             its answers      (@ans<k>:  attempt k)
//   <unitId>@retest:<k>                the teacher allowed attempt k+1
// <answers> has one character per question, in the paper's own order: the
// option picked (0 = first option as written in the lesson file), - for no
// answer, c / x for right / wrong when the option itself is not known (answers
// filled in by the backend from the result event, for tests sat before the
// site kept answers).

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const suffix = (k) => (k > 1 ? String(k) : "");

// The attempt the student is on now: 1, or 1 + the latest retest granted.
export function attemptOf(progress, unitId) {
  const re = new RegExp(`^${esc(unitId)}@retest:(\\d+)$`);
  let k = 0;
  (progress || []).forEach((p) => { const m = re.exec(p); if (m) k = Math.max(k, Number(m[1])); });
  return k + 1;
}

// { score, total } of attempt k, or null.
export function markOf(progress, unitId, k) {
  const re = new RegExp(`^${esc(unitId)}@test${suffix(k)}:(\\d+(?:\\.\\d+)?)of(\\d+)$`);
  for (const p of progress || []) { const m = re.exec(p); if (m) return { score: Number(m[1]), total: Number(m[2]) }; }
  return null;
}

// The latest mark before attempt k (for "your earlier mark"), or null.
export function earlierMark(progress, unitId, k) {
  for (let j = k - 1; j >= 1; j--) { const m = markOf(progress, unitId, j); if (m) return m; }
  return null;
}

// The saved answer string of attempt k, or null. One with the options picked
// beats one filled in from the result event (c / x).
export function answersOf(progress, unitId, k) {
  const pre = `${unitId}@ans${suffix(k)}:`;
  const all = (progress || []).filter((x) => x.startsWith(pre)).map((x) => x.slice(pre.length));
  return all.find((a) => !/[cx]/.test(a)) || all[0] || null;
}

export const markRecord = (unitId, k, score, total) => `${unitId}@test${suffix(k)}:${score}of${total}`;
export const answersRecord = (unitId, k, str) => `${unitId}@ans${suffix(k)}:${str}`;

// { [questionIndex]: optionIndex } → "20-13..."
export function encodeAnswers(answers, total) {
  let s = "";
  for (let i = 0; i < total; i++) { const a = answers[i]; s += a === undefined || a === null ? "-" : String(a); }
  return s;
}

// Has the student taken the attempt they are on now?
export const takenNow = (progress, unitId) => !!markOf(progress, unitId, attemptOf(progress, unitId));
