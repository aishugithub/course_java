# HANDOFF — Foothold Java (moving from the cloud session to Aishu's own machine)

Written 2026-12-01 at the end of a cloud session. **Read this whole file first** in the next
session (local Claude Code / Cowork on Aishu's machine). Load the skill
`foothold-lesson-builder` before any lesson or shell work.

---

## 1. Where things stand

| Item | Status |
|---|---|
| Feasibility proof (real Java 17 compiled + graded in the browser) | **Done** — `poc/`, report in `FEASIBILITY.md` |
| Course documents (syllabus, course plans, lab manual, assessment) | In `javacoursedocument/` |
| Plan for Module 1 and Module 2 | **Proposed, awaiting Aishu's approval** (section 4 below) |
| Open questions | **Unanswered** (section 5) — ask them first |
| App (React shell, lessons, Sheet backend) | **Not started** |

Note: the two syllabus PDFs (`3. JAVA syllabus.pdf`, `3a.JAVA Lab syllabus.pdf`) are scanned
images with no text layer. The same content is in the `.docx` course plans — read those:
`4. Course_plan_JAVA.docx` (theory CSE23CT105, 45 sessions, 5 units) and
`4a.Course Plan Java Lab.docx` (lab CSE23CL105, 10 experiments).

---

## 2. Set up the local machine (Windows)

Install once:

1. **Git** — https://git-scm.com/download/win
2. **Node.js LTS** (20 or newer) — https://nodejs.org
3. **JDK 17 or newer** (e.g. Eclipse Temurin, https://adoptium.net) — only needed to rebuild
   `fhrunner.jar` with `poc/build.sh` (run it from Git Bash). The built jars are already committed.
4. **Claude Code** (CLI or desktop app) — https://code.claude.com

Get the code (Git Bash or PowerShell), next to the existing `course_python` folder:

```bash
cd C:/aishu/courses
```

```bash
git clone https://github.com/aishugithub/course_java.git
```

```bash
cd course_java
```

```bash
git fetch origin aishuwithclaude/cool-lamport-574r6z
```

```bash
git checkout aishuwithclaude/cool-lamport-574r6z
```

(If `course_java` is already cloned locally, just run the last two commands inside it.)

Check the proof of concept still works on this machine:

```bash
node poc/tools/serve.cjs . 8770
```

Open http://localhost:8770/poc/ — the first load takes ~30 s (Java runtime download), then
each Run/Check takes about 1 s. (`python -m http.server` will NOT work: it lacks HTTP Range support.)

The Python course is the reference implementation; keep it cloned at
`C:/aishu/courses/course_python` so the next session can copy its shell.

---

## 3. Task for the local session: pull what we need, THEN clear the repo for the app

Aishu's instruction: the **local** session (not the cloud one) prepares `course_java` for the
real app. Do it in this order, and **confirm with Aishu before the delete step**.

**Step A — keep a safe copy first (nothing is lost):**

```bash
git tag poc-feasibility-2026-12-01
```

```bash
git push origin poc-feasibility-2026-12-01
```

**Step B — pull the pieces the app needs out of `poc/` into the new layout:**

| From (POC) | To (app) | Note |
|---|---|---|
| `poc/kit/javaRunner.js` | `src/kit/javaRunner.js` | replaces `pyRunner.js` + `python.worker.js` |
| `poc/kit/grade.js` | merge into `src/kit/grade.js` | visible + hidden tests |
| `poc/kit/javaCoach.js` | `src/kit/javaCoach.js` | replaces `errorCoach.js` |
| `poc/kit/exercise.js` | port into `src/kit/CodeExercise.jsx` | TYPE / FIX / MAKE ladder |
| `poc/runner/*.java`, `poc/build.sh` | `engine/` | source of `fhrunner.jar` |
| `poc/ecj.jar`, `poc/fhrunner.jar`, `poc/licenses/` | `public/engine/` | served to the browser; keep the EPL licence file |
| `poc/tools/serve.cjs`, `test-*.cjs` | `tools/` | headless tests |
| `javacoursedocument/` | **keep as is** | course documents |
| `FEASIBILITY.md` | **keep** (move to `docs/`) | research write-up |

**Step C — copy the Foothold shell from `course_python`:** `src/shell/`, `src/kit/` (non-Python
parts), `config/`, `Code.gs`, `ClassDashboard.gs`, `index.html`, `vite.config.js`,
`package.json`, `.github/workflows/deploy.yml`, `public/brand/`, `TEACHERS_GUIDE.md`,
`SETUP_WITH_CLAUDE.md`, `LICENSE.md`. Empty `src/lessons/`, rewrite `config/course.config.js`
for Java, change the course name/base path to `course_java`.

**Step D — only after Aishu confirms:** delete the old `poc/` folder and any leftover
Python-only files (`pyRunner.js`, `python.worker.js`, Python lessons), then commit
("Clear POC; set up Foothold Java app"). The tag from Step A keeps the POC recoverable.

Then: `npm install`, `npm run dev`, check the empty dashboard loads, and that one test
exercise compiles Java through the new kit.

---

## 4. Proposed plan (awaiting approval)

### Order of work
0. **Platform** — Step B/C above (shell + Java engine + exercise ladder).
1. **Teacher system** — per-faculty statistics (see 4.4).
2. **Module 1** — 6 units, one at a time, shown to Aishu after each.
3. **Module 2** — 6 units + optional Crucible.
4. **Pilot** — one colleague sets up from the guide.
5. **Module 3 onward** — follows the theory course plan and the lab experiments.

### Exercise ladder (every concept, from Module 1)
1. **TYPE IT** — copy the shown program, with one small tweak (e.g. print 1 line instead of 2). Paste blocked.
2. **FIX IT** — find the bug; the error coach explains ECJ's message.
3. **MAKE IT** — own program, checked with visible + hidden tests.

Course-wide threads: **lower-level contrast** = C (one native build per machine) and Python
(students' Semester 1 language); **recurring visualisation** = JVM stack & heap with
references as arrows (from Module 2 onward).

### 4.1 Module 1 — "Konjam Java History: The Language That Refused to Care About Your Machine"
Covers course plan session 1 (History) and session 4 (Java features).

| Unit | Scope | Widgets / exercises |
|---|---|---|
| 1.1 The World Before Java (~1990) | C/C++ era; a build per chip/OS; pointer crashes | "Ship to 4 machines" widget; pointer memory-overwrite step-through |
| 1.2 The Green Project (1991–94) | Gosling, Naughton, Sheridan at Sun; set-top boxes, *7 handheld; "Oak"; TV market fails | clickable timeline; "what would you do?" pivot choice |
| 1.3 The Web Changes Everything (1994–96) | Mosaic; HotJava + applets; Oak → Java; SunWorld 23 May 1995; Netscape; Write Once, Run Anywhere | static page vs applet toggle; gotcha "Java ≠ JavaScript" |
| 1.4 The Java Big Bang (1996 → today) | JDK 1.0; enterprise/banks; Android (Java language, not the JVM); Hadoop, Minecraft; Oracle buys Sun 2010; Java in Indian IT hiring | "Where is Java hiding?"; drag-to-order timeline |
| 1.5 Why Java Was Different | 1995 white-paper buzzwords vs C++ (no pointer arithmetic, GC, bounds checks) | buzzword cards: C++ crash vs Java safe error |
| 1.6 Capstone: Hello from 1995 | first typed program (`class`, `main`, `println`), real compile | TYPE HelloWorld (tweak 2→1 lines); FIX `;` / `string` / class-name mismatch; MAKE a name banner |

### 4.2 Module 2 — "From Your Code to Any Machine: How Java Runs"
Covers session 4 ("Hello World with JDK/IDE") plus platform background.

| Unit | Scope | Widgets / exercises |
|---|---|---|
| 2.1 Anatomy of a Java Program | `public class`, `main(String[] args)`, braces, `;`, case, file name = class name, comments; Python vs Java | hover-to-explain tokens; TYPE / FIX / MAKE greeting card |
| 2.2 Compile, Then Run | javac → bytecode → java; C vs Python vs Java; compile-time vs run-time errors | pipeline animation; bytecode of their HelloWorld (pre-rendered); sorting game; FIX one of each error |
| 2.3 Inside the JVM | class loader → verifier → interpreter + JIT → GC; first stack/heap picture | JIT warm-up slider; GC sweep widget; TYPE object-creating loop |
| 2.4 JDK vs JRE vs JVM | nested boxes; javac, jshell, jar, javadoc; no separate JRE since Java 11; jlink; OpenJDK builds | drag tools into boxes |
| 2.5 Java Then and Now | discarded: applets, browser plug-in, Web Start, Security Manager, Java EE/CORBA modules; 6-monthly releases, LTS 8/11/17/21/25; containers ("tiffin box"), container-aware JVM, Spring Boot, GraalVM native image; virtual threads (hook to Unit III) | then/now flip cards; LTS timeline; container builder |
| 2.6 Capstone: Your Machine, Any Machine | whole programs with println only | TYPE college ID card; FIX 3 mixed bugs; MAKE own timetable |
| 2.C The Crucible (optional) | predict → bug hunt → Parsons → real code | |

Facts to double-check while writing (from memory): exact Applet API removal release
(deprecated Java 9, for removal Java 17, removal planned in a recent JDK); Security Manager
permanently disabled in JDK 24.

Proposed dashboard hook (confirm with Aishu): *"Billions of devices. One language that refused
to care which machine it ran on."* / *"Have you got your foothold on Java yet?"*

Lab mapping (decide when planning Module 3+): Exp 1 float→fraction after operators/loops;
Exp 2 stack and Exp 3 IntegerList after arrays + classes; Exp 4 CricketPlayer at overriding
(toString/equals); Exp 5 and 7 at threads/synchronisation; Exp 6 at file handling/serialization;
Exp 8 at cloning; Exp 9–10 GUI (CheerpJ can render Swing in the browser — verify early).

### 4.3 Research notes (all from memory — verify before citing)
- Existing: Oracle Java tutorials, Codecademy, CSAwesome, Hyperskill (text-based history/JVM);
  visualisers BlueJ (Kölling et al., *Computer Science Education* 13(4), 2003), Jeliot 3
  (Moreno et al., AVI 2004), Python Tutor Java mode (Guo, SIGCSE 2013).
- History sources: Gosling & McGilton, *The Java Language Environment* (Sun white paper,
  1995/96); Byous, *Java Technology: The Early Years* (Sun, 1998).
- More papers in `FEASIBILITY.md` § 4.

### 4.4 Provisioning for colleagues — DECISION NEEDED
Requirement: colleagues use it from day 1 (Modules 1–2) and keep getting new modules; each
faculty must see their own students' statistics.

Foothold Python's adopter model (template copy + own Google Sheet + `ClassDashboard.gs`)
has a gap: **template copies never receive updates.**

- **A (recommended for the department):** one central site; students choose their faculty /
  section code when registering; each faculty sees only their students in the dashboard;
  Aishu sees all sections. Zero setup for colleagues; new lessons reach everyone on publish.
  Cost: all records in Aishu's Sheet.
- **B:** each faculty forks the repo (fork, not template → one-click "Sync fork") with their
  own Sheet; teacher settings in a separate file upstream never edits, so syncs never
  conflict. ~30 min setup each. Keep B for teachers outside SRU either way.

Faculty on the course plan: Dr. Nirmala B, Ms. Yamini K, Ms. C Santhiya, Ms. Aishwarya S.

---

## 5. Open questions to ask Aishu first
1. Provisioning: A (central + section codes) or B (each faculty's own fork)? Should Aishu see all sections?
2. CheerpJ licence: written confirmation for university use received? (Gate before students use it.)
3. Did this batch take Foothold Python in Semester 1? (Controls how much Python contrast to use.)
4. Semester 2 start date (day 1) — sets the deadline for Steps 0–1.
5. Approve / change the Module 1 and 2 unit lists and the "Konjam" title flavour.

## 6. Working agreements (from the skill + Aishu's preferences)
- Give the steps first, then implement one by one; one unit at a time, shown after each.
- For any idea: research depth, existing products, uniqueness, citations, feasibility.
- Token-conscious: read this file + one or two lesson files, not the whole repo.
- Update this HANDOFF.md at the end of each module.
