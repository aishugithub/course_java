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
    <div style={{ fontFamily: CODE_FONT, fontSize: 18, fontWeight: 700, wordBreak: "break-all" }}>{v}</div>
  </div>
);

// ── Factorial: int vs long ──
function Factorial() {
  const [n, setN] = useState(5);
  let f = 1n;
  for (let i = 2n; i <= BigInt(n); i++) f *= i;
  const asInt = BigInt.asIntN(32, f), asLong = BigInt.asIntN(64, f);
  const chain = Array.from({ length: n }, (_, i) => i + 1).join(" × ");
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <label style={{ fontSize: 14, color: T.slate }}>n = <strong style={{ fontFamily: CODE_FONT }}>{n}</strong>
        <input type="range" min={1} max={22} value={n} onChange={(e) => setN(+e.target.value)} style={{ width: 260, marginLeft: 8, accentColor: T.blue, verticalAlign: "middle" }} />
      </label>
      <div style={{ fontFamily: CODE_FONT, fontSize: 13.5, color: T.slate, margin: "8px 0", wordBreak: "break-word" }}>{n}! = {chain}</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Box name="true value" v={f.toString()} col={T.navy} />
        <Box name="int fact" v={asInt.toString()} col={asInt === f ? T.green : T.red} />
        <Box name="long fact" v={asLong.toString()} col={asLong === f ? T.green : T.red} />
      </div>
      <div style={{ fontSize: 13.5, marginTop: 6, color: asInt === f ? T.slate : T.red }}>
        {asInt === f ? "Both boxes hold it. Slide to 13." : asLong === f ? `${n}! is too big for int (max 2,147,483,647): it wrapped round, just like the view counter in Lesson 4.1. long still holds it.` : `${n}! is past even long's limit (about 9.2 × 10¹⁸). No error, just a wrong number.`}
      </div>
      <pre style={{ fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", marginTop: 8 }}>{`long fact = 1;\nfor (int i = 1; i <= n; i++) {\n    fact = fact * i;\n}`}</pre>
    </div>
  );
}

// ── Fibonacci: a sliding window ──
function Fibonacci() {
  const [k, setK] = useState(0);
  const seq = [0, 1];
  while (seq.length < 12) seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
  const a = seq[k], b = seq[k + 1];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {seq.slice(0, 11).map((v, i) => (
          <div key={i} style={{ minWidth: 40, textAlign: "center", borderRadius: 8, padding: "6px 4px", fontFamily: CODE_FONT, fontWeight: 700,
            border: `2px solid ${i === k ? T.teal : i === k + 1 ? T.purple : i <= k ? T.green : T.border}`,
            background: i === k ? tint(T.teal, "14") : i === k + 1 ? tint(T.purple, "14") : T.card, color: i > k + 1 ? T.muted : T.text }}>
            {i <= k + 1 ? v : "?"}
            <div style={{ fontSize: 10, fontFamily: MONO, color: i === k ? T.teal : i === k + 1 ? T.purple : T.muted }}>{i === k ? "a" : i === k + 1 ? "b" : ""}</div>
          </div>
        ))}
      </div>
      <div style={{ fontFamily: CODE_FONT, fontSize: 14, margin: "10px 0", lineHeight: 1.9 }}>
        print a → <strong>{a}</strong><br />
        int next = a + b → {a} + {b} = <strong>{a + b}</strong><br />
        a = b → <strong>{b}</strong>, &nbsp;b = next → <strong>{a + b}</strong>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setK(Math.max(0, k - 1))} style={btnStyle(T.card, T.navy)}>◀ Back</button>
        <button onClick={() => setK(Math.min(9, k + 1))} style={btnStyle()}>Next round ▶</button>
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Two boxes slide along the sequence. <code>next</code> must be worked out <strong>before</strong> a is overwritten.</div>
    </div>
  );
}

// ── Digit peeler: reverse, palindrome, sum, Armstrong ──
function Peeler() {
  const [num, setNum] = useState(153);
  const [k, setK] = useState(0);
  const digits = String(num).length;
  const rounds = [];
  let n = num, rev = 0, sum = 0, pw = 0;
  while (n > 0) {
    const d = n % 10;
    rev = rev * 10 + d; sum += d; pw += d ** digits;
    rounds.push({ before: n, d, after: Math.trunc(n / 10), rev, sum, pw });
    n = Math.trunc(n / 10);
  }
  const shown = rounds.slice(0, k);
  const last = shown[shown.length - 1] || { before: num, rev: 0, sum: 0, pw: 0, after: num };
  const done = k >= rounds.length;
  const pick = (v) => { setNum(v); setK(0); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {[153, 121, 4721, 12321, 370].map((v) => <button key={v} onClick={() => pick(v)} style={{ ...pill(num === v, T.blue), fontFamily: CODE_FONT }}>{v}</button>)}
        <input type="number" value={num} onChange={(e) => pick(Math.min(999999, Math.max(1, Math.trunc(+e.target.value) || 1)))} style={{ width: 100, padding: "6px 9px", fontFamily: CODE_FONT, border: `1.5px solid ${T.border}`, borderRadius: 8, background: T.codeBg, color: T.text }} />
      </div>
      <table style={{ borderCollapse: "collapse", marginTop: 10, fontFamily: CODE_FONT, fontSize: 13.5, width: "100%" }}>
        <thead><tr>{["n", "d = n % 10", "rev = rev*10 + d", "sum += d", `power sum (d^${digits})`, "n = n / 10"].map((h) => <th key={h} style={{ textAlign: "left", padding: "5px 8px", background: T.deep, border: `1px solid ${T.border}`, fontSize: 12 }}>{h}</th>)}</tr></thead>
        <tbody>
          {shown.map((r, i) => (
            <tr key={i}>{[r.before, r.d, r.rev, r.sum, r.pw, r.after].map((v, j) => <td key={j} style={{ padding: "5px 8px", border: `1px solid ${T.border}`, background: j === 1 ? tint(T.amber, "18") : T.card }}>{v}</td>)}</tr>
          ))}
        </tbody>
      </table>
      <div style={{ display: "flex", gap: 8, marginTop: 10, alignItems: "center", flexWrap: "wrap" }}>
        <button onClick={() => setK(Math.min(rounds.length, k + 1))} style={btnStyle(done ? T.muted : T.navy, "#fff", done)} disabled={done}>Peel a digit ▶</button>
        <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>Reset</button>
        {!done && <span style={{ fontSize: 13, color: T.muted }}>n is {last.after}: the loop runs while n &gt; 0</span>}
      </div>
      {done && (
        <div style={{ display: "grid", gap: 6, gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", marginTop: 10 }}>
          {[["Reversed", last.rev, true], ["Palindrome?", last.rev === num ? `yes: ${last.rev} == ${num}` : `no: ${last.rev} ≠ ${num}`, last.rev === num],
            ["Sum of digits", last.sum, true], ["Armstrong?", last.pw === num ? `yes: ${last.pw} == ${num}` : `no: ${last.pw} ≠ ${num}`, last.pw === num]].map(([t, v, ok]) => (
            <div key={t} style={{ border: `1.5px solid ${ok ? T.green : T.red}`, borderRadius: 10, padding: "6px 12px", background: tint(ok ? T.green : T.red, "08") }}>
              <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze }}>{t}</div>
              <div style={{ fontFamily: CODE_FONT, fontSize: 15 }}>{v}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Exercises ──
const FACT = `public class Main {
    public static void main(String[] args) {
        int n = 5;
        long fact = 1;
        for (int i = 1; i <= n; i++) {
            fact = fact * i;
        }
        System.out.println(n + "! = " + fact);
    }
}`;

const PREDICT = `public class Main {
    public static void main(String[] args) {
        int n = 4721;
        int rev = 0;
        while (n > 0) {
            int d = n % 10;
            rev = rev * 10 + d;
            n = n / 10;
            System.out.println(d + " " + rev);
        }
    }
}`;

export const EXERCISES = {
  fact: {
    id: "fact", kind: "type", title: "Factorial",
    task: <><strong>The question:</strong> work out the factorial of <code>n</code> (5! = 1 x 2 x 3 x 4 x 5) with a loop and print it. Once it runs, set <code>n = 20</code>, and try changing <code>long</code> to <code>int</code> to watch it go wrong.</>,
    show: FACT, typeLines: [1, 5, 6], solution: FACT,
    hints: ["long fact = 1; (start at 1, not 0: anything × 0 is 0)", "fact = fact * i; inside the loop."],
    tests: [{ expect: "5! = 120" }],
    requires: [{ re: /long\s+fact/, msg: "Store the factorial in a long." }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: peel 4721",
    task: <>Each round prints the digit it peeled and <code>rev</code> so far. Four rounds, four lines.</>,
    code: PREDICT, solution: "1 1\n2 12\n7 127\n4 1274",
    hints: ["Round 1: 4721 % 10 = 1, rev = 0 * 10 + 1 = 1.", "Round 2: 472 % 10 = 2, rev = 1 * 10 + 2 = 12."],
  },
  fixFib: {
    id: "fixFib", kind: "fix", title: "Bug: Fibonacci",
    task: <>It should print the first ten terms: <code>0 1 1 2 3 5 8 13 21 34</code>. javac stops first. Then the numbers come out wrong: look at the order of the three lines in the loop.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int a = 0, b = 1;
        for (int i = 1; i <= 10; i++) {
            System.out.print(a + " ");
            a = b;
            next = a + b;
            b = next;
        }
        System.out.println();
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int a = 0, b = 1;
        for (int i = 1; i <= 10; i++) {
            System.out.print(a + " ");
            int next = a + b;
            a = b;
            b = next;
        }
        System.out.println();
    }
}`,
    hints: ["cannot find symbol next: declare it with int.", "a = b runs before next = a + b, so next uses the NEW a.", "Work out next first: int next = a + b; then a = b; then b = next;"],
    tests: [{ expect: "0 1 1 2 3 5 8 13 21 34" }],
    forbids: [{ re: /"0 1 1/, msg: "Let the loop print the terms." }],
  },
  palin: {
    id: "palin", kind: "make", title: "Make: palindrome number",
    task: <>Set <code>int n = 12321;</code>. Reverse it with a loop (keep a copy of n: the loop destroys it). Print <code>12321 is a palindrome</code> if the reverse equals the original, else <code>12321 is not a palindrome</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int n = 12321;
        int temp = n;
        int rev = 0;
        // peel temp digit by digit into rev
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int n = 12321;
        int temp = n;
        int rev = 0;
        while (temp > 0) {
            rev = rev * 10 + temp % 10;
            temp = temp / 10;
        }
        if (rev == n) {
            System.out.println(n + " is a palindrome");
        } else {
            System.out.println(n + " is not a palindrome");
        }
    }
}`,
    hints: ["while (temp > 0) { … }", "rev = rev * 10 + temp % 10;  then  temp = temp / 10;", "After the loop, compare rev == n with an if / else."],
    tests: [{ expect: "12321 is a palindrome" }],
    requires: [{ re: /%\s*10/, msg: "Peel digits with % 10." }, { re: /\/=?\s*10/, msg: "Drop the last digit with / 10." }, { re: /not a palindrome/, msg: "Also handle the \"is not a palindrome\" case with else." }],
    forbids: [{ re: /"12321/, msg: "Print the variable n, not the typed number." }],
  },
  arm: {
    id: "arm", kind: "make", title: "Make: Armstrong number (3 digits)",
    task: <>A 3-digit Armstrong number equals the sum of the cubes of its digits: 153 = 1³ + 5³ + 3³. Set <code>int n = 153;</code>, peel the digits, add up <code>d * d * d</code>, and print <code>153 is an Armstrong number</code> (or <code>… is not an Armstrong number</code>).</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int n = 153;
        int temp = n;
        int sum = 0;
        // peel, cube, add
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int n = 153;
        int temp = n;
        int sum = 0;
        while (temp > 0) {
            int d = temp % 10;
            sum += d * d * d;
            temp /= 10;
        }
        if (sum == n) {
            System.out.println(n + " is an Armstrong number");
        } else {
            System.out.println(n + " is not an Armstrong number");
        }
    }
}`,
    hints: ["int d = temp % 10; inside a while (temp > 0) loop.", "sum += d * d * d;  then  temp /= 10;", "Compare sum == n after the loop."],
    tests: [{ expect: "153 is an Armstrong number" }],
    requires: [{ re: /%\s*10/, msg: "Peel digits with % 10." }, { re: /\*[^;]*\*/, msg: "Cube each digit: d * d * d." }, { re: /not an Armstrong/, msg: "Also handle the \"not an Armstrong number\" case." }],
    forbids: [{ re: /"153/, msg: "Print the variable n, not the typed number." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Factorial", kicker: "MULTIPLY AS YOU GO", title: "5! = 1 × 2 × 3 × 4 × 5",
    blocks: [
      <P>A loop can <strong>build up</strong> an answer: start at 1, multiply by each number. Slide n up and watch which box keeps up:</P>,
      <Factorial />,
      <Note color={T.orange} icon="🔁">C vs Java: in C, <code>long</code> is 64 bits on Linux but only 32 bits on Windows, so the same factorial program can give different answers. Java's <code>long</code> is <strong>always</strong> 64 bits, on every machine. That's "write once, run anywhere" at work.</Note>,
      <KeyIdea>Accumulator pattern: a variable set <strong>before</strong> the loop (1 for products, 0 for sums), updated <strong>inside</strong> it, used <strong>after</strong> it.</KeyIdea>,
    ],
  },
  {
    label: "Fibonacci", kicker: "TWO BOXES SLIDING", title: "0 1 1 2 3 5 8 …",
    blocks: [
      <P>Each Fibonacci term is the sum of the two before it. The loop only needs two boxes, <code>a</code> and <code>b</code>, sliding one step right each round:</P>,
      <Fibonacci />,
      <KeyIdea>When a new value depends on old ones, compute it into a temporary (<code>next</code>) <strong>before</strong> overwriting anything.</KeyIdea>,
    ],
  },
  {
    label: "Digit Peeler", kicker: "% 10 AND / 10", title: "Reverse, palindrome, Armstrong",
    blocks: [
      <P>From Lesson 5.1: <code>n % 10</code> is the last digit, <code>n / 10</code> drops it. Loop until n is 0 and you visit every digit. Pick a number and peel:</P>,
      <Peeler />,
      <KeyIdea>One loop, many programs: <code>while (n &gt; 0) {"{"} d = n % 10; … n = n / 10; {"}"}</code>. Reverse, digit sum, palindrome and Armstrong only change the line in the middle. Copy n first if you still need it.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "The QB number programs",
    blocks: [
      <P>Five programs from the question bank.</P>,
      E.fact,
      E.predict,
      E.fixFib,
      E.palin,
      E.arm,
      <KeyIdea>Some loops should stop early: once you find a factor, a number can't be prime. That's <code>break</code>, in Lesson 6.5.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Why does a factorial loop start with fact = 1, not 0?", options: ["Java requires it", "Anything multiplied by 0 stays 0", "0 is not an int", "It doesn't matter"], answer: 1, explain: "Products start at 1 (sums start at 0). fact = 0 would stay 0 forever." },
  { q: "n = 507. What is n % 10, then n / 10?", options: ["7 and 50", "50 and 7", "7 and 50.7", "0 and 507"], answer: 0, explain: "% 10 gives the last digit (7); / 10 on ints drops it (50)." },
  { q: "Which number is a palindrome?", options: ["1231", "4554", "1000", "12"], answer: 1, explain: "4554 reversed is 4554. The others change when reversed." },
  { q: "13! stored in an int gives a wrong number. Why?", options: ["Compile error", "It overflows the int range and wraps round silently", "Java rounds it", "It throws an exception"], answer: 1, explain: "6,227,020,800 is bigger than int's max (2,147,483,647). Java wraps silently: use long." },
];

export default function Unit6_4(props) {
  return (
    <LessonShell {...props} unitId="Unit6_4" crumb="MODULE 6 › LESSON 6.4" title="Number Tricks: Digit by Digit"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 6.5 — Escape Hatches: break and continue", text: "Stop the search the moment you find it, skip the rounds you don't want. Then: is 97 prime?" }} />
  );
}
