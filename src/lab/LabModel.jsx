// ── Model program (teacher accounts only) ──
// The full lab program, for a teacher to project in class or to help a
// student who is stuck. The code comes from the backend (modelPrograms.js);
// LabPage shows this tab only when a teacher account got an answer.
// Projector-friendly: large code, line numbers, no ligatures, A- / A+,
// a Projector (full screen) button and a Copy button.

import { useEffect, useRef, useState } from "react";
import { T, MONO, CODE_FONT, tint } from "../kit/theme.js";
import { TeacherTag } from "../shell/TeacherBanner.jsx";

const SIZES = [15, 17, 19, 22, 26, 30];
const SIZE_KEY = "fh-lab-model-size";

// Darker than the editor's palette, so it still reads on a washed-out projector.
const C = { text: "#10203D", kw: "#6A2C8E", str: "#17663F", num: "#9A5414", fn: "#22509E", com: "#56657C" };
const KW = new Set("abstract assert boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new package private protected public return short static super switch synchronized this throw throws try var void while true false null".split(" "));
const BI = new Set("System String Scanner Math Integer Double Character Boolean Object Thread Runnable out in println print printf nextInt nextLine nextDouble next length charAt equals main args".split(" "));

function highlight(line) {
  const re = /(\/\/[^\n]*|\/\*.*?(?:\*\/|$))|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?)|(\b\d+(?:\.\d+)?[LlFfDd]?\b)|([A-Za-z_]\w*)|(\s+|.)/g;
  const out = [];
  let m, k = 0;
  while ((m = re.exec(line))) {
    const [t, com, str, num, word] = m;
    let style = { color: C.text };
    if (com) style = { color: C.com, fontStyle: "italic" };
    else if (str) style = { color: C.str };
    else if (num) style = { color: C.num };
    else if (word && KW.has(word)) style = { color: C.kw, fontWeight: 700 };
    else if (word && BI.has(word)) style = { color: C.fn };
    out.push(<span key={k++} style={style}>{t}</span>);
  }
  return out;
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* older browser or no permission */ }
  try {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch { return false; }
}

const btn = (bg, fg, border) => ({
  padding: "7px 13px", borderRadius: 8, border: `1.5px solid ${border || bg}`, background: bg, color: fg,
  fontWeight: 700, fontSize: 13.5, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap",
});

function ModelProgram({ code, part, index, count, size, setSize }) {
  const box = useRef(null);
  const [copied, setCopied] = useState("");
  // Projector view: the program fills the window (works everywhere) and, where
  // the browser allows it, the screen too. Esc or the button leaves it.
  const [full, setFull] = useState(false);
  const wasScreen = useRef(false);
  useEffect(() => {
    const f = () => {
      const on = document.fullscreenElement === box.current;
      if (wasScreen.current && !on) setFull(false);   // left full screen with Esc
      wasScreen.current = on;
    };
    const k = (e) => { if (e.key === "Escape") setFull(false); };
    document.addEventListener("fullscreenchange", f);
    if (full) window.addEventListener("keydown", k);
    return () => { document.removeEventListener("fullscreenchange", f); window.removeEventListener("keydown", k); };
  }, [full]);
  const lines = code.split("\n");
  const fs = full ? Math.max(size, 24) : size;
  const projector = () => {
    if (full) {
      setFull(false);
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    } else {
      setFull(true);
      try { box.current?.requestFullscreen?.()?.catch(() => {}); } catch { /* not allowed here: the window view is enough */ }
    }
  };
  const copy = async () => {
    const ok = await copyText(code);
    setCopied(ok ? "Copied ✓" : "Copy did not work: select the code and press Ctrl+C");
    setTimeout(() => setCopied(""), 2500);
  };
  const i = SIZES.indexOf(size);

  return (
    <div ref={box} data-model-program style={{ background: T.card, border: `1.5px solid ${T.amber}`, borderRadius: 14, padding: full ? "18px 26px" : 18, marginTop: 18,
      ...(full ? { position: "fixed", inset: 0, zIndex: 3000, overflow: "auto", boxSizing: "border-box", borderRadius: 0, marginTop: 0, border: "none" } : {}) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.2, fontWeight: 700, color: "#fff", background: T.navy, padding: "3px 8px", borderRadius: 5 }}>
          MODEL PROGRAM{count > 1 ? ` · PROGRAM ${index + 1} OF ${count}` : ""}
        </span>
        <span style={{ fontSize: full ? 22 : 17, fontWeight: 700, color: T.text, fontFamily: CODE_FONT, fontVariantLigatures: "none" }}>{part?.file}</span>
        <TeacherTag />
        <span style={{ marginLeft: "auto", display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
          <button onClick={() => setSize(SIZES[Math.max(0, i - 1)])} disabled={i <= 0} aria-label="Smaller code" style={{ ...btn(T.card, T.text, T.border), opacity: i <= 0 ? 0.45 : 1 }}>A−</button>
          <button onClick={() => setSize(SIZES[Math.min(SIZES.length - 1, i + 1)])} disabled={i >= SIZES.length - 1} aria-label="Larger code" style={{ ...btn(T.card, T.text, T.border), opacity: i >= SIZES.length - 1 ? 0.45 : 1 }}>A+</button>
          <button onClick={copy} style={btn(T.green, "#fff")}>📋 Copy</button>
          <button onClick={projector} style={btn(T.navy, "#fff")}>{full ? "✕ Leave projector view" : "⛶ Projector view"}</button>
        </span>
      </div>
      {copied && <div role="status" style={{ fontSize: 13, fontWeight: 700, color: copied.startsWith("Copied") ? T.green : T.red, marginBottom: 8 }}>{copied}</div>}
      <div style={{ background: T.codeBg, border: `1px solid ${T.borderStrong}`, borderRadius: 10, overflow: "auto", ...(full ? {} : { maxHeight: "78vh" }) }}>
        <pre data-model-code style={{ margin: 0, padding: "12px 0", fontFamily: CODE_FONT, fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0',
          fontSize: fs, lineHeight: 1.5, color: C.text, display: "table", minWidth: "100%", tabSize: 4 }}>
          {lines.map((l, n) => (
            <div key={n} style={{ display: "table-row" }}>
              <span aria-hidden style={{ display: "table-cell", textAlign: "right", padding: "0 14px 0 14px", color: T.muted, background: T.gutter, userSelect: "none", fontSize: "0.8em", verticalAlign: "top", borderRight: `1px solid ${T.border}` }}>{n + 1}</span>
              <span style={{ display: "table-cell", padding: "0 18px 0 14px", whiteSpace: "pre" }}>{l ? highlight(l) : " "}</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}

export default function LabModel({ exp, programs }) {
  const [size, setSizeState] = useState(() => {
    const s = Number(localStorage.getItem(SIZE_KEY));
    return SIZES.includes(s) ? s : 19;
  });
  const setSize = (s) => { setSizeState(s); try { localStorage.setItem(SIZE_KEY, String(s)); } catch { /* private mode */ } };
  return (
    <div>
      <div style={{ fontSize: 14.5, color: T.slate, lineHeight: 1.65, maxWidth: "86ch", background: tint(T.amber, "14"), border: `1px solid ${tint(T.amber, "55")}`, borderRadius: 10, padding: "10px 14px" }}>
        The full program for Experiment {exp.n}, to project in class or to help a student who is stuck. Students never see this tab:
        the programs are kept in the backend and sent only to a teacher account.
      </div>
      {programs.map((code, i) => (
        <ModelProgram key={i} code={code} part={exp.parts[i]} index={i} count={programs.length} size={size} setSize={setSize} />
      ))}
    </div>
  );
}
