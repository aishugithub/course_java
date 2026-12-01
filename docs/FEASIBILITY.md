# Foothold Java — feasibility report

**Short answer: yes.** Real Java 17 can be compiled, run and auto-graded entirely inside the
student's browser, the same way Foothold Python does it with Pyodide. This was not argued
from documentation: a working sample lesson is in [`poc/`](poc/) and was tested end-to-end in
headless Chromium (desktop and a Pixel 7 phone profile).

---

## 1. How Foothold Python works (what we have to match)

| Layer | Foothold Python (`course_python`) |
|---|---|
| Site | React 18 + Vite, deployed to GitHub Pages by a GitHub Action |
| Language engine | **Pyodide** (CPython → WebAssembly) in a Web Worker (`src/kit/python.worker.js`) |
| Exercises | `CodeExercise.jsx`: kinds TYPE / WRITE / FIX / COMPLETE / MODIFY / MAKE / TRACE; ▶ Run (interactive `input()`), ✓ Check |
| Grading | `grade.js`: visible + **hidden tests** (catch hard-coding), AST rules (`requires`/`forbids`), post-asserts on variables |
| Feedback | `errorCoach.js` (beginner explanations, C-habit detection), hints unlocked per failure, model answer only after repeated failures, paste blocked |
| Records | Google Sheet + Apps Script (`Code.gs`), teacher dashboard, certificates, PDF reports |
| Authoring | one JSX file per unit + one line in `config/course.config.js` |

Only the **language engine** is Python-specific. Everything else (shell, login, Sheets backend,
dashboard, certificates, report builder, deployment) can be reused for Java almost unchanged.

## 2. The Java engine (the hard part) — solved

| Need | Python | Java (this proof) |
|---|---|---|
| Real language in the browser | Pyodide | **CheerpJ 4.2** — OpenJDK 17 compiled to WebAssembly |
| Compiler | (interpreted) | **ECJ 3.46** — the Eclipse IDE's Java compiler, one 3.4 MB jar, EPL-2.0 |
| Glue | `python.worker.js` | `poc/runner/FhRunner.java` (~250 lines) + `poc/kit/javaRunner.js` |
| Interactive input | fake `input()` | `System.in` fed one line at a time, echoed into the output |
| Endless loops | kill the Web Worker | **loop guard**: ECJ's own parser inserts `FhGuard.tick()` into every loop body |
| Runaway printing | 20 000-char cap | same cap |
| Error coach | `errorCoach.js` | `poc/kit/javaCoach.js` (ECJ messages + Python-habit detection) |

### Two obstacles found, and how they were solved
1. **CheerpJ ships no `javac`.** → We bundle ECJ and drive it through its compiler API (the
   approach Apache Tomcat uses for JSPs): JDK classes are read via the class loader and the
   student's classes are compiled and loaded **in memory** — no file system, a fresh class
   loader per run.
2. **CheerpJ runs Java on the page's own thread**, so a `while (true)` froze the tab and could
   not be killed (measured). → Before running, the code is re-compiled with a guard call at the
   top of every loop body. No newlines are inserted, so line numbers stay correct, and compile
   errors always come from the student's *original* code.

### Measured in headless Chromium (this container)
| Event | Time |
|---|---|
| First visit: Java runtime + compiler ready (one-time download, then browser-cached) | ~30 s |
| Every later ▶ Run / ✓ Check (compile + run + tests) | **0.5 – 1.3 s** |
| Endless loop stopped and explained | 4 s (the time limit) |

### End-to-end test results (`poc/tools/test-lesson.cjs`)
- TYPE IT: Run → program waits for input → student types "Priya" → conversation shown → Check passes (incl. hidden test).
- WRITE IT: `marks > 50` passes the visible test **but the hidden boundary test (50) catches it** with "Exactly 50 is a pass — check > versus >=". With `>=` all pass.
- FIX IT: starter → coach "**"string" needs a capital letter**, line 9"; after that fix → "**The city came out empty! nextInt() read 19 but left the Enter key behind…**" (the classic Java Scanner trap — a Java-specific lesson Foothold Python could never teach); fully fixed → passes.
- `while (i < 10)` with no `i++` → "Your program ran too long", page stays alive.
- `for (i = 0; i <= marks.length; i++)` → ArrayIndexOutOfBoundsException → "Check the loop condition: i < arr.length".
- Java 17 features compile and run: `var`, switch expressions, records.

## 3. Limitations and risks (honest list)
1. **CheerpJ licence — must be confirmed before going live.** CheerpJ is a commercial product of
   Leaning Technologies loaded from their CDN. My understanding is that it is free for
   non-commercial / educational use, but I could **not** open their licensing page from this
   sandbox, so this is **unverified**. Action: read cheerpj.com/licensing or e-mail them for a
   written OK for a university course. (ECJ itself is open source, EPL-2.0.)
2. **Dependency on a third-party CDN** (`cjrtnc.leaningtech.com`). If it changed or vanished, the
   engine would need replacing. Fallbacks: TeaVM (open source, heavier to build), or a
   server-side judge (Judge0/Piston — but that needs hosting).
3. **First load ~30 s** (Pyodide is ~5–10 s). Mitigation: start Java on the login/dashboard page,
   so it is warm before the student opens a lesson; it is cached after the first visit.
4. **Runtime exceptions have no message or line number** in CheerpJ (e.g. "Index 3 out of bounds
   for length 3" is missing). The coach still names the exception and explains it, but cannot point
   at the line. Possible fix: record the current line with the same guard technique.
5. **Compiler messages are ECJ's, not javac's** (e.g. `Syntax error, insert ";"` instead of
   `';' expected`). The coach explains them anyway; worth one slide telling students that lab
   machines word it differently.
6. The loop guard covers `for/while/do`; deep recursion ends with StackOverflowError (handled).
   `System.exit()` and threads are not handled yet.
7. One `.java` file per exercise for now; multi-class/multi-file projects (needed for OOP units
   with several classes) is a small extension of `FhRunner.compile`.

## 4. Research depth (as per your practice)
**Existing products** (my knowledge — not re-checked online from this sandbox):
CodingBat (Java/Python, server-graded), Runestone *CSAwesome* (AP CS A Java; runs Java on a
server), CodeHS, CodeCheck (Horstmann), Practice-It / CodeStepByStep, JetBrains Academy,
Codecademy. In-browser Java runtimes: Leaning Technologies' JavaFiddle (CheerpJ), the TeaVM
playground, and the research JVM Doppio.

**How unique is ours?** Most Java practice sites compile on a server. The combination here —
*serverless in-browser Java compile + hidden-test grading + a beginner error coach with
Python-habit detection + Google-Sheet records the teacher owns + one-click adoption by other
teachers* — I have not seen in one free package, but this is from memory: it needs a proper
product and literature search before we claim novelty in a paper.

**Papers worth citing** (titles/DOIs from memory; the reference checker could not reach OpenAlex
from this sandbox, so **verify before citing**):
- Vilk & Berger, *Doppio: Breaking the Browser Language Barrier*, PLDI 2014, doi:10.1145/2594291.2594293 — running a JVM in the browser.
- Altadmri & Brown, *37 Million Compilations: Investigating Novice Programming Mistakes in Large-Scale Student Data*, SIGCSE 2015, doi:10.1145/2676723.2677258 — which Java mistakes to coach first.
- Brown, Kölling, McCall & Utting, *Blackbox: A Large Scale Repository of Novice Programmers' Activity*, SIGCSE 2014, doi:10.1145/2538862.2538924.
- Becker, *An Effective Approach to Enhancing Compiler Error Messages*, SIGCSE 2016, doi:10.1145/2839509.2844584 — supports the coach.
- Denny, Luxton-Reilly & Carpenter, *Enhancing Syntax Error Messages Appears Ineffectual*, ITiCSE 2014, doi:10.1145/2591708.2591748 — the counter-evidence (good for a balanced paper).
- Becker et al., *Compiler Error Messages Considered Unhelpful*, ITiCSE-WGR 2019, doi:10.1145/3344429.3372508 — survey.
- Keuning, Jeuring & Heeren, *A Systematic Literature Review of Automated Feedback Generation for Programming Exercises*, ACM TOCE 2018, doi:10.1145/3231711.
- Ihantola et al., *Review of Recent Systems for Automatic Assessment of Programming Assignments*, Koli Calling 2010, doi:10.1145/1930464.1930480.

**Teaching angle for B.Tech:** the Java edition can teach things the Python one cannot — static
types, compile-time vs run-time errors, the Scanner `nextInt()/nextLine()` trap, `==` vs
`.equals()`, array bounds — and the Python-habit detection turns students' Python background
into a bridge rather than a source of confusion.

## 5. Feasibility verdict and proposed steps (for Tuesday)
**Feasible**, with one non-technical gate (the CheerpJ licence) and no server needed.

1. Confirm the CheerpJ licence for university use.
2. Copy `course_python`'s shell (login, Sheets backend, dashboard, certificates, deploy) into this repo.
3. Port the kit to React: `javaRunner.js` + `FhRunner` replace `pyRunner.js` + `python.worker.js`; `CodeExercise.jsx` and `grade.js` change little.
4. Grow the Java error coach from the Blackbox mistake ranking; add the line-number fix for exceptions.
5. Add multi-file compile for the OOP units.
6. Write a Java version of the `foothold-lesson-builder` skill, then build Module 1 from your syllabus.

---
*How to run the demo locally:* `node poc/tools/serve.cjs . 8770` then open
`http://localhost:8770/poc/` (needs a server with HTTP Range support — GitHub Pages has it;
`python -m http.server` does not). Rebuild the jars with `bash poc/build.sh`.
