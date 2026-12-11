import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import FourMoves from "../kit/FourMoves.jsx";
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

// ── The blank page: code-first vs think-first ──
const JOBS = [
  { job: "Find every number below 28 that divides 28 exactly", tool: "for loop (Lesson 6.3) + % (Lesson 5.1) + if (Lesson 6.1)", col: T.blue },
  { job: "Add those divisors up as you find them", tool: "accumulator: sum = 0 before, sum = sum + i inside (Lesson 6.4)", col: T.teal },
  { job: "Compare the total with 28 and say yes or no", tool: "if / else (Lesson 6.1)", col: T.purple },
];
function BlankPage() {
  const [mode, setMode] = useState("code");
  const [shown, setShown] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ border: `2px solid ${T.amber}`, borderRadius: 12, padding: "10px 14px", background: tint(T.amber, "10"), fontSize: 15, color: T.text }}>
        <strong>Problem:</strong> is 28 a <em>perfect number</em>? A number is perfect when its divisors (not counting itself) add up to it: 1 + 2 + 4 + 7 + 14 = 28.
      </div>
      <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>
        <button onClick={() => setMode("code")} style={pill(mode === "code", T.red)}>Start typing code</button>
        <button onClick={() => setMode("think")} style={pill(mode === "think", T.green)}>Think first</button>
      </div>
      {mode === "code" ? (
        <div>
          <pre style={{ fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1.5px solid ${T.red}`, borderRadius: 10, padding: "8px 12px", margin: 0 }}>{`public class Main {
    public static void main(String[] args) {
        int n = 28;
        ???   // loop? which numbers?
        ???   // where do I add?
        ???   // when do I print?`}</pre>
          <div style={{ fontSize: 13.5, color: T.red, marginTop: 6 }}>Three lines in, three question marks. The trouble is not Java: there is no plan yet.</div>
        </div>
      ) : (
        <div>
          {JOBS.slice(0, shown).map((j, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "stretch", marginBottom: 8, flexWrap: "wrap" }}>
              <div style={{ flex: "2 1 260px", border: `1.5px solid ${j.col}`, borderRadius: 10, padding: "8px 12px", background: T.card, fontSize: 14.5 }}><strong>Job {i + 1}.</strong> {j.job}</div>
              <div style={{ flex: "1 1 200px", borderRadius: 10, padding: "8px 12px", background: tint(j.col, "12"), fontSize: 13, color: T.slate }}>🧰 {j.tool}</div>
            </div>
          ))}
          {shown < JOBS.length
            ? <button onClick={() => setShown(shown + 1)} style={btnStyle()}>Break off the next job ▶</button>
            : <div style={{ fontSize: 14, color: T.green, fontWeight: 700 }}>✓ Every job uses a tool you already have. Only the plan was missing.</div>}
        </div>
      )}
    </div>
  );
}

// ── Which move is it? ──
const MOVES = ["Decompose", "Pattern", "Abstract", "Algorithm"];
const MCOL = [T.blue, T.purple, T.teal, T.orange];
const CARDS = [
  { s: "Find the divisors, add them, compare the total.", a: 0, why: "Splitting one big job into three small ones is decomposition." },
  { s: "Every i from 1 to n - 1 gets the same test: does it divide n?", a: 1, why: "The same test, again and again, is a pattern. Repetition means a loop." },
  { s: "Whether it is 28, 6 or 496, the rule is just: sum of divisors == n.", a: 2, why: "Dropping the details and keeping the bare rule is abstraction." },
  { s: "Step 1: set sum = 0. Step 2: for i = 1 to n - 1, if n % i == 0, add i to sum. Step 3: ...", a: 3, why: "Exact steps, in order, ready to turn into code: an algorithm." },
];
function WhichMove() {
  const [pick, setPick] = useState({});
  return (
    <div style={{ display: "grid", gap: 10, margin: "6px 0 10px" }}>
      {CARDS.map((c, i) => {
        const p = pick[i];
        const ok = p === c.a;
        return (
          <div key={i} style={{ border: `1.5px solid ${p === undefined ? T.border : ok ? T.green : T.red}`, borderRadius: 12, padding: "10px 14px", background: T.card }}>
            <div style={{ fontSize: 14.5, color: T.text, marginBottom: 8 }}>"{c.s}"</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {MOVES.map((m, j) => <button key={m} onClick={() => setPick({ ...pick, [i]: j })} style={pill(p === j, MCOL[j])}>{m}</button>)}
            </div>
            {p !== undefined && <div style={{ fontSize: 13.5, marginTop: 6, color: ok ? T.green : T.red }}>{ok ? "✓ " : `✗ Not quite. It's ${MOVES[c.a]}. `}{c.why}</div>}
          </div>
        );
      })}
    </div>
  );
}

// ── Algorithm ↔ code: tap a step, see its lines ──
const ALGO = [
  { s: "Step 1: Read the number n.", lines: [3] },
  { s: "Step 2: Set sum = 0.", lines: [4] },
  { s: "Step 3: For i = 1 to n - 1, repeat Step 4.", lines: [5, 9] },
  { s: "Step 4: If n % i == 0, add i to sum.", lines: [6, 7, 8] },
  { s: "Step 5: If sum == n, print \"perfect\", else print \"not perfect\".", lines: [10, 11, 12, 13, 14] },
  { s: "Step 6: Stop.", lines: [15, 16] },
];
const PERFECT = `public class Main {
    public static void main(String[] args) {
        int n = 28;
        int sum = 0;
        for (int i = 1; i < n; i++) {
            if (n % i == 0) {
                sum = sum + i;
            }
        }
        if (sum == n) {
            System.out.println(n + " is a perfect number");
        } else {
            System.out.println(n + " is not a perfect number");
        }
    }
}`;
function AlgoToCode() {
  const [k, setK] = useState(2);
  const hi = new Set(ALGO[k].lines);
  return (
    <div className="fh-two" style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "grid", gap: 6, alignContent: "start" }}>
        <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>ALGORITHM (LAB MANUAL STYLE)</div>
        {ALGO.map((a, i) => (
          <button key={i} onClick={() => setK(i)} style={{ textAlign: "left", cursor: "pointer", fontFamily: "inherit", fontSize: 14, borderRadius: 9, padding: "8px 12px",
            border: `1.5px solid ${k === i ? T.orange : T.border}`, background: k === i ? tint(T.orange, "12") : T.card, color: T.text }}>{a.s}</button>
        ))}
      </div>
      <div>
        <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2, marginBottom: 6 }}>JAVA</div>
        <pre style={{ fontFamily: CODE_FONT, fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 0", margin: 0, overflowX: "auto" }}>
          {PERFECT.split("\n").map((l, i) => (
            <div key={i} style={{ padding: "0 12px", background: hi.has(i + 1) ? tint(T.orange, "22") : "transparent", fontWeight: hi.has(i + 1) ? 700 : 400 }}>{l || " "}</div>
          ))}
        </pre>
      </div>
    </div>
  );
}

// ── Dry run: a table, one round at a time ──
function DryRun() {
  const [n, setN] = useState(6);
  const [k, setK] = useState(0);
  const rows = [];
  let sum = 0;
  for (let i = 1; i < n; i++) { const hit = n % i === 0; if (hit) sum += i; rows.push({ i, r: n % i, hit, sum }); }
  const shown = rows.slice(0, k);
  const cur = shown[shown.length - 1] || { i: "-", r: "-", sum: 0 };
  const done = k >= rows.length;
  const pick = (v) => { setN(v); setK(0); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {[6, 12, 28].map((v) => <button key={v} onClick={() => pick(v)} style={{ ...pill(n === v, T.blue), fontFamily: CODE_FONT }}>n = {v}</button>)}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "10px 0" }}>
        <Box name="i" v={cur.i} col={T.blue} />
        <Box name="n % i" v={cur.r} col={cur.r === 0 ? T.green : T.muted} />
        <Box name="sum (accumulator)" v={cur.sum} col={T.teal} />
      </div>
      <div style={{ maxHeight: 220, overflowY: "auto", border: `1px solid ${T.border}`, borderRadius: 10 }}>
        <table style={{ borderCollapse: "collapse", fontFamily: CODE_FONT, fontSize: 13, width: "100%" }}>
          <thead><tr>{["i", "n % i", "divides?", "sum"].map((h) => <th key={h} style={{ position: "sticky", top: 0, textAlign: "left", padding: "5px 10px", background: T.deep, fontSize: 12 }}>{h}</th>)}</tr></thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.i} style={{ background: r.hit ? tint(T.green, "12") : T.card }}>
                <td style={{ padding: "4px 10px" }}>{r.i}</td><td style={{ padding: "4px 10px" }}>{r.r}</td>
                <td style={{ padding: "4px 10px", color: r.hit ? T.green : T.muted }}>{r.hit ? "yes: add " + r.i : "no"}</td><td style={{ padding: "4px 10px", fontWeight: 700 }}>{r.sum}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
        <button onClick={() => setK(Math.min(rows.length, k + 1))} disabled={done} style={btnStyle(T.navy, "#fff", done)}>Next round ▶</button>
        <button onClick={() => setK(rows.length)} disabled={done} style={btnStyle(T.card, T.navy, done)}>Run to the end</button>
        <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
      {done && (
        <div style={{ marginTop: 10, fontSize: 15, fontWeight: 700, color: sum === n ? T.green : T.red }}>
          sum = {sum}, n = {n} → {sum === n ? `${n} is a perfect number` : `${n} is not a perfect number`}
        </div>
      )}
    </div>
  );
}

// ── Exercises ──
const TRACE = `public class Main {
    public static void main(String[] args) {
        int n = 12;
        int sum = 0;
        for (int i = 1; i < n; i++) {
            if (n % i == 0) {
                sum = sum + i;
                System.out.println(i + " " + sum);
            }
        }
    }
}`;

export const EXERCISES = {
  perfect: {
    id: "perfect", kind: "type", title: "Perfect number",
    task: <>The algorithm above, in Java. Type the highlighted lines and run. Then try <code>n = 6</code>, <code>n = 12</code> and <code>n = 496</code>.</>,
    show: PERFECT, typeLines: [1, 5, 6, 7, 10], solution: PERFECT,
    hints: ["Step 3 is the loop: for (int i = 1; i < n; i++) {", "Step 4 is if (n % i == 0) { with sum = sum + i; inside.", "Step 5 compares after the loop: if (sum == n) {"],
    tests: [{ expect: "28 is a perfect number" }],
    requires: [{ re: /i\s*<\s*n/, msg: "Loop while i < n: a number's own value does not count as its divisor here." }],
  },
  trace: {
    id: "trace", kind: "predict", title: "Predict: dry run n = 12",
    task: <>Do the dry run in your head (or on paper): each time a divisor is found, the program prints it and the sum so far.</>,
    code: TRACE, solution: "1 1\n2 3\n3 6\n4 10\n6 16",
    hints: ["The divisors of 12 below 12 are 1, 2, 3, 4, 6.", "sum grows 1, then 1 + 2 = 3, then 3 + 3 = 6 ..."],
  },
  fixPerfect: {
    id: "fixPerfect", kind: "fix", title: "Bug: 6 is not perfect?",
    task: <>6 is perfect (1 + 2 + 3 = 6), so this should print <code>6 is a perfect number</code>. javac stops first. Fix that, run again, and compare the output with the algorithm: two steps were turned into code wrongly.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int n = 6;
        for (int i = 1; i <= n; i++) {
            int sum = 0;
            if (n % i == 0) {
                sum = sum + i;
            }
        }
        if (sum == n) {
            System.out.println(n + " is a perfect number");
        } else {
            System.out.println(n + " is not a perfect number");
        }
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int n = 6;
        int sum = 0;
        for (int i = 1; i < n; i++) {
            if (n % i == 0) {
                sum = sum + i;
            }
        }
        if (sum == n) {
            System.out.println(n + " is a perfect number");
        } else {
            System.out.println(n + " is not a perfect number");
        }
    }
}`,
    hints: ["cannot find symbol sum: sum was made inside the loop, so it vanishes when the loop ends. Step 2 comes BEFORE the loop.", "Now it says not perfect. Step 3 says i goes up to n - 1. Does i <= n do that?", "int sum = 0; above the for, and i < n in the loop header."],
    tests: [{ expect: "6 is a perfect number" }],
    requires: [{ re: /i\s*<\s*n\s*;/, msg: "Step 3: i runs from 1 to n - 1, so the condition is i < n." }],
  },
  divisors: {
    id: "divisors", kind: "make", title: "Make: count the divisors",
    task: <>New problem, same moves. Count how many numbers from 1 to n (this time <strong>including</strong> n) divide n exactly. For <code>n = 36</code> print <code>36 has 9 divisors</code>. The algorithm is already written as comments: turn each step into code below it.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int n = 36;
        // Step 1: set count = 0
        // Step 2: for i = 1 to n, repeat Step 3
        // Step 3: if n % i == 0, add 1 to count
        // Step 4: print n, " has ", count, " divisors"
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int n = 36;
        // Step 1: set count = 0
        int count = 0;
        // Step 2: for i = 1 to n, repeat Step 3
        for (int i = 1; i <= n; i++) {
            // Step 3: if n % i == 0, add 1 to count
            if (n % i == 0) {
                count = count + 1;
            }
        }
        // Step 4: print n, " has ", count, " divisors"
        System.out.println(n + " has " + count + " divisors");
    }
}`,
    hints: ["Step 1: int count = 0; before the loop.", "Step 2: for (int i = 1; i <= n; i++) { ... }  (this time n counts)", "Step 3: if (n % i == 0) { count = count + 1; }  Step 4: println after the loop."],
    tests: [{ expect: "36 has 9 divisors" }],
    requires: [{ re: /for\s*\(/, msg: "Step 2 needs a for loop." }, { re: /%/, msg: "Step 3 tests n % i == 0." }],
    forbids: [{ re: /"36|9 divisors"/, msg: "Print the variables n and count, not typed numbers." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Blank Page", kicker: "WHERE DO I START?", title: "You know the tools. Do you have a plan?",
    blocks: [
      <P>You have loops, <code>if</code>, <code>%</code> and accumulators from Modules 5 and 6. Yet a fresh problem on a blank page can still freeze you. Try both ways in:</P>,
      <BlankPage />,
      <KeyIdea>A program is written twice: first as a plan in plain words, then in Java. Most "I don't know where to start" moments are a missing plan, not missing Java.</KeyIdea>,
    ],
  },
  {
    label: "The Four Moves", kicker: "COMPUTATIONAL THINKING", title: "Four moves from problem to plan",
    blocks: [
      <P>In 2006 the computer scientist Jeannette Wing named the habits programmers use to plan: <strong>computational thinking</strong>. It comes down to four moves. Click each one for the perfect-number problem:</P>,
      <FourMoves problem="Is n a perfect number?" answers={{
        decompose: "Three small jobs:\n1. find every divisor of n below n\n2. add them up\n3. compare the total with n",
        pattern: "The same question for i = 1, 2, 3, ... n - 1: does i divide n? The same work every round means a loop.",
        abstract: "Forget 28. The bare rule is: (sum of divisors below n) == n. One rule works for 6, 28, 496 and every other n.",
        algorithm: "Step 1: Read n.\nStep 2: Set sum = 0.\nStep 3: For i = 1 to n - 1, repeat Step 4.\nStep 4: If n % i == 0, add i to sum.\nStep 5: If sum == n print perfect, else not perfect.\nStep 6: Stop.",
      }} />,
      <P>Now spot them yourself. Which move is each sentence?</P>,
      <WhichMove />,
      <KeyIdea><strong>Decompose</strong> (split it), <strong>pattern</strong> (find what repeats), <strong>abstract</strong> (keep only the rule), <strong>algorithm</strong> (exact steps). Do them on paper, before the editor.</KeyIdea>,
    ],
  },
  {
    label: "Algorithm to Code", kicker: "STEP BY STEP", title: "Every step becomes a few lines",
    blocks: [
      <P>Your lab manual writes every program as an <strong>Aim</strong> and an <strong>Algorithm</strong>. That algorithm is move 4. Tap a step to see the Java it turns into:</P>,
      <AlgoToCode />,
      <Note color={T.blue} icon="🧭">"Repeat Step 4" became a <code>for</code> loop with Step 4 inside its braces. "If ... else" became <code>if / else</code>. Each word in the algorithm has a Java tool waiting for it.</Note>,
      <KeyIdea>Translate one step at a time. If the code is wrong, check which step it came from.</KeyIdea>,
    ],
  },
  {
    label: "Dry Run", kicker: "CHECK THE PLAN", title: "Run the algorithm by hand",
    blocks: [
      <P>Before trusting a plan, test it with a table: one row per round, one column per variable. This is a <strong>dry run</strong> (no computer needed). Pick n and step:</P>,
      <DryRun />,
      <KeyIdea>A dry run catches a bad plan before you type a line. In exams it is also how you answer "trace the output".</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Plan, then Java",
    blocks: [
      <P>Four programs. In the last one the algorithm comes as comments, the way your lab sheets will.</P>,
      E.perfect,
      E.trace,
      E.fixPerfect,
      E.divisors,
      <KeyIdea>Next: a loop that is 2300 years old. Euclid's method finds the GCD of two numbers, and it is the heart of Lab Experiment 1.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "\"Find the divisors, add them, compare.\" Which move is this?", options: ["Pattern", "Decompose", "Abstract", "Algorithm"], answer: 1, explain: "Splitting one problem into smaller jobs is decomposition." },
  { q: "In the perfect-number program, why is int sum = 0; written before the loop?", options: ["Java requires all variables at the top", "Inside the loop it would reset to 0 every round and vanish after the loop", "It runs faster", "It doesn't matter"], answer: 1, explain: "Step 2 comes before Step 3. Inside the loop, sum would restart each round and not exist after the loop." },
  { q: "Dry run for n = 8: which numbers are added to sum?", options: ["1, 2, 4", "1, 2, 4, 8", "2, 4", "1, 8"], answer: 0, explain: "i runs from 1 to 7. 8 % 1, 8 % 2 and 8 % 4 are 0. sum = 7, so 8 is not perfect." },
  { q: "\"For i = 1 to n - 1\" becomes which loop header?", options: ["for (int i = 1; i <= n; i++)", "for (int i = 0; i < n; i++)", "for (int i = 1; i < n; i++)", "for (int i = 1; i <= n - 2; i++)"], answer: 2, explain: "Starts at 1, stops after n - 1: i < n. (i <= n - 1 also works.)" },
];

export default function UnitCT1_1(props) {
  return (
    <LessonShell {...props} unitId="UnitCT1_1" crumb="THINKING I › LESSON CT 1.1" title="The Four Moves: From Problem to Program"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson CT 1.2: Euclid's Loop (GCD and LCM)", text: "A 2300-year-old algorithm in five lines of Java, and the key to turning 3.125 into 25/8." }} />
  );
}
