// ── Lab self-test (author only, from the browser console on the dev server) ──
//   const L = await import("/course_java/src/lab/labSelfTest.js");
//   await L.labSelfTest("LabExp3");          // one experiment
//   await L.labSelfTest();                   // all ten
//   await L.labRenderCheck();                // mount every page, open every tab
// For every program: the model solution must PASS, the half-filled starter must
// FAIL, and starters.js must match solutions.js (run tools/buildStarters.mjs if not).
// Also lists any typed line that breaks CLAUDE.md's type-friendly character rules.

import { gradeLab } from "./labRun.js";
import { EXPERIMENTS, LAB_IDS } from "./experiments.js";
import { STARTERS } from "./starters.js";
import { SOLUTIONS } from "./solutions.js";
import { solutionText, starterText } from "./gaps.js";

const MARK = /\s*\/\/@\s?(.*)$/;

// Typed lines: plain ASCII, no decorative runs (=== *** --- ~~~), no long padding.
export function typedLineProblems(id) {
  const out = [];
  (SOLUTIONS[id] || []).forEach((src, p) => src.split("\n").forEach((l, i) => {
    if (!MARK.test(l)) return;
    const code = l.replace(MARK, "");
    if (/[^\x20-\x7E]/.test(code)) out.push(`part ${p + 1} line ${i + 1}: not plain ASCII`);
    if (/(={3,}|\*{3,}|-{3,}|~{3,})/.test(code)) out.push(`part ${p + 1} line ${i + 1}: decorative symbols`);
    if (/\S {3,}\S/.test(code.trim())) out.push(`part ${p + 1} line ${i + 1}: padded spaces`);
  }));
  return out;
}

export async function labSelfTest(only) {
  const ids = only ? [].concat(only) : LAB_IDS;
  const rows = [];
  for (const id of ids) {
    const exp = EXPERIMENTS[id];
    for (let p = 0; p < exp.parts.length; p++) {
      const part = exp.parts[p];
      const src = SOLUTIONS[id][p];
      const t0 = performance.now();
      const sol = await gradeLab(part, solutionText(src));
      const start = await gradeLab(part, STARTERS[id][p]);
      rows.push({
        id: `${id}${exp.parts.length > 1 ? `.${p + 1}` : ""}`,
        solutionPasses: sol.ok,
        starterFails: !start.ok,
        starterInSync: starterText(src) === STARTERS[id][p],
        typedLines: typedLineProblems(id).length ? typedLineProblems(id).join("; ") : "ok",
        seconds: Math.round((performance.now() - t0) / 100) / 10,
        problem: sol.ok ? "" : sol.items.filter((i) => !i.ok).map((i) => `${i.label}: ${i.msg}`).join(" | ") || sol.coach?.raw || "",
      });
    }
  }
  const bad = rows.filter((r) => !r.solutionPasses || !r.starterFails || !r.starterInSync || r.typedLines !== "ok");
  return { total: rows.length, bad: bad.length, rows };
}

// Mounts each lab page off-screen, opens every tab (the Code it tab is opened by
// marking the order solved in a throwaway copy of the saved state) and collects React errors.
export async function labRenderCheck(only) {
  const ids = only ? [].concat(only) : LAB_IDS;
  const React = await import("react");
  const { createRoot } = await import("react-dom/client");
  const out = {};
  for (const id of ids) {
    const key = `fh-lab:${id}`;
    const keep = localStorage.getItem(key);
    const errs = [];
    const oe = console.error;
    console.error = (...a) => errs.push(String(a[0]).slice(0, 200));
    const div = document.createElement("div");
    document.body.appendChild(div);
    try {
      localStorage.setItem(key, JSON.stringify({ ...(JSON.parse(keep || "{}")), orderSolved: true }));
      const mod = await import(/* @vite-ignore */ `${import.meta.env.BASE_URL}src/lab/${id}.jsx?t=${Date.now()}`);
      const root = createRoot(div);
      root.render(React.createElement(mod.default, { student: null, onUnitComplete() {}, challengeProgress: [] }));
      await new Promise((r) => setTimeout(r, 300));
      const seen = [];
      for (const label of ["Aim", "Algorithm", "Test the algorithm", "Code it"]) {
        const b = [...div.querySelectorAll("button")].find((x) => x.textContent.endsWith(label));
        if (b) { b.click(); await new Promise((r) => setTimeout(r, 250)); seen.push(`${label}:${div.innerText.length}`); }
      }
      out[id] = { tabs: seen.join(" "), editors: div.querySelectorAll("[data-lab-editor]").length, errs };
      root.unmount();
    } catch (e) {
      out[id] = { crash: String(e) };
    }
    if (keep === null) localStorage.removeItem(key); else localStorage.setItem(key, keep);
    console.error = oe;
    div.remove();
  }
  return out;
}
