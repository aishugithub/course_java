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
  (Exp 1: 4, Exp 2: 3, Exp 3: 3; Exp 4-10 came in phases 2-5, below). Each small program: an idea card, then a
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

## Build it up (phase 3, built 2026-12-22)

- **Exp 5** small programs (3): b1 extends Thread + start() + join(), thread named Printer [1,2,9,13,14];
  b2 implements Runnable + new Thread(job) [1,10,12,13]; b3 Up (Thread) and Down (Runnable) together, join both
  [19,20,22,24,25] (checked in any order: each count in its own order, last line last).
- **Exp 7** small programs (3): b1 the race (read, Thread.yield(), write; any count 1000-2000 passes) [5,6,7,25,35];
  b2 synchronized increment(), exactly 2000 [4,26,31,33,35]; b3 abstract Counter + CountTask implements Runnable +
  runTwoThreads [3,12,28,30,39].
- Exp 7 model program: the lambda is now the named class `CountTask implements Runnable` (steps 4 and 5 split, 6 steps);
  typed lines LabExp7 [4,10,11,12,18,26,33,35,43,44,45,46,47,48,49,50,55,57]. Starters and LabSolutions.gs rebuilt
  (Aishu re-pastes LabSolutions.gs). Exp 5 and 7 hints name the small programs.
- Idea cards link to Lessons 11.1-11.4 and 9.4 (Module 11, built in the same phase).
- `CodeExercise` spec `expectNote: { sample, note?, label? }` shows a sample output when the check accepts any thread order.

## Build it up (phase 4, built 2026-12-23)

- **Exp 6** small programs (4): b1 write a text file, read it back [3,5,6,12,13]; b2 save an object
  (Serializable, writeObject) [3,4,15,17,18]; b3 read an object back (readObject + cast) [21,22,23,24,25], its file
  `small.dat` is written by the spec's `setup` program before every Run and Check; b4 the Enter that nextInt() leaves behind [7,8,10,13].
- **Exp 8** small programs (3): b1 clone() of one object [1,9,10,14,18]; b2 the shallow copy shares the inner object
  [9,19,24,26,28]; b3 the deep copy clones it too [24,25,26,33,36].
- Model programs, starters, LabSolutions.gs and the algorithm wording are unchanged. Exp 6 and 8 hints name the small programs.
- Idea cards link to Lessons 12.1, 12.3, 12.5 (Module 12, built in the same phase), 7.0 and 10.7.

## Build it up (phase 5, built 2026-12-23)

- **Exp 9** small programs (3): b1 a GridLayout form in the CENTER, the result at the SOUTH [4,7,9,13,14,17]; b2 a click reads
  the text field, parseDouble, catch NumberFormatException [5,14,17,19,21,24,28]; b3 JComboBox + getSelectedIndex + parallel
  arrays [7,13,17,18,19].
- **Exp 10** small programs (3): b1 build the font style with | [4,8,10,13,16]; b2 opaque label, colour from a list
  [7,12,16,20,23]; b3 many controls, one method applyChanges [16,22,25,26,27,31].
- Model programs: `SwingUtilities.invokeLater(() -> {...})` became a plain main (lambdas are not taught before it). Starters and
  LabSolutions.gs rebuilt (Aishu re-pastes LabSolutions.gs). Algorithm wording unchanged. Hints name the small programs.
- Idea cards link to Lessons 13.1-13.3, 13.5, 13.6 (Module 13, built in the same phase), 10.7, TK.1 and TK.2.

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

- **Threads (checked again 2026-12-22, fixed for every program by `src/kit/threadFix.js`, applied in `javaRunner.js`):**
  - `start()` leaves `isAlive()` false and `join()` returns at once: `x.join();` becomes `FhThreads.join(x);` and
    `x.isAlive()` becomes `FhThreads.alive(x)` (both read `getState()`, right for NEW, RUNNABLE, TERMINATED).
  - Threads still running when main returns: main's body is wrapped (on its own lines) in `try { ... } finally
    { FhThreads.end(); }`, which sleeps until `Thread.activeCount()` is back to its start value, so their output
    appears after main's, as in real Java. A deadlock runs out of time ("ran too long").
  - The main thread is called `Thread-0`: `FhThreads.begin()` names it `main`. Default thread names count on across
    runs (Thread-6): lessons name their threads.
  - No pre-emption: a plain `count++` race never loses updates; `Thread.yield()` between read and write does (lessons
    and Exp 7 say so). `getState()` shows BLOCKED and TIMED_WAITING as RUNNABLE. `Thread.getAllStackTraces()`
    and `ThreadGroup.enumerate()` fail; `activeCount()`, `sleep`, `synchronized`, `ReentrantLock`, `tryLock`, inner
    and anonymous classes work. `sleep(1)` takes ~20 ms, so the helper's waits call `FhGuard.tick()` 1024 times.
  - The lab's own join rewrite (labRun.js `FhLab`) is gone. The engine-side fix (`engine/FhGuard.java`) still
    needs a JDK 17 rebuild (only Java 8 on Aishu's PC, 2026-12-22).
- **Files:** `user.dir` is `/files/` (IndexedDB), so files persist between runs and reloads. Two faults found
  2026-12-23, both fixed for every program by `src/kit/fileFix.js` (applied in `javaRunner.js`):
  - Append mode (`new FileWriter(x, true)`, `new FileOutputStream(x, true)`) starts writing at position 0:
    `FhFileWriter` / `FhFileOutputStream` move to the end of the file first.
  - `readObject()` sometimes threw ClassNotFoundException for the student's own class after several runs in one page:
    `FhObjectInputStream` looks the class up with the running program's own class loader.
  - The message of a ClassCastException is null.
- **Swing, tested 2026-12-23 for Module 13; all of syllabus Unit V works:**
  - Drawing: drawLine, drawRect, fillRect, drawOval, fillOval, drawRoundRect, fillArc, fillPolygon, drawString; Graphics2D with
    BasicStroke; fonts, colours; painting into a BufferedImage and reading its pixels (the checker does this).
  - FlowLayout, BorderLayout, GridLayout give real sizes. Button, combo box, check box, text field; mouse pressed, released,
    clicked, entered, dragged; keyPressed and keyTyped (after requestFocusInWindow or a click); javax.swing.Timer.
  - Mouse positions are right inside the site's 1.25 zoom. Fast typing in a text field keeps every letter (15 ms apart). The
    arrow keys do not scroll the page.
  - Faults repaired for every program by `src/kit/guiFix.js`: a listener ran into the time limit of the finished run; what a
    listener printed after main was lost (now shown live in OUTPUT); EXIT_ON_CLOSE and System.exit stopped the engine (now only
    the window closes). Window programs are not wrapped by threadFix.js, or main would wait for Swing's own thread.
  - Two tabs of the site at once: Java in the second tab does not start until the first is closed (seen in the preview pane).
- **Swing:** needs `cheerpjCreateDisplay` (`src/kit/javaWindow.js`, one display for the page). CheerpJ draws a
  "Community Edition, personal and non-business use only" banner under windows:
  relevant to the CheerpJ licence enquiry.
- **Scanner:** pre-typed lines from an input box.

## Checking (author, browser console on the dev server)

```js
const L = await import("/course_java/src/lab/labSelfTest.js");
await L.labSelfTest();       // every solution passes, every starter fails, starters in sync, typed lines ASCII
await L.labRenderCheck();    // mounts each page, opens every tab (Build it up too), collects React errors
```
