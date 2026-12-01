# Foothold Java

A free, self-paced course in object-oriented programming with Java. Students type real Java
in the browser, compile and run it there, and every program is checked by tests — no
installs, no server. The Java twin of [Foothold Python](https://github.com/aishugithub/course_python).

**Teaching Java?** Fork this repository and you get your own copy of the course: your own web
address, your students' records in your own Google Sheet, and every new module arriving on its
own each night. Start with [TEACHERS_GUIDE.md](TEACHERS_GUIDE.md).

| Path | What it is |
|---|---|
| `src/lessons/` | one self-contained `.jsx` file per unit |
| `config/course.config.js` | modules, units and blurbs (edited only in the original) |
| `config/site.js` | per-site settings, read from GitHub repository variables |
| `src/kit/` | lesson kit: `javaRunner.js` (in-browser Java), `grade.js`, `javaCoach.js` (error coach), `CodeExercise.jsx` |
| `engine/` | source of `fhrunner.jar` (compile + run inside the browser JVM); `bash engine/build.sh` rebuilds it |
| `public/engine/` | `ecj.jar` (Eclipse compiler, EPL-2.0) and `fhrunner.jar`, served to the browser |
| `Code.gs`, `ClassDashboard.gs` | Google Apps Script backend and class dashboard for the Sheet |
| `docs/FEASIBILITY.md` | how Java runs in the browser, measurements, risks |

Run locally: `npm install`, then `npm run dev` and open http://localhost:5173/course_java/.

Java in the browser: [CheerpJ](https://cheerpj.com) by Leaning Technologies, loaded from their CDN.
Licence: [LICENSE.md](LICENSE.md).
