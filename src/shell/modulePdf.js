// ============================================================
//  MODULEPDF.JS — "This is the end of Module N. Would you like a PDF of what
//  you have done?" (Dashboard.jsx, at the end of each module).
//
//  Every program of the module with its module, lesson, title and task; the
//  solved copy, else the latest draft marked "not yet solved". Copies come
//  from the student's account (one getPrograms request for the whole module)
//  and from this device, the newer of the two. A guest, or a backend without
//  Programs.gs, gets this device's copies only. Light theme, code in Courier
//  as real text. Loaded only when the student asks (its own chunk).
// ============================================================

import COURSE_CONFIG from '../../config/course.config.js';
import MANIFEST from 'virtual:foothold-manifest';
import TASKS from 'virtual:foothold-tasks';
import { createPdf, toWin, widthOf, PAGE_W, PAGE_H, FONTS } from './pdf.js';
import { fetchPrograms, readDevice, readOld, whoAmI, deviceWins } from './programs.js';
import { loadSession } from './session.js';

// The lab's experiments (src/lab may be left out of a teacher's copy).
const LAB = import.meta.glob('../lab/experiments.js');

const C = { ink: '#16294A', text: '#1B2A41', slate: '#4A5568', muted: '#7A8599', bronze: '#9A6B2F', green: '#1E7B4F', amber: '#B26A00', codeBg: '#F6F3EC', rule: '#E2DCCD', band: '#FBF7EE', lineNo: '#A0A8B8' };
const M = 46;                         // page margin
const TOP = PAGE_H - M;
const BOTTOM = M + 18;                // room for the footer
const WIDTH = PAGE_W - 2 * M;

const ms = (iso) => { const t = Date.parse(iso || ''); return isNaN(t) ? 0 : t; };
const when = (t) => {
  const d = new Date(t);
  return isNaN(d.getTime()) || !t ? '' : d.toLocaleString([], { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};


function unitLabel(mod, unitId) {
  if (mod.labRecord) return 'Experiment ' + unitId.replace(/^LabExp/, '');
  if (/_C$/.test(unitId)) return 'Crucible';
  if (/_T$/.test(unitId)) return 'Theory Corner';
  return 'Lesson ' + unitId.replace(/^Unit/, '').replace('_', '.');
}

// The module's units and their programs: [{ unitId, label, title, programs: [{ id, title, task, oldKey, solved }] }]
async function moduleUnits(mod, completedUnits, signedIn) {
  const done = new Set(completedUnits || []);
  if (mod.labRecord) {
    const load = LAB['../lab/experiments.js'];
    if (!load) return [];
    const { EXPERIMENTS } = await load();
    return mod.units.filter((u) => EXPERIMENTS[u.unitId]).map((u) => {
      // The lab's own "passed" marks are kept per device, not per student (LabPage.jsx):
      // trusted for a guest only. A signed-in student's solved copies decide.
      let passed = [];
      if (!signedIn) try { passed = JSON.parse(localStorage.getItem(`fh-lab:${u.unitId}`) || 'null')?.passed || []; } catch { /* none */ }
      return {
        unitId: u.unitId, label: unitLabel(mod, u.unitId), title: u.title,
        programs: EXPERIMENTS[u.unitId].parts.map((p, i) => ({ id: `p${i + 1}`, title: p.file, task: typeof p.task === 'string' ? p.task : '', oldKey: `fh-lab-code:${u.unitId}:${i}`, solved: !!passed[i] })),
      };
    });
  }
  return mod.units.filter((u) => (MANIFEST[u.unitId] || []).length).map((u) => ({
    unitId: u.unitId, label: unitLabel(mod, u.unitId), title: u.title,
    programs: MANIFEST[u.unitId].map((x) => ({
      id: x.id, title: x.title, task: (TASKS[u.unitId] || {})[x.id] || x.desc || '',
      oldKey: `fh-code:${u.unitId}:${x.id}`, solved: done.has(`${u.unitId}@ex:${x.id}`),
    })),
  }));
}

// What to print for one program: { state: 'solved'|'draft'|'none'|'solved-no-copy', code, at }
function pickCopy(who, unitId, p, acc) {
  const dev = readDevice(who, unitId, p.id);
  const fromDev = (d) => (d ? { code: d.c, t: d.t, dev: d } : null);
  const fromAcc = (x) => (x && typeof x.c === 'string' ? { code: x.c, t: ms(x.t), acc: x } : null);
  const pickOf = (accCopy, devCopy) => {
    if (!accCopy) return devCopy;
    if (!devCopy) return accCopy;
    return deviceWins(devCopy.dev, { t: accCopy.acc.t }) ? devCopy : accCopy;
  };
  const solved = pickOf(fromAcc(acc && acc.s), fromDev(dev && dev.solved ? dev : null));
  if (solved) return { state: 'solved', code: solved.code, at: solved.t };
  const draft = pickOf(fromAcc(acc && acc.d), fromDev(dev));
  if (draft) return { state: p.solved ? 'solved' : 'draft', code: draft.code, at: draft.t };
  if (p.solved) {
    const old = readOld(p.oldKey);   // a copy from before programs were kept per student
    return old && old.trim() ? { state: 'solved', code: old, at: 0 } : { state: 'solved-no-copy' };
  }
  return { state: 'none' };
}

// Lays out text: wraps by width, starts new pages as needed.
function writer(pdf, footer) {
  let y = 0;
  let page = 0;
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
        while (widthOf(line, font, size) > width) {   // one very long word
          let cut = line.length - 1;
          while (cut > 1 && widthOf(line.slice(0, cut), font, size) > width) cut--;
          out.push(line.slice(0, cut)); line = line.slice(cut);
        }
      }
      out.push(line);
    }
    return out;
  };
  return {
    newPage,
    room,
    gap(h) { y -= h; },
    get y() { return y; },
    para(s, { font = FONTS.text, size = 10, color = C.text, indent = 0, lead = 1.38, width = WIDTH - indent } = {}) {
      for (const line of wrap(s, font, size, width)) {
        room(size * lead);
        y -= size * lead;
        pdf.text(line, M + indent, y, { font, size, color });
      }
    },
    // A heading line with a tag on the right (e.g. SOLVED).
    titleRow(title, tag, tagColor, size = 11.5) {
      const t = toWin(tag);
      const tw = widthOf(t, FONTS.bold, 8.5);
      const lines = wrap(title, FONTS.bold, size, WIDTH - tw - 14);
      lines.forEach((line, i) => {
        room(size * 1.4);
        y -= size * 1.4;
        pdf.text(line, M, y, { font: FONTS.bold, size, color: C.ink });
        if (i === 0 && t) pdf.text(t, PAGE_W - M - tw, y, { font: FONTS.bold, size: 8.5, color: tagColor });
      });
    },
    rule(color = C.rule) { room(6); y -= 4; pdf.rect(M, y, WIDTH, 0.8, color); y -= 2; },
    // Code: Courier, line numbers, a light box; long lines wrap with a mark.
    code(src, bar) {
      const size = 8.6, lead = size * 1.42, gutter = 26, pad = 6;
      const maxChars = Math.floor((WIDTH - gutter - pad * 2) / (size * 0.6));
      const lines = String(src).replace(/\r/g, '').replace(/\s+$/, '').split('\n');
      room(lead * Math.min(4, lines.length) + pad);
      y -= pad / 2;
      lines.forEach((raw, i) => {
        let rest = toWin(raw);
        let first = true;
        do {
          const piece = rest.slice(0, maxChars);
          rest = rest.slice(maxChars);
          room(lead);
          pdf.rect(M, y - lead, WIDTH, lead + 0.5, C.codeBg);
          pdf.rect(M, y - lead, 2.2, lead + 0.5, bar);
          y -= lead;
          const base = y + (lead - size) / 2 + 1.2;
          if (first) { const n = String(i + 1); pdf.text(n, M + gutter - 6 - widthOf(n, FONTS.code, 7.5), base, { font: FONTS.code, size: 7.5, color: C.lineNo }); }
          else pdf.text('>', M + gutter - 12, base, { font: FONTS.code, size: 7.5, color: C.lineNo });
          pdf.text(piece, M + gutter + pad - 6, base, { font: FONTS.code, size, color: C.text });
          first = false;
        } while (rest.length);
      });
      y -= pad;
    },
  };
}

// Builds the PDF and starts the download. Resolves to { fileName, counts, fromAccount }.
// name: how the Dashboard names the module ("Module 4", "the Lab", "Thinking I").
export async function downloadModulePdf(mod, completedUnits, name = 'Module ' + mod.moduleId.replace(/^M/, '')) {
  const student = loadSession();
  const who = whoAmI();
  const units = await moduleUnits(mod, completedUnits, !!student);
  let accounts = {};
  let fromAccount = false;
  if (student && units.length) {
    const r = await fetchPrograms(units.map((u) => u.unitId));
    if (r.ok) { accounts = r.programs; fromAccount = true; }
  }

  const heading = mod.labRecord ? `Lab: ${mod.moduleTitle}` : `${name}: ${mod.moduleTitle}`;
  const pdf = createPdf({ title: `Foothold Java - ${heading}` });
  const w = writer(pdf, `Foothold Java · ${mod.labRecord ? 'Lab' : name}${student ? ' · ' + student.rollNo : ''}`);

  const picked = units.map((u) => ({ ...u, programs: u.programs.map((p) => ({ ...p, copy: pickCopy(who, u.unitId, p, (accounts[u.unitId] || {})[p.id]) })) }));
  const all = picked.flatMap((u) => u.programs);
  const counts = {
    total: all.length,
    solved: all.filter((p) => p.copy.state === 'solved' || p.copy.state === 'solved-no-copy').length,
    draft: all.filter((p) => p.copy.state === 'draft').length,
    none: all.filter((p) => p.copy.state === 'none').length,
  };

  // ── First page: who, what, when ──
  w.newPage();
  pdf.rect(0, PAGE_H - 134, PAGE_W, 134, C.band);
  pdf.rect(0, PAGE_H - 134, PAGE_W, 1.2, C.rule);
  w.gap(4);
  w.para(`FOOTHOLD JAVA · ${COURSE_CONFIG.courseTitle.toUpperCase()}`, { font: FONTS.bold, size: 8.5, color: C.bronze });
  w.gap(4);
  w.para(heading, { font: FONTS.bold, size: 18, color: C.ink, lead: 1.25 });
  w.gap(2);
  w.para(student ? `${student.name || ''} (${student.rollNo})` : 'Guest (programs kept on this computer only)', { size: 10.5, color: C.slate });
  w.para(`Made on ${when(Date.now())}`, { size: 9, color: C.muted });
  w.gap(20);
  w.para(`${counts.total} program${counts.total === 1 ? '' : 's'}: ${counts.solved} solved, ${counts.draft} not yet solved, ${counts.none} not started.`, { font: FONTS.bold, size: 10.5 });
  w.para(student && !fromAccount
    ? 'Your account could not be reached, so this PDF shows the copies on this computer.'
    : student ? 'Each program is your solved copy; where you have not solved it yet, your latest draft, marked "not yet solved".'
      : 'Sign in to keep your programs in your account, so a PDF can include work from any computer.', { size: 9.5, color: C.slate });
  if (!units.length) w.para('This module has no programs to write.', { size: 10, color: C.slate });

  // ── Every lesson, every program ──
  for (const u of picked) {
    w.gap(14);
    w.room(70);
    w.para(`${u.label}  ${u.title}`, { font: FONTS.bold, size: 14, color: C.ink, lead: 1.3 });
    w.rule(C.bronze);
    u.programs.forEach((p, i) => {
      const c = p.copy;
      const tag = c.state === 'solved' || c.state === 'solved-no-copy' ? 'SOLVED' : c.state === 'draft' ? 'NOT YET SOLVED' : 'NOT STARTED';
      const color = tag === 'SOLVED' ? C.green : tag === 'NOT STARTED' ? C.muted : C.amber;
      w.gap(i ? 12 : 6);
      w.room(64);
      w.titleRow(`${i + 1}. ${p.title}`, tag, color);
      if (p.task) w.para(`Task: ${p.task}`, { size: 9.5, color: C.slate, lead: 1.4 });
      if (c.state === 'none') { w.para('Not started yet.', { font: FONTS.italic, size: 9.5, color: C.muted }); return; }
      if (c.state === 'solved-no-copy') { w.para('Solved before programs were kept in your account, so no copy of it was saved.', { font: FONTS.italic, size: 9.5, color: C.muted }); return; }
      const stamp = when(c.at);
      w.gap(2);
      w.room(74);   // the label and the first lines of code on the same page
      w.para(c.state === 'solved' ? `Solved copy${stamp ? ', saved ' + stamp : ''}` : `Latest draft, not yet solved${stamp ? ' (' + stamp + ')' : ''}`,
        { font: FONTS.italic, size: 8.5, color: c.state === 'solved' ? C.green : C.amber });
      w.gap(3);
      w.code(c.code || ' ', c.state === 'solved' ? C.green : C.amber);
    });
  }

  const bytes = pdf.output();
  const who4file = student ? '-' + String(student.rollNo).replace(/[^A-Za-z0-9._-]+/g, '_') : '';
  const fileName = `Foothold-Java-${mod.labRecord ? 'Lab' : name.replace(/[^A-Za-z0-9.]+/g, '-')}${who4file}.pdf`;
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return { fileName, counts, fromAccount, bytes };
}
