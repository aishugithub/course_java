# Foothold Java

The Java edition of Foothold (twin of `course_python`): students type real Java in the browser,
run it, and are checked by tests — no installs, no server.

**Status: feasibility proof.** See [FEASIBILITY.md](FEASIBILITY.md) for the findings and the
proposed plan, and [`poc/`](poc/) for the working sample lesson.

| Path | What it is |
|---|---|
| `poc/index.html` | Sample lesson "Talking to your program: Scanner" (TYPE IT · WRITE IT · FIX IT) |
| `poc/kit/` | `javaRunner.js` (engine client), `grade.js`, `javaCoach.js` (error coach), `exercise.js` (exercise widget) |
| `poc/runner/` | `FhRunner.java` (compile + run inside the browser JVM), `FhGuard.java` (endless-loop guard) |
| `poc/ecj.jar`, `poc/fhrunner.jar` | Eclipse Java compiler (EPL-2.0) and our runner, built by `poc/build.sh` |
| `poc/tools/` | Range-capable dev server and headless-browser tests |

Run locally:

```bash
node poc/tools/serve.cjs . 8770
```

then open http://localhost:8770/poc/
