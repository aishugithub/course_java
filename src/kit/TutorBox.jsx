// ── "Ask the tutor" ──
// A small chat box under an exercise's result. The tutor already knows the task, the
// student's code and the last error (tutorContext in src/shell/tutor.js), so the student
// only asks. It gives a nudge, never the program, and never types into the editor.
// Closed until clicked. Replies are shown as plain text.

import { useEffect, useRef, useState } from "react";
import { T, CODE_FONT, tint } from "./theme.js";
import { askTutor, useQuestionsLeft, MAX_QUESTION, TROUBLE } from "../shell/tutor.js";
import { tutorSwitch } from "../shell/visibility.js";
import { OffTag } from "../shell/TeacherBanner.jsx";

// `code` between backticks in a reply is shown in the code font; nothing else is formatted.
const withCode = (text) => text.split(/`([^`\n]+)`/).map((s, i) =>
  i % 2 ? <code key={i} style={{ fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: "0.94em" }}>{s}</code> : s);

// getContext(): { spec, code, context } as they are at the moment of asking.
export default function TutorBox({ getContext, passed }) {
  const [open, setOpen] = useState(false);
  const [talk, setTalk] = useState([]);   // [{ me, text, trouble }]
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const left = useQuestionsLeft();
  const field = useRef(null);
  const list = useRef(null);
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  useEffect(() => { if (open) field.current?.focus({ preventScroll: true }); }, [open]);
  // Keep the newest message in view, inside the box only (the page does not move).
  useEffect(() => { if (list.current) list.current.scrollTop = list.current.scrollHeight; }, [talk, busy, open]);

  if (passed && !talk.length) return null;

  const ask = async () => {
    const question = text.trim();
    if (!question || busy) return;
    setText(""); setBusy(true);
    setTalk((t) => [...t, { me: true, text: question }]);
    let r;
    try { r = await askTutor({ question, ...getContext(), history: talk.filter((m) => !m.trouble).slice(-4).map(({ me, text: said }) => ({ me: !!me, text: said })) }); } catch { r = { ok: false, why: "DOWN" }; }
    if (!alive.current) return;
    setBusy(false);
    if (r.ok) { setTalk((t) => [...t, { text: r.reply }]); return; }
    // Not answered: the question goes back into the field, so nothing is typed twice.
    setTalk((t) => [...t.slice(0, -1), { trouble: true, text: TROUBLE[r.why] || TROUBLE.DOWN }]);
    setText((now) => now || question);
  };

  if (!open) return (
    <button data-tutor-open onClick={() => setOpen(true)}
      style={{ marginTop: 12, padding: "9px 16px", borderRadius: 8, border: `1.5px solid ${T.purple}`, background: T.card, color: T.purple, fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>
      💬 Ask the tutor
    </button>
  );

  const canAsk = !!text.trim() && !busy;
  return (
    <section data-tutor aria-label="Ask the tutor" style={{ marginTop: 12, background: tint(T.purple, "0C"), border: `1px solid ${tint(T.purple, "55")}`, borderRadius: 10, padding: "10px 12px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <strong style={{ fontSize: 14.5, color: T.purple }}>💬 Ask the tutor</strong>
        {tutorSwitch() === "off" && <OffTag />}
        <span style={{ marginLeft: "auto", fontSize: 12.5, color: T.slate }}>{left === null ? "" : `${left} question${left === 1 ? "" : "s"} left today`}</span>
        <button onClick={() => setOpen(false)} aria-label="Close the tutor" style={{ border: "none", background: "none", color: T.slate, fontSize: 18, lineHeight: 1, cursor: "pointer", padding: 4 }}>×</button>
      </div>
      <div style={{ fontSize: 12.5, color: T.slate, lineHeight: 1.5, margin: "2px 0 8px" }}>
        It gives hints, not answers, and it can be wrong. Your question and your code go to an AI service, without your name. Your teacher can see your questions and the replies.
      </div>

      <div ref={list} role="log" aria-live="polite" style={{ maxHeight: "min(320px, calc(var(--fh-vh, 1vh) * 50))", overflowY: "auto" }}>
        {talk.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.me ? "flex-end" : "flex-start", marginBottom: 8 }}>
            <div style={{ maxWidth: "88%", padding: "8px 12px", borderRadius: 10, fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap", overflowWrap: "anywhere",
              color: m.trouble ? T.orange : T.text, background: m.me ? tint(T.purple, "1C") : T.card, border: `1px solid ${m.trouble ? tint(T.orange, "66") : m.me ? "transparent" : T.border}` }}>
              {m.me ? m.text : withCode(m.text)}
            </div>
          </div>
        ))}
        {busy && <div style={{ fontSize: 13, color: T.slate, marginBottom: 8 }}>The tutor is thinking…</div>}
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
        <textarea ref={field} value={text} onChange={(e) => setText(e.target.value)} maxLength={MAX_QUESTION} rows={2}
          aria-label="Your question to the tutor" placeholder="What are you stuck on?"
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); ask(); } }}
          style={{ flex: 1, minWidth: 0, resize: "vertical", padding: "8px 10px", borderRadius: 8, border: `1px solid ${T.borderStrong}`, background: T.card, color: T.text, fontFamily: "inherit", fontSize: 16, lineHeight: 1.45 }} />
        <button onClick={ask} disabled={!canAsk}
          style={{ padding: "10px 18px", borderRadius: 8, border: "none", background: canAsk ? T.purple : T.borderStrong, color: "#fff", fontWeight: 700, fontSize: 14, cursor: canAsk ? "pointer" : "not-allowed", fontFamily: "inherit" }}>Ask</button>
      </div>
    </section>
  );
}
