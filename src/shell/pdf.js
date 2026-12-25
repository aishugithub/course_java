// ============================================================
//  PDF.JS — a very small PDF writer for the module PDF (modulePdf.js) and
//  the Theory Corner notes (theoryPdf.js).
//  No library: A4 pages, the PDF standard fonts (Helvetica for text,
//  Courier for code: real, selectable text, never images, never ligatures),
//  lines of text and filled boxes. Characters outside Windows-1252 are
//  turned into plain ASCII look-alikes (the course's code is ASCII anyway).
// ============================================================

export const PAGE_W = 595.28;
export const PAGE_H = 841.89;

export const FONTS = { text: 'F1', bold: 'F2', code: 'F3', italic: 'F4', codeBold: 'F5' };
const BASE_FONTS = { F1: 'Helvetica', F2: 'Helvetica-Bold', F3: 'Courier', F4: 'Helvetica-Oblique', F5: 'Courier-Bold' };

// Helvetica glyph widths (1/1000 em) for the characters 32..126.
const HELV = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584];

// Helvetica-Bold glyph widths for the same characters.
const HELV_BOLD = [278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584];

// Windows-1252 codes for the typographic characters that have one.
const WIN = { '€': 0x80, '…': 0x85, '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94, '•': 0x95, '–': 0x96, '—': 0x97, '™': 0x99 };
// Everything else that is not Latin-1 becomes plain ASCII.
const ASCII = { '▶': '', '►': '', '✎': '*', '₹': 'Rs.', '→': '->', '←': '<-', '⇒': '=>', '≤': '<=', '≥': '>=', '≠': '!=', '≈': '~', '✓': 'v', '✔': 'v', '✗': 'x', '✘': 'x', 'ℹ': '', '⊃': 'contains', '⊂': 'is inside', '▎': '', '▲': '', '▼': '', '↺': '', '⚡': '', '✍': '','›': '>', '‹': '<', '−': '-', ' ': ' ', ' ': ' ', ' ': ' ' };

// Characters that had no stand-in and printed as '?' (checked by the PDF tests).
export const unmapped = new Set();

// The text as a string of single-byte characters (each charCode < 256).
export function toWin(str) {
  let out = '';
  for (const ch of String(str == null ? '' : str).replace(/\t/g, '    ').replace(/\r/g, '')) {
    const c = ch.codePointAt(0);
    if (c >= 32 && c < 127) out += ch;
    else if (WIN[ch]) out += String.fromCharCode(WIN[ch]);
    else if (ASCII[ch] !== undefined) out += toWin(ASCII[ch]);
    else if (c >= 160 && c < 256) out += ch;
    else if (c > 0xffff || (c >= 0x2600 && c < 0x2800) || (c >= 0xfe00 && c < 0xfe10) || c === 0x200d) out += '';   // emoji: left out
    else if (c < 32) out += ' ';
    else { unmapped.add(ch); out += '?'; }
  }
  return out;
}

// Width of a (toWin) string in points.
export function widthOf(s, font, size) {
  if (font === 'F3' || font === 'F5') return s.length * 0.6 * size;
  const table = font === 'F2' ? HELV_BOLD : HELV;
  let w = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    w += c >= 32 && c <= 126 ? table[c - 32] : 556;
  }
  return (w / 1000) * size;
}

const esc = (s) => s.replace(/[\\()]/g, (m) => '\\' + m).replace(/[\x80-\xff]/g, (m) => '\\' + m.charCodeAt(0).toString(8).padStart(3, '0'));
const num = (n) => (Math.round(n * 100) / 100).toString();
const rgb = (hex) => { const h = hex.replace('#', ''); return [0, 2, 4].map((i) => num(parseInt(h.slice(i, i + 2), 16) / 255)).join(' '); };

export function createPdf({ title = 'Foothold' } = {}) {
  const pages = [];
  const images = [];
  let ops = null;
  return {
    addPage() { ops = []; pages.push(ops); },
    get pageCount() { return pages.length; },
    // s: a string already passed through toWin (so it was measured as it is drawn).
    // (x, y) is the left end of the baseline, y measured from the bottom.
    text(s, x, y, { font = 'F1', size = 10, color = '#1B2A41' } = {}) {
      ops.push(`BT ${rgb(color)} rg /${font} ${num(size)} Tf ${num(x)} ${num(y)} Td (${esc(s)}) Tj ET`);
    },
    rect(x, y, w, h, color) { ops.push(`${rgb(color)} rg ${num(x)} ${num(y)} ${num(w)} ${num(h)} re f`); },
    // A picture: { w, h, z } with z = the RGB pixels, zlib-compressed, in base64 (solution books only).
    image(img, x, y, w, h) {
      let n = images.indexOf(img);
      if (n < 0) n = images.push(img) - 1;
      ops.push(`q ${num(w)} 0 0 ${num(h)} ${num(x)} ${num(y)} cm /Im${n} Do Q`);
    },
    // A straight line; dash: e.g. [3, 2] for a dashed line.
    line(x1, y1, x2, y2, { color = '#1B2A41', width = 0.6, dash } = {}) {
      ops.push(`q ${rgb(color)} RG ${num(width)} w [${dash ? dash.map(num).join(' ') : ''}] 0 d ${num(x1)} ${num(y1)} m ${num(x2)} ${num(y2)} l S Q`);
    },
    // A closed shape through points [[x, y], ...]: filled, outlined or both.
    poly(points, { fill, stroke, width = 0.8 } = {}) {
      const path = points.map(([x, y], i) => `${num(x)} ${num(y)} ${i ? 'l' : 'm'}`).join(' ') + ' h';
      const op = fill && stroke ? 'B' : fill ? 'f' : 'S';
      ops.push(`q ${fill ? rgb(fill) + ' rg ' : ''}${stroke ? rgb(stroke) + ' RG ' : ''}${num(width)} w ${path} ${op} Q`);
    },
    // The finished file, as bytes.
    output() {
      const objs = [];
      const add = (body) => { objs.push(body); return objs.length; };
      const catalog = add(null);
      const pagesObj = add(null);
      const fontIds = Object.keys(BASE_FONTS).map((k) => [k, add(`<< /Type /Font /Subtype /Type1 /BaseFont /${BASE_FONTS[k]} /Encoding /WinAnsiEncoding >>`)]);
      const fontRes = fontIds.map(([k, id]) => `/${k} ${id} 0 R`).join(' ');
      const imgRes = images.map((im, i) => {
        const data = atob(im.z);
        return `/Im${i} ${add(`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode /Length ${data.length} >>\nstream\n${data}\nendstream`)} 0 R`;
      }).join(' ');
      const kids = pages.map((p) => {
        const stream = p.join('\n');
        const content = add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
        return add(`<< /Type /Page /Parent ${pagesObj} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << ${fontRes} >>${imgRes ? ` /XObject << ${imgRes} >>` : ''} >> /Contents ${content} 0 R >>`);
      });
      objs[catalog - 1] = `<< /Type /Catalog /Pages ${pagesObj} 0 R >>`;
      objs[pagesObj - 1] = `<< /Type /Pages /Kids [${kids.map((k) => `${k} 0 R`).join(' ')}] /Count ${kids.length} >>`;
      const info = add(`<< /Title (${esc(toWin(title))}) /Producer (Foothold) >>`);
      let out = '%PDF-1.4\n%\xe2\xe3\xcf\xd3\n';
      const offsets = [];
      objs.forEach((body, i) => { offsets.push(out.length); out += `${i + 1} 0 obj\n${body}\nendobj\n`; });
      const xref = out.length;
      out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('');
      out += `trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
      const bytes = new Uint8Array(out.length);
      for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 0xff;
      return bytes;
    },
  };
}
