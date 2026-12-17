# Foothold Java course: rules for building lessons

These rules apply to every lesson in Modules 1–7 and to every new one.

## TYPE IT exercises: half-filled, never a blank editor

Students type slowly, and an empty editor is daunting. A TYPE IT exercise
(`kind: "type"`) therefore starts with most of the program already in the
editor. The spec lists the lines the student must type:

```js
show: POUR, typeLines: [2, 4, 8, 12], solution: POUR,
```

- `typeLines` are 1-based line numbers of `show`. Those lines become
  `// ✎ type line N here` placeholders in the editor (the first key typed on one
  replaces it) and are highlighted in the reference code. Do not also set
  `starter`; `starterOf()` in `src/kit/typeLines.js` builds it.
- **Always blank the key line(s):** the line(s) that show the new idea of
  the lesson (the cast, the `if`, the loop header, the array declaration).
  Never pre-fill the line the lesson is about.
- **Plus one rotating standard line**, taking turns lesson by lesson
  through a module: `public class Main {` → `public static void main(String[] args) {`
  → a `System.out.println(...)` line → a closing `}`. By the end of each
  module the student has typed every one of these at least once.
- Aim for about a third to a half of the non-blank lines in a short program.
  In a long program, blank only the key lines and the rotating line.
- The pre-filled starter must still FAIL and the solution PASS (selfTest).
- WRITE IT and MAKE IT exercises stay as full typing: they test writing
  from scratch.

Lines chosen so far (keep the rotation going in Module 10 and later):

| Module | Lesson → typeLines |
|---|---|
| 1 | 1.6 [1,3] |
| 2 | 2.1 [2,4,5] · 2.2 [3,6] · 2.3 [1,4] · 2.6 [2,5,6] |
| 3 | 3.1 [1,5,12,13,20] · 3.3 [9,17,26,35] |
| 4 | 4.1 [1,4,5,6] · 4.2 [2,4,8,12] · 4.3 [4,6,9] · 4.4 [2,4,7,12] · 4.5 [1,3,4,7] · 4.6 [10,19,20,27] |
| 5 | 5.1 [1,4,5] · 5.2 [2,4,6,8,10] · 5.3 [5,6,7,8] · 5.4 [5,7,8,11] · 5.5 [1,4,7,10] · 5.6 [2,5,6,7] |
| 6 | 6.1 [1,4,6,8] · 6.2 [2,5,12,14,18] · 6.3 [4,5,6] · 6.4 [1,5,6] · 6.5 [2,5,6,8] · 6.6 [6,7,12,14,20,25] |
| 7 | 7.1 [1,3,4,6] · 7.2 [2,5,6,8] · 7.3 [6,7,8,12,13] · 7.4 [3,8,9,10,12] · 7.5 [1,5,8] |
| 8 | 8.1 [2,3,6,11,15] · 8.2 [2,5,6,11] · 8.3 [5,6,7,11,17] · 8.4 [2,5,10,11,22] · 8.5 [2,6,11,13] · 8.6 [2,7,14,15,19,38] |
| 9 | 9.1 [9,13,16,18] · 9.2 [16,17,23,29] · 9.3 [3,7,13,22] · 9.4 [1,2,12,15] · 9.5 [2,5,6,17] · 9.6 [5,12,23,32,50,55] |
| CT I | CT1.1 [1,5,6,7,10] · CT1.2 [2,7,8,9,10] · CT1.3 [4,5,6,8] · CT1.4 [6,7,14,16,18] |
| 10 | 10.1 [1,2,6,7] · 10.2 [6,10,13,24] · 10.3 [9,17,23,25] · 10.4 [5,8,10,14] · 10.5 [1,10,12,19,25] · 10.6 [19,46,51,60,66] |

## Type-friendly characters

Checking is character by character, so every line a student types must use
only keys a beginner can find and see clearly.

- No decorative runs of symbols in typed code or expected output:
  `=== TITLE ===`, `*****`, `-----`, `~~~`, box-drawing characters, long
  padded spaces. Write a plain title instead (`"STUDENT ID CARD"`).
- Plain ASCII only in code the student types: no ₹, emoji, curly quotes,
  en/em dashes or other Unicode.
- Code fonts must never show ligatures (`===` as ≡, `!=` as ≠, `<=` as ≤).
  `src/index.css` and the code panes turn them off. Keep it that way for any
  new code display.
- Operators the lesson needs (`==`, `!=`, `<=`, `&&`, `<<`) are fine. If a
  line is long or symbol-heavy and is not the point of the lesson, leave it
  pre-filled instead of in `typeLines`.

## Before every push

Run `selfTest(unitId)` for each changed lesson and `renderCheck([...])` in the
preview pane (see HANDOFF.md §6): every solution passes, every starter fails,
no render errors.

## Teacher account (approved by Aishu 2026-12-17)

**Teacher account: built 2026-12-17** (site pushed; Aishu pastes the `.gs` files and deploys a new version).

The same design goes into Foothold Linux and, after its catch-up, Foothold Python. **Built here first**;
the others copy it from this repo. What to copy:

- **Site:** `src/shell/role.js` (the role store: `roleOf`, `setRoleFrom`, `isTeacher`, `useTeacher`, the
  three on-screen texts) and `src/shell/TeacherBanner.jsx` (banner, `OffTag`, `TeacherTag`). Then the hooks:
  `App.jsx` (`setRoleFrom(student)` in a layout effect, `followRole` after `fetchProgress`, `<TeacherBanner/>`
  beside every view), `session.js` `updateSession`, `api.js` `fetchProgress` returns `role`,
  `visibility.js` (`...Visible` true for a teacher, `...OffForStudents` for the tags), `kit/Lesson.jsx`
  (`isLocked`, Continue button, tab/heading tags), `kit/CodeExercise.jsx` (`canSolution`, tag, paste),
  `lab/LabPage.jsx` (`isLocked`), `lab/LabCode.jsx` (plain editor with paste for a teacher), `Dashboard.jsx` tags.
- **Backend:** `Code.gs` (Role helpers `roleOf_`, `roleIndexIn_`, `roleColumn_`, `teacherLogins_`,
  `roleOfLogin_`; `handleLogin` and `handleGetProgress` send `role`), `Passwords.gs` (`studentReply` sends
  `role`; `makeTeacherAccount`, `removeTeacherAccess`, `menuMakeTeacher`, `menuRemoveTeacher`),
  `ClassDashboard.gs` (menu items; `fhRaw_` skips teacher logins), `LabDashboard.gs` (`labDashboardData`
  skips them). Tests: `node tools/test-teacher.cjs`.
- The Role column is found by its header (`Role`); when missing it is added after the last used column,
  never before G (F is MustChange).
- The lab's model programs (`src/lab/solutions.js`) are deliberately not in the published site, so a teacher
  gets no lab solution button: "Code it" opens and pasting is on, with a note saying why.

The approved design:

- **Why:** a teacher checking the site must not have to clear every gate. A teacher account opens every gate
  and shows every solution, and says on screen that it is doing so because this is a teacher account.
- **The marker is in the Sheet, nowhere else.** Students tab gets a **Role** column (after the existing ones;
  add the header if it is missing, never re-run `setupSheets`). `Teacher` = teacher; blank = student.
  `handleLogin` returns `student.role`; the site never sets the role itself.
- **Foothold menu (Sheet):** "Make a teacher account…" (asks for a login: an existing row gets Role =
  Teacher; a new login is created with a temporary password and must-change, like the teacher reset in
  `Passwords.gs`) and "Remove teacher access…". The menu lives where "Reset a student's password" is.
- **What a teacher account sees on the site:**
  - a banner on every page: "Teacher account: all gates open, solutions shown";
  - every lesson tab, Crucible stage and lab tab open (`isLocked` false, incl. "Code it" before the
    algorithm order is solved);
  - lessons/sections/experiments switched off for students are shown too, tagged "Off for students";
  - "Show solution" available from the start on every exercise (no `fails >=` wait), with a small tag
    "Shown because this is a teacher account"; lab paste blocking off;
- **Analytics:** the teacher's own events and progress are left out of the class and lab dashboards.
- The solutions already ship in the site's JavaScript, so this is a teaching gate, not a security lock;
  the Sheet-only role is enough.
- **Deploy:** the site goes live by push to `main` (GitHub Pages workflow). Aishu pastes the changed `.gs`
  files into Apps Script and deploys a new version herself.
