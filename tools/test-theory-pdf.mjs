// Theory Corner PDFs (src/shell/theoryPdf.js): builds the notes PDF of every
// Theory Corner (src/lessons/Unit*_T.jsx) through Vite, checks that each one
// has every long answer and no character printed as "?", and writes them to
// a folder to look at.
//
//   node tools/test-theory-pdf.mjs [outDir]      (default: foothold-theory-pdf in the system temp folder)
import { createServer } from 'vite';
import { mkdirSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

// The lesson kit reads a few browser globals as it loads.
const store = new Map();
globalThis.location ??= new URL('http://localhost/course_java/');
globalThis.window ??= globalThis;
globalThis.addEventListener ??= () => {};
globalThis.removeEventListener ??= () => {};
globalThis.document ??= { addEventListener: () => {}, removeEventListener: () => {}, createElement: () => ({ style: {} }) };
globalThis.localStorage ??= { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
globalThis.sessionStorage ??= globalThis.localStorage;

const out = process.argv[2] || join(tmpdir(), 'foothold-theory-pdf');
mkdirSync(out, { recursive: true });
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failed += 1; };
try {
  const { downloadTheoryPdf } = await server.ssrLoadModule('/src/shell/theoryPdf.js');
  const { unmapped } = await server.ssrLoadModule('/src/shell/pdf.js');
  const units = readdirSync('src/lessons').filter((f) => /^Unit\d+_T\.jsx$/.test(f)).sort((a, b) => parseInt(a.slice(4)) - parseInt(b.slice(4)));
  for (const f of units) {
    const mod = await server.ssrLoadModule(`/src/lessons/${f}`);
    const { crumb, title, sections, quiz } = mod.default({}).props;
    unmapped.clear();
    const r = await downloadTheoryPdf({ crumb, title, sections, quiz }, { download: false });
    writeFileSync(join(out, r.fileName), r.bytes);
    const answers = (mod.ANSWERS || []).length;
    const printed = r.answers;
    check(r.pages > 2, `${f}: ${r.pages} pages, ${r.fileName}`);
    check(printed >= answers, `${f}: ${printed} long answers printed (ANSWERS has ${answers})`);
    check(!unmapped.size, `${f}: every character printable${unmapped.size ? ' (missing: ' + [...unmapped].map((c) => c + ' U+' + c.codePointAt(0).toString(16)).join(', ') + ')' : ''}`);
    check(r.keywords > 0 || !answers, `${f}: ${r.keywords} keywords to underline`);
  }
} finally {
  await server.close();
}
console.log(failed ? `${failed} check(s) failed` : 'All Theory Corner PDFs built.');
process.exit(failed ? 1 : 0);
