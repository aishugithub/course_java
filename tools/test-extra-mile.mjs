// The Extra Mile (src/extra/): the list, the pages and the notes fit together.
//   node tools/test-extra-mile.mjs
import { createServer } from 'vite';
import fs from 'node:fs';
globalThis.location ??= new URL('http://localhost/course_java/');
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
let failed = 0, passed = 0;
const check = (ok, msg) => { if (ok) passed += 1; else { failed += 1; console.log(`FAIL ${msg}`); } };
try {
  const { EXTRA_MILES } = await server.ssrLoadModule('/src/extra/miles.js');
  const { EXTRA_SECTIONS } = await server.ssrLoadModule('/src/extra/sections.jsx');
  const { EXTRA_NOTES } = await server.ssrLoadModule('/src/extra/notes.jsx');
  const { starterOf } = await server.ssrLoadModule('/src/kit/typeLines.js');
  const cfg = (await server.ssrLoadModule('/config/course.config.js')).default;
  const unitIds = new Set(cfg.modules.flatMap((m) => m.units.map((u) => u.unitId)));
  check(String(Object.keys(EXTRA_MILES).sort()) === String(Object.keys(EXTRA_SECTIONS).sort()), 'miles.js and sections.jsx list the same lessons');
  for (const m of cfg.modules.filter((x) => !x.hidden && !x.labRecord && !x.units.every((u) => u.test)))
    check(m.units.some((u) => EXTRA_MILES[u.unitId]), `${m.moduleId} has an Extra Mile page`);
  for (const [id, p] of Object.entries(EXTRA_SECTIONS)) {
    const s = p.spec, src = fs.readFileSync(`src/lessons/${id}.jsx`, 'utf8');
    check(unitIds.has(id), `${id} is in the config`);
    check(s.id === EXTRA_MILES[id]?.id && /^xm[A-Za-z]+$/.test(s.id), `${id}: the program's id is the one in miles.js`);
    check(!src.includes(`"${s.id}"`), `${id}: no lesson program uses the same id`);
    check(JSON.stringify(s.task).includes('The question:'), `${id}: the task opens with the question`);
    check(p.text?.length && p.idea && s.title && s.hints?.length, `${id}: text, idea, title and hints are there`);
    for (const t of [s.solution, s.code || '', starterOf(s)]) check(/^[\x20-\x7E\n]*$/.test(t), `${id}: typed code is plain ASCII`);
    check(s.kind === 'predict' || starterOf(s) !== s.solution, `${id}: the starter is not the solution`);
  }
  for (const [id, n] of Object.entries(EXTRA_NOTES)) {
    check(unitIds.has(id), `${id} is in the config`);
    const pages = (fs.readFileSync(`src/lessons/${id}.jsx`, 'utf8').match(/\blabel:\s*"(?:[^"\\]|\\.)*",\s*kicker:/g) || []).length;
    check(n.title && n.body && n.page >= 1 && n.page <= pages, `${id}: the note is on page ${n.page} of ${pages}`);
  }
  console.log(`${passed} passed, ${failed} failed (${Object.keys(EXTRA_MILES).length} pages, ${Object.keys(EXTRA_NOTES).length} notes)`);
} finally { await server.close(); }
process.exit(failed ? 1 : 0);
