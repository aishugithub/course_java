// ============================================================
//  LABMODELPROGRAMS.GS — lab model programs for teacher accounts (2026-12-17)
//
//  Teachers project the lab model programs in class and use them to help a
//  student who is stuck. The programs are kept here in the backend
//  (LabSolutions.gs, generated from src/lab/solutions.js), never in the
//  published site, and are sent only for a signed-in teacher account
//  (Students tab, Role = Teacher; Code.gs roleOfLogin_).
//
//  Request (POST): { action: 'getLabSolutions', token, unitId? }
//    unitId 'LabExp3' → that experiment only; no unitId → every experiment.
//  Reply: { success: true, programs: { LabExp3: ['...program 1...', ...] } }
//    or   { success: false, code: 'SESSION' | 'NOT_TEACHER' | 'NO_PROGRAMS' | 'UNKNOWN', message }
//
//  Needs: LabSolutions.gs in the same script, and in Code.gs routeAction:
//    case 'getLabSolutions': return handleGetLabSolutions(body);   // LabModelPrograms.gs
// ============================================================

function handleGetLabSolutions(body) {
  if (!body.__post) return USE_POST;   // Code.gs: the token never goes in a web address
  const login = sessionRollNo(body.token);
  if (!login) return { success: false, code: 'SESSION', message: 'Your sign-in has expired. Please sign in again.' };
  if (roleOfLogin_(login) !== 'teacher') {
    return { success: false, code: 'NOT_TEACHER', message: 'Model programs are shown to teacher accounts only.' };
  }
  if (typeof LAB_SOLUTIONS === 'undefined') {
    return { success: false, code: 'NO_PROGRAMS', message: 'LabSolutions.gs is not in this Apps Script yet.' };
  }
  const id = String(body.unitId || '').trim();
  if (!id) return { success: true, programs: LAB_SOLUTIONS };
  if (!Object.prototype.hasOwnProperty.call(LAB_SOLUTIONS, id)) {
    return { success: false, code: 'UNKNOWN', message: 'No model program for ' + id + '.' };
  }
  const one = {};
  one[id] = LAB_SOLUTIONS[id];
  return { success: true, programs: one };
}
