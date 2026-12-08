import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const bits = (n, w = 8) => Array.from({ length: w }, (_, i) => (n >>> (w - 1 - i)) & 1);

function BitRow({ label, n, col = T.navy, w = 8, val }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "3px 0" }}>
      <span style={{ fontFamily: CODE_FONT, fontSize: 13, width: 70, textAlign: "right", color: col }}>{label}</span>
      <div style={{ display: "flex", gap: w > 8 ? 1 : 3 }}>
        {bits(n, w).map((b, i) => (
          <div key={i} style={{ width: w > 8 ? 13 : 26, height: 26, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: CODE_FONT, fontSize: w > 8 ? 10 : 14, fontWeight: 700, background: b ? col : T.card, color: b ? "#fff" : T.muted, border: `1px solid ${b ? col : T.border}`, marginLeft: w > 8 && i % 8 === 0 && i ? 4 : 0 }}>{b}</div>
        ))}
      </div>
      <span style={{ fontFamily: CODE_FONT, fontSize: 15, fontWeight: 700, color: col }}>= {val ?? n}</span>
    </div>
  );
}

// ── Bitwise operators on 8 light switches ──
const BOPS = { "&": [(a, b) => a & b, "1 only where BOTH are 1"], "|": [(a, b) => a | b, "1 where EITHER is 1"], "^": [(a, b) => a ^ b, "1 where they DIFFER"] };

function Bitwise() {
  const [a, setA] = useState(12);
  const [b, setB] = useState(10);
  const [op, setOp] = useState("&");
  const toggle = (n, set, i) => set(n ^ (1 << (7 - i)));
  const Switches = ({ n, set, label }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "3px 0" }}>
      <span style={{ fontFamily: CODE_FONT, fontSize: 13, width: 70, textAlign: "right", color: T.blue }}>{label}</span>
      <div style={{ display: "flex", gap: 3 }}>
        {bits(n).map((v, i) => <button key={i} onClick={() => toggle(n, set, i)} style={{ width: 26, height: 26, borderRadius: 5, cursor: "pointer", fontFamily: CODE_FONT, fontSize: 14, fontWeight: 700, background: v ? T.blue : T.card, color: v ? "#fff" : T.muted, border: `1px solid ${v ? T.blue : T.border}`, padding: 0 }}>{v}</button>)}
      </div>
      <span style={{ fontFamily: CODE_FONT, fontSize: 15, fontWeight: 700, color: T.blue }}>= {n}</span>
    </div>
  );
  const [f, why] = BOPS[op];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10, alignItems: "center", flexWrap: "wrap" }}>
        {Object.keys(BOPS).map((k) => <button key={k} onClick={() => setOp(k)} style={{ ...pill(op === k, T.blue), fontFamily: CODE_FONT, fontSize: 15 }}>{k}</button>)}
        <span style={{ fontSize: 13, color: T.muted }}>{why}. Tap any bit of a or b to flip it.</span>
      </div>
      <Switches n={a} set={setA} label="a" />
      <Switches n={b} set={setB} label="b" />
      <div style={{ borderTop: `2px solid ${T.border}`, width: 330, margin: "4px 0" }} />
      <BitRow label={`a ${op} b`} n={f(a, b)} col={T.green} />
      <div style={{ marginTop: 10 }}><BitRow label="~a" n={~a & 255} col={T.orange} val={~a} /></div>
      <div style={{ fontSize: 12.5, color: T.muted, marginTop: 4, maxWidth: "70ch" }}>~ flips every bit. An int really has 32 bits, and flipping the leading zeros makes the number negative: ~a is always −(a + 1).</div>
    </div>
  );
}

// ── Shifts ──
function Shifts() {
  const [n, setN] = useState(12);
  const [k, setK] = useState(1);
  const [neg, setNeg] = useState(false);
  const v = neg ? -n : n;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "flex-end" }}>
        <label style={{ fontSize: 14, color: T.slate }}>n = <strong style={{ fontFamily: CODE_FONT }}>{v}</strong>
          <input type="range" min={1} max={60} value={n} onChange={(e) => setN(+e.target.value)} style={{ display: "block", width: 180, accentColor: T.blue }} />
        </label>
        <label style={{ fontSize: 14, color: T.slate }}>shift by <strong style={{ fontFamily: CODE_FONT }}>{k}</strong>
          <input type="range" min={0} max={3} value={k} onChange={(e) => setK(+e.target.value)} style={{ display: "block", width: 110, accentColor: T.blue }} />
        </label>
        <button onClick={() => setNeg(!neg)} style={pill(neg, T.orange)}>{neg ? "negative n" : "make n negative"}</button>
      </div>
      <div style={{ marginTop: 10 }}>
        {neg ? (
          <>
            <BitRow label="n" n={v} w={32} col={T.blue} />
            <BitRow label={`n >> ${k}`} n={v >> k} w={32} col={T.green} />
            <BitRow label={`n >>> ${k}`} n={v >>> k} w={32} col={T.orange} />
            <div style={{ fontSize: 13, color: T.slate, marginTop: 6 }}><code>&gt;&gt;</code> copies the sign bit in from the left, so the number stays negative. <code>&gt;&gt;&gt;</code> pushes in zeros, so a negative number becomes a huge positive one.</div>
          </>
        ) : (
          <>
            <BitRow label="n" n={v} col={T.blue} />
            <BitRow label={`n << ${k}`} n={(v << k) & 255} col={T.green} val={v << k} />
            <BitRow label={`n >> ${k}`} n={v >> k} col={T.purple} />
            <div style={{ fontSize: 13, color: T.slate, marginTop: 6 }}>Shift left by k = multiply by 2<sup>k</sup> ({v} × {2 ** k} = {v << k}). Shift right by k = divide by 2<sup>k</sup>, dropping the remainder ({v} / {2 ** k} = {v >> k}).</div>
          </>
        )}
      </div>
    </div>
  );
}

// ── Ternary ──
function Ternary() {
  const [marks, setMarks] = useState(58);
  const pass = marks >= 40;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <label style={{ fontSize: 14, color: T.slate }}>int marks = <strong style={{ fontFamily: CODE_FONT }}>{marks}</strong>
        <input type="range" min={0} max={100} value={marks} onChange={(e) => setMarks(+e.target.value)} style={{ display: "block", width: 260, accentColor: T.blue }} />
      </label>
      <div style={{ fontFamily: CODE_FONT, fontSize: 16, marginTop: 10, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "10px 14px", lineHeight: 1.9 }}>
        String result = <span style={{ background: tint(pass ? T.green : T.red, "22"), borderRadius: 4, padding: "0 4px" }}>marks &gt;= 40</span>
        {" "}<strong style={{ color: T.blue }}>?</strong>{" "}
        <span style={{ fontWeight: pass ? 700 : 400, opacity: pass ? 1 : 0.35, color: T.green }}>"Pass"</span>
        {" "}<strong style={{ color: T.blue }}>:</strong>{" "}
        <span style={{ fontWeight: pass ? 400 : 700, opacity: pass ? 0.35 : 1, color: T.red }}>"Fail"</span>;<br />
        <span style={{ color: T.muted }}>// result is </span><strong style={{ color: pass ? T.green : T.red }}>"{pass ? "Pass" : "Fail"}"</strong>
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Read it as: "is marks &gt;= 40? If yes, "Pass"; otherwise, "Fail"."</div>
    </div>
  );
}

// ── Exercises ──
const BITS = `public class Main {
    public static void main(String[] args) {
        int a = 12;
        int b = 10;
        System.out.println(a & b);
        System.out.println(a | b);
        System.out.println(a ^ b);
        System.out.println(a << 2);
        System.out.println(a >> 1);
        System.out.println("Even? " + ((a & 1) == 0));
    }
}`;

const PREDICT = `public class Main {
    public static void main(String[] args) {
        int n = 7;
        System.out.println(~n);
        System.out.println(-16 >> 2);
        System.out.println(1 << 10);
        System.out.println(n % 2 == 0 ? "even" : "odd");
        System.out.println(n > 5 ? n * 2 : n);
    }
}`;

export const EXERCISES = {
  bits: {
    id: "bits", kind: "type", title: "12 and 10, bit by bit",
    task: <>Type it and press ▶ Run. 12 is <code>1100</code> and 10 is <code>1010</code>: check each answer against the switches above. The last line tests the lowest bit to see if a number is even.</>,
    show: BITS, typeLines: [5, 7, 8, 11], solution: BITS,
    hints: ["The last line needs two sets of brackets: ((a & 1) == 0)", "& | ^ work bit by bit; << and >> slide the bits."],
    tests: [{ expect: "8\n14\n6\n48\n6\nEven? true" }],
    requires: [{ re: /a\s*\^\s*b/, msg: "Print a ^ b too." }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: flips, shifts and choices",
    task: <>Type the five lines Java prints.</>,
    code: PREDICT, solution: "-8\n-4\n1024\nodd\n14",
    hints: ["~n is always -(n + 1).", "-16 >> 2 divides by 4 and keeps the sign. 1 << 10 is 2 to the power 10.", "7 > 5 is true, so the ternary picks n * 2."],
  },
  fixTernary: {
    id: "fixTernary", kind: "fix", title: "Bug: two broken ternaries",
    task: <>It should print <code>Result: Pass</code> and <code>Bigger: 75</code>. javac rejects one line; the other runs but picks the wrong number.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int marks = 58;
        int a = 75;
        int b = 62;
        String result = marks >= 40 ? "Pass" "Fail";
        int bigger = a > b ? b : a;
        System.out.println("Result: " + result);
        System.out.println("Bigger: " + bigger);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int marks = 58;
        int a = 75;
        int b = 62;
        String result = marks >= 40 ? "Pass" : "Fail";
        int bigger = a > b ? a : b;
        System.out.println("Result: " + result);
        System.out.println("Bigger: " + bigger);
    }
}`,
    hints: ["A ternary has three parts: condition ? valueIfTrue : valueIfFalse. One : is missing.", "If a > b is true, the bigger one is a. Swap the two values."],
    tests: [{ expect: "Result: Pass\nBigger: 75" }],
    requires: [{ re: /\?[^;]*:/, msg: "Keep both ternaries: condition ? x : y" }],
    forbids: [{ re: /\bif\b/, msg: "Solve it with the ternary operator, not if." }],
  },
  largest: {
    id: "largest", kind: "make", title: "Make: largest of three, in one line",
    task: <>For <code>int a = 45, b = 78, c = 62;</code> print <code>Largest: 78</code> using ternary operators only (a ternary can sit inside another). No <code>if</code>, no <code>Math.max</code>, and don't type 78 yourself.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int a = 45;
        int b = 78;
        int c = 62;
        // int largest = ... ? ... : ... ;
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int a = 45;
        int b = 78;
        int c = 62;
        int largest = a > b ? (a > c ? a : c) : (b > c ? b : c);
        System.out.println("Largest: " + largest);
    }
}`,
    hints: ["First ask a > b. If yes, the answer is the bigger of a and c; if no, the bigger of b and c.", "Each of those is itself a ternary: (a > c ? a : c)", "int largest = a > b ? (a > c ? a : c) : (b > c ? b : c);"],
    tests: [{ expect: "Largest: 78" }],
    requires: [{ re: /\?[^;]*\?/, msg: "Use a ternary inside a ternary." }],
    forbids: [{ re: /\bif\b/, msg: "No if: use ? :" }, { re: /Math\.max/, msg: "No Math.max: use ? :" }, { re: /println\([^)]*78/, msg: "Don't type 78: let the ternary find it." }],
    success: "Largest of three is a question bank program. In Module 6 you'll write it again with if-else and compare.",
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Bitwise", kicker: "BITWISE OPERATORS", title: "Eight light switches",
    blocks: [
      <P>Every int is a row of switches (bits), each on (1) or off (0). <strong>Bitwise operators</strong> compare two rows switch by switch. Pick an operator and flip some bits:</P>,
      <Bitwise />,
      <Note color={T.blue} icon="🌍">Where is this used? Permissions (read = 1, write = 2, run = 4: <code>perms & 2</code> asks "can write?"), colours in images, network addresses, and fast even/odd checks with <code>n & 1</code>.</Note>,
      <KeyIdea><code>&</code> AND, <code>|</code> OR, <code>^</code> XOR, <code>~</code> NOT, but on every bit at once. Don't mix them up with <code>&&</code> and <code>||</code>, which work on whole booleans and short-circuit.</KeyIdea>,
    ],
  },
  {
    label: "Shifts", kicker: "SHIFT OPERATORS", title: "<<   >>   >>>",
    blocks: [
      <P>Shift operators slide all the bits left or right. Each step left doubles the number; each step right halves it. Try a negative number too:</P>,
      <Shifts />,
      <Note color={T.orange} icon="🔧">In C, <code>&gt;&gt;</code> on a negative number is <strong>implementation-defined</strong>: the compiler decides whether to copy the sign bit. Java fixes it (<code>&gt;&gt;</code> always keeps the sign) and adds <code>&gt;&gt;&gt;</code> for "fill with zeros". C has no <code>&gt;&gt;&gt;</code>.</Note>,
      <KeyIdea><code>n &lt;&lt; k</code> = n × 2<sup>k</sup>. <code>n &gt;&gt; k</code> = n ÷ 2<sup>k</sup>, keeping the sign. <code>n &gt;&gt;&gt; k</code> = shift in zeros (unsigned).</KeyIdea>,
    ],
  },
  {
    label: "Ternary", kicker: "THE ONE-LINE IF", title: "condition ? this : that",
    blocks: [
      <P>The <strong>ternary operator</strong> is Java's only operator with three operands. It picks one of two values:</P>,
      <Ternary />,
      <CodeBlock title="Bigger of two, and a nested ternary for three" code={`int bigger = a > b ? a : b;\n\nint largest = a > b ? (a > c ? a : c)\n                    : (b > c ? b : c);`} />,
      <Note color={T.blue} icon="ℹ️">One more operator you'll meet with inheritance: <code>instanceof</code> asks "is this object of that class?" and gives a boolean, like <code>pet instanceof Dog</code>.</Note>,
      <KeyIdea>Use <code>? :</code> to choose a <strong>value</strong>. When you need to choose between whole <strong>blocks of statements</strong>, use <code>if</code> (Module 6).</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Bits and choices",
    blocks: [
      <P>Four programs. Type, predict, fix, make.</P>,
      E.bits,
      E.predict,
      E.fixTernary,
      E.largest,
      <KeyIdea>You now know every kind of Java operator. One question left: when several appear in one line, which goes first?</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What is 6 & 3? (6 = 110, 3 = 011)", options: ["7", "2", "5", "9"], answer: 1, explain: "Bit by bit, only the middle bit is 1 in both: 010 = 2." },
  { q: "What is 5 << 3?", options: ["15", "8", "40", "2"], answer: 2, explain: "Shifting left by 3 multiplies by 2³ = 8: 5 × 8 = 40." },
  { q: "Which operator shifts right and always fills with zeros?", options: [">>", ">>>", "<<", "~"], answer: 1, explain: ">>> is the unsigned right shift. >> copies the sign bit instead." },
  { q: "int x = 3; String s = x > 5 ? \"big\" : \"small\"; What is s?", options: ["\"big\"", "\"small\"", "true", "Compile error"], answer: 1, explain: "3 > 5 is false, so the ternary picks the value after the colon." },
];

export default function Unit5_4(props) {
  return (
    <LessonShell {...props} unitId="Unit5_4" crumb="MODULE 5 › LESSON 5.4" title="Bits and the One-Line If: Bitwise, Shift and Ternary"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 5.5 — Who Goes First?", text: "2 + 3 * 4 is 14, not 20. Climb the precedence ladder and step through long expressions one operator at a time." }} />
  );
}
