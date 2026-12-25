// ── What can follow this dot? A light reader for the member list ──
//   membersAt(code, caret) → null, or
//     { title, isStatic, dot, prefix, items: [{ kind: "field"|"method"|"class", name, sig, ret, note }] }
// Not a compiler: it reads code that is half-typed (missing braces, missing lines) and
// answers only when it is sure of the type before the dot; otherwise null, never a guess.
// Library classes: javaCatalogue.js. Pure functions, no browser: tools/test-member-list.mjs.

import { CATALOGUE } from "./javaCatalogue.js";

const PRIM = new Set("byte short int long float double boolean char void".split(" "));
const MODS = new Set("public private protected static final abstract synchronized transient volatile native default strictfp".split(" "));
// Words that can never be a type or a name.
const WORDS = new Set("assert break case catch class continue do else enum extends finally for if implements import instanceof interface new package return super switch this throw throws try while true false null".split(" "));

// ── 1. words and symbols, with comments and texts set apart ──
const LEX = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\d[\w]*(?:\.\d\w*|\.(?![\w.]))?)|([A-Za-z_$][\w$]*)|(->|\S)/g;

function lex(code) {
  const toks = [], quiet = []; // quiet: comments, texts and numbers, where no list may open
  LEX.lastIndex = 0;
  let m;
  while ((m = LEX.exec(code))) {
    const s = m.index, e = s + m[0].length, t = m[0];
    if (m[1]) quiet.push({ s, e: t.startsWith("//") || !t.endsWith("*/") || t.length < 4 ? e + 1 : e });
    else {
      if (m[2]) quiet.push({ s, e: t.length > 1 && t.endsWith(t[0]) ? e : e + 1 });
      if (m[3]) quiet.push({ s, e: e + 1 });
      toks.push({ t, s, e, k: m[2] ? (t[0] === '"' ? "str" : "chr") : m[3] ? "num" : m[4] ? "id" : "sym" });
    }
  }
  return { toks, quiet };
}

// ── 2. types ──   { name, args: [type], dims, full }
const ty = (name, args = [], dims = 0, full = name) => ({ name, args, dims, full });
const OBJECT = ty("Object");
const isName = (t) => t && t.k === "id" && !WORDS.has(t.t) && !MODS.has(t.t);

// Reads a type that starts at token i; returns [type, next index] or null.
function readType(toks, i) {
  if (!isName(toks[i])) return null;
  let full = toks[i].t, name = full, args = [];
  i++;
  while (toks[i]?.t === "." && isName(toks[i + 1]) && !PRIM.has(name)) { name = toks[i + 1].t; full += "." + name; i += 2; }
  if (toks[i]?.t === "<") {
    i++;
    while (toks[i] && toks[i].t !== ">") {
      if (toks[i].t === ",") { i++; continue; }
      if (toks[i].t === "?") {
        i++;
        if (toks[i]?.t === "extends" || toks[i]?.t === "super") { const r = readType(toks, i + 1); if (!r) return null; args.push(r[0]); i = r[1]; }
        else args.push(OBJECT);
        continue;
      }
      const r = readType(toks, i);
      if (!r) return null;
      args.push(r[0]); i = r[1];
      if (toks[i]?.t === "extends") { const b = readType(toks, i + 1); if (!b) return null; i = b[1]; }
    }
    if (toks[i]?.t !== ">") return null;
    i++;
  }
  let dims = 0;
  while (toks[i]?.t === "[" && toks[i + 1]?.t === "]") { dims++; i += 2; }
  if (toks[i]?.t === "." && toks[i + 1]?.t === "." && toks[i + 2]?.t === ".") { return [{ ...ty(name, args, dims + 1, full), many: true }, i + 3]; }
  return [ty(name, args, dims, full), i];
}

const show = (t) => (t.args.length ? `${t.full}<${t.args.map(show).join(", ")}>` : t.full) + (t.many ? "[]".repeat(t.dims - 1) + "..." : "[]".repeat(t.dims));
// Puts the real types in place of E, T ... ; a letter nobody fixed becomes Object.
function fill(t, map) {
  if (map && Object.hasOwn(map, t.name)) { const r = map[t.name]; return { ...r, dims: r.dims + t.dims, many: t.many }; }
  return t.args.length ? { ...t, args: t.args.map((a) => fill(a, map)) } : t;
}
const bind = (generics, args) => Object.fromEntries(generics.map((g, i) => [g, args[i] || OBJECT]));

// ── 3. the catalogue, read once ──
const typeOf = (s) => readType(lex(s).toks, 0)?.[0] || OBJECT;
const splitTop = (s) => {
  const out = []; let d = 0, cur = "";
  for (const c of s) {
    if (c === "<") d++;
    if (c === ">") d--;
    if (c === "," && !d) { out.push(cur.trim()); cur = ""; } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
};
let LIB = null;
function lib() {
  if (LIB) return LIB;
  LIB = new Map();
  for (const [head, text] of Object.entries(CATALOGUE)) {
    const [, name, gen, sup] = head.match(/^(\w+)(?:<([^>]*)>)?(?:\s+extends\s+(.*))?$/);
    const members = text.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
      const [, mods, id, params, ret, note] = l.match(/^((?:static |protected )*)(\w+)(?:\(([^)]*)\))? : (\S.*?) \| (.+)$/)
        || (() => { throw new Error(`javaCatalogue.js, ${name}: cannot read "${l}"`); })();
      return {
        kind: params === undefined ? "field" : "method", name: id, type: typeOf(ret), note,
        params: params === undefined ? null : splitTop(params).map((p) => ({ type: typeOf(p), name: "" })),
        isStatic: mods.includes("static"), access: mods.includes("protected") ? "protected" : "public",
      };
    });
    LIB.set(name, { name, lib: true, generics: gen ? splitTop(gen) : [], supers: sup ? splitTop(sup).map(typeOf) : [], members });
  }
  return LIB;
}
export const libraryClasses = () => [...lib().values()];

// ── 4. the student's code: blocks, classes, variables ──
function read(code) {
  const { toks, quiet } = lex(code);
  const lineStart = (p) => code.lastIndexOf("\n", p - 1) + 1;
  const indentOf = (p) => { const ls = lineStart(p); return code.slice(ls, p).match(/^\s*/)[0].length; };
  const firstOnLine = (tok) => !code.slice(lineStart(tok.s), tok.s).trim();

  // Partners of ( ) and [ ]. A ; or { ends a ( that was never closed (for ( ; ; ) aside).
  const mate = new Array(toks.length).fill(-1);
  {
    const st = [];
    toks.forEach((t, i) => {
      if (t.k !== "sym") return;
      if (t.t === "(" || t.t === "[") st.push(i);
      else if (t.t === ")" || t.t === "]") {
        const o = st[st.length - 1];
        if (o !== undefined && toks[o].t === (t.t === ")" ? "(" : "[")) { mate[o] = i; mate[i] = o; st.pop(); }
      } else if (t.t === "}" || (t.t === ";" && st.length && !["for", "try"].includes(toks[st[st.length - 1] - 1]?.t))) {
        // A lambda or an anonymous class inside ( ) has its own ; and }: leave those open.
        if (!st.some((o) => toks.slice(o, i).some((x) => x.t === "{"))) st.length = 0;
      }
    });
  }

  // Blocks. When the braces do not balance (a line still to be typed), the indentation
  // decides which { a } belongs to; a } with no partner is skipped.
  const opens = toks.filter((t) => t.k === "sym" && t.t === "{").length;
  const uneven = opens !== toks.filter((t) => t.k === "sym" && t.t === "}").length;
  const root = { open: -1, close: toks.length, parent: null, kids: [] };
  const blockAt = new Array(toks.length); // innermost block of each token ({ and } count as outside)
  const blocks = [];
  let cur = root;
  const shut = (i) => { cur.close = i; cur = cur.parent; };
  toks.forEach((t, i) => {
    // A class written at the left edge starts a new top level, whatever was left open.
    if (uneven && cur !== root && t.t === "class" && indentOf(t.s) === 0) {
      let j = i;
      while (j > 0 && MODS.has(toks[j - 1].t)) j--;
      if (firstOnLine(toks[j]) && toks[j].s === lineStart(toks[j].s)) while (cur !== root) shut(j);
    }
    if (t.k === "sym" && t.t === "}") {
      if (cur === root) { blockAt[i] = root; return; }
      if (uneven && firstOnLine(t)) {
        const col = indentOf(t.s);
        if (col > cur.indent) { blockAt[i] = cur; return; }
        while (cur.parent !== root && cur.indent > col) shut(i);
      }
      shut(i);
      blockAt[i] = cur;
      return;
    }
    blockAt[i] = cur;
    if (t.k === "sym" && t.t === "{") {
      const b = { open: i, close: toks.length, parent: cur, kids: [], indent: indentOf(t.s) };
      cur.kids.push(b); blocks.push(b); cur = b;
    }
  });

  const classes = [];
  // class / interface / enum / record Name<T> extends A implements B {
  toks.forEach((t, i) => {
    if (t.k !== "id" || !(["class", "interface", "enum"].includes(t.t) || (t.t === "record" && ["(", "<"].includes(toks[i + 2]?.t))) || toks[i - 1]?.t === "." || !isName(toks[i + 1])) return;
    const c = { name: toks[i + 1].t, kind: t.t, generics: [], supers: [], members: [], outer: null, block: null, isStatic: false, access: "package" };
    for (let j = i - 1; j >= 0 && MODS.has(toks[j].t); j--) { if (toks[j].t === "static") c.isStatic = true; if (["private", "public", "protected"].includes(toks[j].t)) c.access = toks[j].t; }
    let j = i + 2;
    if (toks[j]?.t === "<") { const r = readType(toks, i + 1); if (r) { c.generics = r[0].args.map((a) => a.name); j = r[1]; } }
    // record Book(String title, int price): each part is a private field and a method title()
    if (t.t === "record" && toks[j]?.t === "(" && mate[j] > 0) {
      const end = mate[j];
      for (let k = j + 1; k < end;) {
        const r = readType(toks, k);
        if (!r || !isName(toks[r[1]])) { k++; continue; }
        const part = { name: toks[r[1]].t, type: r[0], isStatic: false, at: r[1] };
        c.members.push({ ...part, kind: "field", access: "private", note: "" }, { ...part, kind: "method", params: [], access: "public", note: "reads this part of the record" });
        k = r[1] + 1;
      }
      j = end + 1;
    }
    while (toks[j] && (toks[j].t === "extends" || toks[j].t === "implements" || toks[j].t === ",")) {
      const r = readType(toks, j + 1);
      if (!r) break;
      c.supers.push(r[0]); j = r[1];
    }
    if (toks[j]?.t === "{") c.block = blocks.find((b) => b.open === j);
    if (c.block) c.block.cls = c;
    classes.push(c);
  });
  // new Type(...) { ... }: a class without a name
  blocks.forEach((b) => {
    if (b.cls || toks[b.open - 1]?.t !== ")" || mate[b.open - 1] < 0) return;
    let j = mate[b.open - 1] - 1, k = j;
    while (k > 0 && toks[k].t !== "new" && j - k < 12 && !["(", ")", ";", "{", "}"].includes(toks[k].t)) k--;
    const r = toks[k]?.t === "new" && readType(toks, k + 1);
    if (r && r[1] === j + 1) { b.cls = { name: "", kind: "class", generics: [], supers: [r[0]], members: [], outer: null, block: b, access: "package" }; classes.push(b.cls); }
  });
  const classOfBlock = (b) => { while (b && !b.cls) b = b.parent; return b ? b.cls : null; };
  classes.forEach((c) => { if (c.block) c.outer = classOfBlock(c.block.parent); });

  // Declarations: methods, fields, parameters, local variables.
  const vars = []; // { name, type | init, from, to (token indexes) }
  const canStart = (i) => {
    const p = toks[i - 1];
    if (!p || p.t === "@") return !p;
    if (p.k === "sym" ? [";", "{", "}", "(", ",", ")", ":", ">"].includes(p.t) : MODS.has(p.t) || p.t === "instanceof" || p.t === "else" || p.t === "do") return true;
    if (toks[i - 2]?.t === "@") return true; // after @Override
    return firstOnLine(toks[i]) && p.t !== "." && p.t !== "new" && p.t !== "return";
  };
  const endOfStatement = (i) => {
    const b = blockAt[i];
    while (i < b.close && !(blockAt[i] === b && toks[i].t === ";")) i++;
    return i;
  };
  // Where a name declared inside the ( ) that opens at o can be used.
  const parenScope = (o) => {
    let j = mate[o] < 0 ? o : mate[o] + 1;
    if (toks[j]?.t === "throws") while (toks[j] && toks[j].t !== "{" && toks[j].t !== ";") j++;
    const b = blocks.find((x) => x.open === j);
    return b ? b.close : endOfStatement(Math.min(j, toks.length - 1));
  };
  const enclosing = new Array(toks.length).fill(-1); // the ( each token is directly inside
  {
    const st = [];
    toks.forEach((t, i) => {
      while (st.length && (mate[st[st.length - 1]] < i)) st.pop();
      if (st.length) enclosing[i] = st[st.length - 1];
      if ((t.t === "(" || t.t === "[") && t.k === "sym" && mate[i] > i) st.push(i);
    });
    // Inside a { } that is itself inside ( ), the ( no longer counts.
    toks.forEach((t, i) => { if (enclosing[i] >= 0 && blockAt[i].open > enclosing[i]) enclosing[i] = -1; });
  }

  let skipTo = -1;
  toks.forEach((t, i) => {
    if (t.t === "->") { // lambda parameters: their type is not written, so nothing is offered for them
      const names = toks[i - 1]?.t === ")" && mate[i - 1] >= 0 ? toks.slice(mate[i - 1] + 1, i - 1).filter(isName) : isName(toks[i - 1]) ? [toks[i - 1]] : [];
      const b = blocks.find((x) => x.open === i + 1);
      const to = b ? b.close : enclosing[i] >= 0 ? mate[enclosing[i]] : endOfStatement(i);
      const typed = names.length > 1 && !toks.slice(mate[i - 1] + 1, i - 1).some((x) => x.t === ",");
      if (!typed) names.forEach((n) => vars.push({ name: n.t, type: null, from: i, to }));
      return;
    }
    if (i < skipTo || !isName(t) || !canStart(i)) return;
    let start = i, generics = [];
    if (toks[i - 1]?.t === ">") { // <T> void show(T x)
      let o = i - 1, d = 0; // the < that opens it: <T extends Comparable<T>> has a second pair inside
      for (; o > 0 && ![";", "{", "}", "("].includes(toks[o].t); o--) { if (toks[o].t === ">") d++; else if (toks[o].t === "<" && --d === 0) break; }
      if (toks[o].t !== "<" || !(MODS.has(toks[o - 1]?.t) || [";", "{", "}"].includes(toks[o - 1]?.t))) return;
      generics = toks.slice(o + 1, i - 1).filter((x, k) => isName(x) && ["<", ","].includes(toks[o + k].t) && (k === 0 || toks[o + k].t === ",")).map((x) => x.t);
      start = o;
    }
    const r = readType(toks, i);
    if (!r || !isName(toks[r[1]]) || PRIM.has(toks[r[1]].t)) return;
    const [type, n] = r;
    // Type on one line and the name on the next is two half-typed lines, not a declaration.
    if (code.slice(toks[n - 1].e, toks[n].s).includes("\n")) return;
    const block = blockAt[i], inParen = enclosing[i];
    const mods = [];
    for (let j = start - 1; j >= 0 && MODS.has(toks[j].t); j--) mods.push(toks[j].t);
    const cls = classOfBlock(block);
    const inIface = cls?.kind === "interface";
    const access = mods.find((m) => ["private", "public", "protected"].includes(m)) || (inIface ? "public" : "package");

    if (toks[n + 1]?.t === "(") {
      // A method has a type before its name, and { or ; or throws after the ).
      const close = mate[n + 1];
      const after = close >= 0 ? toks[close + 1]?.t : null;
      const isDecl = mods.length || (inParen < 0 && (after === "{" || after === "throws" || (inIface && block === cls?.block)));
      if (!isDecl || !cls || type.name === "var" || type.name === "record") return;
      const params = [];
      let j = n + 2;
      while (close >= 0 && j < close) {
        if (toks[j].t === "," || toks[j].t === "final") { j++; continue; }
        const p = readType(toks, j);
        if (!p || !isName(toks[p[1]])) { j++; continue; }
        params.push({ type: p[0], name: toks[p[1]].t });
        j = p[1] + 1;
      }
      const T = bind(generics, []);
      cls.members.push({ kind: "method", name: toks[n].t, type: fill(type, T), params: params.map((p) => ({ ...p, type: fill(p.type, T) })), isStatic: mods.includes("static"), access, note: "", at: n });
      return;
    }
    if (type.name === "void") return;
    // One or more names: int a = 1, b;
    if (inParen >= 0 && toks[inParen].t === "[") return;
    const isField = inParen < 0 && cls && (block === cls.block || mods.some((m) => m !== "final"));
    const to = inParen >= 0 ? parenScope(inParen) : block.close;
    let j = n;
    for (;;) {
      if (!isName(toks[j])) break;
      let dims = 0, k = j + 1;
      while (toks[k]?.t === "[" && toks[k + 1]?.t === "]") { dims++; k += 2; }
      const v = { name: toks[j].t, type: { ...type, dims: type.dims + dims }, from: j, to };
      if (type.name === "var") { v.type = null; if (toks[k]?.t === "=") v.init = [k + 1, endOfStatement(k)]; else if (toks[k]?.t === ":") v.each = [k + 1, inParen >= 0 ? mate[inParen] : k + 1]; }
      if (isField) cls.members.push({ kind: "field", name: v.name, type: v.type, isStatic: mods.includes("static") || inIface, access, note: "", at: j });
      else vars.push(v);
      if (inParen >= 0 && toks[inParen - 1]?.t !== "for") break; // parameters each have their own type
      // to the , before the next name of the same statement
      const own = blockAt[k];
      while (toks[k] && ![",", ";", ")", ":"].includes(toks[k].t) || (toks[k] && blockAt[k] !== own)) { if (mate[k] > k) k = mate[k]; k++; }
      // A , inside a ( that is still open, or inside < >, does not start another name.
      if (toks[k]?.t !== "," || toks.slice(j, k).some((x, d) => x.t === "(" && mate[j + d] < 0) || !["=", ",", ";", "["].includes(toks[k + 2]?.t)) break;
      j = k + 1;
      skipTo = Math.max(skipTo, j + 1);
    }
  });

  // enum constants
  classes.filter((c) => c.kind === "enum" && c.block).forEach((c) => {
    let want = true;
    for (let i = c.block.open + 1; i < c.block.close && toks[i].t !== ";"; i++) {
      if (blockAt[i] !== c.block || enclosing[i] >= 0) continue;
      if (want && isName(toks[i])) { c.members.push({ kind: "field", name: toks[i].t, type: ty(c.name), isStatic: true, access: "public", note: "", at: i }); want = false; }
      else if (toks[i].t === ",") want = true;
    }
    const m = (name, type, params, isStatic, note) => c.members.push({ kind: "method", name, type, params, isStatic, access: "public", note });
    m("values", ty(c.name, [], 1), [], true, "all the constants, as an array");
    m("valueOf", ty(c.name), [{ type: ty("String"), name: "" }], true, "the constant with this name");
    m("name", ty("String"), [], false, "the constant's name");
    m("ordinal", ty("int"), [], false, "its position in the list (the first is 0)");
  });

  // Bounded letters, <T extends Comparable<T>>: an object of type T offers what its bound offers.
  const bounds = new Map();
  toks.forEach((t, i) => {
    if (t.t !== "extends" || !isName(toks[i - 1]) || !["<", ","].includes(toks[i - 2]?.t)) return;
    const r = readType(toks, i + 1), n = toks[i - 1].t;
    if (r) bounds.set(n, bounds.has(n) && show(bounds.get(n)) !== show(r[0]) ? OBJECT : r[0]);
  });

  return { code, toks, quiet, mate, blockAt, root, classes, vars, bounds, classOfBlock };
}

// ── 5. what stands before the dot ──
// A result is { cls: true, name } (a class name) or { type } (an object), or null.
function resolver(P, at) {
  const { toks, mate, classes, vars } = P;
  const own = (n) => classes.find((c) => c.name === n && n);
  const find = (n) => own(n) || lib().get(n) || null;
  const here = P.classOfBlock(P.blockAt[Math.min(at, toks.length - 1)] || P.root);

  // Every class a type inherits from, nearest first, with its letters filled in.
  const family = (c, args = []) => {
    const out = [], seen = new Set();
    const walk = (cl, map) => {
      if (!cl || seen.has(cl)) return;
      seen.add(cl); out.push({ c: cl, map });
      cl.supers.forEach((s) => { const f = fill(s, map), sc = find(s.name); if (sc) walk(sc, bind(sc.generics, f.args)); });
    };
    walk(c, bind(c.generics, args));
    const obj = lib().get("Object");
    if (!seen.has(obj)) out.push({ c: obj, map: {} });
    return out;
  };

  const memberType = (c, args, name, kind, argc) => {
    for (const { c: k, map } of family(c, args)) {
      const hits = k.members.filter((m) => m.name === name && m.kind === kind);
      if (!hits.length) continue;
      const fit = kind === "method" ? hits.filter((m) => m.params.length === argc) : hits;
      const types = [...new Set((fit.length ? fit : hits).map((m) => (m.type ? show(fill(m.type, map)) : "")))];
      if (types.length !== 1 || !types[0]) return null;
      return fill((fit.length ? fit : hits)[0].type, map);
    }
    return null;
  };

  let depth = 0;
  const nameType = (name, i) => {
    let best = null;
    for (const v of vars) if (v.name === name && v.from < i && i <= v.to && (!best || v.from > best.from)) best = v;
    if (best) {
      if (best.type) return { type: best.type };
      if (best.init) return exprType(...best.init);
      if (best.each) { const r = exprType(...best.each); return r?.type ? eachOf(r.type) : null; }
      return null;
    }
    for (let c = P.classOfBlock(P.blockAt[Math.min(i, toks.length - 1)]); c; c = c.outer) {
      if (family(c).some(({ c: k }) => k.members.some((m) => m.kind === "field" && m.name === name))) {
        const t = memberType(c, c.generics.map((g) => ty(g)), name, "field");
        return t ? { type: t } : null;
      }
    }
    if (own(name) || (lib().has(name) && name !== "State")) return { cls: true, name };
    return null;
  };
  const eachOf = (t) => {
    if (t.dims) return { type: { ...t, dims: t.dims - 1 } };
    const c = find(t.name), it = c && family(c, t.args).find((f) => f.c.name === "Iterable");
    return it ? { type: it.map.E || it.map.T || OBJECT } : null;
  };

  // The type of a whole expression between two token indexes (for var, and for ( ... )).
  const exprType = (from, to) => {
    if (depth++ > 20 || to <= from) return null;
    const r = before(to);
    return r && r.start === from ? r : null;
  };

  // Reads backwards from token index i (the dot, or the end of an expression).
  const before = (i) => {
    const t = toks[i - 1];
    if (!t || depth++ > 200) return null;
    if (t.k === "str") return { type: ty("String"), start: i - 1 };
    if (t.t === "]" && t.k === "sym") {
      const o = mate[i - 1];
      if (o < 1) return null;
      const r = before(o);
      if (!r?.type?.dims || r.made) return null;
      return { type: { ...r.type, dims: r.type.dims - 1 }, start: r.start };
    }
    if (t.t === ")" && t.k === "sym") {
      const o = mate[i - 1];
      if (o < 0) return null;
      let j = o - 1;
      if (toks[j]?.t === ">") { let d = 0; do { if (toks[j].t === ">") d++; if (toks[j].t === "<") d--; j--; } while (j > 0 && d > 0); }
      if (isName(toks[j]) || ["this", "super"].includes(toks[j]?.t)) {
        if (!isName(toks[j])) return null;
        // new Type(...)
        let k = j;
        while (toks[k - 1]?.t === "." && isName(toks[k - 2])) k -= 2;
        if (toks[k - 1]?.t === "new") {
          const r = readType(toks, k);
          if (!r || r[1] !== o || !find(r[0].name)) return null;
          return { type: r[0], start: k - 1 };
        }
        if (j !== o - 1) return null;
        const argc = o + 1 === i - 1 ? 0 : 1 + countCommas(o, i - 1);
        if (toks[j - 1]?.t === ".") {
          const r = before(j - 1);
          if (!r) return null;
          const got = callOn(r, toks[j].t, argc);
          return got && { type: got, start: r.start };
        }
        for (let c = P.classOfBlock(P.blockAt[j]); c; c = c.outer) {
          if (family(c).some(({ c: k2 }) => k2.members.some((m) => m.kind === "method" && m.name === toks[j].t))) {
            const got = memberType(c, c.generics.map((g) => ty(g)), toks[j].t, "method", argc);
            return got && { type: got, start: j };
          }
        }
        return null;
      }
      if (toks[j]?.k === "id" && !["return", "else", "do", "case", "throw", "assert"].includes(toks[j].t)) return null; // if (...) . and so on
      // ((Student) obj)
      if (toks[o + 1]?.t === "(" && mate[o + 1] > 0) {
        const r = readType(toks, o + 2);
        if (r && r[1] === mate[o + 1] && r[1] + 1 < i - 1) {
          // The cast covers all of it only when no + - * ... joins two values.
          let whole = true;
          for (let x = r[1] + 1; x < i - 1; x++) { if (mate[x] > x) x = mate[x]; else if (toks[x].k === "sym" && toks[x].t !== ".") whole = false; }
          return whole && find(r[0].name) ? { type: r[0], start: o } : null;
        }
      }
      const r = exprType(o + 1, i - 1);
      return r?.type ? { type: r.type, start: o } : null;
    }
    if (t.k !== "id") return null;
    if (t.t === "this") {
      if (toks[i - 2]?.t === ".") { const c = own(toks[i - 3]?.t); return c ? { type: ty(c.name, c.generics.map((g) => ty(g))), self: c, start: i - 3 } : null; }
      const c = P.classOfBlock(P.blockAt[i - 1]);
      return c ? { type: ty(c.name, c.generics.map((g) => ty(g))), self: c, start: i - 1 } : null;
    }
    if (t.t === "super") {
      const c = P.classOfBlock(P.blockAt[i - 1]);
      if (!c) return null;
      const s = c.supers.find((x) => find(x.name) && c.kind !== "interface");
      if (!s && c.supers.length) return null;
      return { type: s || OBJECT, viaSuper: true, start: i - 1 };
    }
    if (t.t === "class" && toks[i - 2]?.t === ".") { const r = before(i - 2); return r?.cls ? { type: ty("Class"), start: r.start } : null; } // Student.class
    if (!isName(t) || PRIM.has(t.t)) return null;
    if (toks[i - 2]?.t === ".") {
      const r = before(i - 2);
      if (!r) return null;
      if (r.cls) {
        const nested = classes.find((c) => c.name === t.t && c.outer?.name === r.name);
        if (nested || (r.name === "Thread" && t.t === "State")) return { cls: true, name: t.t, start: r.start };
      }
      if (r.type?.dims) return null; // arr.length is a number
      const c = r.self || find(r.cls ? r.name : r.type.name);
      const got = c && memberType(c, r.type?.args || [], t.t, "field");
      return got ? { type: got, start: r.start } : null;
    }
    const r = nameType(t.t, i - 1);
    return r && { ...r, start: i - 1, isNew: toks[i - 2]?.t === "new" };
  };
  const countCommas = (o, c) => {
    let n = 0;
    for (let i = o + 1; i < c; i++) { if (mate[i] > i) i = mate[i]; else if (toks[i].t === "," && P.blockAt[i] === P.blockAt[o]) n++; }
    return n;
  };
  const callOn = (r, name, argc) => {
    if (r.type?.dims) return name === "clone" ? r.type : null;
    const c = r.self || find(r.cls ? r.name : r.type.name);
    return c ? memberType(c, r.type?.args || [], name, "method", argc) : null;
  };

  return { before, find, own, family, here };
}

// ── 6. the list ──
const quietAt = (P, p) => P.quiet.some((q) => p > q.s && p < q.e);
const outermost = (c) => { while (c?.outer) c = c.outer; return c; };

export function membersAt(code, caret) {
  const m = code.slice(Math.max(0, caret - 200), caret).match(/\.([A-Za-z_$][\w$]*)?$/);
  if (!m) return null;
  const prefix = m[1] || "", dot = caret - prefix.length - 1;
  const P = read(code);
  if (quietAt(P, dot) || quietAt(P, dot + 1) || quietAt(P, caret)) return null;
  const at = P.toks.findIndex((t) => t.s === dot && t.t === ".");
  if (at < 1 || P.toks[at - 1].t === ".") return null;
  const line = code.slice(code.lastIndexOf("\n", dot) + 1, dot);
  if (/^\s*(import|package)\b/.test(line)) return null;

  const R = resolver(P, at);
  const r = R.before(at);
  if (!r) return null;
  if (r.type && !r.type.dims && !r.self && !R.find(r.type.name) && P.bounds.has(r.type.name)) r.type = P.bounds.get(r.type.name);
  const done = (title, isStatic, items) => {
    const low = prefix.toLowerCase();
    const hit = items.filter((x) => x.name.toLowerCase().startsWith(low));
    return hit.length ? { title, isStatic, dot, prefix, items: hit } : null;
  };

  if (r.type?.dims) {
    return done(show(r.type), false, [
      { kind: "field", name: "length", sig: "length", ret: "int", note: "how many boxes the array has (no brackets after it)" },
      { kind: "method", name: "clone", sig: "clone()", ret: show(r.type), note: "a copy of the array" },
    ]);
  }
  const isStatic = !!r.cls;
  const c = r.self || R.find(isStatic ? r.name : r.type.name);
  if (!c) return null; // a type nobody knows, or a number such as int

  const top = outermost(R.here);
  const inside = r.self || r.viaSuper;
  const items = [], seen = new Set();
  const fams = R.family(c, r.type?.args || []);
  const nested = isStatic ? P.classes.filter((k) => k.name && k.outer === c && !(k.access === "private" && outermost(k) !== top)) : [];
  const asClass = (k) => ({ kind: "class", name: k.name, sig: k.name, ret: k.kind, note: "" });
  if (r.isNew) return done(c.name, true, nested.map(asClass)); // new Outer.  → only the classes inside it

  for (const { c: k, map } of fams) {
    // Object's methods belong to objects; an interface's static methods are not inherited.
    if (isStatic && k !== c && k.kind === "interface") continue;
    // Fields first, as the class shows them; the catalogue keeps its own order.
    const list = k.lib ? k.members : [...k.members.filter((x) => x.kind === "field"), ...k.members.filter((x) => x.kind === "method")];
    for (const x of list) {
      if (!!x.isStatic !== isStatic) continue;
      if (x.access === "private" && (k !== c || outermost(k) !== top || !top)) { continue; }
      if (k.lib && x.access === "protected" && !inside) continue;
      const types = (x.params || []).map((p) => show(fill(p.type, map)));
      const key = x.kind === "field" ? x.name : `${x.name}(${types.join()})`;
      if (seen.has(key)) continue;
      seen.add(key);
      const sig = x.kind === "field" ? x.name : `${x.name}(${types.map((t, i) => (x.params[i].name ? `${t} ${x.params[i].name}` : t)).join(", ")})`;
      items.push({ kind: x.kind, name: x.name, sig, ret: x.type ? show(fill(x.type, map)) : "?", note: x.note });
    }
  }
  items.push(...nested.map(asClass));
  // Student.class: only in a program that uses reflection, so that Math. stays a short list elsewhere.
  if (isStatic && /\bClass\s*<|\bjava\.lang\.(?:reflect|annotation)\b/.test(code)) items.push({ kind: "field", name: "class", sig: "class", ret: "Class", note: "the Class object that describes this class (reflection)" });
  const title = isStatic ? c.name : r.self ? r.self.name || show(r.self.supers[0]) : show(r.type);
  return done(title, isStatic, items);
}
