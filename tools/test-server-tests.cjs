// ============================================================
//  Tests for the class tests that are kept and marked in the backend (Tests.gs), with a
//  MADE-UP paper and a made-up class. Runs the .gs files in Node against a fake Sheet.
//
//    node tools/test-server-tests.cjs
//    node tools/test-server-tests.cjs --serve 8787    a stand-in backend for the site
//        (VITE_GAS_URL=http://localhost:8787): sign in as 2024CS001 ... 2024CS060 or
//        teacher, password pass123. It allows 30 requests at a time and takes 1 to 2
//        seconds for each, like Apps Script; POST /__do { "down": true } switches it off,
//        { "vis": [key, class, state] } sets a switch, { "ago": minutes } moves every
//        start back; GET /__sheets shows the tabs.
// ============================================================
const fs = require('fs');
const http = require('http');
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
  // As a real Sheet: a leading ' is dropped, digits become a number.
  const typed = (v) => (typeof v !== 'string' ? v : v[0] === "'" ? v.slice(1) : /^\d+$/.test(v) ? Number(v) : v);
  const put = (r, c, v) => { while (s.rows.length <= r) s.rows.push([]); const row = s.rows[r]; while (row.length <= c) row.push(''); row[c] = typed(v); };
  const range = (r1, c1, nr, nc) => ({
    getValues: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => cell(r1 - 1 + i, c1 - 1 + j))),
    getValue: () => cell(r1 - 1, c1 - 1),
    setValue: (v) => put(r1 - 1, c1 - 1, v),
    setValues: (vals) => vals.forEach((row, i) => row.forEach((v, j) => put(r1 - 1 + i, c1 - 1 + j, v))),
    clearContent: () => { for (let i = 0; i < nr; i++) for (let j = 0; j < nc; j++) if (s.rows[r1 - 1 + i]) s.rows[r1 - 1 + i][c1 - 1 + j] = ''; },
  });
  const lastRow = () => { let n = s.rows.length; while (n > 0 && s.rows[n - 1].every(v => v === '' || v == null)) n--; return n; };
  const lastCol = () => Math.max(0, ...s.rows.map(r => r.length));
  return Object.assign(s, {
    getName: () => name,
    getDataRange: () => range(1, 1, Math.max(1, lastRow()), Math.max(1, lastCol())),
    getRange: (r, c, nr = 1, nc = 1) => range(r, c, nr, nc),
    appendRow: (row) => { s.rows.length = lastRow(); s.rows.push(row.map(typed)); },
    getLastRow: lastRow, getLastColumn: lastCol,
  });
}

// The made-up papers: the right answer of question n is option n % 4.
const made = (n, parts) => Array.from({ length: n }, (_, i) => ({
  ...(parts ? { part: i % 2 ? 'Logic' : 'Syntax' } : {}), q: `Made-up question ${i + 1}: which word is number ${i % 4 + 1} in the list?`,
  ...(i % 3 === 2 ? { code: `int made = ${i + 1};\nSystem.out.println(made);` } : {}),
  options: ['one', 'two', 'three', 'four'].map(w => `${w} (Q${i + 1})`), answer: i % 4, explain: `SECRET-WHY-${i + 1}`,
}));
const PAPERS = {
  UnitCA3_1: { module: 'CA3', minutes: 15, questions: made(15) },
  UnitCA3_3: { module: 'CA3R', minutes: 45, questions: made(40, true) },
};
const NOW = () => new Date().toISOString();
const roll = (i) => '2024CS' + String(i).padStart(3, '0');

function makeWorld({ papers = PAPERS, progress = [] } = {}) {
  const N = 60, ids = Array.from({ length: N }, (_, i) => roll(i + 1));
  const tabs = {
    Students: [['RollNo', 'Password', 'Name', 'Batch', 'Email', 'MustChange', 'Role'],
      ...ids.map((r, i) => [r, 'pass123', 'Student ' + (i + 1), 'E01', '', '', '']),
      ['2024cs002@mail.test', 'pass123', 'Second login', '', '', '', ''], ['teacher', 'pass123', 'Teacher', '', '', '', 'Teacher'], ['guest@mail.test', 'pass123', 'Not on a roster', '', '', '', '']],
    Sessions: [['Token', 'RollNo', 'CreatedAt'], ...ids.map((r, i) => ['t' + (i + 1), r, NOW()]), ['tB2', '2024cs002@mail.test', NOW()], ['tT', 'teacher', NOW()], ['tG', 'guest@mail.test', NOW()]],
    Progress: [['RollNo', 'CourseId', 'UnitId', 'CompletedAt'], ...progress],
    Visibility: [['Key', 'Class', 'State', 'ChangedAt']],
    'Roster E01': [['Roll No', 'Name', 'Other login'], ...ids.map((r, i) => [r, 'Student ' + (i + 1), ''])],
  };
  const sheets = {};
  Object.keys(tabs).forEach(n => { sheets[n] = makeSheet(n, tabs[n]); });
  const ss = { getSheetByName: (n) => sheets[n] || null, insertSheet: (n) => (sheets[n] = makeSheet(n, [])), getSheets: () => Object.values(sheets) };
  const cache = {}, world = { sheets, locks: 0, lockFree: true };
  const ctx = {
    console, SpreadsheetApp: { getActiveSpreadsheet: () => ss, flush() {} },
    CacheService: { getScriptCache: () => ({ get: (k) => (k in cache ? cache[k] : null), put: (k, v) => { cache[k] = String(v); }, removeAll() {} }) },
    Utilities: { formatDate: () => '+0530', getUuid: () => Math.random().toString(16).slice(2).padEnd(16, '0'), DigestAlgorithm: {}, Charset: {}, computeDigest: () => Array(32).fill(1) },
    Session: { getScriptTimeZone: () => 'Asia/Kolkata' },
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => '', setProperty() {} }) },
    LockService: { getScriptLock: () => ({ waitLock() { world.locks++; }, tryLock: () => { world.locks++; return world.lockFree; }, releaseLock() {} }) },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (t) => ({ setMimeType: () => t }) },
    UrlFetchApp: {}, ScriptApp: {}, HtmlService: {}, MailApp: {},
  };
  vm.createContext(ctx);
  const files = ['Code.gs', 'Passwords.gs', 'Roster.gs', 'Admin.gs', 'Programs.gs', 'Tutor.gs', 'ClassDashboard.gs', 'Tests.gs'];
  vm.runInContext(files.map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n')
    + (papers ? '\n;const TEST_PAPERS = ' + JSON.stringify(papers) + ';' : '')
    + '\n;this.__api = { doPost, doGet, saveVisibility, adminAllowRetest, adminTestData, fhRaw_, fhAnalyse_, fhGroup_, testRepair_, testManifest_ };', ctx, { filename: 'backend.gs' });
  world.api = ctx.__api;
  world.raw = (text) => ctx.__api.doPost({ postData: { contents: text }, parameter: {} });
  world.post = (b) => JSON.parse(world.raw(JSON.stringify(Object.assign({ courseId: 'java' }, b))));
  world.set = (key, cls, state) => world.api.saveVisibility([{ key, cls, state }]);
  world.progress = () => sheets.Progress.rows.slice(1).map(r => r[0] + ' ' + r[2]);
  world.events = () => (sheets.Events ? sheets.Events.rows.slice(1) : []).filter(r => r[3] === 'quiz_result').map(r => ({ who: r[2], unit: r[5], d: JSON.parse(r[6]) }));
  world.attempts = () => (sheets['Test attempts'] ? sheets['Test attempts'].rows.slice(1) : []);
  world.ago = (min) => world.attempts().forEach(r => { if (r[2] === 'start') r[0] = new Date(new Date(r[0]).getTime() - min * 60000).toISOString(); });
  return world;
}

// The student's picks that get the first `right` questions (paper order) right, the rest
// wrong. They read the screen: the options carry the question's number.
function picksFor(questions, paper, right) {
  return questions.map((s) => {
    const n = paper.questions.findIndex(q => q.q === s.q), want = paper.questions[n].options[n < right ? paper.questions[n].answer : (paper.questions[n].answer + 1) % 4];
    return s.options.indexOf(want);
  });
}
const leaks = (o) => /SECRET-WHY|"answer"|"explain"/.test(JSON.stringify(o));

function run() {
  const P = PAPERS.UnitCA3_1, R = PAPERS.UnitCA3_3, U = 'UnitCA3_1';
  let W = makeWorld(), r, s;
  const start = (t, unitId = U) => W.post({ action: 'testStart', token: t, unitId });
  const submit = (t, picks, more, unitId = U) => W.post({ action: 'testSubmit', token: t, unitId, attempt: 1, picks, ...more });

  console.log('\nWho gets the questions');
  check('closed test: refused, nothing sent', start('t1').code === 'CLOSED');
  check('nobody signed in: refused', start('nope').code === 'SESSION');
  check('a test that is not here: NO_PAPER', start('t1', 'Unit1_1').code === 'NO_PAPER');
  check('by web address (GET): not answered', JSON.parse(W.api.doGet({ parameter: { action: 'testStart', token: 't1', unitId: U } })).message === 'Unknown action');
  W.set('M:CA3', 'E01', 'on');
  s = start('t1');
  check('open for the class: 15 questions', s.success && s.questions.length === 15 && s.minutes === 15 && s.usedMs === 0, s);
  check('no answer and no explanation in the reply', !leaks(s));
  check('not on a roster: closed', start('tG').code === 'CLOSED');
  W.set('U:' + U, roll(3), 'off');
  check('switched off for one student: closed for that student', start('t3').code === 'CLOSED');
  W.set('U:UnitCA3_3', roll(4), 'on');
  check('opened for one student inside a closed module: only that one', start('t4', 'UnitCA3_3').success && start('t5', 'UnitCA3_3').code === 'CLOSED');
  const again = start('t1');
  check('a reload or another computer: the same paper, the clock goes on', again.resumed && JSON.stringify(again.questions) === JSON.stringify(s.questions));
  check('another student sees another order', JSON.stringify(start('t2').questions) !== JSON.stringify(s.questions));
  check('before submitting: no result, no review', W.post({ action: 'testResult', token: 't1', unitId: U }).code === 'NOT_TAKEN');

  console.log('\nMarking');
  r = submit('t1', picksFor(s.questions, P, 11), { warn: 2 });
  check('11 right answers = 11 / 15', r.success && r.score === 11 && r.total === 15, r);
  check('the reply does not say which were wrong', !leaks(r) && r.wrong === undefined);
  const expect = P.questions.map((q, i) => (i < 11 ? q.answer : (q.answer + 1) % 4)).join('');
  check('mark and answers in the Progress tab, as before', W.progress().includes(`${roll(1)} ${U}@test:11of15`) && W.progress().includes(`${roll(1)} ${U}@ans:${expect}`), W.progress());
  let e = W.events()[0];
  check('one result event: wrong questions by the paper\'s own numbers, warnings', W.events().length === 1 && e.d.wrong.join() === '12,13,14,15' && e.d.warn === 2 && e.d.ans === expect && !e.d.late, e);
  r = submit('t1', picksFor(s.questions, P, 15));
  check('sent again with better answers: the first mark stays', r.success && r.score === 11 && W.progress().length === 2 && W.events().length === 1, r);
  check('start again after submitting: done, with the mark', (r = start('t1')).code === 'DONE' && r.score === 11 && !leaks(r), r);
  check('submit without a start: refused', submit('t9', []).code === 'NOT_STARTED');
  s = start('t2');
  r = submit('t2', s.questions.map(() => null));
  check('nothing answered: 0 / 15', r.score === 0 && W.progress().includes(`${roll(2)} ${U}@ans:---------------`), r);
  check('a second login of the same student gets no second try', start('tB2').code === 'DONE');
  s = start('t6');
  r = submit('t6', [99, -1, '0', { a: 1 }, 1.5]);
  check('nonsense picks count as not answered', r.success && r.score === 0, r);
  s = start('t4', 'UnitCA3_3');
  r = submit('t4', picksFor(s.questions, R, 21), {}, 'UnitCA3_3');
  check('parts: Syntax 11 / 20, Logic 10 / 20', r.score === 21 && r.parts.Syntax.join() === '11,20' && r.parts.Logic.join() === '10,20', r);

  console.log('\nA browser cannot make up a mark');
  const before = W.progress().length;
  for (const u of [U + '@test:15of15', "'" + U + '@test:15of15', '="' + U + '@test:15of15"', U + '@ans:012', U + '@retest:1', 'UnitT2A_1@retest:3']) W.post({ action: 'saveProgress', token: 't10', unitId: u });
  W.post({ action: 'saveProgress', token: 't10', unitIds: [U + '@test:15of15', U + '@test2:15of15'] });
  check('made-up marks, answers and retests are not recorded', W.progress().length === before, W.progress().slice(before));
  W.api.doGet({ parameter: { action: 'logEvent', userId: roll(10), eventType: 'quiz_result', unitId: U, detail: '{"score":15,"total":15}' } });
  W.api.doGet({ parameter: { action: 'logEvent', userId: roll(10), eventType: "'quiz_result", unitId: U, detail: '{"score":15,"total":15}' } });
  check('nor a made-up result event', !W.events().some(x => x.who === roll(10)));
  W.post({ action: 'saveProgress', token: 't10', unitIds: ['Unit4_1', 'Unit4_1@ex:pour', 'UnitT2A_1@test:17.25of20', 'Unit4_C@spark'] });
  W.post({ action: 'logEvent', userId: roll(10), eventType: 'quiz_result', unitId: 'Unit4_1', detail: '{"score":3,"total":4}' });
  check('lessons, programs and assignments are recorded as before', W.progress().length === before + 4 && W.events().some(x => x.unit === 'Unit4_1'));

  console.log('\nTime');
  start('t11'); start('t12'); const s13 = start('t13');
  W.ago(16);
  check('after the time: the questions are not given again', start('t11').code === 'OVER');
  r = submit('t13', picksFor(s13.questions, P, 9));
  check('a minute late (slow network): marked, not called late', r.score === 9 && !W.events().slice(-1)[0].d.late, r);
  W.ago(20);
  W.set('M:CA3', 'E01', 'off');
  r = submit('t12', [0]);
  e = W.events().slice(-1)[0];
  check('21 minutes late, test closed: still marked, and marked as late', r.success && e.d.late === 21 && /arrived 21 min/.test(W.attempts().slice(-1)[0][8]), e);
  const line = W.attempts().findIndex(x => x[2] === 'start' && x[3] === roll(11));
  W.sheets['Test attempts'].rows.splice(line + 1, 1);
  W.set('M:CA3', 'E01', 'on');
  check('the teacher deletes the start line: a fresh start with a full clock', (r = start('t11')).success && !r.resumed && r.usedMs === 0, r);

  console.log('\nReview, answer key, retest');
  const result = (t, unitId = U) => W.post({ action: 'testResult', token: t, unitId });
  check('before the review is published: the mark, no answers', (r = result('t1')).score === 11 && !r.questions && !leaks(r), r);
  check('parts for a student on another computer', result('t4', 'UnitCA3_3').parts.Logic.join() === '10,20');
  W.set('R:' + U, 'E01', 'on');
  r = result('t1');
  check('published: questions, right answers and the own answers', r.questions.length === 15 && r.questions[2].answer === 2 && r.ans === expect, r);
  check('published, but not taken: nothing', result('t14').code === 'NOT_TAKEN');
  W.api.adminAllowRetest(U, roll(1));
  check('a retest not sat yet: the review is shut for that student', result('t1').code === 'NOT_TAKEN');
  s = start('t1');
  r = W.post({ action: 'testSubmit', token: 't1', unitId: U, attempt: s.attempt, picks: picksFor(s.questions, P, 14) });
  check('attempt 2: its own record, the first one stays', s.attempt === 2 && r.score === 14 && W.progress().includes(`${roll(1)} ${U}@test2:14of15`) && W.progress().includes(`${roll(1)} ${U}@test:11of15`), r);
  check('admin console shows both marks', JSON.parse(W.api.adminTestData(U)).students[0].attempts.map(a => a.score).join() === '11,14');
  check('teacher account: the answer key', result('tT').questions[0].explain === 'SECRET-WHY-1');
  const n = W.progress().length, a = W.attempts().length;
  s = start('tT'); r = submit('tT', picksFor(s.questions, P, 15), { order: s.order });
  check('a teacher\'s try is marked and not recorded', r.score === 15 && W.progress().length === n && W.attempts().length === a, r);

  console.log('\nThe class dashboard');
  const old = [[roll(20), 'java', U + '@test:12of15', NOW()], [roll(20), 'java', U + '@ans:cccccccccccc---', NOW()], [roll(21), 'java', 'UnitCA3_2@test:7of15', NOW()], [roll(22), 'java', 'UnitT2A_1@test:17.25of20', NOW()]];
  W = makeWorld({ progress: old });
  W.set('M:CA3', 'E01', 'on');
  const unit = (id, more) => ({ unitId: id, title: id, optional: true, test: true, server: true, tabs: [], programs: [], quiz: ['Question 1'], ...more });
  const manifest = () => ({ courseId: 'java', courseTitle: 'x', modules: [{ moduleId: 'CA3', title: 'Tests', defaultOff: true, units: [unit(U)] }, { moduleId: 'CA3R', title: 'Retest', defaultOff: true, units: [unit('UnitCA3_3', { retestOf: [U] })] }, { moduleId: 'T5', title: 'Later', defaultOff: true, units: [unit('UnitT5_1')] }] });
  s = start('t1'); submit('t1', picksFor(s.questions, P, 13), { warn: 4, closed: true });
  s = start('t2'); W.ago(30); submit('t2', picksFor(s.questions, P, 5));
  const model = () => W.api.fhAnalyse_(W.api.fhRaw_(), W.api.testManifest_(manifest()));
  let m = model();
  const who = (i) => m.people.find(p => p.id === roll(i).toLowerCase()).tests[U];
  check('a new mark, wrong questions, "submitted for leaving"', who(1).score === 13 && who(1).wrong.join() === '14,15' && who(1).closed && who(1).warn === 4, who(1));
  check('late answers are shown as late', who(2).score === 5 && who(2).late === 15, who(2));
  check('a mark from before the change is the same', who(20).score === 12);
  check('question texts come from the private paper', m.tests.find(t => t.id === U).quiz[0].startsWith('Made-up question 1'));
  check('tests nobody has opened stay out of the tables', m.tests.map(t => t.id).join() === U, m.tests.map(t => t.id));
  W.set('U:UnitCA3_3', roll(5), 'on');
  s = start('t5', 'UnitCA3_3'); submit('t5', picksFor(s.questions, R, 30), {}, 'UnitCA3_3');
  m = model();
  const p5 = m.people.find(p => p.id === roll(5).toLowerCase());
  check('retest: parts and "best of"', p5.tests.UnitCA3_3.parts.Syntax.join() === '15,20' && p5.best.UnitCA3_3.from === 'retest' && p5.best.UnitCA3_3.score === 11.25, p5.best);

  console.log('\nA whole class at once');
  W = makeWorld();
  W.set('M:CA3', 'ALL', 'on');
  W.locks = 0;
  const papers = Array.from({ length: 60 }, (_, i) => start('t' + (i + 1)));
  check('60 starts never wait for the script lock', papers.every(x => x.success) && W.locks === 0, W.locks);
  W.lockFree = false;
  papers.forEach((x, i) => submit('t' + (i + 1), picksFor(x.questions, P, i % 16)));
  check('60 submissions while the lock is taken: every mark is right', papers.every((x, i) => W.progress().filter(l => l === `${roll(i + 1)} ${U}@test:${i % 16}of15`).length === 1) && W.progress().length === 120, W.progress().length);
  W.sheets.Progress.rows.splice(5, 3);   // another save wrote over three rows
  W.lockFree = true;
  W.api.testRepair_();
  check('rows lost in the Progress tab are put back, none twice', W.progress().length === 120 && new Set(W.progress()).size === 120, W.progress().length);
  // Two copies of one submission cross: each reads "not submitted yet", then both write.
  W = makeWorld(); W.set('M:CA3', 'ALL', 'on');
  s = start('t1');
  const sh = W.sheets['Test attempts'], real = sh.appendRow; let inner = null;
  sh.appendRow = (row) => { if (row[2] === 'submit' && !inner) { inner = {}; inner = submit('t1', picksFor(s.questions, P, 8)); } real(row); };
  r = submit('t1', picksFor(s.questions, P, 15));
  check('two submissions that cross: both get the first mark, one record', r.score === 8 && inner.score === 8 && W.progress().length === 2 && W.events().length === 1, [r, inner, W.progress()]);

  console.log('\nBefore the new files are pasted');
  W = makeWorld({ papers: null }); W.set('M:CA3', 'ALL', 'on');
  check('no TestPapers yet: a clear answer, nothing breaks', start('t1').code === 'NO_PAPER' && W.post({ action: 'getProgress', token: 't1' }).success);
  const git = fs.existsSync(path.join(ROOT, '.git')) ? require('child_process').execSync('git ls-files', { cwd: ROOT, encoding: 'utf8' }).split('\n') : [];
  check('no file with test papers is in this repository', !git.some(f => /TestPapers/i.test(f) || /lessons\/Unit(CA3_3|T\d_\d)\.jsx$/.test(f)));

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
}

function serve(port) {
  const W = makeWorld();
  let busy = 0, down = false, most = 0, refused = 0;
  W.set('M:CA3', 'ALL', 'on');
  http.createServer((q, res) => {
    const send = (code, type, text) => { res.writeHead(code, { 'Content-Type': type, 'Access-Control-Allow-Origin': '*' }); res.end(text); };
    let body = '';
    q.on('data', (d) => { body += d; });
    q.on('end', () => {
      if (q.url === '/__sheets') return send(200, 'application/json', JSON.stringify({ most, refused, sheets: Object.fromEntries(Object.entries(W.sheets).map(([k, v]) => [k, v.rows])) }));
      if (q.url === '/__do') {
        const d = JSON.parse(body);
        if ('down' in d) down = d.down;
        if (d.vis) W.set(...d.vis);
        if (d.ago) W.ago(d.ago);
        return send(200, 'application/json', '{}');
      }
      if (down) return q.socket.destroy();
      if (busy >= 30) { refused++; return send(200, 'text/html', '<html>Service invoked too many times</html>'); }
      busy++; most = Math.max(most, busy);
      setTimeout(() => {
        busy--;
        const p = new URL(q.url, 'http://x').searchParams;
        send(200, 'application/json', q.method === 'POST' ? W.raw(body) : W.api.doGet({ parameter: Object.fromEntries(p) }));
      }, 1000 + Math.random() * 1000);
    });
  }).listen(port, () => console.log('stand-in backend on http://localhost:' + port));
}

const at = process.argv.indexOf('--serve');
if (at > 0) serve(Number(process.argv[at + 1]) || 8787); else run();
