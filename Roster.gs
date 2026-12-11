// ============================================================
//  ROSTER.GS — minimal version written by the lab branch (piece C)
//  so LabDashboard.gs works on its own. The admin console's Roster.gs
//  (piece A) has the same three functions and REPLACES this file at merge.
//
//  One tab per class, named "Roster <Class>" (e.g. "Roster E01"), with
//  row 1 = Roll No | Name | Other login, data from row 2. The example tab
//  "Roster CLASS-NAME" is ignored. (docs/REVAMP_CONTRACT.md §1)
// ============================================================

function rosterTabs_() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheets().filter(function (sh) {
    const n = sh.getName();
    return /^Roster .+/.test(n) && n !== 'Roster CLASS-NAME';
  });
}

// ['E01', 'E02']
function rosterClasses() {
  return rosterTabs_().map(function (sh) { return sh.getName().slice('Roster '.length).trim(); });
}

// [{ rollNo, name, otherLogin, cls }]
function rosterStudents() {
  const out = [];
  rosterTabs_().forEach(function (sh) {
    const cls = sh.getName().slice('Roster '.length).trim();
    const rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues() : [];
    rows.forEach(function (r) {
      const rollNo = String(r[0] || '').trim();
      if (!rollNo) return;
      out.push({ rollNo: rollNo, name: String(r[1] || '').trim(), otherLogin: String(r[2] || '').trim(), cls: cls });
    });
  });
  return out;
}

// The class of a login (roll number or other login), or '' (case-insensitive, trimmed).
function classOfLogin(login) {
  const id = String(login || '').trim().toLowerCase();
  if (!id) return '';
  const hit = rosterStudents().filter(function (s) {
    return s.rollNo.toLowerCase() === id || (s.otherLogin && s.otherLogin.toLowerCase() === id);
  })[0];
  return hit ? hit.cls : '';
}
