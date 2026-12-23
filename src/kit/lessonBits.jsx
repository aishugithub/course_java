// ── Small shared styles for the Module 13 lessons (windows) ──
import { T, CODE_FONT, MONO, tint } from "./theme.js";

export const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
export const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre", color: T.text };
export const kicker = { fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 };
export const say = { fontSize: 14, color: T.slate, lineHeight: 1.6, marginTop: 6 };
export const row = { display: "flex", gap: 14, flexWrap: "wrap", alignItems: "flex-start", margin: "8px 0" };
export const hot = { background: tint(T.amber, "44"), margin: "0 -12px", padding: "0 12px" };

export function Slider({ label, value, min, max, step = 1, onChange, col = T.navy }) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, color: T.slate }}>
      <span style={{ width: 62, fontWeight: 700, color: col }}>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} style={{ accentColor: col, width: 150 }} />
      <span style={{ fontFamily: CODE_FONT, minWidth: 34 }}>{value}</span>
    </label>
  );
}

export function Table({ head, rows }) {
  const cell = { padding: "7px 10px", border: `1px solid ${T.border}`, textAlign: "left", verticalAlign: "top" };
  return (
    <div style={{ overflowX: "auto", margin: "8px 0 12px" }}>
      <table style={{ borderCollapse: "collapse", fontSize: 14, color: T.slate, background: T.card }}>
        <thead><tr>{head.map((h) => <th key={h} style={{ ...cell, background: T.deep, color: T.text }}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ ...cell, fontFamily: j === 0 ? CODE_FONT : "inherit" }}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
