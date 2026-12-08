import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── The Need: magic numbers vs one named constant ──
const MAGIC = [
  { text: "if (marks > ", v: "max", after: ") marks = ", v2: "max", end: ";" },
  { text: "System.out.println(marks + \"/\" + ", v: "max", end: ");" },
  { text: "double pct = marks * ", v: "pct", after: ".0 / ", v2: "max", end: ";" },
];

function MagicNumbers() {
  const [mode, setMode] = useState("magic");
  const [changed, setChanged] = useState(false);
  const maxVal = changed ? 50 : 100;
  const show = (kind) => {
    if (mode === "const") return kind === "pct" ? <span style={{ color: T.num }}>100</span> : <strong style={{ color: T.purple }}>MAX_MARKS</strong>;
    const val = changed ? 50 : 100;
    const wrong = changed && kind === "pct";
    return <span style={{ color: wrong ? T.red : changed ? T.green : T.num, fontWeight: changed ? 700 : 400, textDecoration: wrong ? "underline wavy" : "none" }}>{val}</span>;
  };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        <button onClick={() => { setMode("magic"); setChanged(false); }} style={pill(mode === "magic", T.orange)}>100 typed everywhere</button>
        <button onClick={() => { setMode("const"); setChanged(false); }} style={pill(mode === "const", T.green)}>one named constant</button>
      </div>
      <pre style={{ margin: 0, border: `1px solid ${T.border}`, borderRadius: 10, background: T.codeBg, padding: "10px 14px", fontFamily: CODE_FONT, fontSize: 14, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>
        {mode === "const" && <>final int MAX_MARKS = <strong style={{ color: changed ? T.green : T.num }}>{maxVal}</strong>;{"\n\n"}</>}
        {MAGIC.map((l, i) => <div key={i}>{l.text}{show(l.v)}{l.after}{l.v2 && show(l.v2)}{l.end}</div>)}
      </pre>
      <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap", alignItems: "center" }}>
        {!changed
          ? <button onClick={() => setChanged(true)} style={pill(true, T.blue)}>{mode === "magic" ? "Exam is now out of 50: replace every 100 with 50" : "Exam is now out of 50: change MAX_MARKS"}</button>
          : <button onClick={() => setChanged(false)} style={pill(false)}>↺ Undo</button>}
      </div>
      <div style={{ fontSize: 13.5, color: changed && mode === "magic" ? T.red : T.slate, marginTop: 8 }}>
        {!changed ? "100 appears five times, but one of them means something different: 'per cent'."
          : mode === "magic" ? "Find-and-replace also changed the 100 in the percentage formula. Now every percentage is half what it should be, and nothing warns you."
            : "One edit, at the top. The percentage's 100 was never touched because it was never MAX_MARKS."}
      </div>
    </div>
  );
}

// ── The lock: try to change a final variable ──
function Lock() {
  const [fin, setFin] = useState(true);
  const [tried, setTried] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        <button onClick={() => { setFin(true); setTried(false); }} style={pill(fin, T.purple)}>with final</button>
        <button onClick={() => { setFin(false); setTried(false); }} style={pill(!fin, T.orange)}>without final</button>
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ border: `2px solid ${fin ? T.purple : T.teal}`, borderRadius: 12, padding: "8px 16px", background: tint(fin ? T.purple : T.teal, "0A") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: fin ? T.purple : T.teal, letterSpacing: 1.2 }}>{fin ? "🔒 final double PI" : "double PI"}</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 26, fontWeight: 700 }}>{tried && !fin ? "3.0" : "3.14159"}</div>
        </div>
        <button onClick={() => setTried(true)} style={{ ...pill(true, T.blue), fontFamily: CODE_FONT }}>PI = 3.0;</button>
        {tried && <button onClick={() => setTried(false)} style={pill(false)}>↺</button>}
      </div>
      {tried && (
        <div style={{ marginTop: 10, background: T.termBg, color: fin ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 10, padding: "10px 12px", whiteSpace: "pre-wrap" }}>
          {fin ? "Main.java:5: error: cannot assign a value to final variable PI\n        PI = 3.0;\n        ^\n1 error" : "(compiles fine)\nEvery circle area in the program is now wrong, and nobody was told."}
        </div>
      )}
    </div>
  );
}

// ── Constants you already have ──
const LIB = [
  ["Math.PI", "3.141592653589793", "The ratio of a circle's circumference to its diameter."],
  ["Integer.MAX_VALUE", "2147483647", "The biggest int: the edge you hit in Lesson 4.1."],
  ["Integer.MIN_VALUE", "-2147483648", "Where the odometer wrapped to."],
  ["Long.MAX_VALUE", "9223372036854775807", "The biggest long."],
];

function LibConstants() {
  const [open, setOpen] = useState({});
  return (
    <div style={{ margin: "6px 0 10px", display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
      {LIB.map(([n, v, why], i) => (
        <div key={n} onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ cursor: "pointer", border: `1.5px solid ${T.purple}`, borderRadius: 10, padding: "10px 12px", background: open[i] ? tint(T.purple, "0C") : T.card }}>
          <div style={{ fontFamily: CODE_FONT, fontSize: 14.5, fontWeight: 700, color: T.purple }}>{n}</div>
          {open[i] ? <><div style={{ fontFamily: CODE_FONT, fontSize: 13.5, marginTop: 4 }}>{v}</div><div style={{ fontSize: 12.5, color: T.slate, marginTop: 4 }}>{why}</div></> : <div style={{ fontSize: 12.5, color: T.muted, marginTop: 4 }}>Guess its value, then tap</div>}
        </div>
      ))}
    </div>
  );
}

// ── Exercises ──
const REPORT = `public class Main {
    public static void main(String[] args) {
        final int MAX_MARKS = 50;
        final int PASS_MARK = 20;

        int marks = 38;
        double percent = marks * 100.0 / MAX_MARKS;

        System.out.println("Marks: " + marks + "/" + MAX_MARKS);
        System.out.println("Percent: " + percent);
        System.out.println("Passed: " + (marks >= PASS_MARK));
    }
}`;

const PREDICT = `public class Main {
    public static void main(String[] args) {
        final int DAYS_IN_WEEK = 7;
        int weeks = 3;
        System.out.println(DAYS_IN_WEEK * weeks);

        final double PI = 3.14;
        int r = 2;
        System.out.println(PI * r * r);
    }
}`;

export const EXERCISES = {
  report: {
    id: "report", kind: "type", title: "Marks with named limits",
    task: <>Type it and press ▶ Run. Two constants, used by name. <code>marks &gt;= PASS_MARK</code> gives <code>true</code> or <code>false</code> (Module 5 has all the operators).</>,
    show: REPORT, typeLines: [1, 3, 4, 7], solution: REPORT,
    hints: ["final int MAX_MARKS = 50;", "100.0 (with .0) keeps the division a double.", "The brackets around (marks >= PASS_MARK) matter: they make Java compare first, then join the text."],
    tests: [{ expect: "Marks: 38/50\nPercent: 76.0\nPassed: true" }],
    requires: [{ re: /final\s+int\s+MAX_MARKS/, msg: "MAX_MARKS must be a final int." }, { re: /final\s+int\s+PASS_MARK/, msg: "PASS_MARK must be a final int." }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: constants at work",
    task: <>A constant is used exactly like a variable, it just can't be changed. Type exactly what Java prints.</>,
    code: PREDICT, solution: "21\n12.56",
    hints: ["7 × 3", "3.14 × 2 × 2"],
  },
  fixFinal: {
    id: "fixFinal", kind: "fix", title: "Bug: changing the unchangeable",
    task: <>A shop adds 18% GST. During a festival the rate drops to 8%, so someone tried to change the GST rate itself. It should print <code>Price: 1180.0</code> and then <code>Festival price: 1080.0</code>. Keep <code>GST_RATE</code> final; add a second constant <code>FESTIVAL_GST</code> for the festival rate instead.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        final double GST_RATE = 0.18;
        double base = 1000;

        System.out.println("Price: " + base * (1 + GST_RATE));

        GST_RATE = 0.08;
        System.out.println("Festival price: " + base * (1 + GST_RATE));
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        final double GST_RATE = 0.18;
        double base = 1000;

        System.out.println("Price: " + base * (1 + GST_RATE));

        final double FESTIVAL_GST = 0.08;
        System.out.println("Festival price: " + base * (1 + FESTIVAL_GST));
    }
}`,
    hints: ["GST_RATE is final: delete the line that changes it.", "Add: final double FESTIVAL_GST = 0.08;", "Use FESTIVAL_GST in the second println."],
    tests: [{ expect: "Price: 1180.0\nFestival price: 1080.0" }],
    requires: [{ re: /final\s+double\s+GST_RATE\s*=\s*0\.18/, msg: "Keep final double GST_RATE = 0.18;" }, { re: /final\s+double\s+FESTIVAL_GST\s*=\s*0\.08/, msg: "Add final double FESTIVAL_GST = 0.08;" }],
    forbids: [{ re: /GST_RATE\s*=\s*(?!=)[^;]*;[\s\S]*GST_RATE\s*=(?!=)/, msg: "GST_RATE is assigned twice. A final variable gets its value once." }],
  },
  myConst: {
    id: "myConst", kind: "make", title: "Your own rule book",
    task: <>Pick a real rule with fixed numbers: hostel fees per month, a bus fare per km, minimum attendance percent. Store at least <strong>two</strong> fixed values as <code>final</code> constants with <code>UPPER_CASE</code> names, and use both in a calculation that you print.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        // two final constants

        // a calculation that uses both, printed
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        final int FEE_PER_MONTH = 4500;
        final int MONTHS = 10;

        int yearly = FEE_PER_MONTH * MONTHS;
        System.out.println("Hostel fee for the year: " + yearly);
    }
}`,
    hints: ["final int FEE_PER_MONTH = 4500;", "Names in UPPER_CASE, words joined with _", "Use both in one calculation, then print the result."],
    validate: (code) => {
      const names = [...code.matchAll(/final\s+\w+\s+([A-Z][A-Z0-9_]*)\s*=/g)].map((m) => m[1]);
      if (names.length < 2) return "Declare at least two final constants with UPPER_CASE names, like final int MONTHS = 10;";
      const body = code.replace(/final\s+\w+\s+[A-Z][A-Z0-9_]*\s*=[^;]*;/g, "");
      const unused = names.filter((n) => !new RegExp(`\\b${n}\\b`).test(body));
      return unused.length ? `Use ${unused.join(" and ")} in your calculation.` : null;
    },
    tests: [{ check: (out) => (out.trim() ? null : "Print the result of your calculation.") }],
    success: "Named, locked, and readable: your numbers now explain themselves.",
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY CONSTANTS?", title: "The 100 that wasn't",
    blocks: [
      <P>A marks program uses the number 100 in several places. The university changes the exam to be out of 50. Try updating it both ways:</P>,
      <MagicNumbers />,
      <KeyIdea>A bare number in code is a <strong>magic number</strong>: nobody can tell what it means. Give a fixed value a name once, and both humans and find-and-replace stop making mistakes.</KeyIdea>,
    ],
  },
  {
    label: "final", kicker: "THE KEYWORD", title: "A box with a lock",
    blocks: [
      <P>Add <code>final</code> before the type, and the variable gets its value once and can never be changed. Try to change PI:</P>,
      <Lock />,
      <div className="fh-two">
        <CodeBlock title="Java" code={`final double PI = 3.14159;\nfinal int MAX_MARKS = 100;\n\nPI = 3.14;  // ✗ compile error`} />
        <CodeBlock title="C (what you used before)" code={`#define MAX_MARKS 100\n/* text pasted in by the preprocessor,\n   no type, no checks */\n\nconst double PI = 3.14159;`} />
      </div>,
      <Note color={T.blue} icon="ℹ️">The browser's compiler words it differently: "The final local variable PI cannot be assigned". Same meaning.</Note>,
      <KeyIdea>A <strong>constant</strong> is a variable declared with <code>final</code>: its value cannot change after it is set. By convention its name is in <code>UPPER_CASE</code>, with <code>_</code> between words.</KeyIdea>,
    ],
  },
  {
    label: "Constants Everywhere", kicker: "STATIC FINAL", title: "Java's own constants",
    blocks: [
      <P>Java's libraries are full of constants. They are written <code>static final</code> inside a class: one shared copy (Lesson 4.4) that can never change. Guess each value before you tap:</P>,
      <LibConstants />,
      <CodeBlock title="A class constant, shared by every object" code={`class Student {\n    static final int MAX_MARKS = 100;  // one copy, locked\n    String name;                       // one per object\n}\n\n// anywhere: Student.MAX_MARKS`} />,
      <KeyIdea><code>final</code> on a local: one locked value inside a method. <code>static final</code> on a field: one locked value for the whole class. You'll use the second in the capstone.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Lock your numbers",
    blocks: [
      <P>Constants in real Java, then a bug where someone tried to change one.</P>,
      E.report,
      E.predict,
      E.fixFinal,
      <P>Your turn:</P>,
      E.myConst,
      <KeyIdea>Types, casting, variables of three kinds, constants: that is everything a box can be. The capstone puts all of it into one Student Report.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which keyword makes a Java variable a constant?", options: ["const", "static", "final", "#define"], answer: 2, explain: "final. const is a reserved word in Java but does nothing, and #define is C's preprocessor." },
  { q: "final int MAX = 10; MAX = 20; What happens?", options: ["MAX becomes 20", "MAX stays 10, no error", "Compile error: cannot assign a value to final variable MAX", "Run-time crash"], answer: 2, explain: "javac checks it before the program ever runs. A final variable gets exactly one value." },
  { q: "By convention, how is a constant named?", options: ["maxMarks", "MaxMarks", "MAX_MARKS", "max-marks"], answer: 2, explain: "Constants use UPPER_CASE with underscores, so readers know at a glance the value never changes." },
  { q: "Why use a named constant instead of typing 100 everywhere?", options: ["It runs faster", "One change updates every use, and the name explains what the number means", "Java won't accept plain numbers", "It saves memory"], answer: 1, explain: "The benefit is for people: readable code and a single place to change a rule." },
];

export default function Unit4_5(props) {
  return (
    <LessonShell {...props} unitId="Unit4_5" crumb="MODULE 4 › LESSON 4.5" title="Locked Boxes: Constants"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 4.6 — Capstone: Student Report", text: "Every type, a cast, three kinds of variables and a constant, in one report card you build step by step." }} />
  );
}
