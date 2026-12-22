# Lab (module LAB, CSE23CL105): status

Updated 2026-12-13: all ten experiments are on the site, each switched off until the teacher switches it on.

## Live: Experiments 1 and 2

- In `config/course.config.js`: module `LAB` (`labRecord`, `defaultOff: true`) with
  `LabExp1` and `LabExp2`, each `defaultOff: true`. Students see nothing until the
  teacher switches the lab on in the admin console.
- Each page has four tabs: Aim, Algorithm, Test the algorithm (the jumbled steps are put
  back in order; this opens Code it), and Code it. Since 2026-12-22 also Build it up (below).
  - Code it is a half-filled editor with the steps as `// Step` comments.
  - Pasting is blocked and logged; copying out still works.
  - Run is a plain console (RunConsole.jsx); there is no solution button; hints unlock as the student tries.
- Algorithm wording for approval: `docs/LAB_ALGORITHM_CHANGES.md`.
- Events go to the `LabEvents` tab (action `logLabEvents`, `LabDashboard.gs`), never to Events.
- Lines the student types (1-based line numbers of each solution, as in CLAUDE.md's table):
  - LabExp1 [4,9,11,19,21,26,27,29,30,32,34,35,36,39,40]: rotating line `public class`.
  - LabExp2 [9,10,15,18,19,20,26,27,29,30,41,42,49,51,57,61,64,67,76]: rotating line the `main` header.

## Build it up (phase 1, built 2026-12-22)

Design: CLAUDE.md, "Lab "Build it up" and the theory behind the lab" (approved by Aishu 2026-12-22).

- **Tab 4 "Build it up"** between Test the algorithm and Code it, only in an experiment that has small programs
  (Exp 1: 4, Exp 2: 3, Exp 3: 3; Exp 4-10 come in phases 2-5). Each small program: an idea card, then a
  half-filled TYPE IT (`kit/CodeExercise.jsx`: Run is a plain console, Check feeds `tests[].inputs`; pasting
  blocked by `PasteGuard` in `LabCode.jsx`, open for a teacher account).
  - Content: `src/lab/buildUpPrograms.jsx` (`BUILD_UP[unitId] = [{ idea, spec }]`, spec ids `b1`...).
    Page part: `src/lab/LabBuildUp.jsx`. (Not `buildUp.jsx` beside `BuildUp.jsx`: Windows file names ignore case.)
  - typeLines (rotating line: b1 class line, b2 main header, b3 a println, b4 a closing `}`):
    LabExp1 b1 [3,9,10,11,12] · b2 [5,6,8,11,17] · b3 [9,10,13,16,17] · b4 [10,11,12,17];
    LabExp2 b1 [3,7,13,16,17] · b2 [4,7,11,14,15] · b3 [12,15,16,19,20];
    LabExp3 b1 [4,7,12,16,18] · b2 [5,16,17,18,19] · b3 [14,17,24,26,27].
- **Code it is locked for a student** until the order is solved AND every small program has passed (a teacher
  account opens everything; a student who had already passed the full program keeps it open). A pass is kept
  in `fh-lab:<unitId>` (`built[]`) and its solved copy goes to the student's account (saved programs `b1`...),
  which also counts, so Code it opens on another computer.
- The full program's hints (experiments.js) now name the small program that taught each line.
- **Events** (LabEvents): `lab_build_pass` `{ program, attempts, runs, errors, secs, hints, solution }`,
  `lab_build_attempt` (left unsolved after some work), `lab_paste_blocked` with `{ build: n }`, `lab_tab_time`
  with tab `build`. `LabDashboard.gs` keeps them and shows "Build it up" time and "Small programs passed"
  (Aishu pastes it; the old one drops the new events, nothing breaks).
- **Guests see the whole lab:** module `LAB` has `guestsOpen: true` (config); `visibility.js` opens such a
  module to anyone not signed in. Signed-in students still follow the admin console's switches.
- Lesson CT 1.2, section "Euclid's Idea": the recursive GCD beside the loop, with a call trace (shown, not typed).
- Checked 2026-12-22: labSelfTest (Exp 1-3 + 10 small programs: solutions pass, starters fail, typed lines
  plain), labRenderCheck (all ten, Build it up editors counted), editorCheck 0 problems (469 programs),
  selfTest/renderCheck UnitCT1_2 clean.

## Build it up (phase 2, built 2026-12-22)

- **Exp 4** small programs (3): b1 toString [10,11,12,16,20], b2 equals(Object) [11,15,18,19,24],
  b3 hashCode + HashSet + getClass [22,23,32,35]. The full program's hints name them.
- Exp 4 model program: `hashCode` adds up the fields (`Objects.hash` and its import removed); typed lines now
  LabExp4 [4,7,11,13,15,21,24,27,28,31,32,35,36,39,46,48,59,60]. Starters and LabSolutions.gs rebuilt (Aishu re-pastes it).
- Idea cards: `lessons: [...]` (or `lesson`) link to the Toolkit lessons (TK.1-TK.5), Lesson 10.7, and 5.1, 7.1-7.3, CT 1.2.

## On the site, switched off: Experiments 3–10

Moved back from `src/lab/later/` on 2026-12-13, unchanged since the 2026-12-11 build that
passed labSelfTest. Each is `defaultOff: true`. Their wording, manual beside new, is in
`docs/LAB_ALGORITHM_CHANGES.md`: read an experiment's table before switching it on.

| Exp | Title | Notes |
|---|---|---|
| 3 | IntegerList: sort, max, min, sum, avg | bubble sort written by hand (Collections.sort refused) |
| 4 | Cricket Player: toString and equals | hidden check class tests equals() with new players |
| 5 | Two Threads: Thread and Runnable | needs the lab's join() fix (below) |
| 6 | Student to File and Back | two programs (WriteStudent, ReadStudent), file kept in the browser |
| 7 | Thread Synchronisation | unsafe count ~12000, safe 20000 in CheerpJ |
| 8 | Shallow and Deep Cloning | hidden check class tests shared vs own Address |
| 9 | Currency Converter (GUI) | real Swing window in the page, checker drives the panel |
| 10 | Fonts and Colours (GUI) | same |

Checked 2026-12-13: labRenderCheck clean on all eight (every tab opens), typed lines plain
ASCII, starters in sync, site builds without solutions in it.

## CheerpJ findings (from the feasibility check)

- **Threads:** `start()` leaves `isAlive()` false until the thread is scheduled, so `join()`
  returns at once. `src/lab/labRun.js` rewrites `x.join();` into a helper that sleeps
  1 ms until the thread is TERMINATED.
  - Proper fix: in the engine (`engine/FhGuard.java`), which needs JDK 17 to rebuild. Module 11 (threads) needs it too.
  - Unjoined threads still print after main ends; their output is lost.
- **Files:** `user.dir` is `/files/` (IndexedDB), so files persist between runs and reloads.
- **Swing:** needs `cheerpjCreateDisplay` (`src/lab/labGui.js`). CheerpJ draws a
  "Community Edition, personal and non-business use only" banner under windows:
  relevant to the CheerpJ licence enquiry.
- **Scanner:** pre-typed lines from an input box.

## Checking (author, browser console on the dev server)

```js
const L = await import("/course_java/src/lab/labSelfTest.js");
await L.labSelfTest();       // every solution passes, every starter fails, starters in sync, typed lines ASCII
await L.labRenderCheck();    // mounts each page, opens every tab (Build it up too), collects React errors
```
