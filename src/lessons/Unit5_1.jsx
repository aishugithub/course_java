import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const jd = (x) => (Number.isInteger(x) ? x + ".0" : String(x));
const jmod = (a, b) => a - Math.trunc(a / b) * b;

// ── The Need: split the canteen bill ──
function BillSplit() {
  const [bill, setBill] = useState(1250);
  const [n, setN] = useState(4);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
        <label style={{ fontSize: 14, color: T.slate }}>Bill: <strong style={{ color: T.navy }}>₹{bill}</strong>
          <input type="range" min={100} max={2000} step={5} value={bill} onChange={(e) => setBill(+e.target.value)} style={{ display: "block", width: 220, accentColor: T.blue }} />
        </label>
        <label style={{ fontSize: 14, color: T.slate }}>Friends: <strong style={{ color: T.navy }}>{n}</strong>
          <input type="range" min={2} max={9} value={n} onChange={(e) => setN(+e.target.value)} style={{ display: "block", width: 160, accentColor: T.blue }} />
        </label>
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "12px 0" }}>
        {Array.from({ length: n }).map((_, i) => (
          <div key={i} style={{ border: `1.5px solid ${T.blue}`, borderRadius: 10, padding: "6px 10px", background: tint(T.blue, "0A"), textAlign: "center", minWidth: 60 }}>
            <div style={{ fontSize: 20 }}>🙂</div><div style={{ fontFamily: CODE_FONT, fontSize: 13, color: T.blue, fontWeight: 700 }}>₹{Math.trunc(bill / n)}</div>
          </div>
        ))}
        <div style={{ border: `1.5px dashed ${T.orange}`, borderRadius: 10, padding: "6px 10px", textAlign: "center", minWidth: 70 }}>
          <div style={{ fontSize: 20 }}>🪙</div><div style={{ fontFamily: CODE_FONT, fontSize: 13, color: T.orange, fontWeight: 700 }}>₹{bill % n} left</div>
        </div>
      </div>
      <div style={{ fontFamily: CODE_FONT, fontSize: 14, lineHeight: 1.8, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px" }}>
        {bill} / {n} → <strong style={{ color: T.blue }}>{Math.trunc(bill / n)}</strong> <span style={{ color: T.muted }}>// whole rupees each</span><br />
        {bill} % {n} → <strong style={{ color: T.orange }}>{bill % n}</strong> <span style={{ color: T.muted }}>// what is left over</span><br />
        {bill} / {n}.0 → <strong style={{ color: T.green }}>{jd(bill / n)}</strong> <span style={{ color: T.muted }}>// exact share, with decimals</span>
      </div>
    </div>
  );
}

// ── The five arithmetic operators ──
const OPS = [
  ["+", "add", (a, b) => a + b], ["-", "subtract", (a, b) => a - b], ["*", "multiply", (a, b) => a * b],
  ["/", "divide", (a, b) => Math.trunc(a / b)], ["%", "remainder (modulus)", (a, b) => jmod(a, b)],
];

function OpPlayground() {
  const [a, setA] = useState(17);
  const [b, setB] = useState(5);
  const [dbl, setDbl] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 22, flexWrap: "wrap", alignItems: "flex-end" }}>
        <label style={{ fontSize: 14, color: T.slate }}>a = <strong style={{ color: T.navy, fontFamily: CODE_FONT }}>{dbl ? jd(a) : a}</strong>
          <input type="range" min={-20} max={40} value={a} onChange={(e) => setA(+e.target.value)} style={{ display: "block", width: 200, accentColor: T.blue }} />
        </label>
        <label style={{ fontSize: 14, color: T.slate }}>b = <strong style={{ color: T.navy, fontFamily: CODE_FONT }}>{b}</strong>
          <input type="range" min={1} max={9} value={b} onChange={(e) => setB(+e.target.value)} style={{ display: "block", width: 140, accentColor: T.blue }} />
        </label>
        <button onClick={() => setDbl(!dbl)} style={pill(dbl, T.teal)}>a is {dbl ? "double" : "int"} (tap to switch)</button>
      </div>
      <div style={{ display: "grid", gap: 6, marginTop: 12 }}>
        {OPS.map(([op, name, f]) => {
          const v = dbl ? (op === "/" ? a / b : op === "%" ? jmod(a, b) : f(a, b)) : f(a, b);
          const hot = !dbl && (op === "/" || op === "%");
          return (
            <div key={op} style={{ display: "flex", gap: 12, alignItems: "center", border: `1px solid ${hot ? T.orange : T.border}`, borderRadius: 10, padding: "6px 12px", background: hot ? tint(T.orange, "08") : T.card }}>
              <span style={{ fontFamily: CODE_FONT, fontSize: 20, fontWeight: 700, color: T.blue, width: 22 }}>{op}</span>
              <span style={{ fontFamily: CODE_FONT, fontSize: 14.5, flex: "1 1 160px" }}>{dbl ? jd(a) : a} {op} {b} = <strong>{dbl ? jd(v) : v}</strong></span>
              <span style={{ fontSize: 12.5, color: T.muted }}>{name}</span>
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Try a negative a: in Java the remainder takes the sign of the left number (-17 % 5 is -2).</div>
    </div>
  );
}

// ── What % is good for ──
const USES = [
  ["Even or odd?", "n % 2", (n) => n % 2, (n, r) => (r === 0 ? "0 → even" : "1 → odd")],
  ["Last digit", "n % 10", (n) => n % 10, (n, r) => `the last digit of ${n}`],
  ["Drop the last digit", "n / 10", (n) => Math.trunc(n / 10), () => "/ chops it off"],
  ["Minutes → hours", "n / 60", (n) => Math.trunc(n / 60), () => "whole hours"],
  ["…and minutes left", "n % 60", (n) => n % 60, () => "minutes after the hours"],
];

function ModUses() {
  const [n, setN] = useState(135);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <label style={{ fontSize: 14, color: T.slate }}>int n = <strong style={{ color: T.navy, fontFamily: CODE_FONT }}>{n}</strong>
        <input type="range" min={1} max={999} value={n} onChange={(e) => setN(+e.target.value)} style={{ display: "block", width: 300, accentColor: T.blue }} />
      </label>
      <div style={{ display: "grid", gap: 6, gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", marginTop: 10 }}>
        {USES.map(([t, ex, f, why]) => {
          const r = f(n);
          return (
            <div key={t} style={{ border: `1.5px solid ${T.teal}`, borderRadius: 12, padding: "8px 12px", background: tint(T.teal, "08") }}>
              <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze, letterSpacing: 1 }}>{t.toUpperCase()}</div>
              <div style={{ fontFamily: CODE_FONT, fontSize: 15, margin: "4px 0" }}>{ex} → <strong style={{ color: T.teal }}>{r}</strong></div>
              <div style={{ fontSize: 12.5, color: T.slate }}>{why(n, r)}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Gotcha: + with Strings, left to right ──
const PLUS = [
  { code: `"Total: " + 2 + 3`, steps: [`"Total: " + 2 + 3`, `"Total: 2" + 3`, `"Total: 23"`], bad: true },
  { code: `"Total: " + (2 + 3)`, steps: [`"Total: " + (2 + 3)`, `"Total: " + 5`, `"Total: 5"`] },
  { code: `2 + 3 + " total"`, steps: [`2 + 3 + " total"`, `5 + " total"`, `"5 total"`] },
];

function PlusStepper() {
  const [k, setK] = useState(0);
  const [s, setS] = useState(0);
  const ex = PLUS[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {PLUS.map((p, i) => <button key={i} onClick={() => { setK(i); setS(0); }} style={{ ...pill(k === i, T.blue), fontFamily: CODE_FONT, fontSize: 12.5 }}>{p.code}</button>)}
      </div>
      <div style={{ background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "10px 14px", fontFamily: CODE_FONT, fontSize: 15, lineHeight: 2 }}>
        {ex.steps.slice(0, s + 1).map((t, i) => (
          <div key={i} style={{ color: i === ex.steps.length - 1 ? (ex.bad ? T.red : T.green) : T.navy, fontWeight: i === s ? 700 : 400 }}>{i ? "→ " : ""}{t}</div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 8, alignItems: "center" }}>
        <button onClick={() => setS(Math.min(s + 1, ex.steps.length - 1))} disabled={s === ex.steps.length - 1} style={pill(false, T.navy)}>Step ▶</button>
        <button onClick={() => setS(0)} style={pill(false)}>Reset</button>
        <span style={{ fontSize: 13, color: T.muted }}>Java works left to right. Once one side is a String, + glues instead of adding.</span>
      </div>
    </div>
  );
}

// ── Gotcha: divide by zero, Java vs C ──
function DivZero() {
  const [t, setT] = useState("int");
  const rows = {
    int: ["int x = 10 / 0;", "Exception in thread \"main\" java.lang.ArithmeticException: / by zero", T.red, "Undefined behaviour: the program may crash, or carry on with garbage."],
    double: ["double y = 10.0 / 0;", "Infinity", T.orange, "Usually inf (IEEE floating point), same as Java."],
    zero: ["double z = 0.0 / 0;", "NaN", T.orange, "Usually nan."],
  };
  const [code, out, col, c] = rows[t];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        {Object.keys(rows).map((k) => <button key={k} onClick={() => setT(k)} style={pill(t === k)}>{rows[k][0]}</button>)}
      </div>
      <div className="fh-two">
        <div style={{ border: `1.5px solid ${col}`, borderRadius: 12, padding: "10px 14px", background: tint(col, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze }}>JAVA</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13, color: col, marginTop: 4, wordBreak: "break-word" }}>{out}</div>
        </div>
        <div style={{ border: `1.5px solid ${T.orange}`, borderRadius: 12, padding: "10px 14px", background: tint(T.orange, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze }}>C</div>
          <div style={{ fontSize: 13.5, color: T.slate, marginTop: 4 }}>{c}</div>
        </div>
      </div>
    </div>
  );
}

// ── Exercises ──
const TIME = `public class Main {
    public static void main(String[] args) {
        int movie = 135;
        int hours = movie / 60;
        int mins = movie % 60;
        System.out.println(hours + " h " + mins + " min");
        System.out.println("Is it even? " + (movie % 2));
    }
}`;

const PREDICT = `public class Main {
    public static void main(String[] args) {
        System.out.println(17 / 5);
        System.out.println(17 % 5);
        System.out.println(-17 % 5);
        System.out.println(17 / 5.0);
        System.out.println("Sum: " + 4 + 5);
        System.out.println(4 + 5 + " sum");
    }
}`;

export const EXERCISES = {
  time: {
    id: "time", kind: "type", title: "A movie in hours and minutes",
    task: <>Type it and press ▶ Run. <code>/</code> gives the whole hours, <code>%</code> the minutes left over. (The last line prints 1, which means odd.)</>,
    show: TIME, typeLines: [1, 4, 5], solution: TIME,
    hints: ["int hours = movie / 60;  int mins = movie % 60;", "Put the % in brackets inside the String: (movie % 2)"],
    tests: [{ expect: "2 h 15 min\nIs it even? 1" }],
    requires: [{ re: /movie\s*%\s*60/, msg: "Work out the minutes with movie % 60." }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: six arithmetic lines",
    task: <>Work out each line, then type exactly what Java prints. Careful with the last two.</>,
    code: PREDICT, solution: "3\n2\n-2\n3.4\nSum: 45\n9 sum",
    hints: ["int ÷ int drops the decimals. The remainder of -17 % 5 takes the sign of -17.", "17 / 5.0 has a double, so the answer has decimals.", "\"Sum: \" + 4 makes a String first; 4 + 5 adds first because both are numbers."],
  },
  fixBill: {
    id: "fixBill", kind: "fix", title: "Bug: the canteen bill",
    task: <>Pizza ₹899 + drinks ₹351, shared by 4 friends. It should print <code>Bill: 1250</code>, <code>Each pays: 312</code> and <code>Left over: 2</code>. Two lines are wrong.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int pizza = 899;
        int drinks = 351;
        int friends = 4;
        System.out.println("Bill: " + pizza + drinks);
        int each = (pizza + drinks) / friends;
        int left = (pizza + drinks) / friends;
        System.out.println("Each pays: " + each);
        System.out.println("Left over: " + left);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int pizza = 899;
        int drinks = 351;
        int friends = 4;
        System.out.println("Bill: " + (pizza + drinks));
        int each = (pizza + drinks) / friends;
        int left = (pizza + drinks) % friends;
        System.out.println("Each pays: " + each);
        System.out.println("Left over: " + left);
    }
}`,
    hints: ["\"Bill: \" + pizza glues the text first. Add the numbers inside brackets.", "The left over amount is a remainder: use %."],
    tests: [{ expect: "Bill: 1250\nEach pays: 312\nLeft over: 2" }],
    forbids: [{ re: /println\([^)]*1250/, msg: "Don't type 1250 yourself. Let Java add pizza + drinks." }],
  },
  digits: {
    id: "digits", kind: "make", title: "Make: sum of digits",
    task: <>For <code>int n = 482;</code> print <code>Sum of digits: 14</code> (4 + 8 + 2). Get each digit with <code>/</code> and <code>%</code>; don't type 4, 8, 2 or 14 yourself.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int n = 482;
        // last digit, middle digit, first digit
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int n = 482;
        int last = n % 10;
        int middle = n / 10 % 10;
        int first = n / 100;
        System.out.println("Sum of digits: " + (first + middle + last));
    }
}`,
    hints: ["Last digit: n % 10 → 2.", "Middle digit: drop the last one, then take the last: n / 10 % 10 → 8.", "First digit: n / 100 → 4. Add all three inside brackets."],
    tests: [{ expect: "Sum of digits: 14" }],
    requires: [{ re: /%\s*10/, msg: "Use % 10 to get a digit." }, { re: /\/\s*10/, msg: "Use / 10 or / 100 to drop digits." }],
    forbids: [{ re: /println\([^)]*\b14\b/, msg: "Don't type 14: let Java work it out." }, { re: /=\s*[248]\s*;/, msg: "Don't type the digits yourself: get them from n with / and %." }],
    success: "That's a classic: digit tricks with / and % come back in Module 6 for palindromes and Armstrong numbers.",
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY OPERATORS?", title: "Split the bill",
    blocks: [
      <P>Four friends, one canteen bill. How much does each pay, and how many coins are left on the table? Your calculator gives 312.5. Java gives you <em>both</em> answers you actually need:</P>,
      <BillSplit />,
      <KeyIdea>An <strong>operator</strong> is a symbol that works on values (its <strong>operands</strong>). Java's arithmetic operators look like a calculator's, but <code>/</code> and <code>%</code> on whole numbers behave in their own useful way.</KeyIdea>,
    ],
  },
  {
    label: "The Five", kicker: "ARITHMETIC OPERATORS", title: "+  -  *  /  %",
    blocks: [
      <P>Move a and b. Watch the two orange rows: with two ints, <code>/</code> throws the decimals away and <code>%</code> gives the remainder. Switch a to a double and see what changes.</P>,
      <OpPlayground />,
      <P>The remainder operator <code>%</code> looks odd, but it solves real problems:</P>,
      <ModUses />,
      <KeyIdea><code>/</code> on ints gives the <strong>quotient</strong>, <code>%</code> gives the <strong>remainder</strong>. Together they split numbers into parts: hours and minutes, digits, shares and change. (That's the int ÷ int rule from Lesson 4.2.)</KeyIdea>,
    ],
  },
  {
    label: "Gotchas", kicker: "TWO TRAPS", title: "Gluing, and dividing by zero",
    blocks: [
      <P>The <code>+</code> sign has two jobs: adding numbers and joining Strings. Java decides left to right. Step through:</P>,
      <PlusStepper />,
      <P>And what if you divide by zero?</P>,
      <DivZero />,
      <Note color={T.orange} icon="🔧">In C, integer division by zero is <strong>undefined behaviour</strong>: anything may happen. Java always stops with a clear <code>ArithmeticException</code>, so the bug can't hide.</Note>,
      <KeyIdea>Put arithmetic in brackets when you print it: <code>"Total: " + (a + b)</code>. Integer ÷ 0 is an error; double ÷ 0 is Infinity.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Arithmetic for real",
    blocks: [
      <P>Four programs. Type, predict, fix, make.</P>,
      E.time,
      E.predict,
      E.fixBill,
      E.digits,
      <KeyIdea>Arithmetic operators compute new values. Next lesson: operators that <em>change</em> a variable in place, like <code>+=</code> and <code>++</code>.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What is 23 % 4 in Java?", options: ["5", "3", "5.75", "0"], answer: 1, explain: "23 = 4 × 5 + 3. % gives the remainder: 3." },
  { q: "int a = 7, b = 2; What is a / b?", options: ["3.5", "3", "4", "3.0"], answer: 1, explain: "int ÷ int gives an int; the .5 is chopped, not rounded." },
  { q: "What does System.out.println(\"Marks: \" + 40 + 5); print?", options: ["Marks: 45", "Marks: 405", "Marks: 40 5", "A compile error"], answer: 1, explain: "Left to right: \"Marks: \" + 40 is a String, then + 5 glues \"5\" on. Use (40 + 5) to add." },
  { q: "int x = 10 / 0; What happens when it runs?", options: ["x becomes 0", "x becomes Infinity", "ArithmeticException: / by zero", "Undefined behaviour, like C"], answer: 2, explain: "Java defines it: integer division by zero always throws ArithmeticException. (10.0 / 0 would give Infinity.)" },
];

export default function Unit5_1(props) {
  return (
    <LessonShell {...props} unitId="Unit5_1" crumb="MODULE 5 › LESSON 5.1" title="The Calculator Inside Java: Arithmetic Operators"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 5.2 — Shortcuts", text: "score = score + 4 is long. score += 4 is short. And score++ hides a trap: does it add before or after it is used?" }} />
  );
}
