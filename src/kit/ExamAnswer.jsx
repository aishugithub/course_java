// ── Two-level exam answer (Theory Corners) ──
// One answer serves two kinds of student. Green-bar "core" lines are the
// to-the-point answer (5 marks); blue-bar "more" lines are added for the full
// answer (14 marks in the final exam, 12 in the CA test). A 3-mark box on top gives the two-line version.
//
// Answer spec:
//   { id, tab, source, q, marks, three,
//     parts: [{ h, core: [item…], more: [item…], full: true? }],   // full: whole part only in the full answer
//     check: { short, full } }
// Item: "text with `code` and **bold**"
//     | { code, out?, run?, noRun?, gui? }   // gui: a window program (answerCheck runs it with a display)
//                                         // out = exact stdout; answerCheck() runs it (fragments are wrapped in main)
//     | { table: [[head…], [cell…], …] }
//     | { pre, title? }                // text diagram (tree, hierarchy)
//     | <JSX element>                  // e.g. a flowchart

import { useState } from "react";
import { T, MONO, CODE_FONT, tint } from "./theme.js";

const MODE_KEY = "fh-java-answer-mode";
const readMode = () => { try { return localStorage.getItem(MODE_KEY) || "full"; } catch { return "full"; } };

// `code` and **bold** inside plain strings
function Rich({ text }) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((s, i) =>
    s.startsWith("`") ? <code key={i}>{s.slice(1, -1)}</code>
      : s.startsWith("**") ? <strong key={i} style={{ color: T.text }}>{s.slice(2, -2)}</strong>
        : s);
}

function Item({ it }) {
  if (typeof it === "string") return <div style={{ margin: "3px 0" }}><Rich text={it} /></div>;
  if (it && it.$$typeof) return <div style={{ margin: "8px 0" }}>{it}</div>;
  if (it.code) return (
    <div style={{ margin: "8px 0", maxWidth: 760 }}>
      <pre style={{ margin: 0, padding: "9px 13px", background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: it.out ? "8px 8px 0 0" : 8, fontFamily: CODE_FONT, fontSize: 13.5, lineHeight: 1.55, color: T.text, whiteSpace: "pre-wrap" }}>{it.code}</pre>
      {it.out && (
        <pre style={{ margin: 0, padding: "7px 13px", background: T.termBg, color: T.termText, borderRadius: "0 0 8px 8px", fontFamily: CODE_FONT, fontSize: 13, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>
          <span style={{ color: T.termIn, fontFamily: MONO, fontSize: 11 }}>OUTPUT{"\n"}</span>{it.out}
        </pre>
      )}
    </div>
  );
  if (it.table) {
    const [head, ...rows] = it.table;
    return (
      <div style={{ overflowX: "auto", margin: "8px 0" }}>
        <table style={{ borderCollapse: "collapse", fontSize: 13.5, minWidth: "60%" }}>
          <thead><tr>{head.map((h) => <th key={h} style={{ textAlign: "left", padding: "6px 10px", border: `1px solid ${T.border}`, background: T.deep, color: T.text }}>{h}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ padding: "6px 10px", border: `1px solid ${T.border}`, background: T.card, color: j ? T.slate : T.text, fontWeight: j ? 400 : 600, verticalAlign: "top" }}><Rich text={c} /></td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  if (it.pre) return (
    <div style={{ margin: "8px 0", maxWidth: 760 }}>
      {it.title && <div style={{ fontSize: 12.5, color: T.muted, marginBottom: 3 }}>{it.title}</div>}
      <pre style={{ margin: 0, padding: "10px 14px", background: T.surface, border: `1px dashed ${T.borderStrong}`, borderRadius: 8, fontFamily: CODE_FONT, fontSize: 13, lineHeight: 1.45, color: T.navy, overflowX: "auto" }}>{it.pre}</pre>
    </div>
  );
  return null;
}

const bar = (col) => ({ borderLeft: `3px solid ${col}`, padding: "1px 0 1px 12px", margin: "6px 0" });

export function ExamAnswer({ a, mode, setMode }) {
  const [tick, setTick] = useState({});
  const short = mode === "short";
  const parts = a.parts.filter((p) => !(short && p.full));
  const n = parts.filter((p) => tick[p.h]).length;
  const modeBtn = (m, label, col) => (
    <button onClick={() => setMode(m)} style={{ padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5, border: `1.5px solid ${mode === m ? col : T.border}`, background: mode === m ? col : T.card, color: mode === m ? "#fff" : T.slate }}>{label}</button>
  );
  return (
    <div style={{ margin: "6px 0 10px", maxWidth: 900, fontSize: 14.5, color: T.slate, lineHeight: 1.65 }}>
      <div style={{ border: `1.5px solid ${T.amber}`, background: tint(T.amber, "12"), borderRadius: 12, padding: "10px 14px", marginBottom: 10 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>{a.source}{a.marks && ` · ${a.marks}`}</span><br />
        <strong style={{ fontSize: 16, color: T.text }}>{a.q}</strong>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 8 }}>
        {modeBtn("short", "⚡ Key points only (5 marks, about 1 page)", T.green)}
        {modeBtn("full", "📖 Full answer (14 marks, 3 to 4 pages)", T.blue)}
      </div>
      <div style={{ fontSize: 12.5, color: T.muted, marginBottom: 10 }}>
        <span style={{ color: T.green, fontWeight: 700 }}>▎green bar</span> must write, always ·{" "}
        <span style={{ color: T.blue, fontWeight: 700 }}>▎blue bar</span> add for the full answer (14 marks; 12 in the CA test) · tick a part when your answer on paper had it
      </div>

      {a.three && (
        <div style={{ background: T.deep, borderRadius: 10, padding: "9px 14px", margin: "0 0 10px", fontSize: 14 }}>
          <strong style={{ color: T.text }}>If it comes as a 3-mark question, write only this: </strong><Rich text={a.three} />
        </div>
      )}

      {parts.map((p, i) => (
        <div key={p.h} style={{ borderTop: `1px solid ${T.border}`, padding: "10px 0 6px" }}>
          <label style={{ display: "flex", alignItems: "center", gap: 9, cursor: "pointer", marginBottom: 2 }}>
            <input type="checkbox" checked={!!tick[p.h]} onChange={() => setTick({ ...tick, [p.h]: !tick[p.h] })} style={{ accentColor: T.green, width: 16, height: 16 }} />
            <span style={{ fontWeight: 700, fontSize: 15.5, color: T.text }}>{i + 1}. {p.h}</span>
            {p.full && <span style={{ fontSize: 11, fontFamily: MONO, color: T.blue, background: tint(T.blue, "12"), borderRadius: 6, padding: "1px 7px" }}>FULL ANSWER</span>}
          </label>
          {p.core && p.core.length > 0 && <div style={bar(p.full ? T.blue : T.green)}>{p.core.map((it, j) => <Item key={j} it={it} />)}</div>}
          {!short && p.more && p.more.length > 0 && <div style={bar(T.blue)}>{p.more.map((it, j) => <Item key={j} it={it} />)}</div>}
        </div>
      ))}

      {a.check && (
        <div style={{ background: tint(T.green, "10"), border: `1px solid ${tint(T.green, "44")}`, borderRadius: 10, padding: "9px 14px", marginTop: 10, fontSize: 14 }}>
          <strong style={{ color: T.green }}>Examiner's checklist. </strong>
          Key points: <Rich text={a.check.short} />{!short && a.check.full && <> Full answer adds: <Rich text={a.check.full} /></>}
        </div>
      )}
      <div style={{ fontSize: 14, marginTop: 8, color: n === parts.length ? T.green : T.slate }}>
        Your answer covered <strong>{n} / {parts.length}</strong> parts.{n === parts.length && " Full marks shape ✓"}
      </div>
    </div>
  );
}

// Several answers in one section: pills to pick the question. Mode is shared and remembered.
export default function ExamAnswers({ answers }) {
  const [k, setK] = useState(0);
  const [mode, setModeState] = useState(readMode);
  const setMode = (m) => { setModeState(m); try { localStorage.setItem(MODE_KEY, m); } catch { /* private mode */ } };
  return (
    <div>
      {answers.length > 1 && (
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
          {answers.map((a, i) => (
            <button key={a.id} onClick={() => setK(i)} style={{ padding: "6px 12px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13, border: `1.5px solid ${k === i ? T.bronze : T.border}`, background: k === i ? T.bronze : T.card, color: k === i ? "#fff" : T.slate }}>{a.tab}</button>
          ))}
        </div>
      )}
      <ExamAnswer key={answers[k].id} a={answers[k]} mode={mode} setMode={setMode} />
    </div>
  );
}

// The Theory Corner PDF (src/shell/theoryPdf.js) prints every answer, at every level.
ExamAnswers.print = ({ answers }) => ({ answers });

// Every code item that states an output, as a runnable program.
export function runnableItems(answers) {
  const list = [];
  for (const a of answers) for (const p of a.parts) for (const it of [...(p.core || []), ...(p.more || [])]) {
    if (!it || typeof it !== "object" || !it.code || (!it.out && !it.gui) || it.noRun) continue;
    let src = it.run || it.code;
    if (!/class\s+\w+/.test(src)) src = `public class Main {\n    public static void main(String[] args) {\n${src}\n    }\n}`;
    list.push({ where: `${a.id} › ${p.h}`, src, out: it.out || "", gui: !!it.gui });
  }
  return list;
}
