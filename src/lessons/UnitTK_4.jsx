import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap", overflowWrap: "anywhere" });

// ── The Need: add 10 paise ten times ──
// JS numbers are the same IEEE doubles as Java's double, and these values print the same in both.
function TenPaise() {
  const [n, setN] = useState(3);
  let d = 0;
  for (let i = 0; i < n; i++) d += 0.1;
  const dStr = n === 0 ? "0.0" : Number.isInteger(d) ? d.toFixed(1) : String(d);
  const bStr = (n / 10).toFixed(2);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <button disabled={n >= 10} onClick={() => setN(n + 1)} style={btnStyle(n >= 10 ? T.muted : T.amber, T.navy, n >= 10)}>+ add 0.10</button>
        <button onClick={() => setN(0)} style={btnStyle(T.card, T.navy)}>Reset</button>
        <span style={{ fontSize: 14, color: T.slate }}>{n} item{n === 1 ? "" : "s"} at Rs 0.10</span>
      </div>
      <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", marginTop: 10 }}>
        <div style={{ border: `2px solid ${T.orange}`, borderRadius: 10, padding: 10 }}>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13 }}>double total; total += 0.1;</div>
          <div style={{ ...term(false), marginTop: 6 }}>{dStr}</div>
        </div>
        <div style={{ border: `2px solid ${T.green}`, borderRadius: 10, padding: 10 }}>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13 }}>total = total.add(new BigDecimal("0.10"));</div>
          <div style={{ ...term(false), marginTop: 6 }}>{bStr}</div>
        </div>
      </div>
      <div style={{ fontSize: 14, color: T.slate, marginTop: 8 }}>
        {n === 10 ? "Ten items: the double says 0.9999999999999999, not 1. A bank or a shop cannot lose a paisa every ten sales." : "Keep adding. Watch the double side at 3, 8 and 10."}
      </div>
    </div>
  );
}

// ── Making and using a BigDecimal ──
const OPS = [
  { c: "a.add(b)", r: "3.75", why: "No + for objects: add, subtract, multiply and divide are methods." },
  { c: "a.subtract(b)", r: "1.25" },
  { c: "a.multiply(b)", r: "3.1250", why: "2.50 × 1.25: the digits after the point add up (2 + 2 = 4), like by hand." },
  { c: "a.divide(new BigDecimal(\"3\"))", r: "ArithmeticException: Non-terminating decimal expansion", err: true, why: "2.50 / 3 never ends. BigDecimal refuses to guess where to stop. Tell it:" },
  { c: "a.divide(new BigDecimal(\"3\"), 2, RoundingMode.HALF_UP)", r: "0.83", why: "2 digits after the point, rounding half up. RoundingMode is in java.math too." },
  { c: "a.compareTo(b)", r: "1", why: "1 if a is bigger, 0 if equal, -1 if smaller. Use it instead of > and <." },
];
function Ops() {
  const [k, setK] = useState(0);
  const [ctor, setCtor] = useState("text");
  const o = OPS[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setCtor("text")} style={pill(ctor === "text", T.green)}>new BigDecimal("0.1")</button>
        <button onClick={() => setCtor("dbl")} style={pill(ctor === "dbl", T.red)}>new BigDecimal(0.1)</button>
      </div>
      <div style={{ ...term(false), margin: "8px 0" }}>{ctor === "text" ? "0.1" : "0.1000000000000000055511151231257827021181583404541015625"}</div>
      <div style={{ fontSize: 13.5, color: ctor === "text" ? T.green : T.red, marginBottom: 14 }}>
        {ctor === "text" ? "From text: exactly the digits you wrote." : "From a double: the double was already wrong, and BigDecimal faithfully copies every wrong digit. Always make it from text."}
      </div>
      <div style={pre}>{`BigDecimal a = new BigDecimal("2.50");
BigDecimal b = new BigDecimal("1.25");`}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {OPS.map((x, j) => <button key={j} onClick={() => setK(j)} style={pill(k === j, T.blue)}>{x.c.split("(")[0].replace("a.", "")}{x.c.includes("RoundingMode") ? " (scale)" : ""}</button>)}
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginTop: 10 }}>
        <code style={{ fontFamily: CODE_FONT }}>{o.c}</code>
        <span style={term(o.err)}>{o.r}</span>
      </div>
      {o.why && <div style={{ fontSize: 13.5, color: o.err ? T.red : T.slate, marginTop: 8 }}>{o.why}</div>}
    </div>
  );
}

// ── scale and movePointRight: a decimal is a fraction ──
function Scale() {
  const [s, setS] = useState("3.125");
  const ok = /^-?\d+(\.\d+)?$/.test(s);
  const dot = s.indexOf(".");
  const n = ok && dot >= 0 ? s.length - dot - 1 : 0;
  const top = ok ? String(BigInt(s.replace(".", ""))) : "";
  const bottom = "1" + "0".repeat(n);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", fontFamily: CODE_FONT }}>
        <span>BigDecimal v = new BigDecimal("</span>
        <input value={s} onChange={(e) => setS(e.target.value.trim())} style={{ fontFamily: CODE_FONT, fontSize: 15, padding: "4px 8px", width: 120, borderRadius: 6, border: `1.5px solid ${T.blue}` }} />
        <span>");</span>
      </div>
      {ok ? (
        <>
          <div style={{ display: "flex", gap: 2, margin: "12px 0", flexWrap: "wrap" }}>
            {[...s].map((c, j) => <div key={j} style={{ width: 26, textAlign: "center", fontFamily: CODE_FONT, fontSize: 18, fontWeight: 700, borderRadius: 4, background: dot >= 0 && j > dot ? tint(T.amber, "30") : "transparent", color: c === "." ? T.red : T.text }}>{c}</div>)}
          </div>
          <div style={pre}>{[["v.scale()", `${n}   (digits after the point)`], [`v.movePointRight(${n})`, top], [`(long) Math.pow(10, ${n})`, bottom]].map(([a, b]) => `${a.padEnd(28)}// ${b}`).join("\n")}</div>
          <div style={{ fontSize: 15, color: T.green }}>So {s} = {top}/{bottom}. Euclid's GCD (Lesson CT 1.2) then cuts it to lowest terms: Lab Experiment 1.</div>
        </>
      ) : <div style={{ ...term(true), marginTop: 10 }}>NumberFormatException: "{s}" is not a decimal number</div>}
    </div>
  );
}

// ── BigInteger: factorials that never wrap ──
const toLong = (b) => { const w = BigInt.asIntN(64, b); return w.toString(); };
function Factorial() {
  const [n, setN] = useState(20);
  let f = BigInt(1);
  for (let i = 1; i <= n; i++) f *= BigInt(i);
  const l = toLong(f);
  const wrong = l !== f.toString();
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <label style={{ fontSize: 14 }}>n = <input type="range" min={1} max={30} value={n} onChange={(e) => setN(Number(e.target.value))} style={{ width: 240 }} /> <strong>{n}</strong></label>
      <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", marginTop: 10 }}>
        <div style={{ border: `2px solid ${wrong ? T.red : T.border}`, borderRadius: 10, padding: 10 }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.muted }}>long f; f = f * i;</div>
          <div style={{ ...term(wrong), marginTop: 6 }}>{l}</div>
        </div>
        <div style={{ border: `2px solid ${T.green}`, borderRadius: 10, padding: 10 }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.muted }}>BigInteger f; f = f.multiply(BigInteger.valueOf(i));</div>
          <div style={{ ...term(false), marginTop: 6 }}>{f.toString()}</div>
        </div>
      </div>
      <div style={{ fontSize: 14, color: wrong ? T.red : T.slate, marginTop: 8 }}>
        {wrong ? `${n}! is too big for a long (largest 9223372036854775807), so it wraps round like the view counter of Lesson 4.1: ${n >= 21 && l.startsWith("-") ? "even negative!" : "silently wrong."}` : `${n}! still fits in a long. Slide past 20.`}
      </div>
    </div>
  );
}

// ── Exercises ──
const BIG_CODE = `import java.math.BigDecimal;
import java.math.BigInteger;

public class Main {
    public static void main(String[] args) {
        BigDecimal price = new BigDecimal("0.10");
        BigDecimal total = BigDecimal.ZERO;
        for (int i = 1; i <= 10; i++) {
            total = total.add(price);
        }
        System.out.println("Ten items at 0.10: " + total);
        BigDecimal rate = new BigDecimal("3.125");
        System.out.println("Scale: " + rate.scale());
        System.out.println("Moved: " + rate.movePointRight(rate.scale()));
        BigInteger f = BigInteger.ONE;
        for (int i = 1; i <= 25; i++) {
            f = f.multiply(BigInteger.valueOf(i));
        }
        System.out.println("25! = " + f);
    }
}`;

const BIG_PREDICT = `import java.math.BigDecimal;

public class Main {
    public static void main(String[] args) {
        System.out.println(0.1 + 0.2);
        BigDecimal a = new BigDecimal("0.1");
        BigDecimal b = new BigDecimal("0.2");
        System.out.println(a.add(b));
        BigDecimal x = new BigDecimal("2.0");
        BigDecimal y = new BigDecimal("2.00");
        System.out.println(x.equals(y));
        System.out.println(x.compareTo(y));
        System.out.println(y.scale());
        System.out.println(new BigDecimal("12.5").multiply(new BigDecimal("4")));
    }
}`;

const SPLIT_START = `import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Bill: ");
        BigDecimal bill = new BigDecimal(sc.next());
        System.out.print("People: ");
        int n = sc.nextInt();
        BigDecimal people = BigDecimal.valueOf(n);
        // each share: bill divided by people, 2 decimals, rounded DOWN
        // left over: bill minus share times people
    }
}`;

export const EXERCISES = {
  bigTyped: {
    id: "bigTyped", kind: "type", title: "Exact paise, exact digits, a huge factorial",
    task: <><strong>The question:</strong> add Rs 0.10 ten times and get exactly 1.00, find how many digits 3.125 has after the point and move the point past them, then work out 25! (1 × 2 × ... × 25), which is far too big for a long.</>,
    show: BIG_CODE, typeLines: [6, 9, 13, 17, 18], solution: BIG_CODE,
    hints: ["BigDecimal price = new BigDecimal(\"0.10\");  (from text!)", "total = total.add(price);  keeps the new total: a BigDecimal never changes itself.", "f = f.multiply(BigInteger.valueOf(i));  and line 18 closes that loop: a } indented by 8 spaces."],
    tests: [{ expect: "Ten items at 0.10: 1.00\nScale: 3\nMoved: 3125\n25! = 15511210043330985984000000" }],
    requires: [{ re: /new\s+BigDecimal\s*\(\s*"0\.10"\s*\)/, msg: "Make the price from text: new BigDecimal(\"0.10\")." }, { re: /\.multiply\s*\(/, msg: "Multiply BigIntegers with f.multiply(...)." }],
  },
  bigPredict: {
    id: "bigPredict", kind: "predict", title: "Predict: exact, equal, or the same scale?",
    task: <><strong>The question:</strong> 0.1 + 0.2 as doubles and as BigDecimals, then 2.0 and 2.00 compared with equals and with compareTo, the scale of 2.00, and 12.5 times 4. What are the six lines?</>,
    code: BIG_PREDICT, solution: "0.30000000000000004\n0.3\nfalse\n0\n2\n50.0",
    hints: ["equals checks the value AND the scale: 2.0 (scale 1) is not equal to 2.00 (scale 2). compareTo only compares the value: 0 means the same.", "12.5 has 1 digit after the point and 4 has none, so the product has 1: 50.0."],
  },
  splitMake: {
    id: "splitMake", kind: "make", title: "Make: split the bill to the paisa",
    task: <><strong>The question:</strong> share a bill equally, to the paisa, and say what is left over. Print <code>Each pays: </code> and the bill divided by the number of people, with 2 decimals, rounded down (<code>RoundingMode.DOWN</code>). Then print <code>Left over: </code> and the bill minus the share times the people. When you run it, type <code>1000.00</code> and then <code>3</code>: each pays 333.33, and 0.01 is left over.</>,
    starter: SPLIT_START,
    solution: SPLIT_START.replace(`        // each share: bill divided by people, 2 decimals, rounded DOWN
        // left over: bill minus share times people`, `        BigDecimal share = bill.divide(people, 2, RoundingMode.DOWN);
        System.out.println("Each pays: " + share);
        System.out.println("Left over: " + bill.subtract(share.multiply(people)));`),
    hints: ["BigDecimal share = bill.divide(people, 2, RoundingMode.DOWN);", "Left over: bill.subtract(share.multiply(people))"],
    tests: [
      { inputs: ["1000.00", "3"], expect: "Bill: 1000.00\nPeople: 3\nEach pays: 333.33\nLeft over: 0.01" },
      { inputs: ["99.99", "2"], expect: "Bill: 99.99\nPeople: 2\nEach pays: 49.99\nLeft over: 0.01", hidden: true, why: "Round the share DOWN, so the left over is never negative." },
      { inputs: ["90.00", "4"], expect: "Bill: 90.00\nPeople: 4\nEach pays: 22.50\nLeft over: 0.00", hidden: true, why: "Keep 2 decimals in the share: 22.50." },
    ],
    requires: [{ re: /\.divide\s*\(/, msg: "Divide with bill.divide(people, 2, RoundingMode.DOWN)." }],
    forbids: [{ re: /\bdouble\b/, msg: "Keep the money in BigDecimal: no double." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY BIGDECIMAL?", title: "Ten times 0.10 is not 1",
    blocks: [
      <P>A double keeps numbers in binary (Lesson 4.1), and most decimals, like 0.1, have no exact binary form, just as 1/3 has no exact decimal form (0.3333...). Add ten items at Rs 0.10:</P>,
      <TenPaise />,
      <KeyIdea>double is fast and fine for measurements. For money, and anywhere every digit counts, use <code>java.math.BigDecimal</code>: it keeps the decimal digits exactly.</KeyIdea>,
    ],
  },
  {
    label: "Using It", kicker: "METHODS, NOT OPERATORS", title: "Make it from text, then add, multiply, divide",
    blocks: [
      <P>A BigDecimal is an object, so <code>+</code> and <code>*</code> don't work on it: you call methods. And like a String (Lesson TK.2) it never changes: every method returns a new one. First, how to make one:</P>,
      <Ops />,
      <Note color={T.red} icon="⚠️">Compare BigDecimals with <code>compareTo</code>, not <code>equals</code>: <code>new BigDecimal("2.0").equals(new BigDecimal("2.00"))</code> is false, because their scales differ.</Note>,
      <KeyIdea>Make it from text: <code>new BigDecimal("2.50")</code>. Keep each result: <code>total = total.add(x);</code>. Division needs a scale and a RoundingMode.</KeyIdea>,
    ],
  },
  {
    label: "Scale", kicker: "DIGITS AFTER THE POINT", title: "Every decimal is a fraction",
    blocks: [
      <P>A BigDecimal knows how many digits it has after the point: its <strong>scale</strong>. Moving the point to the right that many places gives a whole number, so the decimal is that number over 10, 100, 1000... Type a decimal:</P>,
      <Scale />,
      <KeyIdea><code>v.scale()</code> counts the digits after the point; <code>v.movePointRight(n)</code> moves the point n places. With n = scale: 3.125 = 3125 / 1000.</KeyIdea>,
    ],
  },
  {
    label: "BigInteger", kicker: "NO LIMIT", title: "Whole numbers with no ceiling",
    blocks: [
      <P>A long stops at about 9.2 × 10<sup>18</sup>. Factorials pass that at 21!. <code>java.math.BigInteger</code> grows as long as it needs to. Slide n:</P>,
      <Factorial />,
      <Note color={T.blue} icon="🔐">Banking, cryptography (keys hundreds of digits long) and science use BigInteger. Same style as BigDecimal: <code>BigInteger.valueOf(25)</code>, <code>add</code>, <code>multiply</code>, <code>BigInteger.ONE</code>.</Note>,
      <KeyIdea>BigInteger: exact whole numbers of any size. BigDecimal: exact decimals. Both are objects you work with through methods.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Every paisa counted",
    blocks: [
      <P>Type a program with BigDecimal and BigInteger, predict six results, then split a bill to the paisa.</P>,
      E.bigTyped,
      E.bigPredict,
      E.splitMake,
      <KeyIdea>Next, Lesson TK.5: an array is full at its size. An ArrayList just grows.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which line makes an exact 0.1?", options: ["new BigDecimal(0.1)", "new BigDecimal(\"0.1\")", "BigDecimal x = 0.1;", "(BigDecimal) 0.1"], answer: 1, explain: "From text you get exactly the digits written. From the double 0.1 you get the double's error too." },
  { q: "total.add(price); on its own line, then print total. What happened?", options: ["total grew", "total is unchanged: the result was thrown away", "Compile error", "total became price"], answer: 1, explain: "BigDecimal is immutable. Write total = total.add(price);" },
  { q: "new BigDecimal(\"4.50\").scale() is…", options: ["1", "2", "3", "450"], answer: 1, explain: "Two digits after the point." },
  { q: "Why would you use BigInteger for 30! ?", options: ["It is faster than long", "30! is too big for a long, which would wrap round", "long can't multiply", "BigInteger has decimals"], answer: 1, explain: "A long overflows after 20!. BigInteger has no upper limit." },
];

export default function UnitTK_4(props) {
  return (
    <LessonShell {...props} unitId="UnitTK_4" crumb="TOOLKIT › LESSON TK.4" title="Exact Numbers: BigDecimal and BigInteger"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson TK.5 — A Row That Grows: ArrayList", text: "add, get, set, remove: a list with no fixed size, holding Integer boxes." }} />
  );
}
