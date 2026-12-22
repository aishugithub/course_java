import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });

// ── The Need: a list that only takes objects ──
const PRIMS = [
  ["byte", "Byte"], ["short", "Short"], ["int", "Integer"], ["long", "Long"],
  ["float", "Float"], ["double", "Double"], ["char", "Character"], ["boolean", "Boolean"],
];
function Need() {
  const [w, setW] = useState(false);
  const [pick, setPick] = useState("int");
  const wrap = PRIMS.find((p) => p[0] === pick)[1];
  const odd = pick === "int" || pick === "char";
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setW(false)} style={pill(!w, T.red)}>ArrayList&lt;int&gt;</button>
        <button onClick={() => setW(true)} style={pill(w, T.green)}>ArrayList&lt;Integer&gt;</button>
      </div>
      <div style={pre}>{`ArrayList<${w ? "Integer" : "int"}> marks = new ArrayList<>();
marks.add(85);`}</div>
      <div style={term(!w)}>{w ? "compiles: marks holds [85]" : "error: unexpected type\n  required: reference\n  found:    int"}</div>
      <div style={{ fontSize: 14, color: w ? T.green : T.red, margin: "6px 0 14px" }}>
        {w ? "Integer is a class: an int wrapped in a small object. The list keeps the object." : "A list (and every other Java collection) can keep only objects. int is not an object: it is a bare value."}
      </div>
      <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>EVERY PRIMITIVE HAS A WRAPPER CLASS: CLICK ONE</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0" }}>
        {PRIMS.map(([p]) => <button key={p} onClick={() => setPick(p)} style={pill(pick === p, T.teal)}>{p}</button>)}
      </div>
      <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ border: `2px solid ${T.teal}`, borderRadius: 10, padding: "8px 14px", fontFamily: CODE_FONT }}>{pick}</div>
        <span style={{ color: T.muted }}>wrapped in</span>
        <div style={{ border: `2px solid ${T.purple}`, borderRadius: 14, padding: "10px 16px", background: tint(T.purple, "0C"), fontFamily: CODE_FONT, fontWeight: 700 }}>{wrap}</div>
        <span style={{ fontSize: 13.5, color: odd ? T.orange : T.slate }}>{odd ? "One of the two that is not just the name with a capital letter." : "Same name, capital first letter."}</span>
      </div>
    </div>
  );
}

// ── Boxing and unboxing, step by step ──
const BOX_STEPS = [
  { line: "Integer boxed = 45;", note: "Autoboxing: Java quietly writes Integer.valueOf(45) for you. An Integer object holding 45 appears on the heap.", box: 45, n: null, s: null },
  { line: "int back = boxed;", note: "Unboxing: Java writes boxed.intValue(). The plain value 45 is copied out of the object into an int.", box: 45, n: 45, s: null },
  { line: "int sum = boxed + 5;", note: "Arithmetic on an Integer unboxes it first: 45 + 5 = 50. You never call intValue() yourself.", box: 45, n: 45, s: 50 },
  { line: "Integer missing = null;", note: "An Integer is a reference, so it can be null (no object). An int can never be null: it always holds a number.", box: 45, n: 45, s: 50, nul: true },
  { line: "int oops = missing;", note: "Unboxing null has no number to copy out: NullPointerException at run time. A wrapper can be empty; check before you unbox.", box: 45, n: 45, s: 50, nul: true, err: true },
];
function Boxing() {
  const [i, setI] = useState(0);
  const s = BOX_STEPS[i];
  const Cell = ({ name, v, col = T.teal }) => (
    <div style={{ border: `2px solid ${col}`, borderRadius: 8, padding: "5px 10px", minWidth: 90, background: tint(col, "0C") }}>
      <div style={{ fontFamily: MONO, fontSize: 10.5, color: col }}>{name}</div>
      <div style={{ fontFamily: CODE_FONT, fontWeight: 700 }}>{v}</div>
    </div>
  );
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={pre}>{BOX_STEPS.map((x, j) => <div key={j} style={{ background: j === i ? tint(T.amber, "30") : "transparent", opacity: j > i ? 0.35 : 1 }}>{x.line}</div>)}</div>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "flex-start", margin: "10px 0" }}>
        <div>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.muted, marginBottom: 4 }}>STACK</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <Cell name="Integer boxed" v="──▶" col={T.blue} />
            {s.n !== null && <Cell name="int back" v={s.n} />}
            {s.s !== null && <Cell name="int sum" v={s.s} />}
            {s.nul && <Cell name="Integer missing" v="null" col={T.orange} />}
          </div>
        </div>
        <div>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.muted, marginBottom: 4 }}>HEAP</div>
          <div style={{ border: `2px solid ${T.purple}`, borderRadius: 14, padding: "8px 14px", background: tint(T.purple, "0C"), fontFamily: CODE_FONT }}>Integer object: {s.box}</div>
        </div>
      </div>
      {s.err && <div style={term(true)}>Exception in thread "main" java.lang.NullPointerException</div>}
      <div style={{ fontSize: 14, color: s.err ? T.red : T.slate, margin: "8px 0" }}>{s.note}</div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setI(Math.max(0, i - 1))} style={btnStyle(T.card, T.navy)}>◀ Back</button>
        <button disabled={i === BOX_STEPS.length - 1} onClick={() => setI(i + 1)} style={btnStyle(i === BOX_STEPS.length - 1 ? T.muted : T.navy, "#fff", i === BOX_STEPS.length - 1)}>Next line ▶</button>
      </div>
    </div>
  );
}

// ── Text to number: parseInt and parseDouble ──
function parseJ(kind, s) {
  if (kind === "int") return /^[+-]?\d+$/.test(s) && Math.abs(Number(s)) <= 2147483647 ? { v: String(Number(s)) } : { err: `NumberFormatException: For input string: "${s}"` };
  if (/^\s*[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?\s*$/.test(s)) { const n = Number(s); return { v: Number.isInteger(n) && Math.abs(n) < 1e7 ? n.toFixed(1) : String(n) }; }
  return { err: s.trim() === "" ? "NumberFormatException: empty String" : `NumberFormatException: For input string: "${s}"` };
}
function Parse() {
  const [s, setS] = useState("85");
  const [kind, setKind] = useState("int");
  const r = parseJ(kind, s);
  const call = kind === "int" ? "Integer.parseInt" : "Double.parseDouble";
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        <button onClick={() => setKind("int")} style={pill(kind === "int", T.blue)}>Integer.parseInt</button>
        <button onClick={() => setKind("double")} style={pill(kind === "double", T.blue)}>Double.parseDouble</button>
        <span style={{ fontSize: 13, color: T.muted }}>Try: 85, 8.5, " 85", abc, -40, 3000000000</span>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", margin: "10px 0", fontFamily: CODE_FONT }}>
        <span>{call}("</span>
        <input value={s} onChange={(e) => setS(e.target.value)} style={{ fontFamily: CODE_FONT, fontSize: 15, padding: "4px 8px", width: 140, borderRadius: 6, border: `1.5px solid ${T.blue}` }} />
        <span>")</span>
      </div>
      <div style={term(!!r.err)}>{r.err ? `Exception in thread "main" java.lang.${r.err}` : r.v}</div>
      {!r.err && kind === "int" && <div style={{ fontSize: 14, color: T.green, marginTop: 8 }}>"{s}" + 5 is "{s}5" (text), but {call}("{s}") + 5 is {Number(r.v) + 5} (a number).</div>}
      {r.err && <div style={{ fontSize: 14, color: T.red, marginTop: 8 }}>{kind === "int" && /^[+-]?\d+\.\d*$/.test(s) ? "parseInt wants a whole number: no point allowed. Use Double.parseDouble for 8.5." : /^\d+$/.test(s.trim()) && kind === "int" && s !== s.trim() ? "parseInt does not skip spaces. Trim the text first (Lesson TK.2)." : /^\d+$/.test(s) ? "Too big for an int (the largest is 2147483647): use Long.parseLong." : "This text is not a number. Lesson 10.4 shows how to catch the exception instead of crashing."}</div>}
    </div>
  );
}

// ── Limits, and why == lies about Integers ──
function Limits() {
  const [v, setV] = useState(100);
  const same = v >= -128 && v <= 127;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", marginBottom: 14 }}>
        {[["Integer.MAX_VALUE", "2147483647"], ["Integer.MIN_VALUE", "-2147483648"], ["Long.MAX_VALUE", "9223372036854775807"], ["Character.isDigit('7')", "true"]].map(([a, b]) => (
          <div key={a} style={{ border: `1px solid ${T.border}`, borderRadius: 8, padding: "6px 10px", background: T.card }}>
            <div style={{ fontFamily: CODE_FONT, fontSize: 13 }}>{a}</div>
            <div style={{ fontFamily: CODE_FONT, fontWeight: 700, color: T.teal }}>{b}</div>
          </div>
        ))}
      </div>
      <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>COMPARING TWO INTEGER OBJECTS: SLIDE THE VALUE</div>
      <input type="range" min={-200} max={300} value={v} onChange={(e) => setV(Number(e.target.value))} style={{ width: "100%", maxWidth: 420 }} />
      <div style={pre}>{`Integer a = ${v};
Integer b = ${v};
System.out.println(a == b);       // ${same}
System.out.println(a.equals(b));  // true`}</div>
      <div style={{ fontSize: 14, color: same ? T.slate : T.red }}>
        {same ? "== says true here only because Java keeps one ready-made Integer for each value from -128 to 127 and hands out the same object." : `Above 127 (or below -128) each boxing makes a new object, so == compares two different boxes: false, although both hold ${v}.`}
      </div>
    </div>
  );
}

// ── Exercises ──
const PARSE_CODE = `public class Main {
    public static void main(String[] args) {
        String a = "85";
        String b = "90";
        System.out.println("As text: " + a + b);
        int x = Integer.parseInt(a);
        int y = Integer.parseInt(b);
        System.out.println("As numbers: " + (x + y));
        double avg = Double.parseDouble("87.5");
        System.out.println("Average: " + avg);
        Integer boxed = x;
        int back = boxed;
        System.out.println("Boxed and back: " + back);
        System.out.println("Largest int: " + Integer.MAX_VALUE);
    }
}`;

const PREDICT_CODE = `public class Main {
    public static void main(String[] args) {
        Integer a = 1000;
        Integer b = 1000;
        System.out.println(a.equals(b));
        System.out.println("5" + 5);
        System.out.println(Integer.parseInt("5") + 5);
        int n = Integer.MAX_VALUE;
        n = n + 1;
        System.out.println(n == Integer.MIN_VALUE);
        Integer c = 7;
        int d = c * 2;
        System.out.println(d);
    }
}`;

const PRICE_START = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Price: ");
        String price = sc.next();
        System.out.print("Quantity: ");
        String qty = sc.next();
        // turn price into a double and qty into an int, then print the total
    }
}`;

export const EXERCISES = {
  parseTyped: {
    id: "parseTyped", kind: "type", title: "Text to numbers, and into a box",
    task: <><strong>The question:</strong> two marks arrive as text, "85" and "90". Show that + joins text, then turn them into ints and add them properly, turn "87.5" into a double, and box an int into an Integer and back.</>,
    show: PARSE_CODE, typeLines: [1, 6, 7, 11, 12], solution: PARSE_CODE,
    hints: ["Line 1 is the class line: public class Main {", "int x = Integer.parseInt(a);  and the same for b.", "Integer boxed = x;  boxes it,  int back = boxed;  unboxes it."],
    tests: [{ expect: "As text: 8590\nAs numbers: 175\nAverage: 87.5\nBoxed and back: 85\nLargest int: 2147483647" }],
    requires: [{ re: /Integer\s*\.\s*parseInt\s*\(\s*a\s*\)/, msg: "Use Integer.parseInt(a) to turn the text into an int." }],
  },
  boxPredict: {
    id: "boxPredict", kind: "predict", title: "Predict: boxes, text and the edge of int",
    task: <><strong>The question:</strong> two Integer objects compared with equals, a number glued to text, a parsed number added to 5, an int pushed past its largest value, and an Integer used in arithmetic. What are the five lines of output?</>,
    code: PREDICT_CODE, solution: "true\n55\n10\ntrue\n14",
    hints: ["equals compares the values inside the boxes. \"5\" + 5 is text; parseInt(\"5\") + 5 is a number.", "MAX_VALUE + 1 wraps round to MIN_VALUE (Lesson 4.1). c * 2 unboxes c first."],
  },
  fixAge: {
    id: "fixAge", kind: "fix", title: "Bug: the age is text",
    task: <><strong>The question:</strong> a form gives the age as text, "19". The program should print <code>Next year you will be 20</code>, but it does not compile. Turn the text into a number first.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        String age = "19";
        int next = age + 1;
        System.out.println("Next year you will be " + next);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        String age = "19";
        int next = Integer.parseInt(age) + 1;
        System.out.println("Next year you will be " + next);
    }
}`,
    hints: ["'incompatible types: String cannot be converted to int': age + 1 is the text \"191\".", "Integer.parseInt(age) gives the int 19."],
    tests: [{ expect: "Next year you will be 20" }],
    requires: [{ re: /parseInt\s*\(\s*age\s*\)/, msg: "Turn age into a number with Integer.parseInt(age)." }],
  },
  priceMake: {
    id: "priceMake", kind: "make", title: "Make: the bill from a form",
    task: <><strong>The question:</strong> a shop's form sends the price and the quantity as text. Work out the total. Turn <code>price</code> into a double and <code>qty</code> into an int, then print <code>Total: </code> and the price times the quantity. When you run it, type <code>249.50</code> and then <code>3</code>: the total is 748.5.</>,
    starter: PRICE_START,
    solution: PRICE_START.replace("        // turn price into a double and qty into an int, then print the total", `        double p = Double.parseDouble(price);
        int q = Integer.parseInt(qty);
        System.out.println("Total: " + p * q);`),
    hints: ["double p = Double.parseDouble(price);", "int q = Integer.parseInt(qty);", "System.out.println(\"Total: \" + p * q);"],
    tests: [
      { inputs: ["249.50", "3"], expect: "Price: 249.50\nQuantity: 3\nTotal: 748.5" },
      { inputs: ["10.25", "4"], expect: "Price: 10.25\nQuantity: 4\nTotal: 41.0", hidden: true, why: "Use the text the user typed, not fixed numbers." },
    ],
    requires: [{ re: /Double\s*\.\s*parseDouble\s*\(\s*price\s*\)/, msg: "Turn price into a double with Double.parseDouble(price)." }, { re: /Integer\s*\.\s*parseInt\s*\(\s*qty\s*\)/, msg: "Turn qty into an int with Integer.parseInt(qty)." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY WRAPPERS?", title: "A list that refuses an int",
    blocks: [
      <P>From Lesson TK.5 you'll keep marks in a list that grows. But Java's lists hold <strong>objects</strong> only, and the eight primitive types of Lesson 4.1 are bare values. Switch between the two lines:</P>,
      <Need />,
      <Note color={T.purple} icon="🎁">Like a gift box: the value (an int) goes inside a box (an Integer object). Shelves that only take boxes (lists, sets) can now keep it.</Note>,
      <KeyIdea>A <strong>wrapper class</strong> wraps one primitive value in an object: <code>int</code> → <code>Integer</code>, <code>double</code> → <code>Double</code>, <code>char</code> → <code>Character</code>, and so on.</KeyIdea>,
    ],
  },
  {
    label: "Boxing", kicker: "SEE IT RUN", title: "Into the box and out again",
    blocks: [
      <P>You rarely build the box yourself: Java boxes and unboxes for you. Step through the lines and watch the stack and the heap (Lesson 3.1):</P>,
      <Boxing />,
      <KeyIdea><strong>Autoboxing</strong>: int → Integer, done by Java. <strong>Unboxing</strong>: Integer → int, also done by Java. Only a wrapper can be <code>null</code>, and unboxing a null crashes.</KeyIdea>,
    ],
  },
  {
    label: "Text to Number", kicker: "PARSING", title: "\"85\" + 5 is \"855\"",
    blocks: [
      <P>Text from a form, a file or a <code>sc.next()</code> is a String. The wrapper classes carry the tools that read a number out of text. Type into the box:</P>,
      <Parse />,
      <Note color={T.blue} icon="🧰">Each wrapper has its own: <code>Integer.parseInt</code>, <code>Long.parseLong</code>, <code>Double.parseDouble</code>, <code>Boolean.parseBoolean</code>. And back the other way: <code>String.valueOf(85)</code> gives "85".</Note>,
      <KeyIdea><code>Integer.parseInt(text)</code> turns text into an int. Text that is not a number throws a <strong>NumberFormatException</strong>.</KeyIdea>,
    ],
  },
  {
    label: "Limits & ==", kicker: "GOTCHAS", title: "MAX_VALUE, and two boxes that look alike",
    blocks: [
      <P>The wrappers also know the limits of their type (no more memorising 2147483647). Then a trap: <code>==</code> on two Integer objects asks "same box?", not "same number?". Slide the value:</P>,
      <Limits />,
      <KeyIdea>Compare wrapper objects with <code>equals</code>, never with <code>==</code>. Same rule as for Strings (Lesson TK.2).</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Parse, box and add",
    blocks: [
      <P>Type the parsing program, predict five lines, fix a form that sends text, and make a bill from text.</P>,
      E.parseTyped,
      E.boxPredict,
      E.fixAge,
      E.priceMake,
      <KeyIdea>Next, Lesson TK.2: a String is an object too, with tools of its own: length, charAt, equals, substring and more.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Why does ArrayList<int> not compile?", options: ["int is too small", "Collections hold objects only, and int is a primitive", "ArrayList needs double", "It does compile"], answer: 1, explain: "Generic collections hold references. Use the wrapper class: ArrayList<Integer>." },
  { q: "Integer.parseInt(\"8.5\") gives…", options: ["8", "9", "8.5", "NumberFormatException"], answer: 3, explain: "parseInt reads whole numbers only. Use Double.parseDouble for 8.5." },
  { q: "Integer x = null; int y = x; What happens?", options: ["y is 0", "Compile error", "NullPointerException when it runs", "y is null"], answer: 2, explain: "Unboxing calls x.intValue(), and there is no object to call it on." },
  { q: "Integer a = 500, b = 500; the safe way to ask \"same value?\" is…", options: ["a == b", "a.equals(b)", "a = b", "a.equals(\"500\")"], answer: 1, explain: "== compares the boxes; equals compares the values inside." },
];

export default function UnitTK_1(props) {
  return (
    <LessonShell {...props} unitId="UnitTK_1" crumb="TOOLKIT › LESSON TK.1" title="An int in a Box: Wrapper Classes"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson TK.2 — Strings Have Tools: String Methods", text: "length, charAt, equals, indexOf, substring: take a name or an email apart, letter by letter." }} />
  );
}
