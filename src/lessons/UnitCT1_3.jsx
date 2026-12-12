import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const Box = ({ name, v, col = T.teal }) => (
  <div style={{ flex: "1 1 90px", border: `2px solid ${col}`, borderRadius: 10, padding: "6px 10px", background: tint(col, "0C") }}>
    <div style={{ fontFamily: MONO, fontSize: 11, color: col }}>{name}</div>
    <div style={{ fontFamily: CODE_FONT, fontSize: 18, fontWeight: 700 }}>{v}</div>
  </div>
);
const Out = ({ lines, col = T.termText }) => (
  <pre style={{ margin: 0, minHeight: 60, fontFamily: CODE_FONT, fontSize: 15, lineHeight: 1.5, background: T.termBg, color: T.termText, borderRadius: 10, padding: "10px 14px" }}>
    {lines.map((l, i) => <div key={i} style={{ color: col }}>{l || " "}</div>)}
  </pre>
);

// ── One loop vs two ──
function OneVsTwo() {
  const [rows, setRows] = useState(4);
  const [two, setTwo] = useState(false);
  const one = Array.from({ length: rows }, () => "*");
  const tri = Array.from({ length: rows }, (_, i) => "*".repeat(i + 1));
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", marginBottom: 10 }}>
        <label style={{ fontSize: 14, color: T.slate }}>rows = <strong style={{ fontFamily: CODE_FONT }}>{rows}</strong> <input type="range" min={1} max={8} value={rows} onChange={(e) => setRows(+e.target.value)} style={{ accentColor: T.blue, verticalAlign: "middle" }} /></label>
        <button onClick={() => setTwo(false)} style={pill(!two, T.orange)}>One loop</button>
        <button onClick={() => setTwo(true)} style={pill(two, T.green)}>Loop inside a loop</button>
      </div>
      <div className="fh-two">
        <pre style={{ margin: 0, fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1.5px solid ${two ? T.green : T.orange}`, borderRadius: 10, padding: "8px 12px" }}>{two
          ? `for (int i = 1; i <= ${rows}; i++) {\n    for (int j = 1; j <= i; j++) {\n        System.out.print("*");\n    }\n    System.out.println();\n}`
          : `for (int i = 1; i <= ${rows}; i++) {\n    System.out.println("*");\n}`}</pre>
        <Out lines={two ? tri : one} />
      </div>
      <div style={{ fontSize: 13.5, marginTop: 6, color: two ? T.green : T.orange }}>{two ? "Row i gets i stars: the inner loop's length depends on the outer loop's i." : "One loop repeats the same row. Every row is one star: a column, not a triangle."}</div>
    </div>
  );
}

// ── print vs println ──
function PrintVsPrintln() {
  const [ln, setLn] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
        <button onClick={() => setLn(false)} style={pill(!ln, T.blue)}>print</button>
        <button onClick={() => setLn(true)} style={pill(ln, T.blue)}>println</button>
      </div>
      <div className="fh-two">
        <pre style={{ margin: 0, fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px" }}>{`for (int j = 1; j <= 4; j++) {\n    System.out.${ln ? "println" : "print"}(j + " ");\n}`}</pre>
        <Out lines={ln ? ["1", "2", "3", "4"] : ["1 2 3 4"]} />
      </div>
      <div style={{ fontSize: 13.5, marginTop: 6, color: T.slate }}>{ln ? "println ends the line after every item: a column." : "print stays on the same line: a row. A bare System.out.println(); then ends the row."}</div>
    </div>
  );
}

// ── Nested stepper: the clock ──
function Stepper() {
  const rows = 4;
  const steps = [];
  for (let i = 1; i <= rows; i++) { for (let j = 1; j <= i; j++) steps.push({ i, j, kind: "star" }); steps.push({ i, j: "-", kind: "nl" }); }
  const [k, setK] = useState(0);
  const lines = [""];
  steps.slice(0, k).forEach((s) => { if (s.kind === "star") lines[lines.length - 1] += "*"; else lines.push(""); });
  const cur = steps[k - 1] || { i: "-", j: "-", kind: "" };
  const done = k >= steps.length;
  const codeHi = cur.kind === "star" ? 3 : cur.kind === "nl" ? 5 : 0;
  const CODE = [`for (int i = 1; i <= 4; i++) {`, `    for (int j = 1; j <= i; j++) {`, `        System.out.print("*");`, `    }`, `    System.out.println();`, `}`];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
        <Box name="outer i (hour hand)" v={cur.i} col={T.blue} />
        <Box name="inner j (minute hand)" v={cur.j} col={T.purple} />
        <Box name="stars in this row" v={cur.i === "-" ? "-" : `${cur.kind === "nl" ? cur.i : cur.j} of ${cur.i}`} col={T.teal} />
      </div>
      <div className="fh-two">
        <pre style={{ margin: 0, fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 0" }}>
          {CODE.map((l, n) => <div key={n} style={{ padding: "0 12px", background: codeHi === n + 1 ? tint(T.amber, "33") : "transparent", fontWeight: codeHi === n + 1 ? 700 : 400 }}>{l}</div>)}
        </pre>
        <Out lines={lines} />
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <button onClick={() => setK(k + 1)} disabled={done} style={btnStyle(T.navy, "#fff", done)}>Next step ▶</button>
        <button onClick={() => setK(steps.length)} disabled={done} style={btnStyle(T.card, T.navy, done)}>Run to the end</button>
        <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Like a clock: the minute hand (j) goes all the way round for every single tick of the hour hand (i).</div>
    </div>
  );
}

// ── Pattern toolkit ──
const PATTERNS = {
  stars: { name: "Star triangle", rule: "row i: i stars", gen: (n) => Array.from({ length: n }, (_, i) => "*".repeat(i + 1)),
    code: (n) => `for (int i = 1; i <= ${n}; i++) {\n    for (int j = 1; j <= i; j++) {\n        System.out.print("*");\n    }\n    System.out.println();\n}` },
  numbers: { name: "Number staircase", rule: "row i: 1 to i", gen: (n) => Array.from({ length: n }, (_, i) => Array.from({ length: i + 1 }, (_, j) => j + 1).join(" ")),
    code: (n) => `for (int i = 1; i <= ${n}; i++) {\n    for (int j = 1; j <= i; j++) {\n        System.out.print(j + " ");\n    }\n    System.out.println();\n}` },
  same: { name: "Row number", rule: "row i: i, printed i times", gen: (n) => Array.from({ length: n }, (_, i) => Array(i + 1).fill(i + 1).join(" ")),
    code: (n) => `for (int i = 1; i <= ${n}; i++) {\n    for (int j = 1; j <= i; j++) {\n        System.out.print(i + " ");\n    }\n    System.out.println();\n}` },
  floyd: { name: "Floyd's triangle", rule: "row i: the next i numbers", gen: (n) => { let c = 1; return Array.from({ length: n }, (_, i) => Array.from({ length: i + 1 }, () => c++).join(" ")); },
    code: (n) => `int num = 1;\nfor (int i = 1; i <= ${n}; i++) {\n    for (int j = 1; j <= i; j++) {\n        System.out.print(num + " ");\n        num++;\n    }\n    System.out.println();\n}` },
  down: { name: "Upside down", rule: "row i: n - i + 1 stars", gen: (n) => Array.from({ length: n }, (_, i) => "*".repeat(n - i)),
    code: (n) => `for (int i = ${n}; i >= 1; i--) {\n    for (int j = 1; j <= i; j++) {\n        System.out.print("*");\n    }\n    System.out.println();\n}` },
};
function Toolkit() {
  const [p, setP] = useState("numbers");
  const [n, setN] = useState(4);
  const pat = PATTERNS[p];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        {Object.entries(PATTERNS).map(([k, v]) => <button key={k} onClick={() => setP(k)} style={pill(p === k, T.blue)}>{v.name}</button>)}
      </div>
      <label style={{ fontSize: 14, color: T.slate }}>rows = <strong style={{ fontFamily: CODE_FONT }}>{n}</strong> <input type="range" min={1} max={7} value={n} onChange={(e) => setN(+e.target.value)} style={{ accentColor: T.blue, verticalAlign: "middle" }} /></label>
      <div style={{ fontSize: 14, color: T.purple, fontWeight: 700, margin: "8px 0" }}>The rule (abstraction): {pat.rule}</div>
      <div className="fh-two">
        <pre style={{ margin: 0, fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px" }}>{pat.code(n)}</pre>
        <Out lines={pat.gen(n)} />
      </div>
    </div>
  );
}

// ── Exercises ──
const STAIR = `public class Main {
    public static void main(String[] args) {
        int rows = 4;
        for (int i = 1; i <= rows; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print(j + " ");
            }
            System.out.println();
        }
    }
}`;

const PRED = `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= 3; j++) {
                System.out.print(i * j + " ");
            }
            System.out.println();
        }
    }
}`;

export const EXERCISES = {
  stair: {
    id: "stair", kind: "type", title: "Number staircase",
    task: <>Type the highlighted lines. Then change <code>rows</code> to 6, and try <code>print(i + " ")</code> instead of <code>j</code>.</>,
    show: STAIR, typeLines: [4, 5, 6, 8], solution: STAIR,
    hints: ["Outer loop: for (int i = 1; i <= rows; i++) {", "Inner loop: for (int j = 1; j <= i; j++) {  (j stops at i, so each row is longer)", "System.out.print(j + \" \"); inside, and System.out.println(); after the inner loop ends the row."],
    tests: [{ expect: "1\n1 2\n1 2 3\n1 2 3 4" }],
    requires: [{ re: /j\s*<=\s*i/, msg: "The inner loop must run up to i, so row i has i numbers." }],
  },
  pred: {
    id: "pred", kind: "predict", title: "Predict: a times table grid",
    task: <>Both loops run 3 times. Each item is <code>i * j</code>. Write the three lines it prints (spaces between numbers).</>,
    code: PRED, solution: "1 2 3\n2 4 6\n3 6 9",
    hints: ["Row i = 1: 1*1, 1*2, 1*3.", "Row i = 2: 2, 4, 6. Row 3: 3, 6, 9."],
  },
  fixFloyd: {
    id: "fixFloyd", kind: "fix", title: "Bug: Floyd's triangle",
    task: <>It should print Floyd's triangle with 3 rows: <code>1</code>, <code>2 3</code>, <code>4 5 6</code>. javac stops first. Then every row restarts at 1: where should the counter be set?</>,
    starter: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            int num = 1;
            for (int j = 1; j <= i; j++) {
                System.out.print(num + " ");
                num++;
            }
            System.out.println()
        }
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int num = 1;
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print(num + " ");
                num++;
            }
            System.out.println();
        }
    }
}`,
    hints: ["';' expected: the println() line is missing its semicolon.", "int num = 1; inside the outer loop resets the counter at the start of every row.", "Move int num = 1; above the outer for loop, so it counts on across rows."],
    tests: [{ expect: "1\n2 3\n4 5 6" }],
  },
  table: {
    id: "table", kind: "make", title: "Make: tables of 1 to 3",
    task: <>Print the first five multiples of 1, 2 and 3, one table per row: <code>1 2 3 4 5</code>, then <code>2 4 6 8 10</code>, then <code>3 6 9 12 15</code>. The algorithm is in the comments.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        // Step 1: for t = 1 to 3 (one row per table), repeat Steps 2 and 3
        // Step 2: for k = 1 to 5, print t * k and a space on the same line
        // Step 3: end the row
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        // Step 1: for t = 1 to 3 (one row per table), repeat Steps 2 and 3
        for (int t = 1; t <= 3; t++) {
            // Step 2: for k = 1 to 5, print t * k and a space on the same line
            for (int k = 1; k <= 5; k++) {
                System.out.print(t * k + " ");
            }
            // Step 3: end the row
            System.out.println();
        }
    }
}`,
    hints: ["Step 1: for (int t = 1; t <= 3; t++) { ... }", "Step 2 inside it: for (int k = 1; k <= 5; k++) { System.out.print(t * k + \" \"); }", "Step 3, after the inner loop: System.out.println();"],
    tests: [{ expect: "1 2 3 4 5\n2 4 6 8 10\n3 6 9 12 15" }],
    requires: [{ re: /for[\s\S]*for/, msg: "Use a loop inside a loop: one for the rows, one for the five multiples." }, { re: /\*/, msg: "Work out each multiple with t * k." }],
    forbids: [{ re: /"\d[\d ]*"/, msg: "Let the loops produce the numbers." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "SHAPES FROM LOOPS", title: "One loop makes a column. What makes a triangle?",
    blocks: [
      <P>Exam papers love patterns: triangles of stars, staircases of numbers. Try drawing a triangle with one loop, then with a loop inside a loop:</P>,
      <OneVsTwo />,
      <KeyIdea>A pattern is rows of things. One loop decides <strong>which row</strong>; a second loop inside it decides <strong>what goes in that row</strong>.</KeyIdea>,
    ],
  },
  {
    label: "Nested Loops", kicker: "THE CLOCK", title: "A loop inside a loop",
    blocks: [
      <P>First a small tool: <code>print</code> stays on the line, <code>println</code> ends it. Patterns need both:</P>,
      <PrintVsPrintln />,
      <P>Now step through a triangle. Watch the inner loop run all its rounds for every single round of the outer loop:</P>,
      <Stepper />,
      <Note color={T.orange} icon="⚠️">The <code>println()</code> goes <strong>after</strong> the inner loop's closing brace, still inside the outer loop. One line too high and every star sits on its own row.</Note>,
      <KeyIdea>Rows: outer loop. Items in a row: inner loop. End of row: <code>System.out.println();</code> between the two closing braces.</KeyIdea>,
    ],
  },
  {
    label: "Pattern Toolkit", kicker: "SAME SKELETON", title: "Change one thing, get a new pattern",
    blocks: [
      <P>Every pattern below has the same two loops. Only the rule for row i changes: how many items, and what each item is. Switch patterns and rows:</P>,
      <Toolkit />,
      <Note color={T.blue} icon="🧭">The four moves for any pattern: <strong>decompose</strong> it into rows; spot the <strong>pattern</strong> from row to row; <strong>abstract</strong> it as "row i has ... items, each item is ..."; then the <strong>algorithm</strong> is the two loops.</Note>,
      <KeyIdea>Floyd's triangle needs one more variable, a counter that keeps counting across rows. Set it before the outer loop.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Your patterns",
    blocks: [
      <P>Four programs. Write the rule for row i first, then the loops.</P>,
      E.stair,
      E.pred,
      E.fixFloyd,
      E.table,
      <KeyIdea>Next, the capstone: you crack a problem yourself with all three tools: the accumulator, the prime flag and nested loops.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Outer loop i = 1 to 4, inner loop j = 1 to i. How many times does the inner body run in total?", options: ["4", "8", "10", "16"], answer: 2, explain: "1 + 2 + 3 + 4 = 10. Each row runs the inner loop i times." },
  { q: "Where does System.out.println(); go in a pattern program?", options: ["Inside the inner loop", "After the inner loop, inside the outer loop", "After the outer loop", "Before the outer loop"], answer: 1, explain: "It ends a row, so it runs once per outer round, after that row's items." },
  { q: "Rule: \"row i has the numbers 1 to i\". Which inner loop?", options: ["for (int j = 1; j <= 4; j++)", "for (int j = 1; j <= i; j++)", "for (int j = i; j <= 4; j++)", "for (int j = 0; j < 4; j++)"], answer: 1, explain: "j from 1 up to i gives 1 to i in row i." },
  { q: "In Floyd's triangle, why is int num = 1; written before the outer loop?", options: ["It must count on across rows, not restart at 1 each row", "Java requires it", "To make it faster", "So it can be printed"], answer: 0, explain: "Inside the outer loop it would restart every row: 1, 1 2, 1 2 3." },
];

export default function UnitCT1_3(props) {
  return (
    <LessonShell {...props} unitId="UnitCT1_3" crumb="THINKING I › LESSON CT 1.3" title="Patterns: Loops Inside Loops"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson CT 1.4: Capstone: Crack It Yourself", text: "How many primes are there up to 50, and what do they add up to? You plan it, dry-run it and code it." }} />
  );
}
