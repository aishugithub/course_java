// ============================================================
//  Tests for two parts of the class dashboard (2026-12-28):
//  1. "persevered" (solved after 4+ tries, solution not opened) and "opened,
//     then solved" are counted apart (both used to be "struggled");
//  2. each student's questions to the AI tutor (Sheet tab "Tutor Questions",
//     Tutor.gs) stand under their tries on the same program.
//  Runs the .gs files in Node against a fake Sheet with made-up students.
//
//    node tools/test-dashboard-asks.cjs            run the checks
//    node tools/test-dashboard-asks.cjs out.html   also write the dashboard page with a
//        made-up class on the real course list (needs dist/course-manifest.json)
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

// A sheet that can be read and written; a write must fit its range, as in Google Sheets.
let nextId = 1;
function makeSheet(name, rows) {
  const id = nextId++;
  const s = { name, rows: (rows || []).map(r => r.slice()), notes: null };
  const cell = (r, c) => (s.rows[r] && s.rows[r][c] !== undefined ? s.rows[r][c] : '');
  const fits = (what, v, nr, nc) => { if (v.length !== nr || v.some(r => r.length !== nc)) throw new Error(`${name}: ${what} does not fit ${nr} x ${nc} (${v.length} x ${v[0] && v[0].length})`); };
  const range = (r1, c1, nr, nc) => {
    const g = {
      getValues: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => cell(r1 - 1 + i, c1 - 1 + j))),
      setValues: (v) => { fits('setValues', v, nr, nc); v.forEach((r, i) => { const row = s.rows[r1 - 1 + i] = s.rows[r1 - 1 + i] || []; r.forEach((x, j) => { row[c1 - 1 + j] = x; }); }); return g; },
      setValue: (x) => { (s.rows[r1 - 1] = s.rows[r1 - 1] || [])[c1 - 1] = x; return g; },
      setBackgrounds: (v) => { fits('setBackgrounds', v, nr, nc); s.bg = v; return g; },
      setNotes: (v) => { fits('setNotes', v, nr, nc); s.notes = v; return g; },
    };
    ['setFontWeight', 'setFontSize', 'setFontColor', 'setBackground', 'setWrap', 'setVerticalAlignment', 'setHorizontalAlignment'].forEach(m => { g[m] = () => g; });
    return g;
  };
  const lastRow = () => s.rows.length;
  const lastCol = () => Math.max(1, ...s.rows.map(r => (r || []).length));
  Object.assign(s, {
    getName: () => s.name, setName: (n) => { s.name = n; return s; }, getSheetId: () => id,
    getDataRange: () => range(1, 1, Math.max(1, lastRow()), lastCol()),
    getRange: (r, c, nr = 1, nc = 1) => range(r, c, nr, nc),
    getLastRow: lastRow, getLastColumn: lastCol, clear: () => { s.rows = []; }, clearNotes: () => {},
  });
  ['setFrozenRows', 'setFrozenColumns', 'setColumnWidth', 'setColumnWidths'].forEach(m => { s[m] = () => s; });
  return s;
}
function makeBook(tabs) {
  const b = { sheets: Object.keys(tabs).map(n => makeSheet(n, tabs[n])) };
  return Object.assign(b, {
    getSheetByName: (n) => b.sheets.find(s => s.name === n) || null, getSheets: () => b.sheets.slice(),
    insertSheet: (n) => { const s = makeSheet(n); b.sheets.push(s); return s; }, deleteSheet: (s) => { b.sheets = b.sheets.filter(x => x !== s); },
    rename: () => {}, getName: () => 'export', getId: () => 'book', setActiveSheet: () => {},
  });
}

function makeWorld(tabs, manifest) {
  const ss = makeBook(tabs), out = makeBook({});
  const ctx = {
    console: { log: () => {}, error: () => {} },
    SpreadsheetApp: { getActiveSpreadsheet: () => ss, create: () => out, openById: () => out, flush: () => {} },
    CacheService: { getScriptCache: () => ({ get: () => null, put: () => {}, removeAll: () => {} }) },
    Utilities: { formatDate: (d, tz, f) => (f === 'Z' ? '+0530' : new Date(d).toISOString().slice(0, 10)) },
    Session: { getScriptTimeZone: () => 'Asia/Kolkata', getActiveUser: () => ({ getEmail: () => '' }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => (k === 'FOOTHOLD_SITE_URL' ? 'https://example.test/course_java/' : ''), setProperty: () => {} }) },
    UrlFetchApp: { fetch: () => ({ getResponseCode: () => 200, getContentText: () => JSON.stringify(manifest) }) },
    LockService: {}, ContentService: {}, ScriptApp: {}, HtmlService: {}, MailApp: {},
  };
  vm.createContext(ctx);
  const files = ['Code.gs', 'Passwords.gs', 'Roster.gs', 'Admin.gs', 'ClassDashboard.gs'];
  vm.runInContext(files.map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n')
    + '\n;this.__api = { fhRaw_, fhAnalyse_, fhGroup_, classDashboardData, dashboardHtml_, writeAnalyticsTabs, exportClassWorkbook };', ctx, { filename: files.join('+') });
  return Object.assign({ ss, out }, ctx.__api);
}

const ago = (h) => new Date(Date.now() - h * 3600e3).toISOString();
const STUDENTS = ['RollNo', 'Password', 'Name', 'Batch', 'Email', 'MustChange', 'Role'];
const PROGRESS = ['RollNo', 'CourseId', 'UnitId', 'CompletedAt'];
const EVENTS = ['Timestamp', 'AnonId', 'UserId', 'EventType', 'CourseId', 'UnitId', 'Detail'];
const TALK = ['Time', 'Login', 'Class', 'Lesson', 'Exercise', 'Question', 'Reply', 'Note'];

// ---- the checks ----
const prog = (id, kind) => ({ id, title: 'Program ' + id, kind, page: 1, desc: '' });
const SMALL = { courseId: 'java', courseTitle: 'Foothold Java', modules: [{ moduleId: 'M1', title: 'First steps', defaultOff: false, units: [
  { unitId: 'Unit1_1', title: 'Hello', optional: false, defaultOff: false, tabs: [], programs: [prog('a', 'type'), prog('b', 'write')], quiz: [] },
  { unitId: 'Unit1_2', title: 'Later', optional: false, defaultOff: false, tabs: [], programs: [prog('c', 'fix')], quiz: [] }] }] };
const pass = (u, key, d) => [ago(2), 'x', u, 'challenge_stage_complete', 'java', key, JSON.stringify(d)];
const left = (u, key, d) => [ago(3), 'x', u, 'program_attempt', 'java', key, JSON.stringify(d)];
const A = 'Unit1_1@ex:a', B = 'Unit1_1@ex:b';
const people = ['one', 'two', 'three', 'four', 'five', 'six'];
const tabs = (talk) => Object.assign({
  Students: [STUDENTS].concat(people.map((n, i) => ['S' + (i + 1), 'p', n, 'E01', '', '', '']), [['prof@college.test', 'p', 'Prof', 'Staff', '', '', 'Teacher']]),
  Progress: [PROGRESS].concat(['S1', 'S2', 'S3', 'S4', 'S6'].map(u => [u, 'java', A, ago(2)])),
  Events: [EVENTS,
    pass('S1', A, { attempts: 25, runs: 40, secs: 1500 }),                    // 25 tries, solution never opened
    pass('S2', A, { attempts: 5, runs: 9, secs: 600, solution: true }),       // many tries AND the solution opened
    pass('S3', A, { attempts: 3, runs: 4, secs: 200 }),                       // 3 tries: simply solved
    left('S4', A, { checks: 3, runs: 5, secs: 300, solution: true }), pass('S4', A, { attempts: 1, runs: 1, secs: 30 }),   // opened it on an earlier visit
    left('S5', A, { checks: 4, runs: 6, secs: 400, solution: true, lastFail: 'prints 3 lines' }),                          // opened it, still not solved
    pass('S6', A, { attempts: 4, runs: 4, secs: 250 }),                       // exactly 4 tries
  ],
  Visibility: [['Key', 'Class', 'State', 'ChangedAt'], ['U:Unit1_2', 'E01', 'off', ago(1)]],
  'Roster E01': [['Roll No', 'Name', 'Other login']].concat(people.map((n, i) => ['S' + (i + 1), n, i === 0 ? 'one@mail.test' : ''])),
}, talk ? { 'Tutor Questions': talk } : {});
const LINES = [TALK,
  [ago(4), 'one@mail.test', 'E01', 'Unit1_1', 'a', 'second <b>question</b>', 'Look at line 3.', ''],
  [ago(6), 'S1', 'E01', 'Unit1_1', 'a', '=first question', 'What does the loop print first?', 'held back: the AI gave too much away'],
  [ago(5), 's5', 'E01', 'Unit1_1', 'b', 'asked before any try', 'Start with the class line.', ''],
  [ago(5), 'S5', 'E01', 'Unit1_2', 'c', 'on a lesson switched off since', 'Read the message.', ''],
  [ago(5), 'prof@college.test', '', 'Unit1_1', 'a', 'teacher question', 'x', ''],
  [ago(5), '(test)', '', 'Unit4_2', 'trick', 'trick question', 'x', ''],
];

const w = makeWorld(tabs(LINES), SMALL);
const raw = w.fhRaw_(), model = w.fhAnalyse_(raw, SMALL);
const who = (n) => model.people.find(p => p.name === n);
const st = (n) => (who(n).ps[A] || {}).st;

console.log('\nPersevered / opened, then solved');
check('25 tries, solution never opened: persevered', st('one') === 'kept' && who('one').ps[A].t === 25, who('one').ps[A]);
check('many tries and the solution opened: opened, not persevered', st('two') === 'opened');
check('3 tries: solved', st('three') === 'done');
check('solution opened on an earlier visit still counts as opened', st('four') === 'opened');
check('solution opened, not solved: stuck', st('five') === 'stuck');
check('exactly 4 tries: persevered', st('six') === 'kept');
check('student counts', who('one').kept === 1 && who('one').opened === 0 && who('two').opened === 1 && who('two').kept === 0);
const g = w.fhGroup_(model, model.people.filter(p => p.cls === 'E01'));
const ga = g.programs.find(o => o.p.key === A);
check('program: 5 solved = 1 + 2 persevered + 2 opened; 1 stuck; solution opened by 3', ga.solved === 5 && ga.done === 1 && ga.kept === 2 && ga.opened === 2 && ga.stuck === 1 && ga.sol === 3, [ga.solved, ga.done, ga.kept, ga.opened, ga.stuck, ga.sol]);
check('program: names in the right lists', ga.who.kept.join() === 'one,six' && ga.who.opened.join() === 'two,four', ga.who);
check('exercise type: shares of solved', g.kinds.find(k => k.kind === 'type').keptRate === 0.4 && g.kinds.find(k => k.kind === 'type').openedRate === 0.4);
check('module counts', g.modules[0].kept === 2 && g.modules[0].opened === 2);

console.log('\nTutor questions');
const q = who('one').asks[A];
check('both logins of a student, oldest first', q && q.length === 2 && q[0].q === '=first question' && q[1].a === 'Look at line 3.', q);
check('held back reply marked', q[0].held === true && q[1].held === false);
check('login in small letters found; counts', who('five').askN === 2 && who('one').askN === 2 && who('two').askN === 0);
check('asked without a try: kept, program stays not started', who('five').asks[B].length === 1 && !who('five').ps[B]);
check('program count', ga.asks === 2 && g.programs.find(o => o.p.key === B).asks === 1);
check('teacher and console test questions left out', !raw.asks['prof@college.test'] && !raw.asks['(test)'] && !who('(test)') && !model.people.some(p => /prof/i.test(p.name)));
const w0 = makeWorld(tabs(null), SMALL), m0 = w0.fhAnalyse_(w0.fhRaw_(), SMALL);
check('no Tutor Questions tab yet: works, no questions', m0.people.every(p => p.askN === 0) && m0.people.length === 6);
const wE = makeWorld(tabs([TALK]), SMALL);
check('an empty tab: works', wE.fhAnalyse_(wE.fhRaw_(), SMALL).people.every(p => p.askN === 0));
const many = [TALK].concat(Array.from({ length: 5003 }, (_, i) => [ago(1), 'S2', 'E01', 'Unit1_1', 'a', 'q' + i, 'r', '']));
const wM = makeWorld(tabs(many), SMALL), rM = wM.fhRaw_();
check('a long tab: the newest 5000 are read, and the page is told', rM.asks.s2.length === 5000 && rM.asks.s2[4999].q === 'q5002' && rM.asksCut === 5000);

console.log('\nSheet tabs and Excel');
w.writeAnalyticsTabs('E01');
const col = (sh, name) => sh.rows[3].indexOf(name);
const an = w.ss.getSheetByName('Analytics E01'), pr = w.ss.getSheetByName('Programs E01');
const r1 = an.rows.find(r => r && r[1] === 'one'), r2 = an.rows.find(r => r && r[1] === 'two');
check('Analytics tab', r1[col(an, 'Persevered (solved after 4+ tries)')] === 1 && r2[col(an, 'Solved after opening the solution')] === 1 && r1[col(an, 'AI tutor questions')] === 2, r1);
check('Programs tab: colours and note', pr.bg[0][pr.rows[3].indexOf('one (S1)')] === '#D8E6F4' && pr.bg[0][pr.rows[3].indexOf('two (S2)')] === '#FBE7C6' && /Asked the AI tutor 2 questions/.test(pr.notes[0][0]), pr.notes[0][0]);
JSON.parse(w.exportClassWorkbook('E01'));
const xs = w.out.getSheetByName('Students'), xa = w.out.getSheetByName('Program attempts'), xp = w.out.getSheetByName('Programs');
const x1 = xs.rows.find(r => r && r[1] === 'one');
check('Excel Students', x1[col(xs, 'Persevered (solved after 4+ tries)')] === 1 && x1[col(xs, 'AI tutor questions')] === 2);
const a1 = xa.rows.find(r => r && r[1] === 'one'), a5 = xa.rows.filter(r => r && r[1] === 'five');
check('Excel Program attempts: questions beside the tries, never as a formula', a1[col(xa, 'Tries')] === 25 && a1[col(xa, 'What they asked the AI tutor')] === '1. =first question\n2. second <b>question</b>', a1);
check('Excel Program attempts: a question without a try has its row, on a switched-off lesson too', a5.length === 3 && a5[1][col(xa, 'Status')] === 'asked the AI tutor, no try recorded', a5);
check('Excel Programs', xp.rows[4][col(xp, 'Persevered (solved after 4+ tries)')] === 2 && xp.rows[4][col(xp, 'AI tutor questions')] === 2 && /persevered$/.test(xp.rows[4][col(xp, 'S1 one')]), xp.rows[4]);

console.log('\nThe dashboard page');
const html = w.dashboardHtml_();
let compiles = true;
try { new vm.Script(html.slice(html.indexOf('<script>') + 8, html.lastIndexOf('</script>'))); } catch (e) { compiles = false; console.log(e.message); }
check('page script compiles', compiles);
check('no "struggled" label is left', !/struggled<|after a struggle|'Struggled'/.test(html));

// ---- the preview: a made-up class on the real course list ----
const out = process.argv[2];
if (out) {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist', 'course-manifest.json'), 'utf8'));
  const names = ['Example Asha', 'Example Bala', 'Example Chitra', 'Example Dev', 'Example Esha', 'Example Farid', 'Example Gita', 'Example Hari', 'Example Indu', 'Example Jai', 'Example Kavya', 'Example Lalit'];
  const login = (i) => 'DEMO' + String(i + 1).padStart(3, '0');
  const W = { p: [PROGRESS], e: [EVENTS], t: [TALK] };
  const open = manifest.modules.filter(m => !m.defaultOff).flatMap(m => m.units.filter(u => !u.defaultOff && /^Unit\d+_\d+$/.test(u.unitId)).flatMap(u => (u.programs || []).map(p => ({ k: u.unitId + '@ex:' + p.id, u: u.unitId, p })))).slice(0, 26);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  names.forEach((n, i) => {
    const reach = i === 11 ? 0 : 8 + Math.floor(rnd() * (open.length - 8)), able = 0.35 + rnd() * 0.6;
    open.slice(0, reach).forEach((o, j) => {
      const at = ago((reach - j) * 7 + rnd() * 5), hard = { type: 0.1, predict: 0.25, fix: 0.45, complete: 0.4, modify: 0.45, write: 0.7, make: 0.7 }[o.p.kind] || 0.4;
      const pain = hard * (1.5 - able) + rnd() * 0.35, tries = pain < 0.45 ? 1 + Math.floor(rnd() * 3) : 4 + Math.floor(rnd() * 14);
      const opened = tries >= 4 && rnd() < 0.35, solved = tries < 4 || rnd() < 0.78;
      const d = { runs: tries + Math.floor(rnd() * 6), secs: 60 + tries * (30 + Math.floor(rnd() * 40)), hints: tries >= 4 ? 1 + Math.floor(rnd() * 2) : 0, solution: opened, errors: tries >= 4 ? [["';' expected", 'cannot find symbol', 'incompatible types'][Math.floor(rnd() * 3)]] : [] };
      if (solved) { W.p.push([login(i), 'java', o.k, at]); W.e.push([at, 'x', login(i), 'challenge_stage_complete', 'java', o.k, JSON.stringify(Object.assign({ attempts: tries }, d))]); }
      else W.e.push([at, 'x', login(i), 'program_attempt', 'java', o.k, JSON.stringify(Object.assign({ checks: tries, lastFail: 'The output must match exactly' }, d))]);
      if (tries >= 4 && rnd() < 0.5) {
        const qs = [['Why does it say cannot find symbol when I typed the name?', 'Compare the name where you create it with the name where you use it, letter by letter. Java treats capital and small letters as different.', ''],
          ['My output looks the same but it is still wrong. What should I check?', 'Look closely at the spaces and the line breaks. Which of your print statements ends the line, and which one does not?', ''],
          ['Can you just give me the full program?', 'I can help you find the next step. What does the program have to print first, and which line of yours prints it?', 'held back: the AI gave too much away'],
          ['Where does the semicolon go here?', 'Every statement ends with one. Read the line number in the message, then look at the end of the line just before it.', '']];
        const from = Math.floor(rnd() * 4), n2 = rnd() < 0.35 ? 2 : 1;
        for (let z = 0; z < n2; z++) W.t.push([new Date(new Date(at).getTime() - (12 - z * 7) * 60000).toISOString(), login(i), 'DEMO', o.u, o.p.id].concat(qs[(from + z) % 4]));
      }
    });
  });
  const world = makeWorld({ Students: [STUDENTS].concat(names.slice(0, 11).map((n, i) => [login(i), 'p', n, 'DEMO', '', '', ''])), Progress: W.p, Events: W.e, 'Tutor Questions': W.t,
    Visibility: [['Key', 'Class', 'State', 'ChangedAt']], 'Roster DEMO': [['Roll No', 'Name', 'Other login']].concat(names.map((n, i) => [login(i), n, ''])) }, manifest);
  const stub = '<script>window.google = { script: { run: (function () { var ok = null, bad = null; var r = { withSuccessHandler: function (f) { ok = f; return r; }, withFailureHandler: function (f) { bad = f; return r; },'
    + ' classDashboardData: function () { setTimeout(function () { ok(' + world.classDashboardData().replace(/</g, '\\u003c').replace(/^/, 'JSON.stringify(').replace(/$/, ')') + '); }, 0); } };'
    + ' r.writeAnalyticsTabs = r.exportClassWorkbook = function () { bad({ message: "This is a preview with made-up students, so nothing is written or exported." }); }; return r; })() } };</script>';
  const page = world.dashboardHtml_().replace('<body>', '<body><div style="background:#16294A;color:#fff;padding:8px 20px;font-size:13.5px"><strong>Preview.</strong> Every student, mark and question here is made up. Nothing is connected to your Sheet.</div>')
    .replace('<script>', () => stub + '<script>');
  fs.writeFileSync(out, page);
  console.log('\nWrote ' + out);
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
