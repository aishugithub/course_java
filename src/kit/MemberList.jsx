// ── MemberList: what can follow this dot? ──
// While a student types  price.  the editor shows the fields and methods of that object
// or class, as Eclipse does. SHOW ONLY (Aishu, 2026-12-23): nothing here ever changes the
// code. No row can be clicked or chosen, Enter / Tab / arrows work as if it were not there,
// it never takes the focus; Esc hides it until the next dot.
// When it opens and closes: useMemberList.js. Reader: javaMembers.js. Library classes: javaCatalogue.js. Where it is on: memberListRule.js.
//
// It is drawn on document.body (the editor's box cuts off what sticks out of it) at the
// place on screen of the dot, below the line or above it, never over the line being typed.
// CodeEditor.jsx loads this file on demand: react-dom needs a real browser, and the tools
// (tools/*.mjs) load the lesson kit in Node.

import { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { T, CODE_FONT, FONT, tint } from "./theme.js";

const BADGE = {
  method: { t: "M", bg: T.blue, tip: "method" },
  field: { t: "F", bg: T.orange, tip: "field (a value)" },
  class: { t: "C", bg: T.green, tip: "class" },
};
const Badge = ({ kind }) => (
  <span title={BADGE[kind].tip} style={{ flex: "none", width: 17, height: 17, borderRadius: kind === "method" ? 9 : 4, background: BADGE[kind].bg, color: "#fff", fontFamily: "Arial, sans-serif", fontSize: 11, fontWeight: 700, lineHeight: "17px", textAlign: "center" }}>{BADGE[kind].t}</span>
);

// Where character `index` of the coloured layer is on screen.
function charRect(root, index) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let left = index, node;
  while ((node = walk.nextNode())) {
    if (left < node.length) {
      const r = document.createRange();
      r.setStart(node, left); r.setEnd(node, left + 1);
      return r.getBoundingClientRect();
    }
    left -= node.length;
  }
  return null;
}

const GAP = 4, EDGE = 6;

export default function MemberList({ list, pre, ta }) {
  const box = useRef(null);
  const rows = useRef(null);

  // Straight onto the element, not through state: it has to keep up with scrolling.
  const place = () => {
    const el = box.current;
    if (!el || !pre.current || !ta.current) return;
    const dot = charRect(pre.current, list.dot), edit = ta.current.getBoundingClientRect();
    // Scrolled out of the editor or the page, or under the bar at the top: nothing to point at.
    el.style.visibility = "hidden"; // so the list itself is not what is found there
    const seen = dot && document.elementFromPoint((dot.left + dot.right) / 2, (dot.top + dot.bottom) / 2) === ta.current;
    if (seen) el.style.visibility = "visible";
    if (!seen) return;
    // Lessons are drawn 1.25 times larger on a wide screen (App.jsx): so is the list.
    const k = edit.width / (ta.current.offsetWidth || edit.width) || 1;
    const vv = window.visualViewport; // a phone keyboard takes away the lower part of the screen
    const top = vv ? vv.offsetTop : 0, bottom = top + (vv ? vv.height : window.innerHeight);
    const left = vv ? vv.offsetLeft : 0, right = left + Math.min(vv ? vv.width : Infinity, document.documentElement.clientWidth);
    const below = bottom - dot.bottom - GAP - EDGE, above = dot.top - top - GAP - EDGE;
    const was = rows.current.scrollTop; // measuring at full height would send it back to the top
    el.style.zoom = k;
    el.style.maxHeight = "none";
    rows.current.style.maxHeight = "none";
    el.style.width = `${Math.min(600, (right - left - 2 * EDGE) / k)}px`;
    // At most 300px, and less than half of a small screen (a zoomed-in projector), so code stays in view.
    const want = Math.min(el.offsetHeight * k, 300 * k, Math.max(130 * k, (bottom - top) * 0.45));
    const down = below >= Math.min(want, 150 * k) || below >= above;
    const h = Math.min(want, Math.max(down ? below : above, 0));
    el.style.maxHeight = `${h / k}px`;
    rows.current.style.maxHeight = "";
    rows.current.scrollTop = was;
    const w = el.offsetWidth * k;
    // Lengths on a zoomed element are multiplied by the zoom, so divide first.
    el.style.left = `${Math.max(left + EDGE, Math.min(dot.left, right - EDGE - w)) / k}px`;
    el.style.top = `${(down ? dot.bottom + GAP : dot.top - GAP - h) / k}px`;
  };

  useLayoutEffect(() => { if (rows.current) rows.current.scrollTop = 0; }, [list.dot, list.prefix]);
  useLayoutEffect(() => {
    place();
    const vv = window.visualViewport;
    const onScroll = (e) => { if (!box.current?.contains(e.target)) place(); };
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", place);
    vv?.addEventListener("resize", place);
    vv?.addEventListener("scroll", place);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", place);
      vv?.removeEventListener("resize", place);
      vv?.removeEventListener("scroll", place);
    };
  });

  const n = list.prefix.length;
  return createPortal(
    // A press on the list (to scroll it) must not take the caret out of the editor.
    <div ref={box} data-fh-members role="note" aria-label={`What ${list.title} offers`} onMouseDown={(e) => e.preventDefault()}
      style={{ position: "fixed", left: 0, top: 0, zIndex: 3000, visibility: "hidden", display: "flex", flexDirection: "column", boxSizing: "border-box", overflow: "hidden",
        background: T.card, color: T.text, border: `1.5px solid ${T.blue}`, borderRadius: 8, boxShadow: "0 6px 22px rgba(22,41,74,.24)", fontFamily: FONT, cursor: "default", userSelect: "none", textAlign: "left" }}>
      <div style={{ flex: "none", display: "flex", gap: 10, alignItems: "baseline", padding: "4px 10px", background: tint(T.blue, "14"), borderBottom: `1px solid ${T.border}`, fontSize: 12, color: T.slate, whiteSpace: "nowrap" }}>
        <strong style={{ fontFamily: CODE_FONT, fontSize: 13, color: T.text, flex: "0 1 auto", overflow: "hidden", textOverflow: "ellipsis" }}>{list.title}</strong>
        <span style={{ flex: "1 1000 0", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{list.isStatic ? "used on the class name" : "what this object has"}</span>
        <span style={{ flex: "none" }}>To read, then type · Esc hides</span>
      </div>
      <div ref={rows} style={{ flex: "1 1 auto", minHeight: 0, overflowY: "auto", overscrollBehavior: "contain", padding: "2px 0" }}>
        {list.items.map((x) => (
          <div key={x.kind + x.sig} data-member={x.name} style={{ display: "flex", gap: 8, padding: "3px 10px", borderBottom: `1px solid ${T.surface}` }}>
            <Badge kind={x.kind} />
            <div style={{ minWidth: 0, display: "flex", flexWrap: "wrap", columnGap: 12, alignItems: "baseline" }}>
              <span style={{ fontFamily: CODE_FONT, fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0', fontSize: 14, lineHeight: 1.4, overflowWrap: "anywhere" }}>
                <strong>{n > 0 && <span style={{ background: tint(T.amber, "55") }}>{x.sig.slice(0, n)}</span>}{x.sig.slice(n, x.name.length)}</strong>{x.sig.slice(x.name.length)}
                <span style={{ color: T.purple }}> : {x.ret}</span>
              </span>
              {x.note && <span style={{ fontSize: 13.5, lineHeight: 1.4, color: T.slate }}>{x.note}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>,
    document.body,
  );
}
