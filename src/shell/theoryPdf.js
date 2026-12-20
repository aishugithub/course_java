// ============================================================
//  THEORYPDF.JS — "Download PDF to print" on a Theory Corner (Lesson.jsx
//  header, every unit whose id ends in _T).
//
//  The whole Theory Corner as notes to print and study offline: definitions,
//  differences tables, every long answer with its three levels (3 marks,
//  key points for 5 marks, the full answer for 14 marks), programs and the
//  quiz with its answers. A front page teaches how to present a long answer:
//  numbered headings, definition first, real-life example, diagram or table,
//  program with output, conclusion, and the keywords underlined.
//
//  Content is read from the lesson's own `sections` (the pages the student
//  sees). A block is printed through its component's static `print(props)`:
//  P, KeyIdea, Note, CodeBlock (Lesson.jsx), ExamAnswers (ExamAnswer.jsx) and
//  each Theory Corner's Flashcards, DiffTable, Finder, LongAnswer, Flow.
//  Light theme; it must also read well printed in black and white, so every
//  colour has a word or a line style beside it. Loaded only on click.
// ============================================================

import { createPdf, toWin, widthOf, PAGE_W, PAGE_H, FONTS } from './pdf.js';

const C = {
  ink: '#16294A', text: '#1B2A41', slate: '#4A5568', muted: '#7A8599', bronze: '#9A6B2F',
  key: '#1E7B4F', full: '#2B5FA8', amber: '#B26A00', purple: '#6B4FA0',
  codeBg: '#F4F1EA', outBg: '#E9E6DF', rule: '#D8D1C2', band: '#FBF7EE', box: '#FFF8E6', keyBox: '#F3EFFA', white: '#FFFFFF',
};
const M = 46;                          // page margin
const TOP = PAGE_H - M;
const BOTTOM = M + 18;                 // room for the footer
const WIDTH = PAGE_W - 2 * M;
const IN = 12;                         // text indent beside a KEY / FULL bar
const { text: F1, bold: F2, code: F3, italic: F4, codeBold: F5 } = FONTS;

// ── Rich text: runs of { s, f, u } (string, font, underline) ──

// Long answers are 14 marks (final exam; 12 in the CA test, Aishu 2026-12-20). The site says 14
// too; this only catches an older "12 marks" left in a Theory Corner's text.
const to14 = (s) => String(s).replace(/\b12(?=[ -]marks?\b)/g, '14');

// `code` and **bold** inside answer strings. Bold words are the keywords:
// underlined, as the student should underline them on paper.
function md(str, { under = true } = {}) {
  return to14(str).split(/(`[^`]+`|\*\*[^*]+\*\*)/).filter(Boolean).map((s) =>
    s.startsWith('`') && s.endsWith('`') && s.length > 1 ? { s: s.slice(1, -1), f: F3 }
      : s.startsWith('**') && s.endsWith('**') && s.length > 3 ? { s: s.slice(2, -2), f: F2, u: under }
        : { s, f: F1 });
}

// JSX children (<strong>, <em>, <code>, <br/>, text) as runs.
function jsx(node, f = F1) {
  if (node == null || node === false || node === true) return [];
  if (typeof node === 'string' || typeof node === 'number') return [{ s: String(node), f }];
  if (Array.isArray(node)) return node.flatMap((n) => jsx(n, f));
  if (node.$$typeof) {
    const t = node.type;
    const kids = node.props && node.props.children;
    if (t === 'strong' || t === 'b') return jsx(kids, F2);
    if (t === 'em' || t === 'i') return jsx(kids, f === F2 ? F2 : F4);
    if (t === 'code') return jsx(kids, F3);
    if (t === 'br') return [{ s: '\n', f }];
    return jsx(kids, f);
  }
  return [];
}
const plain = (runs) => runs.map((r) => r.s).join('');

const sizeOf = (f, size) => (f === F3 || f === F5 ? size * 0.92 : size);

// Lays runs out in lines no wider than `width`: [{ pieces: [{ s, f, u, run, x, w }], w }]
function layout(runs, size, width) {
  const toks = [];
  runs.forEach((r, ri) => {
    String(r.s).split('\n').forEach((para, pi) => {
      if (pi) toks.push({ nl: true });
      for (const p of para.split(/( +)/)) {
        if (!p) continue;
        if (/^ +$/.test(p)) toks.push({ sp: true, f: r.f });
        else toks.push({ s: toWin(p), f: r.f, u: !!r.u, run: ri });
      }
    });
  });
  const lines = [];
  let cur = { pieces: [], w: 0 };
  let space = 0;
  let wordStart = 0;                   // first piece of the current word (pieces with no space between, e.g. "keyword" + ",")
  const push = () => { lines.push(cur); cur = { pieces: [], w: 0 }; space = 0; wordStart = 0; };
  for (const t of toks) {
    if (t.nl) { push(); continue; }
    if (t.sp) { if (cur.pieces.length) space = widthOf(' ', t.f === F3 ? F3 : F1, sizeOf(t.f, size)); continue; }
    let s = t.s;
    let w = widthOf(s, t.f, sizeOf(t.f, size));
    const glued = cur.pieces.length > 0 && space === 0;
    if (!glued) wordStart = cur.pieces.length;
    if (cur.pieces.length && cur.w + space + w > width) {
      if (glued && wordStart > 0) {    // carry the whole word to the next line
        const carry = cur.pieces.splice(wordStart);
        const last = cur.pieces[cur.pieces.length - 1];
        cur.w = last.x + last.w;
        push();
        const off = carry[0].x;
        carry.forEach((c) => { c.x -= off; });
        cur.pieces = carry;
        cur.w = carry[carry.length - 1].x + carry[carry.length - 1].w;
      } else push();
    }
    while (w > width && s.length > 1) {          // one word wider than the line
      let cut = s.length - 1;
      while (cut > 1 && widthOf(s.slice(0, cut), t.f, sizeOf(t.f, size)) > width - cur.w) cut--;
      cur.pieces.push({ ...t, s: s.slice(0, cut), x: cur.w, w: widthOf(s.slice(0, cut), t.f, sizeOf(t.f, size)) });
      push();
      s = s.slice(cut);
      w = widthOf(s, t.f, sizeOf(t.f, size));
    }
    const x = cur.pieces.length ? cur.w + space : 0;
    cur.pieces.push({ ...t, s, x, w });
    cur.w = x + w;
    space = 0;
  }
  if (cur.pieces.length || !lines.length) push();
  return lines;
}

// ── The page writer ──
function writer(pdf, footer) {
  let y = 0;
  let page = 0;
  let bar = null;                      // { color, dash, label, labelled }

  const newPage = () => {
    pdf.addPage();
    page += 1;
    y = TOP;
    const f = toWin(`${footer} · page ${page}`);
    pdf.text(f, PAGE_W - M - widthOf(f, F1, 8), M - 6, { font: F1, size: 8, color: C.muted });
    if (bar) bar.labelled = false;
  };
  const room = (h) => { if (y - h < BOTTOM) newPage(); };

  const drawBar = (top, h) => {
    if (!bar) return;
    if (bar.dash) for (let t = top; t > top - h; t -= 5) pdf.rect(M, Math.max(t - 3, top - h), 2.6, Math.min(3, t - (top - h)), bar.color);
    else pdf.rect(M, top - h, 2.6, h, bar.color);
    if (!bar.labelled) {
      const l = toWin(bar.label);
      pdf.text(l, M - 5 - widthOf(l, F2, 6.5), top - 8, { font: F2, size: 6.5, color: bar.color });
      bar.labelled = true;
    }
  };
  // One line of height h: (top) is the line's top edge.
  const row = (h, draw) => { room(h); const top = y; y -= h; drawBar(top, h); draw(top); };

  const drawLine = (ln, x, top, h, size, color) => {
    const base = top - h + (h - size) / 2 + size * 0.22;
    let seg = null;
    const segs = [];
    ln.pieces.forEach((p, i) => {
      pdf.text(p.s, x + p.x, base, { font: p.f, size: sizeOf(p.f, size), color: p.f === F3 ? C.ink : color });
      if (p.u) {
        const prev = ln.pieces[i - 1];
        if (seg && prev && prev.u && prev.run === p.run) seg[1] = x + p.x + p.w;
        else { seg = [x + p.x, x + p.x + p.w]; segs.push(seg); }
      } else seg = null;
    });
    for (const [a, b] of segs) pdf.line(a, base - 1.6, b, base - 1.6, { color, width: 0.6 });
  };

  const w = {
    newPage, room,
    gap(h) { y -= h; },
    get y() { return y; },
    get page() { return page; },
    atTop() { return y >= TOP - 1; },
    setBar(b) { bar = b ? { ...b, labelled: false } : null; },

    // Rich text (runs or a plain string), wrapped.
    rich(runs, { size = 10, color = C.text, indent = 0, lead = 1.42, right = 0 } = {}) {
      if (typeof runs === 'string') runs = [{ s: runs, f: F1 }];
      const h = size * lead;
      for (const ln of layout(runs, size, WIDTH - indent - right)) row(h, (top) => drawLine(ln, M + indent, top, h, size, color));
    },
    // A box with a background (and optional left rule) around rich text; kept on one page when it fits.
    box(runs, { size = 10, bg = C.box, edge, indent = 0, pad = 7, color = C.text, lead = 1.42 } = {}) {
      if (typeof runs === 'string') runs = [{ s: runs, f: F1 }];
      const inner = WIDTH - indent - pad * 2 - (edge ? 3 : 0);
      const lines = layout(runs, size, inner);
      const lh = size * lead;
      const h = lines.length * lh + pad * 2;
      if (h > TOP - BOTTOM) { w.rich(runs, { size, color, indent: indent + pad }); return; }
      room(h);
      const top = y;
      drawBar(top, h);
      pdf.rect(M + indent, top - h, WIDTH - indent, h, bg);
      if (edge) pdf.rect(M + indent, top - h, 3, h, edge);
      lines.forEach((ln, i) => drawLine(ln, M + indent + pad + (edge ? 3 : 0), top - pad - i * lh, lh, size, color));
      y = top - h;
    },
    // A heading with tags on the right.
    heading(s, { size = 11.5, color = C.ink, tag = '', tagColor = C.bronze, indent = 0 } = {}) {
      const t = toWin(tag);
      const tw = t ? widthOf(t, F2, 7) + 8 : 0;
      const lines = layout([{ s, f: F2 }], size, WIDTH - indent - tw);
      const h = size * 1.4;
      room(h * lines.length + 30);        // never a heading alone at the foot of a page
      lines.forEach((ln, i) => row(h, (top) => {
        drawLine(ln, M + indent, top, h, size, color);
        if (i === 0 && t) pdf.text(t, PAGE_W - M - widthOf(t, F2, 7), top - h + (h - size) / 2 + size * 0.3, { font: F2, size: 7, color: tagColor });
      }));
    },
    rule(color = C.rule, weight = 0.8) { room(6); y -= 3; pdf.rect(M, y, WIDTH, weight, color); y -= 3; },

    // Code in Courier on a light band; output in a darker band under it.
    code(src, { indent = 0, title, out } = {}) {
      const size = 8.6, lead = size * 1.42, pad = 6;
      const maxChars = Math.floor((WIDTH - indent - pad * 2) / (size * 0.6));
      const band = (s, bg, font = F3, color = C.text) => {
        let rest = toWin(s);
        do {
          const piece = rest.slice(0, maxChars);
          rest = rest.slice(maxChars);
          row(lead, (top) => {
            pdf.rect(M + indent, top - lead, WIDTH - indent, lead + 0.4, bg);
            pdf.text(piece, M + indent + pad, top - lead + (lead - size) / 2 + 1.4, { font, size, color });
          });
        } while (rest.length);
      };
      const lines = String(src).replace(/\r/g, '').replace(/\s+$/, '').split('\n');
      const outLines = out ? String(out).replace(/\s+$/, '').split('\n').length + 1 : 0;
      const all = lines.length + outLines + (title ? 1 : 0);
      room(lead * (all <= 34 ? all : 5) + 2);   // a short program and its output stay on one page
      y -= 2;
      if (title) band(title, C.outBg, F2, C.slate);
      lines.forEach((l) => band(l, C.codeBg));
      if (out) {
        band('OUTPUT', C.outBg, F2, C.slate);
        String(out).replace(/\s+$/, '').split('\n').forEach((l) => band(l, C.outBg, F5, C.ink));
      }
      y -= 5;
    },
    // A text diagram (tree, hierarchy) in Courier inside a dashed frame.
    pre(src, { indent = 0, title } = {}) {
      if (title) w.rich([{ s: title, f: F4 }], { size: 9, color: C.slate, indent });
      const size = 8.4, lead = size * 1.4;
      const lines = String(src).replace(/\s+$/, '').split('\n');
      room(lead * Math.min(6, lines.length) + 6);
      y -= 3;
      const x0 = M + indent, x1 = PAGE_W - M;
      let first = true;
      lines.forEach((l, i) => row(lead, (top) => {
        pdf.line(x0, top, x0, top - lead, { color: C.muted, width: 0.6, dash: [2, 2] });
        pdf.line(x1, top, x1, top - lead, { color: C.muted, width: 0.6, dash: [2, 2] });
        if (first) { pdf.line(x0, top, x1, top, { color: C.muted, width: 0.6, dash: [2, 2] }); first = false; }
        if (i === lines.length - 1) pdf.line(x0, top - lead, x1, top - lead, { color: C.muted, width: 0.6, dash: [2, 2] });
        pdf.text(toWin(l), x0 + 7, top - lead + (lead - size) / 2 + 1.4, { font: F3, size, color: C.ink });
      }));
      y -= 6;
    },
    // A table: rows of cells, each cell runs. The first row is the head (repeated on a new page).
    table(rows, { indent = 0, size = 9, head = true } = {}) {
      if (!rows.length) return;
      const n = Math.max(...rows.map((r) => r.length));
      const total = WIDTH - indent;
      const pad = 4.5;
      const natural = Array.from({ length: n }, (_, c) => Math.max(30, ...rows.map((r) => (r[c] ? widthOf(toWin(plain(r[c])), F1, size) : 0) + pad * 2 + 2)));
      let cols = natural.map(() => total / n);
      const sum = natural.reduce((a, b) => a + b, 0);
      if (sum <= total) cols = natural.map((v) => v + (total - sum) / n);
      else {
        const fair = total / n;
        const small = natural.map((v) => Math.min(v, fair));
        const left = total - small.reduce((a, b) => a + b, 0);
        const want = natural.map((v, i) => v - small[i]);
        const wsum = want.reduce((a, b) => a + b, 0) || 1;
        cols = small.map((v, i) => v + (left * want[i]) / wsum);
      }
      const lh = size * 1.36;
      const drawRow = (r, isHead) => {
        const cells = cols.map((cw, c) => layout(r[c] || [], size, cw - pad * 2));
        const h = Math.max(...cells.map((l) => l.length)) * lh + pad * 2;
        const top = y;
        let x = M + indent;
        if (isHead) pdf.rect(x, top - h, total, h, C.band);
        cells.forEach((lines, c) => {
          lines.forEach((ln, i) => drawLine(ln, x + pad, top - pad - i * lh, lh, size, isHead ? C.ink : C.text));
          pdf.line(x, top, x, top - h, { color: C.rule });
          x += cols[c];
        });
        pdf.line(x, top, x, top - h, { color: C.rule });
        pdf.line(M + indent, top, M + indent + total, top, { color: C.rule });
        pdf.line(M + indent, top - h, M + indent + total, top - h, { color: C.rule });
        drawBar(top, h);
        y = top - h;
        return h;
      };
      const heightOf = (r) => Math.max(...cols.map((cw, c) => layout(r[c] || [], size, cw - pad * 2).length)) * lh + pad * 2;
      y -= 3;
      const headRow = head ? rows[0].map((cell) => cell.map((x) => ({ ...x, f: x.f === F1 ? F2 : x.f, u: false }))) : null;
      const body = head ? rows.slice(1) : rows;
      if (headRow) { room(heightOf(headRow) + heightOf(body[0] || headRow)); drawRow(headRow, true); }
      for (const r of body) {
        const h = heightOf(r);
        if (y - h < BOTTOM) { newPage(); if (headRow) drawRow(headRow, true); }
        drawRow(r, false);
      }
      y -= 6;
    },
    // A small vector figure (flowchart) given in SVG-like units: { w, h, shapes }.
    figure(fig, { indent = 0 } = {}) {
      const s = Math.min(1, (WIDTH - indent) / fig.w, 300 / fig.h) * 0.82;
      const h = fig.h * s;
      room(h + 10);
      const top = y - 4;
      drawBar(y, h + 10);
      const X = (v) => M + indent + 10 + v * s;
      const Y = (v) => top - v * s;
      const label = (cx, cy, str, { size = 9, bold = false, color = C.text, anchor = 'middle' } = {}) => {
        const t = toWin(str);
        const tw = widthOf(t, bold ? F2 : F1, size);
        const x = anchor === 'middle' ? X(cx) - tw / 2 : X(cx);
        pdf.text(t, x, Y(cy) - size * 0.35, { font: bold ? F2 : F1, size, color });
      };
      for (const sh of fig.shapes) {
        if (sh.t === 'box') {
          pdf.poly([[X(sh.x), Y(sh.y)], [X(sh.x + sh.w), Y(sh.y)], [X(sh.x + sh.w), Y(sh.y + sh.h)], [X(sh.x), Y(sh.y + sh.h)]], { fill: C.white, stroke: C.ink, width: 0.9 });
          label(sh.x + sh.w / 2, sh.y + sh.h / 2, sh.label);
        } else if (sh.t === 'dia') {
          const { cx, cy } = sh;
          pdf.poly([[X(cx), Y(cy - 32)], [X(cx + 72), Y(cy)], [X(cx), Y(cy + 32)], [X(cx - 72), Y(cy)]], { fill: C.white, stroke: C.ink, width: 0.9 });
          label(cx, cy, sh.label);
        } else if (sh.t === 'arrow') {
          const p = sh.pts;
          for (let i = 1; i < p.length; i++) pdf.line(X(p[i - 1][0]), Y(p[i - 1][1]), X(p[i][0]), Y(p[i][1]), { color: C.slate, width: 0.9 });
          const [ax, ay] = p[p.length - 1];
          const [bx, by] = p[p.length - 2];
          const len = Math.hypot(ax - bx, ay - by) || 1;
          const ux = (ax - bx) / len, uy = (ay - by) / len;
          const a = 7;
          pdf.poly([[X(ax), Y(ay)], [X(ax - ux * a - uy * a * 0.5), Y(ay - uy * a + ux * a * 0.5)], [X(ax - ux * a + uy * a * 0.5), Y(ay - uy * a - ux * a * 0.5)]], { fill: C.slate });
        } else if (sh.t === 'text') label(sh.x, sh.y, sh.s, { size: sh.size || 8.5, bold: sh.bold, color: sh.bold ? C.ink : C.slate, anchor: sh.anchor || 'start' });
      }
      y = top - h - 6;
    },
  };
  return w;
}

// ── How each long-answer part earns marks (tags on the right of its heading) ──
function partTags(p, i, n) {
  const items = [...(p.core || []), ...(p.more || [])];
  const strs = items.filter((x) => typeof x === 'string').join(' ');
  const h = p.h || '';
  const tags = [];
  if (/conclusion/i.test(h)) tags.push('CONCLUSION');
  else if (i === 0 || /introduction|definition|what is|meaning/i.test(h)) tags.push('DEFINITION');
  if (/advantage|benefit|why use|need for/i.test(h)) tags.push('ADVANTAGES');
  if (/types|kinds/i.test(h)) tags.push('TYPES');
  if (/rule|mistake|points to remember/i.test(h)) tags.push('RULES');
  if (items.some((x) => x && x.code && x.out)) tags.push('PROGRAM + OUTPUT');
  else if (items.some((x) => x && x.code)) tags.push('CODE');
  if (items.some((x) => x && (x.pre || x.figure || x.$$typeof))) tags.push('DIAGRAM');
  if (items.some((x) => x && x.table)) tags.push('TABLE');
  if (/real-life|real life|analogy|for example|e\.g\./i.test(strs) && !tags.includes('PROGRAM + OUTPUT')) tags.push('EXAMPLE');
  if (i === n - 1 && !tags.includes('CONCLUSION') && /conclu|summary/i.test(h)) tags.push('CONCLUSION');
  return [...new Set(tags)].slice(0, 3);
}

// The question's command word and how to answer it.
function commandAdvice(q) {
  const s = String(q || '');
  if (/^\s*(differentiate|distinguish|compare)|\bvs\.?\b|difference/i.test(s)) return ['Differentiate', 'a two-column table; every row compares the SAME aspect; finish with an example row and one line of conclusion.'];
  if (/^\s*list and explain/i.test(s)) return ['List and explain', 'name every item as a numbered heading, then 2 to 3 lines on each: what it means, how Java does it, an example.'];
  if (/^\s*(explain|describe|discuss|illustrate)/i.test(s)) return ['Explain', 'definition first, then one numbered heading per idea, a real-life example, a diagram or table, a program with its output, and a conclusion.'];
  if (/^\s*(define|what is|what are)/i.test(s)) return ['Define', 'the definition in one sentence with the keywords, then an example.'];
  if (/^\s*write/i.test(s)) return ['Write', 'the key idea as a comment, the program, then its output in a box.'];
  return null;
}

// Every bold keyword in an answer, in order, once.
function keywordsOf(a) {
  const seen = new Map();
  const add = (str) => { for (const m of String(str).matchAll(/\*\*([^*]+)\*\*/g)) { const k = m[1].trim(); if (!seen.has(k.toLowerCase())) seen.set(k.toLowerCase(), k); } };
  for (const p of a.parts || []) for (const it of [...(p.core || []), ...(p.more || [])]) {
    if (typeof it === 'string') add(it);
    else if (it && it.table) it.table.forEach((r) => r.forEach(add));
  }
  return [...seen.values()];
}

// ── Printing the blocks ──

// One answer item (string, code, table, pre, figure or a JSX element with print()).
function printItem(w, it, indent) {
  if (it == null) return;
  if (typeof it === 'string') { w.rich(md(it), { indent, size: 9.8 }); w.gap(1.5); return; }
  if (it.$$typeof) {
    const pr = it.type && it.type.print ? it.type.print(it.props || {}) : null;
    if (pr && pr.figure) w.figure(pr.figure, { indent });
    else if (pr && pr.pre) w.pre(pr.pre, { indent, title: pr.title });
    else w.rich(jsx(it.props && it.props.children), { indent, size: 9.8 });
    return;
  }
  if (it.code) { w.code(it.code, { indent, out: it.out }); return; }
  if (it.table) { w.table(it.table.map((r) => r.map((c) => md(c))), { indent }); return; }
  if (it.pre) { w.pre(it.pre, { indent, title: it.title }); return; }
}

function printAnswer(w, a, num, state) {
  if (w.y < TOP - 230) w.newPage();     // each long answer starts on a fresh page (unless only a section heading is above)
  else if (!w.atTop()) w.gap(8);
  const parts = a.parts || [];
  w.rich([{ s: `LONG ANSWER ${num}${a.source ? '  ·  ' + a.source : ''}${a.marks ? '  ·  ' + to14(a.marks) : ''}`, f: F2 }], { size: 7.5, color: C.bronze });
  w.gap(2);
  w.box([{ s: a.q, f: F2 }], { size: 12.5, bg: C.box, edge: C.amber, pad: 8, color: C.ink, lead: 1.3 });
  const adv = commandAdvice(a.q);
  if (adv) { w.gap(3); w.rich([{ s: `How to present it (command word "${adv[0]}"): `, f: F2 }, { s: adv[1], f: F1 }], { size: 9, color: C.slate }); }

  // The plan: the headings to write, with what each one earns.
  w.gap(6);
  w.rich([{ s: 'ANSWER PLAN: write these as numbered, underlined headings', f: F2 }], { size: 8.5, color: C.ink });
  parts.forEach((p, i) => {
    const tags = partTags(p, i, parts.length);
    w.rich([
      { s: `${i + 1}. ${p.h}`, f: F1 },
      ...(tags.length ? [{ s: `   [${tags.join(', ')}]`, f: F1 }] : []),
      ...(p.full ? [{ s: '   14 marks only', f: F4 }] : []),
    ], { size: 9, indent: 10, color: C.text, lead: 1.35 });
  });
  w.rich('For 5 marks (about 1 page): the KEY lines of every part. For 14 marks (3 to 4 pages): every part, KEY and FULL lines, with the diagram or table and the program with its output.', { size: 8.5, color: C.slate, indent: 10 });

  const kw = keywordsOf(a);
  if (state) state.keywords += kw.length;
  if (kw.length) {
    w.gap(5);
    w.rich([{ s: 'KEYWORDS TO UNDERLINE: ', f: F2 }, ...kw.flatMap((k, i) => [...(i ? [{ s: ',  ', f: F1 }] : []), { s: k, f: F2, u: true }])], { size: 9, color: C.ink });
  }

  if (a.three) {
    w.gap(7);
    w.box([{ s: 'IF IT COMES FOR 3 MARKS, WRITE ONLY THIS:  ', f: F2 }, ...md(a.three)], { size: 9.6, bg: C.band, pad: 7 });
  }

  parts.forEach((p, i) => {
    w.gap(i ? 7 : 9);
    const tags = partTags(p, i, parts.length);
    w.heading(`${i + 1}. ${p.h}`, { size: 11, tag: [p.full ? '14 MARKS ONLY' : '', ...tags].filter(Boolean).join('  ·  ') });
    if (p.core && p.core.length) {
      w.setBar(p.full ? { color: C.full, dash: true, label: 'FULL' } : { color: C.key, label: 'KEY' });
      p.core.forEach((it) => printItem(w, it, IN));
      if (!p.full) w.setBar(null);
    }
    if (p.more && p.more.length) {
      if (!p.full || !(p.core && p.core.length)) { w.gap(2); w.setBar({ color: C.full, dash: true, label: 'FULL' }); }
      p.more.forEach((it) => printItem(w, it, IN));
      w.setBar(null);
    }
  });

  if (a.check) {
    w.gap(8);
    w.box([{ s: "EXAMINER'S CHECKLIST.  ", f: F2 }, { s: 'Key points: ', f: F2 }, ...md(a.check.short, { under: false }),
      ...(a.check.full ? [{ s: '   Full answer adds: ', f: F2 }, ...md(a.check.full, { under: false })] : [])], { size: 9.2, bg: '#EEF6F1', edge: C.key });
  }
}

// Flashcards: [term, colour, definition, example | where, code?]
function printCards(w, cards) {
  cards.forEach(([term, , def, extra, code]) => {
    w.room(40);
    w.rich([{ s: term, f: F2, u: true }], { size: 10.5, color: C.ink });
    w.rich(def, { size: 9.8, indent: 10 });
    if (extra) w.rich([{ s: code ? 'Example: ' : 'Where: ', f: F4 }, { s: extra, f: F1 }], { size: 9, indent: 10, color: C.slate });
    if (code) w.rich([{ s: code, f: F3 }], { size: 9, indent: 10 });
    w.gap(5);
  });
}

// Differences: { key: { a, b, rows: [[text, 'a' | 'b'], ...] } }
function printDiffs(w, diffs) {
  Object.values(diffs).forEach((d) => {
    const A = d.rows.filter(([, s]) => s === 'a').map(([t]) => t);
    const B = d.rows.filter(([, s]) => s === 'b').map(([t]) => t);
    w.gap(4);
    w.heading(`${d.a}  vs  ${d.b}`, { size: 10.5 });
    const rows = [[[{ s: d.a, f: F1 }], [{ s: d.b, f: F1 }]]];
    for (let i = 0; i < Math.max(A.length, B.length); i++) rows.push([[{ s: A[i] || '', f: F1 }], [{ s: B[i] || '', f: F1 }]]);
    w.table(rows);
  });
}

// Program questions: [question, key idea, where]
function printPrograms(w, qb) {
  w.table([
    [[{ s: 'Program', f: F1 }], [{ s: 'Key idea that cracks it', f: F1 }], [{ s: 'Practised in', f: F1 }]],
    ...qb.map(([q, how, where]) => [[{ s: q, f: F2 }], [{ s: how, f: F3 }], [{ s: where || '', f: F1 }]]),
  ]);
}

function printBlock(w, b, state) {
  if (b == null || typeof b !== 'object') { if (typeof b === 'string') w.rich(b); return; }
  if (!b.$$typeof) return;                             // an exercise spec: none in Theory Corners
  const pr = b.type && b.type.print ? b.type.print(b.props || {}) : null;
  if (!pr) { const r = jsx(b.props && b.props.children); if (plain(r).trim()) { w.rich(r, { size: 10 }); w.gap(5); } return; }
  if (pr.text) { w.rich(jsx(pr.text), { size: 10, color: C.slate }); w.gap(5); }
  if (pr.keyIdea) { w.gap(3); w.box([{ s: `${pr.title || 'Key idea'}: `, f: F2 }, ...jsx(pr.keyIdea)], { size: 9.6, bg: C.keyBox, edge: C.purple }); w.gap(5); }
  if (pr.note) { w.gap(3); w.box([{ s: 'Note: ', f: F2 }, ...jsx(pr.note)], { size: 9.6, bg: C.box }); w.gap(5); }
  if (pr.code) { w.code(pr.code, { title: pr.title }); }
  if (pr.cards) printCards(w, pr.cards);
  if (pr.diffs) printDiffs(w, pr.diffs);
  if (pr.programs) printPrograms(w, pr.programs);
  if (pr.answers) pr.answers.forEach((a) => { state.answers += 1; printAnswer(w, a, state.answers, state); });
  if (pr.figure) w.figure(pr.figure);
}

// ── The front page: how to read these notes and how to write a long answer ──
function guide(w) {
  w.heading('How to read these notes', { size: 13 });
  const legend = (label, color, dash, text) => {
    w.setBar({ color, dash, label });
    w.rich(text, { indent: IN, size: 9.6 });
    w.setBar(null);
    w.gap(4);
  };
  legend('KEY', C.key, false, [{ s: 'Solid bar, KEY: ', f: F2 }, { s: 'the key points. Always write these. For a 5-mark question (about 1 page) these lines are the whole answer.', f: F1 }]);
  legend('FULL', C.full, true, [{ s: 'Broken bar, FULL: ', f: F2 }, { s: 'add these for a 14-mark question (3 to 4 pages): the extra examples, diagrams, tables and programs.', f: F1 }]);
  w.rich([{ s: '3-mark box: ', f: F2 }, { s: 'the two or three lines to write when the question carries 3 marks.', f: F1 }], { size: 9.6, indent: IN });
  w.rich([{ s: 'Underlined bold words ', f: F2 }, { s: 'are the ', f: F1 }, { s: 'keywords', f: F2, u: true }, { s: '. Examiners look for them first: underline the same words in your answer.', f: F1 }], { size: 9.6, indent: IN });
  w.rich([{ s: 'Tags on the right of a heading ', f: F2 }, { s: '(DEFINITION, EXAMPLE, DIAGRAM, TABLE, PROGRAM + OUTPUT, CONCLUSION) say what that part of the answer is doing for your marks.', f: F1 }], { size: 9.6, indent: IN });

  w.newPage();
  w.heading('How to present a long answer (14 marks)', { size: 14.5 });
  w.rule(C.bronze);
  w.gap(2);
  w.rich('The same question can come for 3, 5 or 14 marks. Write as much as the marks ask for. (In the continuous assessment test the long answer carries 12 marks: write it the same way.)', { size: 9.6, color: C.slate });
  w.table([
    [[{ s: 'Marks', f: F1 }], [{ s: 'How much', f: F1 }], [{ s: 'What to write', f: F1 }]],
    [[{ s: '3 marks', f: F2 }], [{ s: '2 to 3 lines', f: F1 }], [{ s: 'The 3-mark box: the definition with its keywords, and one example or one fact.', f: F1 }]],
    [[{ s: '5 marks', f: F2 }], [{ s: 'about 1 page', f: F1 }], [{ s: 'The definition, then the KEY lines of every part under numbered headings, and one short example or program.', f: F1 }]],
    [[{ s: '14 marks', f: F2 }], [{ s: '3 to 4 pages', f: F1 }], [{ s: 'Every part with its KEY and FULL lines: real-life example, diagram or table, a program with its output, advantages or rules, and a conclusion.', f: F1 }]],
  ]);
  w.gap(6);
  w.rich([{ s: 'Step by step', f: F2 }], { size: 10.5, color: C.ink });
  const steps = [
    ['Read the command word.', ' "Explain", "List and explain", "Differentiate", "with an example", "with a program": each asks for a different shape. Every long answer in these notes says which shape it needs.'],
    ['Plan for one minute.', ' Write the headings of the ANSWER PLAN in pencil. A plan stops you forgetting a part halfway through.'],
    ['Start with the definition.', ' Two or three lines that use the keywords. The first lines are read most carefully.'],
    ['One numbered heading per idea.', ' 1. Definition, 2. Types, 3. Example program ... Underline every heading. An examiner gives marks part by part, so make each part easy to find.'],
    ['Give a real-life example', ' under the definition (a house plan for a class, a locker row for an array). It shows you understood, not memorised.'],
    ['Draw a diagram or a table', ' with a pencil and a ruler, and label it. Differences are always a two-column table.'],
    ['Write a small program and its output.', ' Put the key idea as a comment above it and the output in a box below. A slip in the code still earns marks when the idea is clear.'],
    ['Underline the keywords.', ' One neat line under each key term, never under whole sentences.'],
    ['End with a conclusion', ' of one or two lines that answers the question again in short.'],
  ];
  steps.forEach(([b, t], i) => w.rich([{ s: `${i + 1}. `, f: F2 }, { s: b, f: F2 }, { s: t, f: F1 }], { size: 9.6, indent: 6, lead: 1.4 }));

  w.gap(8);
  w.rich([{ s: 'What a well-presented answer looks like on paper', f: F2 }], { size: 9.6, color: C.ink });
  w.pre([
    '1. Definition                                <- numbered, underlined heading',
    '   A constructor is a special method that     <- definition first,',
    '   has the same name as the class ...            keywords underlined',
    '   Example: setting up a new phone before    <- real-life example',
    '   first use.',
    '2. Types of constructors                     <- one heading per idea',
    '   +---------------------+----------------+   <- diagram or table,',
    '   | Default             | Parameterised  |      drawn with a ruler',
    '   +---------------------+----------------+',
    '3. Example program                           <- key idea as a comment,',
    '   // constructor runs on new                   program, then',
    '   class Student { ... }                        output in a box',
    '   Output: | Asha 18 |',
    '4. Conclusion                                <- one or two lines',
  ].join('\n'));
  w.rich('The same shape works for a 5-mark question: keep the headings, write only the KEY lines, and give one short example.', { size: 9, color: C.slate });
}

function printQuiz(w, quiz) {
  if (!quiz || !quiz.length) return;
  if (!w.atTop()) w.newPage();
  w.heading('Check yourself', { size: 14 });
  w.rule(C.bronze);
  quiz.forEach((q, i) => {
    w.gap(5);
    w.room(60);
    w.rich([{ s: `${i + 1}. `, f: F2 }, { s: q.q, f: F2 }], { size: 10 });
    (q.options || []).forEach((o, j) => w.rich(`${'ABCDEFG'[j]})  ${o}`, { size: 9.6, indent: 14 }));
  });
  w.gap(12);
  w.heading('Answers', { size: 11 });
  quiz.forEach((q, i) => w.rich([{ s: `${i + 1}. ${'ABCDEFG'[q.answer]}  `, f: F2 }, { s: q.explain || '', f: F1 }], { size: 9.2, color: C.slate }));
}

// Builds the PDF. Resolves to { fileName, bytes, pages }; starts the download unless { download: false }.
// crumb: "MODULE 8 › THEORY CORNER"; sections: the lesson's visible sections.
export async function downloadTheoryPdf({ crumb = '', title = 'Theory Corner', sections = [], quiz = [], who = '' } = {}, { download = true } = {}) {
  const moduleName = (crumb.split('›')[0] || '').trim().replace(/^MODULE/i, 'Module');
  const pdf = createPdf({ title: `Foothold Java - ${moduleName ? moduleName + ' - ' : ''}${title}` });
  const w = writer(pdf, `Foothold Java · ${moduleName ? moduleName + ' · ' : ''}Theory Corner${who ? ' · ' + who : ''}`);

  // Cover band
  w.newPage();
  pdf.rect(0, PAGE_H - 128, PAGE_W, 128, C.band);
  pdf.rect(0, PAGE_H - 128, PAGE_W, 1.2, C.rule);
  w.gap(4);
  w.rich([{ s: `FOOTHOLD JAVA · ${moduleName.toUpperCase()} · THEORY CORNER`, f: F2 }], { size: 8.5, color: C.bronze });
  w.gap(3);
  w.rich([{ s: title.replace(/^Theory Corner:\s*/, ''), f: F2 }], { size: 19, color: C.ink, lead: 1.25 });
  w.rich('Notes to print and study offline: definitions, differences, long answers with their 3, 5 and 14-mark versions, and the programs to practise.', { size: 9.8, color: C.slate });
  w.gap(24);
  w.rich([{ s: 'In these notes', f: F2 }], { size: 10, color: C.ink });
  sections.forEach((s, i) => w.rich([{ s: `${i + 1}. ${s.label}`, f: F2 }, { s: s.title ? `  ${s.title}` : '', f: F1 }], { size: 9.6, indent: 8, lead: 1.4 }));
  if (quiz.length) w.rich([{ s: `${sections.length + 1}. Check yourself`, f: F2 }, { s: '  the quiz, with answers', f: F1 }], { size: 9.6, indent: 8 });
  w.gap(14);
  guide(w);

  // Sections
  const state = { answers: 0, keywords: 0 };
  for (const s of sections) {
    w.newPage();
    if (s.kicker) w.rich([{ s: s.kicker, f: F2 }], { size: 8, color: C.bronze });
    w.heading(`${s.label}${s.title ? ': ' + s.title : ''}`, { size: 14.5 });
    w.rule(C.bronze);
    w.gap(4);
    for (const b of s.blocks || []) printBlock(w, b, state);
  }
  printQuiz(w, quiz);

  const bytes = pdf.output();
  const fileName = `Foothold-Java-${(moduleName || 'Module').replace(/[^A-Za-z0-9.]+/g, '-')}-Theory-Corner.pdf`;
  if (download) {
    const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  return { fileName, bytes, pages: pdf.pageCount, answers: state.answers, keywords: state.keywords };
}
