import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const Cell = ({ v, col, bg, dim }) => (
  <div style={{ width: 34, height: 30, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 6, fontFamily: CODE_FONT, fontSize: 12.5,
    border: `1.5px solid ${col || T.border}`, background: bg || T.card, opacity: dim ? 0.3 : 1 }}>{v}</div>
);

// ── break: stop the search ──
function Search() {
  const [x, setX] = useState(7);
  const [y, setY] = useState(5);
  const [brk, setBrk] = useState(true);
  const N = 100;
  const hits = [];
  for (let n = 1; n <= N; n++) if (n % x === 0 && n % y === 0) hits.push(n);
  const first = hits[0];
  const visited = brk && first ? first : N;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
        {[["divisible by", x, setX], ["and by", y, setY]].map(([l, v, s]) => (
          <label key={l} style={{ fontSize: 13.5, color: T.slate }}>{l} <strong style={{ fontFamily: CODE_FONT }}>{v}</strong>
            <input type="range" min={2} max={12} value={v} onChange={(e) => s(+e.target.value)} style={{ display: "block", width: 130, accentColor: T.blue }} />
          </label>
        ))}
        <button onClick={() => setBrk(!brk)} style={pill(brk, T.green)}>{brk ? "with break ✓" : "without break"}</button>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 3, marginTop: 10 }}>
        {Array.from({ length: N }, (_, i) => i + 1).map((n) => {
          const isHit = hits.includes(n);
          const seen = n <= visited;
          return <Cell key={n} v={n} dim={!seen} col={isHit && seen ? T.green : seen ? T.blue : T.border} bg={n === first && seen ? tint(T.green, "30") : isHit && seen ? tint(T.green, "14") : seen ? tint(T.blue, "0A") : T.card} />;
        })}
      </div>
      <div style={{ fontSize: 14, marginTop: 8 }}>
        {first ? <>First match: <strong style={{ color: T.green }}>{first}</strong>. Numbers checked: <strong style={{ color: brk ? T.green : T.red }}>{visited}</strong>{!brk && <span style={{ color: T.red }}> (the loop kept going long after the answer was found{hits.length > 1 ? `, and found ${hits.length - 1} more you didn't want` : ""})</span>}</> : <span style={{ color: T.muted }}>No number up to 100 matches; the loop runs all 100 rounds either way.</span>}
      </div>
    </div>
  );
}

// ── continue: skip a round ──
const RULES = {
  three: ["i % 3 == 0", (i) => i % 3 === 0, "multiples of 3"],
  odd: ["i % 2 != 0", (i) => i % 2 !== 0, "odd numbers"],
  seven: ["i % 10 == 7", (i) => i % 10 === 7, "numbers ending in 7"],
};
function Skip() {
  const [r, setR] = useState("three");
  const [cond, f, name] = RULES[r];
  const nums = Array.from({ length: 20 }, (_, i) => i + 1);
  const sum = nums.filter((i) => !f(i)).reduce((a, b) => a + b, 0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {Object.entries(RULES).map(([k, v]) => <button key={k} onClick={() => setR(k)} style={pill(r === k, T.purple)}>skip {v[2]}</button>)}
      </div>
      <CodeBlock code={`int sum = 0;\nfor (int i = 1; i <= 20; i++) {\n    if (${cond}) {\n        continue;   // jump to i++, skip the rest\n    }\n    sum += i;\n}`} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 3, marginTop: 10 }}>
        {nums.map((i) => <Cell key={i} v={f(i) ? "↷" : i} col={f(i) ? T.purple : T.green} bg={f(i) ? tint(T.purple, "10") : tint(T.green, "10")} />)}
      </div>
      <div style={{ fontSize: 14, marginTop: 8 }}>sum = <strong style={{ fontFamily: CODE_FONT, color: T.green }}>{sum}</strong> <span style={{ color: T.muted, fontSize: 13 }}>(↷ = continue: the round was skipped, but the loop carried on)</span></div>
    </div>
  );
}

// ── Prime check ──
function Prime() {
  const [n, setN] = useState(91);
  const [sqrt, setSqrt] = useState(false);
  const lim = sqrt ? Math.floor(Math.sqrt(n)) : n - 1;
  let div = null, checks = 0;
  for (let i = 2; i <= lim; i++) { checks++; if (n % i === 0) { div = i; break; } }
  const prime = n > 1 && div === null;
  const tiles = Array.from({ length: Math.max(0, Math.min(lim, 60) - 1) }, (_, k) => k + 2);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {[91, 97, 49, 2, 221, 1009].map((v) => <button key={v} onClick={() => setN(v)} style={{ ...pill(n === v, T.blue), fontFamily: CODE_FONT }}>{v}</button>)}
        <input type="number" value={n} onChange={(e) => setN(Math.min(100000, Math.max(2, Math.trunc(+e.target.value) || 2)))} style={{ width: 90, padding: "6px 9px", fontFamily: CODE_FONT, border: `1.5px solid ${T.border}`, borderRadius: 8, background: T.codeBg, color: T.text }} />
        <button onClick={() => setSqrt(!sqrt)} style={pill(sqrt, T.teal)}>{sqrt ? "i * i <= n ✓" : "Only test up to √n"}</button>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 3, marginTop: 10 }}>
        {tiles.map((i) => {
          const tested = div === null || i <= div;
          const isDiv = i === div;
          return <Cell key={i} v={i} dim={!tested} col={isDiv ? T.red : tested ? T.blue : T.border} bg={isDiv ? tint(T.red, "22") : tested ? tint(T.blue, "0A") : T.card} />;
        })}
        {lim > 60 && <span style={{ alignSelf: "center", fontSize: 12.5, color: T.muted }}>… up to {lim}</span>}
      </div>
      <div style={{ fontSize: 14.5, marginTop: 8 }}>
        {prime ? <><strong style={{ color: T.green }}>{n} is prime.</strong> No divisor found in {checks} check{checks === 1 ? "" : "s"}.</> : <><strong style={{ color: T.red }}>{n} is not prime</strong>: {n} % {div} == 0 ({n} = {div} × {n / div}). <code>break</code> after {checks} check{checks === 1 ? "" : "s"}.</>}
      </div>
      {!sqrt && prime && n > 50 && <div style={{ fontSize: 13, color: T.teal, marginTop: 4 }}>Turn on "only test up to √n": if n had a divisor bigger than √n, its partner would be smaller than √n and we'd have found it already.</div>}
    </div>
  );
}

// ── Exercises ──
const FIND = `public class Main {
    public static void main(String[] args) {
        int checks = 0;
        for (int n = 1; n <= 100; n++) {
            checks++;
            if (n % 7 == 0 && n % 5 == 0) {
                System.out.println("Found: " + n);
                break;
            }
        }
        System.out.println("Checks made: " + checks);
    }
}`;

const PREDICT = `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i == 8) {
                break;
            }
            if (i % 2 == 0) {
                continue;
            }
            System.out.println(i);
        }
        System.out.println("End");
    }
}`;

export const EXERCISES = {
  find: {
    id: "find", kind: "type", title: "Search and stop",
    task: <><strong>The question:</strong> find the first number from 1 to 100 that divides exactly by both 7 and 5, print it, and stop looking. The program also counts how many numbers it checked. Once it runs, delete the <code>break;</code> and run again: how many checks now, and how many "Found" lines?</>,
    show: FIND, typeLines: [2, 5, 6, 8], solution: FIND,
    hints: ["checks++ goes first inside the loop, so every round is counted.", "break; sits inside the if, after the println."],
    tests: [{ expect: "Found: 35\nChecks made: 35" }],
    requires: [{ re: /\bbreak\s*;/, msg: "Stop the loop with break; once found." }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: break meets continue",
    task: <>Even numbers are skipped; 8 stops everything. What prints?</>,
    code: PREDICT, solution: "1\n3\n5\n7\nEnd",
    hints: ["Evens hit continue and skip the println.", "At i = 8 the loop breaks, before 9 is ever reached.", "The line after the loop always runs."],
  },
  fixPrime: {
    id: "fixPrime", kind: "fix", title: "Bug: the prime checker",
    task: <>It should print <code>97 is prime</code>. javac stops on a word from another language. Then it says 97 is not prime: what divides every number?</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int n = 97;
        boolean prime = True;
        for (int i = 1; i < n; i++) {
            if (n % i == 0) {
                prime = false;
                break;
            }
        }
        if (prime) {
            System.out.println(n + " is prime");
        } else {
            System.out.println(n + " is not prime");
        }
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int n = 97;
        boolean prime = true;
        for (int i = 2; i < n; i++) {
            if (n % i == 0) {
                prime = false;
                break;
            }
        }
        if (prime) {
            System.out.println(n + " is prime");
        } else {
            System.out.println(n + " is not prime");
        }
    }
}`,
    hints: ["Java's boolean values are lower case: true and false.", "Every number is divisible by 1, so i = 1 always finds a \"divisor\".", "Start the loop at i = 2."],
    tests: [{ expect: "97 is prime" }],
  },
  budget: {
    id: "budget", kind: "make", title: "Make: skip and stop",
    task: <>Add up 1, 2, 3, … but <strong>skip</strong> multiples of 3 (<code>continue</code>), and <strong>stop</strong> as soon as the total goes past 40 (<code>break</code>). Then print the total and the last number added, like <code>Total: 48, last added: 11</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int total = 0;
        int last = 0;
        for (int i = 1; i <= 100; i++) {
            // continue for multiples of 3
            // add i, remember it in last
            // break once total > 40
        }
        System.out.println("Total: " + total + ", last added: " + last);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int total = 0;
        int last = 0;
        for (int i = 1; i <= 100; i++) {
            if (i % 3 == 0) {
                continue;
            }
            total += i;
            last = i;
            if (total > 40) {
                break;
            }
        }
        System.out.println("Total: " + total + ", last added: " + last);
    }
}`,
    hints: ["if (i % 3 == 0) { continue; }", "total += i; last = i;", "if (total > 40) { break; }"],
    tests: [{ expect: "Total: 48, last added: 11" }],
    requires: [{ re: /\bcontinue\s*;/, msg: "Skip multiples of 3 with continue." }, { re: /\bbreak\s*;/, msg: "Stop with break once the total passes 40." }],
    forbids: [{ re: /=\s*48|=\s*11\b/, msg: "Let the loop work out the numbers." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "break", kicker: "STOP NOW", title: "Found it? Stop looking",
    blocks: [
      <P>Looking for your roll number on a notice board, you stop reading once you see it. <code>break</code> does the same: it leaves the loop <strong>immediately</strong>. Find the first number divisible by both, with and without break:</P>,
      <Search />,
      <KeyIdea><code>break</code> jumps straight out of the nearest loop (or switch, Lesson 6.2). The line after the loop runs next.</KeyIdea>,
    ],
  },
  {
    label: "continue", kicker: "SKIP THIS ROUND", title: "Not this one, next please",
    blocks: [
      <P><code>continue</code> skips the <strong>rest of this round only</strong> and goes on with the next one. Pick what to skip:</P>,
      <Skip />,
      <Note color={T.orange} icon="🔁">Same as C. Java adds one thing: a <strong>labelled break</strong>. Put <code>outer:</code> before an outer loop, and <code>break outer;</code> inside an inner loop jumps out of both at once. C needs a <code>goto</code> for that, and Java has no goto. You will use it in Lesson 7.4 to stop a search through rows and columns.</Note>,
      <KeyIdea><code>break</code> = leave the loop. <code>continue</code> = skip to the next round. In a <code>for</code>, continue still runs the <code>i++</code>.</KeyIdea>,
    ],
  },
  {
    label: "Prime Check", kicker: "BREAK AT WORK", title: "Is it prime?",
    blocks: [
      <P>A prime has no divisor except 1 and itself. Try 2, 3, 4… and <code>break</code> at the first divisor: one is enough to say "not prime". Try 91 (looks prime, isn't) and 1009:</P>,
      <Prime />,
      <CodeBlock title="The QB prime program" code={`boolean prime = true;\nfor (int i = 2; i * i <= n; i++) {\n    if (n % i == 0) {\n        prime = false;\n        break;\n    }\n}`} />,
      <KeyIdea>A <strong>flag</strong> (<code>boolean prime = true</code>) starts hopeful; the loop tries to prove it wrong and breaks the moment it does. Start at <code>i = 2</code>: every number divides by 1.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Escape hatches in code",
    blocks: [
      <P>Type, predict, fix, make.</P>,
      E.find,
      E.predict,
      E.fixPrime,
      E.budget,
      <KeyIdea>You now have every tool in Module 6. The capstone puts them all in one program: the Number Detective.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What does continue do inside a for loop?", options: ["Ends the loop", "Skips the rest of this round and goes to the next", "Restarts the loop from i = 0", "Ends the program"], answer: 1, explain: "continue skips to the update (i++) and the next test. The loop goes on." },
  { q: "for (int i = 1; i <= 5; i++) { if (i == 3) break; System.out.print(i); } prints…", options: ["12", "123", "1245", "12345"], answer: 0, explain: "At i = 3 the loop breaks before printing. Only 1 and 2 are printed." },
  { q: "In a prime check, why start dividing at 2?", options: ["1 is not an int", "Every number divides by 1, so it would always look not-prime", "It's faster", "Java needs it"], answer: 1, explain: "n % 1 is always 0. Starting at 1 would mark every number as not prime." },
  { q: "Which jumps out of two nested loops at once in Java?", options: ["break twice in a row", "continue", "A labelled break: break outer;", "goto"], answer: 2, explain: "A labelled break leaves the loop with that label. Java has no goto." },
];

export default function Unit6_5(props) {
  return (
    <LessonShell {...props} unitId="Unit6_5" crumb="MODULE 6 › LESSON 6.5" title="Escape Hatches: break and continue"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 6.6 — Capstone: The Number Detective", text: "Give it any number: prime? palindrome? Armstrong? Every decision and loop from Module 6, in one program." }} />
  );
}
