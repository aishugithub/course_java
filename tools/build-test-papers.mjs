// ============================================================
//  Makes TestPapers.gs, the file with the questions and answers of the class tests that
//  the teacher pastes into Apps Script (Tests.gs marks them there).
//
//    node tools/build-test-papers.mjs C:\path\to\private\folder
//
//  The private folder holds lessons/Unit<Id>.jsx, one file per test, each with
//    const quiz = [ { part?, q, code?, options, answer, explain }, ... ];
//  TestPapers.gs is written into its folder "Paste into Apps Script". It must never be in this public
//  repository: the tool refuses a folder inside it. Nothing of a question is printed.
// ============================================================
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import COURSE_CONFIG from "../config/course.config.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.resolve(process.argv[2] || "");
const inside = path.relative(ROOT, dir);
if (!process.argv[2] || !inside || (!inside.startsWith("..") && !path.isAbsolute(inside))) {
  console.error("Give the private folder with the tests. It must be outside this repository.");
  process.exit(1);
}

const papers = {}, problems = [];
for (const m of COURSE_CONFIG.modules) for (const u of m.units) {
  if (!u.server) continue;
  const file = path.join(dir, "lessons", u.unitId + ".jsx");
  if (!fs.existsSync(file)) { problems.push(`${u.unitId}: no file ${file}`); continue; }
  const found = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n").match(/^const quiz\s*=\s*(\[[\s\S]*?\n\]);/m);
  if (!found) { problems.push(`${u.unitId}: no "const quiz = [ ... ];"`); continue; }
  const quiz = JSON.parse(JSON.stringify(vm.runInNewContext("(" + found[1] + ")")));
  const bad = (i, what) => problems.push(`${u.unitId} question ${i + 1}: ${what}`);
  quiz.forEach((q, i) => {
    if (!q.q || !q.explain) bad(i, "no question or no explanation");
    if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 6 || q.options.some((o) => typeof o !== "string")) bad(i, "needs 2 to 6 options, each a text");
    else if (!Number.isInteger(q.answer) || !q.options[q.answer]) bad(i, "the answer is not one of the options");
    else if (new Set(q.options).size !== q.options.length) bad(i, "two options are the same");
  });
  if (quiz.length !== u.server.questions) problems.push(`${u.unitId}: ${quiz.length} questions, but the course list says ${u.server.questions}`);
  for (const [part, n] of Object.entries(u.server.parts || {})) {
    const have = quiz.filter((q) => q.part === part).length;
    if (have !== n) problems.push(`${u.unitId}: ${have} ${part} questions, but the course list says ${n}`);
  }
  papers[u.unitId] = { module: m.moduleId, minutes: u.server.minutes, questions: quiz.map(({ part, q, code, options, answer, explain }) => ({ ...(part ? { part } : {}), q, ...(code ? { code } : {}), options, answer, explain })) };
}
if (problems.length) { console.error("Not written:\n  " + problems.join("\n  ")); process.exit(1); }

const out = path.join(dir, "Paste into Apps Script", "TestPapers.gs");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, `// ============================================================
//  TESTPAPERS.GS: PRIVATE. The questions and ANSWERS of the class tests.
//  Paste it into the course Sheet's Apps Script, in a script file named TestPapers.
//  Never put it on GitHub, in Classroom or in a chat.
//  Made by tools/build-test-papers.mjs from the files in lessons/. To change a
//  question, change it there, run the tool again and paste this whole file again.
//  Do not add or remove questions of a test that a class has begun.
// ============================================================
const TEST_PAPERS = {
${Object.entries(papers).map(([id, p]) => `  ${JSON.stringify(id)}: { module: ${JSON.stringify(p.module)}, minutes: ${p.minutes}, questions: [\n${p.questions.map((q) => "    " + JSON.stringify(q)).join(",\n")}\n  ] }`).join(",\n")}
};
`);
console.log(`Written: ${out}`);
for (const [id, p] of Object.entries(papers)) console.log(`  ${id}: ${p.questions.length} questions, ${p.minutes} minutes`);
