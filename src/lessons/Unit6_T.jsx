import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import ExamAnswers from "../kit/ExamAnswer.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "6px 12px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── Flashcards ──
const CARDS = [
  ["Control statement", T.blue, "A statement that changes the order in which a program's statements run, instead of plain top to bottom.", "Traffic signals deciding which road moves", "if, switch, for, break"],
  ["Selection (decision)", T.blue, "Chooses which block runs, based on a condition or a value.", "A fork in the road", "if (marks >= 40) { pass = true; } else { pass = false; }"],
  ["Iteration (loop)", T.green, "Repeats a block while a condition is true.", "Laps round a running track", "for (int i = 1; i <= 10; i++) { sum += i; }"],
  ["Jump", T.red, "Transfers control elsewhere at once: break, continue, return.", "An emergency exit", "if (found) break;"],
  ["Entry-controlled loop", T.teal, "Tests the condition before each round, so it may run zero times (while, for).", "A guard checks your ticket at the gate", "while (i <= 5) { i++; }"],
  ["Exit-controlled loop", T.purple, "Tests the condition after each round, so it runs at least once (do-while).", "Taste the dish, then decide if it needs more salt", "do { i++; } while (i <= 5);"],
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

// ── Flowcharts for the full answers ──
function Flow({ kind }) {
  const box = (x, y, w, h, label, col) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="5" fill={tint(col, "18")} stroke={col} strokeWidth="1.5" />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize="14" fill={T.text}>{label}</text>
    </g>
  );
  const dia = (cx, cy, label) => (
    <g>
      <polygon points={`${cx},${cy - 32} ${cx + 72},${cy} ${cx},${cy + 32} ${cx - 72},${cy}`} fill={tint(T.purple, "14")} stroke={T.purple} strokeWidth="1.5" />
      <text x={cx} y={cy + 5} textAnchor="middle" fontSize="14" fill={T.text}>{label}</text>
    </g>
  );
  const ln = (d) => <path d={d} fill="none" stroke={T.slate} strokeWidth="1.5" markerEnd="url(#fh-ar)" />;
  const tx = (x, y, s) => <text x={x} y={y} fontSize="12.5" fill={T.muted}>{s}</text>;
  const defs = (
    <defs><marker id="fh-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill={T.slate} /></marker></defs>
  );
  const head = (x, s) => <text x={x} y="18" textAnchor="middle" fontSize="14" fontWeight="700" fill={T.navy}>{s}</text>;
  if (kind === "ifelse") return (
    <svg viewBox="0 0 420 250" style={{ width: "100%", maxWidth: 420, background: T.card, border: `1px solid ${T.border}`, borderRadius: 10 }} role="img" aria-label="Flowchart of if-else">
      {defs}{head(210, "if-else")}
      {dia(210, 70, "condition?")}
      {box(20, 130, 120, 38, "if block", T.green)}
      {box(280, 130, 120, 38, "else block", T.red)}
      {box(150, 200, 120, 36, "next statement", T.blue)}
      {ln("M138 70 H80 V128")}{tx(92, 62, "true")}
      {ln("M282 70 H340 V128")}{tx(298, 62, "false")}
      {ln("M80 168 V218 H148")}{ln("M340 168 V218 H272")}
    </svg>
  );
  return (
    <svg viewBox="0 0 640 250" style={{ width: "100%", maxWidth: 640, background: T.card, border: `1px solid ${T.border}`, borderRadius: 10 }} role="img" aria-label="Flowcharts of while (entry-controlled) and do-while (exit-controlled)">
      {defs}
      {head(160, "while, for: entry-controlled")}
      {dia(160, 70, "condition?")}
      {box(100, 140, 120, 38, "body + update", T.teal)}
      {ln("M160 102 V138")}{tx(168, 124, "true")}
      {ln("M100 159 H50 V70 H86")}
      {ln("M232 70 H282")}{tx(240, 62, "false")}{tx(286, 75, "exit")}
      {head(480, "do-while: exit-controlled")}
      {box(420, 40, 120, 38, "body + update", T.teal)}
      {dia(480, 150, "condition?")}
      {ln("M480 78 V116")}
      {ln("M408 150 H370 V59 H418")}{tx(330, 140, "true")}
      {ln("M480 182 V222")}{tx(488, 206, "false")}{tx(466, 242, "exit")}
    </svg>
  );
}

// ── Long answers: the four question bank questions of this module ──
const SRC = "QUESTION BANK · SYLLABUS UNIT I";

export const ANSWERS = [
  {
    id: "decision", tab: "Decision-making statements", source: SRC, marks: "5 or 12 marks",
    q: "Explain in detail decision-making statements with an example.",
    three: "Decision-making (selection) statements test a condition and choose which block of code runs. Java has `if`, `if-else`, the `else-if` ladder, nested `if`, and `switch`.",
    parts: [
      { h: "Introduction",
        core: ["**Decision-making statements** (also called selection or branching statements) test a condition and decide which block of statements is executed. The condition must give a `boolean` value: `true` or `false`."],
        more: ["Without them a program runs every line once, top to bottom, and cannot react to its data. Real-life example: \"If it rains, take an umbrella; otherwise wear sunglasses.\"",
          "Java's decision-making statements are: simple `if`, `if-else`, the `else-if` ladder, nested `if`, and `switch`. The ternary operator `condition ? a : b` is a one-line `if-else`."] },
      { h: "Simple if",
        core: ["Runs a block only when the condition is true; if it is false, the block is skipped.",
          { code: "if (condition) {\n    // statements\n}" },
          { code: "int marks = 75;\nif (marks >= 40) {\n    System.out.println(\"Pass\");\n}\nSystem.out.println(\"Result declared\");", out: "Pass\nResult declared" }],
        more: ["How it runs: Java tests `marks >= 40`. It is true, so \"Pass\" is printed, then the next statement runs. If marks were 30, only \"Result declared\" would be printed.",
          "Common mistake: a semicolon after the condition, `if (marks >= 40);`, ends the `if` at once, so the block below runs every time."] },
      { h: "if-else",
        core: ["A two-way choice: the `if` block runs when the condition is true, the `else` block when it is false. Exactly one of the two runs.",
          { code: "if (condition) {\n    // runs when true\n} else {\n    // runs when false\n}" },
          { code: "int n = 7;\nif (n % 2 == 0) {\n    System.out.println(n + \" is even\");\n} else {\n    System.out.println(n + \" is odd\");\n}", out: "7 is odd" }],
        more: ["Real-life example: an ATM. If the balance is at least the amount asked for, it gives the cash; else it shows \"Insufficient balance\".",
          "`else` has no condition of its own; it is simply \"every other case\"."] },
      { h: "else-if ladder",
        core: ["Tests several conditions from top to bottom. The block of the **first** true condition runs and the rest are skipped. The final `else` runs when none is true.",
          { code: "int marks = 82;\nif (marks >= 90) {\n    System.out.println(\"Grade A\");\n} else if (marks >= 75) {\n    System.out.println(\"Grade B\");\n} else if (marks >= 50) {\n    System.out.println(\"Grade C\");\n} else {\n    System.out.println(\"Grade F\");\n}", out: "Grade B" }],
        more: ["Order matters: test the strictest condition first. If `marks >= 50` came first, 82 would wrongly get Grade C, because the ladder stops at the first true test.",
          "Other question bank uses: positive, negative or zero (`n > 0`, `n < 0`, else zero), and the grade calculator."] },
      { h: "Nested if",
        core: ["An `if` (or `if-else`) placed inside another. The inner condition is tested only when the outer one is true.",
          { code: "int a = 12, b = 45, c = 30;\nif (a > b) {\n    if (a > c) System.out.println(\"Largest = \" + a);\n    else System.out.println(\"Largest = \" + c);\n} else {\n    if (b > c) System.out.println(\"Largest = \" + b);\n    else System.out.println(\"Largest = \" + c);\n}", out: "Largest = 45" }],
        more: ["Real-life example: at a cinema, if you have a ticket, then if your seat is in the balcony go upstairs, else go downstairs.",
          "Many nested ifs can be written more simply with `&&`: `if (a >= b && a >= c)`. Each `else` belongs to the nearest unmatched `if`, so use braces to avoid confusion."] },
      { h: "switch",
        core: ["Compares one expression with many `case` constants and runs the matching case. `break` ends the switch; `default` runs when no case matches. The expression can be `int`, `char`, `String` or an enum (not `boolean`, `double` or `long`).",
          { code: "switch (expression) {\n    case value1: statements; break;\n    case value2: statements; break;\n    default: statements;\n}" },
          { code: "int day = 3;\nswitch (day) {\n    case 1: System.out.println(\"Monday\"); break;\n    case 2: System.out.println(\"Tuesday\"); break;\n    case 3: System.out.println(\"Wednesday\"); break;\n    default: System.out.println(\"Invalid day\");\n}", out: "Wednesday" }],
        more: ["**Fall-through:** without `break`, execution continues into the next cases.",
          { code: "int n = 2;\nswitch (n) {\n    case 1: System.out.println(\"One\");\n    case 2: System.out.println(\"Two\");\n    case 3: System.out.println(\"Three\");\n}", out: "Two\nThree" },
          "Rules: case values must be constants and must not repeat; `default` is optional. Since Java 14 the arrow form `case 1 -> System.out.println(\"Monday\");` needs no `break`.",
          "Question bank use: the menu-driven calculator, with `case 1` add, `case 2` subtract and so on."] },
      { h: "Flowchart of if-else", full: true,
        core: [<Flow kind="ifelse" />, "Diamond = condition, rectangle = statements, arrows = the flow of control. Draw this for a 12-mark answer."] },
      { h: "When to use which",
        core: [{ table: [["Situation", "Use"], ["One condition, act only when true", "simple `if`"], ["Two possible actions", "`if-else`"], ["Ranges of values (marks to grade)", "`else-if` ladder"], ["A decision inside another decision", "nested `if`"], ["One variable matched against fixed values (menu)", "`switch`"]] }] },
      { h: "Conclusion",
        core: ["Decision-making statements let a program choose its path from its data. Use `if` forms for conditions and ranges, and `switch` when one value is matched against fixed constants."] },
    ],
    check: { short: "definition, all five statements with syntax, one example each with output, when to use which.", full: "how each one runs, real-life examples, fall-through, common mistakes, the if-else flowchart." },
  },

  {
    id: "loops", tab: "Looping statements", source: SRC, marks: "5 or 12 marks",
    q: "Explain in detail about looping statements with an example.",
    three: "A looping statement repeats a block of code as long as a condition is true. Java has three loops: `while` and `for` (entry-controlled) and `do-while` (exit-controlled).",
    parts: [
      { h: "Introduction",
        core: ["A **loop** (iteration statement) executes a block of statements repeatedly while a condition is true. When the condition becomes false, control moves to the statement after the loop."],
        more: ["Why we need loops: to print the numbers 1 to 100 without a loop we would need 100 `println` statements. With a loop we write the statement once and let Java repeat it.",
          "Every loop has four parts: **initialization** (`int i = 1`), **condition** (`i <= 5`), **body** (the work) and **update** (`i++`).",
          "Loops are classified as **entry-controlled** (condition checked before the body: `while`, `for`) and **exit-controlled** (condition checked after the body: `do-while`)."] },
      { h: "while loop",
        core: ["Entry-controlled: the condition is tested first, so the body may run zero times. Used when the number of repetitions is not known in advance.",
          { code: "while (condition) {\n    // body\n}" },
          "Example: sum of the digits of a number.",
          { code: "int n = 1234, sum = 0;\nwhile (n > 0) {\n    sum = sum + n % 10;\n    n = n / 10;\n}\nSystem.out.println(\"Sum of digits = \" + sum);", out: "Sum of digits = 10" }],
        more: ["How it works: Java checks `n > 0`. If true, it runs the body, then goes back and checks again. The rounds see n = 1234, 123, 12, 1; when n becomes 0 the condition is false and the loop ends.",
          "Real-life example: \"while there is water in the bottle, keep drinking\". You check before every sip.",
          "Common mistake: forgetting the update (`n = n / 10`). The condition never becomes false and the loop runs forever (an infinite loop)."] },
      { h: "do-while loop",
        core: ["Exit-controlled: the body runs first and the condition is tested after it, so the body runs **at least once**. A semicolon is needed after `while (condition);`",
          { code: "do {\n    // body\n} while (condition);" },
          { code: "int i = 1;\ndo {\n    System.out.println(\"Hello \" + i);\n    i++;\n} while (i <= 3);", out: "Hello 1\nHello 2\nHello 3" }],
        more: ["Proof that it runs at least once: start with `int i = 10;`. The condition `i <= 3` is false, yet \"Hello 10\" is printed once before the test.",
          "Real-life example: an ATM menu. It is shown once, and then you are asked \"Do you want another transaction?\"",
          "Best use: menu-driven programs, and input checking (\"enter the marks again until they are between 0 and 100\")."] },
      { h: "Flowcharts", full: true,
        core: [<Flow kind="loops" />, "Draw both for a 12-mark answer: in `while` the diamond comes first; in `do-while` the body comes first."] },
      { h: "for loop",
        core: ["Entry-controlled: initialization, condition and update are written in one line. Used when the number of repetitions is known.",
          { code: "for (initialization; condition; update) {\n    // body\n}" },
          "Example: multiplication table of 5.",
          { code: "for (int i = 1; i <= 5; i++) {\n    System.out.println(\"5 x \" + i + \" = \" + (5 * i));\n}", out: "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25" }],
        more: ["Order of execution: initialization runs once; then condition, body, update, condition, body, update... until the condition is false.",
          "The variable `i` declared inside the `for` exists only inside the loop; using it after the loop is a compile error.",
          "**Nested for:** a loop inside a loop. The inner loop finishes all its rounds for each round of the outer loop. Used for patterns and 2-D arrays.",
          { code: "for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++) {\n        System.out.print(j + \" \");\n    }\n    System.out.println();\n}", out: "1\n1 2\n1 2 3" }] },
      { h: "Enhanced for loop (for-each): a bonus point", full: true,
        core: ["Visits every element of an array without an index variable. It only reads forward and cannot tell you the position.",
          { code: "int[] marks = {70, 85, 90};\nfor (int m : marks) {\n    System.out.println(m);\n}", out: "70\n85\n90" }] },
      { h: "Comparison",
        core: [{ table: [["Point", "while", "do-while", "for"], ["Type", "Entry-controlled", "Exit-controlled", "Entry-controlled"], ["Condition tested", "Before the body", "After the body", "Before the body"], ["Minimum runs", "0", "1", "0"], ["Best when", "Count unknown", "Must run once", "Count known"], ["Semicolon at the end", "No", "Yes", "No"]] }] },
      { h: "Conclusion",
        core: ["Loops avoid repeating code. Use `for` when the count is known, `while` when it is not, and `do-while` when the body must run at least once."] },
    ],
    check: { short: "definition, the three loops with syntax, one example each with output, comparison table.", full: "the four parts of a loop, how each runs step by step, real-life examples, flowcharts, nested loops, common mistakes, for-each." },
  },

  {
    id: "breakcont", tab: "break vs continue", source: SRC, marks: "3 or 5 marks",
    q: "Differentiate break and continue statements.",
    three: "`break` ends the loop (or switch) completely and control goes to the statement after it. `continue` skips only the rest of the current round and goes on to the next round of the loop.",
    parts: [
      { h: "break",
        core: ["`break` is a jump statement that **terminates** the nearest enclosing loop or `switch` at once. Control passes to the first statement after the loop.",
          { code: "for (int i = 1; i <= 10; i++) {\n    if (i == 5) {\n        break;\n    }\n    System.out.print(i + \" \");\n}\nSystem.out.println(\"End\");", out: "1 2 3 4 End" }],
        more: ["How it runs: for i = 1 to 4 the numbers are printed. When i is 5, `break` runs and the loop stops; 5 to 10 are never printed.",
          "Real-life example: searching a list for your name and stopping as soon as you find it. Question bank use: the prime check breaks at the first divisor found.",
          "In nested loops, `break` leaves only the innermost loop it is in."] },
      { h: "continue",
        core: ["`continue` is a jump statement that **skips the rest of the current round** of a loop and goes on to the next round. The loop itself keeps running.",
          { code: "for (int i = 1; i <= 10; i++) {\n    if (i == 5) {\n        continue;\n    }\n    System.out.print(i + \" \");\n}\nSystem.out.println(\"End\");", out: "1 2 3 4 6 7 8 9 10 End" }],
        more: ["How it runs: when i is 5, `continue` skips the `print`, so only 5 is missing. In a `for` loop control jumps to the update `i++`; in a `while` loop it jumps straight to the condition.",
          "Common mistake: in a `while` loop, if the update `i++` comes after `continue`, it is skipped too and the loop never ends. Update first, then `continue`.",
          "Real-life example: a teacher calling out marks skips the absent students but carries on down the list."] },
      { h: "Same loop, side by side", full: true,
        core: [{ table: [["Value of i", "With break at 5", "With continue at 5"], ["1 to 4", "printed", "printed"], ["5", "loop ends here", "skipped, loop goes on"], ["6 to 10", "never reached", "printed"], ["Output", "1 2 3 4 End", "1 2 3 4 6 7 8 9 10 End"]] }] },
      { h: "Differences",
        core: [{ table: [["Point", "break", "continue"], ["Purpose", "Ends the loop completely", "Ends only the current round"], ["Control goes to", "The statement after the loop", "The next round (update or condition)"], ["Used in", "Loops and `switch`", "Loops only"], ["Remaining rounds", "Not executed", "Still executed"], ["Example (1 to 10, at 5)", "1 2 3 4", "1 2 3 4 6 7 8 9 10"]] }] },
      { h: "Conclusion",
        core: ["Use `break` to stop a loop early once the job is done, and `continue` to skip particular values without stopping the loop."] },
    ],
    check: { short: "a definition of each, one program each with output, the difference table.", full: "how each runs, real-life examples, nested-loop rule, the while-loop trap, the side-by-side trace." },
  },

  {
    id: "entryexit", tab: "Entry- vs exit-controlled loops", source: SRC, marks: "3 or 5 marks",
    q: "Differentiate entry-controlled and exit-controlled loops.",
    three: "In an entry-controlled loop (`while`, `for`) the condition is tested before the body, so the body may run zero times. In an exit-controlled loop (`do-while`) it is tested after the body, so the body runs at least once.",
    parts: [
      { h: "Introduction",
        core: ["Loops are classified by **where the condition is tested**: at the entry (before the body) or at the exit (after the body)."] },
      { h: "Entry-controlled loop",
        core: ["The condition is checked **before** each round. If it is false at the start, the body never runs. Examples: `while` and `for`.",
          { code: "int i = 10;\nwhile (i <= 5) {\n    System.out.println(\"Inside while\");\n    i++;\n}\nSystem.out.println(\"After while\");", out: "After while" }],
        more: ["How it runs: `i <= 5` is false at the very first test, so the body is skipped and only \"After while\" is printed.",
          "Real-life example: a security guard checks your ticket at the gate before you can enter.",
          "Used when the body must not run unless the condition holds: reading a list that may be empty."] },
      { h: "Exit-controlled loop",
        core: ["The body runs first and the condition is checked **after** each round, so the body runs at least once. Example: `do-while`, which ends with a semicolon.",
          { code: "int i = 10;\ndo {\n    System.out.println(\"Inside do-while\");\n    i++;\n} while (i <= 5);\nSystem.out.println(\"After do-while\");", out: "Inside do-while\nAfter do-while" }],
        more: ["How it runs: the body runs once with i = 10, then `i <= 5` is false, so the loop stops. Same starting value, same condition, one more line of output than the `while`.",
          "Real-life example: you taste the dish first, then decide whether it needs more salt.",
          "Used for menus and input checking, where the user must see the question at least once."] },
      { h: "Flowcharts", full: true,
        core: [<Flow kind="loops" />] },
      { h: "Differences",
        core: [{ table: [["Point", "Entry-controlled", "Exit-controlled"], ["Condition tested", "Before the body", "After the body"], ["Minimum runs", "0", "1"], ["Loops", "`while`, `for`", "`do-while`"], ["Semicolon after while(...)", "No", "Yes"], ["If the condition is false at first", "Body never runs", "Body runs once"], ["Typical use", "Counting, reading data", "Menus, input checking"]] }] },
      { h: "Conclusion",
        core: ["Choose an entry-controlled loop when the body may need to run zero times, and an exit-controlled loop when it must run at least once."] },
    ],
    check: { short: "a definition of each, one program each with output (same start value), the difference table.", full: "how each runs, real-life examples, typical uses, both flowcharts." },
  },
];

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

// How the Theory Corner PDF (src/shell/theoryPdf.js) prints the interactive blocks.
Flashcards.print = () => ({ cards: CARDS });
DiffTable.print = () => ({ diffs: DIFFS });
Finder.print = () => ({ programs: QB });
Flow.print = ({ kind }) => ({ figure: kind === "ifelse" ? {
  w: 420, h: 250, shapes: [
    { t: "text", x: 210, y: 18, s: "if-else", bold: true, anchor: "middle" },
    { t: "dia", cx: 210, cy: 70, label: "condition?" },
    { t: "box", x: 20, y: 130, w: 120, h: 38, label: "if block" },
    { t: "box", x: 280, y: 130, w: 120, h: 38, label: "else block" },
    { t: "box", x: 150, y: 200, w: 120, h: 36, label: "next statement" },
    { t: "arrow", pts: [[138, 70], [80, 70], [80, 128]] }, { t: "text", x: 92, y: 62, s: "true" },
    { t: "arrow", pts: [[282, 70], [340, 70], [340, 128]] }, { t: "text", x: 298, y: 62, s: "false" },
    { t: "arrow", pts: [[80, 168], [80, 218], [148, 218]] }, { t: "arrow", pts: [[340, 168], [340, 218], [272, 218]] },
  ] } : {
  w: 640, h: 250, shapes: [
    { t: "text", x: 160, y: 18, s: "while, for: entry-controlled", bold: true, anchor: "middle" },
    { t: "dia", cx: 160, cy: 70, label: "condition?" },
    { t: "box", x: 100, y: 140, w: 120, h: 38, label: "body + update" },
    { t: "arrow", pts: [[160, 102], [160, 138]] }, { t: "text", x: 168, y: 124, s: "true" },
    { t: "arrow", pts: [[100, 159], [50, 159], [50, 70], [86, 70]] },
    { t: "arrow", pts: [[232, 70], [282, 70]] }, { t: "text", x: 240, y: 62, s: "false" }, { t: "text", x: 286, y: 75, s: "exit" },
    { t: "text", x: 480, y: 18, s: "do-while: exit-controlled", bold: true, anchor: "middle" },
    { t: "box", x: 420, y: 40, w: 120, h: 38, label: "body + update" },
    { t: "dia", cx: 480, cy: 150, label: "condition?" },
    { t: "arrow", pts: [[480, 78], [480, 116]] },
    { t: "arrow", pts: [[408, 150], [370, 150], [370, 59], [418, 59]] }, { t: "text", x: 330, y: 140, s: "true" },
    { t: "arrow", pts: [[480, 182], [480, 222]] }, { t: "text", x: 488, y: 206, s: "false" }, { t: "text", x: 466, y: 242, s: "exit" },
  ] } });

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
    label: "Long Answer", kicker: "LONG ANSWER", title: "Four question bank questions",
    blocks: [
      <P>The four control-statement theory questions in the question bank (syllabus Unit I). Pick a question, write your answer on paper, then compare. Choose <strong>Key points only</strong> for a short, to-the-point answer, or <strong>Full answer</strong> for the long version with flowcharts and extra examples.</P>,
      <ExamAnswers answers={ANSWERS} />,
      <Note color={T.purple} icon="💡">Memory trick: <strong>"Select, Spin, Spring"</strong>: Selection (if, switch), Spin = iteration (while, do-while, for), Spring = jump (break, continue, return).</Note>,
      <KeyIdea>Every answer has the same shape: definition, each statement with syntax and an example with output, a comparison table, a one-line conclusion.</KeyIdea>,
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
