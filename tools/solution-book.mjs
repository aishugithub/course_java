// Solution books: one PDF per module with the model solution of every program
// (Modules 1-7 and Thinking I by default). Given to students as a reference;
// mainly for those who solved programs before the site kept their own copies.
//
// Each program: its lesson, title, kind (TYPE IT, FIX IT, ...), the full task,
// the solution with the lines the student types or changes highlighted, for a
// FIX IT what was wrong (was / now), for a TRACE IT the answer, the output, and
// the hints as "How to think about it".
//
//   node tools/solution-book.mjs [--run] [--modules M4,M5] [outDir]
//
//   outDir   default: javacoursedocument/Solution Books
//   --run    first runs every program in the course's own Java engine (CheerpJ,
//            in a browser), so the printed output is the real output and every
//            solution is checked against its test. It serves a page on
//            http://localhost:5180/__solution-book (start it from the preview
//            pane: .claude/launch.json "solution-book-run"); open it and wait.
//            The outputs are kept in <outDir>/outputs.json for later builds.
//   without --run: the output printed is the test's expected output (or the
//            outputs.json of an earlier --run, when there is one).
import { createServer } from 'vite';
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const RUN = args.includes('--run');
const modArg = args.find((a, i) => args[i - 1] === '--modules');
const MODULES = modArg ? modArg.split(',') : ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M6.5', 'M7'];
const OUT = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--modules') || 'javacoursedocument/Solution Books';
const PORT = 5180;
mkdirSync(OUT, { recursive: true });

// The lesson kit reads a few browser globals as it loads.
const store = new Map();
globalThis.location ??= new URL('http://localhost/course_java/');
globalThis.window ??= globalThis;
globalThis.addEventListener ??= () => {};
globalThis.removeEventListener ??= () => {};
globalThis.document ??= { addEventListener: () => {}, removeEventListener: () => {}, createElement: () => ({ style: {} }) };
globalThis.localStorage ??= { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
globalThis.sessionStorage ??= globalThis.localStorage;

// ── With --run: a page that runs every program in the real engine and posts the results back ──
let programs = [];
let gotOutputs;
const outputsDone = new Promise((ok) => { gotOutputs = ok; });
const PAGE = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Solution book: running programs</title></head>
<body style="font-family:sans-serif;padding:24px"><h2>Solution book</h2><p id="s">Starting Java (the first time takes about 30 seconds)...</p>
<script type="module">
import { runJava, warmUp } from '/course_java/src/kit/javaRunner.js';
const s = document.getElementById('s');
const progs = await (await fetch('/__solution-book/programs.json')).json();
warmUp();
const out = {};
let i = 0;
for (const p of progs) {
  s.textContent = 'Running ' + (++i) + ' of ' + progs.length + ': ' + p.key;
  const r = await runJava(p.code, { inputs: p.inputs, timeoutMs: 20000 });
  out[p.key] = { stdout: r.stdout, error: r.error, compileErrors: r.compileErrors };
}
await fetch('/__solution-book/done', { method: 'POST', body: JSON.stringify(out) });
s.textContent = 'Done: ' + progs.length + ' programs run. The PDFs are being written.';
window.done = true;
</script></body></html>`;
const collector = {
  name: 'solution-book-runner',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      if (req.url === '/__solution-book' || req.url === '/__solution-book/') {
        res.setHeader('Content-Type', 'text/html');
        res.end(await server.transformIndexHtml(req.url, PAGE));
      } else if (req.url === '/__solution-book/programs.json') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(programs));
      } else if (req.url === '/__solution-book/done' && req.method === 'POST') {
        let body = '';
        req.on('data', (c) => { body += c; });
        req.on('end', () => { res.end('ok'); gotOutputs(JSON.parse(body)); });
      } else next();
    });
  },
};

const server = await createServer({
  plugins: [collector],
  logLevel: 'error',
  ...(RUN ? { server: { port: PORT, strictPort: true } } : { server: { middlewareMode: true }, appType: 'custom' }),
});
let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failed += 1; };

try {
  const { default: CONFIG } = await server.ssrLoadModule('/config/course.config.js');
  const PDF = await server.ssrLoadModule('/src/shell/pdf.js');
  const { starterOf } = await server.ssrLoadModule('/src/kit/typeLines.js');

  // ── Every module's lessons and programs ──
  const books = [];
  for (const id of MODULES) {
    const mod = CONFIG.modules.find((m) => m.moduleId === id);
    if (!mod) { check(false, `no module ${id} in course.config.js`); continue; }
    const units = [];
    for (const u of mod.units) {
      if (/_T$/.test(u.unitId) || u.test) continue;
      let lesson;
      try { lesson = await server.ssrLoadModule(`/src/lessons/${u.unitId}.jsx`); } catch { continue; }
      const specs = Object.values(lesson.EXERCISES || {}).filter((s) => s && s.id && (s.solution || s.code));
      if (specs.length) units.push({ ...u, specs });
    }
    books.push({ mod, units });
  }
  const keyOf = (unitId, spec) => `${unitId}:${spec.id}`;
  const all = books.flatMap((b) => b.units.flatMap((u) => u.specs.map((spec) => ({ unitId: u.unitId, spec }))));

  // ── Outputs: run them all now (--run), or an earlier run, or the tests' expected output ──
  const outFile = join(OUT, 'outputs.json');
  // Pictures of the windows of Module 13's programs (real Java): { key: { w, h, z } }, see pdf.js image().
  const winFile = join(OUT, 'windows.json');
  const windows = existsSync(winFile) ? JSON.parse(readFileSync(winFile, 'utf8')) : {};
  let outputs = existsSync(outFile) ? JSON.parse(readFileSync(outFile, 'utf8')) : {};
  if (RUN) {
    programs = all.map(({ unitId, spec }) => ({
      key: keyOf(unitId, spec),
      code: spec.kind === 'predict' ? spec.code : spec.solution,
      inputs: (spec.tests && spec.tests[0] && spec.tests[0].inputs) || spec.inputs || [],
    }));
    await server.listen();
    console.log(`Open http://localhost:${PORT}/__solution-book in the browser and wait (${programs.length} programs).`);
    outputs = { ...outputs, ...(await outputsDone) };
    writeFileSync(outFile, JSON.stringify(outputs, null, 1));
  }
  const norm = (s) => String(s || '').replace(/\r/g, '').split('\n').map((l) => l.trimEnd()).join('\n').trim();
  for (const { unitId, spec } of all) {
    const r = outputs[keyOf(unitId, spec)];
    if (!r) continue;
    const name = `${unitId} ${spec.id}`;
    if (r.error || (r.compileErrors && r.compileErrors.length)) { check(false, `${name}: ${JSON.stringify(r.error || r.compileErrors[0])}`); continue; }
    if (spec.kind === 'predict') { check(norm(r.stdout) === norm(spec.solution), `${name}: the program prints the answer`); continue; }
    const t = (spec.tests || [])[0];
    if (t && typeof t.expect === 'string') check(norm(r.stdout) === norm(t.expect), `${name}: output matches the test`);
    else if (t && t.check) { const msg = t.check(r.stdout, r, spec.solution); check(!msg, `${name}: passes its check${msg ? ' (' + msg + ')' : ''}`); }
  }

  for (const book of books) {
    PDF.unmapped.clear();
    const r = writeBook(PDF, starterOf, book, outputs, keyOf, CONFIG, windows);
    writeFileSync(join(OUT, r.fileName), r.bytes);
    check(!PDF.unmapped.size, `${r.fileName}: ${r.programs} programs, ${r.pages} pages${PDF.unmapped.size ? ', missing characters: ' + [...PDF.unmapped].join(' ') : ''}`);
  }
} finally {
  await server.close();
}
console.log(failed ? `${failed} check(s) failed` : `All solution books written to ${OUT}`);
process.exit(failed ? 1 : 0);

// ───────────────────────────── The PDF ─────────────────────────────

// Text of a JSX task or hint.
function plain(node) {
  const walk = (n) => {
    if (n == null || typeof n === 'boolean') return '';
    if (typeof n === 'string' || typeof n === 'number') return String(n);
    if (Array.isArray(n)) return n.map(walk).join('');
    if (n.props) {
      if (n.type === 'br') return '\n';
      const inner = walk(n.props.children);
      if (n.type === 'li') return '\n- ' + inner;
      if (n.type === 'p' || n.type === 'div' || n.type === 'ul' || n.type === 'ol') return '\n' + inner + '\n';
      return inner;
    }
    return '';
  };
  return walk(node).split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n');
}

// Line-by-line difference of two programs (longest common subsequence on trimmed lines).
// Returns { added: Set of 1-based solution lines, changes: [{ was: [..], now: [{ n, text }] }] }.
function diff(before, after) {
  const a = before.replace(/\r/g, '').split('\n');
  const b = after.replace(/\r/g, '').split('\n');
  const eq = (x, y) => x.trim() === y.trim();
  const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = eq(a[i], b[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const added = new Set();
  const changes = [];
  let cur = null;
  let i = 0, j = 0;
  const flush = () => { if (cur && (cur.was.length || cur.now.length)) changes.push(cur); cur = null; };
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && eq(a[i], b[j])) { flush(); i++; j++; }
    else if (j < b.length && (i >= a.length || L[i][j + 1] >= L[i + 1][j])) { cur ??= { was: [], now: [] }; if (b[j].trim()) { added.add(j + 1); cur.now.push({ n: j + 1, text: b[j].trim() }); } j++; }
    else { cur ??= { was: [], now: [] }; if (a[i].trim()) cur.was.push(a[i].trim()); i++; }
  }
  flush();
  return { added, changes };
}

function unitLabel(unitId) {
  if (/_C$/.test(unitId)) return 'The Crucible';
  return 'Lesson ' + unitId.replace(/^Unit/, '').replace('_', '.');
}

function writeBook(PDF, starterOf, { mod, units }, outputs, keyOf, CONFIG, windows = {}) {
  const { createPdf, toWin, widthOf, PAGE_W, PAGE_H, FONTS } = PDF;
  const C = { ink: '#16294A', text: '#1B2A41', slate: '#4A5568', muted: '#7A8599', bronze: '#9A6B2F', green: '#1E7B4F', red: '#B4322E', amber: '#B26A00', teal: '#127A7A', blue: '#2557A7', purple: '#6B46A8', orange: '#C05621', codeBg: '#F6F3EC', mark: '#FBE7C2', outBg: '#EEF4EE', rule: '#E2DCCD', band: '#FBF7EE', lineNo: '#A0A8B8' };
  const KINDS = { type: ['TYPE IT', C.blue], write: ['WRITE IT', C.green], fix: ['FIX IT', C.red], complete: ['COMPLETE IT', C.purple], modify: ['MODIFY IT', C.orange], make: ['MAKE IT', C.amber], predict: ['TRACE IT', C.teal] };
  const M = 46, TOP = PAGE_H - M, BOTTOM = M + 18, WIDTH = PAGE_W - 2 * M;
  const name = mod.label ? mod.label.charAt(0) + mod.label.slice(1).toLowerCase().replace(/ i$/, ' I') : 'Module ' + mod.moduleId.replace(/^M/, '');
  const footer = `Foothold Java · ${name} solution book`;
  const count = units.reduce((n, u) => n + u.specs.length, 0);

  // Laid out twice: the first time to learn each lesson's page for the contents.
  let pageOf = {};
  let pdf, page, y;
  for (let pass = 0; pass < 2; pass++) {
    const seen = {};
    pdf = createPdf({ title: `Foothold Java - ${name} solution book` });
    page = 0;
    const newPage = () => {
      pdf.addPage();
      page += 1;
      y = TOP;
      const f = toWin(`${footer} · page ${page}`);
      pdf.text(f, PAGE_W - M - widthOf(f, FONTS.text, 8), M - 6, { font: FONTS.text, size: 8, color: C.muted });
    };
    const room = (h) => { if (y - h < BOTTOM) newPage(); };
    const wrap = (s, font, size, width) => {
      const out = [];
      for (const para of toWin(s).split('\n')) {
        let line = '';
        for (const word of para.split(/ +/)) {
          const next = line ? line + ' ' + word : word;
          if (widthOf(next, font, size) <= width || !line) line = next;
          else { out.push(line); line = word; }
          while (widthOf(line, font, size) > width) {
            let cut = line.length - 1;
            while (cut > 1 && widthOf(line.slice(0, cut), font, size) > width) cut--;
            out.push(line.slice(0, cut)); line = line.slice(cut);
          }
        }
        out.push(line);
      }
      return out;
    };
    const para = (s, { font = FONTS.text, size = 10, color = C.text, indent = 0, lead = 1.38, width = WIDTH - indent } = {}) => {
      for (const line of wrap(s, font, size, width)) {
        room(size * lead);
        y -= size * lead;
        pdf.text(line, M + indent, y, { font, size, color });
      }
    };
    // A small heading kept on the same page as the first lines of what follows.
    const label = (s, color, next = '') => {
      const lines = String(next).split('\n').length;
      room(22 + 8.6 * 1.42 * Math.min(4, lines) + 6);
      y -= 4; para(s, { font: FONTS.bold, size: 8, color }); y -= 2;
    };
    // Code in a light box: line numbers, marked lines tinted, bold, with a bar.
    const code = (src, { marks = new Set(), bar = C.rule, numbers = true, bg = C.codeBg } = {}) => {
      const size = 8.6, lead = size * 1.42, gutter = numbers ? 26 : 10, pad = 6;
      const maxChars = Math.floor((WIDTH - gutter - pad * 2) / (size * 0.6));
      const lines = String(src).replace(/\r/g, '').replace(/\s+$/, '').split('\n');
      room(lead * Math.min(4, lines.length) + pad);
      y -= pad / 2;
      lines.forEach((raw, i) => {
        const marked = marks.has(i + 1);
        let rest = toWin(raw);
        let first = true;
        do {
          const piece = rest.slice(0, maxChars);
          rest = rest.slice(maxChars);
          room(lead);
          pdf.rect(M, y - lead, WIDTH, lead + 0.5, marked ? C.mark : bg);
          pdf.rect(M, y - lead, marked ? 3.2 : 2.2, lead + 0.5, marked ? C.amber : bar);
          y -= lead;
          const base = y + (lead - size) / 2 + 1.2;
          if (numbers && first) { const n = String(i + 1); pdf.text(n, M + gutter - 6 - widthOf(n, FONTS.code, 7.5), base, { font: FONTS.code, size: 7.5, color: C.lineNo }); }
          else if (numbers) pdf.text('>', M + gutter - 12, base, { font: FONTS.code, size: 7.5, color: C.lineNo });
          pdf.text(piece, M + gutter + pad - 6, base, { font: marked ? FONTS.codeBold : FONTS.code, size, color: C.text });
          first = false;
        } while (rest.length);
      });
      y -= pad;
    };

    // ── Cover: what this is, how to use it, contents ──
    newPage();
    pdf.rect(0, PAGE_H - 150, PAGE_W, 150, C.band);
    pdf.rect(0, PAGE_H - 150, PAGE_W, 1.2, C.rule);
    y -= 4;
    para(`FOOTHOLD JAVA · ${CONFIG.courseTitle.toUpperCase()}`, { font: FONTS.bold, size: 8.5, color: C.bronze });
    y -= 4;
    para(`${name} solution book`, { font: FONTS.bold, size: 20, color: C.ink, lead: 1.25 });
    para(mod.moduleTitle, { font: FONTS.bold, size: 12.5, color: C.slate, lead: 1.3 });
    para(`Model solutions for all ${count} program${count === 1 ? '' : 's'} of the module`, { size: 10, color: C.muted });
    y -= 28;
    para('How to use this book', { font: FONTS.bold, size: 12, color: C.ink });
    y -= 2;
    const how = [
      'Try each program yourself first. Open the lesson, read the task, write and run your own program. Look here when you are stuck or once you have solved it, to compare.',
      'Highlighted lines (tinted, bold, with a bar on the left) are the lines you type, add or change. In a TYPE IT they are the lines that were blank in the editor.',
      'A FIX IT shows what was wrong: the line as it was, and the line as it is now.',
      'A MAKE IT or WRITE IT has many right answers. This is one of them: yours can use other names and values and still be right, as long as it does what the task asks.',
      'A TRACE IT shows the program and the answer: exactly what Java prints.',
      'Output is what the solution prints when it runs. "How to think about it" gives the hints from the lesson.',
    ];
    for (const h of how) { para('-  ' + h, { size: 9.8, color: C.text, indent: 8, width: WIDTH - 16, lead: 1.42 }); y -= 3; }
    y -= 16;
    para('Contents', { font: FONTS.bold, size: 12, color: C.ink });
    y -= 4;
    for (const u of units) {
      room(18);
      y -= 15;
      const left = toWin(`${unitLabel(u.unitId)}   ${u.title}`);
      const right = toWin(`${u.specs.length} program${u.specs.length === 1 ? '' : 's'}   page ${pageOf[u.unitId] || '?'}`);
      const rw = widthOf(right, FONTS.text, 9.5);
      const lw = wrap(left, FONTS.text, 10, WIDTH - rw - 20)[0];
      pdf.text(lw, M, y, { font: FONTS.text, size: 10, color: C.text });
      pdf.text(right, PAGE_W - M - rw, y, { font: FONTS.text, size: 9.5, color: C.muted });
      pdf.rect(M, y - 4.5, WIDTH, 0.5, C.rule);
    }

    // ── Every lesson on its own page, every program ──
    for (const u of units) {
      newPage();
      seen[u.unitId] = page;
      pdf.rect(0, PAGE_H - 74, PAGE_W, 74, C.band);
      y -= 2;
      para(`${name.toUpperCase()} · ${unitLabel(u.unitId).toUpperCase()}`, { font: FONTS.bold, size: 8.5, color: C.bronze });
      para(u.title, { font: FONTS.bold, size: 16, color: C.ink, lead: 1.3 });
      y -= 18;
      u.specs.forEach((spec, i) => {
        const [kindName, kindColor] = KINDS[spec.kind] || KINDS.write;
        const extra = spec.optional ? '  (extra)' : '';
        y -= i ? 16 : 4;
        room(120);   // title, task and the first lines of code together
        pdf.rect(M, y - 2, WIDTH, 1, C.rule);
        y -= 4;
        // Title with the kind on the right
        const tag = toWin(kindName);
        const tw = widthOf(tag, FONTS.bold, 8.5);
        wrap(`${i + 1}. ${spec.title}${extra}`, FONTS.bold, 11.5, WIDTH - tw - 14).forEach((line, k) => {
          room(16);
          y -= 16;
          pdf.text(line, M, y, { font: FONTS.bold, size: 11.5, color: C.ink });
          if (!k) pdf.text(tag, PAGE_W - M - tw, y, { font: FONTS.bold, size: 8.5, color: kindColor });
        });
        y -= 2;
        const task = plain(spec.task);
        if (task) para(task, { size: 9.5, color: C.slate, lead: 1.42 });
        y -= 4;

        const out = outputs[keyOf(u.unitId, spec)];
        const t = (spec.tests || [])[0];
        if (spec.kind === 'predict') {
          label('THE PROGRAM', C.slate, spec.code);
          code(spec.code);
          label('ANSWER: WHAT JAVA PRINTS', C.teal, spec.solution);
          code(spec.solution, { numbers: false, bg: C.outBg, bar: C.teal });
        } else {
          const starter = starterOf(spec) || '';
          const open = spec.kind === 'make' || spec.kind === 'write';
          const d = starter.trim() ? diff(starter, spec.solution) : { added: new Set(), changes: [] };
          if (spec.kind === 'fix' && d.changes.length) {
            label('WHAT WAS WRONG', C.red, 'a\nb');
            for (const ch of d.changes) {
              if (ch.was.length) for (const w of ch.was) { para(`was:   ${w}`, { font: FONTS.code, size: 8.4, color: C.red, indent: 8, lead: 1.4 }); }
              else para('was:   (missing)', { font: FONTS.code, size: 8.4, color: C.red, indent: 8, lead: 1.4 });
              for (const nw of ch.now) para(`now:   ${nw.text}   (line ${nw.n})`, { font: FONTS.codeBold, size: 8.4, color: C.green, indent: 8, lead: 1.4 });
              y -= 3;
            }
          }
          const what = spec.kind === 'fix' ? 'THE FIXED PROGRAM' : open ? 'ONE POSSIBLE ANSWER' : 'SOLUTION';
          label(what + (d.added.size ? ' (highlighted: the lines you type or change)' : ''), C.green, spec.solution);
          code(spec.solution, { marks: d.added, bar: C.green });
          const win = windows[keyOf(u.unitId, spec)];
          if (win) {
            const k = Math.min(0.72, WIDTH / win.w, 260 / win.h), w = win.w * k, h = win.h * k;
            const bar = 14;   // the title bar is drawn here: the picture is the inside of the window
            room(h + bar + 40);
            label('THE WINDOW IT OPENS', C.slate);
            y -= h + bar + 3;
            pdf.rect(M - 0.8, y - 0.8, w + 1.6, h + bar + 1.6, C.muted);
            pdf.rect(M, y + h, w, bar, C.ink);
            pdf.text(toWin(win.title || ''), M + 6, y + h + 4, { font: FONTS.bold, size: 8, color: '#FFFFFF' });
            pdf.text('x', M + w - 11, y + h + 4.5, { font: FONTS.bold, size: 8, color: '#FFFFFF' });
            pdf.image(win, M, y, w, h);
            y -= 10;
          }
          const order = !win && spec.expectNote;   // threads: one possible order
          const shown = order ? order.sample : out && !out.error ? out.stdout : t && typeof t.expect === 'string' ? t.expect : null;
          if (shown != null && String(shown).trim()) {
            const inputs = (t && t.inputs) || [];
            label(t && t.look ? 'WHAT THE CHECKER SEES IN THE WINDOW' : order ? 'OUTPUT (one possible order)' : inputs.length ? `OUTPUT (the user types: ${inputs.join(', ')})` : 'OUTPUT', C.slate, shown);
            code(shown, { numbers: false, bg: C.outBg, bar: C.slate });
            if (order && order.note) para(plain(order.note), { size: 9.3, color: C.slate });
          }
        }
        const hints = (spec.hints || []).map(plain).filter(Boolean);
        if (hints.length) {
          label('HOW TO THINK ABOUT IT', C.bronze, hints.slice(0, 2).join('\n'));
          for (const h of hints) para('-  ' + h, { size: 9.3, color: C.text, indent: 8, width: WIDTH - 16, lead: 1.4 });
        }
      });
    }
    pageOf = seen;
  }
  const bytes = pdf.output();
  return { bytes, pages: page, programs: count, fileName: `Foothold-Java-${name.replace(/[^A-Za-z0-9.]+/g, '-')}-Solutions.pdf` };
}
