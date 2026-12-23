// ── Author self-test ──
// For every exercise in a unit: the model solution must PASS, and the
// starter (or an empty editor) must FAIL. Run from the browser console on
// the dev server:
//   const { selfTest } = await import("/course_java/src/kit/selfTest.js");
//   await selfTest("Unit4_1");

import { grade } from "./grade.js";
import { starterOf } from "./typeLines.js";
import { EXTRA_SECTIONS } from "../extra/sections.jsx";

// A lesson's programs, with the one on its Extra Mile page (src/extra/sections.jsx).
const specsOf = (mod, unitId) => [...Object.values(mod.EXERCISES || {}), ...(EXTRA_SECTIONS[unitId] ? [EXTRA_SECTIONS[unitId].spec] : [])];

export async function selfTest(unitId) {
  const mod = await import(/* @vite-ignore */ `${import.meta.env.BASE_URL}src/lessons/${unitId}.jsx?t=${Date.now()}`);
  const specs = specsOf(mod, unitId);
  const rows = [];
  for (const spec of specs) {
    const sol = spec.solution ? await grade(spec, spec.solution) : null;
    const start = await grade(spec, starterOf(spec));
    rows.push({
      id: spec.id,
      solutionPasses: sol ? sol.ok : "no solution",
      starterFails: !start.ok,
      problem: sol && !sol.ok ? sol.items.filter((i) => !i.ok).map((i) => `${i.label}: ${i.msg}`).join(" | ") || sol.coach?.raw : "",
    });
  }
  const bad = rows.filter((r) => r.solutionPasses !== true || !r.starterFails);
  return { total: rows.length, bad: bad.length, rows };
}

// Render check: mount each unit off-screen, open every section tab, and
// collect any React errors. Usage (browser console on the dev server):
//   const { renderCheck } = await import("/course_java/src/kit/selfTest.js");
//   await renderCheck(["Unit11_1", "Unit11_2"]);
export async function renderCheck(ids) {
  const React = await import("react");
  const { createRoot } = await import("react-dom/client");
  const out = {};
  for (const id of ids) {
    const errs = [];
    const oe = console.error;
    console.error = (...a) => errs.push(String(a[0]).slice(0, 200));
    const div = document.createElement("div");
    document.body.appendChild(div);
    try {
      const mod = await import(/* @vite-ignore */ `${import.meta.env.BASE_URL}src/lessons/${id}.jsx?t=${Date.now()}`);
      const root = createRoot(div);
      root.render(React.createElement(mod.default, { student: {}, onStageComplete() {}, onUnitComplete() {}, challengeProgress: [] }));
      await new Promise((r) => setTimeout(r, 500));
      out[id] = { chars: div.innerText.length, editors: div.querySelectorAll("textarea").length, errs };
      root.unmount();
    } catch (e) {
      out[id] = { crash: String(e) };
    }
    console.error = oe;
    div.remove();
  }
  return out;
}

// Answer check: every Theory Corner code example that states an output is
// compiled and run, and its real output must match the output printed in the
// answer. Usage (browser console on the dev server):
//   const { answerCheck } = await import("/course_java/src/kit/selfTest.js");
//   await answerCheck(["Unit6_T"]);
export async function answerCheck(ids) {
  const { plain } = await import("./javaRunner.js");
  const { runProgram } = await import("./javaWindow.js");
  const { runnableItems } = await import("./ExamAnswer.jsx");
  const norm = (s) => plain(s || "").replace(/\r/g, "").split("\n").map((l) => l.trimEnd()).join("\n").trim();
  const out = {};
  for (const id of ids) {
    const mod = await import(/* @vite-ignore */ `${import.meta.env.BASE_URL}src/lessons/${id}.jsx?t=${Date.now()}`);
    const items = runnableItems(mod.ANSWERS || []);
    const bad = [];
    for (const it of items) {
      const r = await runProgram(it.src, { timeoutMs: it.gui ? 20000 : 8000, gui: it.gui });
      const got = norm(r.stdout);
      if (r.error || r.compileErrors?.length || got !== norm(it.out)) {
        bad.push({ where: it.where, expected: norm(it.out), got, error: r.error, compile: (r.compileErrors || []).slice(0, 2) });
      }
    }
    out[id] = { programs: items.length, bad };
  }
  return out;
}

// Editor check: the coloured code (and line numbers) must sit exactly under
// the textarea the student types in, or a click lands on the wrong line.
// Every program of the given lessons (solution and half-filled starter) and
// every lab starter (and Build it up program) is put in a real CodeEditor, at a lab width and a phone
// width, then: same height in both layers, every line the same width in the
// coloured layer as in plain text, and the layers still lined up when the
// editor is scrolled to the bottom, the far right, and both. Usage:
//   const { editorCheck } = await import("/course_java/src/kit/selfTest.js");
//   await editorCheck();                 // every lesson + the lab
//   await editorCheck(["Unit7_0"]);      // some lessons only
export async function editorCheck(ids) {
  const React = await import("react");
  const { createRoot } = await import("react-dom/client");
  const { flushSync } = await import("react-dom");
  const CodeEditor = (await import("./CodeEditor.jsx")).default;
  const base = import.meta.env.BASE_URL;
  const lessonIds = ids || Object.keys(import.meta.glob("../lessons/*.jsx")).map((p) => p.match(/(\w+)\.jsx$/)[1]);
  const programs = [];
  for (const id of lessonIds) {
    const mod = await import(/* @vite-ignore */ `${base}src/lessons/${id}.jsx`);
    for (const spec of specsOf(mod, id)) {
      if (spec.solution) programs.push([`${id}/${spec.id} solution`, spec.solution]);
      const st = starterOf(spec);
      if (st) programs.push([`${id}/${spec.id} starter`, st]);
    }
  }
  if (!ids) {
    const { STARTERS } = await import(/* @vite-ignore */ `${base}src/lab/starters.js`);
    for (const [unit, list] of Object.entries(STARTERS)) list.forEach((code, i) => programs.push([`${unit} p${i + 1} starter`, code]));
    // The lab's Build it up programs (half-filled TYPE IT, like a lesson's).
    const { BUILD_UP } = await import(/* @vite-ignore */ `${base}src/lab/buildUpPrograms.jsx`);
    for (const [unit, list] of Object.entries(BUILD_UP)) list.forEach(({ spec }) => {
      programs.push([`${unit} ${spec.id} solution`, spec.solution]);
      programs.push([`${unit} ${spec.id} starter`, starterOf(spec)]);
    });
  }

  // Where does character `index` of the coloured layer end up on screen?
  const pointIn = (root, index) => {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let left = index, node;
    while ((node = walk.nextNode())) {
      if (left <= node.length) {
        const r = document.createRange();
        r.setStart(node, Math.max(0, left - 1)); r.setEnd(node, Math.max(left, 1));
        return r.getBoundingClientRect();
      }
      left -= node.length;
    }
    return null;
  };

  const host = document.createElement("div");
  host.style.cssText = "position:fixed;left:-5000px;top:0";
  document.body.appendChild(host);
  const problems = [];
  let checked = 0;
  for (const width of [480, 300]) {
    host.style.width = `${width}px`;
    const root = createRoot(host);
    for (const [name, code] of programs) {
      flushSync(() => root.render(React.createElement(CodeEditor, { value: code, onChange() {}, minLines: 18 })));
      const ta = host.querySelector("textarea");
      const pre = host.querySelector("[data-fh-code-layer]");
      const gut = host.querySelector("[data-fh-gutter]");
      ta.scrollLeft = 0; ta.scrollTop = 0; ta.dispatchEvent(new Event("scroll"));
      const say = (msg) => problems.push(`${name} @${width}px: ${msg}`);
      checked++;
      // (A short program fills the box in both; only a taller one can differ.)
      if (Math.abs(pre.offsetHeight - ta.scrollHeight) > 1 && Math.max(pre.offsetHeight, ta.scrollHeight) > ta.offsetHeight) say(`coloured layer is ${pre.offsetHeight}px tall, typing layer ${ta.scrollHeight}px (a line is taller in one of them)`);
      // Plain text in the textarea's own font = where the caret really is.
      const plain = document.createElement("pre");
      const cs = getComputedStyle(ta);
      plain.style.cssText = "position:absolute;left:0;top:0;margin:0;white-space:pre;width:max-content";
      for (const k of ["padding", "fontFamily", "fontSize", "fontWeight", "fontStyle", "lineHeight", "letterSpacing", "tabSize", "fontVariantLigatures", "fontFeatureSettings"]) plain.style[k] = cs[k];
      plain.textContent = code + "\n";
      host.appendChild(plain);
      const lines = code.split("\n");
      let at = 0;
      const p0 = pre.getBoundingClientRect(), q0 = plain.getBoundingClientRect();
      lines.forEach((ln, i) => {
        at += ln.length;
        if (ln.length) {
          const a = pointIn(pre, at), b = pointIn(plain, at);
          if (a && b && (Math.abs((a.right - p0.left) - (b.right - q0.left)) > 1 || Math.abs((a.top - p0.top) - (b.top - q0.top)) > 1))
            say(`line ${i + 1} drifts by ${(a.right - p0.left - (b.right - q0.left)).toFixed(1)}px across, ${(a.top - p0.top - (b.top - q0.top)).toFixed(1)}px down`);
        }
        at += 1;
      });
      plain.remove();
      // Scrolled to the end: the layers must move exactly as far as the textarea.
      for (const [x, y] of [[0, 1e6], [1e6, 0], [1e6, 1e6]]) {
        ta.scrollLeft = x; ta.scrollTop = y;
        ta.dispatchEvent(new Event("scroll"));
        const t = ta.getBoundingClientRect(), r = pre.getBoundingClientRect(), g = gut.getBoundingClientRect();
        // Where the text is drawn = the box, minus any scrolling of the layer itself.
        const dx = (r.left - pre.scrollLeft - t.left) + ta.scrollLeft, dy = (r.top - pre.scrollTop - t.top) + ta.scrollTop, gy = (g.top - gut.scrollTop - t.top) + ta.scrollTop;
        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5 || Math.abs(gy) > 0.5) say(`scrolled to ${ta.scrollLeft}, ${ta.scrollTop}: coloured layer off by ${dx.toFixed(1)}, ${dy.toFixed(1)}px; line numbers off by ${gy.toFixed(1)}px`);
      }
    }
    root.unmount();
  }
  host.remove();
  return { programs: programs.length, checked, problems: problems.length, list: problems.slice(0, 40) };
}
