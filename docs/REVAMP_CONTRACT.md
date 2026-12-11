# Revamp contract (2026-12-11)

Five pieces of work run in parallel on separate branches:

| Piece | Where | Owns |
|---|---|---|
| CT modules | `main` session | `src/lessons/UnitCT*.jsx`, CT entries in `config/course.config.js` |
| A. Admin console | branch | `Admin.gs`, `Roster.gs`, Visibility tab, site-side hiding |
| B. Course analytics | branch | `src/shell/analytics.js`, new course events, `ClassDashboard.gs` |
| C. Lab | branch | `src/lab/**`, `LabDashboard.gs`, LabEvents tab, LAB module in config |
| D. Password reset | branch (+ course_python) | reset/change-password actions, Login screen, Resets tab |

Everything below is shared. Keep to these names so the branches merge cleanly.
Merge order: D, A, B, C, CT.

## 1. Roster (read by A, B and C)

- One tab per class, named **`Roster <Class>`**, for example `Roster E01`, `Roster E02`.
  The class name is whatever follows `Roster `.
- Row 1 headers: **`Roll No | Name | Other login`**. Data from row 2.
  `Other login` is optional: a personal email the student registered with instead
  of the roll number.
- `setupSheets()` (and a menu item **Foothold → Add a class roster tab**) creates an
  example tab `Roster CLASS-NAME` with the headers in row 1 and, in column E, a short
  plain-English note: "Make one tab per class: right-click this tab → Duplicate,
  then rename it Roster E01 (Roster + a space + your class name). Paste roll numbers
  and names below the headers. Other login is optional." The example tab is ignored
  while its name is still `Roster CLASS-NAME`.
- `Roster.gs` (written by A) exposes:
  - `rosterClasses()` → `['E01', 'E02']`
  - `rosterStudents()` → `[{ rollNo, name, otherLogin, cls }]`
  - `classOfLogin(login)` → class name or `''` (matches Roll No or Other login,
    case-insensitive, trimmed)
  B and C call only these. If B or C needs them before A merges, add a minimal
  `Roster.gs` with exactly these signatures; A's version wins at merge.

## 2. Visibility (A writes, C and CT rely on it)

- Tab **`Visibility`**: `Key | Class | State | ChangedAt`.
- Keys: `M:<moduleId>`, `U:<unitId>`, `S:<unitId>:<n>` (n = 1-based tab index in the lesson).
- Class: `ALL` or a roster class name. A class row beats an `ALL` row.
- State: `on` / `off`. With no row, an item is **on**, unless the config entry has
  `defaultOff: true` (then it is **off** until switched on).
- Backend action `getVisibility` (token optional): returns the effective map for the
  caller's class (from `classOfLogin`), or for `ALL` when signed out.
- Hidden items keep their saved progress. Hidden items do not count in the course %.

## 3. Lab (C)

- Module `moduleId: "LAB"`, `defaultOff: true`, `labRecord: true`; units
  `LabExp1` … `LabExp10`, each `defaultOff: true`.
- All lab code in `src/lab/`, so a teacher can drop the lab cleanly.
- Lab events go to their own tab **`LabEvents`** through action `logLabEvents`
  (same row shape as Events), never into `Events`.
- Lab event names: `lab_open`, `lab_tab_time`, `lab_order_try`, `lab_order_solved`,
  `lab_code_check`, `lab_paste_blocked`, `lab_complete`.

## 4. Course events (B)

Existing, unchanged: `session_start`, `lesson_open`, `lesson_complete`,
`challenge_stage_complete`, `section_skip`, `lesson_time`, `signup`, `teachers_page_open`.

New: `page_time`, `exercise_check`, `exercise_solved`, `solution_reveal`, `quiz_answer`.
Events are queued in the browser and sent in batches through action `logEvents`
(array), flushed with `navigator.sendBeacon` on pagehide. `logEvent` keeps its signature.

## 5. Passwords (D)

- Students tab gains column F **`MustChange`** (`yes` or empty).
- Actions: `requestReset`, `confirmReset`, `changePassword`.
- Tab **`Resets`**: `Login | CodeHash | ExpiresAt | Tries`.
- `teacherResetPassword(login, tempPassword)` in `Passwords.gs`: sets the password,
  sets MustChange, ends that student's sessions. A's admin console calls it.

## 6. Code.gs

Each piece adds its own `case` lines to `routeAction` and keeps its handlers in its
own `.gs` file (`Admin.gs`, `Roster.gs`, `LabDashboard.gs`, `Passwords.gs`), so the
only shared edits are one-line `case` additions. The Apps Script project holds all files.
