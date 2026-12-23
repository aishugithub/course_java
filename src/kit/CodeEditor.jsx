// ── CodeEditor ──
// A plain textarea with a highlighted <pre> behind it (no autocomplete, no
// AI): Tab = 4 spaces, Enter keeps indentation (+4 after an opening {),
// Shift+Tab dedents, Ctrl/Cmd+Enter runs. Paste can be blocked so learners
// build the typing habit. `members`: a list of what follows a dot opens while
// typing (MemberList.jsx). It only shows; nothing in it is ever put in the code.

import { lazy, Suspense, useLayoutEffect, useRef, useState } from "react";
import { T, CODE_FONT, tint } from "./theme.js";
import { GAP_RE } from "./typeLines.js";
import { useMemberList } from "./useMemberList.js";

// If it cannot be loaded (offline, an old page after a new version), the editor works without it.
const MemberList = lazy(() => import("./MemberList.jsx").catch(() => ({ default: () => null })));

const KW = new Set("abstract assert boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new package private protected public return short static super switch this throw throws try var void while true false null".split(" "));
const BI = new Set("System String Scanner Math Integer Double Character Boolean Object out in println print printf nextInt nextLine nextDouble next length charAt equals main args".split(" "));

function highlight(code) {
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\b\d+(?:\.\d+)?[LlFfDd]?\b)|([A-Za-z_]\w*)|(\s+|.)/g;
  const parts = [];
  let m, k = 0;
  while ((m = re.exec(code))) {
    const [t, com, str, num, word] = m;
    let color = T.text, style = {};
    if (com && com.startsWith("// ✎")) { color = T.bronze; style.background = tint(T.amber, "2E"); }
    else if (com) { color = T.com; style.fontStyle = "italic"; }
    else if (str) color = T.str;
    else if (num) color = T.num;
    else if (word && KW.has(word)) { color = T.kw; style.fontWeight = 600; }
    else if (word && BI.has(word)) color = T.fn;
    parts.push(<span key={k++} style={{ color, ...style }}>{t}</span>);
  }
  return parts;
}

const LINE_H = 22;

export default function CodeEditor({ value, onChange, onRun, allowPaste = false, minLines = 6, readOnly = false, label = "Main.java", members = false }) {
  const ta = useRef(null);
  const pre = useRef(null);
  const gut = useRef(null);
  const [toast, setToast] = useState("");
  const lines = Math.max(minLines, value.split("\n").length);
  const list = useMemberList(members && !readOnly, value);

  const edit = (next, selStart, selEnd = selStart) => {
    onChange(next);
    list.typed(next, selEnd);
    requestAnimationFrame(() => { if (ta.current) { ta.current.selectionStart = selStart; ta.current.selectionEnd = selEnd; } });
  };

  // Text that lands inside a ✎ placeholder without a keydown (phone keyboards,
  // autocorrect, IME) pushes the placeholder words out; the caret goes to the line end.
  const onInput = (e) => {
    const v = e.target.value, caret = e.target.selectionStart;
    const rows = v.split("\n"), old = value.split("\n");
    const row = v.slice(0, caret).split("\n").length - 1;
    const was = old[row], now = rows[row];
    // Same number of lines, and the edited line was an untouched placeholder:
    // keep only what was inserted, at the placeholder's indentation.
    if (rows.length === old.length && was !== now && was !== undefined && GAP_RE.test(was)) {
      let p = 0;
      while (p < was.length && p < now.length && was[p] === now[p]) p++;
      let q = 0;
      while (q < was.length - p && q < now.length - p && was[was.length - 1 - q] === now[now.length - 1 - q]) q++;
      const ins = was.match(GAP_RE)[1] + now.slice(p, now.length - q);
      rows[row] = ins;
      edit(rows.join("\n"), rows.slice(0, row).join("\n").length + (row ? 1 : 0) + ins.length);
      return;
    }
    onChange(v);
    list.typed(v, caret);
  };

  const onKeyDown = (e) => {
    const el = e.target, s = el.selectionStart, en = el.selectionEnd;
    if (e.key === "Escape") list.hide(); // the only key the member list listens to
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); list.close(); onRun?.(); return; }
    // A ✎ placeholder line (half-filled TYPE IT): the first key typed on it replaces it.
    if (s === en && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key.length === 1 || e.key === "Backspace" || e.key === "Delete")) {
      const ls = value.lastIndexOf("\n", s - 1) + 1;
      const nl = value.indexOf("\n", s);
      const le = nl < 0 ? value.length : nl;
      const g = value.slice(ls, le).match(GAP_RE);
      if (g) {
        e.preventDefault();
        const ins = g[1] + (e.key.length === 1 ? e.key : "");
        edit(value.slice(0, ls) + ins + value.slice(le), ls + ins.length);
        return;
      }
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const ls = value.lastIndexOf("\n", s - 1) + 1;
      if (e.shiftKey) {
        const lead = value.slice(ls).match(/^ {1,4}/);
        if (lead) edit(value.slice(0, ls) + value.slice(ls + lead[0].length), Math.max(ls, s - lead[0].length));
      } else if (s !== en) {
        const block = value.slice(ls, en).replace(/^/gm, "    ");
        edit(value.slice(0, ls) + block + value.slice(en), s + 4, ls + block.length);
      } else edit(value.slice(0, s) + "    " + value.slice(en), s + 4);
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const ls = value.lastIndexOf("\n", s - 1) + 1;
      const cur = value.slice(ls, s);
      let ind = cur.match(/^ */)[0];
      if (/\{\s*(\/\/.*)?$/.test(cur)) ind += "    ";
      const ins = "\n" + ind;
      edit(value.slice(0, s) + ins + value.slice(en), s + ins.length);
      return;
    }
    // Typing } on a line of only spaces steps back one level, so the brace lines up with its block.
    if (e.key === "}" && s === en) {
      const ls = value.lastIndexOf("\n", s - 1) + 1;
      const cur = value.slice(ls, s);
      if (/^ {4,}$/.test(cur)) {
        e.preventDefault();
        edit(value.slice(0, s - 4) + "}" + value.slice(en), s - 3);
        return;
      }
    }
    if (e.key === "Backspace" && s === en && s > 0) {
      const ls = value.lastIndexOf("\n", s - 1) + 1;
      const before = value.slice(ls, s);
      if (before.length && /^ +$/.test(before) && before.length % 4 === 0) {
        e.preventDefault();
        edit(value.slice(0, s - 4) + value.slice(s), s - 4);
      }
    }
  };

  const block = (e) => {
    if (allowPaste) return;
    e.preventDefault();
    setToast("Type it in yourself — that's how your fingers learn Java. ✍️");
    setTimeout(() => setToast(""), 2600);
  };

  // The coloured text and the line numbers follow the textarea by moving, not
  // by scrolling. The textarea has scrollbars and the layers behind it do not,
  // so a scrolled layer stopped about 15px short at the bottom (and at the far
  // right): a click on line 47 then put the caret on line 48. A transform has
  // no such limit, so the layers stay exactly under the caret.
  const sync = () => {
    if (pre.current && ta.current) {
      const { scrollTop: y, scrollLeft: x } = ta.current;
      pre.current.style.transform = `translate(${-x}px, ${-y}px)`;
      gut.current.style.transform = `translateY(${-y}px)`;
    }
  };
  useLayoutEffect(sync);

  const box = {
    margin: 0, padding: "10px 12px", fontFamily: CODE_FONT, fontSize: 14.5, lineHeight: `${LINE_H}px`,
    whiteSpace: "pre", overflow: "auto", tabSize: 4, border: "none", letterSpacing: 0,
    fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0',
  };
  // 16px of room for the sideways scroll bar. Never taller than the screen (a zoomed-in
  // projector shows few lines), so that bar is always in view. --fh-vh: see App.jsx.
  const height = `min(${Math.min(lines, 22) * LINE_H + 36}px, max(170px, calc(var(--fh-vh, 1vh) * 100 - 190px)))`;

  return (
    <div style={{ border: `1.5px solid ${T.borderStrong}`, borderRadius: 10, overflow: "hidden", background: T.codeBg, position: "relative" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", background: T.deep, borderBottom: `1px solid ${T.border}`, fontSize: 12, color: T.slate }}>
        <span style={{ width: 9, height: 9, borderRadius: 5, background: T.amber }} />
        <span style={{ fontFamily: CODE_FONT }}>{label}</span>
        <span style={{ marginLeft: "auto", color: T.muted, fontSize: 11 }}>{readOnly ? "read only" : "Tab = indent · Ctrl+Enter = run"}</span>
      </div>
      <div style={{ display: "flex", height }}>
        <div style={{ overflow: "hidden", minWidth: 40, background: T.gutter, borderRight: `1px solid ${T.border}`, userSelect: "none" }}>
          <div ref={gut} data-fh-gutter style={{ ...box, overflow: "visible", padding: "10px 8px", textAlign: "right", color: T.muted, willChange: "transform" }}>
            {Array.from({ length: Math.max(lines, value.split("\n").length) }, (_, i) => <div key={i}>{i + 1}</div>)}
          </div>
        </div>
        <div style={{ position: "relative", flex: 1, minWidth: 0 }}>
          <div aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
            <pre ref={pre} data-fh-code-layer style={{ ...box, overflow: "visible", minWidth: "100%", minHeight: "100%", boxSizing: "border-box", width: "max-content", color: T.text, willChange: "transform" }}>
              {highlight(value)}{"\n"}
            </pre>
          </div>
          <textarea
            ref={ta} value={value} readOnly={readOnly}
            onChange={onInput} onKeyDown={readOnly ? undefined : onKeyDown}
            onSelect={(e) => list.moved(e.target.selectionStart, e.target.selectionEnd)} onBlur={list.close}
            onScroll={sync} onPaste={block} onDrop={block}
            spellCheck={false} autoCorrect="off" autoCapitalize="off" autoComplete="off" data-gramm="false"
            aria-label="Java code editor"
            style={{ ...box, position: "absolute", inset: 0, width: "100%", height: "100%", resize: "none", outline: "none",
              background: "transparent", color: "transparent", caretColor: T.text }}
          />
        </div>
      </div>
      {list.open && <Suspense fallback={null}><MemberList list={list.open} pre={pre} ta={ta} /></Suspense>}
      {toast && (
        <div style={{ position: "absolute", left: "50%", bottom: 12, transform: "translateX(-50%)", background: T.navy, color: "#fff", padding: "8px 14px", borderRadius: 8, fontSize: 13, boxShadow: "0 4px 14px rgba(0,0,0,.18)", whiteSpace: "nowrap" }}>
          {toast}
        </div>
      )}
    </div>
  );
}
