# HANDOFF — Foothold Java

Updated 2026-12-01 (local session). **Read this whole file first.** Load the skill
`foothold-lesson-builder` before any lesson or shell work.

---

## 1. Where things stand

| Item | Status |
|---|---|
| App (shell + Java kit + engine) | **Done** — on `main`, live at https://aishugithub.github.io/course_java/ |
| Java in the browser through the real kit | **Tested** — compile error + coach, then pass (Hello World) |
| Aishu's record book | **Done** — Sheet `course_java` (aishwarya.bramma@gmail.com) with bound script "Foothold Java backend", `setupSheets` run, web app deployed (Anyone) |
| Teachers' template Sheet | **Made** — "Foothold Java record book (template)", `1ckCXkmwDD59Jb4lQnN371QSMFYs3bQZJLHv23CotmYY`. **Sharing not yet set** to "anyone with the link can view" (waiting for Aishu's OK) |
| Teacher guides (fork flow) | **Done** — `TEACHERS_GUIDE.md`, `SETUP_WITH_CLAUDE.md` |
| Teacher registration emails for Java | **Code ready, not live** — see §4 |
| Module 1 | **Next** — start Unit 1.1 in a new session |
| CheerpJ licence | Enquiry drafted in Aishu's Gmail drafts (to info@leaningtech.com), not sent yet |
| POC | Deleted from `main`; kept under tag `poc-feasibility-2026-12-01` |

## 2. Decisions (2026-12-01)

- **Provisioning: each teacher forks** `aishugithub/course_java` and owns their site + Google
  Sheet (research evidence of independent adopters; teachers anywhere can use it). Not a central site.
- **Students learned C in Semester 1, not Python** → the lower-level contrast is **C**.
- **Semester starts 2026-12-02**; target Modules 1–2 in about two days, then speed up.
- Module 1 & 2 unit lists (in `config/course.config.js`) **approved**. Keep text minimal:
  **Foothold = visualisation + hands-on, not reading.**
- Aishu wants Foothold Java "free for educational use"; current `LICENSE.md` already says
  free for teaching, no selling. CheerpJ's free tier names "non-commercial open source" — the
  email asks them to confirm.

## 3. How the app is built (read before touching the shell)

- Copied from the clean teachers' copy of Foothold Python (`../foothold-courses-python`), Python
  wording switched to Java. Lessons: one self-contained `src/lessons/UnitX_Y.jsx` each, registered
  in `config/course.config.js` (unitId = file name). `src/lessons/.gitkeep` keeps the folder in git
  — **the build fails without the folder.**
- Kit: `src/kit/javaRunner.js` (CheerpJ 4.2 from CDN, loaded on demand; jars from
  `public/engine/`), `grade.js` (tests, hidden tests, `requires`/`forbids` as `{ re, msg }`,
  `kind: "predict"`), `javaCoach.js` (ECJ messages + C habits: printf, scanf, NULL, bool,
  #include; Python habits too), `CodeExercise.jsx`, `CodeEditor.jsx` (Java highlighting, indent
  after `{`, dedent on `}`). Exercise spec format is the same as Python's, minus `post`/`setup`.
- Engine: `engine/FhRunner.java`, `FhGuard.java`; rebuild jars with `bash engine/build.sh` (JDK 17+).
  First load ~30–50 s (runtime download), then ~1 s per check.
- **Per-site settings are GitHub repository variables, never files** (`config/site.js`):
  `FOOTHOLD_GAS_URL`, `FOOTHOLD_SIGNER`, `FOOTHOLD_SIGNER_ROLE`, `FOOTHOLD_EDITION`
  (`original` on Aishu's repo only), `FOOTHOLD_REGISTER_URL` (original only).
  Aishu's repo has the first four set.
- `.github/workflows/deploy.yml`: the original builds on push to `main`; a **fork** builds the
  **original's** `main` every night (02:00 IST) and on "Run workflow", with the fork's variables,
  so new modules reach teachers without merging. A keep-alive step stops GitHub disabling the
  nightly run after 60 days. The usage signal goes from forks only (nightly).
- Local dev: `npx vite --port 5174`, open http://localhost:5174/course_java/.

## 4. Open items for this session / next

1. **Registration receiver (foothold.aishwarya@gmail.com):** `course_python/Teacher Adoption/
   AdoptionReceiver.gs` now serves both courses (`COURSES` map, `useCourse(body.course)`, a
   `Course` column, a Java test email in `setUpAndSendTests`). **Uncommitted in course_python, not
   yet pasted into the live "Foothold Adopters" script.** Steps: paste → Save → run
   `setUpAndSendTests` → Deploy → Manage deployments → Edit → New version. Then set
   `FOOTHOLD_REGISTER_URL` on course_java to the receiver's /exec address and run the workflow.
   Until then the Java "For teachers" form cannot register anyone.
2. **Template sharing:** set the template Sheet to "Anyone with the link can view" (needs Aishu's OK).
3. **Test a fork end to end** (nightly sync, variables) with a spare GitHub account or a colleague.
4. Aishu's own Code.gs also installed the weekly usage signal (setupSheets does that), so her
   original site's counts reach the receiver; harmless, but filter `course_java` original out
   when counting adopters.
5. Not yet ported from Python: `UnitFB` (feedback/certificate unit) and a Crucible for Java —
   needed before certificates work (they require all Crucibles + UnitFB).

## 5. Module plan (approved; build one unit at a time, show Aishu after each)

### Module 1 — "Konjam Java History: The Language That Refused to Care About Your Machine"
| Unit | Scope | Widgets / exercises |
|---|---|---|
| 1.1 The World Before Java (~1990) | C/C++ era; a build per chip/OS; pointer crashes | "Ship to 4 machines" widget; pointer memory-overwrite step-through |
| 1.2 The Green Project (1991–94) | Gosling, Naughton, Sheridan at Sun; *7 handheld; "Oak"; TV market fails | clickable timeline; "what would you do?" pivot choice |
| 1.3 The Web Changes Everything (1994–96) | Mosaic; HotJava + applets; Oak → Java; SunWorld 23 May 1995; Netscape; WORA | static page vs applet toggle; gotcha "Java ≠ JavaScript" |
| 1.4 The Java Big Bang (1996 → today) | JDK 1.0; banks; Android; Hadoop, Minecraft; Oracle buys Sun 2010; Indian IT hiring | "Where is Java hiding?"; drag-to-order timeline |
| 1.5 Why Java Was Different | 1995 white-paper buzzwords vs C (no pointer arithmetic, GC, bounds checks) | buzzword cards: C crash vs Java safe error |
| 1.6 Capstone: Hello from 1995 | first typed program (`class`, `main`, `println`), real compile | TYPE HelloWorld (tweak 2→1 lines); FIX `;` / `string` / class-name mismatch; MAKE a name banner |

### Module 2 — "From Your Code to Any Machine: How Java Runs"
| Unit | Scope | Widgets / exercises |
|---|---|---|
| 2.1 Anatomy of a Java Program | `public class`, `main(String[] args)`, braces, `;`, case, file = class name; **C vs Java** | hover-to-explain tokens; TYPE / FIX / MAKE greeting card |
| 2.2 Compile, Then Run | javac → bytecode → JVM; C (native) vs Java; compile-time vs run-time errors | pipeline animation; pre-rendered bytecode; sorting game; FIX one of each |
| 2.3 Inside the JVM | loader → verifier → interpreter + JIT → GC; first stack/heap picture | JIT warm-up slider; GC sweep; TYPE object-creating loop |
| 2.4 JDK vs JRE vs JVM | nested boxes; javac, jshell, jar, javadoc; no separate JRE since 11; OpenJDK builds | drag tools into boxes |
| 2.5 Java Then and Now | applets/Web Start/Security Manager gone; 6-monthly releases, LTS 8/11/17/21/25; containers, GraalVM; virtual threads | flip cards; LTS timeline |
| 2.6 Capstone: Your Machine, Any Machine | println-only programs | TYPE college ID card; FIX 3 bugs; MAKE own timetable |
| 2.C The Crucible (optional) | predict → bug hunt → Parsons → real code | |

Facts to verify while writing: Applet API removal release; Security Manager permanently disabled in JDK 24.
Recurring visualisation from Module 2: JVM stack & heap with references as arrows.
Lab mapping (Module 3+): Exp 1 after operators/loops; Exp 2–3 after arrays + classes; Exp 4 at
overriding; Exp 5, 7 at threads; Exp 6 at files/serialization; Exp 8 at cloning; Exp 9–10 GUI
(CheerpJ can render Swing — verify early).

## 6. Working agreements
- Steps first, then implement one by one; one unit at a time, shown after each.
- Token-conscious: read this file + one or two lesson files (`../course_python/src/lessons/Unit4_1.jsx`
  is a good model of the typing kit), not the whole repo.
- Update this file at the end of each module.
