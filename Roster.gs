// ============================================================
//  ROSTER.GS — which student is in which class.
//
//  Where this goes: the SAME Apps Script project as Code.gs (the one bound to
//  the course Sheet). Add a new script file named Roster, paste this in, save.
//
//  One tab per class, named  Roster E01,  Roster E02 , ... (the word Roster,
//  a space, then the class name). Row 1 holds the headers
//      Roll No | Name | Other login
//  and the students start in row 2. "Other login" is optional: the personal
//  email a student signed up with instead of their roll number.
//
//  The example tab "Roster CLASS-NAME" is made by setupSheets() or by the
//  menu  Foothold → Add a class roster tab. It is ignored while it still has
//  that name.
//
//  Other files call only these three:
//    rosterClasses()       → ['E01', 'E02']
//    rosterStudents()      → [{ rollNo, name, otherLogin, cls }]
//    classOfLogin(login)   → 'E01', or '' when the login is on no roster
// ============================================================

const ROSTER_PREFIX = 'Roster ';
const ROSTER_EXAMPLE = 'Roster CLASS-NAME';
const ROSTER_HEADERS = ['Roll No', 'Name', 'Other login'];
const ROSTER_NOTE = [
  'HOW TO USE THIS TAB',
  '',
  'Make one tab per class.',
  '',
  '1. Right-click this tab at the bottom of the screen and choose Duplicate.',
  '2. Right-click the copy, choose Rename, and call it Roster E01',
  '   (the word Roster, a space, then your class name).',
  '3. Paste roll numbers and names below the headers, one student per row.',
  '4. Other login is optional: fill it only for a student who signed up',
  '   with a personal email instead of the roll number.',
  '',
  'This example tab is ignored while it is still called Roster CLASS-NAME.',
  'The class names you choose here appear in Foothold → Admin console.',
];

function rosterSheets_() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheets().filter(function (sh) {
    const name = sh.getName();
    return name.indexOf(ROSTER_PREFIX) === 0 && name !== ROSTER_EXAMPLE && name.slice(ROSTER_PREFIX.length).trim();
  });
}

function rosterClasses() {
  return rosterSheets_().map(function (sh) { return sh.getName().slice(ROSTER_PREFIX.length).trim(); });
}

function rosterStudents() {
  const out = [];
  rosterSheets_().forEach(function (sh) {
    const cls = sh.getName().slice(ROSTER_PREFIX.length).trim();
    const last = sh.getLastRow();
    if (last < 2) return;
    sh.getRange(2, 1, last - 1, 3).getValues().forEach(function (r) {
      const rollNo = String(r[0] == null ? '' : r[0]).trim();
      const otherLogin = String(r[2] == null ? '' : r[2]).trim();
      if (!rollNo && !otherLogin) return;
      out.push({ rollNo: rollNo, name: String(r[1] == null ? '' : r[1]).trim(), otherLogin: otherLogin, cls: cls });
    });
  });
  return out;
}

function classOfLogin(login) {
  const want = String(login == null ? '' : login).trim().toLowerCase();
  if (!want) return '';
  const list = rosterStudents();
  for (let i = 0; i < list.length; i++) {
    const s = list[i];
    if (s.rollNo.toLowerCase() === want || (s.otherLogin && s.otherLogin.toLowerCase() === want)) return s.cls;
  }
  return '';
}

// Makes (or tidies) the example tab. Safe to run again: it never touches a
// real class tab, and on the example tab it rewrites only the headers and the note.
function addRosterExampleTab() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ROSTER_EXAMPLE);
  if (!sh) sh = ss.insertSheet(ROSTER_EXAMPLE);
  sh.getRange(1, 1, 1, 3).setValues([ROSTER_HEADERS]).setFontWeight('bold').setBackground('#EDE8DC');
  sh.setFrozenRows(1);
  sh.setColumnWidth(1, 140);
  sh.setColumnWidth(2, 220);
  sh.setColumnWidth(3, 220);
  sh.setColumnWidth(4, 30);
  sh.setColumnWidth(5, 520);
  sh.getRange(1, 5, ROSTER_NOTE.length, 1).setValues(ROSTER_NOTE.map(function (l) { return [l]; }))
    .setFontColor('#40506A').setWrap(false);
  sh.getRange(1, 5).setFontWeight('bold').setFontColor('#16294A');
  if (sh.getLastRow() < 2 || !String(sh.getRange(2, 1).getValue()).trim()) {
    sh.getRange(2, 1, 2, 3).setValues([['2024CS001', 'Sample Student', ''], ['2024CS002', 'Second Student', 'second.student@example.com']])
      .setFontColor('#8A97AB');
  }
  return 'The tab "' + ROSTER_EXAMPLE + '" is ready. Read the note in column E.';
}

// The menu item: make the tab and bring it to the front.
function addRosterTabFromMenu() {
  const msg = addRosterExampleTab();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setActiveSheet(ss.getSheetByName(ROSTER_EXAMPLE));
  ss.toast(msg, 'Foothold', 10);
}
