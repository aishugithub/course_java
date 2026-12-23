// ── Where the member list (the show-only list after a dot) is on ──
// THE ONE PLACE to change it. Used by CodeExercise.jsx and lab/LabCode.jsx.
//   On:  Module 7 and every later module, the Toolkit (UnitTK_*), the whole lab.
//   Off: Modules 1-6, Thinking I (UnitCT1_*), assignments and tests (UnitCA3*, or an
//        exercise with `exam`). A Crucible (Unit2_C) follows its module's number.
//   A teacher account: on everywhere.
const FIRST_MODULE = 7;

export function memberListOn({ unitId, exam = false, teacher = false } = {}) {
  if (teacher) return true;
  if (exam) return false;
  const id = String(unitId || "");
  if (/^LabExp/.test(id) || /^UnitTK_/.test(id)) return true;
  const m = id.match(/^Unit(\d+)_/);
  return !!m && Number(m[1]) >= FIRST_MODULE;
}
