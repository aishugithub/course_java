// ── "Resume later" (saved programs, src/shell/programs.js) ──
// Under every lesson program and every lab editor, for a signed-in student
// while the program is unsolved. Pressing it keeps the program, exactly as it
// is, in the student's account. Nothing else ever sends an unsolved program
// (no save on Run/Check, none on leaving the page). Once the program is solved
// the row says so plainly instead. Shows nothing for a guest, or when the
// backend does not keep programs yet (then the page is exactly as before).

import { T, tint } from "./theme.js";
import { savedLabel } from "../shell/programs.js";

export function SavedNote({ style }) {
  return <div style={{ fontSize: 13.5, fontWeight: 700, color: T.green, ...style }}>✓ Your program is saved.</div>;
}

export default function ResumeLater({ prog, passed, where = "lesson" }) {
  if (!prog.available) return null;
  if (passed) return prog.accountSolved ? <SavedNote style={{ marginTop: 10 }} /> : null;
  const { code, saved, status, starter } = prog;
  const line =
    status === "saving" ? "Saving…"
    : status === "error" ? "Could not save just now. Your work is still on this computer: please try again in a minute."
    : status === "expired" ? "Your sign-in has expired. Sign in again, then press Resume later."
    : saved && saved.code === code ? savedLabel(saved.at)
    : saved || code !== starter ? "Changes not saved yet"
    : "";
  const warn = status === "error" || status === "expired";
  return (
    <div style={{ marginTop: 12, display: "flex", gap: 12, alignItems: "flex-start", flexWrap: "wrap", background: tint(T.blue, "0C"), border: `1px solid ${tint(T.blue, "33")}`, borderRadius: 10, padding: "10px 12px" }}>
      <button onClick={prog.resume} disabled={status === "saving"}
        style={{ flex: "0 0 auto", padding: "9px 16px", borderRadius: 8, border: `1.5px solid ${T.blue}`, background: T.card, color: T.blue, fontWeight: 700, fontSize: 14, cursor: status === "saving" ? "wait" : "pointer", fontFamily: "inherit" }}>
        🔖 Resume later
      </button>
      <div style={{ flex: "1 1 240px", minWidth: 0 }}>
        <div style={{ fontSize: 13, color: T.slate, lineHeight: 1.55 }}>
          Out of time, or stuck on an error? Resume later keeps this unfinished program in your account, just as it
          is now. Open this {where} again on any computer, look for the error, and carry on from where you stopped.
        </div>
        {line && <div role="status" style={{ marginTop: 4, fontSize: 12.5, fontWeight: 700, color: warn ? T.red : status === "saving" ? T.muted : saved && saved.code === code ? T.green : T.bronze }}>{line}</div>}
      </div>
    </div>
  );
}
