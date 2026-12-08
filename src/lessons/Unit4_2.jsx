import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── The Need: average of three marks with int division ──
function AverageTrap() {
  const [m, setM] = useState([80, 91, 75]);
  const total = m[0] + m[1] + m[2];
  const intAvg = Math.trunc(total / 3);
  const realAvg = total / 3;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {["Maths", "Physics", "Java"].map((s, i) => (
          <label key={s} style={{ fontSize: 13.5, color: T.slate }}>{s}: <strong style={{ color: T.navy }}>{m[i]}</strong>
            <input type="range" min={40} max={100} value={m[i]} onChange={(e) => { const n = [...m]; n[i] = +e.target.value; setM(n); }} style={{ display: "block", width: 150, accentColor: T.blue }} />
          </label>
        ))}
      </div>
      <div className="fh-two" style={{ marginTop: 10 }}>
        <div style={{ border: `1.5px solid ${T.red}`, borderRadius: 12, background: tint(T.red, "08"), padding: "12px 14px" }}>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13.5, lineHeight: 1.7 }}>int total = {total};<br />double avg = total / 3;</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: T.red, fontFamily: CODE_FONT, marginTop: 6 }}>{intAvg}.0</div>
          <div style={{ fontSize: 13, color: T.slate }}>int ÷ int gives an int. The decimal part is thrown away <em>before</em> it reaches the double box.</div>
        </div>
        <div style={{ border: `1.5px solid ${T.green}`, borderRadius: 12, background: tint(T.green, "08"), padding: "12px 14px" }}>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13.5, lineHeight: 1.7 }}>int total = {total};<br />double avg = (double) total / 3;</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: T.green, fontFamily: CODE_FONT, marginTop: 6 }}>{Number.isInteger(realAvg) ? realAvg + ".0" : String(realAvg)}</div>
          <div style={{ fontSize: 13, color: T.slate }}>Turn total into a double first, and the division keeps its decimals.</div>
        </div>
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Try marks whose total divides by 3 exactly (e.g. 80, 90, 85), then ones that don't.</div>
    </div>
  );
}

// ── Widening ladder: which pours are automatic? ──
const LADDER = ["byte", "short", "int", "long", "float", "double"];
const SIZE = { byte: 1, short: 2, int: 4, long: 8, float: 4, double: 8 };

function CupLadder() {
  const [from, setFrom] = useState("int");
  const [to, setTo] = useState("double");
  const fi = LADDER.indexOf(from), ti = LADDER.indexOf(to);
  const widening = ti >= fi;
  const cup = (t, col) => {
    const h = 22 + SIZE[t] * 9;
    return (
      <div style={{ textAlign: "center" }}>
        <div style={{ width: 30 + SIZE[t] * 7, height: h, borderLeft: `3px solid ${col}`, borderRight: `3px solid ${col}`, borderBottom: `3px solid ${col}`, borderRadius: "0 0 12px 12px", background: tint(col, "22"), margin: "0 auto" }} />
        <div style={{ fontFamily: CODE_FONT, fontSize: 13, marginTop: 4, color: col, fontWeight: 700 }}>{t}</div>
      </div>
    );
  };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", fontFamily: CODE_FONT, fontSize: 14, marginBottom: 12 }}>
        {LADDER.map((t, i) => <span key={t} style={{ color: T.navy }}>{t}{i < LADDER.length - 1 && <span style={{ color: T.green, margin: "0 4px" }}>→</span>}</span>)}
        <span style={{ fontFamily: "inherit", fontSize: 12.5, color: T.muted, marginLeft: 8 }}>(left to right = automatic)</span>
      </div>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontSize: 12.5, color: T.slate, marginBottom: 4 }}>Pour FROM</div>
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>{LADDER.map((t) => <button key={t} onClick={() => setFrom(t)} style={{ ...pill(from === t, T.blue), fontFamily: CODE_FONT, padding: "4px 9px", fontSize: 12.5 }}>{t}</button>)}</div>
          <div style={{ fontSize: 12.5, color: T.slate, margin: "10px 0 4px" }}>INTO</div>
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>{LADDER.map((t) => <button key={t} onClick={() => setTo(t)} style={{ ...pill(to === t, T.blue), fontFamily: CODE_FONT, padding: "4px 9px", fontSize: 12.5 }}>{t}</button>)}</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 14 }}>
          {cup(from, T.blue)}<div style={{ fontSize: 24, color: widening ? T.green : T.red, paddingBottom: 26 }}>{widening ? "⟶" : "⟶💦"}</div>{cup(to, widening ? T.green : T.red)}
        </div>
      </div>
      <div style={{ marginTop: 12, border: `1.5px solid ${widening ? T.green : T.red}`, borderRadius: 10, background: tint(widening ? T.green : T.red, "0A"), padding: "10px 14px" }}>
        <div style={{ fontFamily: CODE_FONT, fontSize: 14, color: T.navy }}>{widening ? `${to} y = x;   // x is a ${from}` : `${to} y = (${to}) x;   // x is a ${from}`}</div>
        <div style={{ fontSize: 13.5, color: T.slate, marginTop: 4 }}>
          {from === to ? "Same box: nothing to convert." : widening
            ? <><strong style={{ color: T.green }}>Widening: automatic.</strong> Every {from} value fits in a {to}, so Java pours it for you.</>
            : <><strong style={{ color: T.red }}>Narrowing: you must cast.</strong> Some {from} values don't fit in a {to}. Java makes you write <code>({to})</code> to show you accept the spill.</>}
        </div>
      </div>
    </div>
  );
}

// ── Narrowing lab: what spills? ──
function SpillLab() {
  const [mode, setMode] = useState("dbl");
  const [d, setD] = useState(9.78);
  const [n, setN] = useState(300);
  const b = ((n + 128) % 256 + 256) % 256 - 128;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        <button onClick={() => setMode("dbl")} style={pill(mode === "dbl")}>double → int</button>
        <button onClick={() => setMode("byte")} style={pill(mode === "byte")}>int → byte</button>
      </div>
      {mode === "dbl" ? (
        <div>
          <label style={{ fontSize: 14, color: T.slate }}>double price = <strong style={{ color: T.navy, fontFamily: CODE_FONT }}>{d.toFixed(2)}</strong>
            <input type="range" min={-999} max={999} value={Math.round(d * 100)} onChange={(e) => setD(+e.target.value / 100)} style={{ display: "block", width: 260, accentColor: T.blue }} />
          </label>
          <div style={{ fontFamily: CODE_FONT, fontSize: 15, marginTop: 8 }}>(int) {d.toFixed(2)} → <strong style={{ color: T.red, fontSize: 20 }}>{Math.trunc(d)}</strong></div>
          <div style={{ fontSize: 13.5, color: T.slate, marginTop: 4 }}>The decimal part is chopped off, not rounded. 9.99 becomes 9, and -9.78 becomes -9.</div>
        </div>
      ) : (
        <div>
          <label style={{ fontSize: 14, color: T.slate }}>int n = <strong style={{ color: T.navy, fontFamily: CODE_FONT }}>{n}</strong>
            <input type="range" min={0} max={600} value={n} onChange={(e) => setN(+e.target.value)} style={{ display: "block", width: 260, accentColor: T.blue }} />
          </label>
          <div style={{ fontFamily: CODE_FONT, fontSize: 15, marginTop: 8 }}>(byte) {n} → <strong style={{ color: n > 127 ? T.red : T.green, fontSize: 20 }}>{b}</strong></div>
          <div style={{ fontSize: 13.5, color: T.slate, marginTop: 4 }}>
            {n <= 127 ? "Fits in a byte (-128 to 127): nothing lost." : `Too big for a byte. Java keeps only the lowest 8 bits, so the value wraps round by 256: ${n} becomes ${b}.`}
          </div>
        </div>
      )}
    </div>
  );
}

// ── char ↔ int: every letter is a number ──
function CharCodes() {
  const [c, setC] = useState("A");
  const code = c.charCodeAt(0);
  return (
    <div style={{ margin: "6px 0 10px", display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
      <label style={{ fontSize: 14, color: T.slate }}>Type a letter:
        <input value={c} maxLength={1} onChange={(e) => setC(e.target.value || "A")} style={{ marginLeft: 8, width: 46, padding: "6px 9px", fontFamily: CODE_FONT, fontSize: 18, textAlign: "center", border: `1.5px solid ${T.border}`, borderRadius: 8, background: T.codeBg, color: T.text }} />
      </label>
      <div style={{ fontFamily: CODE_FONT, fontSize: 15, lineHeight: 1.8 }}>
        (int) '{c}' → <strong style={{ color: T.teal }}>{code}</strong><br />
        (char) ({code} + 1) → <strong style={{ color: T.teal }}>'{String.fromCharCode(code + 1)}'</strong>
      </div>
      <div style={{ fontSize: 13, color: T.muted, flex: "1 1 220px" }}>Try A, a, 0, and a Tamil letter like அ. A char is stored as a number (its Unicode code), so char → int is widening.</div>
    </div>
  );
}

// ── Exercises ──
const POUR = `public class Main {
    public static void main(String[] args) {
        int marks = 87;
        double d = marks;
        System.out.println(d);

        double price = 99.99;
        int rupees = (int) price;
        System.out.println(rupees);

        char grade = 'A';
        int code = grade;
        System.out.println(code);
    }
}`;

const PREDICT = `public class Main {
    public static void main(String[] args) {
        int total = 250;
        double a = total / 3;
        double b = (double) total / 3;
        int c = (int) 7.99;
        byte d = (byte) 130;
        System.out.println(a);
        System.out.println(c);
        System.out.println(d);
    }
}`;

export const EXERCISES = {
  pour: {
    id: "pour", kind: "type", title: "Three pours",
    task: <>Type it and press ▶ Run. One automatic pour (int → double), one forced cast (double → int), and a char turned into its number.</>,
    show: POUR, typeLines: [2, 4, 8, 12], solution: POUR,
    hints: ["Widening needs nothing: double d = marks;", "Narrowing needs the cast in brackets: int rupees = (int) price;", "char → int is automatic too: int code = grade;"],
    tests: [{ expect: "87.0\n99\n65" }],
    requires: [{ re: /\(\s*int\s*\)\s*price/, msg: "Cast the price: (int) price" }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: where did it spill?",
    task: <>Only <code>a</code>, <code>c</code> and <code>d</code> are printed. Work out each one, then type exactly what Java prints.</>,
    code: PREDICT, solution: "83.0\n7\n-126",
    hints: ["total / 3 is int ÷ int = 83. Then it is widened into the double box: 83.0", "(int) 7.99 chops the decimals.", "130 doesn't fit in a byte. Subtract 256."],
  },
  fixAvg: {
    id: "fixAvg", kind: "fix", title: "Bug: the average that lost its decimals",
    task: <>Marks are 80, 91 and 76, so the total is 247. It prints <code>Average: 82.0</code>, but 247 ÷ 3 is not a whole number. Make it print <code>Average: 82.33333333333333</code>. One cast is missing.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int m1 = 80;
        int m2 = 91;
        int m3 = 76;
        int total = m1 + m2 + m3;
        double avg = total / 3;
        System.out.println("Total: " + total);
        System.out.println("Average: " + avg);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int m1 = 80;
        int m2 = 91;
        int m3 = 76;
        int total = m1 + m2 + m3;
        double avg = (double) total / 3;
        System.out.println("Total: " + total);
        System.out.println("Average: " + avg);
    }
}`,
    hints: ["total / 3 divides two ints, so the decimals are lost before the double box sees them.", "Cast total first: (double) total / 3"],
    tests: [{ expect: "Total: 247\nAverage: 82.33333333333333" }],
    requires: [{ re: /\(\s*double\s*\)\s*total/, msg: "Cast total to double before dividing: (double) total / 3" }],
  },
  fixCast: {
    id: "fixCast", kind: "fix", title: "Bug: big cup into small cup",
    task: <>A movie ticket costs ₹189.75. The program should print the whole rupees only: <code>Pay: 189</code>. javac refuses line 4. Fix it with a cast (keep <code>rupees</code> an <code>int</code>).</>,
    starter: `public class Main {
    public static void main(String[] args) {
        double ticket = 189.75;
        int rupees = ticket;
        System.out.println("Pay: " + rupees);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        double ticket = 189.75;
        int rupees = (int) ticket;
        System.out.println("Pay: " + rupees);
    }
}`,
    hints: ["double → int is narrowing: the .75 would be lost.", "Java makes you say so: int rupees = (int) ticket;"],
    tests: [{ expect: "Pay: 189" }],
    requires: [{ re: /int\s+rupees/, msg: "Keep rupees an int." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY CASTING?", title: "The average that lies",
    blocks: [
      <P>Three marks, one average. You store the average in a <code>double</code>, so it should keep its decimals. Move the sliders:</P>,
      <AverageTrap />,
      <KeyIdea>Values move between boxes all the time. Sometimes Java converts them for you; sometimes you must convert them yourself with a <strong>cast</strong>: the type in brackets, like <code>(double)</code>.</KeyIdea>,
    ],
  },
  {
    label: "Small to Big", kicker: "WIDENING vs NARROWING", title: "The cup analogy",
    blocks: [
      <P>Pour a small cup into a big cup: nothing spills. Pour a big cup into a small cup: it may overflow. Pick any two types:</P>,
      <CupLadder />,
      <div className="fh-two">
        <CodeBlock title="Widening (automatic, safe)" code={`int a = 10;\ndouble d = a;\nSystem.out.println(d);  // 10.0`} />
        <CodeBlock title="Narrowing (manual cast, may lose data)" code={`double p = 9.78;\nint q = (int) p;\nSystem.out.println(q);  // 9`} />
      </div>,
      <Note color={T.orange} icon="🔧">C quietly lets you write <code>int q = p;</code> and chops the decimals without a word (at most a warning). Java refuses to compile it until you write the cast. The lost data is now <em>your</em> visible decision.</Note>,
      <KeyIdea><strong>Widening</strong> (small → big) is automatic. <strong>Narrowing</strong> (big → small) needs a cast and can lose data.</KeyIdea>,
    ],
  },
  {
    label: "What Spills", kicker: "NARROWING UP CLOSE", title: "Exactly what gets lost",
    blocks: [
      <P>A cast never rounds and never complains at run time. It just keeps what fits. Slide and watch:</P>,
      <SpillLab />,
      <P>Letters are numbers too. Every <code>char</code> is stored as its Unicode number:</P>,
      <CharCodes />,
      <KeyIdea>double → int <strong>chops</strong> the decimals (towards zero). A whole number too big for its new box <strong>wraps round</strong>. A char ↔ int cast swaps a letter for its code.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Pour, cast, fix",
    blocks: [
      <P>Real Java now. Watch where the brackets go: <code>(int) price</code>, not <code>int(price)</code> as in Python.</P>,
      E.pour,
      E.predict,
      E.fixAvg,
      E.fixCast,
      <KeyIdea>Casting is how values move between boxes. Next: the boxes themselves, with names, that change their values as a program runs: variables.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which conversion happens automatically in Java?", options: ["double → int", "long → int", "int → double", "int → byte"], answer: 2, explain: "int → double is widening (small cup into big cup), so Java does it for you. The others are narrowing and need a cast." },
  { q: "What does (int) 9.99 give?", options: ["10", "9", "9.0", "A compile error"], answer: 1, explain: "A cast to int chops the decimal part off. It never rounds." },
  { q: "int total = 10; double avg = total / 4; What is avg?", options: ["2.5", "2.0", "2", "3.0"], answer: 1, explain: "total / 4 is int ÷ int = 2. Only then is it widened into the double box: 2.0. Write (double) total / 4 to get 2.5." },
  { q: "Narrowing conversion is also called…", options: ["Implicit casting", "Explicit casting", "Automatic promotion", "Boxing"], answer: 1, explain: "Narrowing must be written out by you, so it is explicit. Widening happens by itself: implicit." },
];

export default function Unit4_2(props) {
  return (
    <LessonShell {...props} unitId="Unit4_2" crumb="MODULE 4 › LESSON 4.2" title="Pouring Between Boxes: Type Casting"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 4.3 — Labelled Boxes", text: "Declare a variable, give it a value, change it, and watch the box keep only the latest. Plus the naming rules javac enforces." }} />
  );
}
