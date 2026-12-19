// ============================================================
//  Tests for class-test access and review (Admin.gs, 2026-12-19):
//    - a Visibility row for ONE student (Class column = their roll number)
//      wins over the class row, and comes back in getVisibility's `own`;
//    - R:<unitId> (the review switch) is a valid key, per class;
//    - the console's Class tests data: register order, marks, attempts;
//    - "Allow a retest": refused before the attempt is taken, then writes
//      <unitId>@retest:<k> and opens the test for that student;
//    - publishing a review fills in @ans records from quiz_result events;
//    - the class dashboard counts the latest attempt's mark.
//  Runs the .gs files in Node against a fake Sheet.
//
//    node tools/test-test-access.cjs
// ============================================================
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
let failed = 0, passed = 0;
function check(name, ok, extra) {
  if (ok) { passed++; console.log('  ok   ' + name); }
  else { failed++; console.log('  FAIL ' + name + (extra !== undefined ? '  -> ' + JSON.stringify(extra) : '')); }
}

function makeSheet(name, rows) {
  const s = { name, rows: rows.map(r => r.slice()) };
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
  const lastCol = () => { let w = 0; s.rows.forEach(r => r.forEach((v, j) => { if (v !== '' && v != null) w = Math.max(w, j + 1); })); return w; };
  Object.assign(s, {
    getName: () => name,
    getDataRange: () => range(1, 1, Math.max(1, lastRow()), Math.max(1, lastCol())),
    getRange: (r, c, nr = 1, nc = 1) => range(r, c, nr, nc),
    appendRow: (row) => { s.rows.length = lastRow(); s.rows.push(row.slice()); },
    getLastRow: lastRow, getLastColumn: lastCol,
  });
  return s;
}

const NOW = new Date().toISOString();
const EARLY = new Date(Date.now() - 3600e3).toISOString();
const ev = (user, type, unit, detail) => [EARLY, 'x', user, type, 'java', unit, detail ? JSON.stringify(detail) : ''];

const MANIFEST = {
  courseId: 'java', courseTitle: 'Foothold Java',
  modules: [
    { moduleId: 'CA3', title: 'CA3 Component 1 Quiz', label: 'CA3 TEST', defaultOff: true, units: [
      { unitId: 'UnitCA3_1', title: 'Test 1', optional: true, test: true, defaultOff: false, tabs: [], programs: [], quiz: ['a', 'b', 'c', 'd'] }] },
  ],
};

function makeWorld() {
  const tabs = {
    Students: [
      ['RollNo', 'Password', 'Name', 'Batch', 'Email', 'MustChange', 'Role'],
      ['2024CS001', 'p', 'Asha', 'E01', '', '', ''],
      ['2024cs002@college.test', 'p', 'Ravi', 'E01', '', '', ''],
      ['2024CS010', 'p', 'Kiran', 'E01', '', '', ''],
      ['2024CS003', 'p', 'Divya', 'E02', '', '', ''],
    ],
    Sessions: [['Token', 'RollNo', 'CreatedAt'], ['tA', '2024CS001', NOW], ['tR', '2024cs002@college.test', NOW], ['tK', '2024CS010', NOW], ['tD', '2024CS003', NOW]],
    Progress: [
      ['RollNo', 'CourseId', 'UnitId', 'CompletedAt'],
      ['2024CS001', 'java', 'UnitCA3_1@test:3of4', EARLY],                 // sat it before answers were kept
      ['2024cs002@college.test', 'java', 'UnitCA3_1@test:2of4', EARLY],
      ['2024cs002@college.test', 'java', 'UnitCA3_1@ans:1021', EARLY],     // the new site: answers kept
    ],
    Events: [
      ['Timestamp', 'AnonId', 'UserId', 'EventType', 'CourseId', 'UnitId', 'Detail'],
      ev('2024CS001', 'quiz_result', 'UnitCA3_1', { score: 3, total: 4, wrong: [2] }),
      ev('2024cs002@college.test', 'quiz_result', 'UnitCA3_1', { score: 2, total: 4, wrong: [1, 3], ans: '1021' }),
    ],
    Visibility: [['Key', 'Class', 'State', 'ChangedAt'], ['M:CA3', 'E01', 'off', NOW]],
    'Roster E01': [['Roll No', 'Name', 'Other login'], ['2024CS010', 'Kiran', ''], ['2024CS001', 'Asha', ''], ['2024CS002', 'Ravi', '']],
    'Roster E02': [['Roll No', 'Name', 'Other login'], ['2024CS003', 'Divya', '']],
  };
  const sheets = {};
  Object.keys(tabs).forEach(n => { sheets[n] = makeSheet(n, tabs[n]); });
  const ss = { getSheetByName: (n) => sheets[n] || null, insertSheet: (n) => (sheets[n] = makeSheet(n, [])), getSheets: () => Object.values(sheets) };
  const cache = {};
  const ctx = {
    console: { log: () => {} },
    SpreadsheetApp: { getActiveSpreadsheet: () => ss },
    CacheService: { getScriptCache: () => ({ get: (k) => (k in cache ? cache[k] : null), put: (k, v) => { cache[k] = v; }, removeAll: () => {} }) },
    Utilities: { formatDate: () => '+0530' },
    Session: { getScriptTimeZone: () => 'Asia/Kolkata' },
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => '', setProperty: () => {} }) },
    LockService: { getScriptLock: () => ({ waitLock: () => {}, tryLock: () => true, releaseLock: () => {} }) },
    UrlFetchApp: {}, ContentService: {}, ScriptApp: {}, HtmlService: {}, MailApp: {},
  };
  vm.createContext(ctx);
  const files = ['Code.gs', 'Passwords.gs', 'Roster.gs', 'Admin.gs', 'ClassDashboard.gs'];
  const code = files.map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n')
    + '\n;this.__api = { routeAction, saveVisibility, adminTestData, adminAllowRetest, fhRaw_, fhAnalyse_, ADMIN_CONSOLE_HTML };';
  vm.runInContext(code, ctx, { filename: files.join('+') });
  return { api: ctx.__api, sheets, post: (b) => ctx.__api.routeAction(Object.assign({ __post: true }, b)) };
}

const W = makeWorld();
const units = () => W.sheets.Progress.rows.slice(1).map(r => r[0] + '|' + r[2]);

console.log('\nPer-student switches');
let r = W.post({ action: 'getVisibility', token: 'tK' });
check('Kiran: class E01 has CA3 off, no own rows', r.states['M:CA3'] === 'off' && Object.keys(r.own).length === 0, r);
let threw = '';
try { W.api.saveVisibility([{ key: 'U:UnitCA3_1', cls: 'NOBODY99', state: 'on' }]); } catch (e) { threw = e.message; }
check('an unknown student or class is refused', /no student/.test(threw), threw);
W.api.saveVisibility([{ key: 'U:UnitCA3_1', cls: '2024CS010', state: 'on' }, { key: 'U:UnitCA3_1', cls: '2024CS001', state: 'off' }]);
r = W.post({ action: 'getVisibility', token: 'tK' });
check('Kiran: own row on, sent in own', r.own['U:UnitCA3_1'] === 'on' && r.states['U:UnitCA3_1'] === 'on' && r.cls === 'E01', r);
r = W.post({ action: 'getVisibility', token: 'tR' });
check('Ravi (signed up with an email) is not touched by Kiran\'s row', !r.own['U:UnitCA3_1'], r);
W.api.saveVisibility([{ key: 'U:UnitCA3_1', cls: '2024CS002', state: 'on' }]);
r = W.post({ action: 'getVisibility', token: 'tR' });
check('Ravi\'s row (roster roll number) matches his email login', r.own['U:UnitCA3_1'] === 'on', r);
r = W.post({ action: 'getVisibility', token: 'tA' });
check('Asha: own row off', r.own['U:UnitCA3_1'] === 'off', r);
r = W.post({ action: 'getVisibility', token: 'tD' });
check('Divya (E02): no student rows from E01', Object.keys(r.own).length === 0 && !r.states['U:UnitCA3_1'], r);

console.log('\nConsole data');
let d = JSON.parse(W.api.adminTestData('UnitCA3_1'));
const e01 = d.students.filter(s => s.cls === 'E01');
check('register order, not roster order', e01.map(s => s.key).join() === '2024CS001,2024CS002,2024CS010', e01.map(s => s.key));
const asha = e01[0], ravi = e01[1], kiran = e01[2];
check('Asha 3/4 on attempt 1', asha.attempts.length === 1 && asha.attempts[0].score === 3 && asha.allowed === 1, asha);
check('Ravi 2/4 (email login matched to roster)', ravi.attempts.length === 1 && ravi.attempts[0].score === 2, ravi);
check('Kiran not taken', kiran.attempts.length === 0, kiran);

console.log('\nRetest');
threw = '';
try { W.api.adminAllowRetest('UnitCA3_1', '2024CS010'); } catch (e) { threw = e.message; }
check('no retest for a student who has not taken it', /has not taken attempt 1/.test(threw), threw);
d = JSON.parse(W.api.adminAllowRetest('UnitCA3_1', '2024CS001'));
check('retest record written under the login of the mark', units().includes('2024CS001|UnitCA3_1@retest:1'), units());
check('Asha now allowed attempt 2', d.students.find(s => s.key === '2024CS001').allowed === 2);
r = W.post({ action: 'getVisibility', token: 'tA' });
check('the test is opened for Asha alone', r.own['U:UnitCA3_1'] === 'on', r);
threw = '';
try { W.api.adminAllowRetest('UnitCA3_1', '2024CS001'); } catch (e) { threw = e.message; }
check('a second retest waits until attempt 2 is taken', /has not taken attempt 2/.test(threw), threw);
r = W.post({ action: 'getProgress', token: 'tA', courseId: 'java' });
check('the site sees the retest in getProgress', r.completedUnits.includes('UnitCA3_1@retest:1'), r.completedUnits);

console.log('\nDashboard during and after the retest');
let model = W.api.fhAnalyse_(W.api.fhRaw_(), MANIFEST);
let p = model.people.find(x => x.id === '2024cs001');
check('before attempt 2: the attempt-1 mark still shows', p.tests.UnitCA3_1.score === 3 && p.tests.UnitCA3_1.attempt === 1, p.tests);
W.post({ action: 'saveProgress', token: 'tA', courseId: 'java', unitId: 'UnitCA3_1@test2:4of4' });
W.post({ action: 'logEvent', userId: '2024CS001', eventType: 'quiz_result', courseId: 'java', unitId: 'UnitCA3_1', detail: JSON.stringify({ score: 4, total: 4, wrong: [], ans: '1023', attempt: 2 }) });
model = W.api.fhAnalyse_(W.api.fhRaw_(), MANIFEST);
p = model.people.find(x => x.id === '2024cs001');
check('after attempt 2: the latest mark counts', p.tests.UnitCA3_1.score === 4 && p.tests.UnitCA3_1.attempt === 2 && p.tests.UnitCA3_1.earlier.join() === '3', p.tests);
check('wrong list from the latest event', p.tests.UnitCA3_1.wrong.length === 0, p.tests.UnitCA3_1.wrong);
d = JSON.parse(W.api.adminTestData('UnitCA3_1'));
const a2 = d.students.find(s => s.key === '2024CS001');
check('console: two attempts, latest 4/4', a2.attempts.length === 2 && a2.attempts[1].k === 2 && a2.attempts[1].score === 4, a2);

console.log('\nPublishing the review');
W.api.saveVisibility([{ key: 'R:UnitCA3_1', cls: 'E01', state: 'on' }]);
const ans = units().filter(u => u.includes('@ans'));
check('Asha attempt 1: c/x from the old event (Q2 wrong)', ans.includes('2024CS001|UnitCA3_1@ans:cxcc'), ans);
check('Asha attempt 2: the exact answers from the event', ans.includes('2024CS001|UnitCA3_1@ans2:1023'), ans);
check('Ravi already had his answers: nothing added', ans.filter(u => u.startsWith('2024cs002')).length === 1, ans);
W.api.saveVisibility([{ key: 'R:UnitCA3_1', cls: 'E01', state: 'on' }]);
check('publishing again adds nothing', units().filter(u => u.includes('@ans')).length === ans.length);
r = W.post({ action: 'getVisibility', token: 'tK' });
check('the review switch reaches E01', r.states['R:UnitCA3_1'] === 'on', r.states);
r = W.post({ action: 'getVisibility', token: 'tD' });
check('but not E02', !r.states['R:UnitCA3_1'], r.states);

console.log('\nThe console page');
const html = W.api.ADMIN_CONSOLE_HTML;
const script = html.slice(html.indexOf('<script>') + 8, html.lastIndexOf('</script>'));
let compiles = true;
try { new vm.Script(script); } catch (e) { compiles = false; console.log(e.message); }
check('page script compiles', compiles);
check('page has the Class tests tab', html.includes('data-view="tests"') && html.includes('function renderTests'));

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
