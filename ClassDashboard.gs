// ============================================================
//  CLASSDASHBOARD.GS — the teacher's view of each class.
//
//  Where this goes: the SAME Apps Script project as Code.gs (the one bound to
//  the course Sheet), next to Roster.gs and Admin.gs. Replace the whole file,
//  save, then reload the Sheet. The Foothold menu then has:
//    Open class dashboard                    the dashboard, one class at a time
//    Update the class analytics tabs now     rewrites the "Analytics <class>"
//                                            and "Programs <class>" tabs
//    Keep the class analytics tabs updated   the same, by itself every hour
//
//  Who is in which class comes from the "Roster <class>" tabs (Roster.gs).
//  Anyone on no roster (self-registered, school students, the public) is
//  "Not in a class" and is left out unless you pick that group.
//  A lesson or page you switched off for a class (Admin console) does not
//  count against that class.
//
//  Nothing here is public: it runs only for people who can open the Sheet.
//  Teacher accounts (Students tab, Role = Teacher) are left out.
//  It reads Students, Progress, Events, Visibility and the roster tabs. It
//  writes only the "Analytics ..." and "Programs ..." tabs, and "Export to
//  Excel" writes a separate workbook in your Drive (Foothold analytics export).
//
//  Students are always listed in attendance order: by register number.
//
//  The list of lessons and programs, with a short description of each, comes
//  from the course site itself (course-manifest.json, rebuilt on every
//  publish), so the dashboard always matches what students see.
//
//  What the site records about each program (src/kit/CodeExercise.jsx):
//  active seconds, failed checks, runs, hints opened, whether the solution
//  was opened, error types and the last failed test, both when it is solved
//  and when a student leaves it unsolved ("program_attempt" events).
//
//  Class tests (CA tests, src/kit/TestShell.jsx) have their own "Class tests"
//  tab: each student's mark (Progress record "<unitId>@test:<score>of<total>"),
//  the spread of marks, who has not sat it, and the questions answered wrong
//  most often (quiz_result events). Marks show even when the test is switched
//  off for the class again, and they are kept out of "Quiz, first try".
// ============================================================

// Adds the Foothold menu to the Sheet each time the Sheet is opened.
function onOpen() {
  const menu = SpreadsheetApp.getUi().createMenu('Foothold')
    .addItem('Open class dashboard', 'openClassDashboard')
    .addItem('Update the class analytics tabs now', 'refreshAnalyticsTabsFromMenu')
    .addItem('Keep the class analytics tabs updated (every hour)', 'installAnalyticsTrigger')
    .addSeparator()
    .addItem("Reset a student's password", 'menuResetPassword')   // Passwords.gs
    .addItem('Make a teacher account…', 'menuMakeTeacher')        // Passwords.gs
    .addItem('Remove teacher access…', 'menuRemoveTeacher')       // Passwords.gs
    .addItem('Admin console', 'openAdminConsole')            // Admin.gs
    .addItem('Add a class roster tab', 'addRosterTabFromMenu'); // Roster.gs
  if (typeof openLabDashboard === 'function') menu.addItem('Lab dashboard', 'openLabDashboard');   // LabDashboard.gs, only if the lab is used
  menu.addToUi();
  console.log("The Foothold menu is now in your Google Sheet. Go to the Sheet's browser tab "
    + '(reload it if the menu is not there) and choose  Foothold → Open class dashboard.');
}

// The page, with the shared calculations (fhAnalyse_, fhGroup_) put into it,
// so the screen and the Sheet tabs always count the same way.
function dashboardHtml_() {
  const shared = [fhAnalyse_, fhRegCmp_, fhSolved_, fhGroup_, fhReach_, fhEffort_].map(function (f) { return f.toString(); }).join('\n\n');
  return CLASS_DASHBOARD_HTML.replace('/*FH_SHARED*/', function () { return shared; });
}

// The menu item: the Sheet is already in front of the teacher, so just open it.
function openClassDashboard() {
  const html = HtmlService.createHtmlOutput(dashboardHtml_()).setWidth(1360).setHeight(820);
  SpreadsheetApp.getUi().showModalDialog(html, 'Foothold — class dashboard');
}

// For pressing Run in the Apps Script editor. Google always shows the dashboard
// inside the SHEET's browser tab, never in the editor, so this also says where
// to look: a message in the editor's log and a pop-up note on the Sheet.
function showClassDashboard() {
  const where = "👉 Switch to your Google Sheet's browser tab: the class dashboard is open there, not in this editor. "
    + 'Next time, open it straight from the Sheet: menu  Foothold → Open class dashboard.';
  try {
    openClassDashboard();
    SpreadsheetApp.getActiveSpreadsheet().toast('Your class dashboard is open. Next time use the menu Foothold → Open class dashboard.', 'Foothold', 15);
    console.log('✅ The class dashboard has opened. ' + where);
  } catch (e) {
    console.log('The dashboard opens inside your Google Sheet, and the Sheet is not open right now. '
      + 'Open the Sheet in another browser tab, reload it, and choose  Foothold → Open class dashboard.');
  }
}

function rowsOf(name) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  return sh ? sh.getDataRange().getValues().slice(1) : [];
}

// ------------------------------------------------------------
//  Reading the Sheet: everything condensed per student (the Events tab can
//  be long, so it is read once and boiled down here).
// ------------------------------------------------------------
const FH_ASKS_READ = 5000;   // lines of the Tutor Questions tab the dashboard reads
function fhRaw_() {
  const idOf = function (v) { return String(v == null ? '' : v).trim().toLowerCase(); };
  const iso = function (v) { try { return v ? new Date(v).toISOString() : ''; } catch (e) { return ''; } };
  const z = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'Z');   // e.g. +0530
  const tzOff = (z.charAt(0) === '-' ? -1 : 1) * (Number(z.slice(1, 3)) * 60 + Number(z.slice(3, 5))) * 60000;
  const dayOf = function (s) { const t = new Date(s).getTime(); return isNaN(t) ? '' : new Date(t + tzOff).toISOString().slice(0, 10); };

  // Teacher accounts (Role = Teacher, Code.gs) are left out of everything here.
  const teachers = typeof teacherLogins_ === 'function' ? teacherLogins_() : {};
  const students = rowsOf('Students')
    .filter(function (r) { return String(r[0]).trim() && !teachers[idOf(r[0])]; })
    .map(function (r) { return { id: idOf(r[0]), login: String(r[0]).trim(), name: String(r[2] || '').trim(), batch: String(r[3] || '').trim() }; });

  const progress = {};   // login -> { unitId or unit@ex:id : iso }
  rowsOf('Progress').forEach(function (r) {
    if (!r[0] || !r[2]) return;
    const u = idOf(r[0]);
    if (teachers[u]) return;
    (progress[u] = progress[u] || {})[String(r[2])] = iso(r[3]) || '1';
  });

  // Someone not signed in is an anonymous browser: "anon:" + the random id
  // the site keeps in that browser (AnonId column). One browser = one visitor.
  const WORK = { lesson_open: 1, lesson_time: 1, lesson_complete: 1, section_skip: 1, program_attempt: 1, challenge_stage_complete: 1, quiz_result: 1 };
  let eventsSite = '';
  const ev = {};
  rowsOf('Events').forEach(function (r) {
    const when = iso(r[0]), type = String(r[3]), unit = String(r[5] || ''), detail = String(r[6] || '');
    const anonId = idOf(r[1]);
    const user = idOf(r[2]) || (anonId && anonId !== 'unknown' ? 'anon:' + anonId : '');
    if (type === 'session_start' && /^https?:\/\//.test(detail) && !/localhost|127\.0\.0\.1/.test(detail)) eventsSite = detail;
    if (!user || teachers[user]) return;
    const u = ev[user] = ev[user] || { first: '', last: '', days: {}, time: {}, prog: {}, skips: {}, quiz: {}, solved: {}, work: false };
    if (when && (!u.first || when < u.first)) u.first = when;
    if (WORK[type]) u.work = true;
    // Anonymous work is saved only in the visitor's browser, so what they
    // solved is read from the events instead of the Progress tab.
    if ((type === 'challenge_stage_complete' || type === 'lesson_complete') && unit && !u.solved[unit]) u.solved[unit] = when || '1';
    if (when > u.last) u.last = when;
    const day = dayOf(when);
    if (day) u.days[day] = 1;
    let d = null;
    if (detail.charAt(0) === '{') { try { d = JSON.parse(detail); } catch (e) { d = null; } }
    if (type === 'lesson_time' && d && d.seconds > 0) {
      u.time[unit] = (u.time[unit] || 0) + Number(d.seconds);
    } else if (type === 'section_skip') {
      u.skips[unit] = (u.skips[unit] || 0) + 1;
    } else if ((type === 'challenge_stage_complete' || type === 'program_attempt') && d && unit.indexOf('@ex:') !== -1) {
      // s seconds, f failed checks, r runs, h hints, v solution opened,
      // e error types, lf last failed test, n visits that ended unsolved
      const p = u.prog[unit] = u.prog[unit] || { s: 0, f: 0, r: 0, h: 0, v: 0, e: {}, lf: '', n: 0 };
      const pass = type === 'challenge_stage_complete';
      p.f += pass ? Math.max(0, (Number(d.attempts) || 1) - 1) : (Number(d.checks) || 0);
      p.r += Number(d.runs) || 0;
      p.s += Number(d.secs) || 0;
      p.h = Math.max(p.h, Number(d.hints) || 0);
      if (d.solution) p.v = 1;
      (Array.isArray(d.errors) ? d.errors : []).forEach(function (x) { x = String(x).slice(0, 60); p.e[x] = (p.e[x] || 0) + 1; });
      if (!pass) { p.n += 1; if (d.lastFail) p.lf = String(d.lastFail).slice(0, 160); }
    } else if (type === 'quiz_result' && d && Number(d.total) > 0) {
      const res = { score: Number(d.score) || 0, total: Number(d.total), wrong: Array.isArray(d.wrong) ? d.wrong.slice(0, 50).map(Number) : [] };
      if (d.effort && typeof d.effort === 'object') res.effort = { label: d.effort.label, act: d.effort.act, away: d.effort.away, leaves: d.effort.leaves, lq: d.effort.lq, flags: d.effort.flags };   // CA assignments
      if (d.warn) res.warn = Number(d.warn) || 0;   // proctored tests (src/kit/proctor.js): warnings for leaving the page
      if (d.late) res.late = Number(d.late) || 0;   // marked in Tests.gs: minutes the answers arrived after the time ended
      if (d.closed) res.closed = true;              // ... and submitted for leaving again after the last warning
      const q = u.quiz[unit];
      if (!q) u.quiz[unit] = { first: res, last: res, best: res.score, n: 1 };
      else { q.n += 1; q.best = Math.max(q.best, res.score); q.last = res; }
    }
  });

  // Questions to the AI tutor (Tutor.gs, tab "Tutor Questions"), newest FH_ASKS_READ
  // lines: login -> [{ k: unit@ex:id, at, q: question, a: reply, held }]. The console's
  // own test questions and teachers' questions are left out. No tab yet: no questions.
  const asks = {};
  const askSh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Tutor Questions');
  const askLast = askSh ? askSh.getLastRow() : 0;
  const askFrom = Math.max(2, askLast - FH_ASKS_READ + 1);
  if (askLast >= 2) askSh.getRange(askFrom, 1, askLast - askFrom + 1, 8).getValues().forEach(function (r) {
    const u = idOf(r[1]);
    if (!u || u === '(test)' || teachers[u] || !r[3] || !r[4] || !String(r[5]).trim()) return;
    (asks[u] = asks[u] || []).push({ k: String(r[3]).trim() + '@ex:' + String(r[4]).trim(), at: iso(r[0]),
      q: String(r[5]).slice(0, 1000), a: String(r[6] || '').slice(0, 2000), held: /^held/.test(String(r[7] || '')) });
  });

  // Visitors who only looked at the front page are left out.
  Object.keys(ev).forEach(function (k) { if (k.indexOf('anon:') === 0 && !ev[k].work) delete ev[k]; });

  const saved = PropertiesService.getScriptProperties().getProperty('FOOTHOLD_SITE_URL') || '';
  return {
    now: new Date().toISOString(), tzOff: tzOff,
    sites: [eventsSite, saved].filter(function (s, i, a) { return s && a.indexOf(s) === i; }),
    students: students, progress: progress, ev: ev, asks: asks, asksCut: askFrom > 2 ? FH_ASKS_READ : 0,
    roster: (typeof rosterStudents === 'function' ? rosterStudents() : [])     // Roster.gs
      .filter(function (r) { return !teachers[idOf(r.rollNo)] && !teachers[idOf(r.otherLogin)]; }),
    classes: typeof rosterClasses === 'function' ? rosterClasses() : [],       // Roster.gs
    vis: typeof visibilityRows_ === 'function' ? visibilityRows_() : [],       // Admin.gs
  };
}

// The course's list of modules, lessons and programs, from the site.
function fhManifest_(sites) {
  for (let i = 0; i < sites.length; i++) {
    const site = sites[i].charAt(sites[i].length - 1) === '/' ? sites[i] : sites[i] + '/';
    try {
      const r = UrlFetchApp.fetch(site + 'course-manifest.json?t=' + Date.now(), { muteHttpExceptions: true, followRedirects: true });
      if (r.getResponseCode() !== 200) continue;
      const m = JSON.parse(r.getContentText());
      if (m && m.modules) return typeof testManifest_ === 'function' ? testManifest_(m) : m;   // Tests.gs: the questions of the tests kept there
    } catch (e) { /* try the next address */ }
  }
  return null;
}

function fhLoad_() {
  // A mark that Tests.gs could not write to the Progress tab is put there first.
  if (typeof testRepair_ === 'function') { try { testRepair_(); } catch (e) { console.error('testRepair_: ' + e); } }
  const raw = fhRaw_();
  return { raw: raw, manifest: fhManifest_(raw.sites) };
}

// Everything the dashboard page needs.
function classDashboardData() {
  return JSON.stringify(fhLoad_());
}

function saveSiteUrl(url) {
  url = String(url || '').trim();
  if (!/^https:\/\/.+/.test(url)) throw new Error('That does not look like a web address (it should start with https://).');
  if (url.charAt(url.length - 1) !== '/') url += '/';
  PropertiesService.getScriptProperties().setProperty('FOOTHOLD_SITE_URL', url);
  return url;
}

// ------------------------------------------------------------
//  The calculations. Plain JavaScript with no Apps Script calls: these two
//  functions also run inside the dashboard page (dashboardHtml_ copies them
//  in), so the screen and the Sheet tabs always agree.
// ------------------------------------------------------------

// raw (fhRaw_) + manifest -> one record per student, with the state of every
// program that is switched on for that student's class.
//   Program status:  done   solved in 1 to 3 tries, solution not opened
//                    kept   persevered: solved after 4+ tries, solution not opened
//                    opened solved after opening the solution (however many tries)
//                    stuck  not solved after 2+ failed checks, 5+ minutes, or the solution opened
//                    tried  opened and worked on, not solved (less effort than stuck)
function fhAnalyse_(raw, manifest) {
  var DAY = 86400000, GOOD = 0.8, now = new Date(raw.now).getTime();
  var KIND = { type: 'TYPE IT', predict: 'TRACE IT', fix: 'FIX IT', complete: 'COMPLETE IT', modify: 'MODIFY IT', write: 'WRITE IT', make: 'MAKE IT' };
  var STAGES = ['spark', 'flame', 'forge', 'temper'];
  function titleCase(s) { return String(s).split(' ').map(function (w) { return /^[IVX]+$|\d/.test(w) ? w : w.charAt(0) + w.slice(1).toLowerCase(); }).join(' '); }

  var modules = [], units = [], programs = [];
  manifest.modules.forEach(function (mod) {
    var short = mod.label ? titleCase(mod.label) : 'Module ' + String(mod.moduleId).replace(/^M/, '');
    modules.push({ id: mod.moduleId, short: short, title: mod.title, order: modules.length });
    mod.units.forEach(function (u) {
      var m = /^Unit([A-Za-z]*\d+)_(\d+)$/.exec(u.unitId);
      var code = m ? m[1] + '.' + m[2] : /_C$/.test(u.unitId) ? short + ' Crucible' : /_T$/.test(u.unitId) ? short + ' Theory' : u.unitId;
      var lesson = m ? 'Lesson ' + m[1] + '.' + m[2] : /_C$/.test(u.unitId) ? 'Crucible' : /_T$/.test(u.unitId) ? 'Theory Corner' : '';
      var unit = { id: u.unitId, title: u.title, code: code, lesson: lesson, modId: mod.moduleId, modShort: short, modTitle: mod.title, modOff: !!mod.defaultOff,
        defaultOff: !!u.defaultOff, optional: !!u.optional, crucible: /_C$/.test(u.unitId), quiz: u.quiz || [], order: units.length, programs: [],
        // A class test (TestShell): marked by the manifest, or by its module (CA1, CA2, CA3 ...) on an older manifest.
        server: !!u.server,   // kept and marked in Tests.gs
        test: !!u.test || /^CA\d+$/i.test(String(mod.moduleId)),
        // The part of each question ("Syntax" / "Logic": the Unit I retest), and the
        // tests a retest stands in for (its scaled mark replaces their sum when higher).
        parts: u.quizParts || [], retestOf: u.retestOf || [],
        // The lesson's Extra Mile (optional page, src/extra/miles.js): never in the % or the programs.
        mile: u.extraMile || null };
      (u.programs || []).forEach(function (p, i) {
        var prog = { key: u.unitId + '@ex:' + p.id, id: p.id, unit: u.unitId, code: code, n: i + 1, title: p.title, kind: p.kind, kindLabel: KIND[p.kind] || String(p.kind).toUpperCase(),
          page: p.page || 0, desc: p.desc || '', modId: mod.moduleId, modShort: short, lesson: lesson, unitTitle: u.title, order: programs.length };
        unit.programs.push(prog);
        programs.push(prog);
      });
      units.push(unit);
    });
  });

  // A test marked in Tests.gs waits in the list of lessons long before its day. Until it is
  // opened for somebody or somebody has a mark for it, it is left out of the tables and Total.
  var touched = {};
  (raw.vis || []).forEach(function (r) { if (r.state === 'on') touched[r.key] = true; });
  Object.keys(raw.progress || {}).forEach(function (l) { Object.keys(raw.progress[l]).forEach(function (k) { var at = k.indexOf('@test'); if (at > 0) touched['U:' + k.slice(0, at)] = true; }); });
  var testUnits = units.filter(function (u) { return u.test && (!u.server || touched['U:' + u.id] || touched['M:' + u.modId]); }), isTest = {};
  units.forEach(function (u) { if (u.test) isTest[u.id] = true; });
  testUnits.forEach(function (u) { isTest[u.id] = true; });

  // Which units and programs are switched on for a class (Admin console).
  var visCache = {};
  function visOf(cls) {
    var k = cls || '';
    if (visCache[k]) return visCache[k];
    var st = {};
    (raw.vis || []).forEach(function (r) { if (String(r.cls).toUpperCase() === 'ALL') st[r.key] = r.state; });
    if (cls) (raw.vis || []).forEach(function (r) { if (r.cls === cls) st[r.key] = r.state; });
    function on(key, defOff) { var s = st[key]; return s === 'on' || s === 'off' ? s === 'on' : !defOff; }
    var uv = {}, pv = {};
    units.forEach(function (u) { uv[u.id] = on('M:' + u.modId, u.modOff) && on('U:' + u.id, u.defaultOff); });
    programs.forEach(function (p) { pv[p.key] = uv[p.unit] && (!p.page || on('S:' + p.unit + ':' + p.page, false)); });
    visCache[k] = { units: uv, progs: pv };
    return visCache[k];
  }

  // People: one per roster row, plus everyone else who signed up or left a trace.
  var people = {}, byLogin = {}, list = [];
  function person(id, init) {
    if (!people[id]) { people[id] = init; list.push(init); }
    return people[id];
  }
  // A login matches a roster row as itself or, for an email, by the part
  // before the @: 21aiml001@college.edu.in is the roster row 21AIML001.
  function local(l) { var at = l.indexOf('@'); return at > 0 ? l.slice(0, at) : ''; }
  (raw.roster || []).forEach(function (r) {
    var logins = [r.rollNo, r.otherLogin].map(function (x) { return String(x || '').trim().toLowerCase(); }).filter(Boolean);
    if (!logins.length || byLogin[logins[0]]) return;   // on two rosters: the first one wins
    logins.slice().forEach(function (l) { var b = local(l); if (b && logins.indexOf(b) === -1) logins.push(b); });
    var p = person(logins[0], { id: logins[0], rollNo: r.rollNo, name: r.name, cls: r.cls, onRoster: true, logins: [], login: '', batch: '', signedUp: false });
    logins.forEach(function (l) { if (!byLogin[l]) { byLogin[l] = p.id; p.logins.push(l); } });
  });
  function attach(login, name, batch, signed, shown) {
    var id = byLogin[login] || (local(login) && byLogin[local(login)]) || login;
    var p = person(id, { id: id, rollNo: '', name: '', cls: '', onRoster: false, logins: [login], login: shown || login, batch: '', signedUp: false });
    if (!byLogin[login]) { byLogin[login] = id; if (p.logins.indexOf(login) === -1) p.logins.push(login); }
    if (!p.name && name) p.name = name;
    if (!p.batch && batch) p.batch = batch;
    if (signed) { p.signedUp = true; if (!p.login) p.login = shown || login; }
  }
  (raw.students || []).forEach(function (s) { attach(s.id, s.name, s.batch, true, s.login); });
  Object.keys(raw.progress || {}).forEach(function (l) { attach(l, '', '', true); });
  Object.keys(raw.asks || {}).forEach(function (l) { attach(l, '', '', true); });
  Object.keys(raw.ev || {}).forEach(function (l) {
    if (l.indexOf('anon:') !== 0) { attach(l, '', '', true); return; }
    person(l, { id: l, rollNo: '', name: 'Visitor ' + l.slice(5, 11).toUpperCase(), cls: '', onRoster: false, anon: true, logins: [l], login: '', batch: '', signedUp: false });
  });

  var today = new Date(now + (raw.tzOff || 0)).toISOString().slice(0, 10);
  var todayT = Date.parse(today);

  list.forEach(function (s) {
    // Merge what each of the student's logins left behind.
    var asks = {}, askN = 0;   // questions to the AI tutor, by program, oldest first
    s.logins.forEach(function (l) { ((raw.asks || {})[l] || []).forEach(function (a) { (asks[a.k] = asks[a.k] || []).push(a); askN++; }); });
    Object.keys(asks).forEach(function (k) { asks[k].sort(function (a, b) { return a.at < b.at ? -1 : a.at > b.at ? 1 : 0; }); });
    var have = {}, e = { first: '', last: '', days: {}, time: {}, prog: {}, skips: {}, quiz: {} };
    s.logins.forEach(function (l) {
      var pr = (raw.progress || {})[l] || {};
      Object.keys(pr).forEach(function (k) { if (!have[k] || (pr[k] !== '1' && pr[k] < have[k])) have[k] = pr[k]; });
      var x = (raw.ev || {})[l];
      if (!x) return;
      if (s.anon) Object.keys(x.solved || {}).forEach(function (k) { if (!have[k]) have[k] = x.solved[k]; });
      if (x.last > e.last) e.last = x.last;
      if (x.first && (!e.first || x.first < e.first)) e.first = x.first;
      Object.keys(x.days).forEach(function (d) { e.days[d] = 1; });
      Object.keys(x.time).forEach(function (u) { e.time[u] = (e.time[u] || 0) + x.time[u]; });
      Object.keys(x.skips).forEach(function (u) { e.skips[u] = (e.skips[u] || 0) + x.skips[u]; });
      Object.keys(x.quiz).forEach(function (u) { if (!e.quiz[u]) e.quiz[u] = x.quiz[u]; });
      Object.keys(x.prog).forEach(function (k) {
        var a = x.prog[k], b = e.prog[k];
        if (!b) { e.prog[k] = JSON.parse(JSON.stringify(a)); return; }
        b.s += a.s; b.f += a.f; b.r += a.r; b.n += a.n; b.h = Math.max(b.h, a.h); b.v = b.v || a.v; if (a.lf) b.lf = a.lf;
        Object.keys(a.e).forEach(function (t) { b.e[t] = (b.e[t] || 0) + a.e[t]; });
      });
    });
    var vis = visOf(s.cls);

    // Every program switched on for this student's class.
    var ps = {}, stuck = 0, tried = 0, kept = 0, opened = 0;
    programs.forEach(function (p) {
      if (!vis.progs[p.key]) return;
      var solved = have[p.key], x = e.prog[p.key];
      var worked = x && (x.s >= 10 || x.f > 0 || x.r > 0 || x.v);
      if (!solved && !worked) return;
      var st = solved ? (x && x.v ? 'opened' : x && x.f >= 3 ? 'kept' : 'done') : (x.f >= 2 || x.s >= 300 || x.v ? 'stuck' : 'tried');
      if (st === 'stuck') stuck++; else if (st === 'tried') tried++; else if (st === 'kept') kept++; else if (st === 'opened') opened++;
      ps[p.key] = { st: st, at: solved && solved !== '1' ? solved : '', s: x ? x.s : 0, t: x ? x.f + (solved ? 1 : 0) : 0, r: x ? x.r : 0,
        h: x ? x.h : 0, v: x ? x.v : 0, e: x ? x.e : {}, lf: x ? x.lf : '', n: x ? x.n : 0 };
    });

    // Course progress, the same way the site counts it (switched-off items left out).
    var sum = 0, nReq = 0, covered = 0, solvedN = 0, totalN = 0, makeSkip = 0, cr = 0, crT = 0, unitFrac = {};
    units.forEach(function (u) {
      if (!vis.units[u.id]) return;
      var progs = u.programs.filter(function (p) { return vis.progs[p.key]; });
      var here = progs.filter(function (p) { return have[p.key]; }).length;
      var finished = !!have[u.id] || (progs.length > 0 && here === progs.length);
      var frac = finished ? 1 : progs.length ? here / progs.length : 0;
      unitFrac[u.id] = frac;
      totalN += progs.length; solvedN += here;
      if (!u.optional) { sum += frac; nReq++; if (frac >= GOOD) covered++; }
      var make = progs.filter(function (p) { return p.kind === 'make'; })[0];
      if (make && frac >= GOOD && !finished && !have[make.key]) makeSkip++;
      if (u.crucible) {
        crT++;
        if (have[u.id] || STAGES.every(function (x) { return have[u.id + '@' + x]; }) || (progs.length && here === progs.length)) cr++;
      }
    });

    var time = 0; Object.keys(e.time).forEach(function (u) { time += e.time[u]; });
    var last = e.last;
    Object.keys(have).forEach(function (k) { if (have[k] !== '1' && have[k] > last) last = have[k]; });
    var weeks = [0, 0, 0, 0], d30 = 0, strip = '';
    var dayIdx = Object.keys(e.days).map(function (d) { return Math.round((todayT - Date.parse(d)) / DAY); });
    dayIdx.forEach(function (i) { if (i >= 0 && i < 28) weeks[Math.floor(i / 7)]++; if (i >= 0 && i < 30) d30++; });
    for (var i = 27; i >= 0; i--) strip += dayIdx.indexOf(i) !== -1 ? '1' : '0';
    // Class tests (one attempt each, more when the teacher allows a retest:
    // Admin.gs). The mark comes from the Progress record
    // "<unitId>@test<k>:<score>of<total>" the site saves on submit (k empty for
    // the first attempt); the latest attempt counts. The wrong questions come
    // from the quiz_result event of that attempt. Either one alone is enough.
    // Shown whether or not the test is switched on for the class today: a test
    // is usually switched off again once the class has sat it.
    var tests = {};
    testUnits.forEach(function (u) {
      var rec = null, earlier = [], retest = false;
      Object.keys(have).forEach(function (k) {
        if (k.indexOf(u.id + '@retest:') === 0) retest = true;
        var m = /^(.+)@test(\d*):(\d+(?:\.\d+)?)of(\d+)$/.exec(k);   // part marks: assignments
        if (!m || m[1] !== u.id) return;
        var at = have[k] !== '1' ? have[k] : '';
        var r = { score: Number(m[3]), total: Number(m[4]), at: at, attempt: Number(m[2]) || 1 };
        if (!rec || r.attempt > rec.attempt || (r.attempt === rec.attempt && at && (!rec.at || at < rec.at))) { if (rec && rec.attempt < r.attempt) earlier.push(rec); rec = r; }
        else if (r.attempt < rec.attempt) earlier.push(r);
      });
      var q = e.quiz[u.id];
      if (!rec && q && !retest) rec = { score: q.first.score, total: q.first.total, at: '', attempt: 1 };
      if (!rec) return;
      rec.wrong = q ? (rec.attempt > 1 ? q.last.wrong : q.first.wrong) : null;   // null: not known (the event did not arrive)
      rec.effort = q ? fhEffort_((rec.attempt > 1 ? q.last : q.first).effort) : null;   // CA assignments only
      var qa = q ? (rec.attempt > 1 ? q.last : q.first) : null;                         // proctored tests
      rec.warn = qa && qa.warn || 0; rec.closed = !!(qa && qa.closed); rec.late = qa && qa.late || 0;
      rec.earlier = earlier.sort(function (a, b) { return a.attempt - b.attempt; }).map(function (x) { return x.score; });
      rec.pct = rec.total ? rec.score / rec.total : 0;
      // Marks per part ({ Syntax: [score, total], ... }), from the wrong questions
      // and the part of each question; null when the wrong questions are not known.
      rec.parts = null;
      if (u.parts.length && rec.wrong) {
        var bad = {}; rec.wrong.forEach(function (n) { bad[n] = true; });
        rec.parts = {};
        u.parts.forEach(function (pt, i) { pt = pt || 'Other'; var x = rec.parts[pt] = rec.parts[pt] || [0, 0]; x[1]++; if (!bad[i + 1]) x[0]++; });
      }
      tests[u.id] = rec;
    });
    // A retest (unit with retestOf) counts instead of the tests it stands in for
    // when it is higher: its mark scaled to their total (Test 1 + Test 2 = 30 marks:
    // 31 / 40 becomes 23.25 / 30) against their sum (a test not sat counts 0).
    var best = {};
    testUnits.forEach(function (u) {
      if (!u.retestOf.length) return;
      var base = 0, of = 0, sat = false;
      u.retestOf.forEach(function (id) {
        var t = tests[id], tu = testUnits.filter(function (x) { return x.id === id; })[0];
        of += t ? t.total : tu ? tu.quiz.length : 0;
        if (t) { base += t.score; sat = true; }
      });
      var r = tests[u.id];
      if (!r && !sat) return;
      var scaled = r && r.total ? Math.round(r.score / r.total * of * 100) / 100 : null;
      var fromRetest = scaled !== null && (!sat || scaled > base);
      best[u.id] = { score: fromRetest ? scaled : base, total: of, base: sat ? base : null, scaled: scaled, from: fromRetest ? 'retest' : 'tests' };
    });
    var qs = 0, qt = 0, qn = 0;
    Object.keys(e.quiz).forEach(function (u) { if (vis.units[u] === false || isTest[u]) return; qs += e.quiz[u].first.score; qt += e.quiz[u].first.total; qn++; });
    var skips = 0; Object.keys(e.skips).forEach(function (u) { skips += e.skips[u]; });
    var pct = nReq ? sum / nReq : 0;
    var idle = last ? Math.floor((now - new Date(last).getTime()) / DAY) : null;
    var any = !!last || Object.keys(have).length > 0;
    var status = !s.signedUp && !s.anon ? 'Not signed up' : !any ? 'Not started' : pct >= 0.995 ? 'Finished' : idle !== null && idle >= 7 ? 'Inactive' : 'Active';

    s.name = s.name || s.login || s.rollNo || s.id;
    s.ps = ps; s.unitFrac = unitFrac; s.quiz = e.quiz; s.timeByUnit = e.time; s.skipsByUnit = e.skips;
    s.pct = pct; s.covered = covered; s.nReq = nReq; s.solved = solvedN; s.total = totalN; s.toGo = totalN - solvedN;
    s.stuck = stuck; s.tried = tried; s.kept = kept; s.opened = opened; s.asks = asks; s.askN = askN; s.makeSkip = makeSkip; s.crucibles = cr; s.crucTotal = crT;
    s.feedback = !!have.UnitFB; s.cert = crT > 0 && cr === crT && !!have.UnitFB;
    s.time = time; s.last = last; s.idle = idle; s.status = status; s.d7 = weeks[0]; s.d30 = d30; s.weeks = weeks; s.strip = strip;
    s.quizPct = qt ? qs / qt : null; s.quizN = qn; s.skips = skips; s.tests = tests; s.best = best;
    // Extra Miles walked: the optional page's program is solved.
    s.miles = units.filter(function (u) { return u.mile && have[u.id + '@ex:' + u.mile.id]; }).map(function (u) { return u.code + ' ' + u.mile.title; });
    s.milesN = s.miles.length;
    // For the all-time count (fhReach_): first seen, months active, everything solved.
    var first = e.first, months = {}, solvedAll = 0;
    Object.keys(have).forEach(function (k) { if (have[k] !== '1' && (!first || have[k] < first)) first = have[k]; if (k.indexOf('@ex:') !== -1) solvedAll++; });
    Object.keys(e.days).forEach(function (d) { months[d.slice(0, 7)] = 1; });
    if (first) months[first.slice(0, 7)] = 1;
    s.first = first; s.months = Object.keys(months); s.solvedAll = solvedAll; s.used = any;
  });

  list.sort(fhRegCmp_);
  return { now: now, today: today, modules: modules, units: units, programs: programs, tests: testUnits, people: list, classes: raw.classes || [], visOf: visOf, kinds: KIND, asksCut: raw.asksCut || 0 };
}

// Attendance order: by register number (roll number), numbers compared as
// numbers, so 2 comes before 10. Students on no roster follow, by login.
// Every list of students on the dashboard and in the Sheet uses this order.
// The effort check of one CA assignment attempt (src/kit/effort.js puts it in the
// quiz_result event): label ok / some / rushed, seconds on the page and away from
// it, and the flagged questions [[question no, kind, seconds], ...]:
// blind = picked again too soon after a hint to have read it, guess = a wrong
// first pick faster than the question can be read, fast = a program done faster
// than a beginner can type it. leaves: times the student left the page (other tab,
// window or app), lq: [[question no, times], ...]. null when the attempt has no effort check.
function fhEffort_(e) {
  if (!e || typeof e !== 'object' || !e.label) return null;
  var NAMES = { ok: 'Worked through it', some: 'Some rushing', rushed: 'Clicked through' };
  var flags = (Array.isArray(e.flags) ? e.flags : []).slice(0, 80).filter(Array.isArray).map(function (f) {
    var n = Number(f[0]) || 0, k = String(f[1]), x = Number(f[2]) || 0;
    var say = k === 'blind' ? 'picked again ' + x + ' s after a hint' : k === 'guess' ? 'wrong first pick after ' + x + ' s'
      : k === 'fast' ? 'program done in ' + x + ' s' : k;
    return { n: n, k: k, s: x, text: 'Q' + n + ': ' + say };
  });
  var label = NAMES[e.label] ? String(e.label) : 'some';
  var lq = (Array.isArray(e.lq) ? e.lq : []).slice(0, 80).filter(Array.isArray).map(function (x) { return { n: Number(x[0]) || 0, times: Number(x[1]) || 0 }; });
  var leaves = Number(e.leaves) || 0;
  var leftText = leaves ? 'left the page ' + leaves + (leaves === 1 ? ' time' : ' times') + ' (' + lq.map(function (x) { return 'Q' + x.n + (x.times > 1 ? ' x' + x.times : ''); }).join(', ') + ')' : '';
  return { label: label, name: NAMES[label], act: Number(e.act) || 0, away: Number(e.away) || 0, leaves: leaves, lq: lq, leftText: leftText, flags: flags };
}

function fhRegCmp_(a, b) {
  function key(s) {
    var k = String(s.rollNo || '').trim();
    if (!k && s.login) { k = String(s.login).trim(); var at = k.indexOf('@'); if (at > 0) k = k.slice(0, at); }
    return k.toLowerCase();
  }
  var x = key(a), y = key(b);
  if (!!a.anon !== !!b.anon) return a.anon ? 1 : -1;
  if (!a.onRoster !== !b.onRoster) return a.onRoster ? -1 : 1;
  if (!x !== !y) return x ? -1 : 1;
  return x.localeCompare(y, undefined, { numeric: true, sensitivity: 'base' }) || String(a.name || '').localeCompare(String(b.name || ''));
}

// Is this program status a solved one?
function fhSolved_(st) { return st === 'done' || st === 'kept' || st === 'opened'; }

// Figures for one group of students (a class, all classes, ...).
function fhGroup_(model, people) {
  function median(a) { if (!a.length) return 0; a = a.slice().sort(function (x, y) { return x - y; }); var m = Math.floor(a.length / 2); return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; }
  function mean(a) { if (!a.length) return 0; var t = 0; a.forEach(function (x) { t += x; }); return t / a.length; }
  function top(o) { var k = Object.keys(o).sort(function (a, b) { return o[b] - o[a]; })[0]; return k ? { k: k, n: o[k] } : null; }
  var g = { n: people.length, signedUp: 0, active7: 0, avgPct: 0, certs: 0, stuckPeople: 0 };
  var pcts = [];
  people.forEach(function (s) {
    if (s.signedUp) g.signedUp++;
    if (s.idle !== null && s.idle < 7) g.active7++;
    if (s.cert) g.certs++;
    if (s.stuck > 0) g.stuckPeople++;
    if (s.signedUp || s.anon) pcts.push(s.pct);
  });
  g.avgPct = mean(pcts);

  var byKind = {}, byMod = {}, errAll = {}, errMod = {};
  g.programs = model.programs.map(function (p) {
    var o = { p: p, eligible: 0, done: 0, kept: 0, opened: 0, stuck: 0, tried: 0, none: 0, asks: 0, secs: [], tries: [], sol: 0, err: {}, lf: {}, who: { kept: [], opened: [], stuck: [], tried: [] } };
    people.forEach(function (s) {
      if (!model.visOf(s.cls).progs[p.key]) return;
      o.eligible++;
      var x = s.ps[p.key];
      o.asks += ((s.asks || {})[p.key] || []).length;
      if (!x) { o.none++; return; }
      o[x.st]++;
      if (o.who[x.st]) o.who[x.st].push(s.name);
      if (fhSolved_(x.st)) { if (x.s > 0) o.secs.push(x.s); if (x.t > 0) o.tries.push(x.t); }
      if (x.v) o.sol++;
      Object.keys(x.e || {}).forEach(function (k) { o.err[k] = (o.err[k] || 0) + x.e[k]; errAll[k] = (errAll[k] || 0) + x.e[k]; (errMod[p.modId] = errMod[p.modId] || {})[k] = ((errMod[p.modId] || {})[k] || 0) + x.e[k]; });
      if ((x.st === 'stuck' || x.st === 'tried') && x.lf) o.lf[x.lf] = (o.lf[x.lf] || 0) + 1;
    });
    o.solved = o.done + o.kept + o.opened; o.started = o.solved + o.stuck + o.tried;
    o.medSecs = median(o.secs); o.avgTries = mean(o.tries);
    o.stuckRate = o.started ? (o.stuck + o.tried) / o.started : 0;
    o.solRate = o.started ? o.sol / o.started : 0;
    o.topErr = top(o.err); o.topFail = top(o.lf);
    o.difficulty = o.started ? o.avgTries + 4 * o.stuckRate + 3 * o.solRate + ((o.kept + o.opened) / o.started) * 2 : 0;

    var k = byKind[p.kind] = byKind[p.kind] || { kind: p.kind, label: p.kindLabel, programs: 0, started: 0, solved: 0, stuck: 0, kept: 0, opened: 0, sol: 0, secs: [], tries: [] };
    k.programs++; k.started += o.started; k.solved += o.solved; k.stuck += o.stuck + o.tried; k.kept += o.kept; k.opened += o.opened; k.sol += o.sol;
    k.secs = k.secs.concat(o.secs); k.tries = k.tries.concat(o.tries);
    var m = byMod[p.modId] = byMod[p.modId] || { id: p.modId, short: p.modShort, cells: 0, solved: 0, stuck: 0, kept: 0, opened: 0, secs: 0, programs: 0 };
    if (o.eligible) { m.programs++; m.cells += o.eligible; m.solved += o.solved; m.stuck += o.stuck + o.tried; m.kept += o.kept; m.opened += o.opened; o.secs.forEach(function (x) { m.secs += x; }); }
    return o;
  }).filter(function (o) { return o.eligible > 0; });

  var order = ['type', 'predict', 'fix', 'complete', 'modify', 'write', 'make'];
  g.kinds = Object.keys(byKind).map(function (k) {
    var x = byKind[k];
    x.medSecs = median(x.secs); x.avgTries = mean(x.tries);
    x.solveRate = x.started ? x.solved / x.started : 0; x.stuckRate = x.started ? x.stuck / x.started : 0;
    x.keptRate = x.solved ? x.kept / x.solved : 0; x.openedRate = x.solved ? x.opened / x.solved : 0; x.solRate = x.started ? x.sol / x.started : 0;
    return x;
  }).sort(function (a, b) { return (order.indexOf(a.kind) + 99) % 99 - (order.indexOf(b.kind) + 99) % 99; });
  g.modules = model.modules.map(function (md) {
    var m = byMod[md.id];
    if (!m || !m.programs) return null;
    m.title = md.title; m.done = m.cells ? m.solved / m.cells : 0; m.topErr = top(errMod[md.id] || {});
    return m;
  }).filter(Boolean);
  g.errors = Object.keys(errAll).map(function (k) {
    var mods = model.modules.map(function (md) { return { m: md.short, n: (errMod[md.id] || {})[k] || 0 }; }).filter(function (x) { return x.n; }).sort(function (a, b) { return b.n - a.n; });
    return { k: k, n: errAll[k], mods: mods.slice(0, 3) };
  }).sort(function (a, b) { return b.n - a.n; });

  // Quiz questions answered wrong on the first try.
  g.quiz = [];
  model.units.forEach(function (u) {
    if (!u.quiz.length || u.test) return;   // class tests have their own figures (g.tests)
    var takers = 0, wrong = {};
    people.forEach(function (s) {
      if (!model.visOf(s.cls).units[u.id]) return;
      var q = s.quiz[u.id];
      if (!q) return;
      takers++;
      q.first.wrong.forEach(function (n) { wrong[n] = (wrong[n] || 0) + 1; });
    });
    if (!takers) return;
    u.quiz.forEach(function (text, i) {
      var w = wrong[i + 1] || 0;
      g.quiz.push({ unit: u, n: i + 1, text: text, wrong: w, takers: takers, rate: w / takers });
    });
  });
  g.quiz.sort(function (a, b) { return b.rate - a.rate || b.wrong - a.wrong; });

  // Class tests: marks of everyone in the group who sat each test, the spread
  // of marks, who has not sat it, and each question's wrong count.
  g.tests = (model.tests || []).map(function (u) {
    var marks = [], absent = [], wrong = {}, known = 0, total = u.quiz.length;
    people.forEach(function (s) {
      if (s.anon) return;   // a test needs a signed-in student
      var t = (s.tests || {})[u.id];
      if (!t) { absent.push(s); return; }
      marks.push(t.score);
      if (t.total) total = t.total;
      if (t.wrong) { known++; t.wrong.forEach(function (n) { wrong[n] = (wrong[n] || 0) + 1; }); }
    });
    var bands = [];
    for (var b = 0; b <= total; b++) bands.push(0);
    marks.forEach(function (m) { if (m >= 0 && m <= total) bands[Math.floor(m)]++; });   // part marks (assignments) go in the band below
    var questions = u.quiz.map(function (text, i) {
      var w = wrong[i + 1] || 0;
      return { n: i + 1, text: text, wrong: w, takers: known, rate: known ? w / known : 0 };
    });
    var pass = marks.filter(function (m) { return total && m / total >= 0.5; }).length;
    // Effort check (CA assignments): how many worked through it, who rushed,
    // and the questions rushed most often.
    var eff = { known: 0, ok: 0, some: 0, rushed: 0, left: 0, who: [], qs: {} };
    people.forEach(function (s) {
      var t = !s.anon && (s.tests || {})[u.id], e = t && t.effort;
      if (!e) return;
      eff.known++; eff[e.label]++;
      if (e.leaves) eff.left++;
      if (e.flags.length || e.leaves) eff.who.push({ s: s, e: e, mark: t.score });
      var seen = {};
      e.flags.forEach(function (f) { if (!seen[f.n]) { seen[f.n] = 1; eff.qs[f.n] = (eff.qs[f.n] || 0) + 1; } });
    });
    eff.who.sort(function (a, b) { return b.e.flags.length - a.e.flags.length || b.e.leaves - a.e.leaves || fhRegCmp_(a.s, b.s); });
    eff.top = Object.keys(eff.qs).map(function (n) { return { n: Number(n), text: u.quiz[Number(n) - 1] || '', count: eff.qs[n] }; })
      .sort(function (a, b) { return b.count - a.count || a.n - b.n; });
    // Average mark of each part (Syntax / Logic), over the papers whose wrong questions are known.
    var pSum = {}, pN = 0;
    people.forEach(function (s) {
      var t = !s.anon && (s.tests || {})[u.id];
      if (!t || !t.parts) return;
      pN++;
      Object.keys(t.parts).forEach(function (k) { var x = pSum[k] = pSum[k] || [0, t.parts[k][1]]; x[0] += t.parts[k][0]; });
    });
    var parts = Object.keys(pSum).map(function (k) { return { part: k, avg: pSum[k][0] / pN, total: pSum[k][1] }; });
    // A retest: how many now have the retest as their mark for the tests it stands in for.
    var raised = 0;
    if (u.retestOf.length) people.forEach(function (s) { var b = !s.anon && s.best && s.best[u.id]; if (b && b.from === 'retest' && b.base !== null) raised++; });
    return { unit: u, total: total, takers: marks.length, absent: absent, avg: mean(marks), median: median(marks), effort: eff, parts: parts, partN: pN, raised: raised,
      max: marks.length ? Math.max.apply(null, marks) : 0, min: marks.length ? Math.min.apply(null, marks) : 0,
      pass: pass, bands: bands, known: known,
      questions: questions.slice().sort(function (a, b) { return b.rate - a.rate || a.n - b.n; }) };
  });

  // How many of the group were active on each of the last 28 days.
  g.daily = [];
  for (var i = 0; i < 28; i++) g.daily.push(0);
  people.forEach(function (s) { for (var j = 0; j < 28; j++) if (s.strip.charAt(j) === '1') g.daily[j]++; });
  return g;
}

// Everyone who has ever used the course, whatever their group, and how that
// grew month by month. "Used" means they opened a lesson or did any work.
function fhReach_(model) {
  var people = model.people.filter(function (s) { return s.used; });
  var r = { total: people.length, classes: 0, outside: 0, anon: 0, solved: 0, certs: 0, time: 0, since: '', months: [],
    accounts: model.people.filter(function (s) { return s.signedUp && !s.anon; }).length };
  var mon = {};
  function month(m) { return mon[m] = mon[m] || { m: m, fresh: 0, active: 0, freshAnon: 0 }; }
  people.forEach(function (s) {
    if (s.anon) r.anon++; else if (s.onRoster) r.classes++; else r.outside++;
    r.solved += s.solvedAll; r.time += s.time;
    if (s.cert) r.certs++;
    if (s.first && (!r.since || s.first < r.since)) r.since = s.first;
    if (s.first) { var f = month(s.first.slice(0, 7)); f.fresh++; if (s.anon) f.freshAnon++; }
    s.months.forEach(function (m) { month(m).active++; });
  });
  var run = 0;
  r.months = Object.keys(mon).sort().map(function (k) { run += mon[k].fresh; mon[k].total = run; return mon[k]; });
  return r;
}

// "Course reach" tab: the all-time count, rewritten with the class tabs.
function fhWriteReach_(model) {
  const r = fhReach_(model);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('Course reach');
  if (!sh) sh = ss.insertSheet('Course reach');
  sh.clear();
  const stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'd MMM yyyy, h:mm a');
  const since = r.since ? Utilities.formatDate(new Date(r.since), Session.getScriptTimeZone(), 'd MMM yyyy') : '';
  sh.getRange(1, 1).setValue('Everyone who has used the course' + (since ? ' since ' + since : '')).setFontWeight('bold').setFontSize(14).setFontColor('#16294A');
  sh.getRange(2, 1).setValue('Updated ' + stamp + '. Counts everyone who opened a lesson or did any work: your classes, other signed-in learners, and anonymous visitors (one per browser).').setFontColor('#40506A');
  const summary = [
    ['Learners in total', r.total], ['In your classes', r.classes], ['Signed in, not in a class', r.outside], ['Anonymous visitors (browsers)', r.anon],
    ['Accounts created', r.accounts], ['Programs solved in total', r.solved], ['Hours of active work', Math.round(r.time / 360) / 10], ['Certificates earned', r.certs]];
  sh.getRange(4, 1, summary.length, 2).setValues(summary);
  sh.getRange(4, 2, summary.length, 1).setFontWeight('bold');
  const head = [['Month', 'New learners', 'of them anonymous', 'Learners active that month', 'Learners so far']];
  const rows = r.months.map(function (m) { return [m.m, m.fresh, m.freshAnon, m.active, m.total]; });
  const top = 5 + summary.length;
  sh.getRange(top, 1, 1, 5).setValues(head).setFontWeight('bold').setBackground('#EDE8DC');
  if (rows.length) sh.getRange(top + 1, 1, rows.length, 5).setValues(rows);
  sh.setColumnWidth(1, 240);
  sh.setColumnWidths(2, 4, 150);
  return r;
}

// ------------------------------------------------------------
//  The Sheet tabs: "Analytics <group>" (one row per student) and
//  "Programs <group>" (one row per program, one column per student).
// ------------------------------------------------------------
var FH_GROUPS = { ALL: 'All classes', NONE: 'Not in a class', ANON: 'Anonymous visitors', EVERY: 'Everyone' };

function fhPick_(model, choice) {
  return model.people.filter(function (s) {
    if (choice === 'ALL') return s.onRoster;
    if (choice === 'NONE') return !s.onRoster && !s.anon;
    if (choice === 'ANON') return !!s.anon;
    if (choice === 'EVERY') return true;
    return s.cls === choice;
  });
}

function fhLabel_(choice) { return FH_GROUPS[choice] || choice; }

function fhMins_(sec) { return sec ? Math.round(sec / 6) / 10 : ''; }

// Writes the two tabs for one group. Called by the dashboard's button.
function writeAnalyticsTabs(choice) {
  const data = fhLoad_();
  if (!data.manifest) throw new Error('Could not read the course list from your course site. Open the class dashboard once and save the site address.');
  const model = fhAnalyse_(data.raw, data.manifest);
  fhWriteReach_(model);
  return fhWriteTabs_(model, choice || 'ALL');
}

function fhWriteTabs_(model, choice) {
  const label = fhLabel_(choice);
  const people = fhPick_(model, choice).sort(fhRegCmp_);   // attendance order
  const g = fhGroup_(model, people);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'd MMM yyyy, h:mm a');
  const progByKey = {};
  model.programs.forEach(function (p) { progByKey[p.key] = p; });

  function tab(name) {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    sh.clear();
    sh.clearNotes();
    sh.setFrozenRows(0); sh.setFrozenColumns(0);
    return sh;
  }
  const NAVY = '#16294A', HEAD = '#EDE8DC', GREEN = '#D9EFE2', AMBER = '#FBE7C6', BLUE = '#D8E6F4', RED = '#F6D3D1', PINK = '#FBEDEC', GREY = '#F1EEE6';

  // ---- Analytics <group>: one row per student ----
  const a = tab('Analytics ' + label);
  const headA = ['Roll No', 'Name', 'Class', 'Status', 'Course progress %', 'Programs solved', 'Programs to go', 'Stuck now (programs)',
    'Persevered (solved after 4+ tries)', 'Solved after opening the solution', 'Stuck on (lesson and program)', 'AI tutor questions', 'Crucibles', 'Quiz, first try %', 'Active minutes',
    'Days active this week', 'Days active last week', 'Days active in 30 days', 'Last active', 'Sections skipped', 'Make It skipped (lessons)']
    .concat(model.tests.map(function (u) { return u.title + ' (mark)'; }));
  const rowsA = people.map(function (s) {
    const stuckOn = Object.keys(s.ps).filter(function (k) { return s.ps[k].st === 'stuck'; })
      .map(function (k) { const p = progByKey[k]; return p.code + ' ' + p.title; }).join('; ');
    return [s.anon ? 'anonymous' : s.rollNo || s.login, s.name, s.anon ? 'Anonymous' : s.cls || 'Not in a class', s.status, Math.round(s.pct * 100), s.solved, s.toGo, s.stuck, s.kept, s.opened,
      stuckOn, s.askN, s.crucibles + ' of ' + s.crucTotal, s.quizPct === null ? '' : Math.round(s.quizPct * 100), Math.round(s.time / 60),
      s.weeks[0], s.weeks[1], s.d30, s.last ? s.last.slice(0, 10) : 'never', s.skips, s.makeSkip]
      .concat(model.tests.map(function (u) { const x = s.tests[u.id]; return x ? x.score + ' of ' + x.total : s.anon ? '' : 'not sat'; }));
  });
  a.getRange(1, 1).setValue(label + ': students').setFontWeight('bold').setFontSize(14).setFontColor(NAVY);
  a.getRange(2, 1).setValue('Updated ' + stamp + '. ' + g.n + ' students, ' + g.signedUp + ' signed up, ' + g.active7 + ' active this week, average progress '
    + Math.round(g.avgPct * 100) + '%. This tab is rewritten each time it updates, so do not type in it.').setFontColor('#40506A');
  a.getRange(4, 1, 1, headA.length).setValues([headA]).setFontWeight('bold').setBackground(HEAD).setWrap(true).setVerticalAlignment('top');
  if (rowsA.length) {
    a.getRange(5, 1, rowsA.length, headA.length).setValues(rowsA).setVerticalAlignment('top');
    a.getRange(5, 11, rowsA.length, 1).setWrap(true);
    const bg = rowsA.map(function (r) {
      const row = headA.map(function () { return null; });
      row[3] = r[3] === 'Not signed up' || r[3] === 'Not started' ? RED : r[3] === 'Inactive' ? AMBER : r[3] === 'Finished' ? GREEN : null;
      row[7] = r[7] > 0 ? RED : null;
      row[8] = r[8] > 0 ? BLUE : null;
      row[9] = r[9] > 0 ? AMBER : null;
      return row;
    });
    a.getRange(5, 1, rowsA.length, headA.length).setBackgrounds(bg);
  }
  a.setFrozenRows(4); a.setFrozenColumns(2);
  a.setColumnWidths(1, headA.length, 96);
  a.setColumnWidth(2, 180); a.setColumnWidth(11, 360);

  // ---- Programs <group>: one row per program, one column per student ----
  const b = tab('Programs ' + label);
  const headB = ['Module', 'Lesson', 'Program', 'Type', 'What the program asks', 'Solved', 'Persevered (solved after 4+ tries)', 'Solved after opening the solution', 'Stuck', 'Tried, not solved',
    'Not started', 'Median minutes to solve', 'Average tries', 'Opened the solution (solved or not)', 'Most common error', 'Where they get stuck'];
  const fixed = headB.length;
  const names = people.map(function (s) { return s.name + (s.rollNo ? ' (' + s.rollNo + ')' : ''); });
  const rowsB = [], bgB = [], notesB = [];
  g.programs.forEach(function (o) {
    const p = o.p;
    const row = [p.modShort, p.code + ' ' + p.unitTitle, p.title, p.kindLabel, p.desc, o.solved, o.kept, o.opened, o.stuck, o.tried, o.none,
      fhMins_(o.medSecs), o.avgTries ? Math.round(o.avgTries * 10) / 10 : '', o.sol, o.topErr ? o.topErr.k : '', o.topFail ? o.topFail.k : ''];
    const bg = row.map(function () { return null; });
    if (o.stuck) bg[8] = RED;
    if (o.opened) bg[7] = AMBER;
    if (o.kept) bg[6] = BLUE;
    const notes = [];
    people.forEach(function (s) {
      if (!model.visOf(s.cls).progs[p.key]) { row.push('off'); bg.push(GREY); notes.push(''); return; }
      const x = s.ps[p.key];
      if (!x) { row.push(''); bg.push(null); notes.push(''); return; }
      const txt = fhSolved_(x.st) ? 'solved' + (x.t ? ' ' + x.t : '') : x.st + (x.t ? ' ' + x.t : '');
      row.push(txt);
      bg.push(x.st === 'done' ? GREEN : x.st === 'kept' ? BLUE : x.st === 'opened' ? AMBER : x.st === 'stuck' ? RED : PINK);
      const parts = [p.title, (x.t ? x.t + (x.t === 1 ? ' try' : ' tries') : 'tries not recorded') + (x.s ? ', ' + fhMins_(x.s) + ' min' : '') + (x.r ? ', ' + x.r + ' runs' : '')];
      if (x.h) parts.push(x.h + ' hint' + (x.h > 1 ? 's' : '') + ' opened');
      if (x.v) parts.push('Opened the solution');
      const errs = Object.keys(x.e || {});
      if (errs.length) parts.push('Errors: ' + errs.join(', '));
      if (x.lf && !fhSolved_(x.st)) parts.push('Last failed: ' + x.lf);
      const nAsk = ((s.asks || {})[p.key] || []).length;
      if (nAsk) parts.push('Asked the AI tutor ' + nAsk + (nAsk === 1 ? ' question' : ' questions'));
      notes.push(parts.join('\n'));
    });
    rowsB.push(row); bgB.push(bg); notesB.push(notes);
  });
  b.getRange(1, 1).setValue(label + ': every program').setFontWeight('bold').setFontSize(14).setFontColor(NAVY);
  b.getRange(2, 1).setValue('Updated ' + stamp + '. In the student columns: solved N = solved in N tries (green), blue = persevered: solved after 4 or more tries without opening the solution, amber = solved after opening the solution, '
    + 'stuck N = not solved after N failed checks (red), tried = opened but not solved, off = switched off for that class, blank = not started. '
    + 'Hover over a cell for time, hints, errors and the last failed test.').setFontColor('#40506A');
  b.getRange(4, 1, 1, fixed + names.length).setValues([headB.concat(names)]).setFontWeight('bold').setBackground(HEAD).setWrap(true).setVerticalAlignment('top');
  if (rowsB.length) {
    const width = fixed + names.length;
    b.getRange(5, 1, rowsB.length, width).setValues(rowsB).setBackgrounds(bgB).setVerticalAlignment('top');
    b.getRange(5, 5, rowsB.length, 1).setWrap(true);
    b.getRange(5, 16, rowsB.length, 1).setWrap(true);
    if (names.length) b.getRange(5, fixed + 1, rowsB.length, names.length).setNotes(notesB).setHorizontalAlignment('center');
  }
  b.setFrozenRows(4); b.setFrozenColumns(3);
  b.setColumnWidths(1, fixed, 90);
  b.setColumnWidth(2, 200); b.setColumnWidth(3, 200); b.setColumnWidth(5, 340); b.setColumnWidth(16, 240);
  if (names.length) b.setColumnWidths(fixed + 1, names.length, 84);

  return 'Updated the tabs "Analytics ' + label + '" and "Programs ' + label + '" (' + people.length + ' students, ' + g.programs.length + ' programs).';
}

// ------------------------------------------------------------
//  Export to Excel: every figure of the dashboard for one group, in one
//  workbook, students in attendance order (register number). The workbook is
//  a Google Sheet of its own in your Drive, "Foothold analytics export",
//  rewritten on every export (it never holds the Students or Progress tabs, so
//  no password or other login data leaves the course Sheet). The page then
//  gives you a link that downloads it as an .xlsx file.
// ------------------------------------------------------------
function exportClassWorkbook(choice) {
  choice = choice || 'ALL';
  const data = fhLoad_();
  if (!data.manifest) throw new Error('Could not read the course list from your course site. Open the class dashboard once and save the site address.');
  const model = fhAnalyse_(data.raw, data.manifest);
  const label = fhLabel_(choice);
  const people = fhPick_(model, choice).sort(fhRegCmp_);   // attendance order
  const g = fhGroup_(model, people);
  const tz = Session.getScriptTimeZone();
  const stamp = Utilities.formatDate(new Date(), tz, 'd MMM yyyy, h:mm a');
  const today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const pct = function (f) { return f == null ? '' : Math.round(f * 1000) / 10; };
  const reg = function (s) { return s.anon ? 'anonymous' : s.rollNo || s.login || ''; };
  const email = function (s) { return s.anon ? '' : (s.logins || []).filter(function (l) { return l.indexOf('@') > 0; })[0] || ''; };
  const cls = function (s) { return s.anon ? 'Anonymous' : s.cls || 'Not in a class'; };
  const progByKey = {};
  model.programs.forEach(function (p) { progByKey[p.key] = p; });

  // The workbook: reuse the one from last time, or make it.
  const props = PropertiesService.getScriptProperties();
  let book = null;
  try { const id = props.getProperty('FOOTHOLD_EXPORT_ID'); if (id) book = SpreadsheetApp.openById(id); } catch (e) { book = null; }
  if (!book) { book = SpreadsheetApp.create('Foothold analytics export'); props.setProperty('FOOTHOLD_EXPORT_ID', book.getId()); }
  const title = (data.manifest.courseTitle || 'Course') + ' analytics - ' + label + ' - ' + today;
  book.rename(title.replace(/[\\/:*?"<>|]/g, '-'));
  const keep = book.insertSheet('fh-tmp-' + Date.now());
  book.getSheets().forEach(function (sh) { if (sh.getSheetId() !== keep.getSheetId()) book.deleteSheet(sh); });

  const HEAD = '#EDE8DC', NAVY = '#16294A';
  let first = true;
  function sheet(name, heading, note, head, rows, widths) {
    let sh;
    if (first) { sh = keep.setName(name); first = false; } else sh = book.insertSheet(name);
    sh.getRange(1, 1).setValue(heading).setFontWeight('bold').setFontSize(13).setFontColor(NAVY);
    sh.getRange(2, 1).setValue(note).setFontColor('#40506A');
    if (head.length) sh.getRange(4, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground(HEAD).setWrap(true).setVerticalAlignment('top');
    if (rows.length && head.length) sh.getRange(5, 1, rows.length, head.length).setValues(rows).setVerticalAlignment('top');
    sh.setFrozenRows(4);
    (widths || []).forEach(function (w, i) { if (w) sh.setColumnWidth(i + 1, w); });
    return sh;
  }
  const intro = label + ', ' + stamp + '. Students in register-number order.';

  // 1. Summary
  const sum = [
    ['Group', label], ['Exported', stamp], ['Students', g.n], ['Signed up', g.signedUp], ['Active in the last 7 days', g.active7],
    ['Average course progress of those signed up (%)', pct(g.avgPct)], ['Stuck on a program now', g.stuckPeople], ['Earned the certificate', g.certs],
    ['Programs switched on for this group', g.programs.length],
    ['Programs solved (all students)', g.programs.reduce(function (t, o) { return t + o.solved; }, 0)],
    ['Active hours (all students)', Math.round(people.reduce(function (t, s) { return t + s.time; }, 0) / 360) / 10],
  ];
  const classRows = [];
  if (choice === 'ALL' || choice === 'EVERY') {
    model.classes.forEach(function (c) {
      const ps = model.people.filter(function (s) { return s.cls === c; }), cg = fhGroup_(model, ps);
      classRows.push(['Class ' + c, cg.n + ' students, ' + cg.signedUp + ' signed up, ' + cg.active7 + ' active this week, average progress ' + pct(cg.avgPct) + '%, ' + cg.stuckPeople + ' stuck, ' + cg.certs + ' certificates']);
    });
  }
  sheet('Summary', label + ': summary', intro, ['Figure', 'Value'], sum.concat(classRows), [340, 520]);

  // 1b. Class tests: one row per student, the mark of each test (one attempt)
  if (g.tests.length) {
    const headX = ['Reg No', 'Name', 'Email / login', 'Class'];
    const coveredX = {};
    g.tests.forEach(function (t) { t.unit.retestOf.forEach(function (id) { coveredX[id] = true; }); });
    const bestOfX = function (t) { let n = 0; g.tests.forEach(function (y) { if (t.unit.retestOf.indexOf(y.unit.id) !== -1) n += y.total; }); return n; };
    g.tests.forEach(function (t) {
      headX.push(t.unit.title + ' (out of ' + t.total + ')');
      t.parts.forEach(function (p) { headX.push(t.unit.title + ': ' + p.part + ' (out of ' + p.total + ')'); });
      if (t.unit.retestOf.length) headX.push('Best of ' + t.unit.retestOf.map(function (id) { const x = g.tests.filter(function (y) { return y.unit.id === id; })[0]; return x ? x.unit.title : id; }).join(' + ') + ' or ' + t.unit.title + ' (out of ' + bestOfX(t) + ')', 'Best of: which counts');
      headX.push(t.unit.title + ': wrong questions', t.unit.title + ': submitted');
      if (t.effort.known) headX.push(t.unit.title + ': effort check', t.unit.title + ': rushed questions', t.unit.title + ': minutes on the page / away', t.unit.title + ': times left the page');
      t.proctored = people.some(function (s) { var x = s.tests && s.tests[t.unit.id]; return x && (x.warn || x.closed); });
      if (t.proctored) headX.push(t.unit.title + ': warnings for leaving the page');
      t.anyLate = people.some(function (s) { var x = s.tests && s.tests[t.unit.id]; return x && x.late; });
      if (t.anyLate) headX.push(t.unit.title + ': answers arrived late (minutes)');
    });
    if (g.tests.length > 1) headX.push('Total (out of ' + g.tests.reduce(function (n, t) { return coveredX[t.unit.id] ? n : n + (t.unit.retestOf.length ? bestOfX(t) : t.total); }, 0) + ')');
    const rowsX = people.filter(function (s) { return !s.anon; }).map(function (s) {
      const row = [reg(s), s.name, email(s), cls(s)];
      let n = 0, any = false;
      g.tests.forEach(function (t) {
        const x = s.tests[t.unit.id], b = t.unit.retestOf.length ? (s.best || {})[t.unit.id] : null;
        if (!coveredX[t.unit.id]) { const v = t.unit.retestOf.length ? b : x; if (v) { n += v.score; any = true; } }
        row.push(x ? x.score : 'not sat');
        t.parts.forEach(function (p) { const v = x && x.parts && x.parts[p.part]; row.push(v ? v[0] : x ? 'not known' : ''); });
        if (t.unit.retestOf.length) row.push(b ? b.score : '', b ? (b.from === 'retest' ? 'retest (scaled)' : 'tests') : '');
        row.push(x && x.wrong ? (x.wrong.length ? 'Q' + x.wrong.join(', Q') : 'none') : '',
          x && x.at ? Utilities.formatDate(new Date(x.at), tz, 'd MMM yyyy, h:mm a') : '');
        if (t.effort.known) {
          const e = x && x.effort;
          row.push(e ? e.name : x ? 'not known' : '', e ? e.flags.map(function (f) { return f.text; }).join('; ') : '',
            e ? Math.round(e.act / 60) + ' / ' + Math.round(e.away / 60) : '', e ? (e.leaves ? e.leftText : 0) : '');
        }
        if (t.proctored) row.push(x ? (x.closed ? 'submitted for leaving after ' + Math.min(x.warn, 3) + ' warnings' : x.warn || 0) : '');
        if (t.anyLate) row.push(x ? x.late || 0 : '');
      });
      if (g.tests.length > 1) row.push(any ? Math.round(n * 100) / 100 : '');
      return row;
    });
    const testNote = g.tests.map(function (t) {
      return t.unit.title + ': ' + t.takers + ' sat it, ' + t.absent.length + ' not yet' + (t.takers ? ', average ' + Math.round(t.avg * 10) / 10 + ' of ' + t.total + ', highest ' + t.max + ', lowest ' + t.min : '') + '.'
        + (t.effort.known ? ' Effort check: ' + t.effort.ok + ' worked through it, ' + t.effort.some + ' some rushing, ' + t.effort.rushed + ' clicked through (a pick soon after a hint, a fast wrong first pick, or a program done faster than a beginner can type); ' + t.effort.left + ' left the page at least once.' : '');
    }).join(' ');
    sheet('Class tests', label + ': class test marks', intro + ' ' + testNote, headX, rowsX, [110, 190, 220, 110]).setFrozenColumns(2);
    const headTQ = ['Test', 'Question no', 'Question', 'Wrong', 'Papers counted', 'Wrong %'];
    const rowsTQ = [];
    g.tests.forEach(function (t) { t.questions.forEach(function (q) { rowsTQ.push([t.unit.title, q.n, q.text, q.wrong, q.takers, pct(q.rate)]); }); });
    const shTQ = sheet('Test questions', label + ': class test questions, most often wrong first', intro + ' Question numbers follow the answer key (students saw them shuffled).', headTQ, rowsTQ, [200, 80, 420]);
    if (rowsTQ.length) shTQ.getRange(5, 3, rowsTQ.length, 1).setWrap(true);
  }

  // 2. Students: one row per student
  const headS = ['Reg No', 'Name', 'Email / login', 'Class', 'Status', 'Course progress %', 'Lessons covered (80%+)', 'Lessons required',
    'Programs solved', 'Programs switched on', 'Programs to go', 'Stuck now', 'Tried, not solved', 'Persevered (solved after 4+ tries)', 'Solved after opening the solution', 'Stuck on (lesson and program)',
    'Crucibles done', 'Crucibles', 'Feedback given', 'Certificate', 'Quiz first try %', 'Quizzes taken', 'Active minutes',
    'Days active this week', 'Days active last week', 'Days active 2 weeks ago', 'Days active 3 weeks ago', 'Days active in 30 days',
    'First active', 'Last active', 'Days since last active', 'Sections skipped', 'Make It skipped (lessons)', 'Extra Miles walked', 'Extra Miles (which)', 'AI tutor questions'];
  const rowsS = people.map(function (s) {
    const stuckOn = Object.keys(s.ps).filter(function (k) { return s.ps[k].st === 'stuck'; })
      .map(function (k) { const p = progByKey[k]; return p.code + ' ' + p.title; }).join('; ');
    return [reg(s), s.name, email(s), cls(s), s.status, pct(s.pct), s.covered, s.nReq, s.solved, s.total, s.toGo, s.stuck, s.tried, s.kept, s.opened, stuckOn,
      s.crucibles, s.crucTotal, s.feedback ? 'yes' : 'no', s.cert ? 'yes' : 'no', s.quizPct === null ? '' : pct(s.quizPct), s.quizN, Math.round(s.time / 60),
      s.weeks[0], s.weeks[1], s.weeks[2], s.weeks[3], s.d30, s.first ? s.first.slice(0, 10) : '', s.last ? s.last.slice(0, 10) : 'never',
      s.idle === null ? '' : s.idle, s.skips, s.makeSkip, s.milesN, s.miles.join('; '), s.askN];
  });
  const shS = sheet('Students', label + ': students', intro, headS, rowsS, [110, 190, 220, 110]);
  shS.setFrozenColumns(2);
  if (rowsS.length) shS.getRange(5, 16, rowsS.length, 1).setWrap(true);
  shS.setColumnWidth(16, 320);

  // 3. Lessons: % of each lesson's programs solved, per student
  const lessons = model.units.filter(function (u) { return !u.test && people.some(function (s) { return model.visOf(s.cls).units[u.id]; }); });
  const headL = ['Reg No', 'Name', 'Class'].concat(lessons.map(function (u) { return (u.lesson || u.code) + ' ' + u.title; }));
  const rowsL = people.map(function (s) {
    const vis = model.visOf(s.cls);
    return [reg(s), s.name, cls(s)].concat(lessons.map(function (u) { return vis.units[u.id] ? pct(s.unitFrac[u.id] || 0) : 'off'; }));
  });
  sheet('Lesson progress', label + ': lesson progress (% of each lesson done)', intro + ' off = lesson switched off for that class.', headL, rowsL, [110, 190, 110]).setFrozenColumns(2);

  // 4. Lesson details: time, quiz and skipped pages, per student and lesson
  const headD = ['Reg No', 'Name', 'Class', 'Module', 'Lesson', 'Title', 'Done %', 'Programs solved', 'Programs', 'Minutes in lesson', 'Quiz first try score', 'Quiz total', 'Wrong questions', 'Pages skipped'];
  const rowsD = [];
  people.forEach(function (s) {
    const vis = model.visOf(s.cls);
    lessons.forEach(function (u) {
      if (!vis.units[u.id]) return;
      const progs = u.programs.filter(function (p) { return vis.progs[p.key]; });
      const solved = progs.filter(function (p) { const x = s.ps[p.key]; return x && fhSolved_(x.st); }).length;
      const q = s.quiz[u.id], t = s.timeByUnit[u.id] || 0, sk = s.skipsByUnit[u.id] || 0;
      if (!t && !q && !sk && !solved && !(s.unitFrac[u.id] > 0)) return;
      rowsD.push([reg(s), s.name, cls(s), u.modShort, u.lesson || u.code, u.title, pct(s.unitFrac[u.id] || 0), solved, progs.length, Math.round(t / 6) / 10,
        q ? q.first.score : '', q ? q.first.total : '', q && q.first.wrong.length ? 'Q' + q.first.wrong.join(', Q') : '', sk]);
    });
  });
  sheet('Lesson details', label + ': each student in each lesson they opened', intro, headD, rowsD, [110, 190, 110, 90, 110, 240]).setFrozenColumns(2);

  // 5. Programs: one row per program, one column per student
  const headP = ['Module', 'Lesson', 'Program', 'Type', 'What the program asks', 'Students it is on for', 'Solved', 'Persevered (solved after 4+ tries)', 'Solved after opening the solution', 'Stuck', 'Tried, not solved',
    'Not started', 'Median minutes to solve', 'Average tries', 'Opened the solution (solved or not)', 'Most common error', 'Where they get stuck', 'AI tutor questions'];
  const fixed = headP.length;
  const rowsP = g.programs.map(function (o) {
    const p = o.p;
    const row = [p.modShort, p.code + ' ' + p.unitTitle, p.title, p.kindLabel, p.desc, o.eligible, o.solved, o.kept, o.opened, o.stuck, o.tried, o.none,
      fhMins_(o.medSecs), o.avgTries ? Math.round(o.avgTries * 10) / 10 : '', o.sol, o.topErr ? o.topErr.k + ' (' + o.topErr.n + ')' : '', o.topFail ? o.topFail.k + ' (' + o.topFail.n + ')' : '', o.asks];
    people.forEach(function (s) {
      if (!model.visOf(s.cls).progs[p.key]) { row.push('off'); return; }
      const x = s.ps[p.key];
      row.push(!x ? '' : fhSolved_(x.st) ? 'solved' + (x.t ? ' ' + x.t : '') + (x.st === 'kept' ? ' persevered' : x.st === 'opened' ? ' opened solution' : '') : x.st + (x.t ? ' ' + x.t : ''));
    });
    return row;
  });
  const shP = sheet('Programs', label + ': every program', intro + ' Student columns: solved N = solved in N tries, persevered = 4+ tries without opening the solution, opened solution = solved after opening it, stuck N = not solved after N failed checks, tried = opened but not solved, off = switched off, blank = not started.',
    headP.concat(people.map(function (s) { return reg(s) + ' ' + s.name; })), rowsP, [80, 200, 200, 90, 320]);
  shP.setFrozenColumns(3);
  if (rowsP.length) shP.getRange(5, 5, rowsP.length, 1).setWrap(true);

  // 6. Program attempts: one row per student and program they worked on
  const headA = ['Reg No', 'Name', 'Class', 'Module', 'Lesson', 'Program', 'Type', 'Status', 'Tries', 'Runs', 'Minutes', 'Hints opened', 'Opened the solution', 'Solved on', 'Errors', 'Last failed test', 'AI tutor questions', 'What they asked the AI tutor'];
  const ST = { done: 'solved', kept: 'persevered (solved after 4+ tries)', opened: 'solved after opening the solution', stuck: 'stuck', tried: 'tried, not solved' };
  const rowsA = [];
  people.forEach(function (s) {
    model.programs.forEach(function (p) {
      const asked = (s.asks || {})[p.key] || [];
      if (!s.ps[p.key] && !asked.length) return;
      const x = s.ps[p.key] || { st: 'asked the AI tutor, no try recorded' };
      rowsA.push([reg(s), s.name, cls(s), p.modShort, p.code + ' ' + p.unitTitle, p.title, p.kindLabel, ST[x.st] || x.st, x.t || '', x.r || '', fhMins_(x.s), x.h || '', x.v ? 'yes' : '',
        x.at ? x.at.slice(0, 10) : '', Object.keys(x.e || {}).map(function (k) { return k + (x.e[k] > 1 ? ' x' + x.e[k] : ''); }).join(', '), x.st === 'stuck' || x.st === 'tried' ? x.lf || '' : '',
        asked.length || '', asked.map(function (a, i) { return (i + 1) + '. ' + a.q; }).join('\n').slice(0, 40000)]);
    });
  });
  sheet('Program attempts', label + ': every program each student worked on', intro, headA, rowsA, [110, 190, 110, 80, 200, 200, 90, 200]).setFrozenColumns(2);

  // 7. Exercise types and modules
  const headK = ['Exercise type', 'Programs', 'Times started', 'Solved %', 'Median minutes to solve', 'Average tries', 'Persevered, % of solved', 'Solved after opening the solution, % of solved', 'Stuck or tried %', 'Opened the solution %'];
  const rowsK = g.kinds.map(function (k) { return [k.label, k.programs, k.started, pct(k.solveRate), fhMins_(k.medSecs), k.avgTries ? Math.round(k.avgTries * 10) / 10 : '', pct(k.keptRate), pct(k.openedRate), pct(k.stuckRate), pct(k.solRate)]; });
  sheet('Exercise types', label + ': by exercise type', intro, headK, rowsK, [160]);
  const headM = ['Module', 'Title', 'Programs', 'Solved % (all students)', 'Persevered', 'Solved after opening the solution', 'Stuck or tried', 'Average minutes per solved program', 'Most common error'];
  const rowsM = g.modules.map(function (m) { return [m.short, m.title, m.programs, pct(m.done), m.kept, m.opened, m.stuck, m.solved ? fhMins_(m.secs / m.solved) : '', m.topErr ? m.topErr.k : '']; });
  sheet('Modules', label + ': by module', intro, headM, rowsM, [100, 260]);

  // 8. Quiz questions and errors
  const headQ = ['Lesson', 'Title', 'Question no', 'Question', 'Wrong on the first try', 'Took the quiz', 'Wrong %'];
  const rowsQ = g.quiz.map(function (q) { return [q.unit.lesson || q.unit.code, q.unit.title, q.n, q.text, q.wrong, q.takers, pct(q.rate)]; });
  const shQ = sheet('Quiz questions', label + ': quiz questions, most often wrong first', intro, headQ, rowsQ, [110, 220, 80, 420]);
  if (rowsQ.length) shQ.getRange(5, 4, rowsQ.length, 1).setWrap(true);
  const headE = ['Error', 'Times', 'Modules where it happens most'];
  const rowsE = g.errors.map(function (e) { return [e.k, e.n, e.mods.map(function (m) { return m.m + ' ' + m.n; }).join(', ')]; });
  sheet('Errors', label + ': errors students hit most', intro, headE, rowsE, [320, 80, 320]);

  // 9. Attendance: days active, one column per day for the last 28 days
  const days = [];
  for (let i = 27; i >= 0; i--) days.push(Utilities.formatDate(new Date(Date.now() - i * 86400000), tz, 'dd MMM'));
  const headT = ['Reg No', 'Name', 'Class', 'This week', 'Last week', '2 weeks ago', '3 weeks ago', 'Last 30 days', 'Last active'].concat(days);
  const rowsT = people.map(function (s) {
    return [reg(s), s.name, cls(s), s.weeks[0], s.weeks[1], s.weeks[2], s.weeks[3], s.d30, s.last ? s.last.slice(0, 10) : 'never']
      .concat(days.map(function (d, i) { return s.strip.charAt(i) === '1' ? 1 : ''; }));
  });
  rowsT.push(['', 'Students active that day', '', '', '', '', '', '', ''].concat(g.daily));
  const shT = sheet('Attendance', label + ': days active (use of the course, not classroom presence)', intro + ' 1 = worked in the course that day.', headT, rowsT, [110, 190, 110]);
  shT.setFrozenColumns(2);
  if (days.length) shT.setColumnWidths(10, days.length, 52);

  // 10. Needs attention
  const att = [];
  people.forEach(function (s) {
    if (s.status === 'Not signed up') att.push([reg(s), s.name, cls(s), 'On the roster but not signed up', '']);
    if (s.status === 'Not started') att.push([reg(s), s.name, cls(s), 'Signed up but not started', '']);
    if (s.status === 'Inactive') att.push([reg(s), s.name, cls(s), 'Gone quiet (7 days or more)', 'Last active ' + (s.last ? s.last.slice(0, 10) : 'never') + ', ' + Math.round(s.pct * 100) + '% done']);
    if (s.stuck > 0) att.push([reg(s), s.name, cls(s), 'Stuck on programs', Object.keys(s.ps).filter(function (k) { return s.ps[k].st === 'stuck'; }).map(function (k) { return progByKey[k].code + ' ' + progByKey[k].title; }).join('; ')]);
    if (s.makeSkip >= 2) att.push([reg(s), s.name, cls(s), 'Skipping the Make It tasks', s.makeSkip + ' lessons covered without the final program']);
  });
  const shN = sheet('Needs attention', label + ': needs attention', intro, ['Reg No', 'Name', 'Class', 'What', 'Details'], att, [110, 190, 110, 230, 420]);
  if (att.length) shN.getRange(5, 5, att.length, 1).setWrap(true);

  book.setActiveSheet(book.getSheets()[0]);
  SpreadsheetApp.flush();
  const id = book.getId();
  let user = '';
  try { user = Session.getActiveUser().getEmail(); } catch (e) { user = ''; }
  const au = user ? '&authuser=' + encodeURIComponent(user) : '';
  return JSON.stringify({
    message: 'Exported ' + people.length + ' students and ' + g.programs.length + ' programs (' + label + ').',
    xlsx: 'https://docs.google.com/spreadsheets/d/' + id + '/export?format=xlsx' + au,
    sheet: 'https://docs.google.com/spreadsheets/d/' + id + '/edit' + (user ? '?authuser=' + encodeURIComponent(user) : ''),
    name: book.getName() + '.xlsx',
  });
}

// Every class tab, plus any group tab you made from the dashboard. Run by the
// hourly trigger and by the menu.
function refreshAnalyticsTabs() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(60000)) return 'Another update is running. Try again in a minute.';
  try {
    const data = fhLoad_();
    if (!data.manifest) { console.log('Could not read course-manifest.json from the course site.'); return 'Could not read the course list from your course site.'; }
    const model = fhAnalyse_(data.raw, data.manifest);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    fhWriteReach_(model);
    const choices = model.classes.slice();
    Object.keys(FH_GROUPS).forEach(function (k) { if (ss.getSheetByName('Analytics ' + FH_GROUPS[k])) choices.push(k); });
    if (!choices.length) return 'Updated Course reach. There are no roster classes yet: add one with Foothold → Add a class roster tab.';
    choices.forEach(function (c) { fhWriteTabs_(model, c); });
    return 'Updated Course reach and the analytics tabs for ' + choices.map(fhLabel_).join(', ') + '.';
  } finally {
    lock.releaseLock();
  }
}

function refreshAnalyticsTabsFromMenu() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.toast('Reading the Sheet and updating the analytics tabs...', 'Foothold', 30);
  ss.toast(refreshAnalyticsTabs(), 'Foothold', 15);
}

// Menu: update the tabs every hour from now on (and once right now).
function installAnalyticsTrigger() {
  ScriptApp.getProjectTriggers()
    .filter(function (t) { return t.getHandlerFunction() === 'refreshAnalyticsTabs'; })
    .forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('refreshAnalyticsTabs').timeBased().everyHours(1).create();
  const msg = refreshAnalyticsTabs();
  SpreadsheetApp.getUi().alert('The class analytics tabs will now update themselves every hour.\n\n' + msg);
}

// ------------------------------------------------------------
//  The page. Plain HTML + JavaScript, no outside libraries.
// ------------------------------------------------------------
const CLASS_DASHBOARD_HTML = String.raw`<!doctype html>
<html><head><meta charset="utf-8"><base target="_top">
<style>
  :root { --bg:#F1EEE6; --card:#FFFFFF; --border:#E7E0D2; --ink:#16294A; --soft:#40506A; --muted:#8A97AB;
          --good:#1F7A4D; --warn:#B0651F; --bad:#B0322F; --track:#EDE8DC; --accent:#16294A;
          --c-done:#D9EFE2; --c-hard:#FBE7C6; --c-kept:#D8E6F4; --kept:#1F4F85; --c-stuck:#F6D3D1; --c-tried:#FBEDEC; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--ink); font:14px/1.5 system-ui,-apple-system,"Segoe UI",Arial,sans-serif; }
  .wrap { padding:16px 20px 40px; }
  h1 { font-size:19px; margin:0; } h2 { font-size:15px; margin:0 0 8px; } h3 { font-size:14px; margin:14px 0 6px; }
  .sub { color:var(--soft); font-size:13px; }
  .bar { display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin:12px 0 4px; }
  .tiles { display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:10px; margin:12px 0; }
  .tile { background:var(--card); border:1px solid var(--border); border-radius:10px; padding:10px 12px; }
  .tile .n { font-size:24px; font-weight:700; line-height:1.2; } .tile .l { color:var(--soft); font-size:12.5px; }
  .tabs { display:flex; gap:6px; margin:6px 0 12px; flex-wrap:wrap; align-items:center; }
  .tab { padding:6px 13px; border-radius:999px; border:1.5px solid var(--border); background:var(--card); color:var(--soft); cursor:pointer; font:inherit; font-size:13.5px; }
  .tab.on { background:var(--accent); border-color:var(--accent); color:#fff; font-weight:700; }
  .spacer { flex:1; }
  input[type=search], input[type=text], select { font:inherit; padding:6px 10px; border:1px solid var(--border); border-radius:8px; background:var(--card); color:var(--ink); }
  input[type=search] { min-width:200px; }
  button.act { font:inherit; padding:6px 13px; border-radius:8px; border:1px solid var(--border); background:var(--card); color:var(--ink); cursor:pointer; font-weight:600; }
  button.act.primary { background:var(--accent); color:#fff; border-color:var(--accent); }
  .card { background:var(--card); border:1px solid var(--border); border-radius:10px; overflow:auto; }
  table { border-collapse:collapse; width:100%; }
  th, td { padding:7px 10px; text-align:left; border-bottom:1px solid var(--border); white-space:nowrap; }
  th { position:sticky; top:0; background:var(--card); font-size:12px; color:var(--soft); cursor:pointer; user-select:none; z-index:1; }
  th.num, td.num { text-align:right; font-variant-numeric:tabular-nums; }
  tbody tr:hover { background:#FAF8F3; } tbody tr.pick { cursor:pointer; }
  td.wrapok { white-space:normal; min-width:220px; }
  .meter { display:inline-block; width:80px; height:7px; border-radius:4px; background:var(--track); vertical-align:middle; margin-right:8px; overflow:hidden; }
  .meter i { display:block; height:100%; border-radius:4px; }
  .pill { display:inline-block; padding:1px 8px; border-radius:999px; font-size:12px; border:1px solid var(--border); color:var(--soft); white-space:nowrap; }
  .pill.good { border-color:var(--good); color:var(--good); } .pill.warn { border-color:var(--warn); color:var(--warn); } .pill.bad { border-color:var(--bad); color:var(--bad); }
  .st { display:inline-block; padding:1px 8px; border-radius:6px; font-size:12px; font-weight:600; white-space:nowrap; }
  .st.done { background:var(--c-done); color:var(--good); } .st.hard, .st.opened { background:var(--c-hard); color:var(--warn); } .st.kept { background:var(--c-kept); color:var(--kept); }
  .st.stuck { background:var(--c-stuck); color:var(--bad); } .st.tried { background:var(--c-tried); color:var(--bad); } .st.none { background:var(--track); color:var(--muted); }
  .kind { font-size:11px; font-weight:700; letter-spacing:.5px; color:var(--soft); }
  .muted { color:var(--muted); } .small { font-size:12.5px; }
  .note { background:var(--card); border:1px dashed var(--border); border-radius:10px; padding:10px 14px; color:var(--soft); margin-top:12px; font-size:13px; }
  .err { background:#FBEDEC; border:1px solid var(--bad); color:var(--bad); border-radius:10px; padding:12px 14px; margin:12px 0; }
  .ok { background:#EAF5EE; border:1px solid var(--good); color:var(--good); border-radius:10px; padding:8px 12px; margin:8px 0; }
  ul.plain { margin:6px 0 0; padding-left:18px; } ul.plain li { margin:3px 0; }
  .cols { display:grid; grid-template-columns:1fr 1fr; gap:14px; } .pad { padding:12px 14px; }
  table.map td.cell { padding:0; text-align:center; min-width:34px; font-size:11.5px; font-weight:700; border-left:1px solid #fff; }
  table.map th.ph { writing-mode:vertical-rl; transform:rotate(180deg); white-space:nowrap; height:150px; font-weight:600; padding:6px 4px; max-height:150px; overflow:hidden; text-overflow:ellipsis; }
  table.map td.name { position:sticky; left:0; background:var(--card); z-index:1; }
  .c-done { background:var(--c-done); color:var(--good); } .c-opened { background:var(--c-hard); color:var(--warn); } .c-kept { background:var(--c-kept); color:var(--kept); }
  .c-stuck { background:var(--c-stuck); color:var(--bad); } .c-tried { background:var(--c-tried); color:var(--bad); } .c-off { background:repeating-linear-gradient(45deg,#f3f1ec,#f3f1ec 3px,#e9e5dc 3px,#e9e5dc 6px); }
  .legend span { display:inline-block; padding:1px 8px; border-radius:5px; margin-right:6px; font-size:12px; }
  .strip { display:inline-flex; gap:2px; vertical-align:middle; } .strip i { width:8px; height:14px; border-radius:2px; background:var(--track); display:block; } .strip i.on { background:var(--good); }
  .overlay { position:fixed; inset:0; background:rgba(22,41,74,.35); display:none; z-index:20; }
  .panel { position:fixed; top:16px; bottom:16px; left:50%; transform:translateX(-50%); width:min(1180px,96vw); background:var(--bg); border-radius:12px; box-shadow:0 10px 40px rgba(0,0,0,.25); overflow:auto; z-index:21; display:none; }
  .panel .head { position:sticky; top:0; background:var(--card); border-bottom:1px solid var(--border); padding:12px 16px; z-index:2; }
  .panel .body { padding:12px 16px 30px; }
  .lesson { background:var(--card); border:1px solid var(--border); border-radius:10px; margin:8px 0; overflow:hidden; }
  .lesson .lh { padding:8px 12px; background:#FAF8F3; border-bottom:1px solid var(--border); display:flex; gap:12px; align-items:center; flex-wrap:wrap; }
  .lesson table td { vertical-align:top; } .desc { color:var(--soft); font-size:12.5px; white-space:normal; max-width:520px; }
  .lesson tr.asked td { background:#F6F9FC; padding:6px 12px 10px; white-space:normal; } .lesson tr.asks0 > td { border-bottom:0; }
  .ask { border-left:3px solid var(--c-kept); padding:2px 0 2px 10px; margin:6px 0 0; max-width:900px; overflow-wrap:anywhere; } .ask .q { white-space:pre-wrap; }
  .ask summary { cursor:pointer; color:var(--soft); } .ask .a { white-space:pre-wrap; color:var(--soft); padding:4px 0 0; }
  .days { display:flex; gap:3px; align-items:flex-end; height:70px; } .days div { flex:1; background:var(--good); border-radius:3px 3px 0 0; min-height:2px; opacity:.85; }
  @media (max-width:1000px) { .tiles { grid-template-columns:repeat(3,1fr); } .cols { grid-template-columns:1fr; } }
</style></head>
<body><div class="wrap">
  <div style="display:flex;align-items:baseline;gap:12px;flex-wrap:wrap">
    <h1 id="title">Class dashboard</h1><span class="sub" id="stamp">Reading the Sheet…</span>
  </div>
  <div id="problem"></div>
  <div id="app" style="display:none">
    <div class="bar">
      <label class="sub" for="cls"><strong>Class</strong></label> <select id="cls"></select>
      <input type="search" id="q" placeholder="Find a student…">
      <span class="spacer"></span>
      <button class="act primary" id="excel" title="Every figure for the class picked here, in one Excel workbook: students, lessons, programs, quiz, errors, attendance">Export to Excel</button>
      <button class="act" id="export" title="Writes this class to the tabs Analytics and Programs in your Sheet">Update this class's tabs in the Sheet</button>
    </div>
    <div id="msg"></div>
    <div class="tiles" id="tiles"></div>
    <div class="tabs" id="tabs">
      <button class="tab on" data-view="students">Students</button>
      <button class="tab" data-view="tests">Class tests</button>
      <button class="tab" data-view="map">Progress map</button>
      <button class="tab" data-view="programs">Programs</button>
      <button class="tab" data-view="kinds">By exercise type</button>
      <button class="tab" data-view="quiz">Quiz and errors</button>
      <button class="tab" data-view="activity">Attendance</button>
      <button class="tab" data-view="classes">Classes</button>
      <button class="tab" data-view="reach">Since the start</button>
      <button class="tab" data-view="attention">Needs attention</button>
    </div>
    <div id="view"></div>
    <div class="note">
      <strong>Reading these numbers.</strong> A program is <span class="st done">solved</span> in 1 to 3 tries,
      <span class="st kept">persevered</span> when it was solved after 4 or more tries without opening the solution,
      <span class="st opened">opened, then solved</span> when the student opened the solution before solving it, however many tries it took
      (the column "Opened solution" also counts those who have not solved it yet),
      <span class="st stuck">stuck</span> when it is still unsolved after 2 or more failed checks, 5 minutes of work or the solution opened, and
      <span class="st tried">tried</span> when it was opened and worked on but not solved. Time counts only minutes when the student was typing,
      clicking or scrolling in that program. Time, tries on unsolved programs, hints and quiz answers are recorded from the day this version of the
      course site was published, so older work shows "–". Questions to the AI tutor appear under the program they were asked on, in each student's page. Lessons and pages switched off for a class do not count against it.
    </div>
  </div>
</div>
<div class="overlay" id="overlay"></div>
<div class="panel" id="panel"></div>
<script>
/*FH_SHARED*/

var S = { model:null, group:null, cls:'ALL', view:'students', q:'', open:null, mapMod:'', progMod:'', progOpen:null, detailFilter:'all',
  sort:{ key:'reg', dir:1 }, psort:{ key:'difficulty', dir:-1 }, asort:{ key:'reg', dir:1 }, tsort:{ key:'reg', dir:1 } };
var GROUPS = { ALL:'All my classes', NONE:'Not in any class', ANON:'Anonymous visitors', EVERY:'Everyone' };
var DAY = 86400000;
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
function pctTxt(f) { return Math.round(f * 100) + '%'; }
function meter(f) { var c = f >= 0.8 ? 'var(--good)' : f > 0 ? 'var(--warn)' : 'transparent'; return '<span class="meter"><i style="width:' + Math.round(f * 100) + '%;background:' + c + '"></i></span>'; }
function mins(sec) { if (!sec) return '<span class="muted">–</span>'; var m = sec / 60; if (m < 1) return Math.round(sec) + ' s'; if (m < 10) return (Math.round(m * 10) / 10) + ' min'; m = Math.round(m); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + (m % 60) + ' min'; }
function ago(iso) { if (!iso) return 'never'; var d = Math.floor((S.model.now - new Date(iso).getTime()) / DAY); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago'; }
function dash(v, f) { return v ? (f ? f(v) : v) : '<span class="muted">–</span>'; }
function problem(html) { $('problem').innerHTML = html; }
var ST_LABEL = { done:'solved', kept:'persevered', opened:'opened, then solved', stuck:'stuck', tried:'tried, not solved', none:'not started' };
function stChip(st) { return '<span class="st ' + st + '">' + ST_LABEL[st] + '</span>'; }
function statusPill(s) { var c = s.status === 'Finished' ? 'good' : s.status === 'Inactive' ? 'warn' : s.status === 'Not started' || s.status === 'Not signed up' ? 'bad' : ''; return '<span class="pill ' + c + '">' + s.status + '</span>'; }
function strip(s) { var h = '<span class="strip" title="Last 28 days, oldest on the left">'; for (var i = 0; i < 28; i++) h += '<i class="' + (s.strip.charAt(i) === '1' ? 'on' : '') + '"></i>'; return h + '</span>'; }

// ── loading ──
function load() {
  google.script.run.withSuccessHandler(start).withFailureHandler(function (e) { problem('<div class="err">Could not read the Sheet: ' + esc(e.message) + '</div>'); }).classDashboardData();
}
function start(json) {
  var d = JSON.parse(json);
  if (!d.manifest) return askSite(d.raw.sites.length ? 'Could not read the course list from ' + d.raw.sites.join(' or ') + ' . Is the address right, and has the site been published since this feature was added?' : '');
  problem('');
  S.model = fhAnalyse_(d.raw, d.manifest);
  var m = S.model;
  var opts = '<option value="ALL">' + GROUPS.ALL + ' (' + m.people.filter(function (s) { return s.onRoster; }).length + ')</option>';
  m.classes.forEach(function (c) { opts += '<option value="' + esc(c) + '">' + esc(c) + ' (' + m.people.filter(function (s) { return s.cls === c; }).length + ')</option>'; });
  opts += '<option value="NONE">' + GROUPS.NONE + ' (' + m.people.filter(function (s) { return !s.onRoster && !s.anon; }).length + ')</option>';
  opts += '<option value="ANON">' + GROUPS.ANON + ' (' + m.people.filter(function (s) { return s.anon; }).length + ')</option>';
  opts += '<option value="EVERY">' + GROUPS.EVERY + ' (' + m.people.length + ')</option>';
  $('cls').innerHTML = opts;
  if (!m.classes.length) { S.cls = 'EVERY'; $('msg').innerHTML = '<div class="note">There are no class roster tabs yet, so everyone is shown. Add one with Foothold → Add a class roster tab.</div>'; }
  $('cls').value = S.cls;
  S.mapMod = S.progMod = '';
  $('title').textContent = (d.manifest.courseTitle || 'Course') + ' — class dashboard';
  $('stamp').textContent = 'Figures as of ' + new Date(d.raw.now).toLocaleString();
  $('app').style.display = '';
  regroup();
}
function askSite(why) {
  $('stamp').textContent = '';
  problem('<div class="err">' + (why ? esc(why) + '<br>' : '') + 'Paste the web address of your course site (for example https://yourname.github.io/course_java/):<br><br>'
    + '<input type="text" id="site" style="min-width:420px"> <button class="act" id="saveSite">Save</button></div>');
  $('saveSite').onclick = function () {
    google.script.run.withSuccessHandler(function () { problem('<div class="ok">Saved. Reading the course list…</div>'); load(); })
      .withFailureHandler(function (e) { askSite(e.message); }).saveSiteUrl($('site').value);
  };
}

function inGroup(s) {
  if (S.cls === 'ALL') return s.onRoster;
  if (S.cls === 'NONE') return !s.onRoster && !s.anon;
  if (S.cls === 'ANON') return !!s.anon;
  if (S.cls === 'EVERY') return true;
  return s.cls === S.cls;
}
function groupPeople() { return S.model.people.filter(inGroup).sort(fhRegCmp_); }   // attendance order
function shown() { var q = S.q.toLowerCase(); return groupPeople().filter(function (s) { return !q || (s.name + ' ' + s.rollNo + ' ' + s.login).toLowerCase().indexOf(q) !== -1; }); }
function regroup() { S.group = fhGroup_(S.model, groupPeople()); render(); }

function render() {
  var g = S.group;
  $('tiles').innerHTML = [
    S.cls === 'ANON' ? [g.n, 'anonymous visitors (one per browser)'] : [g.n, 'students'],
    S.cls === 'ANON' ? [groupPeople().reduce(function (t, s) { return t + s.solved; }, 0), 'programs solved'] : [g.signedUp, 'signed up'],
    [g.active7, 'active in the last 7 days'], [pctTxt(g.avgPct), S.cls === 'ANON' ? 'average progress' : 'average progress (signed up)'],
    [g.stuckPeople, 'stuck on a program now'], [g.certs, 'earned the certificate']
  ].map(function (t) { return '<div class="tile"><div class="n">' + t[0] + '</div><div class="l">' + t[1] + '</div></div>'; }).join('');
  var v = S.view;
  if (v === 'students') renderStudents(); else if (v === 'tests') renderTests(); else if (v === 'map') renderMap(); else if (v === 'programs') renderPrograms();
  else if (v === 'kinds') renderKinds(); else if (v === 'quiz') renderQuiz(); else if (v === 'activity') renderActivity();
  else if (v === 'classes') renderClasses(); else if (v === 'reach') renderReach(); else renderAttention();
}

// ── sorting ──
function head(cols, sort) { return '<tr>' + cols.map(function (c) { return '<th class="' + (c[2] ? 'num' : '') + '" data-key="' + c[0] + '">' + c[1] + (sort && sort.key === c[0] ? (sort.dir > 0 ? ' ▲' : ' ▼') : '') + '</th>'; }).join('') + '</tr>'; }
function val(x, k) { var v = typeof k === 'function' ? k(x) : x[k]; return v == null ? -1 : v; }
function sortBy(list, sort, keyFn) { if (sort.key === 'reg') return list.slice().sort(function (a, b) { return sort.dir * fhRegCmp_(a, b); }); return list.slice().sort(function (a, b) { var x = keyFn ? keyFn(a, sort.key) : val(a, sort.key), y = keyFn ? keyFn(b, sort.key) : val(b, sort.key); if (typeof x === 'string') return sort.dir * x.localeCompare(y); return sort.dir * ((x || 0) - (y || 0)); }); }
function bindSort(sort) {
  Array.prototype.forEach.call(document.querySelectorAll('#view th[data-key]'), function (th) {
    th.onclick = function () { var k = th.getAttribute('data-key'); if (sort.key === k) sort.dir = -sort.dir; else { sort.key = k; sort.dir = /^(reg|name|cls|title|kind|status|order|code)$/.test(k) ? 1 : -1; } render(); };
  });
}
function bindPick() { Array.prototype.forEach.call(document.querySelectorAll('#view [data-id]'), function (el) { el.onclick = function () { openStudent(el.getAttribute('data-id')); }; }); }
function regOf(s) { return s.anon ? '' : s.rollNo || s.login || ''; }
function nameCell(s, noReg) { return '<strong>' + esc(s.name) + '</strong>' + (noReg ? '' : s.rollNo && s.rollNo !== s.name ? ' <span class="muted small">' + esc(s.rollNo) + '</span>' : s.login && s.login !== s.name ? ' <span class="muted small">' + esc(s.login) + '</span>' : ''); }

// ── Students ──
function renderStudents() {
  var cols = [['reg','Reg No'],['name','Student'],['cls','Class'],['pct','Course progress'],['solved','Programs solved',1],['stuck','Stuck now',1],['kept','Persevered',1],['opened','Opened, then solved',1],['askN','Tutor questions',1],['crucibles','Crucibles',1],['milesN','Extra Miles',1],['quizPct','Quiz, first try',1],['time','Active time',1],['d7','Days active (7)',1],['last','Last active'],['status','Status']];
  var rows = sortBy(shown(), S.sort).map(function (s) {
    return '<tr class="pick" data-id="' + esc(s.id) + '"><td class="small">' + esc(regOf(s)) + '</td><td>' + nameCell(s, true) + '</td><td>' + esc(s.cls || '–') + '</td><td>' + meter(s.pct) + pctTxt(s.pct) + '</td>'
      + '<td class="num">' + s.solved + ' / ' + s.total + '</td><td class="num">' + (s.stuck ? '<span class="st stuck">' + s.stuck + '</span>' : '<span class="muted">0</span>') + '</td>'
      + '<td class="num">' + (s.kept ? '<span class="st kept">' + s.kept + '</span>' : '<span class="muted">0</span>') + '</td>'
      + '<td class="num">' + (s.opened ? '<span class="st opened">' + s.opened + '</span>' : '<span class="muted">0</span>') + '</td><td class="num">' + (s.askN || '<span class="muted">0</span>') + '</td>'
      + '<td class="num">' + s.crucibles + ' / ' + s.crucTotal + '</td><td class="num" title="' + esc(s.miles.join(', ')) + '">' + (s.milesN || '<span class="muted">0</span>') + '</td><td class="num">' + (s.quizPct === null ? '<span class="muted">–</span>' : pctTxt(s.quizPct)) + '</td>'
      + '<td class="num">' + mins(s.time) + '</td><td class="num">' + s.d7 + '</td><td>' + ago(s.last) + '</td><td>' + statusPill(s) + '</td></tr>';
  }).join('');
  $('view').innerHTML = '<div class="card" style="max-height:470px"><table><thead>' + head(cols, S.sort) + '</thead><tbody>' + (rows || '<tr><td colspan="16" class="muted">No students match.</td></tr>') + '</tbody></table></div>'
    + '<div class="sub" style="margin-top:6px">Click a student to see every module, lesson and program: what is solved, where they are stuck, time, tries and what they asked the AI tutor. Students are listed by register number; click a column heading to sort by something else.</div>';
  bindSort(S.sort); bindPick();
}

// ── one student, every program ──
function openStudent(id) {
  S.open = id; renderDetail();
  $('overlay').style.display = 'block'; $('panel').style.display = 'block'; $('panel').scrollTop = 0;
}
// The questions a student asked the AI tutor on one program, oldest first; the reply opens on a click.
function asksHtml(list) {
  return list.map(function (a) {
    return '<div class="ask"><div class="q">' + (a.at ? '<span class="muted">' + esc(new Date(a.at).toLocaleString(undefined, { day:'numeric', month:'short', hour:'numeric', minute:'2-digit' })) + '</span> ' : '') + esc(a.q) + '</div>'
      + (a.a ? '<details><summary>Tutor\'s reply' + (a.held ? ' (a safe hint, because the AI had given too much away)' : '') + '</summary><div class="a">' + esc(a.a) + '</div></details>' : '') + '</div>';
  }).join('');
}
function closeStudent() { S.open = null; $('overlay').style.display = 'none'; $('panel').style.display = 'none'; }
function renderDetail() {
  var m = S.model, s = m.people.filter(function (x) { return x.id === S.open; })[0];
  if (!s) return closeStudent();
  var vis = m.visOf(s.cls), f = S.detailFilter;
  var h = '<div class="head"><div style="display:flex;gap:12px;align-items:baseline;flex-wrap:wrap"><h2 style="margin:0">' + esc(s.name) + '</h2>'
    + '<span class="muted">' + (s.anon ? 'Anonymous visitor (not signed in), one browser' : esc(s.rollNo || s.login) + ' · ' + esc(s.cls || 'Not in a class')) + '</span> ' + statusPill(s)
    + '<span class="spacer" style="flex:1"></span><button class="act" id="closeP">Close ✕</button></div>'
    + '<div class="sub" style="margin-top:4px">' + pctTxt(s.pct) + ' of the course · ' + s.solved + ' of ' + s.total + ' programs solved · '
    + '<span class="st stuck">' + s.stuck + ' stuck</span> <span class="st tried">' + s.tried + ' tried</span> <span class="st kept">' + s.kept + ' persevered</span> <span class="st opened">' + s.opened + ' opened, then solved</span> · '
    + (s.askN ? s.askN + (s.askN === 1 ? ' question' : ' questions') + ' to the AI tutor · ' : '')
    + mins(s.time) + ' active · ' + s.d7 + ' days active this week · last active ' + ago(s.last) + '</div>'
    + '<div class="tabs" style="margin:8px 0 0">' + [['all','Every program'],['open','Not solved yet'],['trouble','Stuck, persevered or opened'],['asked','Asked the AI tutor']].map(function (x) { return '<button class="tab' + (f === x[0] ? ' on' : '') + '" data-f="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div></div><div class="body">';
  var mod = null, any = false;
  if ((m.tests || []).length && !s.anon) {
    any = true;
    h += '<div class="lesson"><div class="lh"><strong>Class tests</strong><span class="small">' + m.tests.map(function (u) {
      var t = s.tests[u.id];
      var b = u.retestOf && u.retestOf.length && s.best && s.best[u.id];
      return esc(u.title) + ': ' + (t ? '<strong>' + t.score + ' / ' + t.total + '</strong>'
        + (t.parts ? ' <span class="muted">(' + Object.keys(t.parts).map(function (k) { return esc(k) + ' ' + t.parts[k][0] + ' / ' + t.parts[k][1]; }).join(', ') + ')</span>' : '')
        + (t.wrong && t.wrong.length ? ' <span class="muted">(wrong: Q' + t.wrong.join(', Q') + ')</span>' : '') + (t.effort ? ' ' + effortChip(t.effort) : '') + proctorChip(t, ' ') : '<span class="muted">not sat</span>')
        + (b ? ' · best of: <strong>' + b.score + ' / ' + b.total + '</strong>' + (b.from === 'retest' ? ' <span class="st done">retest counts</span>' : '') : '');
    }).join(' · ') + '</span></div>' + m.tests.map(function (u) {
      var t = s.tests[u.id], e = t && t.effort;
      return e ? '<div class="small" style="padding:4px 12px 8px">' + esc(u.title) + ' effort check: ' + mins(e.act) + ' on the page, ' + (e.away ? mins(e.away) + ' away from it.' : 'never away from it.')
        + (e.leaves ? ' <strong>' + esc(e.leftText.charAt(0).toUpperCase() + e.leftText.slice(1)) + '.</strong>' : ' Never left the page.')
        + (e.flags.length ? ' ' + e.flags.map(function (f) { return esc(f.text); }).join(' · ') : ' No question rushed.') + '</div>' : '';
    }).join('') + '</div>';
  }
  m.units.forEach(function (u) {
    if (!vis.units[u.id] || u.test) return;
    var progs = u.programs.filter(function (p) { return vis.progs[p.key]; });
    var rows = progs.map(function (p) { var x = s.ps[p.key]; return { p:p, x:x, st: x ? x.st : 'none', asks: s.asks[p.key] || [] }; }).filter(function (r) {
      return f === 'all' || (f === 'open' && !fhSolved_(r.st)) || (f === 'trouble' && r.st !== 'done' && r.st !== 'none') || (f === 'asked' && r.asks.length);
    });
    var quiz = s.quiz[u.id], lt = s.timeByUnit[u.id];
    if (!rows.length && (f !== 'all' || (!quiz && !lt && !u.programs.length))) return;
    any = true;
    if (u.modId !== mod) { mod = u.modId; h += '<h3>' + esc(u.modShort) + ' · ' + esc(u.modTitle) + '</h3>'; }
    h += '<div class="lesson"><div class="lh"><strong>' + esc(u.lesson || u.code) + ' · ' + esc(u.title) + '</strong>' + meter(s.unitFrac[u.id] || 0) + '<span class="small muted">'
      + pctTxt(s.unitFrac[u.id] || 0) + (lt ? ' · ' + mins(lt) + ' in this lesson' : '') + (quiz ? ' · quiz ' + quiz.first.score + '/' + quiz.first.total + ' first try' + (quiz.first.wrong.length ? ' (wrong: Q' + quiz.first.wrong.join(', Q') + ')' : '') : '')
      + (s.skipsByUnit[u.id] ? ' · skipped a page ' + s.skipsByUnit[u.id] + 'x' : '') + '</span></div>';
    if (rows.length) {
      h += '<table><thead><tr><th>Status</th><th>Program</th><th class="num">Time</th><th class="num">Tries</th><th class="num">Runs</th><th class="num">Hints</th><th>Solution</th><th>Errors and last failed test</th></tr></thead><tbody>';
      rows.forEach(function (r) {
        var x = r.x || {};
        var errs = Object.keys(x.e || {}).map(function (k) { return esc(k) + (x.e[k] > 1 ? ' ×' + x.e[k] : ''); }).join(', ');
        h += '<tr' + (r.asks.length ? ' class="asks0"' : '') + '><td>' + stChip(r.st) + '</td><td class="wrapok"><span class="kind">' + esc(r.p.kindLabel) + '</span> <strong>' + esc(r.p.title) + '</strong>'
          + (r.p.page ? ' <span class="muted small">page ' + r.p.page + '</span>' : '') + '<div class="desc">' + esc(r.p.desc) + '</div></td>'
          + '<td class="num">' + mins(x.s) + '</td><td class="num">' + dash(x.t) + '</td><td class="num">' + dash(x.r) + '</td><td class="num">' + dash(x.h) + '</td>'
          + '<td>' + (x.v ? '<span class="st opened">opened</span>' : '<span class="muted">–</span>') + '</td>'
          + '<td class="wrapok small">' + (errs || '<span class="muted">–</span>') + (x.lf && !fhSolved_(r.st) ? '<div style="color:var(--bad)">Last failed: ' + esc(x.lf) + '</div>' : '') + '</td></tr>';
        if (r.asks.length) h += '<tr class="asked"><td colspan="8" class="small"><strong>Asked the AI tutor' + (r.asks.length > 1 ? ' ' + r.asks.length + ' times' : '') + '</strong>' + asksHtml(r.asks) + '</td></tr>';
      });
      h += '</tbody></table>';
    }
    h += '</div>';
  });
  // Questions on programs that are not in the lists above (switched off for the class since, or taken out of the course).
  var shownKeys = {}, rest = '';
  m.programs.forEach(function (p) { if (vis.progs[p.key]) shownKeys[p.key] = true; });
  if (f === 'all' || f === 'asked') Object.keys(s.asks).forEach(function (k) {
    if (shownKeys[k]) return;
    var p = m.programs.filter(function (q) { return q.key === k; })[0];
    rest += '<div style="padding:8px 12px"><strong>' + esc(p ? p.code + ' ' + p.title : k.replace('@ex:', ' · ')) + '</strong>' + asksHtml(s.asks[k]) + '</div>';
  });
  if (rest) { any = true; h += '<h3>Asked on programs that are switched off now</h3><div class="lesson small">' + rest + '</div>'; }
  if (m.asksCut) h += '<div class="sub">Only the latest ' + m.asksCut + ' AI tutor questions of the whole course are read here; older ones are in the Tutor Questions tab.</div>';
  if (!any) h += '<div class="muted pad">Nothing to show here.</div>';
  $('panel').innerHTML = h + '</div>';
  $('closeP').onclick = closeStudent;
  Array.prototype.forEach.call(document.querySelectorAll('#panel [data-f]'), function (b) { b.onclick = function () { S.detailFilter = b.getAttribute('data-f'); renderDetail(); }; });
}

// ── Progress map: students × programs of one module ──
function moduleOptions(sel, withAll) {
  return (withAll ? '<option value="">All modules</option>' : '') + S.group.modules.map(function (md) { return '<option value="' + esc(md.id) + '"' + (sel === md.id ? ' selected' : '') + '>' + esc(md.short + ' · ' + md.title) + '</option>'; }).join('');
}
function renderMap() {
  var g = S.group, m = S.model;
  if (!g.modules.length) { $('view').innerHTML = '<div class="muted">No programs are switched on for this group.</div>'; return; }
  if (!S.mapMod || !g.modules.some(function (x) { return x.id === S.mapMod; })) S.mapMod = g.modules[0].id;
  var progs = g.programs.filter(function (o) { return o.p.modId === S.mapMod; });
  var people = shown();   // attendance order
  var h = '<div class="bar" style="margin-top:0"><select id="mapMod">' + moduleOptions(S.mapMod) + '</select><span class="legend small">'
    + '<span class="c-done">2</span>solved in 2 tries <span class="c-kept">6</span>persevered <span class="c-opened">5</span>opened, then solved <span class="c-stuck">4</span>stuck <span class="c-tried">·</span>tried <span class="c-off">&nbsp;&nbsp;</span>switched off · blank: not started · hover a square for details</span></div>';
  h += '<div class="card" style="max-height:520px"><table class="map"><thead><tr><th style="vertical-align:bottom">Student</th>';
  progs.forEach(function (o) { h += '<th class="ph" title="' + esc(o.p.code + ' ' + o.p.title + ' — ' + o.p.desc) + '">' + esc(o.p.code + ' ' + o.p.title) + '</th>'; });
  h += '</tr></thead><tbody>';
  people.forEach(function (s) {
    var vis = m.visOf(s.cls);
    h += '<tr><td class="name pick" data-id="' + esc(s.id) + '">' + nameCell(s) + '</td>';
    progs.forEach(function (o) {
      if (!vis.progs[o.p.key]) { h += '<td class="cell c-off" title="Switched off for ' + esc(s.cls) + '"></td>'; return; }
      var x = s.ps[o.p.key];
      if (!x) { h += '<td class="cell" title="' + esc(o.p.title) + ': not started"></td>'; return; }
      var tip = o.p.code + ' ' + o.p.title + '\n' + ST_LABEL[x.st] + (x.t ? ', ' + x.t + (x.t === 1 ? ' try' : ' tries') : '') + (x.s ? ', ' + Math.round(x.s / 6) / 10 + ' min' : '') + (x.h ? ', ' + x.h + ' hints' : '') + (x.v ? ', opened the solution' : '') + (s.asks[o.p.key] ? ', asked the AI tutor ' + s.asks[o.p.key].length + 'x' : '') + (x.lf && (x.st === 'stuck' || x.st === 'tried') ? '\nLast failed: ' + x.lf : '');
      h += '<td class="cell c-' + x.st + '" title="' + esc(tip) + '">' + (x.st === 'tried' ? '·' : x.t || '✓') + '</td>';
    });
    h += '</tr>';
  });
  h += '</tbody></table></div><div class="sub" style="margin-top:6px">Each square is one program; the number is how many checks it took (or has taken so far). Click a name for the full picture.</div>';
  $('view').innerHTML = h;
  $('mapMod').onchange = function () { S.mapMod = this.value; render(); };
  bindPick();
}

// ── Programs: difficulty for this group ──
function renderPrograms() {
  var g = S.group;
  var list = g.programs.filter(function (o) { return !S.progMod || o.p.modId === S.progMod; });
  var cols = [['order','Program'],['kind','Type'],['solved','Solved',1],['kept','Persevered',1],['opened','Opened, then solved',1],['stuck','Stuck',1],['tried','Tried',1],['none','Not started',1],['medSecs','Median time to solve',1],['avgTries','Average tries',1],['sol','Opened solution',1],['asks','Tutor questions',1],['err','Most common error'],['difficulty','Where they get stuck']];
  var key = function (o, k) { return k === 'order' ? o.p.order : k === 'kind' ? o.p.kindLabel : k === 'err' ? (o.topErr ? o.topErr.k : '') : o[k]; };
  var rows = sortBy(list, S.psort, key).map(function (o) {
    var p = o.p, open = S.progOpen === p.key;
    var r = '<tr class="pick" data-p="' + esc(p.key) + '"><td class="wrapok" style="min-width:360px"><span class="muted small">' + esc(p.modShort + ' · ' + p.code) + '</span> <strong>' + esc(p.title) + '</strong><div class="desc">' + esc(p.desc) + '</div></td>'
      + '<td><span class="kind">' + esc(p.kindLabel) + '</span></td><td class="num">' + o.solved + ' / ' + o.eligible + '</td>'
      + '<td class="num">' + (o.kept ? '<span class="st kept">' + o.kept + '</span>' : '0') + '</td><td class="num">' + (o.opened ? '<span class="st opened">' + o.opened + '</span>' : '0') + '</td><td class="num">' + (o.stuck ? '<span class="st stuck">' + o.stuck + '</span>' : '0') + '</td>'
      + '<td class="num">' + (o.tried ? '<span class="st tried">' + o.tried + '</span>' : '0') + '</td><td class="num">' + o.none + '</td>'
      + '<td class="num">' + mins(o.medSecs) + '</td><td class="num">' + (o.avgTries ? o.avgTries.toFixed(1) : '<span class="muted">–</span>') + '</td><td class="num">' + o.sol + '</td><td class="num">' + o.asks + '</td>'
      + '<td class="small">' + (o.topErr ? esc(o.topErr.k) + ' <span class="muted">×' + o.topErr.n + '</span>' : '<span class="muted">–</span>') + '</td>'
      + '<td class="wrapok small" style="min-width:160px">' + (o.topFail ? esc(o.topFail.k) + ' <span class="muted">(' + o.topFail.n + ')</span>' : '<span class="muted">–</span>') + '</td></tr>';
    if (open) r += '<tr><td colspan="14" class="wrapok small" style="background:#FAF8F3">'
      + (o.who.stuck.length ? '<div><span class="st stuck">stuck</span> ' + esc(o.who.stuck.join(', ')) + '</div>' : '')
      + (o.who.tried.length ? '<div><span class="st tried">tried</span> ' + esc(o.who.tried.join(', ')) + '</div>' : '')
      + (o.who.kept.length ? '<div><span class="st kept">persevered</span> ' + esc(o.who.kept.join(', ')) + '</div>' : '')
      + (o.who.opened.length ? '<div><span class="st opened">opened, then solved</span> ' + esc(o.who.opened.join(', ')) + '</div>' : '')
      + (!o.who.stuck.length && !o.who.tried.length && !o.who.kept.length && !o.who.opened.length ? '<span class="muted">Nobody has struggled with this one.</span>' : '') + '</td></tr>';
    return r;
  }).join('');
  $('view').innerHTML = '<div class="bar" style="margin-top:0"><select id="progMod">' + moduleOptions(S.progMod, true) + '</select><span class="sub">Sorted hardest first. Click a program to see who is stuck on it, who persevered and who opened the solution.</span></div>'
    + '<div class="card" style="max-height:520px"><table><thead>' + head(cols, S.psort) + '</thead><tbody>' + (rows || '<tr><td colspan="14" class="muted">No programs.</td></tr>') + '</tbody></table></div>';
  $('progMod').onchange = function () { S.progMod = this.value; render(); };
  Array.prototype.forEach.call(document.querySelectorAll('#view tr[data-p]'), function (tr) { tr.onclick = function () { var k = tr.getAttribute('data-p'); S.progOpen = S.progOpen === k ? null : k; render(); }; });
  bindSort(S.psort);
}

// ── By exercise type ──
function renderKinds() {
  var rows = S.group.kinds.map(function (k) {
    return '<tr><td><span class="kind">' + esc(k.label) + '</span></td><td class="num">' + k.programs + '</td><td class="num">' + k.started + '</td>'
      + '<td>' + meter(k.solveRate) + pctTxt(k.solveRate) + '</td><td class="num">' + mins(k.medSecs) + '</td><td class="num">' + (k.avgTries ? k.avgTries.toFixed(1) : '–') + '</td>'
      + '<td class="num">' + pctTxt(k.keptRate) + '</td><td class="num">' + pctTxt(k.openedRate) + '</td><td class="num">' + pctTxt(k.stuckRate) + '</td><td class="num">' + pctTxt(k.solRate) + '</td></tr>';
  }).join('');
  var mods = S.group.modules.map(function (md) {
    return '<tr><td><strong>' + esc(md.short) + '</strong> <span class="muted small">' + esc(md.title) + '</span></td><td class="num">' + md.programs + '</td><td>' + meter(md.done) + pctTxt(md.done) + '</td>'
      + '<td class="num">' + md.kept + '</td><td class="num">' + md.opened + '</td><td class="num">' + md.stuck + '</td><td class="num">' + mins(md.solved ? md.secs / Math.max(1, md.solved) : 0) + '</td><td>' + (md.topErr ? esc(md.topErr.k) : '<span class="muted">–</span>') + '</td></tr>';
  }).join('');
  $('view').innerHTML = '<div class="card"><table><thead><tr><th>Exercise type</th><th class="num">Programs</th><th class="num">Times started</th><th>Solved</th><th class="num">Median time to solve</th><th class="num">Average tries</th><th class="num">Persevered (of solved)</th><th class="num">Opened, then solved (of solved)</th><th class="num">Stuck or tried</th><th class="num">Opened solution</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
    + '<div class="sub" style="margin:6px 0 14px">Each row adds up every student and every program of that type. The jump from TYPE IT to WRITE IT and MAKE IT shows where the effort really starts.</div>'
    + '<div class="card"><table><thead><tr><th>Module</th><th class="num">Programs</th><th>Solved (all students)</th><th class="num">Persevered</th><th class="num">Opened, then solved</th><th class="num">Stuck or tried</th><th class="num">Average time per solved program</th><th>Most common error</th></tr></thead><tbody>' + mods + '</tbody></table></div>';
}

// ── Class tests (CA tests: one attempt, marks) ──
function testName(u) { return u.modShort + ' · ' + u.title; }
function effortChip(e) { return '<span class="st ' + (e.label === 'ok' ? 'done' : e.label === 'some' ? 'hard' : 'stuck') + '" title="' + esc((e.flags.map(function (f) { return f.text; }).join('\n') || 'No question rushed') + (e.leaves ? '\n' + e.leftText : '')) + '">' + esc(e.name) + '</span>'; }
// Proctored tests (src/kit/proctor.js): warnings for leaving the test page; "submitted for
// leaving" when the student left again after the last warning.
function proctorChip(t, sep) {
  if (!t) return '';
  var late = t.late ? sep + '<span class="st hard" title="The answers reached the server ' + t.late + ' minutes after the time of the test ended (no network, or the computer was closed). They are marked; you decide if they count.">late: ' + t.late + ' min</span>' : '';
  if (!t.warn && !t.closed) return late;
  return late + sep + (t.closed
    ? '<span class="st stuck" title="Left the test page again after 3 warnings: the test was submitted with the answers given so far">Submitted for leaving the page</span>'
    : '<span class="st hard" title="Warnings for leaving the test page (3 are allowed)">' + t.warn + ' warning' + (t.warn === 1 ? '' : 's') + '</span>');
}
function proctorBlock(t) {
  var who = shown().filter(function (s) { var x = !s.anon && s.tests[t.unit.id]; return x && (x.warn || x.closed); })
    .sort(function (a, b) { var x = a.tests[t.unit.id], y = b.tests[t.unit.id]; return (y.closed - x.closed) || (y.warn - x.warn) || fhRegCmp_(a, b); });
  if (!who.length) return '';
  return '<h3 style="margin-top:14px">Left the test page</h3><ul class="plain">' + who.map(function (s) {
    var x = s.tests[t.unit.id];
    return '<li>' + (regOf(s) ? '<span class="muted small">' + esc(regOf(s)) + '</span> ' : '') + '<strong class="pick" data-id="' + esc(s.id) + '" style="text-decoration:underline dotted">' + esc(s.name) + '</strong> ' + proctorChip(x, '') + ' <span class="small muted">mark ' + x.score + '</span></li>';
  }).join('') + '</ul><div class="sub" style="margin-top:6px">The test runs in full screen. Leaving the test page (another tab, window or app, or closing it) gives a warning; after 3 warnings, the next leave submits the answers given so far. It cannot see a phone or a second device.</div>';
}
function markTxt(t) { return t ? t.score + ' / ' + t.total + (t.attempt > 1 ? ' <span class="small" title="Retest. Earlier: ' + (t.earlier || []).join(', ') + '">(retest)</span>' : '') : '<span class="muted">not sat</span>'; }
// Effort check of a CA assignment (done at home): who worked through it and who clicked through.
function effortBlock(t) {
  var e = t.effort;
  if (!e || !e.known) return '';
  var who = e.who.map(function (x) {
    return '<li>' + (regOf(x.s) ? '<span class="muted small">' + esc(regOf(x.s)) + '</span> ' : '') + '<strong class="pick" data-id="' + esc(x.s.id) + '" style="text-decoration:underline dotted">' + esc(x.s.name) + '</strong> '
      + effortChip(x.e) + ' <span class="small muted">mark ' + x.mark + ' · ' + x.e.flags.length + ' flag' + (x.e.flags.length === 1 ? '' : 's') + '</span><br><span class="small">'
      + (x.e.leaves ? '<strong>' + esc(x.e.leftText.charAt(0).toUpperCase() + x.e.leftText.slice(1)) + '</strong>' + (x.e.flags.length ? ' · ' : '') : '')
      + x.e.flags.map(function (f) { return esc(f.text); }).join(' · ') + '</span></li>';
  });
  var qs = e.top.slice(0, 10).map(function (q) { return '<li><strong>' + q.count + '</strong> student' + (q.count === 1 ? '' : 's') + ' · <span class="muted small">Q' + q.n + '</span><br>' + esc(q.text) + '</li>'; });
  return '<h3 style="margin-top:14px">Effort check (done at home)</h3>'
    + '<div class="tiles" style="margin:6px 0 10px">' + [[e.ok, 'worked through it'], [e.some, 'some rushing (1-2 questions)'], [e.rushed, 'clicked through (3 or more)'], [e.left, 'left the page at least once'], [t.takers - e.known, 'not known']]
      .map(function (x) { return '<div class="tile"><div class="n">' + x[0] + '</div><div class="l">' + x[1] + '</div></div>'; }).join('') + '</div>'
    + '<div class="cols"><div><h4 style="margin:4px 0">Who rushed or left the page</h4>' + (who.length ? '<ul class="plain">' + who.join('') + '</ul>' : '<div class="muted">Nobody rushed a question or left the page.</div>') + '</div>'
    + '<div><h4 style="margin:4px 0">Questions rushed most often</h4>' + (qs.length ? '<ul class="plain">' + qs.join('') + '</ul>' : '<div class="muted">None.</div>') + '</div></div>'
    + '<div class="sub" style="margin-top:6px">Help is allowed at home; the check is only that time was spent. A question is rushed when the student picked again sooner after a hint than it takes to read it (3 s, or a second for every 4 words of the hint), picked a wrong first answer faster than the question can be read, or finished a program faster than a beginner can type it (paste is blocked). Leaving the page counts each switch to another tab, window or app while the assignment is open (students are asked to stay on the page); it cannot see a phone or someone sitting beside them. Marks are not changed. "Not known": the event with the check did not reach the Sheet.</div>';
}
function renderTests() {
  var g = S.group, tests = g.tests || [];
  if (!tests.length) { $('view').innerHTML = '<div class="muted">This course has no class tests.</div>'; return; }
  var h = '';
  tests.forEach(function (t) {
    var u = t.unit, one = function (x) { return (Math.round(x * 10) / 10) + ' / ' + t.total; };
    var maxBand = Math.max.apply(null, t.bands.concat([1]));
    var bars = t.bands.map(function (n, m) {
      return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px" title="' + n + (n === 1 ? ' student' : ' students') + ' scored ' + m + '">'
        + '<span class="small muted">' + (n || '') + '</span><div style="width:100%;height:' + Math.round(n / maxBand * 80) + 'px;min-height:' + (n ? 3 : 0) + 'px;background:' + (t.total && m / t.total >= 0.5 ? 'var(--good)' : 'var(--warn)') + ';border-radius:3px 3px 0 0"></div>'
        + '<span class="small">' + m + '</span></div>';
    }).join('');
    var q = t.questions.filter(function (x) { return x.wrong; }).map(function (x) {
      return '<li><strong>' + pctTxt(x.rate) + '</strong> wrong (' + x.wrong + ' of ' + x.takers + ') · <span class="muted small">Q' + x.n + '</span><br>' + esc(x.text) + '</li>';
    });
    var absent = t.absent.map(function (s) { return '<li>' + (regOf(s) ? '<span class="muted small">' + esc(regOf(s)) + '</span> ' : '') + '<strong class="pick" data-id="' + esc(s.id) + '" style="text-decoration:underline dotted">' + esc(s.name) + '</strong>' + (s.status === 'Not signed up' ? ' <span class="muted small">not signed up</span>' : '') + '</li>'; });
    h += '<div class="card pad" style="margin-bottom:14px"><h2>' + esc(testName(u)) + '</h2>'
      + '<div class="tiles" style="margin:6px 0 10px">' + [
          [t.takers + ' <span class="small muted">of ' + (t.takers + t.absent.length) + '</span>', 'sat the test'],
          [t.takers ? one(t.avg) : '–', 'average mark'], [t.takers ? one(t.median) : '–', 'median mark'],
          [t.takers ? t.max + ' / ' + t.total : '–', 'highest'], [t.takers ? t.min + ' / ' + t.total : '–', 'lowest'],
          [t.takers ? t.pass + ' <span class="small muted">(' + pctTxt(t.pass / t.takers) + ')</span>' : '–', 'scored half or more']
        ].concat(t.parts.map(function (p) { return [(Math.round(p.avg * 10) / 10) + ' / ' + p.total, esc(p.part) + ' average']; })).map(function (x) { return '<div class="tile"><div class="n">' + x[0] + '</div><div class="l">' + x[1] + '</div></div>'; }).join('') + '</div>'
      + (t.parts.length && t.partN < t.takers ? '<div class="sub">Syntax and Logic averages from ' + t.partN + ' of the ' + t.takers + ' papers: for the rest only the mark reached the Sheet.</div>' : '')
      + (u.retestOf.length ? '<div class="sub" style="margin-bottom:8px">This retest stands in for ' + esc(u.retestOf.map(function (id) { var x = tests.filter(function (y) { return y.unit.id === id; })[0]; return x ? x.unit.title : id; }).join(' + '))
          + ': when its mark, scaled to their total, is higher than their sum, it replaces them (the "best of" column below and the Total). ' + t.raised + ' student' + (t.raised === 1 ? '' : 's') + ' in this group raised their mark with it.</div>' : '')
      + (t.takers ? '<h3>How the marks spread</h3><div style="display:flex;gap:4px;align-items:flex-end;height:118px;max-width:760px">' + bars + '</div><div class="sub">Number of students at each mark, 0 to ' + t.total + '. Green: half or more.</div>' : '<div class="muted">Nobody in this group has sat this test yet.</div>')
      + '<div class="cols" style="margin-top:12px"><div><h3>Questions answered wrong most often</h3>'
      + (q.length ? '<ul class="plain">' + q.join('') + '</ul>' : '<div class="muted">' + (t.known ? 'No wrong answers.' : t.takers ? 'Only the marks reached the Sheet, not which questions were wrong.' : 'No answers recorded yet.') + '</div>')
      + (t.known && t.known < t.takers ?'<div class="sub" style="margin-top:6px">Counted from ' + t.known + ' of the ' + t.takers + ' papers: for the rest only the mark reached the Sheet.</div>' : '')
      + '<div class="sub" style="margin-top:6px">Q numbers are the question order in the answer key; every student saw the questions shuffled.</div></div>'
      + '<div><h3>Not sat yet <span class="muted small">' + t.absent.length + '</span></h3>' + (absent.length ? '<ul class="plain">' + absent.join('') + '</ul>' : '<div class="muted">Everyone in this group has sat it.</div>') + '</div></div>'
      + effortBlock(t) + proctorBlock(t) + '</div>';
  });
  // Marks of every student, every test, in register order. A test with parts
  // (Syntax / Logic) gets a column per part; a retest a "best of" column, and in
  // the Total it stands in for the tests it covers (fhAnalyse_, s.best).
  var covered = {};
  tests.forEach(function (t) { t.unit.retestOf.forEach(function (id) { covered[id] = true; }); });
  var bestOf = function (t) { var n = 0; tests.forEach(function (y) { if (t.unit.retestOf.indexOf(y.unit.id) !== -1) n += y.total; }); return n; };
  var cols = [['reg','Reg No'],['name','Student'],['cls','Class']];
  tests.forEach(function (t, i) {
    cols.push(['t' + i, esc(t.unit.title), 1]);
    (t.parts || []).forEach(function (p) { cols.push(['p' + i + ':' + p.part, esc(p.part), 1]); });
    if (t.unit.retestOf.length) cols.push(['b' + i, 'Best of ' + esc(t.unit.retestOf.map(function (id) { var x = tests.filter(function (y) { return y.unit.id === id; })[0]; return x ? x.unit.title.replace(/:.*/, '') : id; }).join(' + ')) + ' or ' + esc(t.unit.title.replace(/:.*/, '')), 1]);
  });
  if (tests.length > 1) cols.push(['sum', 'Total', 1]);
  cols.push(['at', 'Submitted']);
  var outOf = 0; tests.forEach(function (t) { if (!covered[t.unit.id]) outOf += t.unit.retestOf.length ? bestOf(t) : t.total; });
  var key = function (s, k) {
    if (k === 'sum') { var n = 0, any = false; tests.forEach(function (t) {
      if (covered[t.unit.id]) return;
      var x = t.unit.retestOf.length ? (s.best || {})[t.unit.id] : s.tests[t.unit.id];
      if (x) { n += x.score; any = true; } }); return any ? Math.round(n * 100) / 100 : -1; }
    if (k === 'at') { var a = ''; tests.forEach(function (t) { var x = s.tests[t.unit.id]; if (x && x.at > a) a = x.at; }); return a; }
    if (/^t\d+$/.test(k)) { var x = s.tests[tests[Number(k.slice(1))].unit.id]; return x ? x.score : -1; }
    if (/^b\d+$/.test(k)) { var b = (s.best || {})[tests[Number(k.slice(1))].unit.id]; return b ? b.score : -1; }
    var pm = /^p(\d+):(.*)$/.exec(k);
    if (pm) { var y = s.tests[tests[Number(pm[1])].unit.id], v = y && y.parts && y.parts[pm[2]]; return v ? v[0] : -1; }
    return s[k];
  };
  var bestTxt = function (b) {
    if (!b) return '<span class="muted">–</span>';
    var how = (b.base !== null ? 'Tests: ' + b.base + ' / ' + b.total : 'Tests not sat') + (b.scaled !== null ? '; retest scaled: ' + b.scaled + ' / ' + b.total : '; retest not sat');
    return '<span title="' + esc(how) + '"><strong>' + b.score + ' / ' + b.total + '</strong></span>' + (b.from === 'retest' ? '<br><span class="st done">retest counts</span>' : '');
  };
  var rows = sortBy(shown().filter(function (s) { return !s.anon; }), S.tsort, key).map(function (s) {
    var sum = key(s, 'sum'), at = key(s, 'at');
    return '<tr class="pick" data-id="' + esc(s.id) + '"><td class="small">' + esc(regOf(s)) + '</td><td>' + nameCell(s, true) + '</td><td>' + esc(s.cls || '–') + '</td>'
      + tests.map(function (t) {
        var x = s.tests[t.unit.id];
        return '<td class="num">' + (x ? '<span class="st ' + (x.pct >= 0.5 ? 'done' : 'hard') + '">' + markTxt(x) + '</span>' + (x.effort ? '<br>' + effortChip(x.effort) : '') + proctorChip(x, '<br>') : markTxt(null)) + '</td>'
          + (t.parts || []).map(function (p) { var v = x && x.parts && x.parts[p.part]; return '<td class="num">' + (v ? v[0] + ' / ' + v[1] : '<span class="muted">–</span>') + '</td>'; }).join('')
          + (t.unit.retestOf.length ? '<td class="num">' + bestTxt((s.best || {})[t.unit.id]) + '</td>' : '');
      }).join('')
      + (tests.length > 1 ? '<td class="num">' + (sum >= 0 ? '<strong>' + sum + ' / ' + outOf + '</strong>' : '<span class="muted">–</span>') + '</td>' : '')
      + '<td class="small">' + (at ? esc(new Date(at).toLocaleString(undefined, { day:'numeric', month:'short', hour:'numeric', minute:'2-digit' })) : '<span class="muted">–</span>') + '</td></tr>';
  }).join('');
  h += '<div class="card pad" style="padding-bottom:4px"><h2>Marks</h2></div><div class="card" style="max-height:470px;border-top:0;border-radius:0 0 10px 10px"><table><thead>' + head(cols, S.tsort) + '</thead><tbody>'
    + (rows || '<tr><td colspan="' + cols.length + '" class="muted">No students match.</td></tr>') + '</tbody></table></div>'
    + '<div class="sub" style="margin-top:6px">Each test has one attempt; after a retest (admin console, Class tests) the latest mark counts. The Total counts a retest test (such as the Unit I Retest) instead of the tests it stands in for when it is higher. Marks show even after you switch the test off for the class. Export to Excel adds a "Class tests" sheet with these marks.</div>';
  $('view').innerHTML = h;
  bindSort(S.tsort); bindPick();
}

// ── Quiz and errors ──
function renderQuiz() {
  var q = S.group.quiz.filter(function (x) { return x.wrong; }).slice(0, 25).map(function (x) {
    return '<li><strong>' + pctTxt(x.rate) + '</strong> wrong (' + x.wrong + ' of ' + x.takers + ') · <span class="muted small">' + esc(x.unit.lesson || x.unit.code) + ' · Q' + x.n + '</span><br>' + esc(x.text) + '</li>';
  });
  var e = S.group.errors.slice(0, 20).map(function (x) {
    return '<li><strong>' + esc(x.k) + '</strong> ×' + x.n + ' <span class="muted small">' + x.mods.map(function (m) { return esc(m.m) + ' ' + m.n; }).join(' · ') + '</span></li>';
  });
  $('view').innerHTML = '<div class="cols"><div class="card pad"><h2>Quiz questions answered wrong on the first try</h2>' + (q.length ? '<ul class="plain">' + q.join('') + '</ul>' : '<div class="muted">No quiz answers recorded yet for this group.</div>') + '</div>'
    + '<div class="card pad"><h2>Errors students hit most</h2>' + (e.length ? '<ul class="plain">' + e.join('') + '</ul>' : '<div class="muted">No errors recorded yet.</div>') + '<div class="sub" style="margin-top:8px">Counted across every program; the modules where each error happens most are on the right.</div></div></div>';
}

// ── Attendance (days active) ──
function renderActivity() {
  var g = S.group, max = Math.max.apply(null, g.daily.concat([1]));
  var bars = g.daily.map(function (n, i) { return '<div title="' + (27 - i === 0 ? 'Today' : (27 - i) + ' days ago') + ': ' + n + ' students" style="height:' + Math.round(n / max * 100) + '%"></div>'; }).join('');
  var cols = [['reg','Reg No'],['name','Student'],['cls','Class'],['d7','This week',1],['w1','Last week',1],['w2','2 weeks ago',1],['w3','3 weeks ago',1],['d30','Last 30 days',1],['strip','Last 28 days'],['last','Last active']];
  var key = function (s, k) { return k === 'w1' ? s.weeks[1] : k === 'w2' ? s.weeks[2] : k === 'w3' ? s.weeks[3] : k === 'strip' ? s.d30 : s[k]; };
  var rows = sortBy(shown(), S.asort, key).map(function (s) {
    return '<tr class="pick" data-id="' + esc(s.id) + '"><td class="small">' + esc(regOf(s)) + '</td><td>' + nameCell(s, true) + '</td><td>' + esc(s.cls || '–') + '</td><td class="num">' + s.weeks[0] + '</td><td class="num">' + s.weeks[1] + '</td><td class="num">' + s.weeks[2] + '</td><td class="num">' + s.weeks[3] + '</td><td class="num">' + s.d30 + '</td><td>' + strip(s) + '</td><td>' + ago(s.last) + '</td></tr>';
  }).join('');
  $('view').innerHTML = '<div class="card pad" style="margin-bottom:12px"><h2>Students active each day, last 28 days</h2><div class="days">' + bars + '</div><div class="sub">Oldest on the left, today on the right. A day counts when the student worked in the course (opened a lesson, ran or checked a program, took a quiz).</div></div>'
    + '<div class="card" style="max-height:420px"><table><thead>' + head(cols, S.asort) + '</thead><tbody>' + rows + '</tbody></table></div>'
    + '<div class="sub" style="margin-top:6px">Days active per week. This is use of the course, not presence in your classroom.</div>';
  bindSort(S.asort); bindPick();
}

// ── Since the start: everyone who ever used the course ──
function renderReach() {
  var r = fhReach_(S.model), max = 1;
  r.months.forEach(function (m) { if (m.total > max) max = m.total; });
  var since = r.since ? new Date(r.since).toLocaleDateString(undefined, { day:'numeric', month:'long', year:'numeric' }) : '';
  var tiles = [[r.total, 'learners in total'], [r.classes, 'in your classes'], [r.outside, 'signed in, not in a class'], [r.anon, 'anonymous visitors (browsers)'],
    [r.solved, 'programs solved'], [Math.round(r.time / 3600), 'hours of active work']];
  var rows = r.months.slice().reverse().map(function (m) {
    var label = new Date(m.m + '-15').toLocaleDateString(undefined, { month:'long', year:'numeric' });
    return '<tr><td><strong>' + esc(label) + '</strong></td><td class="num">' + m.fresh + '</td><td class="num">' + m.freshAnon + '</td><td class="num">' + m.active + '</td>'
      + '<td><span class="meter" style="width:220px"><i style="width:' + Math.round(m.total / max * 100) + '%;background:var(--good)"></i></span>' + m.total + '</td></tr>';
  }).join('');
  $('view').innerHTML = '<div class="card pad" style="margin-bottom:12px"><h2>Everyone who has used Foothold' + (since ? ' since ' + esc(since) : '') + '</h2>'
    + '<div class="tiles" style="margin:8px 0 4px">' + tiles.map(function (t) { return '<div class="tile"><div class="n">' + t[0] + '</div><div class="l">' + t[1] + '</div></div>'; }).join('') + '</div>'
    + '<div class="sub">' + r.accounts + (r.accounts === 1 ? ' account' : ' accounts') + ' created · ' + r.certs + (r.certs === 1 ? ' certificate' : ' certificates') + ' earned. This view always counts everyone, whichever class is picked above.</div></div>'
    + '<div class="card"><table><thead><tr><th>Month</th><th class="num">New learners</th><th class="num">of them anonymous</th><th class="num">Learners active that month</th><th>Learners so far</th></tr></thead><tbody>'
    + (rows || '<tr><td colspan="5" class="muted">No activity yet.</td></tr>') + '</tbody></table></div>'
    + '<div class="sub" style="margin-top:6px">A learner counts once they open a lesson or do any work. Anonymous visitors count once per browser, so one person on two devices counts twice and a shared lab computer counts once. The same figures are in the "Course reach" tab of your Sheet.</div>';
}

// ── Classes side by side ──
function renderClasses() {
  var m = S.model, groups = m.classes.map(function (c) { return { label:c, people: m.people.filter(function (s) { return s.cls === c; }) }; });
  groups.push({ label:'Not in any class', people: m.people.filter(function (s) { return !s.onRoster && !s.anon; }), other:true });
  groups.push({ label:'Anonymous visitors', people: m.people.filter(function (s) { return s.anon; }), other:true });
  var rows = groups.map(function (x) {
    var g = fhGroup_(m, x.people), solved = 0, secs = [];
    g.programs.forEach(function (o) { solved += o.solved; });
    return '<tr' + (x.other ? ' class="muted"' : '') + '><td><strong>' + esc(x.label) + '</strong></td><td class="num">' + g.n + '</td><td class="num">' + g.signedUp + '</td><td class="num">' + g.active7 + '</td>'
      + '<td>' + meter(g.avgPct) + pctTxt(g.avgPct) + '</td><td class="num">' + solved + '</td><td class="num">' + g.stuckPeople + '</td><td class="num">' + g.certs + '</td></tr>';
  }).join('');
  $('view').innerHTML = '<div class="card"><table><thead><tr><th>Class</th><th class="num">Students</th><th class="num">Signed up</th><th class="num">Active this week</th><th>Average progress</th><th class="num">Programs solved</th><th class="num">Stuck on a program</th><th class="num">Certificates</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
    + '<div class="sub" style="margin-top:6px">"Not in any class" is everyone signed in who is on no roster tab: self-registered and outside learners. "Anonymous visitors" used the course without signing in; each browser counts as one visitor.</div>';
}

// ── Needs attention ──
function renderAttention() {
  var list = shown(), g = S.group, byKey = {};
  S.model.programs.forEach(function (p) { byKey[p.key] = p; });
  var nos = list.filter(function (s) { return s.status === 'Not signed up'; });
  var never = list.filter(function (s) { return s.status === 'Not started'; });
  var quiet = list.filter(function (s) { return s.status === 'Inactive'; });   // every list here stays in attendance order
  var stuck = list.filter(function (s) { return s.stuck > 0; });
  var noMake = list.filter(function (s) { return s.makeSkip >= 2; });
  var hard = g.programs.filter(function (o) { return o.started >= 3 && (o.avgTries >= 3 || o.stuckRate >= 0.25 || o.solRate >= 0.25); }).sort(function (a, b) { return b.difficulty - a.difficulty; }).slice(0, 12);
  function who(s) { return (regOf(s) ? '<span class="muted small">' + esc(regOf(s)) + '</span> ' : '') + '<strong class="pick" data-id="' + esc(s.id) + '" style="text-decoration:underline dotted">' + esc(s.name) + '</strong>'; }
  function block(title, items, empty) { return '<div class="card pad"><h2>' + title + ' <span class="muted small">' + items.length + '</span></h2>' + (items.length ? '<ul class="plain">' + items.join('') + '</ul>' : '<div class="muted">' + empty + '</div>') + '</div>'; }
  $('view').innerHTML = '<div class="cols">'
    + block('Stuck on programs right now', stuck.map(function (s) {
        var ks = Object.keys(s.ps).filter(function (k) { return s.ps[k].st === 'stuck'; }).map(function (k) { return byKey[k]; }).sort(function (a, b) { return a.order - b.order; });
        return '<li>' + who(s) + ' — ' + ks.slice(0, 5).map(function (p) { return esc(p.code + ' ' + p.title); }).join('; ') + (ks.length > 5 ? ' and ' + (ks.length - 5) + ' more' : '') + '</li>';
      }), 'Nobody is stuck right now.')
    + block('Programs the class finds hard', hard.map(function (o) { return '<li><strong>' + esc(o.p.title) + '</strong> <span class="muted small">' + esc(o.p.modShort + ' · ' + o.p.code + ' · ' + o.p.kindLabel) + '</span> — ' + (o.avgTries ? o.avgTries.toFixed(1) + ' tries on average, ' : '') + (o.stuck + o.tried) + ' stuck or tried, ' + o.sol + ' opened the solution</li>'; }), 'No program stands out as hard yet.')
    + block('Gone quiet (7 days or more)', quiet.map(function (s) { return '<li>' + who(s) + ' — ' + pctTxt(s.pct) + ' done, last active ' + ago(s.last) + '</li>'; }), 'Nobody. Everyone who started has been active this week.')
    + block('On the roster but not signed up', nos.map(function (s) { return '<li>' + who(s) + '</li>'; }), 'Everyone on the roster has signed up.')
    + block('Signed up but not started', never.map(function (s) { return '<li>' + who(s) + '</li>'; }), 'Everyone has started.')
    + block('Skipping the Make It tasks', noMake.map(function (s) { return '<li>' + who(s) + ' — covered ' + s.makeSkip + ' lessons without writing the final program</li>'; }), 'Nobody is leaving out the final programs.')
    + '</div>';
  bindPick();
}

Array.prototype.forEach.call(document.querySelectorAll('#tabs .tab'), function (b) {
  b.onclick = function () { S.view = b.getAttribute('data-view'); Array.prototype.forEach.call(document.querySelectorAll('#tabs .tab'), function (x) { x.className = 'tab' + (x === b ? ' on' : ''); }); render(); };
});
$('q').oninput = function () { S.q = this.value; render(); };
$('cls').onchange = function () { S.cls = this.value; S.progOpen = null; regroup(); };
$('overlay').onclick = closeStudent;
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeStudent(); });
$('export').onclick = function () {
  var btn = this, label = btn.textContent;
  btn.disabled = true; btn.textContent = 'Updating the tabs…';
  google.script.run.withSuccessHandler(function (msg) { btn.disabled = false; btn.textContent = label; $('msg').innerHTML = '<div class="ok">' + esc(msg) + '</div>'; })
    .withFailureHandler(function (e) { btn.disabled = false; btn.textContent = label; $('msg').innerHTML = '<div class="err">' + esc(e.message) + '</div>'; }).writeAnalyticsTabs(S.cls);
};

$('excel').onclick = function () {
  var btn = this, label = btn.textContent;
  btn.disabled = true; btn.textContent = 'Preparing the workbook…';
  $('msg').innerHTML = '<div class="note">Writing every figure for ' + esc($('cls').options[$('cls').selectedIndex].text) + ' to a workbook. This takes up to a minute.</div>';
  google.script.run.withSuccessHandler(function (json) {
    btn.disabled = false; btn.textContent = label;
    var r = JSON.parse(json);
    $('msg').innerHTML = '<div class="ok">' + esc(r.message) + ' <a href="' + esc(r.xlsx) + '" target="_blank" rel="noopener"><strong>Download the Excel file (.xlsx)</strong></a>'
      + ' · <a href="' + esc(r.sheet) + '" target="_blank" rel="noopener">open it in Google Sheets</a></div>';
  }).withFailureHandler(function (e) { btn.disabled = false; btn.textContent = label; $('msg').innerHTML = '<div class="err">' + esc(e.message) + '</div>'; }).exportClassWorkbook(S.cls);
};

load();
</script></body></html>`;
