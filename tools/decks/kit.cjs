// Shared look and helpers for the unit decks (same style as the Unit II deck).
// A deck script gives: programs (run by run-programs.cjs), and build(kit) which draws the slides.
// Two versions come from ONE script: F(own, teachers) picks the text. The teachers' copy never mentions Foothold.
const path = require("path");
const C = { blue: "2765B4", teal: "2EB7C4", purple: "8168B8", yellow: "F5B737", coral: "EF7060", green: "4DA075",
  navy: "142342", bg: "F2F7FC", white: "FFFFFF", code: "1E293B", codeText: "E2E8F0", hl: "FCD34D", bad: "FCA5A5",
  comment: "94A3B8", text: "283344", grey: "627084", outBg: "E6F4F1", outLine: "2A9D8F", errBg: "FDECEA", errLine: "C0392B", rule: "D5DFEC" };
const FONT = "Aptos", MONO = "Consolas";
const CH = 0.55 / 72, LH = 1.2 / 72; // Consolas: inches per character / per line, for 1 pt

// Marks at the end of a source line: "//!" = highlight, "//x" = wrong line. "//---" on its own line splits a program into parts.
const clean = (src) => src.split("\n").filter((l) => l.trim() !== "//---").map((l) => l.replace(/\s*\/\/[!x]$/, "")).join("\n");
const parts = (src) => src.split(/\n\/\/---\n/);

function makeKit(pptxgen, { teachers, footer }) {
  const warnings = [];
  const F = (own, other) => (teachers ? other : own);
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: FONT, bodyFontFace: FONT };
  pres.defineSlideMaster({ title: "TITLE", background: { color: C.navy } });
  pres.defineSlideMaster({ title: "CONTENT", background: { color: C.bg },
    objects: [
      { rect: { x: 0.6, y: 0.93, w: 1.0, h: 0.07, fill: { color: C.yellow } } },
      { text: { text: footer, options: { x: 0.6, y: 7.08, w: 6, h: 0.25, fontFace: FONT, fontSize: 8, bold: true, color: C.grey, margin: 0 } } },
      { placeholder: { options: { name: "title", type: "title", x: 0.55, y: 0.24, w: 10.4, h: 0.62, fontFace: FONT, fontSize: 26, bold: true, color: C.navy, align: "left", valign: "middle", margin: 0 }, text: "" } },
    ],
    slideNumber: { x: 12.25, y: 7.08, w: 0.5, h: 0.25, fontFace: FONT, fontSize: 9, color: C.grey, align: "right" } });
  let n = 0;

  function slide({ title, tag, src, notes, section }) {
    n++;
    const no = n;
    const s = pres.addSlide({ masterName: "CONTENT" });
    s.addText(title, { placeholder: "title" });
    if (title.length > 66) warnings.push(`slide ${no}: long title (${title.length})`);
    const T = (t, o) => s.addText(t, { isTextBox: true, fontFace: FONT, margin: 0, color: C.text, fontSize: 14, valign: "top", ...o });
    T(tag, { x: 10.0, y: 0.32, w: 2.78, h: 0.3, fontSize: 9, bold: true, color: "1B8D99", charSpacing: 1, align: "right" });
    const full = (!teachers && src ? `Foothold source: ${src}.\n\n` : "") + notes.trim();
    s.addNotes(full);
    if (teachers && /foothold|lesson|module|github|\d\.T\b/i.test(full + title + tag)) warnings.push(`slide ${no}: Foothold wording in the teachers' notes: ${full.match(/.{0,30}(foothold|lesson|module|github|\d\.T\b).{0,30}/i)}`);
    const fits = (what, y, h) => { if (y + h > 7.0) warnings.push(`slide ${no}: ${what} ends at ${(y + h).toFixed(2)}`); };

    const api = {
      raw: s, T,
      text(x, y, w, h, t, o = {}) {
        fits("text", y, h);
        const size = o.fontSize || 14;
        const len = (Array.isArray(t) ? t.map((r) => r.text).join("") : t);
        const rows = len.split("\n").reduce((a, l) => a + Math.max(1, Math.ceil((l.length * size * 0.0069) / w)), 0);
        if (rows * size * 1.2 / 72 > h + 0.08) warnings.push(`slide ${no}: text may not fit (${rows} rows in ${h}): ${len.slice(0, 40)}`);
        T(t, { x, y, w, h, ...o });
      },
      card(x, y, w, h) {
        fits("card", y, h);
        s.addShape("roundRect", { x, y, w, h, rectRadius: 0.12, fill: { color: C.white }, line: { color: C.white, width: 0 },
          shadow: { type: "outer", color: "1E293B", opacity: 0.12, blur: 6, offset: 2, angle: 90 } });
      },
      head(x, y, w, t, color = C.blue) {
        s.addText(t, { shape: "roundRect", rectRadius: 0.06, x, y, w, h: 0.34, fill: { color }, fontFace: FONT, fontSize: 11, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });
      },
      // Dark code panel; font size shrinks to fit w (and h). Returns the y of its bottom edge.
      code(x, y, w, srcText, o = {}) {
        const lines = srcText.replace(/\s+$/, "").split("\n").filter((l) => l.trim() !== "//---");
        const bare = lines.map((l) => l.replace(/\s*\/\/[!x]$/, ""));
        const longest = Math.max(...bare.map((l) => l.length));
        let size = Math.min(o.size || 13, (w - 0.3) / (longest * CH));
        if (o.h) size = Math.min(size, (o.h - 0.24) / (lines.length * LH));
        size = Math.floor(size * 2) / 2;
        if (size < 10.5) warnings.push(`slide ${no}: code at ${size} pt (${lines.length} lines, longest ${longest})`);
        const h = o.fill ? o.h : lines.length * size * LH + 0.26;
        fits("code", y, h);
        s.addShape("roundRect", { x, y, w, h, rectRadius: 0.06, fill: { color: C.code }, line: { color: C.code, width: 0 } });
        const runs = [];
        lines.forEach((l, i) => {
          const mark = /\/\/!$/.test(l) ? C.hl : /\/\/x$/.test(l) ? C.bad : C.codeText;
          const b = bare[i], at = b.search(/\/\/(?![^"]*"[^"]*$)/), last = i === lines.length - 1;
          if (at > -1 && b.trim() !== "") {
            if (at) runs.push({ text: b.slice(0, at), options: { color: mark, bold: mark !== C.codeText } });
            runs.push({ text: b.slice(at), options: { color: mark === C.bad ? C.bad : C.comment, breakLine: !last } });
          } else runs.push({ text: b || " ", options: { color: mark, bold: mark !== C.codeText, breakLine: !last } });
        });
        s.addText(runs, { isTextBox: true, x: x + 0.12, y: y + 0.12, w: w - 0.2, h: h - 0.2, fontFace: MONO, fontSize: size, margin: 0, valign: "top", wrap: false, fit: "none" });
        return y + h;
      },
      // Output / Answer / Compiler strip. Returns its bottom y.
      out(x, y, w, label, t, o = {}) {
        const err = o.err, size = o.size || 12, lines = t.split("\n");
        const lw = o.labelW || 0.95;
        const longest = Math.max(...lines.map((l) => l.length));
        if (longest * size * CH > w - lw - 0.2) warnings.push(`slide ${no}: output line too long: ${lines.find((l) => l.length === longest)}`);
        const h = Math.max(0.42, lines.length * size * LH + 0.22);
        fits("output", y, h);
        s.addShape("rect", { x, y, w, h, fill: { color: err ? C.errBg : C.outBg }, line: { color: err ? C.errLine : C.outLine, width: 1 } });
        T(label, { x: x + 0.12, y: y + 0.11, w: lw, h: 0.24, fontSize: 11, bold: true, color: err ? C.errLine : "1F7A6F" });
        T(t, { x: x + 0.12 + lw, y: y + 0.11, w: w - lw - 0.2, h: h - 0.18, fontFace: MONO, fontSize: size, color: err ? "8E2A1F" : C.text });
        return y + h;
      },
      // items: "text" or ["Lead words:", "rest"]
      bullets(x, y, w, h, items, o = {}) {
        const size = o.size || 14, color = o.color || C.blue;
        const rows = items.reduce((a, i) => a + Math.ceil(((Array.isArray(i) ? i.join(" ") : i).length * size * 0.0069) / (w - 0.25)), 0);
        const need = rows * size * 1.2 / 72 + (items.length - 1) * 5 / 72;
        if (need > h + 0.08) warnings.push(`slide ${no}: bullets need ${need.toFixed(2)}, have ${h}`);
        fits("bullets", y, h);
        const runs = [];
        items.forEach((it, i) => {
          const last = i === items.length - 1;
          const p = { paraSpaceAfter: 5 };
          if (Array.isArray(it)) {
            runs.push({ text: it[0] + " ", options: { bullet: { indent: 14 }, bold: true, color, ...p } });
            runs.push({ text: it[1], options: { breakLine: !last, ...p } });
          } else runs.push({ text: it, options: { bullet: { indent: 14 }, breakLine: !last, ...p } });
        });
        T(runs, { x, y, w, h, fontSize: size });
      },
      // A white card with a coloured heading and bullets
      list(x, y, w, h, title, color, items, o = {}) {
        api.card(x, y, w, h);
        api.head(x + 0.25, y + 0.2, w - 0.5, title, color);
        api.bullets(x + 0.25, y + 0.68, w - 0.5, h - 0.8, items, { color, ...o });
      },
      key(y, t, color = C.blue, o = {}) { api.text(0.8, y, 11.8, o.h || 0.4, t, { fontSize: 15, bold: true, color, ...o }); },
      sub(y, t) { api.text(0.8, y, 11.8, 0.35, t, { fontSize: 14, color: C.grey }); },
      lead(t) { api.text(0.6, 1.22, 12.0, 0.42, t, { fontSize: 18, bold: true, color: C.navy }); },
      box(x, y, w, h, t, color = C.blue, o = {}) {
        fits("box", y, h);
        s.addText(t, { shape: "roundRect", rectRadius: 0.05, x, y, w, h, fill: { color: o.fill || C.white }, line: { color, width: 1.5, dashType: o.dash ? "dash" : "solid" },
          fontFace: o.sans ? FONT : MONO, fontSize: o.size || 12, bold: o.bold !== false, color: o.color || C.text, align: o.align || "center", valign: "middle", margin: o.margin ?? 4 });
      },
      line(x1, y1, x2, y2, color = C.grey, o = {}) {
        s.addShape("line", { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1), flipH: x2 < x1, flipV: y2 < y1,
          line: { color, width: o.width || 1.75, dashType: o.dash ? "dash" : "solid", endArrowType: o.arrow === false ? "none" : "triangle" } });
      },
      num(x, y, t, color = C.blue) {
        s.addText(String(t), { shape: "ellipse", x, y, w: 0.4, h: 0.4, fill: { color }, fontFace: FONT, fontSize: 12, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });
      },
      table(x, y, cols, rows, o = {}) {
        const size = o.size || 13, rh = o.rowH || 0.42;
        const w = cols.reduce((a, b) => a + b, 0);
        fits("table", y, rows.length * rh);
        const hc = o.heads || [C.navy, C.blue, C.purple, C.teal];
        rows.forEach((r, i) => r.forEach((c, j) => { if (Math.ceil(String(c.text ?? c).length * size * 0.0072 / (cols[j] - 0.2)) * size * 1.2 / 72 > rh) warnings.push(`slide ${no}: table row grows: ${c.text ?? c}`); }));
        s.addTable(rows.map((r, i) => r.map((c, j) => {
          const cell = typeof c === "object" ? c : { text: c };
          return { text: cell.text, options: { fontFace: cell.mono ? MONO : FONT, fontSize: size, valign: "middle", margin: [2, 6, 2, 8],
            bold: i === 0 || j === 0 || !!cell.bold, color: i === 0 ? C.white : cell.color || C.text, fill: { color: i === 0 ? hc[j] || C.navy : cell.fill || C.white } } };
        })), { x, y, w, colW: cols, rowH: rh, border: { type: "solid", pt: 0.75, color: C.rule } });
        return y + rows.length * rh;
      },
      quiz(items, answers) {
        items.forEach(([q, opts, mono], i) => {
          const x = i % 2 ? 6.8 : 0.6, y = i < 2 ? 1.3 : 3.95;
          api.card(x, y, 5.95, 2.45);
          api.num(x + 0.2, y + 0.18, i + 1, C.yellow);
          api.text(x + 0.75, y + 0.18, 5.0, 0.55, q, { fontSize: 15, bold: true, color: C.navy });
          T(opts.map((t, k) => ({ text: `${"abcd"[k]})  ${t}`, options: { breakLine: k < opts.length - 1, paraSpaceAfter: 3 } })), { x: x + 0.75, y: y + 0.88, w: 5.05, h: 1.45, fontSize: 13, fontFace: mono ? MONO : FONT });
          opts.forEach((t) => { if (t.length * 13 * (mono ? CH : 0.0069) > 4.7) warnings.push(`slide ${no}: quiz option wraps: ${t}`); });
        });
        T(answers, { x: 7.0, y: 6.55, w: 5.75, h: 0.3, fontSize: 11, color: C.grey, align: "right" });
      },
    };
    return api;
  }

  function titleSlide({ unit, title, info, topics, chips, code, notes }) {
    n++;
    const s = pres.addSlide({ masterName: "TITLE" });
    const dot = (x, y, d, color) => s.addShape("ellipse", { x, y, w: d, h: d, fill: { color }, line: { color, width: 0 } });
    dot(10.8, 0.5, 1.3, C.blue); dot(11.7, 2.0, 0.65, C.teal); dot(9.8, 5.6, 1.1, C.purple); dot(12.0, 5.6, 0.45, C.yellow);
    s.addShape("roundRect", { x: 9.3, y: 2.0, w: 3.0, h: 2.05, rectRadius: 0.1, fill: { color: C.white }, line: { color: C.white, width: 0 } });
    s.addShape("rect", { x: 9.55, y: 2.22, w: 2.5, h: 1.42, fill: { color: C.bg }, line: { color: C.bg, width: 0 } });
    const T = (t, o) => s.addText(t, { isTextBox: true, fontFace: FONT, margin: 0, color: C.white, valign: "top", ...o });
    T(code, { x: 9.65, y: 2.3, w: 2.35, h: 1.26, fontFace: MONO, fontSize: 12, color: C.blue });
    s.addShape("rect", { x: 9.05, y: 4.0, w: 3.5, h: 0.35, fill: { color: C.teal }, line: { color: C.teal, width: 0 } });
    s.addImage({ path: path.join(__dirname, "title-logo.png"), x: 0.08, y: 0.05, w: 9.72, h: 1.33, altText: "College name and logo" });
    T(unit, { x: 0.8, y: 1.75, w: 8, h: 0.7, fontSize: 40, bold: true });
    T(title, { x: 0.8, y: 2.6, w: 8.2, h: 1.3, fontSize: 30, bold: true });
    T(info, { x: 0.85, y: 4.1, w: 8.2, h: 0.4, fontSize: 15, color: "D6E2F5" });
    T(topics, { x: 0.85, y: 4.6, w: 8.0, h: 0.7, fontSize: 13, color: "AFC2DE" });
    chips.forEach((t, i) => s.addText(t, { shape: "roundRect", rectRadius: 0.06, x: 0.85 + i * 3.05, y: 5.65, w: 2.9, h: 0.34, fill: { color: i ? "1B8D99" : "C9493A" }, fontFace: FONT, fontSize: 10, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 }));
    s.addNotes(notes.trim());
  }
  return { pres, C, F, slide, titleSlide, parts, warnings, count: () => n };
}
module.exports = { makeKit, clean, parts };
