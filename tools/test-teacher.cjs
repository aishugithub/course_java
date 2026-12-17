// ============================================================
//  Tests for the teacher account (2026-12-17): Code.gs (role on sign-in and
//  getProgress), Passwords.gs (Make a teacher account / Remove teacher access)
//  and the class + lab dashboards leaving teacher accounts out.
//  Runs the .gs files in Node against a fake Sheet.
//
//    node tools/test-teacher.cjs
// ============================================================
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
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

function makeWorld(tabs) {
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
  const files = ['Code.gs', 'Passwords.gs', 'Roster.gs', 'Admin.gs', 'ClassDashboard.gs', 'LabDashboard.gs'];
  const code = files.map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n')
    + '\n;this.__api = { routeAction, makeTeacherAccount, removeTeacherAccess, teacherLogins_, fhRaw_, labDashboardData, passwordMatches };';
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

console.log('\nNo Role column yet: everything as before');
{
  const w = makeWorld(BASE());
  const r = signIn(w, '2024CS001', 'pass123');
  check('student signs in', r.success === true, r);
  check('role is empty', r.student.role === '', r.student);
  const p = w.post({ action: 'getProgress', token: r.student.token, courseId: 'java' });
  check('getProgress works and role is empty', p.success && p.role === '' && p.completedUnits.includes('Unit1_1'), p);
  check('Students header unchanged (no Role column added by sign-in)', w.sheets.Students.rows[0].length === 6);
  check('no teacher logins', Object.keys(w.api.teacherLogins_()).length === 0);
}

console.log('\nMake a teacher account: existing login');
{
  const w = makeWorld(BASE());
  const r = w.api.makeTeacherAccount('PROF@college.test');
  check('made', r.success && !r.created, r);
  check('Role header added in column G', w.sheets.Students.rows[0][6] === 'Role', w.sheets.Students.rows[0]);
  check('row marked Teacher in G', w.row('prof@college.test')[6] === 'Teacher', w.row('prof@college.test'));
  check('other rows untouched', !w.row('2024CS001')[6]);
  const s = signIn(w, 'prof@college.test', 'teach99');
  check('teacher sign-in returns role teacher', s.success && s.student.role === 'teacher', s);
  check('student still role empty', signIn(w, '2024CS002', 'secret9').student.role === '');
  const p = w.post({ action: 'getProgress', token: s.student.token, courseId: 'java' });
  check('getProgress returns role teacher', p.role === 'teacher', p);
  check('making it again is harmless', w.api.makeTeacherAccount('prof@college.test').success && w.sheets.Students.rows[0].filter(h => h === 'Role').length === 1);
  check('"teacher" in lower case also counts', (w.row('prof@college.test')[6] = ' teacher ', signIn(w, 'prof@college.test', 'teach99').student.role === 'teacher'));
}

console.log('\nMake a teacher account: new login, Role column already somewhere else');
{
  const tabs = BASE();
  tabs.Students[0].push('Notes', 'Role');           // G = Notes, H = Role (teacher added by hand)
  const w = makeWorld(tabs);
  check('short temp password refused', w.api.makeTeacherAccount('head@college.test', 'Head', '123').success === false);
  check('nothing added on refusal', !w.row('head@college.test'));
  const r = w.api.makeTeacherAccount('head@college.test', 'Head of Dept', 'maple1234');
  check('created', r.success && r.created && r.temp === 'maple1234', r);
  const row = w.row('head@college.test');
  check('Role written in the existing Role column (H)', row[7] === 'Teacher' && row[6] === '', row);
  check('MustChange set', row[5] === 'yes', row);
  check('password stored hashed', String(row[1]).startsWith('sha256$') && w.api.passwordMatches(row[1], 'maple1234'));
  const s = signIn(w, 'head@college.test', 'maple1234');
  check('signs in with mustChange and role teacher', s.success && s.mustChange === true && s.student.role === 'teacher', s);
  const c = w.post({ action: 'changePassword', token: s.student.token, oldPassword: 'maple1234', newPassword: 'mynewpass' });
  check('can choose own password', c.success, c);
  check('MustChange cleared, still teacher', w.row('head@college.test')[5] === '' && signIn(w, 'head@college.test', 'mynewpass').student.role === 'teacher');
}

console.log('\nForgot-password sign-in carries the role');
{
  const w = makeWorld(BASE());
  w.api.makeTeacherAccount('prof@college.test');
  w.post({ action: 'requestReset', login: 'prof@college.test' });
  const code = /(\d{6})/.exec(w.mail[0].body)[1];
  const r = w.post({ action: 'confirmReset', login: 'prof@college.test', code, newPassword: 'fresh123' });
  check('reset signs in with role teacher', r.success && r.student.role === 'teacher', r);
  const w2 = makeWorld(BASE());
  w2.post({ action: 'requestReset', login: '2024CS001' });
  const r2 = w2.post({ action: 'confirmReset', login: '2024CS001', code: /(\d{6})/.exec(w2.mail[0].body)[1], newPassword: 'fresh123' });
  check('student reset: role empty', r2.success && r2.student.role === '', r2);
}

console.log('\nRemove teacher access');
{
  const w = makeWorld(BASE());
  check('not a teacher yet: refused', w.api.removeTeacherAccess('prof@college.test').success === false);
  check('unknown login: refused', w.api.removeTeacherAccess('nobody').success === false);
  w.api.makeTeacherAccount('prof@college.test');
  const r = w.api.removeTeacherAccess('PROF@college.test');
  check('removed', r.success, r);
  check('Role cell cleared, row kept', w.row('prof@college.test')[6] === '' && w.row('prof@college.test')[2] === 'Prof');
  check('sign-in role empty again', signIn(w, 'prof@college.test', 'teach99').student.role === '');
}

console.log('\nClass dashboard leaves the teacher out');
{
  const before = makeWorld(BASE()).api.fhRaw_();
  check('(control) teacher present without the role', before.students.some(s => s.id === 'prof@college.test') && !!before.progress['prof@college.test'] && !!before.ev['prof@college.test']);
  const w = makeWorld(BASE());
  w.api.makeTeacherAccount('prof@college.test');
  w.sheets['Roster E01'].rows.push(['prof@college.test', 'Prof again', '']);
  const raw = w.api.fhRaw_();
  check('not in students', !raw.students.some(s => s.id === 'prof@college.test'), raw.students);
  check('no progress', !raw.progress['prof@college.test']);
  check('no events', !raw.ev['prof@college.test'], Object.keys(raw.ev));
  check('not in the roster list', !raw.roster.some(r => r.rollNo === 'prof@college.test'), raw.roster);
  check('students still there', raw.students.length === 2 && !!raw.progress['2024cs001'] && !!raw.ev['2024cs001']);
}

console.log('\nLab dashboard leaves the teacher out');
{
  const w0 = makeWorld(BASE());
  const d0 = JSON.parse(w0.api.labDashboardData());
  // The roster row PROF matches prof@college.test (regno@domain rule), so the work shows under "prof".
  check('(control) teacher work present without the role', d0.records.some(r => r.user === 'prof' && r.saved), d0.records);
  const w = makeWorld(BASE());
  w.api.makeTeacherAccount('prof@college.test');
  w.sheets['Roster E01'].rows.push(['prof@college.test', 'Prof again', '']);
  const d = JSON.parse(w.api.labDashboardData());
  check('teacher not in people', !d.people.some(p => p.id === 'prof@college.test'), d.people.map(p => p.id));
  check('teacher has no records', !d.records.some(r => r.user === 'prof@college.test' || r.user === 'prof'), d.records);
  check('student record kept', d.records.some(r => r.user === '2024cs002' && r.saved));
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
