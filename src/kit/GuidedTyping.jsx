// ── GuidedTyping: write a program line by line, with a comment for every line ──
// Used by the CA3 assignments (AssignmentShell.jsx) when a student picks
// "Guide me line by line". The model program (spec.solution) carries its own
// teaching comments: comment lines (// ...) belong to the code line under them.
// The student types only the code lines, one at a time; each line is shown
// with what it does and why. Spaces do not matter (outside "quotes"); every
// other character does. The indentation is put in for them. When the last
// line is typed, the program runs and its output is shown. gui: true (a window
// program, Unit V assignments): the finished window opens in a "Your window" box.

import { useEffect, useMemo, useRef, useState } from "react";
import { runJava } from "./javaRunner.js";
import { runProgram } from "./javaWindow.js";
import { useJavaWindow, WindowBox } from "./WindowBox.jsx";
import { T, CODE_FONT, MONO, tint } from "./theme.js";

// [{ line, notes[], gap }] from a program with comments.
export function guideSteps(src) {
  const steps = [];
  let notes = [], gap = false;
  for (const l of src.split("\n")) {
    const t = l.trim();
    if (!t) { gap = steps.length > 0; continue; }
    if (t.startsWith("//")) { notes.push(t.replace(/^\/\/\s?/, "")); continue; }
    steps.push({ line: l.replace(/\s+$/, ""), notes, gap });
    notes = []; gap = false;
  }
  return steps;
}

// The line without the spaces that do not matter (those outside quotes).
// at[k]: where character k of the result is in the line typed.
export function squashMap(s) {
  let out = "", q = null;
  const at = [];
  const keep = (i) => { out += s[i]; at.push(i); };
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { keep(i); if (c === "\\" && i + 1 < s.length) { keep(++i); continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'") { q = c; keep(i); continue; }
    if (!/\s/.test(c)) keep(i);
  }
  return { s: out, at };
}
export const squash = (s) => squashMap(s).s;

// A line the model program has no comment for: explain the common ones.
const AUTO = [
  [/^import java\.util\.Scanner;$/, "Scanner lives in the package java.util. import it, so Java knows where to find it."],
  [/^public class Main \{$/, "Every Java program lives inside a class. A public class Main must be saved in Main.java."],
  [/^public static void main\(String\[\] args\) \{$/, "main is where the program starts running: public (the JVM can call it), static (no object needed), void (returns nothing)."],
  [/^Scanner (\w+) = new Scanner\(System\.in\);$/, "Make a Scanner object that reads from System.in, the keyboard."],
  [/^System\.out\.print\(".*"\);$/, "print (not println) asks the question and keeps the cursor on the same line, so the user types the answer right after it."],
  [/^(int|long) (\w+) = (\w+)\.nextInt\(\);$/, (m) => `nextInt() waits for the user to type a whole number and press Enter; the number is stored in ${m[2]}.`],
  [/^double (\w+) = (\w+)\.nextDouble\(\);$/, (m) => `nextDouble() reads a number with a decimal point into ${m[1]}.`],
  [/^(\w+)\[(\w+)\] = (\w+)\.nextInt\(\);$/, (m) => `Read a whole number and store it in box ${m[2]} of the array.`],
  [/^int (\w+) = 0;$/, (m) => `${m[1]} starts at 0, and grows as the program runs.`],
  [/^int (\w+) = (-?\d+);$/, (m) => `A whole-number variable ${m[1]} that starts at ${m[2]}.`],
  [/^case \d+: .*break;$/, "Same pattern as the case above: case, the value, a colon, what to print, then break."],
  [/^(\w+) = '(\w)';$/, (m) => `Store the letter '${m[2]}' in ${m[1]} (a char takes single quotes).`],
  [/^\} else if \((.*)\) \{$/, (m) => `Close the block above. This else if is tested only when every condition above it was false: is ${m[1]}?`],
  [/^System\.out\.println\(\);$/, "println() with nothing inside just ends the line."],
  [/^System\.out\.println\(/, "println prints and then moves to the next line. Text in quotes is printed as it is; + joins a value to it."],
  [/^\} else \{$/, "Close the if block; else runs when the condition was false."],
  [/^\}$/, "Close the block that is open above (match each { with a })."],
];
export function autoNote(line) {
  const t = line.trim();
  for (const [re, say] of AUTO) { const m = re.exec(t); if (m) return typeof say === "function" ? say(m) : say; }
  return "Type it as shown, character by character.";
}

const indentOf = (l) => l.match(/^\s*/)[0];

export default function GuidedTyping({ solution, inputs = [], step = 0, onStep, onDone, done = false, gui = false }) {
  const steps = useMemo(() => guideSteps(solution), [solution]);
  const n = steps.length;
  const at = done ? n : Math.min(step, n);
  const [typed, setTyped] = useState("");
  const [tried, setTried] = useState(false);
  const [run, setRun] = useState(null);         // null | "busy" | result
  const inputRef = useRef(null);
  const paneRef = useRef(null);
  const win = useJavaWindow(gui);

  useEffect(() => { setTyped(""); setTried(false); inputRef.current?.focus({ preventScroll: true }); }, [at]);
  useEffect(() => { if (paneRef.current) paneRef.current.scrollTop = paneRef.current.scrollHeight; }, [at]);
  useEffect(() => {
    if (at < n || run) return;
    setRun("busy");
    const go = async () => {
      if (!gui) return runJava(solution, { inputs, timeoutMs: 8000 });
      await win.show();
      const res = await runProgram(solution, { inputs, timeoutMs: 20000, gui });
      win.watch(true);
      return res;
    };
    go().then(setRun, () => setRun({ stdout: "", error: { type: "the program could not run here" } }));
  }, [at, n]); // eslint-disable-line react-hooks/exhaustive-deps

  const cur = steps[at];
  const want = cur ? squash(cur.line) : "";
  const gm = squashMap(typed);
  const got = gm.s;
  const ok = cur && got === want;
  // How much of the line is right so far.
  let same = 0;
  while (same < got.length && got[same] === want[same]) same++;
  const off = got.length > 0 && same < got.length;

  const accept = () => {
    if (!cur) return;
    if (ok) { const next = at + 1; onStep?.(next); if (next >= n) onDone?.(); }
    else setTried(true);
  };
  const change = (v) => {
    setTyped(v);
    if (cur && squash(v) === want) { const next = at + 1; onStep?.(next); if (next >= n) onDone?.(); }
  };

  const noteBox = (notes) => notes.length > 0 && notes.map((t, i) => <div key={i}>{t}</div>);
  const cut = off ? gm.at[same] : 0;   // where the first wrong character is, in what was typed

  return (
    <div style={{ background: T.card, border: `1.5px solid ${at >= n ? tint(T.green, "66") : T.border}`, borderRadius: 14, padding: 18, marginTop: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, flexWrap: "wrap" }}>
        <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.2, fontWeight: 700, color: "#fff", background: T.purple, padding: "3px 8px", borderRadius: 5 }}>GUIDED</span>
        <span style={{ fontSize: 14, color: T.slate }}>{at >= n ? "Every line typed." : <>Line <strong>{at + 1}</strong> of {n}</>}</span>
        <div style={{ flex: 1, minWidth: 120, height: 6, background: T.surface, borderRadius: 99, overflow: "hidden" }}>
          <div style={{ width: `${(at / n) * 100}%`, height: "100%", background: at >= n ? T.green : T.purple, transition: "width .2s" }} />
        </div>
      </div>

      {/* the program so far, with its comments */}
      <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: 1.2, color: T.bronze, marginBottom: 4 }}>YOUR PROGRAM SO FAR</div>
      <pre ref={paneRef} style={{ margin: 0, fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13.5, lineHeight: 1.6, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 12px", maxHeight: 320, overflow: "auto", whiteSpace: "pre-wrap", color: T.text, userSelect: "none" }}>
        {at === 0 && <span style={{ color: T.muted }}>(empty: your first line goes here)</span>}
        {steps.slice(0, at).map((s, i) => (
          <div key={i}>
            {s.gap && <div>{" "}</div>}
            {s.notes.map((t, j) => <div key={j} style={{ color: T.green, fontStyle: "italic" }}>{indentOf(s.line)}{"// "}{t}</div>)}
            <div>{s.line || " "}</div>
          </div>
        ))}
        {cur && <div style={{ color: T.purple, fontWeight: 700 }}>{indentOf(cur.line)}{"▸ ..."}</div>}
      </pre>

      {cur ? (
        <div style={{ marginTop: 12 }}>
          <div style={{ background: tint(T.purple, "10"), border: `1px solid ${tint(T.purple, "44")}`, borderRadius: 10, padding: "10px 14px", fontSize: 14, color: T.text, lineHeight: 1.6 }}>
            <div style={{ fontWeight: 700, color: T.purple, marginBottom: 4 }}>💬 What this line does</div>
            {noteBox(cur.notes) || <div>{autoNote(cur.line)}</div>}
          </div>
          <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: 1.2, color: T.bronze, margin: "12px 0 4px" }}>TYPE THIS LINE (DON'T COPY: TYPING IT IS HOW IT STICKS)</div>
          <pre style={{ margin: 0, fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 15, background: T.surface, border: `1px dashed ${T.borderStrong}`, borderRadius: 8, padding: "8px 12px", color: T.text, userSelect: "none", whiteSpace: "pre-wrap" }}>{cur.line.trim()}</pre>
          <input ref={inputRef} value={typed} onChange={(e) => change(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); accept(); } }}
            onPaste={(e) => e.preventDefault()} onDrop={(e) => e.preventDefault()}
            spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" aria-label={`Type line ${at + 1}`}
            style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: 8, fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 15, padding: "10px 12px", borderRadius: 8, border: `2px solid ${off ? T.red : T.blue}`, background: "#fff", color: T.text, outline: "none" }} />
          <div style={{ fontSize: 13, marginTop: 6, minHeight: 20, color: off ? T.red : T.muted }}>
            {off
              ? <>✗ The part in red is not right yet: <code style={{ fontFamily: CODE_FONT, color: T.text }}>{typed.slice(0, cut).trimStart()}<span style={{ color: T.red, background: tint(T.red, "1A"), textDecoration: "underline" }}>{typed.slice(cut)}</span></code>. Compare it with the line above, character by character (capital letters, ; and brackets count).</>
              : tried ? "Not finished yet: the line is still shorter than the one shown." : "Spaces do not matter. The line is accepted as soon as it is right."}
          </div>
        </div>
      ) : (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontFamily: MONO, fontSize: 10, letterSpacing: 1.4, color: T.bronze, marginBottom: 4 }}>{`OUTPUT${inputs.length ? ` · the user types ${inputs.join(", ")}` : ""}`}</div>
          <div style={{ background: T.termBg, borderRadius: 10, padding: "10px 14px", minHeight: 50 }}>
            {run === "busy" || !run
              ? <div style={{ color: "#8EA0BF", fontFamily: CODE_FONT, fontSize: 13 }}>⏳ Running your program…</div>
              : <pre style={{ margin: 0, fontFamily: CODE_FONT, fontSize: 13.5, lineHeight: 1.55, whiteSpace: "pre-wrap", color: run.error ? T.termErr : T.termText }}>{(run.stdout + (gui ? win.live : "")) || (run.error ? `(${run.error.type})` : gui ? "(your window is open below)" : "(the program printed nothing)")}</pre>}
          </div>
        </div>
      )}
      {gui && <div style={{ display: cur ? "none" : "block" }}><WindowBox win={win} /></div>}
    </div>
  );
}
