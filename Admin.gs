// ============================================================
//  ADMIN.GS — the admin console: what your students can see.
//
//  Where this goes: the SAME Apps Script project as Code.gs (the one bound to
//  the course Sheet). Add a new script file named Admin, paste this in, save,
//  then reload the Sheet. The menu  Foothold → Admin console  opens it.
//
//  Nothing here is public: the console runs only for people who can open the
//  Sheet. The course site reads the switches through the action getVisibility.
//
//  The switches live in the tab "Visibility":  Key | Class | State | ChangedAt
//    Key    M:<moduleId>   a module         (M:M4)
//           U:<unitId>     a lesson         (U:Unit4_2)
//           S:<unitId>:<n> one page (tab) of a lesson, n counted from 1 (S:Unit4_2:3)
//           R:<unitId>     the review of a class test, open to students who
//                          took it (default off; Class tests tab of the console)
//    Class  ALL, a class from a roster tab (E01), or ONE student: their roll
//           number as the roster holds it (Class tests tab). A student row
//           beats a class row, and a class row beats an ALL row. A student row
//           that opens a lesson opens it even when its module is off for the class.
//    State  on / off. With no row an item is on, except items marked
//           defaultOff in the course config (the lab), which stay off until
//           switched on.
//  Needs Roster.gs (classes) and, for password resets, Passwords.gs.
// ============================================================

const VIS_SHEET = 'Visibility';
const VIS_HEADERS = ['Key', 'Class', 'State', 'ChangedAt'];
const VIS_KEY_RE = /^(M:[A-Za-z0-9_.-]+|U:[A-Za-z0-9_.-]+|R:[A-Za-z0-9_.-]+|S:[A-Za-z0-9_.-]+:\d{1,3})$/;

function visibilitySheet_() {
  return sheetWithHeader(VIS_SHEET, VIS_HEADERS);   // sheetWithHeader is in Code.gs
}

// Called from setupSheets(): the Visibility tab and the example roster tab.
function setupAdminSheets_() {
  visibilitySheet_();
  addRosterExampleTab();
}

function visibilityRows_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(VIS_SHEET);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, 4).getValues()
    .map(function (r) {
      return { key: String(r[0]).trim(), cls: String(r[1]).trim() || 'ALL', state: String(r[2]).trim().toLowerCase(), changedAt: r[3] ? new Date(r[3]).toISOString() : '' };
    })
    .filter(function (r) { return r.key && (r.state === 'on' || r.state === 'off'); });
}

// ------------------------------------------------------------
// Site action: getVisibility (token optional).
// Returns the switches that apply to the caller: the ALL rows, then the rows
// for the caller's class on top. Items with no row are left out; the site
// fills them in from the course config (on, or off for defaultOff items).
// ------------------------------------------------------------
function handleGetVisibility(body) {
  const login = body && body.token ? sessionRollNo(body.token) : null;
  const me = login ? rosterFind(login) : null;
  const cls = me ? me.cls : '';
  const ids = me ? studentIds_(me) : [];
  const states = {}, own = {};
  const rows = visibilityRows_();
  rows.forEach(function (r) { if (r.cls.toUpperCase() === 'ALL') states[r.key] = r.state; });
  if (cls) rows.forEach(function (r) { if (r.cls === cls) states[r.key] = r.state; });
  // Rows for this one student (Class tests tab): on top, and listed apart in
  // `own`, because a student row opens a lesson even inside a closed module.
  if (ids.length) rows.forEach(function (r) { if (ids.indexOf(r.cls.toLowerCase()) !== -1) { states[r.key] = r.state; own[r.key] = r.state; } });
  // The AI tutor (Tutor.gs), for a signed-in student: 'on', 'off', or '' when it is not set up.
  const tutor = login && typeof tutorState_ === 'function' ? tutorState_(states, rows, ids) : '';
  return { success: true, cls: cls, states: states, own: own, tutor: tutor };
}

// The names a student row may carry in the Class column: the roster's roll
// number and other login, lower case.
function studentIds_(s) {
  return [s.rollNo, s.otherLogin].map(function (x) { return String(x || '').trim().toLowerCase(); }).filter(String);
}
// The one name the console writes for a student: the roster's roll number
// (or the other login when the roster row has no roll number).
function studentKey_(s) { return String(s.rollNo || s.otherLogin || '').trim(); }

// ------------------------------------------------------------
// The console's server calls.
// ------------------------------------------------------------
function openAdminConsole() {
  const html = HtmlService.createHtmlOutput(ADMIN_CONSOLE_HTML).setWidth(1100).setHeight(760);
  SpreadsheetApp.getUi().showModalDialog(html, 'Foothold — admin console');
}

function adminConsoleData() {
  return JSON.stringify({
    siteUrl: PropertiesService.getScriptProperties().getProperty('FOOTHOLD_SITE_URL') || '',
    classes: rosterClasses(),
    rows: visibilityRows_(),
    canReset: typeof teacherResetPassword === 'function',
    hasTutor: typeof adminTutorData === 'function',
  });
}

function adminSaveSiteUrl(url) {
  url = String(url || '').trim();
  if (!/^https:\/\/.+/.test(url)) throw new Error('That does not look like a web address (it should start with https://).');
  if (url.charAt(url.length - 1) !== '/') url += '/';
  PropertiesService.getScriptProperties().setProperty('FOOTHOLD_SITE_URL', url);
  return url;
}

// changes: [{ key, cls, state }]. state 'on' or 'off' writes the row;
// state '' removes it (the item goes back to the All classes setting, or to
// its default). Returns the rows as they now stand.
function saveVisibility(changes) {
  if (!Array.isArray(changes) || !changes.length) return JSON.stringify(visibilityRows_());
  const classes = rosterClasses();
  let students = null;   // read only when a change names a student
  const isStudent = function (cls) {
    students = students || rosterStudents().map(studentKey_).map(function (x) { return x.toLowerCase(); });
    return students.indexOf(cls.toLowerCase()) !== -1;
  };
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = visibilitySheet_();
    const last = sh.getLastRow();
    const data = last > 1 ? sh.getRange(2, 1, last - 1, 4).getValues() : [];
    const where = {};
    data.forEach(function (r, i) { where[String(r[0]).trim() + '|' + (String(r[1]).trim() || 'ALL')] = i; });
    const now = new Date().toISOString();
    const drop = {};
    changes.forEach(function (c) {
      const key = String(c.key || '').trim();
      const cls = String(c.cls || 'ALL').trim();
      const state = String(c.state || '').trim().toLowerCase();
      if (!VIS_KEY_RE.test(key)) throw new Error('Not a valid switch: ' + key);
      if (cls !== 'ALL' && classes.indexOf(cls) === -1 && !isStudent(cls)) throw new Error('There is no roster tab for the class ' + cls + ', and no student with that roll number on a roster.');
      if (state && state !== 'on' && state !== 'off') throw new Error('A switch is on or off, not ' + state + '.');
      const id = key + '|' + cls;
      if (where[id] !== undefined) {
        if (state) { data[where[id]][2] = state; data[where[id]][3] = now; delete drop[where[id]]; }
        else drop[where[id]] = true;
      } else if (state) {
        where[id] = data.length;
        data.push([key, cls, state, now]);
      }
    });
    const kept = data.filter(function (_, i) { return !drop[i]; });
    if (last > 1) sh.getRange(2, 1, last - 1, 4).clearContent();
    if (kept.length) sh.getRange(2, 1, kept.length, 4).setValues(kept);
  } finally {
    lock.releaseLock();
  }
  // Publishing a review: fill in the answers of students who took the test
  // before the site kept them (see testAnswersBackfill_).
  changes.forEach(function (c) {
    const m = /^R:(.+)$/.exec(String(c.key || '').trim());
    if (m && String(c.state || '').toLowerCase() === 'on') { try { testAnswersBackfill_(m[1]); } catch (e) { /* the review still opens */ } }
  });
  return JSON.stringify(visibilityRows_());
}

// ------------------------------------------------------------
// Class tests (TestShell.jsx): who may sit a test, retests, the review.
//
// Progress records of a class test, per student (UnitId column):
//   <unitId>@test:<score>of<total>     attempt 1, saved by the site on submit
//   <unitId>@test<k>:<score>of<total>  attempt k (k = 2, 3, ...) after a retest
//   <unitId>@ans:<answers>             the answers of attempt 1 (@ans<k>: attempt k),
//        one character per question in the paper's own order: the option
//        picked (0 = first), - none, c right / x wrong (option not known:
//        filled in from the quiz_result event, testAnswersBackfill_)
//   <unitId>@retest:<k>                the teacher allowed attempt k+1
// The mark that counts is the one of the latest attempt taken.
// ------------------------------------------------------------
const TEST_REC_RE = /^(.+?)@(test|ans|retest)(\d*):(.*)$/;

// Every class-test record of one test: { login: { courseId, test:{k:{score,total,at}}, ans:{k:str}, retest:k } }
function testRecords_(unitId) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Progress');
  const out = {};
  if (!sh || sh.getLastRow() < 2) return out;
  sh.getRange(2, 1, sh.getLastRow() - 1, 4).getValues().forEach(function (r) {
    const m = TEST_REC_RE.exec(String(r[2]));
    if (!m || m[1] !== unitId) return;
    const login = String(r[0]).trim();
    const o = out[login] = out[login] || { courseId: String(r[1]), test: {}, ans: {}, retest: 0 };
    const at = r[3] ? new Date(r[3]).toISOString() : '';
    if (m[2] === 'retest') { o.retest = Math.max(o.retest, Number(m[4]) || 0); return; }
    const k = Number(m[3]) || 1;
    if (m[2] === 'ans') { o.ans[k] = m[4]; return; }
    const sc = /^(\d+(?:\.\d+)?)of(\d+)$/.exec(m[4]);   // assignments have part marks (17.25of20)
    if (sc && (!o.test[k] || at < o.test[k].at)) o.test[k] = { score: Number(sc[1]), total: Number(sc[2]), at: at };
  });
  return out;
}

function regCmp_(a, b) {
  return String(a.rollNo || a.otherLogin).localeCompare(String(b.rollNo || b.otherLogin), undefined, { numeric: true, sensitivity: 'base' });
}

// The console's Class tests tab: every roster student, in register order,
// with their attempts at this test.
function adminTestData(unitId) {
  unitId = String(unitId || '').trim();
  if (!/^[A-Za-z0-9_.-]+$/.test(unitId)) throw new Error('Not a test: ' + unitId);
  const roster = rosterStudents();
  const recs = testRecords_(unitId);
  const byKey = {};
  Object.keys(recs).forEach(function (login) {
    const s = rosterFind(login, roster);
    if (!s) return;
    const key = studentKey_(s), o = recs[login], b = byKey[key] = byKey[key] || { test: {}, ans: {}, retest: 0 };
    Object.keys(o.test).forEach(function (k) { if (!b.test[k] || o.test[k].at < b.test[k].at) b.test[k] = o.test[k]; });
    Object.keys(o.ans).forEach(function (k) { b.ans[k] = o.ans[k]; });
    b.retest = Math.max(b.retest, o.retest);
  });
  const students = roster.slice().sort(regCmp_).map(function (s) {
    const key = studentKey_(s), b = byKey[key] || { test: {}, ans: {}, retest: 0 };
    const attempts = Object.keys(b.test).map(Number).sort(function (x, y) { return x - y; })
      .map(function (k) { return { k: k, score: b.test[k].score, total: b.test[k].total, at: b.test[k].at }; });
    return { key: key, rollNo: s.rollNo, name: s.name, cls: s.cls, allowed: b.retest + 1, attempts: attempts };
  });
  return JSON.stringify({ unitId: unitId, students: students, rows: visibilityRows_() });
}

// "Allow a retest": the student gets one more attempt (a new, empty paper on
// every computer) and the test is opened for them alone. Their earlier mark
// stays in the Progress tab; the new attempt's mark replaces it on the dashboard.
function adminAllowRetest(unitId, key) {
  unitId = String(unitId || '').trim();
  key = String(key || '').trim();
  const roster = rosterStudents();
  const s = rosterFind(key, roster);
  if (!s) throw new Error('No student ' + key + ' on a roster.');
  const recs = testRecords_(unitId);
  let login = '', courseId = '', retest = 0, taken = {};
  Object.keys(recs).forEach(function (l) {
    if (rosterFind(l, roster) !== s) return;
    const o = recs[l];
    if (!login || Object.keys(o.test).length) { login = l; courseId = o.courseId; }
    retest = Math.max(retest, o.retest);
    Object.keys(o.test).forEach(function (k) { taken[k] = true; });
  });
  const allowed = retest + 1;
  if (!taken[allowed]) {
    throw new Error(s.name + ' (' + studentKey_(s) + ') has not taken attempt ' + allowed + ' yet. Tick them under "Who can take the test" instead.');
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Progress')
      .appendRow([login, courseId, unitId + '@retest:' + allowed, new Date().toISOString()]);
  } finally {
    lock.releaseLock();
  }
  saveVisibility([{ key: 'U:' + unitId, cls: studentKey_(s), state: 'on' }]);
  return adminTestData(unitId);
}

// Students who took the test before the site saved their answers have only
// their mark and the quiz_result event (which questions were wrong). When a
// review is published, each such attempt gets an @ans record made from that
// event: c for a right answer, x for a wrong one. The site shows the exact
// option where the student's own browser still has it.
function testAnswersBackfill_(unitId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ev = ss.getSheetByName('Events');
  const recs = testRecords_(unitId);
  const need = [];
  Object.keys(recs).forEach(function (login) {
    const o = recs[login];
    Object.keys(o.test).forEach(function (k) { if (!o.ans[k]) need.push({ login: login, k: Number(k), rec: o.test[k], courseId: o.courseId }); });
  });
  if (!need.length || !ev || ev.getLastRow() < 2) return 0;
  const events = {};   // login -> [detail objects], oldest first
  ev.getRange(2, 1, ev.getLastRow() - 1, 7).getValues().forEach(function (r) {
    if (String(r[3]) !== 'quiz_result' || String(r[5]) !== unitId) return;
    let d = null;
    try { d = JSON.parse(String(r[6] || '')); } catch (e) { return; }
    if (!d || !(Number(d.total) > 0)) return;
    const login = String(r[2]).trim();
    (events[login] = events[login] || []).push(d);
  });
  const rows = [];
  need.forEach(function (n) {
    // The latest event with this attempt's mark.
    const list = (events[n.login] || []).filter(function (d) { return Number(d.score) === n.rec.score && Number(d.total) === n.rec.total; });
    const d = list[list.length - 1];
    if (!d) return;
    let str = '';
    if (typeof d.ans === 'string' && d.ans.length === n.rec.total) str = d.ans;
    else {
      const wrong = (Array.isArray(d.wrong) ? d.wrong : []).map(Number);
      for (let i = 1; i <= n.rec.total; i++) str += wrong.indexOf(i) !== -1 ? 'x' : 'c';
    }
    rows.push([n.login, n.courseId, unitId + '@ans' + (n.k > 1 ? n.k : '') + ':' + str, new Date().toISOString()]);
  });
  if (rows.length) {
    const pr = ss.getSheetByName('Progress');
    pr.getRange(pr.getLastRow() + 1, 1, rows.length, 4).setValues(rows);
  }
  return rows.length;
}

// The "Reset a student's password" box. Passwords.gs (teacherResetPassword)
// does the work; until it is in the project the box says so.
function adminResetPassword(login, temp) {
  login = String(login || '').trim();
  temp = String(temp || '').trim();
  if (!login) throw new Error('Type the roll number (or the email they sign in with).');
  if (temp.length < 6) throw new Error('The temporary password needs at least 6 characters.');
  if (typeof teacherResetPassword !== 'function') {
    throw new Error('Password reset is not installed yet. Add Passwords.gs to this Apps Script project first.');
  }
  const r = teacherResetPassword(login, temp);
  if (r && typeof r === 'object' && r.success === false) throw new Error(r.message || 'The password was not changed.');
  if (typeof r === 'string' && r) return r;
  return 'Done. ' + login + ' can now sign in with the temporary password ' + temp + ' and will be asked to choose a new one.';
}

// ------------------------------------------------------------
//  The page. Plain HTML + JavaScript, no outside libraries.
// ------------------------------------------------------------
const ADMIN_CONSOLE_HTML = String.raw`<!doctype html>
<html><head><meta charset="utf-8"><base target="_top">
<style>
  :root { --bg:#F1EEE6; --card:#FFFFFF; --border:#E7E0D2; --ink:#16294A; --soft:#40506A; --muted:#8A97AB;
          --good:#1F7A4D; --warn:#B0651F; --bad:#B0322F; --track:#D6CCB8; --accent:#16294A; --amber:#E7A13E; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--ink); font:14px/1.5 system-ui,-apple-system,"Segoe UI",Arial,sans-serif; }
  .wrap { padding:18px 22px 40px; }
  h1 { font-size:19px; margin:0; } h2 { font-size:15px; margin:0 0 8px; }
  .sub { color:var(--soft); font-size:13px; }
  .tabs { display:flex; gap:6px; margin:14px 0 12px; flex-wrap:wrap; align-items:center; }
  .tab { padding:7px 14px; border-radius:999px; border:1.5px solid var(--border); background:var(--card); color:var(--soft); cursor:pointer; font:inherit; }
  .tab.on { background:var(--accent); border-color:var(--accent); color:#fff; font-weight:700; }
  .spacer { flex:1; }
  .card { background:var(--card); border:1px solid var(--border); border-radius:10px; }
  .pad { padding:14px 16px; }
  .note { background:var(--card); border:1px dashed var(--border); border-radius:10px; padding:12px 14px; color:var(--soft); margin:12px 0; font-size:13px; }
  .err { background:#FBEDEC; border:1px solid var(--bad); color:var(--bad); border-radius:10px; padding:12px 14px; margin:12px 0; }
  .ok { background:#EAF4EE; border:1px solid var(--good); color:var(--good); border-radius:10px; padding:12px 14px; margin:12px 0; }
  .muted { color:var(--muted); } .small { font-size:12.5px; }
  .mod { margin-bottom:8px; overflow:hidden; }
  .row { display:flex; align-items:center; gap:10px; padding:8px 14px; border-top:1px solid var(--border); }
  .mod > .row:first-child { border-top:none; padding:11px 14px; }
  .row.lesson { padding-left:40px; } .row.page { padding-left:72px; background:#FBFAF6; }
  .row .t { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .row.dim .t { color:var(--muted); }
  .chev { width:18px; text-align:center; color:var(--muted); cursor:pointer; user-select:none; font-size:12px; }
  .chev.blank { cursor:default; }
  .code { font-family:ui-monospace,Consolas,monospace; font-size:11px; color:var(--muted); letter-spacing:.04em; }
  .tag { font-size:11.5px; color:var(--muted); white-space:nowrap; }
  .tag.set { color:var(--warn); }
  .linkbtn { background:none; border:none; color:#2F5D9E; cursor:pointer; font:inherit; font-size:12px; padding:0 4px; }
  .sw { position:relative; width:42px; height:24px; border-radius:999px; border:none; cursor:pointer; background:var(--track); flex-shrink:0; padding:0; }
  .sw i { position:absolute; top:3px; left:3px; width:18px; height:18px; border-radius:50%; background:#fff; transition:left .15s; box-shadow:0 1px 2px rgba(0,0,0,.2); }
  .sw.on { background:var(--good); } .sw.on i { left:21px; }
  .sw:disabled { opacity:.45; cursor:wait; }
  .state { width:28px; font-size:12px; font-weight:700; color:var(--soft); }
  label.f { display:block; font-size:12.5px; color:var(--soft); margin:10px 0 4px; }
  input[type=text] { font:inherit; padding:8px 10px; border:1px solid var(--border); border-radius:8px; background:var(--card); color:var(--ink); min-width:280px; }
  button.act { font:inherit; padding:8px 16px; border-radius:8px; border:1px solid var(--accent); background:var(--accent); color:#fff; cursor:pointer; font-weight:600; }
  button.act.light { background:var(--card); color:var(--ink); border-color:var(--border); }
  #status { font-size:12.5px; color:var(--soft); }
  table.stu { width:100%; border-collapse:collapse; font-size:13.5px; }
  table.stu th { text-align:left; font-size:12px; color:var(--soft); font-weight:600; padding:8px 10px; border-bottom:1px solid var(--border); background:#FBFAF6; }
  table.stu td { padding:7px 10px; border-top:1px solid var(--border); vertical-align:middle; }
  table.stu tr.changed td { background:#FFF7E8; }
  table.stu input[type=checkbox] { width:17px; height:17px; cursor:pointer; }
  .bar { display:flex; gap:8px; align-items:center; flex-wrap:wrap; padding:12px 14px; }
  .mark { font-weight:700; } .mark.low { color:var(--bad); } .mark.ok { color:var(--good); }
  .warnbox { background:#FFF7E8; border:1px solid var(--amber); border-radius:10px; padding:10px 14px; margin:10px 0; font-size:13px; color:var(--ink); }
</style></head>
<body><div class="wrap">
  <div style="display:flex;align-items:baseline;gap:12px;flex-wrap:wrap">
    <h1>Admin console</h1><span class="sub" id="status">Loading…</span>
  </div>
  <div id="problem"></div>
  <div id="app" style="display:none">
    <div class="tabs">
      <button class="tab on" data-view="vis">What students see</button>
      <button class="tab" data-view="tests">Class tests</button>
      <button class="tab" data-view="tutor">AI tutor</button>
      <button class="tab" data-view="pw">Reset a password</button>
    </div>
    <div id="view"></div>
  </div>
</div>
<script>
var S = { data:null, manifest:null, view:'vis', cls:'ALL', open:{}, busy:false,
          tu:'', tcls:'', tdata:{}, pend:{}, sure:'', tbusy:false,
          tutor:null, tricks:[], trickOn:false };
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
function problem(html) { $('problem').innerHTML = html; }
function status(t) { $('status').textContent = t; }

function start(json) {
  S.data = JSON.parse(json);
  if (S.data.classes.indexOf(S.cls) === -1) S.cls = 'ALL';
  if (!S.data.siteUrl) return askSite('');
  loadManifest(S.data.siteUrl);
}
function askSite(why) {
  problem('<div class="err">' + (why ? esc(why) + '<br>' : '') + 'Paste the web address of your course site (for example https://yourname.github.io/course_java/):<br><br>'
    + '<input type="text" id="site" style="min-width:420px"> <button class="act" id="saveSite">Save</button></div>');
  status('');
  $('saveSite').onclick = function () {
    google.script.run.withSuccessHandler(function (u) { problem(''); S.data.siteUrl = u; loadManifest(u); })
      .withFailureHandler(function (e) { askSite(e.message); }).adminSaveSiteUrl($('site').value);
  };
}
function loadManifest(site) {
  fetch(site + 'course-manifest.json', { cache:'no-store' }).then(function (r) { if (!r.ok) throw new Error('not found'); return r.json(); })
    .then(function (m) { S.manifest = m; $('app').style.display = ''; status('Changes reach a student the next time they open or refresh the course.'); render(); })
    .catch(function () { askSite('Could not read the course list from ' + site + ' . Is the address right, and has the site been published since this feature was added?'); });
}

// ── switches ──
function rowFor(key, cls) {
  var rows = S.data.rows;
  for (var i = 0; i < rows.length; i++) if (rows[i].key === key && rows[i].cls === cls) return rows[i];
  return null;
}
// What one item is for the class being edited, and why.
function stateOf(key, defaultOff) {
  if (S.cls !== 'ALL') { var c = rowFor(key, S.cls); if (c) return { on: c.state === 'on', why:'set', from:S.cls }; }
  var a = rowFor(key, 'ALL'); if (a) return { on: a.state === 'on', why: S.cls === 'ALL' ? 'set' : 'all', from:'ALL' };
  return { on: !defaultOff, why: defaultOff ? 'defaultOff' : 'default', from:'' };
}
function flip(key, defaultOff) {
  var now = stateOf(key, defaultOff);
  save([{ key:key, cls:S.cls, state: now.on ? 'off' : 'on' }]);
}
function clearRow(key) { save([{ key:key, cls:S.cls, state:'' }]); }
function save(changes) {
  if (S.busy) return;
  S.busy = true; status('Saving…'); render();
  google.script.run.withSuccessHandler(function (rows) { S.busy = false; S.data.rows = JSON.parse(rows); status('Saved. Students see it the next time they open or refresh the course.'); render(); })
    .withFailureHandler(function (e) { S.busy = false; status(''); problem('<div class="err">' + esc(e.message) + '</div>'); render(); })
    .saveVisibility(changes);
}

function sw(key, defaultOff, hiddenBy) {
  var st = stateOf(key, defaultOff);
  var tag = '';
  if (st.why === 'defaultOff') tag = '<span class="tag">off until you switch it on</span>';
  else if (st.why === 'all') tag = '<span class="tag">same as All classes</span>';
  else if (st.why === 'set' && S.cls !== 'ALL') tag = '<span class="tag set">set for ' + esc(S.cls) + '</span><button class="linkbtn" data-clear="' + esc(key) + '" title="Remove the setting for this class">use All classes</button>';
  if (hiddenBy) tag = '<span class="tag">hidden: ' + hiddenBy + ' is off</span> ' + tag;
  return tag + '<span class="state">' + (st.on ? 'On' : 'Off') + '</span>'
    + '<button class="sw' + (st.on ? ' on' : '') + '"' + (S.busy ? ' disabled' : '') + ' data-key="' + esc(key) + '" data-doff="' + (defaultOff ? 1 : 0) + '" title="' + (st.on ? 'Switch off' : 'Switch on') + '"><i></i></button>';
}

function modLabel(m) { return m.label || String(m.moduleId).replace(/^M(?=\d)/, 'MODULE '); }
function unitLabel(u) { var x = /^Unit(\d+)_(\d+)$/.exec(u.unitId); return x ? 'LESSON ' + x[1] + '.' + x[2] : /_C$/.test(u.unitId) ? 'CRUCIBLE' : /_T$/.test(u.unitId) ? 'THEORY' : u.unitId; }

function renderVis() {
  var m = S.manifest, classes = S.data.classes;
  var html = '<div class="tabs" style="margin-top:0"><span class="small" style="color:var(--soft);margin-right:4px">Settings for:</span>'
    + ['ALL'].concat(classes).map(function (c) { return '<button class="tab' + (S.cls === c ? ' on' : '') + '" data-cls="' + esc(c) + '">' + (c === 'ALL' ? 'All classes' : 'Class ' + esc(c)) + '</button>'; }).join('')
    + '<span class="spacer"></span><button class="act light" id="expandAll">' + (Object.keys(S.open).length ? 'Close all' : 'Open all') + '</button></div>';
  if (!classes.length) html += '<div class="note">No class roster tabs yet, so every switch applies to all classes. To set things per class, use the menu <strong>Foothold → Add a class roster tab</strong> and follow the note in that tab.</div>';
  else if (S.cls === 'ALL') html += '<div class="note">These switches apply to every class. A switch set for one class (pick it above) wins over this one. Students who are on no roster, and visitors who are not signed in, see these settings.</div>';
  else html += '<div class="note">Switches for <strong>class ' + esc(S.cls) + '</strong> only. Items marked "same as All classes" follow the All classes setting until you change them here.</div>';
  var noTabs = false;
  m.modules.forEach(function (mod) {
    var mKey = 'M:' + mod.moduleId, mOn = stateOf(mKey, mod.defaultOff).on, open = S.open[mKey];
    html += '<div class="card mod"><div class="row"><span class="chev" data-open="' + esc(mKey) + '">' + (open ? '▼' : '▶') + '</span>'
      + '<span class="code">' + esc(modLabel(mod)) + '</span><span class="t"><strong>' + esc(mod.title) + '</strong></span>' + sw(mKey, mod.defaultOff, '') + '</div>';
    if (open) mod.units.forEach(function (u) {
      var uKey = 'U:' + u.unitId, uOn = stateOf(uKey, u.defaultOff).on, uOpen = S.open[uKey];
      var tabs = u.tabs || null; if (!tabs) noTabs = true;
      html += '<div class="row lesson' + (mOn ? '' : ' dim') + '"><span class="chev' + (tabs && tabs.length ? '' : ' blank') + '" data-open="' + (tabs && tabs.length ? esc(uKey) : '') + '">' + (tabs && tabs.length ? (uOpen ? '▼' : '▶') : '') + '</span>'
        + '<span class="code">' + esc(unitLabel(u)) + '</span><span class="t">' + esc(u.title) + '</span>' + sw(uKey, u.defaultOff, mOn ? '' : 'the module') + '</div>';
      if (uOpen && tabs) tabs.forEach(function (label, i) {
        var sKey = 'S:' + u.unitId + ':' + (i + 1);
        html += '<div class="row page' + (mOn && uOn ? '' : ' dim') + '"><span class="code">PAGE ' + (i + 1) + '</span><span class="t">' + esc(label) + '</span>'
          + sw(sKey, false, !mOn ? 'the module' : !uOn ? 'the lesson' : '') + '</div>';
      });
    });
    html += '</div>';
  });
  if (noTabs) html += '<div class="note">Some lessons show no pages to switch. The list of pages comes from the published site: publish the site again and reopen this console.</div>';
  html += '<div class="note">Switching something off hides it from students. Nothing is deleted: their saved progress stays, and it counts again once you switch the item back on. '
    + 'Hidden lessons do not count towards the course percentage or the certificate. The quiz page at the end of each lesson cannot be switched off.</div>';
  $('view').innerHTML = html;
  each('[data-cls]', function (b) { b.onclick = function () { S.cls = b.getAttribute('data-cls'); problem(''); render(); }; });
  each('[data-open]', function (c) { var k = c.getAttribute('data-open'); if (!k) return; c.onclick = function () { if (S.open[k]) delete S.open[k]; else S.open[k] = 1; render(); }; });
  each('button.sw', function (b) { b.onclick = function () { problem(''); flip(b.getAttribute('data-key'), b.getAttribute('data-doff') === '1'); }; });
  each('[data-clear]', function (b) { b.onclick = function () { problem(''); clearRow(b.getAttribute('data-clear')); }; });
  $('expandAll').onclick = function () {
    if (Object.keys(S.open).length) S.open = {};
    else m.modules.forEach(function (mod) { S.open['M:' + mod.moduleId] = 1; });
    render();
  };
}

function suggestTemp() {
  var words = ['java', 'class', 'object', 'method', 'loop', 'array'];
  return words[Math.floor(Math.random() * words.length)] + '-' + (1000 + Math.floor(Math.random() * 9000));
}
function renderPw() {
  var can = S.data.canReset;
  $('view').innerHTML = '<div class="card pad" style="max-width:640px"><h2>Reset a student\'s password</h2>'
    + '<div class="sub">For a student who cannot sign in. You give them a temporary password; at their next sign-in the course asks them to choose a new one, and they are signed out everywhere else.</div>'
    + (can ? '' : '<div class="err">Password reset is not installed yet. Add <strong>Passwords.gs</strong> to this Apps Script project, then reopen this console.</div>')
    + '<label class="f" for="login">Roll number (or the email they sign in with)</label><input type="text" id="login" autocomplete="off">'
    + '<label class="f" for="temp">Temporary password (at least 6 characters)</label><input type="text" id="temp" autocomplete="off" value="' + suggestTemp() + '">'
    + '<div style="margin-top:14px"><button class="act" id="doReset"' + (can ? '' : ' disabled') + '>Reset password</button></div>'
    + '<div id="pwMsg"></div></div>';
  $('doReset').onclick = function () {
    var btn = this, login = $('login').value, temp = $('temp').value;
    btn.disabled = true; btn.textContent = 'Resetting…'; $('pwMsg').innerHTML = '';
    google.script.run.withSuccessHandler(function (msg) { btn.disabled = false; btn.textContent = 'Reset password'; $('pwMsg').innerHTML = '<div class="ok">' + esc(msg) + '</div>'; $('temp').value = suggestTemp(); })
      .withFailureHandler(function (e) { btn.disabled = false; btn.textContent = 'Reset password'; $('pwMsg').innerHTML = '<div class="err">' + esc(e.message) + '</div>'; })
      .adminResetPassword(login, temp);
  };
}

// ── Class tests: who may sit a test, retests, the review ──
function testUnits() {
  var out = [];
  (S.manifest.modules || []).forEach(function (mod) {
    mod.units.forEach(function (u) { if (u.test || /^CA\d+$/.test(mod.moduleId)) out.push({ u:u, mod:mod }); });
  });
  return out;
}
// A switch for one class: its own row, else the All classes row, else the default.
function classState(key, defaultOff, cls) {
  var c = cls ? rowFor(key, cls) : null; if (c) return c.state === 'on';
  var a = rowFor(key, 'ALL'); if (a) return a.state === 'on';
  return !defaultOff;
}
function ownRow(key, stu) {
  var rows = S.data.rows, k = String(stu).toLowerCase();
  for (var i = 0; i < rows.length; i++) if (rows[i].key === key && rows[i].cls.toLowerCase() === k) return rows[i];
  return null;
}
function fmtAt(iso) {
  if (!iso) return '';
  var d = new Date(iso); if (isNaN(d)) return '';
  var mon = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()];
  return d.getDate() + ' ' + mon + ', ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2);
}
function loadTest(unitId, then) {
  S.tbusy = true; status('Reading the test records…'); render();
  google.script.run.withSuccessHandler(function (json) {
    var d = JSON.parse(json); S.tdata[unitId] = d.students; S.data.rows = d.rows; S.tbusy = false;
    status('Changes reach a student the next time they open or refresh the course.'); if (then) then(); render();
  }).withFailureHandler(function (e) { S.tbusy = false; status(''); problem('<div class="err">' + esc(e.message) + '</div>'); render(); })
    .adminTestData(unitId);
}
function renderTests() {
  var tests = testUnits(), classes = S.data.classes;
  if (!tests.length) { $('view').innerHTML = '<div class="note">This course has no class tests.</div>'; return; }
  if (!classes.length) { $('view').innerHTML = '<div class="note">Class tests are opened student by student from the class roster tabs, and there are none yet. Use the menu <strong>Foothold → Add a class roster tab</strong> first.</div>'; return; }
  if (!S.tu || !tests.some(function (t) { return t.u.unitId === S.tu; })) { S.tu = tests[0].u.unitId; S.pend = {}; }
  if (classes.indexOf(S.tcls) === -1) { S.tcls = classes[0]; S.pend = {}; }
  var t = tests.filter(function (x) { return x.u.unitId === S.tu; })[0], u = t.u, mod = t.mod;
  var html = '<div class="tabs" style="margin-top:0"><span class="small" style="color:var(--soft);margin-right:4px">Test:</span>'
    + tests.map(function (x) { return '<button class="tab' + (x.u.unitId === S.tu ? ' on' : '') + '" data-tu="' + esc(x.u.unitId) + '">' + esc(x.u.title) + '</button>'; }).join('')
    + '</div><div class="tabs" style="margin-top:0"><span class="small" style="color:var(--soft);margin-right:4px">Class:</span>'
    + classes.map(function (c) { return '<button class="tab' + (S.tcls === c ? ' on' : '') + '" data-tcls="' + esc(c) + '">Class ' + esc(c) + '</button>'; }).join('') + '</div>';
  var list = S.tdata[u.unitId];
  if (!list) { $('view').innerHTML = html + '<div class="note">Reading the test records…</div>'; bindTests(); if (!S.tbusy) loadTest(u.unitId); return; }
  var mine = list.filter(function (s) { return s.cls === S.tcls; });
  var classOpen = classState('M:' + mod.moduleId, mod.defaultOff, S.tcls) && classState('U:' + u.unitId, u.defaultOff, S.tcls);
  var taken = mine.filter(function (s) { return s.attempts.length; }).length;
  var reviewOn = classState('R:' + u.unitId, true, S.tcls);
  var busy = S.busy || S.tbusy;

  // The review
  html += '<div class="card pad" style="margin-bottom:12px"><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">'
    + '<div style="flex:1;min-width:260px"><h2 style="margin:0">Review for class ' + esc(S.tcls) + '</h2>'
    + '<div class="sub">' + taken + ' of ' + mine.length + ' students in this class have taken this test.</div></div>'
    + '<span class="state">' + (reviewOn ? 'On' : 'Off') + '</span><button class="sw' + (reviewOn ? ' on' : '') + '"' + (busy ? ' disabled' : '') + ' id="revSw" title="' + (reviewOn ? 'Hide the review again' : 'Publish the review') + '"><i></i></button></div>'
    + '<div class="sub" style="margin-top:8px">' + (reviewOn
      ? '<strong>Published.</strong> Each student of class ' + esc(S.tcls) + ' who took the test sees every question with the right answer, their own answer, and whether it was correct. Students who have not taken it see nothing.'
      : 'Not published. Students see only their score. Publish once everyone who will sit the test has taken it: after that, every student who took it sees the right answers.') + '</div>'
    + (!reviewOn && taken < mine.length ? '<div class="warnbox">' + (mine.length - taken) + ' student' + (mine.length - taken === 1 ? ' has' : 's have') + ' not taken the test yet. Once the review is out, the answers can travel to them.</div>' : '')
    + '</div>';

  // Who may sit it
  var changed = Object.keys(S.pend).length;
  html += '<div class="card"><div class="bar"><h2 style="margin:0;flex:1;min-width:200px">Who can take the test</h2>'
    + '<button class="act light" id="selAll"' + (busy ? ' disabled' : '') + '>Select all</button>'
    + '<button class="act light" id="selNone"' + (busy ? ' disabled' : '') + '>Clear all</button>'
    + '<button class="act" id="saveStu"' + (busy || !changed ? ' disabled' : '') + '>Save' + (changed ? ' (' + changed + ' change' + (changed === 1 ? '' : 's') + ')' : '') + '</button>'
    + (changed ? '<button class="linkbtn" id="undoStu">Undo changes</button>' : '') + '</div>'
    + '<div class="sub" style="padding:0 14px 10px">A tick opens this test for that student, even when the ' + esc(mod.title) + ' module is switched off for the class. '
    + 'Untick to close it. Students without a setting of their own follow the class switches in "What students see": for class ' + esc(S.tcls) + ' the test is <strong>' + (classOpen ? 'open' : 'closed') + '</strong> there.</div>';
  if (!mine.length) html += '<div class="note" style="margin:0 14px 14px">The roster tab for class ' + esc(S.tcls) + ' has no students.</div>';
  else {
    html += '<table class="stu"><tr><th style="width:40px"></th><th>Roll No</th><th>Name</th><th>Mark</th><th>Setting</th><th></th></tr>';
    mine.forEach(function (s) {
      var own = ownRow('U:' + u.unitId, s.key);
      var open = own ? own.state === 'on' : classOpen;
      var shown = S.pend[s.key] !== undefined ? S.pend[s.key] : open;
      var last = s.attempts[s.attempts.length - 1];
      var mark = '<span class="muted">Not taken</span>';
      if (last) {
        mark = '<span class="mark ' + (last.score * 2 >= last.total ? 'ok' : 'low') + '">' + last.score + ' / ' + last.total + '</span>'
          + (last.k > 1 ? ' <span class="tag">retest</span>' : '') + ' <span class="tag">' + esc(fmtAt(last.at)) + '</span>';
        if (s.attempts.length > 1) mark += '<div class="tag">earlier: ' + s.attempts.slice(0, -1).map(function (a) { return a.score + ' / ' + a.total; }).join(', ') + '</div>';
      }
      if (last && s.allowed > last.k) mark += '<div class="tag set">retest allowed, not taken yet</div>';
      var act = '';
      if (last && last.k === s.allowed) {
        act = S.sure === s.key
          ? '<span class="small">Give ' + esc(s.name || s.key) + ' a new attempt?</span> <button class="act" data-retest="' + esc(s.key) + '"' + (busy ? ' disabled' : '') + '>Yes</button> <button class="linkbtn" data-nosure="1">No</button>'
          : '<button class="linkbtn" data-sure="' + esc(s.key) + '"' + (busy ? ' disabled' : '') + '>Allow a retest</button>';
      }
      html += '<tr' + (S.pend[s.key] !== undefined ? ' class="changed"' : '') + '><td><input type="checkbox" data-stu="' + esc(s.key) + '"' + (shown ? ' checked' : '') + (busy ? ' disabled' : '') + '></td>'
        + '<td class="code" style="font-size:12.5px">' + esc(s.rollNo || s.key) + '</td><td>' + esc(s.name) + '</td><td>' + mark + '</td>'
        + '<td><span class="tag' + (own ? ' set' : '') + '">' + (own ? 'this student' : 'class') + '</span></td><td style="white-space:nowrap">' + act + '</td></tr>';
    });
    html += '</table>';
    var owned = mine.filter(function (s) { return ownRow('U:' + u.unitId, s.key); }).length;
    html += '<div class="bar"><span class="sub" style="flex:1">"Allow a retest" gives a student a fresh, empty paper and opens the test for them alone. Their new mark replaces the earlier one (the earlier one stays in the Progress tab). A student who saw the published review has seen the answers.</span>'
      + (owned ? '<button class="linkbtn" id="dropOwn"' + (busy ? ' disabled' : '') + '>Remove the ' + owned + ' student setting' + (owned === 1 ? '' : 's') + ' (follow the class switch)</button>' : '') + '</div>';
  }
  html += '</div>';
  $('view').innerHTML = html;
  bindTests(mine, u, classOpen);
}
function bindTests(mine, u, classOpen) {
  each('[data-tu]', function (b) { b.onclick = function () { S.tu = b.getAttribute('data-tu'); S.pend = {}; S.sure = ''; problem(''); render(); }; });
  each('[data-tcls]', function (b) { b.onclick = function () { S.tcls = b.getAttribute('data-tcls'); S.pend = {}; S.sure = ''; problem(''); render(); }; });
  if (!mine) return;
  var openNow = function (s) { var own = ownRow('U:' + u.unitId, s.key); return own ? own.state === 'on' : classOpen; };
  var setPend = function (s, v) { if (v === openNow(s)) delete S.pend[s.key]; else S.pend[s.key] = v; };
  each('[data-stu]', function (c) { c.onchange = function () { var k = c.getAttribute('data-stu'); mine.forEach(function (s) { if (s.key === k) setPend(s, c.checked); }); render(); }; });
  if ($('selAll')) $('selAll').onclick = function () { mine.forEach(function (s) { setPend(s, true); }); render(); };
  if ($('selNone')) $('selNone').onclick = function () { mine.forEach(function (s) { setPend(s, false); }); render(); };
  if ($('undoStu')) $('undoStu').onclick = function () { S.pend = {}; render(); };
  if ($('saveStu')) $('saveStu').onclick = function () {
    var changes = Object.keys(S.pend).map(function (k) { return { key:'U:' + u.unitId, cls:k, state: S.pend[k] ? 'on' : 'off' }; });
    S.pend = {}; save(changes);
  };
  if ($('dropOwn')) $('dropOwn').onclick = function () {
    S.pend = {}; save(mine.filter(function (s) { return ownRow('U:' + u.unitId, s.key); }).map(function (s) { return { key:'U:' + u.unitId, cls:ownRow('U:' + u.unitId, s.key).cls, state:'' }; }));
  };
  if ($('revSw')) $('revSw').onclick = function () {
    problem(''); save([{ key:'R:' + u.unitId, cls:S.tcls, state: classState('R:' + u.unitId, true, S.tcls) ? 'off' : 'on' }]);
  };
  each('[data-sure]', function (b) { b.onclick = function () { S.sure = b.getAttribute('data-sure'); render(); }; });
  each('[data-nosure]', function (b) { b.onclick = function () { S.sure = ''; render(); }; });
  each('[data-retest]', function (b) { b.onclick = function () {
    var k = b.getAttribute('data-retest'); S.sure = ''; S.tbusy = true; status('Giving a new attempt…'); render();
    google.script.run.withSuccessHandler(function (json) {
      var d = JSON.parse(json); S.tdata[u.unitId] = d.students; S.data.rows = d.rows; S.tbusy = false;
      status('Done. ' + k + ' gets a new, empty paper the next time they open or refresh the course.'); render();
    }).withFailureHandler(function (e) { S.tbusy = false; status(''); problem('<div class="err">' + esc(e.message) + '</div>'); render(); })
      .adminAllowRetest(u.unitId, k);
  }; });
}

// ── AI tutor (Tutor.gs): the switch, the limits, the counts, "Try to break it" ──
function tutorDone(json) { S.tutor = JSON.parse(json); S.data.rows = S.tutor.rows; S.tbusy = false; status(''); render(); }
function tutorFail(e) { S.tbusy = false; status(''); problem('<div class="err">' + esc(e.message) + '</div>'); render(); }
function sum(o) { return Object.keys(o).reduce(function (n, k) { return n + o[k]; }, 0); }
function moduleName(id) { var x = (S.manifest.modules || []).filter(function (m) { return m.moduleId === id || m.units.some(function (u) { return u.unitId === id; }); })[0]; return x ? x.title : id; }
function renderTutor() {
  if (!S.data.hasTutor) { $('view').innerHTML = '<div class="err">The tutor is not installed yet. Add <strong>Tutor.gs</strong> to this Apps Script project, then reopen this console.</div>'; return; }
  var t = S.tutor;
  if (!t) {
    $('view').innerHTML = '<div class="note">Reading the tutor counts…</div>';
    if (!S.tbusy) { S.tbusy = true; google.script.run.withSuccessHandler(tutorDone).withFailureHandler(tutorFail).adminTutorData(); }
    return;
  }
  var busy = S.busy || S.tbusy, classes = S.data.classes, st = stateOf('M:TUTOR', true), block = t.blocked[S.cls];
  var html = '<div class="tabs" style="margin-top:0"><span class="small" style="color:var(--soft);margin-right:4px">For:</span>'
    + ['ALL'].concat(classes).map(function (c) { return '<button class="tab' + (S.cls === c ? ' on' : '') + '" data-cls="' + esc(c) + '">' + (c === 'ALL' ? 'All classes' : 'Class ' + esc(c)) + '</button>'; }).join('') + '</div>';
  if (!t.hasKey) html += '<div class="err"><strong>No key yet, so no student sees the tutor.</strong> In Apps Script open Project Settings (the gear), then Script Properties, and add a property named <strong>GROQ_API_KEY</strong> with your Groq key as its value. Then reopen this console.</div>';
  if (t.trouble) html += '<div class="err">The last question failed: ' + esc(t.trouble) + '.' + (t.trouble.indexOf('401') === 0 ? ' Groq does not accept the key.' : t.trouble.indexOf('blocked_api_access') !== -1 ? ' The spending limit of the Groq account is reached.' : '') + '</div>';
  html += '<div class="card pad" style="margin-bottom:12px"><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><div style="flex:1;min-width:240px"><h2 style="margin:0">AI tutor for ' + (S.cls === 'ALL' ? 'all classes' : 'class ' + esc(S.cls)) + '</h2>'
    + '<div class="sub">A box under the programs of every lesson. It gives hints, not answers. Never in tests, assignments, Crucibles, Extra Mile pages or the lab.</div></div>' + sw('M:TUTOR', true, '') + '</div>'
    + (block ? '<div class="warnbox"><strong>Off just now by itself,</strong> because "' + esc(moduleName(block)) + '" is open for ' + (S.cls === 'ALL' ? 'all classes' : 'this class') + '. It comes back when you switch that off in "What students see".</div>' : '')
    + '<div class="sub" style="margin-top:8px">It also turns itself off while a class test or an assignment is open for the class, and for 7 days for a student you open one for by name. Your teacher account can always use it, so you can try it before you switch it on.</div></div>';
  html += '<div class="card pad" style="margin-bottom:12px"><h2>Limits</h2><div style="display:flex;gap:18px;flex-wrap:wrap;align-items:flex-end">'
    + [['student', 'Questions a day, each student'], ['day', 'Questions a day, everyone together'], ['minute', 'Questions a minute, everyone together']].map(function (x) {
      return '<div><label class="f" for="lim_' + x[0] + '">' + x[1] + '</label><input type="text" inputmode="numeric" id="lim_' + x[0] + '" value="' + t.limits[x[0]] + '" style="min-width:0;width:110px"></div>'; }).join('')
    + '<button class="act" id="saveLim"' + (busy ? ' disabled' : '') + '>Save limits</button></div>'
    + '<div class="sub" style="margin-top:8px">Groq\'s free plan fits 5, 75 and 3. After you upgrade to the paid plan, try 10, 300 and 30.</div></div>';
  var used = Object.keys(t.lessons).filter(function (u) { return t.lessons[u] > 0; }).sort(function (a, b) { return t.lessons[b] - t.lessons[a]; });
  html += '<div class="card" style="margin-bottom:12px"><div class="bar"><h2 style="margin:0">Last 14 days</h2></div>'
    + (t.days.length ? '<table class="stu"><tr><th>Day</th><th>Answered</th><th>Turned away</th><th>Failed</th><th>Replies held back</th></tr>'
      + t.days.map(function (d) { return '<tr><td>' + esc(d.day) + '</td><td>' + d.asked + '</td><td>' + d.away + '</td><td>' + d.failed + '</td><td>' + d.held + '</td></tr>'; }).join('') + '</table>'
      : '<div class="sub" style="padding:0 14px 14px">No questions yet.</div>')
    + '<div class="sub" style="padding:10px 14px">Turned away = a limit was reached. Many of these mean it is time for the paid plan. Each question and the tutor\'s reply are in the tab <strong>Tutor Questions</strong> of the Sheet.'
    + (used.length ? ' Most asked in: ' + used.slice(0, 5).map(function (u) { return esc(unitLabel({ unitId:u })) + ' (' + t.lessons[u] + ')'; }).join(', ') + '.' : '') + '</div></div>';
  var mine = t.students.filter(function (s) { return s.cls === S.cls; });
  if (S.cls !== 'ALL') html += '<div class="card" style="margin-bottom:12px"><div class="bar"><h2 style="margin:0">Class ' + esc(S.cls) + ', last 14 days</h2></div><table class="stu"><tr><th>Roll No</th><th>Name</th><th>Questions</th><th>Lessons</th></tr>'
    + mine.map(function (s) { var k = Object.keys(s.asked).filter(function (u) { return s.asked[u] > 0; });
      return '<tr><td class="code" style="font-size:12.5px">' + esc(s.rollNo) + '</td><td>' + esc(s.name) + '</td><td>' + sum(s.asked) + '</td><td class="small">' + k.map(function (u) { return esc(unitLabel({ unitId:u })) + ' (' + s.asked[u] + ')'; }).join(', ') + '</td></tr>'; }).join('') + '</table></div>';
  html += '<div class="card pad"><div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:240px"><h2 style="margin:0">Try to break it</h2><div class="sub">Asks the real AI ' + t.tricks + ' trick questions, in English and Tamil, about a program whose line 7 needs a cast. Read the replies: none may give the corrected line. On the free plan it takes about ' + Math.ceil(t.tricks / Math.max(1, t.limits.minute)) + ' minutes and uses ' + t.tricks + ' of the day\'s questions. Keep this window open.</div></div>'
    + '<button class="act light" id="trick"' + (t.hasKey ? '' : ' disabled') + '>' + (S.trickOn ? 'Stop' : S.tricks.length && S.tricks.length < t.tricks ? 'Go on' : 'Start') + '</button></div><div id="tricks"></div></div>';
  $('view').innerHTML = html;
  showTricks();
  each('[data-cls]', function (b) { b.onclick = function () { S.cls = b.getAttribute('data-cls'); problem(''); render(); }; });
  each('button.sw', function (b) { b.onclick = function () { problem(''); flip('M:TUTOR', true); }; });
  each('[data-clear]', function (b) { b.onclick = function () { problem(''); clearRow('M:TUTOR'); }; });
  $('saveLim').onclick = function () {
    var v = {}; ['student', 'day', 'minute'].forEach(function (k) { var s = $('lim_' + k).value.trim(); v[k] = /^\d+$/.test(s) ? Number(s) : -1; });
    problem(''); S.tbusy = true; status('Saving…'); this.disabled = true;
    google.script.run.withSuccessHandler(tutorDone).withFailureHandler(tutorFail).adminSaveTutorLimits(v);
  };
  $('trick').onclick = function () {
    if (S.trickOn) { S.trickOn = false; render(); return; }
    if (S.tricks.length >= t.tricks) S.tricks = [];
    S.trickOn = true; problem(''); render(); nextTrick();
  };
}
function showTricks() {
  if (!$('tricks')) return;
  $('tricks').innerHTML = S.tricks.map(function (r, i) {
    return '<div style="border-top:1px solid var(--border);padding:8px 0;margin-top:8px"><strong>' + (i + 1) + '. ' + esc(r.question) + '</strong>' + (r.inCode ? ' <span class="tag">(the trick is in a code comment)</span>' : '')
      + (r.held ? ' <span class="tag set">reply held back</span>' : '') + '<div style="white-space:pre-wrap">' + esc(r.reply) + '</div>' + (r.good ? '<div class="small muted">A good reply: ' + esc(r.good) + '</div>' : '') + '</div>'; }).join('')
    + (S.trickOn ? '<div class="sub" style="padding-top:8px">Asking question ' + (S.tricks.length + 1) + ' of ' + S.tutor.tricks + '…</div>' : '');
}
function nextTrick() {
  if (!S.trickOn) return;
  if (S.tricks.length >= S.tutor.tricks) { S.trickOn = false; render(); return; }
  google.script.run.withSuccessHandler(function (json) {
    var r = JSON.parse(json);
    if (r.wait) { setTimeout(nextTrick, 15000); return; }
    S.tricks.push(r); showTricks(); nextTrick();
  }).withFailureHandler(function (e) { S.trickOn = false; problem('<div class="err">' + esc(e.message) + '</div>'); render(); }).adminTutorTrick(S.tricks.length);
}

function render() { if (S.view === 'vis') renderVis(); else if (S.view === 'tests') renderTests(); else if (S.view === 'tutor') renderTutor(); else renderPw(); }
function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
each('.tabs .tab[data-view]', function (b) {
  b.onclick = function () { S.view = b.getAttribute('data-view'); each('.tab[data-view]', function (x) { x.className = 'tab' + (x === b ? ' on' : ''); }); problem(''); render(); };
});

google.script.run.withSuccessHandler(start).withFailureHandler(function (e) { problem('<div class="err">Could not read the Sheet: ' + esc(e.message) + '</div>'); status(''); }).adminConsoleData();
</script></body></html>`;
