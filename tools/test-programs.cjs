// ============================================================
//  Tests for saved programs (2026-12-17): Programs.gs (getPrograms,
//  savePrograms, the solved code riding with saveProgress) and the route
//  lines in Code.gs. Runs the .gs files in Node against a fake Sheet whose
//  TextFinder counts how many rows each lookup reads.
//
//    node tools/test-programs.cjs
// ============================================================
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
let failed = 0, passed = 0;
function check(name, ok, extra) {
  if (ok) { passed++; console.log('  ok   ' + name); }
  else { failed++; console.log('  FAIL ' + name + (extra !== undefined ? '  -> ' + JSON.stringify(extra).slice(0, 400) : '')); }
}

// A cell like Sheets: a value starting with "=" would be a formula, a plain
// number turns into a number. Programs.gs must never let either happen.
function sheetValue(v) {
  if (typeof v !== 'string') return v;
  if (v.charAt(0) === '=') return '#FORMULA!';
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  return v;
}

function makeSheet(name, rows, stats) {
  const s = { name, rows: rows.map(r => r.slice()) };
  const cell = (r, c) => (s.rows[r] && s.rows[r][c] !== undefined ? s.rows[r][c] : '');
  const put = (r, c, v) => {
    if (typeof v === 'string' && v.length > 50000) throw new Error('Your input contains more than the maximum of 50000 characters in a single cell.');
    while (s.rows.length <= r) s.rows.push([]); const row = s.rows[r]; while (row.length <= c) row.push(''); row[c] = sheetValue(v);
  };
  const range = (r1, c1, nr, nc) => ({
    getValues: () => { stats.cellsRead += nr * nc; return Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => cell(r1 - 1 + i, c1 - 1 + j))); },
    getValue: () => cell(r1 - 1, c1 - 1),
    setValue: (v) => put(r1 - 1, c1 - 1, v),
    setValues: (vals) => vals.forEach((row, i) => row.forEach((v, j) => put(r1 - 1 + i, c1 - 1 + j, v))),
    clearContent: () => { for (let i = 0; i < nr; i++) for (let j = 0; j < nc; j++) if (s.rows[r1 - 1 + i]) s.rows[r1 - 1 + i][c1 - 1 + j] = ''; },
    createTextFinder: (text) => {
      const f = { entire: false, kase: true };
      const api = {
        matchEntireCell: (b) => { f.entire = b; return api; },
        matchCase: (b) => { f.kase = b; return api; },
        findNext: () => {
          stats.finds++;
          for (let i = 0; i < nr; i++) for (let j = 0; j < nc; j++) {
            let v = String(cell(r1 - 1 + i, c1 - 1 + j)); let t = String(text);
            if (!f.kase) { v = v.toLowerCase(); t = t.toLowerCase(); }
            if (f.entire ? v === t : v.includes(t)) return { getRow: () => r1 + i };
          }
          return null;
        },
      };
      return api;
    },
  });
  const lastRow = () => { let n = s.rows.length; while (n > 0 && s.rows[n - 1].every(v => v === '' || v == null)) n--; return n; };
  const lastCol = () => { let w = 0; s.rows.forEach(r => r.forEach((v, j) => { if (v !== '' && v != null) w = Math.max(w, j + 1); })); return w; };
  Object.assign(s, {
    getName: () => name,
    getDataRange: () => { stats.fullReads[name] = (stats.fullReads[name] || 0) + 1; return range(1, 1, Math.max(1, lastRow()), Math.max(1, lastCol())); },
    getRange: (r, c, nr = 1, nc = 1) => range(r, c, nr, nc),
    appendRow: (row) => { s.rows.length = lastRow(); s.rows.push(row.map(sheetValue)); },
    getLastRow: lastRow,
    getLastColumn: lastCol,
    setFrozenRows: () => {},
  });
  return s;
}

function makeWorld(tabs, files) {
  const stats = { finds: 0, cellsRead: 0, fullReads: {} };
  const sheets = {};
  Object.keys(tabs).forEach(n => { sheets[n] = makeSheet(n, tabs[n], stats); });
  const ss = {
    getSheetByName: (n) => sheets[n] || null,
    insertSheet: (n) => (sheets[n] = makeSheet(n, [], stats)),
    getSheets: () => Object.values(sheets),
  };
  const cache = {};
  let uuidSeed = 1;
  const ctx = {
    console: { log: () => {} },
    SpreadsheetApp: { getActiveSpreadsheet: () => ss },
    MailApp: { sendEmail: () => {} },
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
  const code = files.map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n')
    + '\n;this.__api = { routeAction };';
  vm.runInContext(code, ctx, { filename: files.join('+') });
  return {
    sheets, stats,
    post: (body) => ctx.__api.routeAction(Object.assign({ __post: true }, body)),
    get: (body) => ctx.__api.routeAction(Object.assign({}, body)),
  };
}

const ALL = ['Code.gs', 'Passwords.gs', 'Roster.gs', 'Admin.gs', 'ClassDashboard.gs', 'LabDashboard.gs', 'Programs.gs'];
const OLD = ALL.filter(f => f !== 'Programs.gs');
const BASE = () => ({
  Students: [
    ['RollNo', 'Password', 'Name', 'Batch', 'Email', 'MustChange', 'Role'],
    ['2024CS001', 'pass123', 'Asha', 'E01', '', '', ''],
    ['2024CS002', 'secret9', 'Ravi', 'E01', '', '', ''],
    ['prof@college.test', 'teach99', 'Prof', 'Staff', '', '', 'Teacher'],
  ],
  Progress: [['RollNo', 'CourseId', 'UnitId', 'CompletedAt']],
});
const tokenOf = (w, login, password) => w.post({ action: 'login', rollNo: login, password }).student.token;
const HELLO = 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello");\n    }\n}';

console.log('\nNothing saved yet');
{
  const w = makeWorld(BASE(), ALL);
  const t = tokenOf(w, '2024CS001', 'pass123');
  const r = w.post({ action: 'getPrograms', token: t, unitId: 'Unit4_1' });
  check('getPrograms answers', r.success === true, r);
  check('an empty object for the lesson', JSON.stringify(r.programs) === '{"Unit4_1":{}}', r.programs);
  check('the server time comes back', typeof r.now === 'string' && !isNaN(Date.parse(r.now)), r.now);
  check('no Programs tab made by a read', !w.sheets.Programs);
  check('no session: refused', w.post({ action: 'getPrograms', token: 'nope', unitId: 'Unit4_1' }).code === 'SESSION');
}

console.log('\nResume later: a draft is saved and read back');
{
  const w = makeWorld(BASE(), ALL);
  const t = tokenOf(w, '2024CS001', 'pass123');
  const s = w.post({ action: 'savePrograms', token: t, unitId: 'Unit4_1', programs: [{ id: 'pour', code: HELLO, solved: false }] });
  check('savePrograms answers', s.success === true && typeof s.saved.pour === 'string', s);
  check('Programs tab made with its header', w.sheets.Programs && w.sheets.Programs.rows[0].join(',') === 'Key,Login,UnitId,Updated,Data');
  const row = w.sheets.Programs.rows[1];
  check('row key is login|unit (lower case)', row[0] === '2024cs001|Unit4_1', row[0]);
  check('row names the login and unit', row[1] === '2024CS001' && row[2] === 'Unit4_1', row.slice(0, 3));
  const r = w.post({ action: 'getPrograms', token: t, unitId: 'Unit4_1' }).programs.Unit4_1;
  check('draft comes back exactly', r.pour && r.pour.d && r.pour.d.c === HELLO, r);
  check('draft carries the save time', r.pour.d.t === s.saved.pour);
  check('no solved copy yet', !r.pour.s);
  check('GET cannot save (tokens stay out of web addresses)', w.get({ action: 'savePrograms', token: t, unitId: 'Unit4_1', programs: [{ id: 'x', code: 'y' }] }).code === 'OLD_PAGE');
  check('programs may arrive as a JSON string', w.post({ action: 'savePrograms', token: t, unitId: 'Unit4_1', programs: JSON.stringify([{ id: 'b', code: 'B' }]) }).saved.b);
  check('a bad unit id is refused', w.post({ action: 'savePrograms', token: t, unitId: '../x', programs: [{ id: 'a', code: 'A' }] }).success === false);
  check('a bad program id is skipped', JSON.stringify(w.post({ action: 'savePrograms', token: t, unitId: 'Unit4_1', programs: [{ id: 'a b', code: 'A' }] }).saved) === '{}');
  check('an over-long program is skipped', JSON.stringify(w.post({ action: 'savePrograms', token: t, unitId: 'Unit4_1', programs: [{ id: 'big', code: 'x'.repeat(30001) }] }).saved) === '{}');
  check('still one row for this student and lesson', w.sheets.Programs.rows.filter(x => x[0] === '2024cs001|Unit4_1').length === 1);
}

console.log('\nSolved code rides with the "solved" message');
{
  const w = makeWorld(BASE(), ALL);
  const t = tokenOf(w, '2024CS001', 'pass123');
  w.post({ action: 'savePrograms', token: t, unitId: 'Unit4_1', programs: [{ id: 'pour', code: 'draft 1', solved: false }] });
  const p = w.post({ action: 'saveProgress', token: t, courseId: 'java', unitId: 'Unit4_1@ex:pour', program: { code: HELLO } });
  check('progress saved as before', p.success === true && p.added === 1, p);
  check('reply says the program is saved (with its time)', typeof p.programSaved === 'string', p);
  check('Progress tab got the unit', w.sheets.Progress.rows.some(r => r[2] === 'Unit4_1@ex:pour'));
  let r = w.post({ action: 'getPrograms', token: t, unitId: 'Unit4_1' }).programs.Unit4_1;
  check('solved copy stored', r.pour.s && r.pour.s.c === HELLO, r);
  check('the earlier draft is kept beside it', r.pour.d && r.pour.d.c === 'draft 1');
  w.post({ action: 'savePrograms', token: t, unitId: 'Unit4_1', programs: [{ id: 'pour', code: 'later draft', solved: false }] });
  r = w.post({ action: 'getPrograms', token: t, unitId: 'Unit4_1' }).programs.Unit4_1;
  check('a later draft never overwrites the solved copy', r.pour.s.c === HELLO && r.pour.d.c === 'later draft', r);
  const again = w.post({ action: 'saveProgress', token: t, courseId: 'java', unitId: 'Unit4_1@ex:pour', program: { code: HELLO + '\n' } });
  check('solving again: progress "already recorded", code still saved', again.success && again.message === 'Already recorded.' && again.programSaved, again);
  const plain = w.post({ action: 'saveProgress', token: t, courseId: 'java', unitId: 'Unit4_2' });
  check('saveProgress without a program: as before, no programSaved', plain.success && !('programSaved' in plain), plain);
  const crucible = w.post({ action: 'saveProgress', token: t, courseId: 'java', unitId: 'Unit4_C@spark', program: { code: 'x' } });
  check('a unit that is not "@ex:" saves progress only', crucible.success && !crucible.programSaved, crucible);
  const expired = w.post({ action: 'saveProgress', token: 'gone', courseId: 'java', unitId: 'Unit4_1@ex:a', program: { code: 'x' } });
  check('expired sign-in: the same SESSION answer as before', expired.code === 'SESSION');
}

console.log('\nEach student sees only their own programs; a teacher saves like anyone');
{
  const w = makeWorld(BASE(), ALL);
  const a = tokenOf(w, '2024CS001', 'pass123');
  const b = tokenOf(w, '2024CS002', 'secret9');
  const prof = tokenOf(w, 'prof@college.test', 'teach99');
  w.post({ action: 'savePrograms', token: a, unitId: 'Unit4_1', programs: [{ id: 'pour', code: 'Asha code' }] });
  w.post({ action: 'savePrograms', token: b, unitId: 'Unit4_1', programs: [{ id: 'pour', code: 'Ravi code' }] });
  const tp = w.post({ action: 'savePrograms', token: prof, unitId: 'LabExp3', programs: [{ id: 'p1', code: 'Prof lab', solved: true }] });
  check('teacher account saves', tp.success && tp.saved.p1, tp);
  check('Asha reads Asha', w.post({ action: 'getPrograms', token: a, unitId: 'Unit4_1' }).programs.Unit4_1.pour.d.c === 'Asha code');
  check('Ravi reads Ravi', w.post({ action: 'getPrograms', token: b, unitId: 'Unit4_1' }).programs.Unit4_1.pour.d.c === 'Ravi code');
  check('a rollNo in the body is ignored (the token decides)', w.post({ action: 'getPrograms', token: b, rollNo: '2024CS001', unitId: 'Unit4_1' }).programs.Unit4_1.pour.d.c === 'Ravi code');
  check('teacher lab copy stored as solved', w.post({ action: 'getPrograms', token: prof, unitId: 'LabExp3' }).programs.LabExp3.p1.s.c === 'Prof lab');
}

console.log('\nSingle-row lookups, never a full-tab read');
{
  const w = makeWorld(BASE(), ALL);
  const t = tokenOf(w, '2024CS001', 'pass123');
  const rows = [PROGRAMS_HEADER()];
  for (let i = 0; i < 500; i++) rows.push(['other' + i + '|Unit4_1', 'other' + i, 'Unit4_1', new Date(), '~{"a":{"d":{"c":"' + 'x'.repeat(200) + '","t":"t"}}}']);
  w.sheets.Programs = makeSheet('Programs', rows, w.stats);
  w.post({ action: 'savePrograms', token: t, unitId: 'Unit4_1', programs: [{ id: 'pour', code: 'mine' }] });
  w.stats.cellsRead = 0; w.stats.fullReads = {};
  const r = w.post({ action: 'getPrograms', token: t, unitId: 'Unit4_1' });
  check('found among 500 other rows', r.programs.Unit4_1.pour.d.c === 'mine');
  check('the Programs tab is never read in full', !w.stats.fullReads.Programs, w.stats.fullReads);
  check('only one row\'s cells are read', w.stats.cellsRead <= 20, w.stats.cellsRead);
  w.stats.fullReads = {};
  w.post({ action: 'savePrograms', token: t, unitId: 'Unit4_1', programs: [{ id: 'pour', code: 'mine 2' }] });
  check('saving does not read the tab in full either', !w.stats.fullReads.Programs, w.stats.fullReads);
  check('saved into the same row (no duplicate)', w.sheets.Programs.rows.filter(x => x[0] === '2024cs001|Unit4_1').length === 1);
}
function PROGRAMS_HEADER() { return ['Key', 'Login', 'UnitId', 'Updated', 'Data']; }

console.log('\nThe 50,000-character cell limit');
{
  const w = makeWorld(BASE(), ALL);
  const t = tokenOf(w, '2024CS001', 'pass123');
  const big = (n) => ('// line ' + n + '\n').repeat(2200);   // ~25,000 characters each
  const list = [1, 2, 3, 4, 5].map(n => ({ id: 'p' + n, code: big(n).slice(0, 29000) }));
  const s = w.post({ action: 'savePrograms', token: t, unitId: 'Unit9_6', programs: list });
  check('five long programs saved (about 145,000 characters)', Object.keys(s.saved).length === 5, s);
  const row = w.sheets.Programs.rows[1];
  const dataCells = row.slice(4).filter(v => v !== '');
  check("split over several Data cells", dataCells.length >= 3, dataCells.length);
  check('every cell under 50,000 characters', dataCells.every(v => String(v).length <= 50000));
  const r = w.post({ action: 'getPrograms', token: t, unitId: 'Unit9_6' }).programs.Unit9_6;
  check('all five read back exactly', list.every(p => r[p.id] && r[p.id].d.c === p.code));
  // The row shrinks again: leftover cells are emptied.
  w.post({ action: 'savePrograms', token: t, unitId: 'Unit9_6', programs: list.map(p => ({ id: p.id, code: 'short' })) });
  const after = w.sheets.Programs.rows[1].slice(4).filter(v => v !== '');
  check('a shorter row leaves no old pieces behind', after.length === 1, after.length);
  check('and still reads back', w.post({ action: 'getPrograms', token: t, unitId: 'Unit9_6' }).programs.Unit9_6.p3.d.c === 'short');
}

console.log('\nCode that looks like a formula or a number stays text');
{
  const w = makeWorld(BASE(), ALL);
  const t = tokenOf(w, '2024CS001', 'pass123');
  // Make the JSON split exactly before "=" and before digits.
  const codes = { f: '=SUM(A1:A9)', n: '00123', e: '1e5' };
  w.post({ action: 'savePrograms', token: t, unitId: 'Unit5_1', programs: Object.keys(codes).map(id => ({ id, code: codes[id] })) });
  const r = w.post({ action: 'getPrograms', token: t, unitId: 'Unit5_1' }).programs.Unit5_1;
  check('formula-like code read back as typed', r.f.d.c === codes.f && r.n.d.c === codes.n && r.e.d.c === codes.e, r);
  // Three programs, sized so the JSON is cut into cells exactly before "=1+1".
  const T = new Date().toISOString();
  const A = 'a'.repeat(22000);
  const head = (B) => JSON.stringify({ a: { d: { c: A, t: T } }, b: { d: { c: B, t: T } } }).slice(0, -1) + ',"c":{"d":{"c":"';
  const B = 'b'.repeat(45000 - head('').length);
  check('test set-up: the cut falls before "="', head(B).length === 45000, head(B).length);
  w.post({ action: 'savePrograms', token: t, unitId: 'Unit5_2', programs: [{ id: 'a', code: A }, { id: 'b', code: B }, { id: 'c', code: '=1+1 and 2024' }] });
  const cells = w.sheets.Programs.rows.find(x => x[2] === 'Unit5_2').slice(4);
  check('the second cell starts with the mark, then "="', String(cells[1]).slice(0, 2) === '~=', String(cells[1]).slice(0, 10));
  const r2 = w.post({ action: 'getPrograms', token: t, unitId: 'Unit5_2' }).programs.Unit5_2;
  check('a piece starting with "=" survives', r2.c && r2.c.d.c === '=1+1 and 2024' && r2.a.d.c === A, r2.c);
}

console.log('\nThe module PDF reads a whole module in one request');
{
  const w = makeWorld(BASE(), ALL);
  const t = tokenOf(w, '2024CS001', 'pass123');
  w.post({ action: 'savePrograms', token: t, unitId: 'Unit4_1', programs: [{ id: 'a', code: 'A' }] });
  w.post({ action: 'saveProgress', token: t, courseId: 'java', unitId: 'Unit4_3@ex:c', program: { code: 'C' } });
  const r = w.post({ action: 'getPrograms', token: t, unitIds: ['Unit4_1', 'Unit4_2', 'Unit4_3', 'bad id'] });
  check('three lessons answered, the bad id left out', Object.keys(r.programs).join(',') === 'Unit4_1,Unit4_2,Unit4_3', Object.keys(r.programs));
  check('their programs', r.programs.Unit4_1.a.d.c === 'A' && r.programs.Unit4_3.c.s.c === 'C' && JSON.stringify(r.programs.Unit4_2) === '{}');
}

console.log('\nOld backend (no Programs.gs): the site\'s messages still work');
{
  const w = makeWorld(BASE(), OLD);
  const t = tokenOf(w, '2024CS001', 'pass123');
  const p = w.post({ action: 'saveProgress', token: t, courseId: 'java', unitId: 'Unit4_1@ex:pour', program: { code: HELLO } });
  check('saveProgress with a program still saves the progress', p.success === true && !p.programSaved, p);
  let threw = null;
  try { w.post({ action: 'getPrograms', token: t, unitId: 'Unit4_1' }); } catch (e) { threw = e; }
  check('getPrograms fails (doPost turns this into success:false)', threw !== null);
}

console.log('\nOlder Code.gs (before this change): unknown actions, as the site expects');
{
  const src = fs.readFileSync(path.join(ROOT, 'Code.gs'), 'utf8');
  check('Code.gs routes getPrograms and savePrograms', /case 'getPrograms':/.test(src) && /case 'savePrograms':/.test(src));
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
