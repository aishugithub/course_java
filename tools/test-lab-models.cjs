// ============================================================
//  Tests for the lab model programs (2026-12-17): LabModelPrograms.gs
//  (getLabSolutions) and the generated LabSolutions.gs. Only a teacher
//  account's session gets the programs; a student, a guest (no token), a bad
//  token and a GET are refused. Also checks LabSolutions.gs matches
//  src/lab/solutions.js (run src/lab/tools/buildLabSolutionsGs.mjs if not).
//  Runs the .gs files in Node against a fake Sheet (same fake as test-teacher.cjs).
//
//    node tools/test-lab-models.cjs
// ============================================================
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const PRIVATE = ['LabSolutions.gs', 'src/lab/solutions.js'].filter((f) => !fs.existsSync(path.join(ROOT, f)));
if (PRIVATE.length) {
  console.log(`NOT RUN: ${PRIVATE.join(' and ')} missing. The lab model programs are kept off GitHub (CLAUDE.md); run this where they are.`);
  process.exit(1);
}
let failed = 0, passed = 0;
function check(name, ok, extra) {
  if (ok) { passed++; console.log('  ok   ' + name); }
  else { failed++; console.log('  FAIL ' + name + (extra !== undefined ? '  -> ' + JSON.stringify(extra) : '')); }
}

function makeSheet(name, rows) {
  const s = { name, rows: rows.map(r => r.slice()) };
  const width = () => Math.max(1, ...s.rows.map(r => r.length));
  const cell = (r, c) => (s.rows[r] && s.rows[r][c] !== undefined ? s.rows[r][c] : '');
  const put = (r, c, v) => { while (s.rows.length <= r) s.rows.push([]); const row = s.rows[r]; while (row.length <= c) row.push(''); row[c] = v; };
  const range = (r1, c1, nr, nc) => ({
    getValues: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => cell(r1 - 1 + i, c1 - 1 + j))),
    getValue: () => cell(r1 - 1, c1 - 1),
    setValue: (v) => put(r1 - 1, c1 - 1, v),
    setValues: (vals) => vals.forEach((row, i) => row.forEach((v, j) => put(r1 - 1 + i, c1 - 1 + j, v))),
    clearContent: () => { for (let i = 0; i < nr; i++) for (let j = 0; j < nc; j++) if (s.rows[r1 - 1 + i]) s.rows[r1 - 1 + i][c1 - 1 + j] = ''; },
  });
  const lastRow = () => { let n = s.rows.length; while (n > 0 && s.rows[n - 1].every(v => v === '' || v == null)) n--; return n; };
  // Like Sheets: the last column that holds anything.
  const lastCol = () => { let w = 0; s.rows.forEach(r => r.forEach((v, j) => { if (v !== '' && v != null) w = Math.max(w, j + 1); })); return w; };
  Object.assign(s, {
    getName: () => name,
    getDataRange: () => range(1, 1, Math.max(1, lastRow()), Math.max(1, lastCol())),
    getRange: (r, c, nr = 1, nc = 1) => range(r, c, nr, nc),
    appendRow: (row) => { s.rows.length = lastRow(); s.rows.push(row.slice()); },
    getLastRow: lastRow,
    getLastColumn: lastCol,
  });
  return s;
}

function makeWorld(tabs, opts = {}) {
  const sheets = {};
  Object.keys(tabs).forEach(n => { sheets[n] = makeSheet(n, tabs[n]); });
  const ss = {
    getSheetByName: (n) => sheets[n] || null,
    insertSheet: (n) => (sheets[n] = makeSheet(n, [])),
    getSheets: () => Object.values(sheets),
  };
  const cache = {};
  const mail = [];
  let uuidSeed = 1;
  const ctx = {
    console: { log: () => {} },
    SpreadsheetApp: { getActiveSpreadsheet: () => ss },
    MailApp: { sendEmail: (m) => mail.push(m) },
    CacheService: { getScriptCache: () => ({ get: (k) => (k in cache ? cache[k] : null), put: (k, v) => { cache[k] = v; }, removeAll: (ks) => ks.forEach(k => delete cache[k]) }) },
    Utilities: {
      getUuid: () => crypto.createHash('md5').update('u' + (uuidSeed++)).digest('hex').replace(/^(.{8})(.{4})(.{4})(.{4})/, '$1-$2-$3-$4-'),
      computeDigest: (_alg, text) => Array.from(crypto.createHash('sha256').update(text, 'utf8').digest()).map(b => (b > 127 ? b - 256 : b)),
      formatDate: () => '+0530',
      DigestAlgorithm: { SHA_256: 'SHA_256' }, Charset: { UTF_8: 'UTF_8' },
    },
    Session: { getScriptTimeZone: () => 'Asia/Kolkata' },
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => '', setProperty: () => {} }) },
    LockService: {}, ContentService: {}, ScriptApp: {}, UrlFetchApp: {}, HtmlService: {},
  };
  vm.createContext(ctx);
  const files = ['Code.gs', 'Passwords.gs', 'Roster.gs', 'Admin.gs', 'ClassDashboard.gs', 'LabDashboard.gs', 'Programs.gs', 'LabModelPrograms.gs'].concat(opts.noPrograms ? [] : ['LabSolutions.gs']);
  const code = files.map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n')
    + '\n;this.__api = { routeAction, makeTeacherAccount, removeTeacherAccess, teacherLogins_, LAB: (typeof LAB_SOLUTIONS === "undefined" ? null : LAB_SOLUTIONS) };';
  vm.runInContext(code, ctx, { filename: files.join('+') });
  return {
    api: ctx.__api, sheets, mail,
    post: (body) => ctx.__api.routeAction(Object.assign({ __post: true }, body)),
    row: (login) => sheets.Students.rows.find(r => String(r[0]).toLowerCase() === login.toLowerCase()),
  };
}

const NOW = new Date().toISOString();
const BASE = () => ({
  Students: [
    ['RollNo', 'Password', 'Name', 'Batch', 'Email', 'MustChange'],
    ['2024CS001', 'pass123', 'Asha', 'E01', 'asha@mail.test', ''],
    ['2024CS002', 'secret9', 'Ravi', 'E01', '', ''],
    ['prof@college.test', 'teach99', 'Prof', 'Staff', 'prof@college.test', ''],
  ],
  Progress: [
    ['RollNo', 'CourseId', 'UnitId', 'CompletedAt'],
    ['2024CS001', 'java', 'Unit1_1', NOW],
    ['prof@college.test', 'java', 'Unit1_1', NOW],
    ['prof@college.test', 'java', 'LabExp1', NOW],
    ['2024CS002', 'java', 'LabExp1', NOW],
  ],
  Events: [
    ['Timestamp', 'AnonId', 'UserId', 'EventType', 'CourseId', 'UnitId', 'Detail'],
    [NOW, 'a1', '2024CS001', 'lesson_open', 'java', 'Unit1_1', ''],
    [NOW, 'a2', 'prof@college.test', 'lesson_open', 'java', 'Unit1_1', ''],
    [NOW, 'a2', 'prof@college.test', 'program_attempt', 'java', 'Unit1_1@ex:a', '{"checks":1}'],
  ],
  LabEvents: [
    ['Timestamp', 'AnonId', 'UserId', 'EventType', 'CourseId', 'UnitId', 'Detail'],
    [NOW, 'a2', 'prof@college.test', 'lab_open', 'java', 'LabExp1', '{}'],
    [NOW, 'a1', '2024CS002', 'lab_open', 'java', 'LabExp1', '{}'],
  ],
  'Roster E01': [['Roll No', 'Name', 'Other login'], ['2024CS001', 'Asha', ''], ['2024CS002', 'Ravi', ''], ['PROF', 'Prof (on a roster by mistake)', '']],
});

const signIn = (w, login, password) => w.post({ action: 'login', rollNo: login, password });


const ask = (w, extra) => w.post(Object.assign({ action: 'getLabSolutions' }, extra));

console.log('\nLabSolutions.gs matches src/lab/solutions.js');
(async () => {
  const { SOLUTIONS } = await import(require('url').pathToFileURL(path.join(ROOT, 'src/lab/solutions.js')).href);
  const { solutionText } = await import(require('url').pathToFileURL(path.join(ROOT, 'src/lab/gaps.js')).href);
  const LAB = makeWorld(BASE()).api.LAB;
  const want = {};
  Object.keys(SOLUTIONS).forEach((id) => { want[id] = SOLUTIONS[id].map((s) => solutionText(s).replace(/[ \t]+$/gm, '')); });
  check('same experiments and programs (else run: node src/lab/tools/buildLabSolutionsGs.mjs)', JSON.stringify(LAB) === JSON.stringify(want));
  check('no //@ hint markers left', !JSON.stringify(LAB).includes('//@'));
  check('every experiment has a program with a class', Object.values(LAB).every((ps) => ps.length && ps.every((p) => /\bclass\s+\w+/.test(p))));

  console.log('\nTeacher account gets the programs');
  {
    const w = makeWorld(BASE());
    w.api.makeTeacherAccount('prof@college.test');
    const t = signIn(w, 'prof@college.test', 'teach99');
    check('teacher signs in with role teacher', t.success && t.student.role === 'teacher', t);
    const one = ask(w, { token: t.student.token, unitId: 'LabExp3' });
    check('one experiment', one.success && Object.keys(one.programs).join() === 'LabExp3' && one.programs.LabExp3[0] === LAB.LabExp3[0], one.success ? Object.keys(one.programs) : one);
    const two = ask(w, { token: t.student.token, unitId: 'LabExp6' });
    check('two-program experiment sends both', two.success && two.programs.LabExp6.length === 2, two.success ? two.programs.LabExp6.length : two);
    const all = ask(w, { token: t.student.token });
    check('no unitId: every experiment', all.success && Object.keys(all.programs).length === Object.keys(LAB).length);
    const bad = ask(w, { token: t.student.token, unitId: 'LabExp99' });
    check('unknown experiment refused', !bad.success && bad.code === 'UNKNOWN', bad);
    const proto = ask(w, { token: t.student.token, unitId: 'constructor' });
    check('"constructor" is not an experiment', !proto.success && proto.code === 'UNKNOWN', proto);
    const get = w.api.routeAction({ action: 'getLabSolutions', token: t.student.token, unitId: 'LabExp1' });
    check('GET (no __post) refused', !get.success && !get.programs, get);
    check('nothing written to the Students tab', w.sheets.Students.rows.length === 4);
  }

  console.log('\nEveryone else is refused');
  {
    const w = makeWorld(BASE());
    w.api.makeTeacherAccount('prof@college.test');
    const s = signIn(w, '2024CS001', 'pass123');
    const r = ask(w, { token: s.student.token, unitId: 'LabExp1' });
    check('student refused', !r.success && r.code === 'NOT_TEACHER' && !r.programs, r);
    const r2 = ask(w, { token: s.student.token });
    check('student refused (all experiments)', !r2.success && !r2.programs, r2);
    const n = ask(w, { unitId: 'LabExp1' });
    check('no token refused', !n.success && n.code === 'SESSION' && !n.programs, n);
    const f = ask(w, { token: 'not-a-real-token', unitId: 'LabExp1' });
    check('made-up token refused', !f.success && f.code === 'SESSION' && !f.programs, f);
    const sneaky = ask(w, { token: s.student.token, rollNo: 'prof@college.test', unitId: 'LabExp1' });
    check('student naming the teacher login refused (login comes from the token)', !sneaky.success && !sneaky.programs, sneaky);
  }

  console.log('\nTeacher access removed: refused again');
  {
    const w = makeWorld(BASE());
    w.api.makeTeacherAccount('prof@college.test');
    const t = signIn(w, 'prof@college.test', 'teach99');
    check('(control) teacher gets it', ask(w, { token: t.student.token, unitId: 'LabExp1' }).success);
    w.api.removeTeacherAccess('prof@college.test');
    const r = ask(w, { token: t.student.token, unitId: 'LabExp1' });
    check('same token, role removed: refused', !r.success && r.code === 'NOT_TEACHER', r);
  }

  console.log('\nLabSolutions.gs not pasted yet');
  {
    const w = makeWorld(BASE(), { noPrograms: true });
    w.api.makeTeacherAccount('prof@college.test');
    const t = signIn(w, 'prof@college.test', 'teach99');
    const r = ask(w, { token: t.student.token, unitId: 'LabExp1' });
    check('teacher gets a plain refusal, no crash', !r.success && r.code === 'NO_PROGRAMS', r);
  }

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
