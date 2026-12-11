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
const firstDivisor = (n) => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return i; return 0; };

// ── The mission and its toolkit ──
const TOOLS = [
  ["Go through every number 2 to 50", "for loop", "Lesson 6.3", T.blue],
  ["Decide: is this one prime?", "flag + break, i * i <= n", "Lesson 6.5", T.red],
  ["A loop that runs a loop", "nested loops", "Lesson CT 1.3", T.purple],
  ["Count them and add them up", "accumulators", "Lessons 6.4, CT 1.1", T.teal],
  ["Plan before code", "the four moves + dry run", "Lesson CT 1.1", T.orange],
];
function Mission() {
  const [got, setGot] = useState({});
  const all = TOOLS.every((_, i) => got[i]);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ border: `2px solid ${T.amber}`, borderRadius: 12, padding: "10px 14px", background: tint(T.amber, "10"), fontSize: 15, color: T.text, marginBottom: 12 }}>
        <strong>Mission:</strong> how many prime numbers are there from 2 to 50, and what do they add up to? Print <code>Primes up to 50: ...</code> and <code>Their sum: ...</code>
      </div>
      <div style={{ fontSize: 13.5, color: T.muted, marginBottom: 6 }}>Tick each tool once you remember where you learned it:</div>
      <div style={{ display: "grid", gap: 6 }}>
        {TOOLS.map(([job, tool, where, col], i) => (
          <button key={i} onClick={() => setGot({ ...got, [i]: !got[i] })} style={{ display: "flex", gap: 10, alignItems: "center", textAlign: "left", cursor: "pointer", fontFamily: "inherit", borderRadius: 10, padding: "8px 12px",
            border: `1.5px solid ${got[i] ? col : T.border}`, background: got[i] ? tint(col, "10") : T.card }}>
            <span style={{ fontSize: 16, width: 18 }}>{got[i] ? "✓" : "○"}</span>
            <span style={{ flex: 2, fontSize: 14, color: T.text }}>{job}</span>
            <span style={{ flex: 1.4, fontSize: 13, fontFamily: CODE_FONT, color: col }}>{tool}</span>
            <span style={{ flex: 1, fontSize: 12, color: T.muted }}>{where}</span>
          </button>
        ))}
      </div>
      {all && <div style={{ marginTop: 10, fontSize: 14, color: T.green, fontWeight: 700 }}>✓ Nothing new to learn. This lesson is about putting the pieces together.</div>}
    </div>
  );
}

// ── Algorithm ↔ code ──
const PRIMES = `public class Main {
    public static void main(String[] args) {
        int limit = 50;
        int count = 0;
        int total = 0;
        for (int n = 2; n <= limit; n++) {
            boolean prime = true;
            for (int i = 2; i * i <= n; i++) {
                if (n % i == 0) {
                    prime = false;
                    break;
                }
            }
            if (prime) {
                count++;
                total = total + n;
            }
        }
        System.out.println("Primes up to " + limit + ": " + count);
        System.out.println("Their sum: " + total);
    }
}`;
const ALGO = [
  { s: "Step 1: Read limit. Set count = 0 and total = 0.", lines: [3, 4, 5], col: T.teal },
  { s: "Step 2: For n = 2 to limit, repeat Steps 3 to 5.", lines: [6, 18], col: T.blue },
  { s: "Step 3: Assume n is prime (prime = true).", lines: [7], col: T.red },
  { s: "Step 4: For i = 2 while i * i <= n: if n % i == 0, set prime = false and stop this check.", lines: [8, 9, 10, 11, 12, 13], col: T.purple },
  { s: "Step 5: If prime, add 1 to count and add n to total.", lines: [14, 15, 16, 17], col: T.green },
  { s: "Step 6: Print count and total. Stop.", lines: [19, 20], col: T.orange },
];
function Design() {
  const [k, setK] = useState(2);
  const hi = new Set(ALGO[k].lines);
  const col = ALGO[k].col;
  return (
    <div className="fh-two" style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "grid", gap: 6, alignContent: "start" }}>
        {ALGO.map((a, i) => (
          <button key={i} onClick={() => setK(i)} style={{ textAlign: "left", cursor: "pointer", fontFamily: "inherit", fontSize: 14, borderRadius: 9, padding: "8px 12px",
            border: `1.5px solid ${k === i ? a.col : T.border}`, background: k === i ? tint(a.col, "12") : T.card, color: T.text }}>{a.s}</button>
        ))}
      </div>
      <pre style={{ fontFamily: CODE_FONT, fontSize: 12.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 0", margin: 0, overflowX: "auto" }}>
        {PRIMES.split("\n").map((l, i) => (
          <div key={i} style={{ padding: "0 12px", background: hi.has(i + 1) ? tint(col, "22") : "transparent", fontWeight: hi.has(i + 1) ? 700 : 400 }}>{l}</div>
        ))}
      </pre>
    </div>
  );
}

// ── See it run: one n per click ──
function SeeItRun() {
  const LIMIT = 50;
  const [n, setN] = useState(1);
  const results = [];
  let count = 0, total = 0;
  for (let m = 2; m <= n; m++) { const d = firstDivisor(m); const p = d === 0; if (p) { count++; total += m; } results.push({ m, d, p }); }
  const cur = results[results.length - 1];
  const done = n >= LIMIT;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
        <Box name="n" v={cur ? cur.m : "-"} col={T.blue} />
        <Box name="prime (flag)" v={cur ? String(cur.p) : "-"} col={cur ? (cur.p ? T.green : T.red) : T.muted} />
        <Box name="count" v={count} col={T.teal} />
        <Box name="total" v={total} col={T.teal} />
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, minHeight: 22, marginBottom: 8 }}>
        {cur ? (cur.p ? `No i with i * i <= ${cur.m} divides it: ${cur.m} is prime, so count and total grow.` : `${cur.m} % ${cur.d} == 0, so the flag drops to false and break ends the check early.`) : "Press Next n to start the outer loop at n = 2."}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(38px, 1fr))", gap: 4 }}>
        {Array.from({ length: LIMIT - 1 }, (_, j) => j + 2).map((m) => {
          const r = results.find((x) => x.m === m);
          return <div key={m} style={{ textAlign: "center", fontFamily: CODE_FONT, fontSize: 13, padding: "4px 0", borderRadius: 6,
            border: `1.5px solid ${r ? (r.p ? T.green : T.border) : T.border}`, background: r ? (r.p ? tint(T.green, "18") : T.deep) : T.card,
            color: r ? (r.p ? T.green : T.muted) : T.slate, fontWeight: r && r.p ? 700 : 400, outline: cur && cur.m === m ? `2px solid ${T.amber}` : "none" }}>{m}</div>;
        })}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
        <button onClick={() => setN(Math.min(LIMIT, n + 1))} disabled={done} style={btnStyle(T.navy, "#fff", done)}>Next n ▶</button>
        <button onClick={() => setN(LIMIT)} disabled={done} style={btnStyle(T.card, T.navy, done)}>Run to 50</button>
        <button onClick={() => setN(1)} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
      {done && <div style={{ marginTop: 10, fontFamily: CODE_FONT, fontSize: 14.5, fontWeight: 700, color: T.green }}>Primes up to 50: {count}<br />Their sum: {total}</div>}
    </div>
  );
}

// ── Exercises ──
const LIST = `public class Main {
    public static void main(String[] args) {
        int count = 0;
        for (int n = 2; n <= 20; n++) {
            boolean prime = true;
            for (int i = 2; i * i <= n; i++) {
                if (n % i == 0) {
                    prime = false;
                    break;
                }
            }
            if (prime) {
                System.out.print(n + " ");
                count++;
            }
        }
        System.out.println();
        System.out.println("Count: " + count);
    }
}`;

export const EXERCISES = {
  primes: {
    id: "primes", kind: "type", title: "The mission",
    task: <>Type the highlighted lines and run. Then try <code>limit = 100</code> (25 primes, sum 1060).</>,
    show: PRIMES, typeLines: [6, 7, 14, 16, 18], solution: PRIMES,
    hints: ["Step 2, the outer loop: for (int n = 2; n <= limit; n++) {", "Step 3 sits INSIDE the outer loop: boolean prime = true;  (a fresh flag for every n)", "Step 5: if (prime) {  ...  total = total + n;  and line 18 is the } that closes the outer loop."],
    tests: [{ expect: "Primes up to 50: 15\nTheir sum: 328" }],
    requires: [{ re: /boolean\s+prime\s*=\s*true/, msg: "Start each n with boolean prime = true;" }],
  },
  list: {
    id: "list", kind: "predict", title: "Predict: primes up to 20",
    task: <>This version prints each prime it finds on one line, then the count. Write both lines.</>,
    code: LIST, solution: "2 3 5 7 11 13 17 19\nCount: 8",
    hints: ["9 = 3 × 3 and 15 = 3 × 5 are not prime.", "Eight primes: 2 3 5 7 11 13 17 19."],
  },
  fixFlag: {
    id: "fixFlag", kind: "fix", title: "Bug: only 2 primes up to 10?",
    task: <>It should print <code>Primes up to 10: 4</code> (2, 3, 5, 7). javac stops first. Then it says 2: once the flag drops to false, does anything ever raise it again?</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int limit = 10;
        int count = 0;
        boolean prime = True;
        for (int n = 2; n <= limit; n++) {
            for (int i = 2; i * i <= n; i++) {
                if (n % i == 0) {
                    prime = false;
                    break;
                }
            }
            if (prime) {
                count++;
            }
        }
        System.out.println("Primes up to " + limit + ": " + count);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int limit = 10;
        int count = 0;
        for (int n = 2; n <= limit; n++) {
            boolean prime = true;
            for (int i = 2; i * i <= n; i++) {
                if (n % i == 0) {
                    prime = false;
                    break;
                }
            }
            if (prime) {
                count++;
            }
        }
        System.out.println("Primes up to " + limit + ": " + count);
    }
}`,
    hints: ["cannot find symbol True: Java's boolean values are lowercase, true and false.", "n = 4 sets prime = false, and it stays false for 5, 6, 7 ... The flag must be reset for every n.", "Move boolean prime = true; inside the outer loop, as its first line (Step 3)."],
    tests: [{ expect: "Primes up to 10: 4" }],
  },
  perfects: {
    id: "perfects", kind: "make", title: "Make: every perfect number up to 500",
    task: <>Crack it yourself: print every perfect number from 2 to 500, one per line, then <code>Count: 3</code>. It is CT 1.1's perfect-number test inside an outer loop. The algorithm is in the comments.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        // Step 1: set found = 0
        // Step 2: for n = 2 to 500, repeat Steps 3 to 5
        // Step 3: set sum = 0 (fresh for every n)
        // Step 4: for i = 1 to n - 1, if n % i == 0, add i to sum
        // Step 5: if sum == n, print n and add 1 to found
        // Step 6: print "Count: " and found
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        // Step 1: set found = 0
        int found = 0;
        // Step 2: for n = 2 to 500, repeat Steps 3 to 5
        for (int n = 2; n <= 500; n++) {
            // Step 3: set sum = 0 (fresh for every n)
            int sum = 0;
            // Step 4: for i = 1 to n - 1, if n % i == 0, add i to sum
            for (int i = 1; i < n; i++) {
                if (n % i == 0) {
                    sum = sum + i;
                }
            }
            // Step 5: if sum == n, print n and add 1 to found
            if (sum == n) {
                System.out.println(n);
                found++;
            }
        }
        // Step 6: print "Count: " and found
        System.out.println("Count: " + found);
    }
}`,
    hints: ["Step 2: for (int n = 2; n <= 500; n++) { ... }  Steps 3 to 5 go inside it.", "Step 3 inside the outer loop: int sum = 0;  Step 4: for (int i = 1; i < n; i++) { if (n % i == 0) { sum = sum + i; } }", "Step 5: if (sum == n) { System.out.println(n); found++; }  Step 6 after the outer loop."],
    tests: [{ expect: "6\n28\n496\nCount: 3" }],
    requires: [{ re: /for[\s\S]*for/, msg: "Use a loop inside a loop: one over n, one over its divisors." }, { re: /%/, msg: "Test divisors with n % i == 0." }],
    forbids: [{ re: /println\(\s*(6|28|496)\s*\)|"(6|28|496)"/, msg: "Let the loops find the perfect numbers; do not print them directly." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "CAPSTONE", title: "Primes from 2 to 50: how many, and their sum?",
    blocks: [
      <P>No new Java in this lesson. You already have every tool; the job is to plan and combine them. Check your toolkit:</P>,
      <Mission />,
      <KeyIdea>Real problems are rarely one new idea. They are old ideas in a new combination, and the four moves are how you find it.</KeyIdea>,
    ],
  },
  {
    label: "Plan It", kicker: "THE FOUR MOVES", title: "Plan before you type",
    blocks: [
      <P>Try each move yourself before you click it. Then compare with this plan:</P>,
      <FourMoves problem="Count and add up the primes from 2 to 50." answers={{
        decompose: "Three jobs:\n1. go through every n from 2 to 50\n2. decide whether n is prime\n3. if it is, count it and add it to a running total",
        pattern: "Job 2 is the same check for every n, so a loop runs it each time: a loop inside a loop. Jobs 1 and 3 repeat too: the outer loop and two accumulators.",
        abstract: "The story is just \"primes up to a limit\". Name the limit once (int limit = 50) and the same plan works for 100 or 1000.",
        algorithm: "Step 1: limit = 50, count = 0, total = 0.\nStep 2: For n = 2 to limit, repeat Steps 3 to 5.\nStep 3: prime = true.\nStep 4: For i = 2 while i * i <= n: if n % i == 0, prime = false, break.\nStep 5: If prime: count++, total = total + n.\nStep 6: Print count and total.",
      }} />,
      <KeyIdea>Where a variable is set decides what it means. <code>count</code> and <code>total</code> are set once, before everything. <code>prime</code> is set fresh for every n, inside the outer loop.</KeyIdea>,
    ],
  },
  {
    label: "Design It", kicker: "ALGORITHM TO CODE", title: "Each step has a home in the code",
    blocks: [
      <P>Tap a step to light up its lines. Notice how Step 4 (the prime check) sits completely inside Step 2 (the outer loop):</P>,
      <Design />,
      <Note color={T.orange} icon="⚠️"><code>break</code> leaves only the <strong>inner</strong> loop (the prime check). The outer loop carries on with the next n.</Note>,
      <KeyIdea>Read nested code from the outside in: the outer loop picks n, the inner loop judges it, the <code>if</code> after it records the verdict.</KeyIdea>,
    ],
  },
  {
    label: "See It Run", kicker: "DRY RUN", title: "Watch the primes light up",
    blocks: [
      <P>One click is one round of the outer loop: one n checked from start to verdict. Watch the flag, the count and the total:</P>,
      <SeeItRun />,
      <KeyIdea>The dry run doubles as a test: if your program does not print 15 and 328, compare it with this table to find the first round where it goes wrong.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Crack it",
    blocks: [
      <P>Four programs. The last one is a new problem: plan it with the four moves first.</P>,
      E.primes,
      E.list,
      E.fixFlag,
      E.perfects,
      <KeyIdea>Thinking I complete: plan, algorithm, dry run, code. Next, Module 7: one name for a hundred values, so your algorithms can work on whole lists of marks.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Why is boolean prime = true; the first line inside the outer loop, not before it?", options: ["Java requires booleans inside loops", "Each n needs a fresh assumption; set once outside, one false would stick for every later n", "It makes the program faster", "So break can reach it"], answer: 1, explain: "The flag is a verdict about one n. It must restart at true for every n." },
  { q: "Where does break jump to in the primes program?", options: ["Out of both loops", "Out of the inner loop only; the outer loop goes on to the next n", "Back to the start of the inner loop", "To the end of main"], answer: 1, explain: "break leaves the innermost loop it sits in." },
  { q: "For n = 49, which i makes the prime check stop?", options: ["2", "5", "7", "48"], answer: 2, explain: "49 % 7 == 0, so prime becomes false and break runs. 7 * 7 = 49 <= 49, so i reaches 7." },
  { q: "count and total are set to 0 ...", options: ["inside the inner loop", "inside the outer loop", "once, before the outer loop", "after the outer loop"], answer: 2, explain: "They add up across all n, so they are set once, before the loops start." },
];

export default function UnitCT1_4(props) {
  return (
    <LessonShell {...props} unitId="UnitCT1_4" crumb="THINKING I › LESSON CT 1.4" title="Capstone: Crack It Yourself"
      sections={sections} quiz={quiz}
      next={{ title: "Module 7: Arrays, One Name, a Hundred Values", text: "Thinking I complete. Next your algorithms work on whole rows of data: totals, toppers, searches and sorts." }} />
  );
}
