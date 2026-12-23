// ── The Extra Mile on a lesson page ──
// ExtraNote: a short "good to know", closed until the student opens it.
// ExtraPage: the optional page after "Quiz & Finish" (content: src/extra/).
// Both say plainly that they can be skipped.
import { useState } from "react";
import { T, MONO, CODE_FONT, tint } from "./theme.js";

const text = { color: T.slate, fontSize: 15.5, lineHeight: 1.75, margin: "0 0 14px", maxWidth: "78ch" };

export function ExtraNote({ note }) {
  const [open, setOpen] = useState(false);
  return (
    <div data-extra-note style={{ marginTop: 22, border: `1.5px dashed ${tint(T.teal, "77")}`, borderRadius: 10, background: tint(T.teal, "0A"), maxWidth: "90ch" }}>
      <button onClick={() => setOpen(!open)} aria-expanded={open} style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap", width: "100%", textAlign: "left", background: "none", border: "none", padding: "11px 16px", cursor: "pointer", fontFamily: "inherit", fontSize: 14.5, color: T.text }}>
        <span aria-hidden="true">🥾</span>
        <span style={{ fontWeight: 700, color: T.teal }}>Extra Mile:</span>
        <span style={{ fontWeight: 600 }}>{note.title}</span>
        <span style={{ fontSize: 12.5, color: T.slate }}>good to know, OK to skip</span>
        <span aria-hidden="true" style={{ marginLeft: "auto", color: T.teal }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && <div style={{ padding: "0 16px 13px", fontSize: 14.5, color: T.slate, lineHeight: 1.7 }}>{note.body}</div>}
    </div>
  );
}

// exercise: the page's program, already drawn by the lesson frame (Lesson.jsx <Ex>).
export function ExtraPage({ title, page, done, exercise }) {
  return (
    <div data-extra-page>
      <div style={{ background: tint(done ? T.green : T.teal, "10"), border: `1.5px solid ${tint(done ? T.green : T.teal, "66")}`, borderRadius: 12, padding: "12px 16px", marginBottom: 20, fontSize: 14.5, color: T.slate, lineHeight: 1.65, maxWidth: "90ch" }}>
        {done
          ? <><strong style={{ color: T.green }}>🥾 You walked this Extra Mile.</strong> It shows on your dashboard.</>
          : <><strong style={{ color: T.teal }}>🥾 This page is optional. It's OK to skip it.</strong> It is for those who want to know more. It is not needed for the lesson, the tests or your course %.</>}
      </div>
      <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.6, color: T.bronze, marginBottom: 4 }}>THE EXTRA MILE</div>
      <h2 style={{ fontSize: "clamp(22px, 2.4vw, 30px)", color: T.text, margin: "0 0 12px", fontWeight: 700, letterSpacing: -0.3 }}>{title}</h2>
      {page.text.map((x, i) => <p key={i} style={text}>{x}</p>)}
      {page.code && (
        <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, overflow: "hidden", background: T.codeBg, margin: "0 0 16px", maxWidth: "90ch" }}>
          <div style={{ padding: "6px 12px", background: T.deep, fontSize: 12.5, color: T.slate }}>{page.code.title}</div>
          <pre style={{ margin: 0, padding: "10px 14px", fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 14, lineHeight: 1.6, color: T.text, whiteSpace: "pre", overflowX: "auto" }}>{page.code.code}</pre>
        </div>
      )}
      {(page.more || []).map((x, i) => <p key={i} style={text}>{x}</p>)}
      <div style={{ background: tint(T.purple, "10"), border: `1px solid ${tint(T.purple, "44")}`, borderLeft: `4px solid ${T.purple}`, borderRadius: 10, padding: "12px 16px", fontSize: 14.5, color: T.slate, lineHeight: 1.65, maxWidth: "90ch" }}>
        🔑 <strong style={{ color: T.purple }}>Worth remembering:</strong> {page.idea}
      </div>
      {exercise}
    </div>
  );
}
