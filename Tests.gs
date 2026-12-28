// ============================================================
//  TESTS.GS — class tests are kept and marked here, not on the site (2026-12-28)
//
//  Where this goes: the SAME Apps Script project as Code.gs. Add a script file
//  named Tests, paste this in. The questions and answers themselves are in a
//  second script file, TestPapers (TEST_PAPERS), which is made on the teacher's
//  own computer (tools/build-test-papers.mjs) and is NEVER put on GitHub.
//
//  Why: this repository and the site's files are public. A question or an answer
//  in either can be read by a student. Here only people who can open the Sheet can.
//
//  Actions (POST only; doPost in Code.gs calls testPost_ BEFORE it takes the script
//  lock, so a class that presses Start together does not wait in one line):
//    testStart  { token, unitId }  → the questions WITHOUT answers, shuffled for this
//               student, and how much of the time is used. Only when the test is open.
//    testSubmit { token, unitId, attempt, courseId, picks, warn, closed }
//               → { score, total, parts }. Marked here. Sent twice, it counts once.
//    testResult { token, unitId }  → the mark; when the review is published also the
//               questions with the answers. A teacher account: the answer key.
//
//  The tab "Test attempts" (made on the first start) only ever gets new lines:
//    Time | Key | What | Login | Test | Attempt | Mark | Data | Note
//    What = start:  Data = the order this student sees ("o:3.0213,0.2310,...":
//                   question 4 with its options in the order 0 2 1 3, ...)
//    What = submit: Data = the answers ("a:20-13", as in testAttempts.js)
//  To let a student whose computer broke start again with a full clock: delete their
//  "start" line. To give another try after a submitted one: Allow a retest (console).
//
//  Saved as before, so nothing that reads marks changes:
//    Progress  <unitId>@test<k>:<score>of<total>  and  <unitId>@ans<k>:<answers>
//    Events    quiz_result { score, total, wrong, ans, attempt, parts, warn, closed, late }
//  Code.gs refuses those two records and that event from the site for these tests.
//
//  Needs Code.gs, Roster.gs and Admin.gs. Tests: node tools/test-server-tests.cjs
// ============================================================

const TEST_ATTEMPTS_SHEET = 'Test attempts';
const TEST_ATTEMPTS_HEADERS = ['Time', 'Key', 'What', 'Login', 'Test', 'Attempt', 'Mark', 'Data', 'Note'];
const TEST_LATE_MS = 2 * 60000;      // answers that arrive this long after the time ended are marked "late"
const TEST_WHO_SECONDS = 600;        // how long a student's class is remembered

// The paper of a test kept here, or null (TestPapers.gs not pasted, or not such a test).
function testPaper_(unitId) {
  if (typeof TEST_PAPERS === 'undefined') return null;
  return Object.prototype.hasOwnProperty.call(TEST_PAPERS, unitId) ? TEST_PAPERS[unitId] : null;
}

// The reply to a test request, or null for every other request.
function testPost_(e) {
  let body = null;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return null; }
  const run = { testStart: handleTestStart, testSubmit: handleTestSubmit, testResult: handleTestResult }[body && body.action];
  if (!run) return null;
  try { return run(body); }
  catch (err) { console.error(body.action + ': ' + err); return { success: false, code: 'DOWN' }; }
}

const testNo_ = function (code) { return { success: false, code: code }; };

// ------------------------------------------------------------
// Who is asking. A student on a roster is one person whatever they signed in with
// (roll number or email), so a second account does not give a second try.
// ------------------------------------------------------------
function testWho_(login) {
  const cache = CacheService.getScriptCache(), ck = 'tw:' + String(login).toLowerCase();
  const hit = cache.get(ck);
  if (hit) return JSON.parse(hit);
  const s = rosterFind(login);
  const who = { teacher: roleOfLogin_(login) === 'teacher', cls: s ? s.cls : '', ids: s ? studentIds_(s) : [],
    key: String(s ? studentKey_(s) : login).trim().toLowerCase() };
  // Not on a roster yet: not remembered, so a student added just now gets in at once.
  if (s && !who.teacher) cache.put(ck, JSON.stringify(who), TEST_WHO_SECONDS);
  return who;
}
function testIsMe_(who, login) {
  return rosterKeys_(login).some(function (k) { return k === who.key || who.ids.indexOf(k) !== -1; });
}

// The switches for this student, by the same rules as the site (visibility.js).
function testSwitches_(who, unitId, paper) {
  const st = {}, own = {}, rows = visibilityRows_();
  rows.forEach(function (r) { if (r.cls.toUpperCase() === 'ALL') st[r.key] = r.state; });
  if (who.cls) rows.forEach(function (r) { if (r.cls === who.cls) st[r.key] = r.state; });
  rows.forEach(function (r) { if (who.ids.indexOf(r.cls.toLowerCase()) !== -1) { st[r.key] = r.state; own[r.key] = r.state; } });
  const mine = own['U:' + unitId];
  return {
    // The module of a test is off until the teacher opens it (defaultOff).
    open: mine ? mine === 'on' : st['M:' + paper.module] === 'on' && st['U:' + unitId] !== 'off',
    review: st['R:' + unitId] === 'on',
  };
}

// This student's records of one test in the Progress tab: { k: { mark, ans } } and
// the attempt they are on (1, or 1 + the latest retest the teacher allowed).
function testProgress_(who, unitId) {
  const out = { attempt: 1, by: {} };
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Progress');
  if (!sh || sh.getLastRow() < 2) return out;
  sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues().forEach(function (r) {
    const rec = String(r[2]);
    if (rec.indexOf(unitId + '@') !== 0) return;
    const m = TEST_REC_RE.exec(rec);   // Admin.gs
    if (!m || m[1] !== unitId || !testIsMe_(who, r[0])) return;
    if (m[2] === 'retest') { out.attempt = Math.max(out.attempt, (Number(m[4]) || 0) + 1); return; }
    const k = Number(m[3]) || 1, o = out.by[k] = out.by[k] || { mark: '', ans: '' };
    if (m[2] === 'test' && !o.mark) o.mark = m[4];
    if (m[2] === 'ans' && (!o.ans || /[cx]/.test(o.ans))) o.ans = m[4];
  });
  return out;
}

const testKey_ = function (who, unitId, k) { return who.key + '|' + unitId + '|' + k; };

// Every line of the "Test attempts" tab: [{ at, key, what, login, unitId, attempt, mark, data, note }].
function testLines_(key) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TEST_ATTEMPTS_SHEET);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, TEST_ATTEMPTS_HEADERS.length).getValues()
    .filter(function (r) { return r[1] && (!key || String(r[1]) === key); })
    .map(function (r) {
      return { at: new Date(r[0]).getTime(), key: String(r[1]), what: String(r[2]), login: String(r[3]), unitId: String(r[4]),
        attempt: Number(r[5]) || 1, mark: String(r[6]), data: String(r[7]), note: String(r[8]) };
    });
}
// Adds a line and returns the FIRST line of that kind for the key: when two requests
// cross, both see the same one, so a start or a submission counts once.
function testLine_(key, what, login, unitId, k, mark, data, note) {
  sheetWithHeader(TEST_ATTEMPTS_SHEET, TEST_ATTEMPTS_HEADERS)
    .appendRow([new Date().toISOString(), key, what, login, unitId, k, mark, data, note]);
  SpreadsheetApp.flush();
  return testFirst_(testLines_(key), what);
}
function testFirst_(lines, what) { return lines.filter(function (l) { return l.what === what; })[0] || null; }

// ------------------------------------------------------------
// The order a student sees: [{ q: question, o: [options] }] <-> "o:3.0213,0.2310"
// ------------------------------------------------------------
function testShuffled_(n) {
  const a = [];
  for (let i = 0; i < n; i++) a.push(i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function testNewOrder_(paper) {
  return 'o:' + testShuffled_(paper.questions.length).map(function (q) { return q + '.' + testShuffled_(paper.questions[q].options.length).join(''); }).join(',');
}
function testOrder_(data) {
  return String(data).slice(2).split(',').map(function (x) { const p = x.split('.'); return { q: Number(p[0]), o: (p[1] || '').split('').map(Number) }; });
}

// What a student may see before the review: never the answer or the explanation.
function testAsked_(paper, order) {
  return order.map(function (x) {
    const q = paper.questions[x.q], out = { q: q.q, options: x.o.map(function (i) { return q.options[i]; }) };
    if (q.code) out.code = q.code;
    if (q.part) out.part = q.part;
    return out;
  });
}

// { score, wrong: [question numbers, from 1], parts: { Syntax: [score, total] } or null }.
function testMark_(paper, ans) {
  let score = 0;
  const wrong = [], parts = {}, hasParts = paper.questions.some(function (q) { return q.part; });
  paper.questions.forEach(function (q, i) {
    const c = ans.charAt(i), ok = c === 'c' || c === String(q.answer);
    if (ok) score++; else wrong.push(i + 1);
    const p = parts[q.part || 'Other'] = parts[q.part || 'Other'] || [0, 0];
    p[1]++; if (ok) p[0]++;
  });
  return { score: score, wrong: wrong, parts: hasParts ? parts : null };
}

// The picks (in the order the student saw) as the paper's own answer string.
function testAnswers_(paper, order, picks) {
  const ans = paper.questions.map(function () { return '-'; });
  order.forEach(function (x, i) {
    const p = picks[i];
    if (typeof p === 'number' && x.o[p] !== undefined && ans[x.q] !== undefined) ans[x.q] = String(x.o[p]);
  });
  return ans.join('');
}

function testDone_(paper, mark, ans, k) {
  const m = /^(\d+(?:\.\d+)?)of(\d+)$/.exec(mark) || [0, 0, paper.questions.length];
  const out = { score: Number(m[1]), total: Number(m[2]), attempt: k };
  const parts = ans && testMark_(paper, ans).parts;
  if (parts) out.parts = parts;
  return out;
}

// ------------------------------------------------------------
// Action testStart
// ------------------------------------------------------------
function handleTestStart(body) {
  const login = sessionRollNo(body.token);
  if (!login) return SESSION_EXPIRED;
  const unitId = String(body.unitId || ''), paper = testPaper_(unitId);
  if (!paper) return testNo_('NO_PAPER');
  const who = testWho_(login);
  const reply = function (order, used, k, again) {
    return { success: true, questions: testAsked_(paper, testOrder_(order)), usedMs: used, minutes: paper.minutes, attempt: k, resumed: again };
  };
  if (who.teacher) {   // a try, not recorded: the order comes back with the answers
    const order = testNewOrder_(paper), r = reply(order, 0, 1, false);
    r.order = order;
    return r;
  }
  const pr = testProgress_(who, unitId), k = pr.attempt, key = testKey_(who, unitId, k);
  const lines = testLines_(key), sent = testFirst_(lines, 'submit');
  if (sent) testSaveMark_(sent, body.courseId, pr.by[k]);
  if (sent || (pr.by[k] && pr.by[k].mark)) {
    return Object.assign(testNo_('DONE'), testDone_(paper, sent ? sent.mark : pr.by[k].mark, sent ? sent.data.slice(2) : pr.by[k].ans, k));
  }
  if (!testSwitches_(who, unitId, paper).open) return testNo_('CLOSED');
  const old = testFirst_(lines, 'start');
  const start = old || testLine_(key, 'start', login, unitId, k, '', testNewOrder_(paper), '');
  const used = Math.max(0, Date.now() - start.at);
  if (used >= paper.minutes * 60000) return testNo_('OVER');
  return reply(start.data, old ? used : 0, k, !!old);
}

// ------------------------------------------------------------
// Action testSubmit. The test need not be open any more: answers sent late (no network)
// are marked too, and the line, the event and the dashboard say how late they were.
// ------------------------------------------------------------
function handleTestSubmit(body) {
  const login = sessionRollNo(body.token);
  if (!login) return SESSION_EXPIRED;
  const unitId = String(body.unitId || ''), paper = testPaper_(unitId);
  if (!paper) return testNo_('NO_PAPER');
  const picks = Array.isArray(body.picks) ? body.picks : [];
  const who = testWho_(login);
  if (who.teacher) {
    if (!/^o:[\d.,]+$/.test(String(body.order || ''))) return testNo_('NOT_STARTED');
    const a = testAnswers_(paper, testOrder_(body.order), picks);
    return Object.assign({ success: true }, testDone_(paper, testMark_(paper, a).score + 'of' + paper.questions.length, a, 1));
  }
  const k = Math.max(1, Math.floor(Number(body.attempt)) || 1), key = testKey_(who, unitId, k);
  const lines = testLines_(key), start = testFirst_(lines, 'start');
  let sent = testFirst_(lines, 'submit');
  if (!sent) {
    if (!start) return testNo_('NOT_STARTED');
    const ans = testAnswers_(paper, testOrder_(start.data), picks), res = testMark_(paper, ans), total = paper.questions.length;
    const over = Date.now() - start.at - paper.minutes * 60000, late = over > TEST_LATE_MS ? Math.round(over / 60000) : 0;
    const warn = Math.min(99, Math.max(0, Math.floor(Number(body.warn)) || 0)), closed = !!body.closed;
    const note = [late ? 'arrived ' + late + ' min after the time ended' : '', warn ? warn + ' warnings for leaving the page' : '', closed ? 'submitted for leaving the page' : ''].filter(String).join('; ');
    const now = new Date().getTime();
    sent = testLine_(key, 'submit', login, unitId, k, res.score + 'of' + total, 'a:' + ans, note);
    if (sent.data === 'a:' + ans && sent.at >= now - 1000) {   // this request's own line, not one that crossed it
      const d = { score: res.score, total: total, wrong: res.wrong, ans: ans, attempt: k };
      if (res.parts) d.parts = res.parts;
      if (warn) d.warn = warn;
      if (closed) d.closed = 1;
      if (late) d.late = late;
      try { testEvent_(login, body.courseId, unitId, d); } catch (e) { console.error('testSubmit event: ' + e); }   // the mark does not depend on it
    }
  }
  testSaveMark_(sent, body.courseId, null);
  return Object.assign({ success: true, records: testRecordsOf_(sent) }, testDone_(paper, sent.mark, sent.data.slice(2), k));
}

function testEvent_(login, courseId, unitId, detail) {
  writeEvent_({ anonId: 'server', userId: login, eventType: 'quiz_result', courseId: testCourse_(courseId), unitId: unitId, detail: JSON.stringify(detail) });
}
const testCourse_ = function (id) { return /^[A-Za-z0-9_-]{1,60}$/.test(String(id || '')) ? String(id) : ''; };

// The two Progress records of a submitted line.
function testRecordsOf_(line) {
  const n = line.attempt > 1 ? line.attempt : '';
  return [line.unitId + '@test' + n + ':' + line.mark, line.unitId + '@ans' + n + ':' + line.data.slice(2)];
}

// Writes the mark and the answers to the Progress tab unless they are there. `have`:
// this attempt's records when the caller has read them. The lock keeps it apart from
// saves that write several rows; when the server is too busy to give it, the mark is
// written all the same, and testRepair_ puts back anything that got lost.
function testSaveMark_(line, courseId, have) {
  if (have && have.mark && have.ans) return;
  const lock = LockService.getScriptLock(), locked = lock.tryLock(8000);
  try {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Progress'), last = sh.getLastRow(), there = {};
    if (last > 1) sh.getRange(2, 1, last - 1, 3).getValues().forEach(function (r) { if (String(r[0]) === line.login) there[String(r[2])] = true; });
    testRecordsOf_(line).forEach(function (rec) {
      if (!there[rec]) sh.appendRow([line.login, testCourse_(courseId), rec, new Date(line.at).toISOString()]);
    });
    SpreadsheetApp.flush();
  } finally {
    if (locked) lock.releaseLock();
  }
}

// The class dashboard calls this when it opens: a submitted paper whose mark is not in
// the Progress tab gets it now. Returns how many were put back.
function testRepair_() {
  const lines = testLines_('');
  if (!lines.length) return 0;
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Progress'), last = sh.getLastRow(), there = {}, first = {};
  let course = '', n = 0;
  if (last > 1) sh.getRange(2, 1, last - 1, 3).getValues().forEach(function (r) { there[String(r[0]) + '|' + String(r[2])] = true; course = course || String(r[1]); });
  lines.forEach(function (l) {
    if (l.what !== 'submit' || first[l.key]) return;
    first[l.key] = true;
    if (testRecordsOf_(l).every(function (rec) { return there[l.login + '|' + rec]; })) return;
    testSaveMark_(l, course, null);
    n++;
  });
  return n;
}

// ------------------------------------------------------------
// Action testResult: the mark; with the review published, the paper with its answers.
// A student on a retest they have not sat yet gets nothing: it is the same paper.
// ------------------------------------------------------------
function handleTestResult(body) {
  const login = sessionRollNo(body.token);
  if (!login) return SESSION_EXPIRED;
  const unitId = String(body.unitId || ''), paper = testPaper_(unitId);
  if (!paper) return testNo_('NO_PAPER');
  const who = testWho_(login);
  if (who.teacher) return { success: true, questions: paper.questions, ans: null };
  const pr = testProgress_(who, unitId), mine = pr.by[pr.attempt];
  if (!mine || !mine.mark) return testNo_('NOT_TAKEN');
  const out = Object.assign({ success: true }, testDone_(paper, mine.mark, mine.ans, pr.attempt));
  if (testSwitches_(who, unitId, paper).review) { out.questions = paper.questions; out.ans = mine.ans || null; }
  return out;
}

// ------------------------------------------------------------
// For the class dashboard (ClassDashboard.gs): the site's public list of lessons does
// not hold the questions of these tests, so their text and parts are added here.
// ------------------------------------------------------------
function testManifest_(manifest) {
  manifest.modules.forEach(function (m) {
    m.units.forEach(function (u) {
      const paper = testPaper_(u.unitId);
      if (!paper) return;
      u.quiz = paper.questions.map(function (q) { return q.q; });
      if (paper.questions.some(function (q) { return q.part; })) u.quizParts = paper.questions.map(function (q) { return q.part || ''; });
    });
  });
  return manifest;
}

// Code.gs asks: may the site itself save this Progress record? Not a retest (only the
// teacher allows one), and not the mark or the answers of a test marked here.
function testRecordRefused_(rec) {
  const m = TEST_REC_RE.exec(rec);
  return !!m && (m[2] === 'retest' || !!testPaper_(m[1]));
}
