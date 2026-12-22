import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = { background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" };

// Java prints a double with at least one decimal (5.0, not 5).
const jd = (x) => (Number.isNaN(x) ? "NaN" : Number.isInteger(x) && Math.abs(x) < 1e7 ? x.toFixed(1) : String(x));
// Java's Math.round: floor(x + 0.5), so -2.5 goes to -2.
const jround = (x) => Math.floor(x + 0.5);

// ── The Need: ^ is not "to the power" ──
function Power() {
  const [b, setB] = useState(2);
  const [e, setE] = useState(3);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", fontSize: 14 }}>
        <label>base <input type="range" min={1} max={10} value={b} onChange={(x) => setB(Number(x.target.value))} /> {b}</label>
        <label>power <input type="range" min={0} max={10} value={e} onChange={(x) => setE(Number(x.target.value))} /> {e}</label>
      </div>
      <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", marginTop: 10 }}>
        <div style={{ border: `2px solid ${T.red}`, borderRadius: 10, padding: 10 }}>
          <div style={{ fontFamily: CODE_FONT }}>{`${b} ^ ${e}`}</div>
          <div style={{ ...term, marginTop: 6 }}>{b ^ e}</div>
          <div style={{ fontSize: 13, color: T.red, marginTop: 6 }}>^ is the bitwise XOR of Lesson 5.4, not "to the power". It compiles, and quietly gives a wrong answer.</div>
        </div>
        <div style={{ border: `2px solid ${T.green}`, borderRadius: 10, padding: 10 }}>
          <div style={{ fontFamily: CODE_FONT }}>{`Math.pow(${b}, ${e})`}</div>
          <div style={{ ...term, marginTop: 6 }}>{jd(Math.pow(b, e))}</div>
          <div style={{ fontSize: 13, color: T.green, marginTop: 6 }}>{b} multiplied by itself {e} times. Note the .0: pow always gives a double.</div>
        </div>
      </div>
    </div>
  );
}

// ── The toolbox: pick a method ──
const TOOLS = [
  { name: "abs", args: 1, f: (a) => Math.abs(a), t: "int → int", why: "Distance from 0: drops the minus sign." },
  { name: "max", args: 2, f: (a, b) => Math.max(a, b), t: "int, int → int", why: "The bigger of two. For three: Math.max(a, Math.max(b, c))." },
  { name: "min", args: 2, f: (a, b) => Math.min(a, b), t: "int, int → int", why: "The smaller of two." },
  { name: "pow", args: 2, f: (a, b) => Math.pow(a, b), t: "double, double → double", dbl: true, why: "a to the power b." },
  { name: "sqrt", args: 1, f: (a) => Math.sqrt(a), t: "double → double", dbl: true, why: "Square root. Of a negative number: NaN, \"not a number\"." },
  { name: "cbrt", args: 1, f: (a) => Math.cbrt(a), t: "double → double", dbl: true, why: "Cube root: Math.cbrt(27) is 3.0." },
];
function Toolbox() {
  const [k, setK] = useState(0);
  const [a, setA] = useState(-9);
  const [b, setB] = useState(4);
  const t = TOOLS[k];
  const r = t.args === 1 ? t.f(a) : t.f(a, b);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {TOOLS.map((x, j) => <button key={x.name} onClick={() => setK(j)} style={pill(k === j, T.blue)}>{x.name}</button>)}
      </div>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", fontSize: 14, margin: "10px 0" }}>
        <label>a <input type="range" min={-20} max={30} value={a} onChange={(x) => setA(Number(x.target.value))} /> {a}</label>
        {t.args === 2 && <label>b <input type="range" min={-10} max={10} value={b} onChange={(x) => setB(Number(x.target.value))} /> {b}</label>}
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <code style={{ fontFamily: CODE_FONT, fontSize: 15 }}>Math.{t.name}({t.args === 1 ? a : `${a}, ${b}`})</code>
        <span style={term}>{t.dbl ? jd(r) : r}</span>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>{t.t}</span>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 8 }}>{t.why}</div>
    </div>
  );
}

// ── Rounding on the number line ──
function Rounding() {
  const [x10, setX] = useState(-25);
  const x = x10 / 10;
  const vals = [["Math.round", jround(x), "nearest whole number; a .5 goes UP (towards +)", T.blue], ["Math.ceil", Math.ceil(x), "the ceiling: next whole number up", T.green], ["Math.floor", Math.floor(x), "the floor: next whole number down", T.orange], ["(int)", Math.trunc(x), "the cast of Lesson 4.2: just drops the decimals", T.purple]];
  const lo = Math.floor(x) - 1, hi = Math.ceil(x) + 1;
  const pos = (v) => `${((v - lo) / (hi - lo)) * 100}%`;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <label style={{ fontSize: 14 }}>x = <input type="range" min={-50} max={50} value={x10} onChange={(e) => setX(Number(e.target.value))} style={{ width: 260 }} /> <strong style={{ fontFamily: CODE_FONT }}>{jd(x)}</strong></label>
      <div style={{ position: "relative", height: 54, margin: "14px 10px", borderBottom: `2px solid ${T.borderStrong}` }}>
        {Array.from({ length: hi - lo + 1 }, (_, j) => lo + j).map((v) => (
          <div key={v} style={{ position: "absolute", left: pos(v), bottom: -20, transform: "translateX(-50%)", fontFamily: CODE_FONT, fontSize: 12, color: T.muted }}>{v}</div>
        ))}
        <div style={{ position: "absolute", left: pos(x), bottom: 0, transform: "translateX(-50%)", color: T.amber, fontSize: 20 }}>▼</div>
      </div>
      <div style={{ display: "grid", gap: 6, marginTop: 26 }}>
        {vals.map(([n, v, why, col]) => (
          <div key={n} style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <code style={{ fontFamily: CODE_FONT, minWidth: 150 }}>{n}({jd(x)})</code>
            <strong style={{ fontFamily: CODE_FONT, color: col, minWidth: 50 }}>{n === "Math.round" || n === "(int)" ? v : jd(v)}</strong>
            <span style={{ fontSize: 13, color: T.slate }}>{why}</span>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 8 }}>Slide to -2.5: round gives -2 (up), floor -3, (int) -2. Slide to 2.5: round gives 3.</div>
    </div>
  );
}

// ── Gotchas: return types, 2 decimals, NaN ──
const GOTCHAS = [
  { code: "int big = Math.pow(2, 10);", out: "error: incompatible types: possible lossy conversion from double to int", fix: "pow gives a double. Cast it: int big = (int) Math.pow(2, 10);  (Lesson 4.2)", err: true },
  { code: "System.out.println(Math.round(87.456 * 100) / 100.0);", out: "87.46", fix: "Round to 2 decimals: times 100, round, divide by 100.0 (not 100, or it's whole-number division)." },
  { code: "System.out.println(Math.sqrt(-4));", out: "NaN", fix: "No real square root: Java says NaN (not a number) instead of crashing." },
  { code: "long r = Math.round(2.6);\nint s = Math.round(2.6f);", out: "3 and 3", fix: "round(double) gives a long; round(float) gives an int." },
];
function Gotchas() {
  const [open, setOpen] = useState({});
  return (
    <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", margin: "6px 0 10px" }}>
      {GOTCHAS.map((g, i) => (
        <div key={i} style={{ border: `1.5px solid ${open[i] ? (g.err ? T.red : T.green) : T.border}`, borderRadius: 10, padding: 10, background: T.card }}>
          <div style={{ ...pre, margin: 0, fontSize: 12.5, whiteSpace: "pre-wrap" }}>{g.code}</div>
          {!open[i] ? <button onClick={() => setOpen({ ...open, [i]: true })} style={{ ...pill(false, T.amber), marginTop: 8 }}>What happens?</button> : (
            <div style={{ marginTop: 8 }}>
              <div style={{ ...term, color: g.err ? T.termErr : T.termText, fontSize: 12 }}>{g.out}</div>
              <div style={{ fontSize: 13.5, color: T.slate, marginTop: 6 }}>{g.fix}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Exercises ──
const MATH_CODE = `public class Main {
    public static void main(String[] args) {
        double a = 3;
        double b = 4;
        double c = Math.sqrt(a * a + b * b);
        System.out.println("Hypotenuse: " + c);
        double grains = Math.pow(2, 10);
        System.out.println("Day 11 grains: " + (long) grains);
        double share = 100 / 3.0;
        System.out.println("Share: " + share);
        System.out.println("Rounded: " + Math.round(share * 100) / 100.0);
        int gap = Math.abs(45 - 72);
        System.out.println("Gap: " + gap + ", bigger: " + Math.max(45, 72));
    }
}`;

const MATH_PREDICT = `public class Main {
    public static void main(String[] args) {
        System.out.println(2 ^ 3);
        System.out.println(Math.pow(2, 3));
        System.out.println(Math.round(2.5));
        System.out.println(Math.round(-2.5));
        System.out.println(Math.ceil(4.1));
        System.out.println(Math.floor(-4.1));
        System.out.println(Math.max(7, 7.5));
        System.out.println((int) Math.sqrt(50));
    }
}`;

const MARKS_START = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Three marks: ");
        int a = sc.nextInt();
        int b = sc.nextInt();
        int c = sc.nextInt();
        double avg = (a + b + c) / 3.0;
        // print the average rounded to 1 decimal, then the highest mark
    }
}`;

export const EXERCISES = {
  mathTyped: {
    id: "mathTyped", kind: "type", title: "The Math toolbox at work",
    task: <><strong>The question:</strong> find the long side of a right triangle with sides 3 and 4, how many grains you have after doubling one grain 10 times, a three-way share of 100 rounded to 2 decimals, and the gap between 45 and 72 and the bigger of the two.</>,
    show: MATH_CODE, typeLines: [5, 6, 7, 11, 12], solution: MATH_CODE,
    hints: ["double c = Math.sqrt(a * a + b * b);", "Line 6 prints it: System.out.println(\"Hypotenuse: \" + c);", "Math.pow(2, 10) and Math.abs(45 - 72); round to 2 decimals with Math.round(share * 100) / 100.0"],
    tests: [{ expect: "Hypotenuse: 5.0\nDay 11 grains: 1024\nShare: 33.333333333333336\nRounded: 33.33\nGap: 27, bigger: 72" }],
    requires: [{ re: /Math\s*\.\s*sqrt\s*\(/, msg: "Use Math.sqrt for the hypotenuse." }, { re: /Math\s*\.\s*pow\s*\(/, msg: "Use Math.pow(2, 10)." }],
  },
  mathPredict: {
    id: "mathPredict", kind: "predict", title: "Predict: XOR, pow and four kinds of rounding",
    task: <><strong>The question:</strong> 2 ^ 3 next to Math.pow(2, 3), round on 2.5 and -2.5, ceil and floor, max of an int and a double, and a cast square root. What are the eight lines?</>,
    code: MATH_PREDICT, solution: "1\n8.0\n3\n-2\n5.0\n-5.0\n7.5\n7",
    hints: ["2 ^ 3 is XOR: 010 ^ 011 = 001. pow, ceil and floor give doubles (8.0, 5.0, -5.0).", "round sends .5 up: 2.5 → 3, -2.5 → -2. max(7, 7.5) works in double. sqrt(50) is 7.07..., cast to int: 7."],
  },
  marksMake: {
    id: "marksMake", kind: "make", title: "Make: average and topper",
    task: <><strong>The question:</strong> read three marks and print their average rounded to 1 decimal, then the highest mark, using the Math class. When you run it, type <code>78 85 91</code> on one line: <code>Average: 84.7</code> and <code>Highest: 91</code>.</>,
    starter: MARKS_START,
    solution: MARKS_START.replace("        // print the average rounded to 1 decimal, then the highest mark", `        System.out.println("Average: " + Math.round(avg * 10) / 10.0);
        System.out.println("Highest: " + Math.max(a, Math.max(b, c)));`),
    hints: ["To 1 decimal: Math.round(avg * 10) / 10.0", "Highest of three: Math.max(a, Math.max(b, c))"],
    tests: [
      { inputs: ["78 85 91"], expect: "Three marks: 78 85 91\nAverage: 84.7\nHighest: 91" },
      { inputs: ["50 65 60"], expect: "Three marks: 50 65 60\nAverage: 58.3\nHighest: 65", hidden: true, why: "The highest may be any of the three: use Math.max twice." },
    ],
    requires: [{ re: /Math\s*\.\s*round\s*\(/, msg: "Round with Math.round(avg * 10) / 10.0." }, { re: /Math\s*\.\s*max\s*\(/, msg: "Find the highest with Math.max." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY MATH?", title: "2 ^ 3 is 1",
    blocks: [
      <P>C needs <code>#include &lt;math.h&gt;</code> and a link flag for <code>pow</code>. Java needs nothing: the class <code>Math</code> is always there. But first, the line every beginner writes for "2 cubed". Move the sliders:</P>,
      <Power />,
      <KeyIdea>Java has no "power" operator. Use <code>Math.pow(base, power)</code>, and remember it gives a double.</KeyIdea>,
    ],
  },
  {
    label: "Toolbox", kicker: "READY-MADE", title: "Math.abs, max, min, pow, sqrt",
    blocks: [
      <P>You call these on the class itself, <code>Math.sqrt(...)</code>, never on an object: there is no <code>new Math()</code>. (Why that works: static methods, Lesson 8.5.) Pick a tool and slide its inputs:</P>,
      <Toolbox />,
      <Note color={T.blue} icon="📐">Two constants live there too: <code>Math.PI</code> (3.141592653589793) and <code>Math.E</code>. Circle area: <code>Math.PI * r * r</code>.</Note>,
      <KeyIdea>The Math class is a box of ready-made, well-tested functions: write <code>Math.</code> and the name.</KeyIdea>,
    ],
  },
  {
    label: "Rounding", kicker: "SEE IT", title: "round, ceil, floor and (int)",
    blocks: [
      <P>Four ways to get rid of decimals, and they disagree, especially for negative numbers. Slide x along the number line:</P>,
      <Rounding />,
      <KeyIdea><code>round</code>: nearest (a .5 goes up). <code>ceil</code>: up. <code>floor</code>: down. <code>(int)</code>: chop the decimals off (towards 0).</KeyIdea>,
    ],
  },
  {
    label: "Gotchas", kicker: "TRAPS", title: "Doubles, decimals and NaN",
    blocks: [
      <P>Each card is a line students write in the lab. Predict, then click:</P>,
      <Gotchas />,
      <KeyIdea>Check what type a Math method gives back. Two decimals: <code>Math.round(x * 100) / 100.0</code>.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Let Math do the maths",
    blocks: [
      <P>Type a program that uses five Math methods, predict eight results, then make an average-and-topper program.</P>,
      E.mathTyped,
      E.mathPredict,
      E.marksMake,
      <KeyIdea>Next, Lesson TK.4: double can't even add 0.1 and 0.2 exactly. BigDecimal can.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What does System.out.println(Math.pow(3, 2)); print?", options: ["9", "9.0", "6", "1"], answer: 1, explain: "pow always returns a double, so Java prints 9.0." },
  { q: "Math.round(-3.5) is…", options: ["-4", "-3", "-3.5", "4"], answer: 1, explain: "round adds 0.5 and floors: -3.5 + 0.5 = -3." },
  { q: "Which line rounds price to 2 decimals?", options: ["Math.round(price, 2)", "Math.round(price * 100) / 100.0", "Math.round(price) / 100", "(int) price * 100"], answer: 1, explain: "Shift two places left, round, shift back with 100.0 so the division keeps decimals." },
  { q: "The highest of a, b and c is…", options: ["Math.max(a, b, c)", "Math.max(a, Math.max(b, c))", "Math.high(a, b, c)", "a ^ b ^ c"], answer: 1, explain: "Math.max takes exactly two values, so nest it." },
];

export default function UnitTK_3(props) {
  return (
    <LessonShell {...props} unitId="UnitTK_3" crumb="TOOLKIT › LESSON TK.3" title="Ready-Made Maths: The Math Class"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson TK.4 — Exact Numbers: BigDecimal and BigInteger", text: "0.1 + 0.2 = 0.30000000000000004. Money needs better than that." }} />
  );
}
