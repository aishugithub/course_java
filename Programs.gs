// ============================================================
//  PROGRAMS.GS — the students' typed programs, kept in their account
//  (2026-12-17). Paste into the same Apps Script project as Code.gs.
//
//  Why: a program a student types lives in the browser they typed it in.
//  Back in an old lesson on another computer (lab PC vs home) the editor
//  would be empty. Now:
//    - a SOLVED program is saved automatically: the site sends the code with
//      the "solved" message it already sends (saveProgress, see Code.gs
//      routeAction), so solving costs no extra request;
//    - an UNSOLVED program is saved only when the student presses
//      "Resume later" (action savePrograms). Never on Run/Check, never on
//      leaving the page: every POST waits on the one script lock in doPost.
//    - opening a lesson or lab experiment reads that student's ONE row
//      (action getPrograms), found with a TextFinder, never a full-tab read.
//
//  The "Programs" tab (made on the first save), one row per student per
//  lesson / lab experiment:
//    Key (login|unitId) | Login | UnitId | Updated | Data | Data | ...
//  Data is JSON, split over as many cells as it needs (a cell holds at most
//  50,000 characters):
//    { "<programId>": { "s": { "c": code, "t": time },     the solved copy
//                       "d": { "c": code, "t": time } } }   the latest draft
//  A draft never overwrites the solved copy. Lab programs use the
//  experiment as the unit (LabExp3) and p1, p2 as the program ids.
//  The Progress tab is untouched (it is read in full at every sign-in).
// ============================================================

const PROGRAMS_TAB = 'Programs';
const PROGRAMS_HEADER = ['Key', 'Login', 'UnitId', 'Updated', 'Data'];
const PROGRAMS_FIRST_DATA_COL = 5;
const PROGRAMS_CHUNK = 45000;        // characters per Data cell (limit 50,000)
const PROGRAMS_MAX_CHUNKS = 20;      // a row's JSON may use up to 20 cells
const PROGRAM_MAX_CODE = 30000;      // one program's code
const PROGRAMS_PER_SAVE = 12;
const PROGRAMS_UNITS_PER_READ = 40;  // the module PDF reads a whole module at once
const CHUNK_MARK = '~';              // every Data cell starts with this, so Sheets never
                                     // reads a piece as a formula, a number or a date

function programsUnitId_(v) {
  const s = String(v == null ? '' : v).trim();
  return /^[A-Za-z0-9_]{1,40}$/.test(s) ? s : '';
}

function programsProgramId_(v) {
  const s = String(v == null ? '' : v).trim();
  return /^[A-Za-z0-9_.-]{1,60}$/.test(s) ? s : '';
}

function programsKey_(login, unitId) {
  return String(login).trim().toLowerCase() + '|' + unitId;
}

function programsSheet_(create) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(PROGRAMS_TAB);
  if (!sheet && create) {
    sheet = ss.insertSheet(PROGRAMS_TAB);
    sheet.appendRow(PROGRAMS_HEADER);
    if (sheet.setFrozenRows) sheet.setFrozenRows(1);
  }
  return sheet;
}

// The 1-based row holding this key, or 0. Looks in column A only.
function programsRowOf_(sheet, key) {
  const last = sheet.getLastRow();
  if (last < 2) return 0;
  const hit = sheet.getRange(2, 1, last - 1, 1).createTextFinder(key).matchEntireCell(true).matchCase(false).findNext();
  return hit ? hit.getRow() : 0;
}

// The programs stored in one row ({} when the row is empty or unreadable).
function programsReadRow_(sheet, row) {
  if (!row) return {};
  const width = Math.max(sheet.getLastColumn(), PROGRAMS_FIRST_DATA_COL);
  const cells = sheet.getRange(row, PROGRAMS_FIRST_DATA_COL, 1, width - PROGRAMS_FIRST_DATA_COL + 1).getValues()[0];
  const json = cells.map(function (v) {
    const s = String(v == null ? '' : v);
    return s.charAt(0) === CHUNK_MARK ? s.slice(1) : s;
  }).join('');
  if (!json) return {};
  try { const data = JSON.parse(json); return data && typeof data === 'object' && !Array.isArray(data) ? data : {}; }
  catch (e) { return {}; }
}

function programsWriteRow_(sheet, row, key, login, unitId, data) {
  const json = JSON.stringify(data);
  const chunks = [];
  for (let i = 0; i < json.length; i += PROGRAMS_CHUNK) chunks.push(CHUNK_MARK + json.slice(i, i + PROGRAMS_CHUNK));
  if (chunks.length > PROGRAMS_MAX_CHUNKS) throw new Error('This lesson holds too much code to save.');
  const values = [key, String(login), unitId, new Date()].concat(chunks);
  if (!row) row = sheet.getLastRow() + 1;
  const oldWidth = sheet.getLastColumn();
  sheet.getRange(row, 1, 1, values.length).setValues([values]);
  // A row that used to need more cells: empty the ones left over.
  if (oldWidth > values.length) sheet.getRange(row, values.length + 1, 1, oldWidth - values.length).clearContent();
  return row;
}

// Saves a list of { id, code, solved } for one student and one unit.
// Returns { programId: time saved } for every program that was saved.
function programsSave_(login, unitId, list) {
  const now = new Date().toISOString();
  const wanted = [];
  (list || []).slice(0, PROGRAMS_PER_SAVE).forEach(function (p) {
    const id = programsProgramId_(p && p.id);
    if (!id || typeof p.code !== 'string' || p.code.length > PROGRAM_MAX_CODE) return;
    wanted.push({ id: id, code: p.code, solved: p.solved === true || p.solved === 'true' });
  });
  if (!wanted.length) return {};
  const sheet = programsSheet_(true);
  const key = programsKey_(login, unitId);
  const row = programsRowOf_(sheet, key);
  const data = programsReadRow_(sheet, row);
  const saved = {};
  wanted.forEach(function (p) {
    const rec = data[p.id] && typeof data[p.id] === 'object' ? data[p.id] : (data[p.id] = {});
    // The solved copy and the draft are kept apart: a draft never replaces a solved copy.
    rec[p.solved ? 's' : 'd'] = { c: p.code, t: now };
    saved[p.id] = now;
  });
  programsWriteRow_(sheet, row, key, login, unitId, data);
  return saved;
}

function programsList_(v) {
  if (typeof v === 'string') { try { v = JSON.parse(v); } catch (e) { v = [v]; } }
  return Array.isArray(v) ? v : [];
}

// action getPrograms { token, unitId } or { token, unitIds: [...] }
// → { success, programs: { unitId: { programId: { s, d } } }, now }
function handleGetPrograms(body) {
  const login = sessionRollNo(body.token);
  if (!login) return SESSION_EXPIRED;
  const units = programsList_(body.unitIds || [body.unitId]).map(programsUnitId_).filter(String).slice(0, PROGRAMS_UNITS_PER_READ);
  const sheet = programsSheet_(false);
  const programs = {};
  units.forEach(function (u) {
    programs[u] = sheet ? programsReadRow_(sheet, programsRowOf_(sheet, programsKey_(login, u))) : {};
  });
  return { success: true, programs: programs, now: new Date().toISOString() };
}

// action savePrograms { token, unitId, programs: [{ id, code, solved }] }
// → { success, saved: { programId: time }, now }. "Resume later" sends one
// draft; the first visit after this feature may send old device copies.
function handleSavePrograms(body) {
  if (!body.__post) return USE_POST;
  const login = sessionRollNo(body.token);
  if (!login) return SESSION_EXPIRED;
  const unitId = programsUnitId_(body.unitId);
  if (!unitId) return { success: false, message: 'No lesson given.' };
  const saved = programsSave_(login, unitId, programsList_(body.programs));
  return { success: true, saved: saved, now: new Date().toISOString() };
}

// A solved program rides with the "solved" message (saveProgress with a unit
// like "Unit4_1@ex:pour" and program: { code }). The progress is saved first,
// exactly as before; then the code. A problem with the code never turns a
// saved progress into an error.
function withSolvedProgram_(body, result) {
  try {
    if (!result || !result.success || !body.program || typeof body.program.code !== 'string') return result;
    const m = String(body.unitId || '').match(/^([A-Za-z0-9_]{1,40})@ex:([A-Za-z0-9_.-]{1,60})$/);
    const login = m && sessionRollNo(body.token);
    if (!login) return result;
    const saved = programsSave_(login, m[1], [{ id: m[2], code: body.program.code, solved: true }]);
    if (saved[m[2]]) result.programSaved = saved[m[2]];
  } catch (e) {
    result.programError = String(e);
  }
  return result;
}
