# Lab (module LAB, CSE23CL105): status

Updated 2026-12-13.

## Live: Experiments 1 and 2

- In `config/course.config.js`: module `LAB` (`labRecord`, `defaultOff: true`) with
  `LabExp1` and `LabExp2`, each `defaultOff: true`. Students see nothing until the
  teacher switches the lab on in the admin console.
- Each page has four tabs: Aim, Algorithm, Test the algorithm (the jumbled steps are put
  back in order; this opens Code it), and Code it.
  - Code it is a half-filled editor with the steps as `// Step` comments.
  - Pasting is blocked and logged; copying out still works.
  - Run uses an input box; there is no solution button; hints unlock as the student tries.
- Algorithm wording for approval: `docs/LAB_ALGORITHM_CHANGES.md`.
- Events go to the `LabEvents` tab (action `logLabEvents`, `LabDashboard.gs`), never to Events.
- Lines the student types (1-based line numbers of each solution, as in CLAUDE.md's table):
  - LabExp1 [4,9,11,19,21,26,27,29,30,32,34,35,36,39,40]: rotating line `public class`.
  - LabExp2 [9,10,15,18,19,20,26,27,29,30,41,42,49,51,57,61,64,67,76]: rotating line the `main` header.

## Built, not shipped: Experiments 3–10

These are in `src/lab/later/`, which the site never imports.

- `experimentsLater.js`: aims, ideas, clarified steps and tests.
- `solutionsLater.js`: the model programs.
- `img/`: the manual's Swing screenshots for Exp 9 and 10.

| Exp | Title | State on 2026-12-11 |
|---|---|---|
| 3 | IntegerList: sort, max, min, sum, avg | labSelfTest passed (solution passes, starter fails) |
| 4 | Cricket Player: toString and equals | passed; hidden check class tests equals() with new players |
| 5 | Two Threads: Thread and Runnable | passed; needs the lab's join() fix (below) |
| 6 | Student to File and Back | passed; two programs (WriteStudent, ReadStudent), file kept in the browser |
| 7 | Thread Synchronisation | passed; unsafe count ~12000, safe 20000 in CheerpJ |
| 8 | Shallow and Deep Cloning | passed; hidden check class tests shared vs own Address |
| 9 | Currency Converter (GUI) | passed; real Swing window in the page, checker drives the panel |
| 10 | Fonts and Colours (GUI) | passed; same |

Still to do before shipping any of them:

- Get your approval of their algorithm wording; add them to LAB_ALGORITHM_CHANGES.md.
- Run renderCheck on their pages.
- Run the real paste test.

To ship one:

1. Move its entry (and any helper it uses) into `src/lab/experiments.js`.
2. Move its program into `src/lab/solutions.js`.
3. Run `node src/lab/tools/buildStarters.mjs`.
4. Add `src/lab/LabExpN.jsx` (copy LabExp1.jsx, change the id).
5. Add its line to the LAB module in the config and to `LAB_EXPERIMENTS` in `LabDashboard.gs`.
6. For Exp 9 and 10, move their images back to `src/lab/img/` and fix the import paths.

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
await L.labRenderCheck();    // mounts each page, opens all four tabs, collects React errors
```
