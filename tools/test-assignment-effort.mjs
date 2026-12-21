// ============================================================
//  Tests for the effort check of CA assignments (2026-12-21):
//  src/kit/effort.js (the flags the site computes at submit) and
//  ClassDashboard.gs (fhEffort_, the Class tests view and export figures),
//  run in Node against a fake Sheet.
//
//    node tools/test-assignment-effort.mjs            run the checks
//    node tools/test-assignment-effort.mjs out.html   also write the dashboard
//                                                     page with this fake data
// ============================================================
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';
import { summarize, forEvent, flagsOf, readSecs, firstSecs, progChars } from '../src/kit/effort.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0, passed = 0;
function check(name, ok, extra) {
  if (ok) { passed++; console.log('  ok   ' + name); }
  else { failed++; console.log('  FAIL ' + name + (extra !== undefined ? '  -> ' + JSON.stringify(extra) : '')); }
}

// ── effort.js ──
const HINT = 'Look at the type of the variable on the left: a whole number cannot hold a decimal part, so Java needs a cast.';   // 23 words
const Q = [
  { q: 'Which line compiles?', options: ['a', 'b', 'c', 'd'], answer: 2, hints: [HINT, HINT], explain: 'x' },
  { q: 'What does this print?', code: 'int a = 5;\nint b = 2;\nSystem.out.println(a / b);', options: ['2', '2.5', '3', '0'], answer: 0, hints: [HINT, HINT], explain: 'x' },
  { q: 'Write it', program: { kind: 'write', id: 'p1', solution: '// say hi\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello there, Java");\n    }\n}' } },
];
console.log('\neffort.js');
check('a hint of 23 words needs 5.75 s at least (words / 4)', readSecs(HINT) === 23 / 4, readSecs(HINT));
check('a short hint still needs 3 s', readSecs('Look again.') === 3);
check('a long hint needs words / 4 seconds', readSecs(Array(60).fill('w').join(' ')) === 15);
check('a question with 3 lines of code: first pick under ~4 s is a guess', Math.abs(firstSecs(Q[1]) - (4 / 5 + 3)) < 1e-9, firstSecs(Q[1]));
check('program characters leave out comments and spaces', progChars(Q[2].program.solution) === 'publicclassMain{publicstaticvoidmain(String[]args){System.out.println("Hellothere,Java");}}'.length, progChars(Q[2].program.solution));

const careful = {
  0: { done: true, wrong: [0], picks: [14.2, 31.0], vms: 31000 },
  1: { done: true, picks: [22.5], vms: 22500 },
  2: { done: true, vms: 180000, ams: 60000 },
};
const e1 = summarize(Q, careful);
check('a careful student: no flags, "ok"', e1.label === 'ok' && e1.flags.length === 0, e1);
check('time on the page and away, in seconds', e1.act === 234 && e1.away === 60, [e1.act, e1.away]);
check('per question: [on page, away, picks or program mode]', JSON.stringify(e1.q[0]) === '[31,0,[14.2,31]]' && e1.q[2][2] === 'w', e1.q);

const clicker = {
  0: { done: true, wrong: [0, 1], picks: [1.2, 3.3, 5.5], vms: 11500, ams: 4000, leaves: 1 },   // guess, then 2 picks 2 s after each hint
  1: { done: true, wrong: [1], picks: [2.0, 9.0], vms: 9000 },              // guess; 7 s after the hint is enough
  2: { done: true, guided: true, vms: 12000, leaves: 2 },                              // 80 characters in 12 s: too fast
};
const e2 = summarize(Q, clicker);
const kinds = e2.flags.map(f => f.slice(0, 2).join(':')).join(' ');
check('a click-through student: "rushed" (3 questions flagged)', e2.label === 'rushed', e2);
check('flags: Q1 guess + 2 blind, Q2 guess, Q3 fast', kinds === '1:guess 1:blind 1:blind 2:guess 3:fast', kinds);
check('leaves counted per question and in total', e2.leaves === 3 && JSON.stringify(e2.lq) === '[[1,1],[3,2]]' && forEvent(e2).leaves === 3, [e2.leaves, e2.lq]);
check('leaving is not a rush flag', summarize(Q, { 0: { ...careful[0], leaves: 4 }, 1: careful[1], 2: careful[2] }).label === 'ok');
check('a right first pick is never a guess, however fast', flagsOf(Q[0], { done: true, picks: [0.8] }).length === 0);
check('an unfinished program is not flagged', flagsOf(Q[2], { vms: 2000 }).length === 0);
check('one rushed question: "some"', summarize(Q, { 0: clicker[0], 1: careful[1], 2: careful[2] }).label === 'some');
const size = encodeURIComponent(JSON.stringify(forEvent(summarize(Array(20).fill(Q[0]), Object.fromEntries(Array.from({ length: 20 }, (_, i) => [i, clicker[0]])))))).length;
check('20 rushed questions still fit easily in the event URL (' + size + ' characters)', size < 2500, size);   // worst case; a GET to Apps Script takes several KB
check('the event leaves out the per-question times', !('q' in forEvent(e1)) && forEvent(e1).label === 'ok');

// ── ClassDashboard.gs ──
function makeSheet(name, rows) {
  const s = { name, rows: rows.map(r => r.slice()) };
  const cell = (r, c) => (s.rows[r] && s.rows[r][c] !== undefined ? s.rows[r][c] : '');
  const range = (r1, c1, nr, nc) => ({ getValues: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => cell(r1 - 1 + i, c1 - 1 + j))) });
  const lastRow = () => s.rows.length, lastCol = () => Math.max(1, ...s.rows.map(r => r.length));
  Object.assign(s, { getName: () => name, getDataRange: () => range(1, 1, Math.max(1, lastRow()), lastCol()), getRange: (r, c, nr = 1, nc = 1) => range(r, c, nr, nc), getLastRow: lastRow, getLastColumn: lastCol });
  return s;
}
const QUIZ = ['Which line compiles?', 'What does this print?', 'Write it'];
const MANIFEST = { courseId: 'java', courseTitle: 'Foothold Java', modules: [
  { moduleId: 'CA3A', title: 'CA3 Component 2 Assignments', defaultOff: true, units: [
    { unitId: 'UnitCA3A_1', title: 'Assignment 1: Java Syntax', optional: true, test: true, defaultOff: false, tabs: [], programs: [], quiz: QUIZ }] }] };
const NOW = new Date().toISOString();
const ev = (user, type, unit, detail) => [NOW, 'x', user, type, 'java', unit, JSON.stringify(detail)];
const tabs = {
  Students: [['RollNo', 'Password', 'Name', 'Batch', 'Email', 'MustChange', 'Role'], ['2024CS001', 'p', 'Asha', 'E01', '', '', ''], ['2024CS002', 'p', 'Ravi', 'E01', '', '', ''], ['2024CS003', 'p', 'Kiran', 'E01', '', '', '']],
  Progress: [['RollNo', 'CourseId', 'UnitId', 'CompletedAt'], ['2024CS001', 'java', 'UnitCA3A_1@test:2.75of3', NOW], ['2024CS002', 'java', 'UnitCA3A_1@test:1.5of3', NOW], ['2024CS003', 'java', 'UnitCA3A_1@test:3of3', NOW]],
  Events: [['Timestamp', 'AnonId', 'UserId', 'EventType', 'CourseId', 'UnitId', 'Detail'],
    ev('2024CS001', 'quiz_result', 'UnitCA3A_1', { score: 2.75, total: 3, wrong: [1], kind: 'assignment', effort: e1 }),
    ev('2024CS002', 'quiz_result', 'UnitCA3A_1', { score: 1.5, total: 3, wrong: [1, 2, 3], kind: 'assignment', effort: e2 }),
    // Kiran: an event from before the effort check (no effort field).
    ev('2024CS003', 'quiz_result', 'UnitCA3A_1', { score: 3, total: 3, wrong: [], kind: 'assignment' })],
  Visibility: [['Key', 'Class', 'State', 'ChangedAt']],
  'Roster E01': [['Roll No', 'Name', 'Other login'], ['2024CS001', 'Asha', ''], ['2024CS002', 'Ravi', ''], ['2024CS003', 'Kiran', '']],
};
const sheets = {};
Object.keys(tabs).forEach(n => { sheets[n] = makeSheet(n, tabs[n]); });
const ss = { getSheetByName: (n) => sheets[n] || null, getSheets: () => Object.values(sheets) };
const ctx = {
  console: { log: () => {} }, SpreadsheetApp: { getActiveSpreadsheet: () => ss },
  CacheService: { getScriptCache: () => ({ get: () => null, put: () => {}, removeAll: () => {} }) },
  Utilities: { formatDate: () => '+0530' }, Session: { getScriptTimeZone: () => 'Asia/Kolkata' },
  PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => (k === 'FOOTHOLD_SITE_URL' ? 'https://example.test/course_java/' : ''), setProperty: () => {} }) },
  UrlFetchApp: { fetch: () => ({ getResponseCode: () => 200, getContentText: () => JSON.stringify(MANIFEST) }) },
  LockService: {}, ContentService: {}, ScriptApp: {}, HtmlService: {}, MailApp: {},
};
vm.createContext(ctx);
const files = ['Code.gs', 'Passwords.gs', 'Roster.gs', 'Admin.gs', 'ClassDashboard.gs'];
vm.runInContext(files.map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n') + '\n;this.__api = { fhRaw_, fhAnalyse_, fhGroup_, fhEffort_, classDashboardData, dashboardHtml_ };', ctx);
const api = ctx.__api;

console.log('\nClassDashboard.gs');
const model = api.fhAnalyse_(api.fhRaw_(), MANIFEST);
const who = (id) => model.people.find(p => p.id === id);
const asha = who('2024cs001').tests.UnitCA3A_1, ravi = who('2024cs002').tests.UnitCA3A_1, kiran = who('2024cs003').tests.UnitCA3A_1;
check('part mark read (2.75 of 3)', asha.score === 2.75 && asha.total === 3, asha);
check('Asha: Worked through it', asha.effort && asha.effort.label === 'ok' && asha.effort.name === 'Worked through it' && asha.effort.act === 234, asha.effort);
check('Ravi: Clicked through, 5 flags with text', ravi.effort.label === 'rushed' && ravi.effort.flags.length === 5 && ravi.effort.flags[1].text === 'Q1: picked again 2.1 s after a hint', ravi.effort.flags);
check('Ravi: left the page 3 times, by question', ravi.effort.leaves === 3 && ravi.effort.leftText === 'left the page 3 times (Q1, Q3 x2)', ravi.effort.leftText);
check('Asha never left the page', asha.effort.leaves === 0 && asha.effort.leftText === '');
check('Kiran: no effort check (old event)', kiran.effort === null, kiran.effort);
check('fhEffort_ ignores rubbish', api.fhEffort_('x') === null && api.fhEffort_({}) === null && api.fhEffort_({ label: 'weird', flags: 'no' }).label === 'some');
const g = api.fhGroup_(model, model.people);
const ef = g.tests[0].effort;
check('group: 2 known, 1 ok, 0 some, 1 rushed, 1 left the page', ef.known === 2 && ef.ok === 1 && ef.some === 0 && ef.rushed === 1 && ef.left === 1, ef);
check('group: Ravi listed as rushed', ef.who.length === 1 && ef.who[0].s.id === '2024cs002');
check('group: questions rushed most often, with text', ef.top.length === 3 && ef.top[0].text === QUIZ[0], ef.top);

const html = api.dashboardHtml_();
const script = html.slice(html.indexOf('<script>') + 8, html.lastIndexOf('</script>'));
let compiles = true;
try { new vm.Script(script); } catch (e) { compiles = false; console.log(e.message); }
check('page script compiles', compiles);
check('page has the effort block', html.includes('function effortBlock') && html.includes('function fhEffort_'));

const out = process.argv[2];
if (out) {
  const data = api.classDashboardData();
  const stub = '<script>window.google = { script: { run: (function () { var ok = null; var r = { withSuccessHandler: function (f) { ok = f; return r; }, withFailureHandler: function () { return r; },'
    + ' classDashboardData: function () { setTimeout(function () { ok(' + JSON.stringify(data) + '); }, 0); } }; return r; })() } };</script>';
  fs.writeFileSync(out, html.replace('<script>', stub + '<script>'));
  console.log('\nWrote ' + out);
}
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
