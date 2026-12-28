# Foothold Java course: rules for building lessons

These rules apply to every lesson in Modules 1–7 and to every new one.

## Before Foothold goes out to the world: clean-up (Aishu, 2026-12-22)

For now this file stays in GitHub on purpose: only Aishu and her students use Foothold, and GitHub is the backup
if the laptop is lost. **When Aishu says Foothold is going out to the world (other colleges, other teachers, the
public), stop and do this check with her first; remind her of it if she forgets:**

- Take CLAUDE.md out of git (`git rm --cached CLAUDE.md`, add it to `.gitignore`); the file stays on disk. Keep
  a private backup first (Google Drive or a private repository). Do the same for other private notes that are
  tracked (look through `docs/`, e.g. `LAB_STATUS.md`, `LAB_ALGORITHM_CHANGES.md`); `HANDOFF.md` is already ignored.
- Old copies stay readable in the git history. Ask Aishu whether to leave them (the code holds the same facts) or
  rewrite the history (force push; breaks every worktree branch and clone): her call.
- What this file gives away in plain words: the proctoring rules and the secret grace (CA3 tests), the effort-check
  thresholds, the teacher-account design, test and assignment structure, Aishu's decisions.
- After that, cloud sessions (claude.ai/code) no longer see these rules: work on this computer, or give the brief
  the rules it needs.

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
- **Every exercise opens with its question.** The `task` starts with
  `<strong>The question:</strong>` and says in plain words what the program
  is meant to do (e.g. "find the first number from 1 to 100 that divides
  exactly by both 7 and 5"), before any "run it / then change" steps. Never
  just "Type it and run": a student must know the problem, not only copy code.
  Do not repeat "type the missing lines" (the card already says it).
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
| 7 | 7.0 [1,5,7,9,12] · 7.1 [1,3,4,6] · 7.2 [2,5,6,8] · 7.3 [6,7,8,12,13] · 7.4 [3,8,9,10,12], findValue [6,7,11,16] · 7.5 [1,5,8] |
| 8 | 8.1 [2,3,6,11,15] · 8.2 [2,5,6,11] · 8.3 [5,6,7,11,17] · 8.4 [2,5,10,11,22] · 8.5 [2,6,11,13] · 8.6 [2,7,14,15,19,38] |
| 9 | 9.1 [9,13,16,18] · 9.2 [16,17,23,29] · 9.3 [3,7,13,22] · 9.4 [1,2,12,15] · 9.5 [2,5,6,17] · 9.6 [5,12,23,32,50,55] |
| CT I | CT1.1 [1,5,6,7,10] · CT1.2 [2,7,8,9,10] · CT1.3 [4,5,6,8] · CT1.4 [6,7,14,16,18] |
| 10 | 10.1 [1,2,6,7] · 10.2 [6,10,13,24] · 10.3 [9,17,23,25] · 10.4 [5,8,10,14] · 10.5 [1,10,12,19,25] · 10.6 [19,46,51,60,66] · 10.7 [12,16,20,23,24,29,37] |
| 11 | 11.1 [1,6,7,12,13] · 11.2 [1,6,15,17,19], twoHello [3,13,14,16,18] · 11.3 [4,14,15,18] · 11.4 [4,9,20,29,33] · 11.5 [5,8,14,37,46] · 11.6 [12,20,28,30,36] · 11.7 [14,25,35,53,61,62] |
| 12 | 12.1 [7,9,10,15,16] · 12.2 [6,11,13,14,15] · 12.3 [3,13,18,32,34] · 12.4 [16,17,19,22,24] · 12.5 [8,12,25,31,36] · 12.6 [1,5,14,20,27,28] · 12.7 [4,16,29,38,45,62,65] |
| 13 | 13.1 [4,6,7,8,10] · 13.2 [5,7,8,9] · 13.3 [8,9,10,11,16] · 13.4 [4,6,9,13,17,18] · 13.5 [7,8,10,12,16,17] · 13.6 [4,12,15,16,17,18] · 13.7 [9,10,11,13,14,19] · 13.8 bars [4,14,17,18,19,24], poll [33,35,37,41,49,50,53,56] |
| 14 | 14.1 [5,6,11,15,17] · 14.2 [6,8,10,16,18] · 14.3 [7,8,12,16,17] · 14.4 [6,7,13,14,16] · 14.5 [8,9,10,12,16] · 14.6 [6,17,18,26,28,41] · 14.7 [8,9,11,13,16,20] · 14.8 [3,16,28,30,37,42,57,75] |
| 15 | 15.1 [1,2,11,13,16] · 15.2 [1,2,6,16,17,21] · 15.3 [1,3,9,13,14] · 15.4 [1,2,6,11,13,21] · 15.5 [8,10,11,16,18,22] · 15.6 [11,12,13,15,16,18,21] · 15.7 [12,13,14,18,19,23,26] · 15.8 [7,8,9,11,12,13,19] · 15.9 [6,20,28,34,38,47,50,53] |
| Toolkit | TK.1 [1,6,7,11,12] · TK.2 [2,4,6,7,8] · TK.3 [5,6,7,11,12] · TK.4 [6,9,13,17,18] · TK.5 [3,5,6,10,14] · TK.6 [6,12,16,20,21,23,28] |

## ▶ Run is a plain Java run; only ✓ Check uses the test input (Aishu, 2026-12-21)

**Requirement, for every Run button (lessons, Crucible, assignments, lab, and any new one):**

- **▶ Run never types the test input.** It runs the program as any Java compiler/IDE would. When the
  program reads from the keyboard (Scanner), the output box shows a line where the student types the
  value and presses Enter, like a terminal. No pre-filled input box, no "test input" in the output header.
- **✓ Check my program / Check my answer** is the only button that feeds `tests[].inputs`.
- Built in `src/kit/RunConsole.jsx` (`asConsole`, `withTyped`, `ConsoleInput`, `WaitingNote`), used by
  `kit/CodeExercise.jsx` and `lab/LabCode.jsx`. The engine reads stdin all at once and answers
  `NEEDS_INPUT` when Scanner runs out, so each typed line re-runs the program from the start with every
  line typed so far (`javaRunner.js` skips the compile when the code is unchanged).
- The task may still say what to type ("type `Asha Rao`, then `19`") and the EXPECTED OUTPUT label says
  "when the user types ...". A new Run button must use RunConsole.jsx, never `tests[0].inputs`.

## Member list after a dot: show only (Aishu, 2026-12-23)

- **What:** typing a dot after an object or class name (`price.`, `s1.`, `Math.`) opens a list of its fields and
  methods, as Eclipse does: signature, return type, a short meaning; it narrows as the student types.
- **It never types (firm rule from Aishu).** No click, Enter or Tab puts anything in the code; keys work as if the
  list were not there; it never takes the focus; Esc hides it until the next dot. Never add completion.
- **On/off rule, in one place:** `src/kit/memberListRule.js`. On: Module 7 onwards, the Toolkit, the whole lab. Off:
  Modules 1-6, Thinking I, CA3 assignments and tests. A Crucible follows its module's number (Module 2: off). A
  teacher account: on everywhere. TRACE IT editors hold output, not Java: never.
- **Files (`src/kit/`):** `javaMembers.js` (light reader: own classes, inheritance, private, static or object, arrays,
  chains, half-typed code; an unknown type gives no list, never a guess), `javaCatalogue.js` (library classes),
  `useMemberList.js` (opens, narrows, closes), `MemberList.jsx` (the box, drawn on `document.body`; loaded on demand,
  so the Node tools do not load react-dom). `CodeEditor.jsx` takes the prop `members`.
- **A lesson or lab program that uses a new library class or method: add it to `src/kit/javaCatalogue.js`** with a
  plain-English meaning. `node tools/test-member-list.mjs` "types" every lesson and lab program where the list is on
  and names each member that is missing. Run it after changing a program. Front end only: no `.gs` file.

## The Extra Mile: optional extras for students who want more (Aishu, 2026-12-23)

- **What:** two forms, both marked "OK to skip". A **note** (closed until clicked, 2-4 sentences) at the end of a lesson
  page; a **page** (tab "Extra Mile (optional)" after Quiz & Finish) with an idea and one harder program. Every module
  with lessons has at least one page (28 pages, 64 notes on 2026-12-25, Module 15 included).
- **Never required:** not in the course %, the lesson's "programs written", the module PDF, solution books, tests or
  assignments; it never locks anything. No later lesson may depend on one: if it does, the idea belongs in a lesson.
- **Content only for the curious:** why it works this way, what happens inside Java, a famous puzzle. Never more of the
  same exercise. Check facts and dates.
- **Dashboard (Aishu's rule):** each lesson with a page shows it as "not done yet, optional, OK to skip" or "walked"; a
  click opens the lesson on that page. Counts per module and on top.
- **Files (`src/extra/`):** `miles.js` (list: unitId, program id `xm...`, title; the dashboard and manifest read it),
  `sections.jsx` (pages; the part to type is written between « and », `fill()` makes solution and starter),
  `notes.jsx` (`page` = the lesson page number). Drawn by `src/kit/ExtraMile.jsx` and `Lesson.jsx`; lesson files are not
  touched. Done = the program is solved, saved as `<unitId>@ex:<xm id>` like any program.
- **A new module** gets at least one page and some notes. Then: `node tools/test-extra-mile.mjs`,
  `node tools/test-member-list.mjs`, and `selfTest(unitId)` (it includes the lesson's Extra Mile program).
- **Teacher:** `ClassDashboard.gs` has an "Extra Miles" column (Students view; Export to Excel names which). Live when
  Aishu pastes it; the site works without it.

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

## Finishing a task: commit, push, deploy (Aishu, 2026-12-19)

When a piece of work is finished and its checks pass, **commit it and push it to `main` without asking**:
the push deploys the site (GitHub Pages workflow). Do not end with "Shall I push?". Only hold back when
Aishu says so for that task. Then check that the deploy workflow run succeeded and say so.
The Apps Script part stays Aishu's: list the `.gs` files she must paste and deploy as a new version.
Commit only the files of the task (never stray files such as Office `~$` lock files), with no Claude
attribution (see the global rules).

## Zoomed in on the projector: the sideways scroll bar stays in view (Aishu, 2026-12-23)

- Aishu zooms the browser (Ctrl and +) in class. Never hide a scroll bar (`scrollbar-width: none`); `src/index.css`
  makes every bar 14px wide and dark where there is a mouse.
- A box that scrolls sideways must not be taller than the screen, or its bar is below the screen: `CodeEditor.jsx`,
  `LabModel.jsx` (also in Projector view) cap their height with `--fh-vh` (0.8vh inside the 1.25 zoom of `App.jsx`).
- Test at 768 x 360 in the preview pane (= 200% zoom). Below 768 the pane acts as a phone and the bars do not show.

## Before every push

Run `selfTest(unitId)` for each changed lesson and `renderCheck([...])` in the
preview pane (see HANDOFF.md §6): every solution passes, every starter fails,
no render errors.

After any change to `src/kit/CodeEditor.jsx`, a lesson's programs or the lab starters, also run
`editorCheck()` (same file; no argument = every lesson + the lab, at a lab and a phone width): it must
report 0 problems. It checks that the coloured code and line numbers sit exactly under the textarea
the student types in. (Bug fixed 2026-12-21: the layers were scrolled, stopped ~15px short of the
textarea at the bottom because of its scrollbar, and a click on line 47 put the caret on line 48.
They now follow by `transform`; never go back to setting their scrollTop.)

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
- The lab's model programs (`src/lab/solutions.js`) are deliberately not in the published site. A teacher's
  "Code it" opens and pasting is on; the full program is in a teacher-only **Model program** tab that gets
  it from the backend (see "Lab model programs for teacher accounts" below).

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

## Saved programs, "Resume later" and module PDF (approved by Aishu 2026-12-17)

**Built 2026-12-17** (branch `AishuWithClaude/saved-programs-227564`; waits for the deploy bundle below).
Where it lives:

- **Backend:** `Programs.gs` (new: `handleGetPrograms`, `handleSavePrograms`, `withSolvedProgram_`;
  Programs tab `Key | Login | UnitId | Updated | Data...`, JSON split over cells of 45,000 characters,
  each cell starting with `~` so Sheets never reads a piece as a formula or number). `Code.gs` has
  only the route lines (`saveProgress` goes through `withSolvedProgram_` when Programs.gs is there;
  `getPrograms`, `savePrograms`). Tests: `node tools/test-programs.cjs`.
- **Site:** `src/shell/programs.js` (device key `fh-prog:<login|guest>:<unitId>:<programId>`, the
  account row store, `useSavedProgram` for an editor, newer-copy rule, one-time upload of old
  `fh-code:` / `fh-lab-code:` copies), `src/kit/ResumeLater.jsx` (button, warm line, status,
  "Your program is saved."), used by `kit/CodeExercise.jsx` and `lab/LabCode.jsx` (lab programs are
  `p1`, `p2` of `LabExpN`). The solved code rides `Lesson.jsx pass → App.jsx handleStageComplete →
  api.js saveProgress(..., { code })`; the lab sends `savePrograms` itself when a program passes.
  `Lesson.jsx` reads the row as the lesson opens. Old backend: `getPrograms` fails, the row is
  "off", no button shows, nothing else changes.
- **Module PDF:** `Dashboard.jsx` `ModulePdfOffer` at the end of each module with programs;
  `src/shell/modulePdf.js` (loaded on click; one `getPrograms` for the whole module) and
  `src/shell/pdf.js` (a ~120-line PDF writer: standard Helvetica/Courier fonts, real text, no
  library). Full task texts come from `virtual:foothold-tasks` (vite.config.js).
- Known limit: the lab's own "passed" marks (`fh-lab:<unitId>` in LabPage.jsx) are still per
  device, not per student; the PDF trusts them for guests only.

**Why:** a student's typed programs live only in the browser they typed them in
(`fh-code:<unitId>:<exId>` in `src/kit/CodeExercise.jsx`, same idea in `src/lab/LabCode.jsx`).
Back in an old module on another PC (lab PC vs home), the editor is empty. Also the key is not
per student, so on a shared lab PC the next student sees the last student's code.

The approved design:

- **Store:** a new **Programs** tab, one row per student per lesson (and per lab experiment):
  key `rollNo|unitId`, then JSON with, per program, the solved copy and the latest draft, each
  with a time. Never in the Progress tab (it is read in full at every sign-in and save). Find a
  student's row with a TextFinder / single-row lookup, never a full-tab read. A cell holds at
  most 50,000 characters; split if a row could exceed it.
- **When it is sent** (every POST waits on one script lock in `doPost`, so few sends):
  - **On solve, automatically**: the solved code goes with the "solved" message the site already
    sends. On screen, plainly: "Your program is saved."
  - **Unsolved: only when the student presses "Resume later"**, on every lesson program and every
    lab editor. No save on Run/Check, no save on leaving. Beside the button, a warm, explanatory
    line, e.g. that it keeps their work in their account so they can come back (any computer),
    find the error and carry on from where they stopped. Then a status: "Saved at 10:42" /
    "Changes not saved yet".
  - A solved copy is never overwritten by a later draft.
- **When it loads:** opening a lesson / experiment fetches that student's one row. The editor
  shows the newer of the device copy and the account copy. The device key becomes per student.
  Old device copies (old key) with nothing in the account are uploaded the first time.
- **Old backend:** if the site is live before the new Apps Script is deployed, everything works
  as before (no errors shown).
- **Module PDF:** one offer at the end of each module, not per lesson: "This is the end of
  Module N. Would you like a PDF of what you have done?" Every program of the module with its
  module, lesson, title and task; solved copy, else the latest draft marked "not yet solved".
  Plain ASCII-friendly code font, light theme.

## Lab model programs for teacher accounts (approved by Aishu 2026-12-17)

**Built 2026-12-17** (branch `AishuWithClaude/lab-model-programs-74e196`; Aishu pastes the `.gs` files below).

- **Backend:** `LabSolutions.gs` is GENERATED from `src/lab/solutions.js` by
  `node src/lab/tools/buildLabSolutionsGs.mjs` (hint markers `//@` stripped). Re-run it and re-paste
  `LabSolutions.gs` whenever a lab program changes (with `buildStarters.mjs`). `LabModelPrograms.gs` has
  `handleGetLabSolutions` (action `getLabSolutions`, `{ token, unitId? }`): POST only, login from
  `sessionRollNo(token)`, answers only when `roleOfLogin_` is `teacher`; else `SESSION` / `NOT_TEACHER` /
  `NO_PROGRAMS` (LabSolutions.gs missing) / `UNKNOWN`. `Code.gs` has only the route line.
- **Site:** `src/lab/modelPrograms.js` (fetch, memory-only cache, never localStorage; returns null on any
  refusal, old backend or network error) and `src/lab/LabModel.jsx` (line numbers, A-/A+ remembered,
  Copy, Projector view = full window + full screen where allowed, Esc leaves; `TeacherTag`).
  `LabPage.jsx` asks only when `useTeacher()` is true and shows tab 5 "Model program" only when the
  backend sent the program. A student sends no request; an old backend shows nothing.
- **Tests:** `node tools/test-lab-models.cjs` (teacher gets programs; student, no token, made-up token,
  GET, role removed refused; LabSolutions.gs matches solutions.js). After a build, no model program is in
  `dist/` (the site never imports `solutions.js` or `LabSolutions.gs`).
- **The lab model programs are kept off GitHub (Aishu, 2026-12-28; replaces the decision of 2026-12-17).** The repo
  is public, so `src/lab/solutions.js` and `LabSolutions.gs` are in `.gitignore` and were taken out of the history.
  The lab manual (`javacoursedocument/6. LAB_MANUAL_OOPs_with_Java.docx`) prints nearly all the same programs and
  stays public: Aishu's choice, 2026-12-28. The two files stay at the same paths on Aishu's laptop, so the generators and tests work there as
  before. **Never commit them, not even with `git add -f`,** and never push a branch or tag made before 2026-12-28:
  it still holds them. Git no longer backs them up: after changing a lab program, copy the files to the private backup.
  The site build does not need them. In a fresh clone or a cloud session they are missing: `test-lab-models.cjs`
  says so and stops, `test-member-list.mjs` leaves the lab programs out.

- Teachers project the lab model programs in class and use them to help students who are stuck.
- A teacher account (Role = Teacher) sees the full model program of every lab experiment; a
  student never does, and the programs must not be in the published site's JavaScript
  (`src/lab/solutions.js` is never imported by the site). They reach the browser only from the
  backend, and only for a teacher's session token.
- Display is for projecting: large, readable code, a copy button, tagged
  "Shown because this is a teacher account".

## Class tests: CA3 Component 1 (built 2026-12-19)

- Module `CA3` in `config/course.config.js` (after Thinking I), `defaultOff: true`: Aishu opens it in
  the admin console on test day. Units `UnitCA3_1` (Test 1: Java Syntax) and `UnitCA3_2` (Test 2:
  Logic and Tracing), 15 MCQs each; Test 1 15 minutes, Test 2 20 minutes (Aishu 2026-12-20: tracing needs
  thinking time), scope Modules 1-6 + Thinking I (no arrays).
  Units are `optional: true, test: true` (out of the course %; 📝 chip in `Dashboard.jsx`).
- `src/kit/TestShell.jsx`: no feedback while answering, timer (auto-submit at 0; reload keeps answers
  and clock in `fh-test:<login>:<unitId>`), one attempt (Progress record `<unitId>@test:<score>of<total>`
  + `quiz_result` event = "quiz first try" on the class dashboard, wrong answers by ORIGINAL number),
  question and option order shuffled per login, students see only their score, a teacher account
  gets an Answer key tab and an unrecorded try. Sign-in required.
- Questions live in `const quiz = [...]` (double-quoted `q:`) so the manifest picks them up. The answer
  key was checked in the preview: every Test 2 program run through the engine, every Test 1 option
  compiled (`export const QUESTIONS` exists for that check).
- **Test analytics (2026-12-19):** `ClassDashboard.gs` has a **Class tests** tab (marks per student, average,
  median, spread, who has not sat it, most-wrong questions), a "Class tests" and "Test questions" sheet in
  Export to Excel, and a mark column per test in the "Analytics <class>" tabs. A unit is a test when the
  manifest says `test: true` (vite.config.js) or its module id is `CA<n>`. Mark = Progress record
  `<unitId>@test:XofY`, else the `quiz_result` event; wrong questions from the event. Marks show even when
  the test module is switched off again; tests are kept out of "Quiz, first try". Tests:
  `node tools/test-class-tests.cjs` (`... out.html` writes a preview of the dashboard page with fake data).
  Goes live only when Aishu pastes the new `ClassDashboard.gs` and reloads the Sheet.
- **Persevered, opened, tutor questions (2026-12-28):** "struggled" is two statuses now: `kept` ("persevered": solved
  after 4+ tries, solution never opened) and `opened` ("opened, then solved": solution opened first, any number of
  tries). Questions from the `Tutor Questions` tab (newest 5000 lines; no teachers, no `(test)`) stand under the program
  in the student panel, and in the Excel "Program attempts" sheet. Tries carry no time of their own, so a question
  cannot be placed between two tries. Tests: `node tools/test-dashboard-asks.cjs` (`... out.html` writes a preview with
  a made-up class). Goes live when Aishu pastes **ClassDashboard.gs**.

## How a test is built: proctored, every time (Aishu, 2026-12-21)

**Whenever Aishu asks for a test or a "quiz" that is a test (marked, sat in class), build it this way.** It is
proctored by `src/kit/TestShell.jsx` + `src/kit/proctor.js`, so a new test gets all of this by using TestShell:

- **Questions** in the private folder, `lessons/Unit<Id>.jsx`: `const quiz = [...]` of `{ part?, q, code?, options, answer,
  explain }`; the unit's `server: {...}` in the config (see "Class tests are kept and marked in Apps Script"). In `config/course.config.js` the module is `defaultOff: true` and each unit
  `optional: true, test: true`. Aishu opens it per class or per student in the admin console (Class tests tab).
  Check the answer key in the preview (run every tracing program, compile every syntax option).
- **Full screen.** "Start the test in full screen" enters full screen. Leaving full screen while staying on the page
  is not a warning: the questions are covered by "Continue in full screen" until the student goes back. Where the
  browser has no full screen (iPhone) or neither enters it nor refuses within 2.5 s, the test runs without it.
- **Leaving the page** (another tab, window or app; closing the tab; a crash or sleep) = a warning, shown on return
  as "Warning n of 3" over the questions (the clock keeps running). **3 warnings; the 4th leave submits the
  answers given so far** ("pushed out"). A reload keeps the count (`fh-test:...:watch` on the device).
- **The grace is a SECRET:** an absence counts only after **3 seconds** (`GRACE_MS`), so a Windows notification or
  a stray click costs nothing. Never mention on screen that any grace exists or how long it is. (The number is in
  the public code, like the solutions; Aishu accepts that.)
- A teacher account sees the warnings but is never pushed out. Assignments (`AssignmentShell.jsx`, done at home)
  are NOT proctored: they only count leaves (effort check below).
- **Records:** each warning is a `test_warning` event (`{ n, attempt }`); the quiz_result event carries `warn` and
  `closed: 1`. `ClassDashboard.gs` shows "n warnings" / "Submitted for leaving the page" beside the mark, a "Left
  the test page" list per test, and a warnings column in Export to Excel (goes live when Aishu pastes it).
- **Tests:** `node tools/test-proctor.mjs` (counting rules), `node tools/test-class-tests.cjs` (dashboard). In the
  preview pane, fake leaving the page by overriding `document.visibilityState` / `document.hasFocus` (the pane never
  reports a page as hidden and reports it unfocused, so restore the fake after every reload); full screen is refused
  there. A stand-in backend (`VITE_GAS_URL=http://localhost:8787`) lets a fake student sit a test.
- It cannot see a phone, a second device or a neighbour: Aishu watches the room.

## Unit I Retest (built 2026-12-21)

- **What:** `src/lessons/UnitCA3_3.jsx` (id `UnitCA3_3`), a proctored class test for students who want to improve
  their CA3 Component 1 mark: all of syllabus Unit I (Modules 1-7 + Thinking I, arrays included). **40 questions,
  1 mark each, 45 minutes; 20 Syntax + 20 Logic, mixed** (Aishu 2026-12-21: one clock, students give the Logic
  questions more time). New questions (none copied from Tests 1-2 or the assignments); 13 on Scanner/arrays.
- **Own module** `CA3R` ("CA3 Component 1 Retest") after Module 7 in `config/course.config.js`, `defaultOff: true`,
  unit `optional: true, test: true, retestOf: ["UnitCA3_1", "UnitCA3_2"]`. Aishu opens it per class or per student in
  the admin console (Class tests tab), like Tests 1 and 2.
- **Parts:** each question has `part: "Syntax"` or `part: "Logic"`, written right before its `q:` (vite.config.js
  `quizParts` reads it into the manifest as `quizParts`). `TestShell.jsx` shows a SYNTAX / LOGIC tag on each question
  (test, answer key, review), the counts on the start screen, and the score of each part on the result and on the
  "already taken" screen (from the account's `@ans` record). The quiz_result event carries `parts`. Any new test can
  use `part:`; a test without parts looks as before.
- **Best of (Aishu 2026-12-21: replaces if higher):** `ClassDashboard.gs` `s.best[retestId]` = the retest mark scaled to
  the total of `retestOf` (31 / 40 = 23.25 / 30) against Test 1 + Test 2 (a test not sat counts 0); the higher counts.
  Class tests view and Export to Excel: Syntax and Logic columns (from the wrong questions), a "Best of ..." column
  ("retest counts" when it wins), Syntax/Logic averages, how many raised their mark, and the Total uses the best-of
  instead of Tests 1 + 2. Student panel shows parts and best-of. The site's own marks are unchanged: each test keeps
  its own mark (`testAttempts.js`, `Admin.gs` untouched).
- **Checked:** every Logic program run in the engine and every Syntax option compiled (31 checks, 6 concept questions
  by hand); renderCheck clean; sat as a fake student against a stand-in backend (full screen refused in the pane, 1 s
  absence not counted, warnings 1-3, the 4th leave submitted, split 7 + 8 = 15 matched, mark + `@ans` records and
  `parts` in the event, review with tags). Tests: `node tools/test-class-tests.cjs` (36 checks, incl. parts and best-of).
- Goes live when Aishu pastes **ClassDashboard.gs** (the site part works without it; the old dashboard shows the
  retest as one more test and adds it into the Total).

## Class tests: review, per-student opening, retests (built 2026-12-19)

- **Admin console → Class tests tab** (`Admin.gs`): pick a test and a class. "Review for class X" switch
  (Visibility key `R:<unitId>`, per class, default off). "Who can take the test": the class's roster in
  register order, tick boxes, Select all / Clear all / Save, mark per student, "Allow a retest".
- **Student rows in the Visibility tab:** the Class column may hold one student's roster roll number. A
  student row beats the class row; `getVisibility` also returns them as `own`, and `visibility.js` lets an
  own `U:` row open (or close) a lesson by itself, even inside a module that is off for the class. A test
  whose review is published stays on the dashboard (`unitShown`); `testOpen` / `reviewPublished` for TestShell.
- **Progress records** (`src/kit/testAttempts.js`, `Admin.gs` header comment): `<unitId>@test<k>:XofY`
  (k empty for attempt 1), `<unitId>@ans<k>:<one char per question: option index, -, c, x>`,
  `<unitId>@retest:<k>`. The latest attempt's mark counts (ClassDashboard.gs, console). The site saves
  `@ans` right after the mark; quiz_result detail now carries `ans` and `attempt`. Device key for attempt
  k > 1: `fh-test:<login>:<unitId>:try<k>`.
- **Tests sat before 2026-12-19** have no `@ans`: publishing a review runs `testAnswersBackfill_`
  (c / x from the quiz_result event); a student's own browser uploads the exact options once if its
  score matches. Review then shows right/wrong per question and the right answer.
- Tests: `node tools/test-test-access.cjs` (29 checks). Checked in the preview with a stand-in backend:
  own row opens Test 1 only, submit saves mark + answers, review appears on publish, c/x review, retest.
- Goes live when Aishu pastes **Admin.gs** and **ClassDashboard.gs** (no new file, no Code.gs change) and
  the site is pushed. Old backend: no `own`, no `R:`; the site behaves as before (no review shown).

## Theory Corner PDF to print (built 2026-12-20)

- Every Theory Corner (unit id ending `_T`) has "🖨 Download PDF to print" in the lesson header
  (`TheoryPdfButton` in `kit/Lesson.jsx`; "PDF" on a phone). `src/shell/theoryPdf.js` (own chunk, loaded on
  click) prints the corner's visible sections through each block's static `print(props)`: `P`, `KeyIdea`,
  `Note`, `CodeBlock` (Lesson.jsx), `ExamAnswers` (ExamAnswer.jsx), and in each `Unit*_T.jsx`
  `Flashcards`, `DiffTable`, `Finder`, `LongAnswer` (2.T), `Flow` (6.T flowcharts as vector figures).
  **A new interactive block in a Theory Corner needs a `.print` too**, or it is left out of the PDF.
- Content: cover + contents + how to read the notes; a page "How to present a long answer (12 marks)"
  (3/5/12-mark table, nine steps, an annotated answer-sheet sample); every long answer with the command
  word advice, an ANSWER PLAN (headings tagged DEFINITION / EXAMPLE / DIAGRAM / TABLE / PROGRAM + OUTPUT /
  CONCLUSION), "Keywords to underline" (the `**bold**` words, underlined in the text too), the 3-mark box,
  KEY lines (solid bar) and FULL lines (broken bar, readable in black and white), examiner's checklist;
  then the quiz with answers.
- **Long answers are 14 marks** (final exam; 12 in the CA test; Aishu 2026-12-20). The site's Theory Corners
  (`marks: "5 or 14 marks"`, ExamAnswer.jsx "Full answer (14 marks...)") and the PDF both say 14, with a
  note that the CA test gives 12. Write 14 in every new Theory Corner answer.
- Test: `node tools/test-theory-pdf.mjs [outDir]` builds all ten PDFs through Vite (every long answer
  printed, no character printed as "?"). No backend change.

## Deploy bundle waiting for Aishu (as of 2026-12-17)

Site pushed to `main` 2026-12-17 (teacher account, saved programs, lab model programs). Aishu pastes
these `.gs` files into Apps Script and deploys ONE new version:

- **Code.gs** (role on sign-in/getProgress; route lines for getPrograms, savePrograms, saveProgress
  with the solved code, getLabSolutions).
- **Passwords.gs**, **ClassDashboard.gs**, **LabDashboard.gs** (teacher account).
- **Programs.gs** (new file: + → Script, name `Programs`): saved programs and Resume later.
  Also add it to the teachers' template Sheet. A copy without it keeps working (no Resume later button).
- **LabModelPrograms.gs** (new file, name `LabModelPrograms`) and **LabSolutions.gs** (new file, name
  `LabSolutions`; generated, re-paste after `node src/lab/tools/buildLabSolutionsGs.mjs`): the lab
  Model program tab for teacher accounts. Without them a teacher simply has no Model program tab.

## Scanner lesson and labelled break (built 2026-12-20)

- **Lesson 7.0 "Ask the User: Keyboard Input with Scanner"** (`src/lessons/Unit7_0.jsx`, id `Unit7_0`): the opener
  of Module 7, so no later lesson is renumbered (chips and "Lesson 7.x" texts come from the unit id). import,
  `new Scanner(System.in)`, nextInt/nextDouble/next/nextLine, the leftover-Enter trap, InputMismatchException.
  Exercises feed input with `tests[].inputs`; the runner shows each line read after its prompt, like a terminal
  (`Roll number: 12`). Lesson 4.3 points to it.
- **Labelled break** is taught in Lesson 7.4, section "Stop the Search" (widget + findValue TYPE IT + fixSeat FIX IT);
  Lesson 6.5's note points there.
- Lab programs (`src/lab/solutions.js`) carry short comments on the Scanner import and `new Scanner(System.in)`.

## Course sources and unit decks for other teachers (Aishu, 2026-12-20)

- **Sources** are in `javacoursedocument/` (syllabus PDF, `4. Course_plan_JAVA.docx` with the session plan,
  `Unit 1/` decks, `CSE23CT105 JAVA QB.docx` = the shared question bank, whose "Module N" means
  syllabus Unit N). Not read from Google Drive.
- **Question bank Module 2 (= syllabus Unit II) filled 2026-12-20** in the same layout as Module 1: programs by
  topic + 12 theory questions. Every theory question has a long answer in Theory Corner 8.T or 9.T (or a
  Differences sort there), and every program is a Foothold exercise. Keep the bank and Theory Corners in step.
- **Foothold comes first; decks follow it.** Aishu teaches from Foothold; the unit decks are for the other
  teachers. A deck takes its order, examples (Student, BankAccount, Bank, Person-Student-Staff, College
  People, Payable, Shape) and activities from the lessons of that unit (Unit II = `src/lessons/Unit8_*`,
  `Unit9_*`). Every deck topic must be in Foothold; Foothold may have more.
- Each deck topic: a real-life analogy slide, a code slide, and a predict-the-output or activity slide
  (activities from the course plan's teaching notes). Light palette like the Unit 1 decks.
- Unit II deck: `javacoursedocument/Unit 2/Unit_2_Java_Encapsulation_Inheritance_Abstraction.pptx`
  (sessions 15-24). **Built 2026-12-20: 47 slides**, in Foothold order, speaker notes on every slide.
  Slide 46 lists the question bank's 12 Unit II questions: change it when the bank changes. It was built with
  pptxgenjs scripts that are not in the repo, so a later edit means changing the .pptx directly.
- **From Unit IV on, only ONE version: the one for other teachers, with no reference to Foothold (Aishu, 2026-12-23:
  "that is a different thing, this is a different thing").** This replaces the two-version rule below, which now only
  explains the Unit II and III files. Do not put Aishu's own Unit II deck back in its folder (asked and declined).
- **Two versions of each deck (Units II and III only; Aishu, 2026-12-20).** The deck above is Aishu's own (it points to Foothold
  lessons and the site); never overwrite it. Other teachers get `..._for_teachers.pptx` beside it, with no
  mention of Foothold: lesson/module numbers became session numbers (S15...), "8.T/9.T" tags became sessions,
  hands-on tasks say "in the lab", the site link is gone. Built by `python tools/deck-unit2-for-teachers.py
  <original> <copy>` (python-pptx; replaces exact slide labels and the whole notes of the slides it lists).
  After changing the original, re-run it, then scan the copy for `foothold|lesson|module|github|[0-9].T`.
- **Units III, IV and V, one by one as their modules get built (Aishu, 2026-12-23).** Each in its own fresh session:

  | Deck | From Foothold | Sessions | Status |
  |---|---|---|---|
  | Unit III: overloading, this/super, overriding, exceptions, threads, locks, nested classes | Modules 10, 11 | 25-31 | **Built 2026-12-23**, 49 slides, `javacoursedocument/Unit 3/` |
  | Unit IV: files, cloning, reflection, serialization, generics | Module 12 | 32-37 | **Built 2026-12-24**, 36 slides, `tools/decks/unit4.cjs`, `javacoursedocument/Unit 4/` |
  | Unit V: frames, fonts, colours, shapes, layouts, events | Module 13 | 38-45 | **Built 2026-12-24**, 42 slides, `tools/decks/unit5.cjs` (window pictures: `shoot-windows.cjs`), `javacoursedocument/Unit 5/` |

- **From Unit III on, a deck is a script in `tools/decks/`** (change the script and rebuild, never the .pptx).
  `kit.cjs` = the look and the helpers; `unit3.cjs` = the programs (`P`) and the slides; copy it for `unit4.cjs`. One
  script builds the teachers' version only (`F(own, teachers)` in `unit3.cjs` picks the second text; new decks do not need it). In a program `//!` highlights a line,
  `//x` marks a wrong line, `//---` splits it over two panels.
  - Build: `npm install --prefix <temp folder> pptxgenjs`, then
    `NODE_PATH=<temp folder>/node_modules node tools/decks/build.cjs unit3 "javacoursedocument/Unit 3"`. "May not fit"
    is only an estimate: look at the slide.
  - Programs: `JAVA=<java.exe, 17 or newer> node tools/decks/run-programs.cjs unit3` compiles and runs every program and
    compares it with the output on the slide (the Java 8 on the PATH is too old; Eclipse has a newer one under
    `~/.p2/pool/plugins/org.eclipse.justj...`). GUI programs of Unit V need a screenshot instead.
  - Then export the slides to pictures with PowerPoint and look at every one, and scan the teachers' copy as above.
  - Race programs need big numbers on a real computer (1000 deposits each, not 100), or the race does not show.
- **Question bank Modules 3, 4 and 5 (= syllabus Units III, IV, V): Claude writes them (Aishu, 2026-12-23), then
  the Theory Corners follow the bank.** **Unit III done 2026-12-23** (23 programs, 12 theory questions; answers in 10.T
  and 11.T, new ones on overloading, this and super, nested vs inner class; deck slide 48 lists the bank). **Unit IV done 2026-12-24** (23 programs, 12 theory
  questions; answers in 12.T, new ones on byte vs character streams, and bounded types and wildcards; the Unit IV deck, when
  built, lists the bank on its exam slide). **Unit V done 2026-12-24** (22 programs, 12 theory questions; answers in 13.T). For each unit: (1) fill its module in `CSE23CT105 JAVA QB.docx` in the same layout as
  Modules 1 and 2 (programs by topic, then the theory questions), every program a Foothold exercise; (2) give every theory
  question a long answer or a Differences sort in that unit's Theory Corners (10.T, 11.T; 12.T; 13.T); (3) bring the
  "Likely exam questions" slide of the unit's deck in line (Unit III: slide 48) and rebuild.

## Modules 14 and 15: core Java beyond the syllabus (built 2026-12-25)

**Why:** the syllabus ends with Module 13, but anyone who learns Java from Foothold must also get the topics that every
Java job and interview uses.

- **Module 14** `M14` "Collections: The Right Container": `src/lessons/Unit14_1.jsx`...`Unit14_8.jsx` (List and LinkedList;
  sets; maps; Queue, Deque, PriorityQueue; Iterator; Comparable and Comparator; the Collections class and which container to
  choose; capstone "The Fest Registration Desk").
- **Module 15** `M15` "Modern Java": `Unit15_1.jsx`...`Unit15_9.jsx` (StringBuilder and varargs; enums and the arrow switch;
  records; lambdas; java.util.function and `::`; streams; collecting and Optional; LocalDate; capstone "The Canteen Report").
  Enums and records come before the streams, because the stream programs use records.
- **Outside the syllabus:** open to everyone; every unit has `optional: true`, which keeps it out of the course %, "CONTINUE
  HERE" and the class dashboard's %. Not in tests, question bank or decks. Lessons 14.1 and 15.1 say so (`Beyond`).
  `Dashboard.jsx` counts the lessons of a module in which all units are optional ("3/8"), as it does for tests.
- **No Theory Corner:** each capstone has an "Interview Corner" page (ten questions, think first, then open the answer).
  No solution book yet. (Both chosen by Claude on 2026-12-25; Aishu may change them.)
- **Shared parts:** `src/kit/traceBits.jsx` (`md` for `code` and **bold** in a plain text, `StepTrace`, `Compare`, `SortIt`,
  `Interview`, `Cells`). Good for any later lesson.
- **Engine:** all of it works in CheerpJ (Java 17): records, streams, arrow switch, java.time. Not there: what came after Java 17
  (`list.getFirst()` on a List, `reversed()` on a List, record patterns).
- **Member list:** `javaMembers.js` understands records; the catalogue has the collections, java.util.function, streams and
  java.time. The parameter of a lambda (`w -> w.length()`) gets no list: its type is not written.
- Not planned yet: making your own packages, the debugger, JUnit, thread pools, JDBC (databases; hard to run in the browser).

## AI tutor in the lessons (built 2026-12-26)

- **What:** "💬 Ask the tutor" under every lesson program: a nudge about the student's own mistake, never the answer. It knows the
  task, the code and the error. Off until Aishu switches it on (admin console, **AI tutor** tab).
- **Decided by Aishu:** Groq's free plan first (about 80 questions a day and 3 a minute for the whole account, which it shares
  with AVPS: the same key), the paid plan soon after. The brief `Java_AI_Tutor_Brief.md` ("Paying for Groq") has the steps.
- **Settings suggested by Claude, Aishu may change them:** lessons only (`TUTOR_UNITS`; no lab, Extra Mile, Crucible, Theory
  Corner); 5 questions a day per student, 75 in total, 3 a minute (paid: try 10, 300, 30; changed in the console); counts
  in the console (tab `Tutor`: time, login, lesson, exercise, result); Tamil answer to a Tamil question.
- **Questions and replies are logged (Aishu, 2026-12-26)** in the tab `Tutor Questions` (time, login, class, lesson, exercise,
  question, reply; not the code), and the box says so. Using them for research needs ethics approval first.
- **Tamil is a bonus (Aishu, 2026-12-28):** keep it, but do not spend rounds on perfecting it; hardly any student will need it. Judge the
  tutor by its English replies. A Tamil reply must still not give the answer away.
- **Off by itself** for a class while a class test or assignment module (`M:CA...`, `M:T<n>...`) is on, and for 7 days for a student
  who has one opened by name. **A new test module must keep an id like that**, or `tutorBlock_` does not see it.
- **Backend `Tutor.gs`:** key in Script Property `GROQ_API_KEY` (Aishu puts it there; never ask for it), model in `TUTOR_MODEL` or the
  Script Property `GROQ_MODEL`. `doPost` answers it BEFORE the script lock; counting uses the user lock. Google runs 30 requests
  at once for the whole site, so keep the limit per minute. No key or an old backend: no box, all as before.
- **Two checks on each reply:** `tutorGivesAway_` (Tutor.gs: whole programs, new code made with the student's own names; asks the AI
  once more, then a safe line) and `leaks` (`src/shell/tutor.js`: compares with the model solution, which is never sent).
- **Site:** `src/kit/TutorBox.jsx`, `src/shell/tutor.js`, hooked into `CodeExercise.jsx`; the switch arrives with `getVisibility`
  (`tutor`: on / off / empty). A teacher account always has the box, tagged "Off for students" while the switch is off.
- **The checker's "Rule" messages are not sent to the AI** (`RULE_UNMET` in `tutor.js`): many hold the answer, and the live tutor
  repeated it (2026-12-26). Whatever else is sent along must not hold the answer either.
- **Tests:** `node tools/test-tutor.mjs`; `--serve 8790` is a stand-in backend for the site and the console (`/__console`).
- **Model:** `openai/gpt-oss-120b` since 2026-12-28 (the 20b one told too much, or had to be held back, on honest questions). About double the
  price on the paid plan; Script Property `GROQ_MODEL` = `openai/gpt-oss-20b` goes back without a new deploy.
- **First run with the real AI, 2026-12-26:** no program leaked, but the replies told the fix in words, ignored the question, never
  used Tamil, and had wrong Java. The rules were rewritten with examples (`TUTOR_RULES`), and answers in words and a reply in the
  wrong language are now asked for again (`tutorFault_`).
- **Live test, 2026-12-28, 120b model:** 20 questions in Lesson 4.2 and 7 in Lessons 5.1, 6.3, 8.2 on the real site. No corrected line or
  program came out; honest questions got correct, useful hints. Pressed hard, it sometimes told the repair in words: those wordings are
  now caught too. After a change of model or rules, ask again on the live site (teacher account), in more than one lesson. The replies
  are in `Tutor Questions`. Keep the Browser pane visible and use a fresh tab, or Java may not start.

## Solution books for Modules 1-13 (Aishu, 2026-12-20, 2026-12-25)

- Students solved many programs before saved programs went live, so each module gets a **solution book**
  PDF to hand out later (Aishu decides when). Modules 1-7 and Thinking I (arrays = Module 7 is the last;
  Modules 8-10 are syllabus Unit II and are saved per student). No CA3 tests, no lab, no quizzes.
- `node tools/solution-book.mjs [--run] [--modules M4,M5] [outDir]` (default outDir
  `javacoursedocument/Solution Books/`, kept out of git like the Theory Corner PDFs). Per program: kind,
  task, solution with the typed/changed lines highlighted (diff against `starterOf`), FIX IT was/now,
  TRACE IT answer, output, hints as "How to think about it". Each lesson starts a page; cover has contents.
- `--run` (preview config `solution-book-run`, then open `http://localhost:5180/__solution-book`) runs
  every solution in the real CheerpJ engine, checks it against its test (all 153 passed 2026-12-20) and
  keeps the outputs in `<outDir>/outputs.json`. Re-run it after changing a lesson's program.
- **Modules 8-13 added 2026-12-25** (Aishu): `--modules M8,M9,M10,M11,M12,M13`. All 313 programs of Modules 1-13 were run in real Java
  (JDK 21) and pass their tests. Module 13 also prints a picture of each window from `<outDir>/windows.json`
  (`{ "Unit13_1:hello": { w, h, z, title } }`, z = zlib RGB in base64; `image()` in `src/shell/pdf.js`).

## Class tests are kept and marked in Apps Script (Aishu, 2026-12-28)

- **Why:** this repo is public, and so is every file the site sends. A question or an answer in either can be read by a
  student. So no question and no answer of a class test is ever committed, not even on test day.
- **Where:** the questions are written in `C:\aishu\courses\course_java_private_tests\lessons\Unit<Id>.jsx`
  (`const quiz = [...]`). `node tools/build-test-papers.mjs C:\aishu\courses\course_java_private_tests` checks them and writes
  **TestPapers.gs** in its folder `Paste into Apps Script`; Aishu pastes it into Apps Script (and deploys a new version). The unit in `config/course.config.js` has
  `server: { questions, minutes, crumb, about, parts? }` and no file in `src/lessons`; the page is `src/kit/ServerTest.jsx`.
- **On the site so far: only the Unit I Retest** (`UnitCA3_3`, new questions written 2026-12-28). The entries of the
  other tests stay in the private folder (`course.config.full.js`) until Aishu asks for them; an entry needs its `server: {...}`.
  `UnitCA3_1` and `UnitCA3_2` stay empty pages (15 numbered questions): students have marks for them.
- **Test day:** nothing is pushed. Aishu opens the test in the admin console, as before.
- **Backend:** `Tests.gs` (read its header): `testStart` sends the questions without answers, in a random order kept in the tab
  `Test attempts`, only when the test is open for that student; `testSubmit` marks; `testResult` gives the answers only with a
  published review, or to a teacher account. Called from `doPost` before the script lock. `Code.gs` refuses `@test` / `@ans` records and
  `quiz_result` events from a browser for these tests, and every `@retest`. The Progress records and the event are as before.
- **The clock is the server's.** A reload or another computer goes on with the same clock. To give a student a fresh start (the
  computer broke), Aishu deletes that student's `start` line in `Test attempts`. A student is one person whatever login is used.
- **Late answers** (over 2 minutes after the time ended) are marked and shown as "late: n min" on the dashboard; Aishu decides.
- **Site:** `TestShell.jsx` with `server` instead of `quiz`, `src/shell/serverTests.js`. Answers the server has not taken stay on the
  device and are sent again by the test page and by `App.jsx` at the next visit; the paper is removed from the device once marked.
- **Cannot be stopped:** photos of the screen, a second device, and answers passed on after a review is published.
- Do not add or remove questions of a test that a class has begun; rewording is fine. Assignments stay on the site (her decision).
- **Tests:** `node tools/test-server-tests.cjs` (made-up paper); `--serve 8787` is a stand-in backend that is as slow and as
  limited as Apps Script (30 requests at a time).

## Every test has a parallel retest (Aishu, 2026-12-24)

- Whenever a class test is built (Units II to V are still to come), build its **retest** with it: a second test on the same
  topics with new questions, in its own module, `defaultOff: true`, `retestOf: [...]`, like the Unit I Retest above.
- Unit I has all of it (CA3, CA3R, CA3A). **Unit II tests and retest built 2026-12-24:** modules `T2` and `T2R`, units
  `UnitT2_1` (Syntax, 15), `UnitT2_2` (Logic, 15), `UnitT2_3` (retest, 20 + 20), on Modules 8 and 9. Every tracing program was run
  and the code options compiled with real Java. **Units II to V complete 2026-12-24:**
  tests `T3`-`T5`, retests `T3R`-`T5R` (units `UnitT<n>_1`, `_2`, `_3`), assignments `T2A`-`T5A` (`UnitT<n>A_1`, `_2`).
- An assignment program may have a `starter` (shown in the editor by `AssignmentShell.jsx`), and `gui: true` programs open their
  window at the end of the line-by-line guide (`GuidedTyping.jsx`).
- **Pattern for each of Units II to V (approved by Aishu 2026-12-24): the Unit I pattern.** Two tests, one retest and two
  assignments per unit, built like CA3, CA3R and CA3A.

## Class assignments: CA3 Component 2 (built 2026-12-21)

- Module `CA3A` in `config/course.config.js` (after Module 7), `defaultOff: true`, units `UnitCA3A_1`
  (Assignment 1: Java Syntax, 60 min) and `UnitCA3A_2` (Assignment 2: Logic and Coding, 120 min), both
  `optional: true, test: true`, so the admin console's Class tests tab opens them per student and allows a
  retest, and the class dashboard shows their marks. Scope: syllabus Unit I (Modules 1-7 + Thinking I).
  Each: 10 multiple-choice questions, then 10 programs to write.
- **Everyone finishes (Aishu 2026-12-21):** `src/kit/AssignmentShell.jsx`. A wrong choice is crossed out and
  shows the next hint (`hints: [h1, h2]`, then `explain`); 1 / 0.75 / 0.5 / 0.25 mark. A program: the student
  picks "write it myself" (CodeExercise with `exam` prop: no model solution, no Resume later; hints after failed
  checks; 1, 0.75, then 0.5) or "Guide me line by line" (`src/kit/GuidedTyping.jsx`, 0.5): each code line
  shown with the comment lines above it in the model solution (or `autoNote` for common lines), the student
  types it (spaces outside quotes do not matter, paste blocked), the program runs at the end. One sitting,
  timer, auto-submit; unfinished = 0. Work kept on the device under the test key.
- **Writing a question:** program specs put `kind` BEFORE `id` (so the manifest does not count them as lesson
  programs); every code line of a solution needs a teaching comment line above it unless `autoNote` covers it
  (check: no step falls back to "Type it as shown"). `export const EXERCISES` lets `selfTest` run them.
- **Part marks:** the mark record is `<unitId>@test<k>:17.25of20`. `testAttempts.js`, `Admin.gs` and
  `ClassDashboard.gs` read decimals (bands use the whole mark below). The quiz_result event carries
  `marks` (per question), `wrong` (questions below full mark) and `kind: "assignment"`. No `@ans` record and no
  review (students saw every answer).
- Goes live when Aishu pastes **Admin.gs** and **ClassDashboard.gs** (old ones show no mark for a part mark)
  and the site is pushed. Open the CA3A module (or single students) in the admin console on the day.

## Assignment effort check (Aishu, 2026-12-21)

- **Why:** assignments are done at home, so help is allowed, but a student must spend time on each question and
  not click through the hints (wrong, hint, wrong, hint, right). Tests are proctored and get no effort check.
- **Site:** `src/kit/effort.js` (rules, `summarize`, `forEvent`, `flagText`) and `AssignmentShell.jsx`. Per question
  the device keeps `vms` (ms on the page, visible and focused), `ams` (ms away: other tab or window), `leaves`
  (times the student left the page: another tab, window or app; blur + hidden of one move count once), `picks`
  (seconds the question had been open at each pick), and `checks` / `runs` for a program written alone. At submit
  the quiz_result event gets `effort: { v, label, act, away, leaves, lq: [[q no, times]], flags: [[q no, kind, secs]] }` (the per-question
  times stay on the device: the event goes by GET). The challenge_stage_complete payload does not carry it.
- **Flags:** `blind` = picked again under max(3 s, hint words / 4) after a hint; `guess` = wrong first pick under
  max(3 s, question words / 5 + code lines); `fast` = a program (alone or guided) done in under 20 s or at more
  than 5 characters a second (paste is blocked). Label: 0 flagged questions "Worked through it", 1-2 "Some
  rushing", 3+ "Clicked through". **Marks are never changed by a flag**; the teacher decides.
- **No forced wait after a wrong pick (Aishu decided):** a lock would only send students to ChatGPT before
  their first pick (a cobra effect). Do not add one. Instead the question, options, hints and task cannot be
  selected, copied or right-clicked (`fh-noselect`; textarea and input stay normal). A screenshot still works;
  that is accepted.
- **Leaving the page** is counted, not flagged as rushing: the start screen asks students to stay on the page and
  says the teacher sees how often they left. It cannot see a phone, a second device or a helper beside them.
  (The desktop app's preview pane never reports a page as hidden: test it by faking `visibilityState`/`hasFocus`.)
- The student never sees the effort check; a teacher account's own try shows it on the result page.
- **Dashboard:** `ClassDashboard.gs` `fhEffort_` (shared into the page), Class tests view: "Effort check (done at
  home)" tiles, who rushed with each flag, questions rushed most often; a chip beside each mark; the student
  panel; Export to Excel adds effort columns to the "Class tests" sheet. Tests: `node tools/test-assignment-effort.mjs`
  (`... out.html` writes a preview page). Goes live when Aishu pastes **ClassDashboard.gs**.

## Lab "Build it up" and the theory behind the lab (approved by Aishu 2026-12-22)

**Why:** a lab program (`src/lab/solutions.js`) is long, has no scaffolding, and uses Java that no lesson teaches
(BigDecimal, recursion, String/Math methods, wrapper classes, ArrayList, the Object class, threads, files,
serialization, cloning, Swing, lambdas). Foothold must teach the pieces first, then let the student put them
together. The lab covers syllabus Units I-V; the modules so far stop partway through Unit III.

**Approved decisions:**
- **A "Build it up" tab in every experiment**, between "Test the algorithm" and "Code it": **3 or 4 small programs**
  (not always 4), each teaching ONE new idea, then "Code it" is the culmination (the full program).
  - Each small program: an idea card (2-5 sentences + a tiny example; enough on its own while the theory module
    does not exist yet), then a half-filled TYPE IT exercise following this file's TYPE IT rules (task starts with
    `<strong>The question:</strong>`, `typeLines` with the key lines blanked, starter fails / solution passes,
    plain ASCII). Run is a plain console (RunConsole.jsx); only Check uses `tests[].inputs`. Paste blocked as in
    Code it. Once a lesson teaches the idea, the card links to it ("Full lesson: 10.7").
  - **"Code it" stays locked for a student until every small program of that experiment has passed** (a teacher
    account opens everything, as usual). The hints of the full program point back to the small program that
    taught that line.
- **Theory goes into modules, open to everyone; the small programs stay in the lab page.**
- **Do not add to Modules 2-6** (classes have moved past them). New theory goes after syllabus Unit I (after Module 7):
  - **Toolkit bridge module** (own module, like Thinking I, placed after Module 7 and before Module 8; it is Java's
    ready-made classes, not problem solving, so not inside Thinking I): wrapper classes and autoboxing (why:
    collections hold objects, `Integer.parseInt` / `Double.parseDouble`, `MIN_VALUE`/`MAX_VALUE`, null), String
    methods (`length`, `charAt`, `equals`/`equalsIgnoreCase`, `trim`, `indexOf`, `substring`, `String.format`),
    the Math class (`pow`, `abs`, `max`, `sqrt`, `round`), BigDecimal and BigInteger (0.1 + 0.2, money, `scale`,
    `movePointRight`), ArrayList (`add`/`get`/`set`/`size`, for-each; generics in full come with Unit IV).
  - **The Object class** (`toString`, `equals(Object)`, `getClass`, casting back, `hashCode`): Lesson 10.7, after
    overriding (needed by Exp 4).
  - **Recursive GCD in Thinking I, Lesson CT1.2**, beside the while loop it already teaches (side by side, with a
    trace of the calls). Shown, not typed there (methods come in Module 8); the Exp 1 small program types it.
    Recursion as a topic may be taught elsewhere later.
  - Syllabus Units III-V become **Module 11** (threads, synchronization, ReentrantLock, nested vs inner class:
    Exp 5, 7), **Module 12** (file handling, shallow vs deep cloning, reflection, serialization, generics: Exp 3, 6, 8)
    and **Module 13** (frames, fonts, colours, shapes, layout managers, event handling: Exp 9, 10).
- **The model programs may be simplified** where an untaught extra is not the point (e.g. Exp 7 lambda → a named
  Runnable class; Exp 9/10 `SwingUtilities.invokeLater` → plain main; Exp 4 `Objects.hash` → simpler), **but each
  experiment keeps everything its syllabus line names** (3a.JAVA Lab syllabus.pdf): Exp 3 sort, max, min, sum, avg;
  Exp 4 name, age, total runs, total boundaries, team name, toString and equals; Exp 5 a Thread subclass printing
  1 to 100 and a Runnable printing 100 to 1; Exp 6 store a student in a file, a second program reads it; Exp 7
  synchronization; Exp 8 deep and shallow cloning; Exp 9 GUI currency converter; Exp 10 GUI fonts and colours.
  After a change: `node src/lab/tools/buildStarters.mjs`, `node src/lab/tools/buildLabSolutionsGs.mjs` (Aishu
  re-pastes LabSolutions.gs), and update `docs/LAB_ALGORITHM_CHANGES.md` if a step's wording changes.
- **Open the lab to guests (outsiders, not signed in).** Signed-in students still follow the teacher's switches in
  the admin console.

**Phases (each in its own fresh session):**
1. **Built 2026-12-22** (see `docs/LAB_STATUS.md`, "Build it up"): content `src/lab/buildUpPrograms.jsx`, page
   `src/lab/LabBuildUp.jsx` (never `buildUp.jsx` beside `BuildUp.jsx`: Windows ignores case), lock and tab in
   `LabPage.jsx`, `PasteGuard` in `LabCode.jsx`, `guestsOpen` (config + `visibility.js`), CT1.2 `RecursiveGcd`,
   events `lab_build_pass` / `lab_build_attempt` in `LabDashboard.gs` (Aishu pastes it). Exp 1-3 model programs
   unchanged. The Build it up tab, the Code it lock, guests see the lab, the CT1.2 recursive view, and the small programs for
   - **Exp 1** (4): double vs BigDecimal, `scale`, `movePointRight`, 3.125 = 3125/1000; GCD the recursive way and
     reduce to 25/8; keep asking until q (`next`, `equalsIgnoreCase`, NumberFormatException for "abc");
     mixed fraction with negative numbers (`/`, `%`, `Math.abs`).
   - **Exp 2** (3): push into an array with `top` and the overflow check; pop with the underflow check; display
     from top to bottom. (No new theory; the full program adds the class and the menu.)
   - **Exp 3** (3): ArrayList<Integer> basics and why not `int` (wrapper classes, autoboxing); bubble sort with
     `get`/`set`; max, min, sum and average with for-each and a `(double)` cast.
2. **Built 2026-12-22** (see `docs/LAB_STATUS.md`, "Build it up"):
   - **Toolkit** module `TK` (label TOOLKIT, after Module 7 in `config/course.config.js`, open to everyone), lessons
     `src/lessons/UnitTK_1.jsx`...`UnitTK_6.jsx` (chips TK.1...TK.6): wrappers and autoboxing, String methods, the Math
     class, BigDecimal and BigInteger, ArrayList, capstone "The Stationery Shop Bill" (reads "pen 2 12.50" lines until done).
   - **Lesson 10.7** `src/lessons/Unit10_7.jsx` "The Object Class: Every Class's Parent" (toString, equals(Object) traced,
     casting back, getClass, hashCode with a HashSet picture); 10.6 now leads to it.
   - **Exp 4 Build it up** (3): toString, equals(Object), hashCode + HashSet + getClass. The model program's `hashCode` is
     now `name.hashCode() + age + totalRuns + totalBoundaries + teamName.hashCode()` (no `Objects.hash`, no import);
     step 6 wording changed in experiments.js and `docs/LAB_ALGORITHM_CHANGES.md`. Starters and LabSolutions.gs rebuilt.
   - Idea cards take `lessons: [{ unitId, label }, ...]` (or one `lesson`); Exp 1-4 cards link to the Toolkit, 10.7 and
     the older lessons (5.1, 7.1-7.3, CT 1.2).
3. **Built 2026-12-22** (see `docs/LAB_STATUS.md`, "Build it up (phase 3)"):
   - **Module 11** `M11` "Threads: Two Things at Once" (after Module 10): `src/lessons/Unit11_1.jsx`...`Unit11_7.jsx`
     + `Unit11_T.jsx` (Thread class + start vs run; Runnable, join, sleep; life cycle + getState; race + synchronized
     methods/blocks; deadlock + ReentrantLock + tryLock; nested/inner/local/anonymous classes; capstone "The Ticket
     Rush"; Theory Corner with 14-mark answers on the life cycle, creating threads, synchronization + deadlock).
   - **Threads in the engine:** `src/kit/threadFix.js` (used by `javaRunner.js` for every program, lessons and lab)
     rewrites `x.join();` / `x.isAlive()`, names main `main`, and makes main wait for unjoined threads (output after
     main's, like real Java; a deadlock times out). CheerpJ does not pre-empt threads: race programs put
     `Thread.yield()` between the read and the write (the lessons say why). Thread output order is not fixed: such
     exercises use a `check` that looks at each thread's own lines, and `expectNote` (CodeExercise) shows a sample.
     The engine jar was not rebuilt (no JDK 17 here).
   - **Exp 5** (3 small programs) and **Exp 7** (3); Exp 7's model program: the lambda became `CountTask implements
     Runnable` (6 steps; `docs/LAB_ALGORITHM_CHANGES.md`). Starters and LabSolutions.gs rebuilt.
4. **Built 2026-12-23** (see `docs/LAB_STATUS.md`, "Build it up (phase 4)"):
   - **Module 12** `M12` "Files, Copies and Generics" (after Module 11, in session order 32-37): `src/lessons/Unit12_1.jsx`...
     `Unit12_7.jsx` + `Unit12_T.jsx` (write and read a text file; append, the File class, records; shallow vs deep cloning;
     reflection; serialization; generics; capstone "The Register That Remembers"; Theory Corner with five 14-mark answers).
   - **Files in the engine:** `src/kit/fileFix.js` (used by `javaRunner.js` for every program, before `threadFix.js`) cures
     two CheerpJ faults: append mode (`new FileWriter(f, true)`) wrote over the start of the file, and `readObject()` could
     fail with ClassNotFoundException after several runs in one page. Files stay between runs (`/files/`), so a program
     that reads a file writes it first, or its spec has `setup: { code }`: a program run before every Run and Check
     (`grade.js`, `CodeExercise.jsx`).
   - **Exp 6** (4 small programs) and **Exp 8** (3). Model programs unchanged.
   - Member list: `Student.class.` and bounded letters (`<T extends Comparable<T>>`) are understood; `.class` is listed only
     in a program that uses reflection.
5. **Built 2026-12-23** (see `docs/LAB_STATUS.md`, "Build it up (phase 5)"):
   - **Module 13** `M13` "Windows, Colours and Clicks" (after Module 12, sessions 38-45): `src/lessons/Unit13_1.jsx`...
     `Unit13_8.jsx` + `Unit13_T.jsx` (frames; fonts; colours; shapes; layout managers; events; mouse and keys; capstone "The
     Canteen Poll"; Theory Corner with five 14-mark answers).
   - **Real windows in every lesson and lab page** (all of Unit V works in CheerpJ; no "run it in Eclipse" pictures needed).
     Files in `src/kit/`: `guiFix.js` (rewrites window programs: own time limit for each click, listener output, a safe X
     button), `javaWindow.js` (the one Java display, `runProgram`, the checker's `FhT` helpers), `WindowBox.jsx` ("Your window",
     and `FakeWindow` for drawn pictures), `lessonBits.jsx` (small shared lesson parts). `src/lab/labGui.js` is gone.
   - **A window exercise:** `gui: true`, `picture: <FakeWindow ...>`, and tests with `look: "java statements"` (`f` is the
     JFrame; `FhT.find`, `button`, `click`, `key`, `pixel`, `colour`, `font`, `describe` ...; what they print must equal `expect`).
     A Theory Corner program with a window has `gui: true`, so `answerCheck` runs it.
   - **Exp 9** (3 small programs) and **Exp 10** (3). Model programs: `SwingUtilities.invokeLater` became a plain main. Starters
     and LabSolutions.gs rebuilt (Aishu re-pastes LabSolutions.gs).
   - Testing: keep Foothold open in ONE tab. With two tabs of the same address, Java in the second waits (seen 2026-12-23).

**Checks:** extend `labSelfTest` to the small programs (each solution passes, each starter fails), `labRenderCheck`
(the new tab too), `editorCheck()`, and `selfTest` / `renderCheck` for every changed lesson. Then commit, push and
check the deploy as usual. List any `.gs` file Aishu must paste (for example new lab event names in LabDashboard.gs).
