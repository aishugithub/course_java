// ── ▶ Run works like a real Java console ──
// RULE (Aishu, 2026-12-21; in CLAUDE.md): ▶ Run never types the test input. It runs the
// program the way any Java compiler/IDE would: when the program reads from the keyboard
// (Scanner), the output box shows a line where the student types the value and presses
// Enter. Only ✓ Check uses the tests' inputs (grade.js, lab/labRun.js gradeLab).
//
// How: the engine gets all of stdin at once and answers NEEDS_INPUT when a Scanner runs out
// of lines. So the program is run again from the start with every line typed so far
// (javaRunner.js skips the compile when the code is unchanged). The engine echoes each line
// it reads after its prompt, so the box reads like a terminal.

import { useEffect, useRef, useState } from "react";
import { T, CODE_FONT } from "./theme.js";

// A NeedsInput result is not an error on ▶ Run: the program is waiting for the student.
export const asConsole = (res) => (res?.error?.type === "NeedsInput" ? { ...res, error: null, waiting: true } : res);

// What the box shows at once when the student presses Enter, until the next run answers.
export const withTyped = (run, line) => ({ ...run, stdout: (run?.stdout || "") + line + "\n", waiting: false, pending: true });

// The line the student types on, right after the program's prompt.
export function ConsoleInput({ onSubmit }) {
  const [v, setV] = useState("");
  const box = useRef(null);
  useEffect(() => { box.current?.focus(); }, []);
  return (
    <input ref={box} value={v} onChange={(e) => setV(e.target.value)} spellCheck={false} autoComplete="off"
      aria-label="Type the input your program asks for, then press Enter"
      onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); onSubmit(v); } }}
      style={{ fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13.5, lineHeight: 1.55, color: T.termText, caretColor: T.termText,
        background: "rgba(255,255,255,.08)", border: "none", borderBottom: "1px dashed #8EA0BF", outline: "none",
        padding: "0 4px", margin: 0, width: "min(100%, 28ch)", verticalAlign: "baseline" }} />
  );
}

export function WaitingNote() {
  return (
    <div style={{ color: "#8EA0BF", fontFamily: CODE_FONT, fontSize: 12, marginTop: 6 }}>
      ⌨ Your program is waiting for input: type it above and press Enter.
    </div>
  );
}
