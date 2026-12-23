// ============================================================
//  Tests for the class dashboard's "Class tests" view (2026-12-19):
//  ClassDashboard.gs reads each student's CA test mark from the Progress
//  record "<unitId>@test:<score>of<total>" and the wrong questions from the
//  quiz_result event, shows them even when the test module is switched off
//  for the class again, and keeps them out of "Quiz, first try".
//  Runs the .gs files in Node against a fake Sheet.
//
//    node tools/test-class-tests.cjs            run the checks
//    node tools/test-class-tests.cjs out.html   also write the dashboard page,
//                                               with this fake data, to out.html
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
  const range = (r1, c1, nr, nc) => ({
    getValues: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => cell(r1 - 1 + i, c1 - 1 + j))),
  });
  const lastRow = () => s.rows.length;
  const lastCol = () => Math.max(1, ...s.rows.map(r => r.length));
  Object.assign(s, {
    getName: () => name,
    getDataRange: () => range(1, 1, Math.max(1, lastRow()), lastCol()),
    getRange: (r, c, nr = 1, nc = 1) => range(r, c, nr, nc),
    getLastRow: lastRow, getLastColumn: lastCol,
  });
  return s;
}

const T1 = ['Which is the correct header of the main method?', 'Q2 text', 'Q3 text', 'Q4 text', 'Q5 text', 'Q6', 'Q7', 'Q8', 'Q9', 'Q10', 'Q11', 'Q12', 'Q13', 'Q14', 'Q15'];
const T2 = T1.map((q, i) => 'Trace ' + (i + 1));
const RQ = Array.from({ length: 40 }, (_, i) => 'Retest ' + (i + 1));
const MANIFEST = {
  courseId: 'java', courseTitle: 'Foothold Java',
  modules: [
    { moduleId: 'M1', title: 'First steps', defaultOff: false, units: [
      { unitId: 'Unit1_1', title: 'Hello', optional: false, defaultOff: false, tabs: [], programs: [{ id: 'a', title: 'Hello', kind: 'type', page: 1, desc: '' }], quiz: ['q1', 'q2', 'q3', 'q4'],
        extraMile: { id: 'xmTest', title: 'Go further' } }] },   // an optional Extra Mile page (2026-12-23)
    // As on the live site today: no `test` flag yet, found by the module id.
    { moduleId: 'CA3', title: 'CA3 Component 1 Quiz', label: 'CA3 TEST', defaultOff: true, units: [
      { unitId: 'UnitCA3_1', title: 'Test 1: Java Syntax', optional: true, defaultOff: false, tabs: [], programs: [], quiz: T1 },
      { unitId: 'UnitCA3_2', title: 'Test 2: Logic and Tracing', optional: true, defaultOff: false, tabs: [], programs: [], quiz: T2 }] },
    // The Unit I retest (2026-12-21): 40 questions with a part each; it stands in
    // for Tests 1 + 2 when its mark, scaled to 30, is higher than their sum.
    { moduleId: 'CA3R', title: 'CA3 Component 1 Retest', label: 'CA3 RETEST', defaultOff: true, units: [
      { unitId: 'UnitCA3_3', title: 'Retest: All of Unit I', optional: true, defaultOff: false, test: true, tabs: [], programs: [], quiz: RQ,
        quizParts: RQ.map((q, i) => (i % 2 ? 'Logic' : 'Syntax')), retestOf: ['UnitCA3_1', 'UnitCA3_2'] }] },
  ],
};

function makeWorld(tabs) {
  const sheets = {};
  Object.keys(tabs).forEach(n => { sheets[n] = makeSheet(n, tabs[n]); });
  const ss = { getSheetByName: (n) => sheets[n] || null, getSheets: () => Object.values(sheets) };
  const ctx = {
    console: { log: () => {} },
    SpreadsheetApp: { getActiveSpreadsheet: () => ss },
    CacheService: { getScriptCache: () => ({ get: () => null, put: () => {}, removeAll: () => {} }) },
    Utilities: { formatDate: () => '+0530' },
    Session: { getScriptTimeZone: () => 'Asia/Kolkata' },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => (k === 'FOOTHOLD_SITE_URL' ? 'https://example.test/course_java/' : ''), setProperty: () => {} }) },
    UrlFetchApp: { fetch: () => ({ getResponseCode: () => 200, getContentText: () => JSON.stringify(MANIFEST) }) },
    LockService: {}, ContentService: {}, ScriptApp: {}, HtmlService: {}, MailApp: {},
  };
  vm.createContext(ctx);
  const files = ['Code.gs', 'Passwords.gs', 'Roster.gs', 'Admin.gs', 'ClassDashboard.gs'];
  const code = files.map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n')
    + '\n;this.__api = { fhRaw_, fhAnalyse_, fhGroup_, classDashboardData, dashboardHtml_ };';
  vm.runInContext(code, ctx, { filename: files.join('+') });
  return ctx.__api;
}

const NOW = new Date().toISOString();
const EARLY = new Date(Date.now() - 3600e3).toISOString();
const ev = (user, type, unit, detail) => [NOW, 'x', user, type, 'java', unit, detail ? JSON.stringify(detail) : ''];
const WORLD = () => ({
  Students: [
    ['RollNo', 'Password', 'Name', 'Batch', 'Email', 'MustChange', 'Role'],
    ['2024CS001', 'p', 'Asha', 'E01', '', '', ''],
    ['2024CS002', 'p', 'Ravi', 'E01', '', '', ''],
    ['2024CS004', 'p', 'Meena', 'E01', '', '', ''],
    ['prof@college.test', 'p', 'Prof', 'Staff', '', '', 'Teacher'],
  ],
  Progress: [
    ['RollNo', 'CourseId', 'UnitId', 'CompletedAt'],
    ['2024CS001', 'java', 'UnitCA3_1@test:12of15', EARLY],
    ['2024CS002', 'java', 'UnitCA3_2@test:9of15', NOW],
    ['2024CS004', 'java', 'Unit1_1', NOW],
    ['2024CS002', 'java', 'Unit1_1@ex:xmTest', NOW],   // Ravi walked the Extra Mile, and nothing else of Lesson 1.1
    // Retest: Asha 31 (23.25 of 30 beats 12 + 0), Ravi 16 (12 of 30 loses to 6 + 9), Meena 20 (only the retest).
    ['2024CS001', 'java', 'UnitCA3_3@test:31of40', NOW],
    ['2024CS002', 'java', 'UnitCA3_3@test:16of40', NOW],
    ['2024CS004', 'java', 'UnitCA3_3@test:20of40', NOW],
  ],
  Events: [
    ['Timestamp', 'AnonId', 'UserId', 'EventType', 'CourseId', 'UnitId', 'Detail'],
    ev('2024CS001', 'quiz_result', 'UnitCA3_1', { score: 12, total: 15, wrong: [3, 7, 9], warn: 2 }),
    ev('2024CS001', 'quiz_result', 'Unit1_1', { score: 3, total: 4, wrong: [2] }),
    // Odd questions are Syntax, even ones Logic: Syntax 15 / 20, Logic 16 / 20.
    ev('2024CS001', 'quiz_result', 'UnitCA3_3', { score: 31, total: 40, wrong: [1, 2, 3, 4, 5, 6, 7, 8, 9], parts: { Syntax: [15, 20], Logic: [16, 20] } }),
    // Ravi: the Test 1 Progress record never arrived, only the event did.
    ev('2024CS002', 'quiz_result', 'UnitCA3_1', { score: 6, total: 15, wrong: [1, 3, 4, 5, 6, 7, 8, 9, 10], warn: 4, closed: 1 }),
    // The teacher's own try is never recorded by the site; even if it were, it is left out.
    ev('prof@college.test', 'quiz_result', 'UnitCA3_1', { score: 15, total: 15, wrong: [] }),
  ],
  // The test module was opened for E01 on test day and switched off again afterwards.
  Visibility: [['Key', 'Class', 'State', 'ChangedAt'], ['M:CA3', 'E01', 'off', NOW]],
  'Roster E01': [['Roll No', 'Name', 'Other login'], ['2024CS001', 'Asha', ''], ['2024CS002', 'Ravi', ''], ['2024CS003', 'Kiran', ''], ['2024CS004', 'Meena', '']],
});

const api = makeWorld(WORLD());
const raw = api.fhRaw_();
const model = api.fhAnalyse_(raw, MANIFEST);
{
  const who = (n) => model.people.find(p => p.name === n);
  check('Extra Mile: Ravi has 1, named', who('Ravi').milesN === 1 && who('Ravi').miles[0] === '1.1 Go further', who('Ravi').miles);
  check('Extra Mile: Asha has 0', who('Asha').milesN === 0);
  check('Extra Mile stays out of the % and the programs', who('Ravi').pct === 0 && who('Ravi').solved === 0 && who('Ravi').total === 1, [who('Ravi').pct, who('Ravi').solved]);
}
const who = (id) => model.people.find(p => p.id === id);

console.log('\nTest units found');
check('both CA3 units are tests (by module id, no manifest flag), and the retest (flag)', model.tests.map(u => u.id).join() === 'UnitCA3_1,UnitCA3_2,UnitCA3_3', model.tests.map(u => u.id));
check('a lesson is not a test', !model.units.find(u => u.id === 'Unit1_1').test);

console.log('\nMarks per student');
const asha = who('2024cs001'), ravi = who('2024cs002'), kiran = who('2024cs003'), meena = who('2024cs004');
check('Asha Test 1 from the Progress record, wrong list from the event', asha.tests.UnitCA3_1 && asha.tests.UnitCA3_1.score === 12 && asha.tests.UnitCA3_1.total === 15 && asha.tests.UnitCA3_1.wrong.join() === '3,7,9' && asha.tests.UnitCA3_1.at === EARLY, asha.tests);
check('Asha has not sat Test 2', !asha.tests.UnitCA3_2);
check('Ravi Test 1 from the event alone', ravi.tests.UnitCA3_1 && ravi.tests.UnitCA3_1.score === 6, ravi.tests);
check('Ravi Test 2 from the Progress record alone (wrong list unknown)', ravi.tests.UnitCA3_2 && ravi.tests.UnitCA3_2.score === 9 && ravi.tests.UnitCA3_2.wrong === null, ravi.tests);
check('proctoring: Asha 2 warnings, not pushed out', asha.tests.UnitCA3_1.warn === 2 && !asha.tests.UnitCA3_1.closed, asha.tests.UnitCA3_1);
check('proctoring: Ravi pushed out of Test 1', ravi.tests.UnitCA3_1.closed === true && ravi.tests.UnitCA3_1.warn === 4, ravi.tests.UnitCA3_1);
check('proctoring: no warnings known for Test 2', ravi.tests.UnitCA3_2.warn === 0 && ravi.tests.UnitCA3_2.closed === false, ravi.tests.UnitCA3_2);
check('Kiran (roster, not signed up) has no marks', Object.keys(kiran.tests).length === 0);
check('marks show although CA3 is switched off for E01', model.visOf('E01').units.UnitCA3_1 === false && !!asha.tests.UnitCA3_1);
check('teacher left out', !who('prof@college.test'));
check('"Quiz, first try" counts the lesson quiz only', asha.quizPct === 0.75 && asha.quizN === 1, [asha.quizPct, asha.quizN]);
check('Ravi has no lesson quiz, so no "Quiz, first try"', ravi.quizPct === null, ravi.quizPct);

console.log('\nRetest: parts and best of');
const ar = asha.tests.UnitCA3_3;
check('Asha retest 31 / 40, Syntax 15 / 20, Logic 16 / 20 from the wrong list', ar && ar.score === 31 && ar.parts && ar.parts.Syntax.join() === '15,20' && ar.parts.Logic.join() === '16,20', ar);
check('Ravi retest parts not known (only the Progress record)', ravi.tests.UnitCA3_3 && ravi.tests.UnitCA3_3.parts === null, ravi.tests.UnitCA3_3);
check('Test 1 has no parts', asha.tests.UnitCA3_1.parts === null);
const ab = asha.best.UnitCA3_3, rb = ravi.best.UnitCA3_3, mb = meena.best.UnitCA3_3;
check('Asha: retest counts, 31 / 40 scaled = 23.25 / 30 beats 12', ab && ab.from === 'retest' && ab.score === 23.25 && ab.total === 30 && ab.base === 12, ab);
check('Ravi: tests count, 6 + 9 = 15 beats 16 / 40 = 12', rb && rb.from === 'tests' && rb.score === 15 && rb.scaled === 12, rb);
check('Meena: only the retest, 20 / 40 = 15 / 30', mb && mb.from === 'retest' && mb.score === 15 && mb.base === null, mb);
check('Kiran: no best of', !kiran.best.UnitCA3_3);

console.log('\nGroup figures');
const g = api.fhGroup_(model, model.people.filter(p => p.cls === 'E01'));
const t1 = g.tests[0], t2 = g.tests[1];
check('Test 1: 2 sat it, 2 not yet', t1.takers === 2 && t1.absent.length === 2, [t1.takers, t1.absent.map(s => s.id)]);
check('Test 1: average 9, median 9, highest 12, lowest 6', t1.avg === 9 && t1.median === 9 && t1.max === 12 && t1.min === 6, t1);
check('Test 1: half or more = 1 (12 of 15)', t1.pass === 1, t1.pass);
check('Test 1: marks spread', t1.bands.length === 16 && t1.bands[12] === 1 && t1.bands[6] === 1, t1.bands);
const q3 = t1.questions.find(q => q.n === 3), q2 = t1.questions.find(q => q.n === 2);
check('Test 1: Q3 wrong on both papers, Q2 on none', q3.wrong === 2 && q3.takers === 2 && q3.rate === 1 && q2.wrong === 0, [q3, q2]);
check('Test 1: most-wrong questions first', t1.questions[0].rate === 1);
check('Test 1: question text from the manifest', t1.questions.find(q => q.n === 1).text === T1[0]);
check('Test 2: 1 sat it, wrong lists known for 0 papers', t2.takers === 1 && t2.known === 0, [t2.takers, t2.known]);
const t3 = g.tests[2];
check('Retest: Syntax and Logic averages from the one paper known', t3.parts.length === 2 && t3.parts[0].part === 'Syntax' && t3.parts[0].avg === 15 && t3.parts[1].avg === 16 && t3.partN === 1, t3.parts);
check('Retest: 1 raised their mark with it (Asha; Meena had no tests)', t3.raised === 1, t3.raised);
check('lesson quiz list leaves the tests out', g.quiz.every(q => !q.unit.test) && g.quiz.some(q => q.unit.id === 'Unit1_1'), g.quiz.map(q => q.unit.id));

console.log('\nThe dashboard page');
const html = api.dashboardHtml_();
const script = html.slice(html.indexOf('<script>') + 8, html.lastIndexOf('</script>'));
let compiles = true;
try { new vm.Script(script); } catch (e) { compiles = false; console.log(e.message); }
check('page script compiles', compiles);
check('page has the Class tests tab', html.includes('data-view="tests"') && html.includes('function renderTests'));
check('page shows the best of column and parts', html.includes("'Best of '") && html.includes('retest counts') && html.includes('t.parts'));
check('page shows proctoring warnings', html.includes('function proctorChip') && html.includes('proctorBlock(t)'));

const out = process.argv[2];
if (out) {
  // A preview of the page with the fake data above: google.script.run answers from a stub.
  const data = api.classDashboardData();
  const stub = '<script>window.google = { script: { run: (function () { var ok = null; var r = { withSuccessHandler: function (f) { ok = f; return r; }, withFailureHandler: function () { return r; },'
    + ' classDashboardData: function () { setTimeout(function () { ok(' + JSON.stringify(data) + '); }, 0); } }; return r; })() } };</script>';
  fs.writeFileSync(out, html.replace('<script>', stub + '<script>'));
  console.log('\nWrote ' + out);
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
