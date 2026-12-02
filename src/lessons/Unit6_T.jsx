import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "6px 12px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── Flashcards ──
const CARDS = [
  ["Control statement", T.blue, "A statement that changes the order in which a program's statements run, instead of plain top to bottom.", "Traffic signals deciding which road moves", "if, switch, for, break"],
  ["Selection (decision)", T.blue, "Chooses which block runs, based on a condition or a value.", "A fork in the road", "if (marks >= 40) { … } else { … }"],
  ["Iteration (loop)", T.green, "Repeats a block while a condition is true.", "Laps round a running track", "for (int i = 1; i <= 10; i++)"],
  ["Jump", T.red, "Transfers control elsewhere at once: break, continue, return.", "An emergency exit", "if (found) break;"],
  ["Entry-controlled loop", T.teal, "Tests the condition before each round, so it may run zero times (while, for).", "A guard checks your ticket at the gate", "while (i <= 5) { … }"],
  ["Exit-controlled loop", T.purple, "Tests the condition after each round, so it runs at least once (do-while).", "Taste the dish, then decide if it needs more salt", "do { … } while (i <= 5);"],
];

function Flashcards() {
  const [flip, setFlip] = useState({});
  return (
    <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", margin: "6px 0 10px" }}>
      {CARDS.map(([term, col, def, ex, code], i) => (
        <div key={term} onClick={() => setFlip({ ...flip, [i]: !flip[i] })} style={{ cursor: "pointer", minHeight: 150, border: `2px solid ${col}`, borderRadius: 14, padding: "12px 14px", background: flip[i] ? tint(col, "0C") : T.card }}>
          {!flip[i] ? (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 6 }}>
              <div style={{ fontSize: 19, fontWeight: 700, color: col, textAlign: "center" }}>{term}</div>
              <div style={{ fontSize: 12, color: T.muted }}>Say the definition aloud, then tap</div>
            </div>
          ) : (
            <div style={{ fontSize: 13.5, color: T.slate, lineHeight: 1.55 }}>
              <div style={{ fontWeight: 700, color: col, marginBottom: 3 }}>{term}</div>
              {def}
              <div style={{ marginTop: 6 }}>🌍 {ex}</div>
              <div style={{ marginTop: 6, fontFamily: CODE_FONT, fontSize: 12.5, color: T.navy, background: T.codeBg, borderRadius: 6, padding: "3px 7px" }}>{code}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Differences ──
const DIFFS = {
  loop: { a: "while", b: "do-while", rows: [
    ["Entry-controlled", "a"], ["Exit-controlled", "b"], ["Condition tested before the body", "a"],
    ["Condition tested after the body", "b"], ["May run zero times", "a"], ["Runs at least once", "b"],
    ["No semicolon after while (…)", "a"], ["Semicolon after while (…);", "b"],
  ] },
  jump: { a: "break", b: "continue", rows: [
    ["Ends the loop completely", "a"], ["Ends only the current round", "b"], ["Control goes to the line after the loop", "a"],
    ["Control goes to the next test (and i++ in a for)", "b"], ["Also used in switch", "a"], ["Used only in loops", "b"],
  ] },
  sel: { a: "if-else ladder", b: "switch", rows: [
    ["Can test ranges and any boolean condition", "a"], ["Matches one value against fixed constants", "b"], ["Works with any type in the condition", "a"],
    ["Works with int, char, String, enum (not double, boolean)", "b"], ["Stops at the first true condition", "a"], ["Falls through without break", "b"],
  ] },
  fw: { a: "for", b: "while", rows: [
    ["Start, test and step on one line", "a"], ["Only the test in the brackets", "b"], ["Best when the number of rounds is known", "a"],
    ["Best when the number of rounds is not known", "b"], ["for (int i = 1; i <= 10; i++)", "a"], ["while (n > 0)", "b"],
  ] },
};

function DiffTable() {
  const [k, setK] = useState("loop");
  const [pick, setPick] = useState({});
  const d = DIFFS[k];
  const placed = (side) => d.rows.filter(([t, a]) => pick[k + t] === side && a === side).map(([t]) => t);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {Object.entries(DIFFS).map(([key, v]) => <button key={key} onClick={() => setK(key)} style={{ ...pill(k === key), fontFamily: CODE_FONT }}>{v.a} vs {v.b}</button>)}
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        {d.rows.map(([t, a]) => {
          const p = pick[k + t];
          if (p === a) return null;
          return (
            <div key={t} style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${p ? T.red : T.border}`, borderRadius: 10, padding: "6px 10px", background: T.card }}>
              <span style={{ flex: "1 1 240px", fontSize: 14 }}>{t}</span>
              <button onClick={() => setPick({ ...pick, [k + t]: "a" })} style={{ ...pill(false, T.purple), fontFamily: CODE_FONT }}>← {d.a}</button>
              <button onClick={() => setPick({ ...pick, [k + t]: "b" })} style={{ ...pill(false, T.teal), fontFamily: CODE_FONT }}>{d.b} →</button>
              {p && <span style={{ fontSize: 12.5, color: T.red }}>Not that one</span>}
            </div>
          );
        })}
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12, fontSize: 14 }}>
        <thead><tr>{[d.a, d.b].map((h, i) => <th key={h} style={{ textAlign: "left", padding: "8px 10px", fontFamily: CODE_FONT, background: tint(i ? T.teal : T.purple, "14"), color: i ? T.teal : T.purple, border: `1px solid ${T.border}` }}>{h}</th>)}</tr></thead>
        <tbody>
          {Array.from({ length: d.rows.length / 2 }).map((_, r) => (
            <tr key={r}>{["a", "b"].map((s) => <td key={s} style={{ padding: "7px 10px", border: `1px solid ${T.border}`, color: T.slate, background: T.card, height: 22 }}>{placed(s)[r] || ""}</td>)}</tr>
          ))}
        </tbody>
      </table>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Sort every statement; the exam-ready table fills itself in.</div>
    </div>
  );
}

// ── Long answer ──
const PARTS = [
  ["Definition", "Control statements change the order in which statements run. Without them a program runs every line once, top to bottom. Java has three kinds: selection, iteration and jump."],
  ["1. Selection: if, if-else", "if runs a block only when its boolean condition is true; if-else picks one of two blocks. Example: if (marks >= 40) System.out.println(\"Pass\"); else System.out.println(\"Fail\");"],
  ["2. Selection: else-if ladder, nested if", "An else-if ladder tests conditions top to bottom and runs the first true one (grade calculator). A nested if is an if inside another if (largest of three)."],
  ["3. Selection: switch", "Matches one expression (int, char, String, enum) against case constants; break ends each case, default handles no match. Example: menu calculator with case 1 to case 4."],
  ["4. Iteration: while", "Entry-controlled: tests first, may run zero times. Example: while (n > 0) { sum += n % 10; n /= 10; }"],
  ["5. Iteration: do-while", "Exit-controlled: runs the body, then tests, so it runs at least once. Ends with while (condition); Example: menus that ask \"again?\"."],
  ["6. Iteration: for", "Start, test and step on one line; best when the count is known. Example: for (int i = 1; i <= 10; i++) System.out.println(7 * i);"],
  ["7. Jump: break, continue, return", "break leaves the loop or switch at once; continue skips to the next round; return leaves the method. Example: break at the first divisor in a prime check."],
  ["Flowchart or program", "Draw a small flowchart for if-else and for a loop (diamond = condition, arrow back = repeat), or write one short program that uses an if, a switch and a loop, with its output."],
];

function LongAnswer() {
  const [open, setOpen] = useState({});
  const [tick, setTick] = useState({});
  const n = PARTS.filter((_, i) => tick[i]).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ border: `1.5px solid ${T.amber}`, background: tint(T.amber, "12"), borderRadius: 12, padding: "10px 14px", fontSize: 15, marginBottom: 10 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>QUESTION BANK</span><br />
        <strong>Explain the control statements in Java with examples.</strong>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 8 }}>Write your answer on paper first. Then open each part, compare, and tick it if yours had it.</div>
      {PARTS.map(([h, txt], i) => (
        <div key={h} style={{ border: `1px solid ${tick[i] ? T.green : T.border}`, borderRadius: 10, background: T.card, marginBottom: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px" }}>
            <input type="checkbox" checked={!!tick[i]} onChange={() => setTick({ ...tick, [i]: !tick[i] })} style={{ accentColor: T.green, width: 17, height: 17 }} />
            <span onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ flex: 1, cursor: "pointer", fontWeight: 700, fontSize: 14.5 }}>{h}</span>
            <span onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ cursor: "pointer", color: T.muted }}>{open[i] ? "▲" : "▼ model"}</span>
          </div>
          {open[i] && <div style={{ padding: "0 12px 10px 37px", fontSize: 14, color: T.slate, lineHeight: 1.65 }}>{txt}</div>}
        </div>
      ))}
      <div style={{ fontSize: 14, marginTop: 8, color: n === PARTS.length ? T.green : T.slate }}>Your answer covered <strong>{n} / {PARTS.length}</strong> parts.{n === PARTS.length && " Full marks shape ✓"}</div>
    </div>
  );
}

// ── QB program finder ──
const QB = [
  ["Positive, negative or zero", "else-if ladder", "Lesson 6.1"],
  ["Largest of three numbers", "if with && (or nested if)", "Lesson 6.1"],
  ["Grade calculator", "else-if ladder, strictest first", "Lesson 6.1"],
  ["Leap year", "(y % 4 == 0 && y % 100 != 0) || y % 400 == 0", "Lesson 5.3"],
  ["Menu-driven calculator", "switch with break and default", "Lesson 6.2"],
  ["Multiplication table", "for, 1 to 10", "Lesson 6.3"],
  ["Factorial", "for, long accumulator starting at 1", "Lesson 6.4"],
  ["Fibonacci series", "a, b, next: compute next first", "Lesson 6.4"],
  ["Palindrome number", "reverse with % 10, / 10; compare with a copy", "Lesson 6.4"],
  ["Armstrong number", "sum of cubes of digits == n", "Lesson 6.4"],
  ["Prime check", "flag + for from 2 + break", "Lesson 6.5"],
];
function Finder() {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ display: "grid", gap: 6, gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", margin: "6px 0 10px" }}>
      {QB.map(([q, how, where], i) => (
        <div key={q} onClick={() => setOpen(open === i ? null : i)} style={{ cursor: "pointer", border: `1.5px solid ${open === i ? T.green : T.border}`, borderRadius: 10, padding: "8px 12px", background: open === i ? tint(T.green, "08") : T.card }}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>{q}</div>
          {open === i ? <div style={{ fontSize: 13, marginTop: 4 }}><span style={{ fontFamily: CODE_FONT, color: T.green }}>{how}</span><br /><span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>{where}</span></div>
            : <div style={{ fontSize: 12, color: T.muted }}>Name the key idea, then tap</div>}
        </div>
      ))}
    </div>
  );
}

const PROGRAM = `public class Main {
    public static void main(String[] args) {
        int n = 5;
        if (n % 2 == 0) {                    // selection: if-else
            System.out.println(n + " is even");
        } else {
            System.out.println(n + " is odd");
        }
        switch (n) {                         // selection: switch
            case 5: System.out.println("Five"); break;
            default: System.out.println("Other");
        }
        long fact = 1;
        for (int i = 1; i <= n; i++) {       // iteration: for
            fact *= i;
        }
        System.out.println(n + "! = " + fact);
        int i = 1;
        while (true) {                       // iteration: while
            if (i > 3) break;                // jump: break
            System.out.println("Round " + i);
            i++;
        }
    }
}
// Output:
// 5 is odd
// Five
// 5! = 120
// Round 1
// Round 2
// Round 3`;

const sections = [
  {
    label: "Flashcards", kicker: "DEFINITIONS", title: "Six terms, one line each",
    blocks: [
      <P>Every control-statement answer is built from these words. Say each definition aloud before you flip the card.</P>,
      <Flashcards />,
      <KeyIdea>Three families: <strong>selection</strong> chooses, <strong>iteration</strong> repeats, <strong>jump</strong> leaves.</KeyIdea>,
    ],
  },
  {
    label: "Differences", kicker: "DIFFERENTIATE", title: "Four pairs examiners love",
    blocks: [
      <P>Sort the statements; the answer table builds itself.</P>,
      <DiffTable />,
      <KeyIdea>Write differences as a two-column table, each row comparing the <em>same</em> aspect, with an example row at the end.</KeyIdea>,
    ],
  },
  {
    label: "Long Answer", kicker: "LONG ANSWER", title: "Control statements",
    blocks: [
      <P>The question bank's control-statements question (syllabus Unit I). A full answer has a definition, every statement with an example, and a program or flowchart:</P>,
      <LongAnswer />,
      <CodeBlock title="The example program to write (every family, with outputs)" code={PROGRAM} />,
      <Note color={T.purple} icon="💡">Memory trick: <strong>"Select, Spin, Spring"</strong>: Selection (if, switch), Spin = iteration (while, do-while, for), Spring = jump (break, continue, return).</Note>,
      <KeyIdea>Definition + three families + one example each + a program with output = a complete answer.</KeyIdea>,
    ],
  },
  {
    label: "QB Programs", kicker: "PROGRAM QUESTIONS", title: "Eleven programs, one key idea each",
    blocks: [
      <P>Every branching and looping program in the question bank. Before tapping, say the one idea that cracks it:</P>,
      <Finder />,
      <KeyIdea>In the exam, write the key idea as a comment above your code. If the program has a small slip, the examiner can still see you knew the method.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which is NOT a selection statement?", options: ["if", "switch", "if-else ladder", "do-while"], answer: 3, explain: "do-while is an iteration (loop) statement. if and switch choose; loops repeat." },
  { q: "Which loop is guaranteed to run its body at least once?", options: ["for", "while", "do-while", "None"], answer: 2, explain: "do-while is exit-controlled: it tests after the body." },
  { q: "break inside a switch case…", options: ["Ends the program", "Ends the switch so the next case doesn't run", "Skips to the next case", "Is a compile error"], answer: 1, explain: "Without break, execution falls through into the next case." },
  { q: "Which statement skips just the current round of a loop?", options: ["break", "continue", "return", "exit"], answer: 1, explain: "continue goes straight to the next round; break leaves the loop." },
];

export default function Unit6_T(props) {
  return (
    <LessonShell {...props} unitId="Unit6_T" crumb="MODULE 6 › THEORY CORNER" title="Theory Corner: Control Statements"
      sections={sections} quiz={quiz}
      next={{ title: "Module 6 complete! Next: Module 7 — Arrays", text: "One variable, a hundred marks: loop over a row of boxes for the largest, the sum and the reverse, then step up to 2-D matrices." }} />
  );
}
