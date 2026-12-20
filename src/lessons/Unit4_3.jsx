import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── The Need: a scoreboard that must change ──
function Scoreboard() {
  const [runs, setRuns] = useState(0);
  const [log, setLog] = useState([]);
  const hit = (r) => { setRuns(runs + r); setLog([...log, r].slice(-8)); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ border: `2px solid ${T.teal}`, borderRadius: 12, padding: "8px 16px", background: tint(T.teal, "0A"), minWidth: 120 }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.teal, letterSpacing: 1.2 }}>int runs</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 30, fontWeight: 700 }}>{runs}</div>
        </div>
        {[1, 2, 4, 6].map((r) => <button key={r} onClick={() => hit(r)} style={{ ...pill(true, T.blue), fontFamily: CODE_FONT }}>runs = runs + {r};</button>)}
        <button onClick={() => { setRuns(0); setLog([]); }} style={pill(false)}>↺ New innings</button>
      </div>
      <div style={{ fontSize: 13, color: T.slate, marginTop: 8 }}>
        {log.length ? <>Balls so far: {log.join(", ")}. The box holds only the latest total, never the history.</> : "Score some runs. One box, one name, a value that keeps changing."}
      </div>
    </div>
  );
}

// ── Anatomy of a declaration ──
const PARTS = [
  ["int", T.blue, "Type", "What kind of box: here, a whole number (Lesson 4.1)."],
  ["marks", T.teal, "Name", "The label on the box. You use it to read or change the value."],
  ["=", T.orange, "Assignment", "Not 'equals' as in maths: it means 'put the value on the right into the box on the left'."],
  ["85", T.green, "Value", "What goes in the box first: the initial value."],
  [";", T.purple, "Semicolon", "Every statement ends with one."],
];

function Anatomy() {
  const [i, setI] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", fontFamily: CODE_FONT, fontSize: 26 }}>
        {PARTS.map(([tok, col], k) => (
          <span key={k} onMouseEnter={() => setI(k)} onClick={() => setI(k)} style={{ cursor: "pointer", padding: "4px 10px", borderRadius: 8, border: `2px solid ${i === k ? col : "transparent"}`, background: i === k ? tint(col, "14") : "transparent", color: col, fontWeight: 700 }}>{tok}</span>
        ))}
      </div>
      <div style={{ marginTop: 8, fontSize: 14.5, color: T.slate }}><strong style={{ color: PARTS[i][1] }}>{PARTS[i][2]}:</strong> {PARTS[i][3]}</div>
      <div className="fh-two" style={{ marginTop: 12 }}>
        <CodeBlock title="Three ways to write it" code={`int marks;          // declare only\nmarks = 85;         // assign later\n\nint year = 2026;    // declare + initialise\n\nint a = 5, b = 10;  // several at once`} />
        <CodeBlock title="Changing a value" code={`int score = 10;     // created with 10\nscore = 25;         // no 'int' again!\nscore = score + 5;  // reads 25, stores 30`} />
      </div>
    </div>
  );
}

// ── Step-through trace with a memory panel ──
const STEPS = [
  { code: "int score = 10;", mem: { score: 10 }, note: "A new box called score is made, and 10 goes in." },
  { code: "int wickets = 0;", mem: { score: 10, wickets: 0 }, note: "A second box." },
  { code: "score = 25;", mem: { score: 25, wickets: 0 }, note: "The old 10 is thrown away. A box keeps only one value.", hi: "score" },
  { code: "score = score + 5;", mem: { score: 30, wickets: 0 }, note: "Right side first: read score (25), add 5. Then store 30 back into score.", hi: "score" },
  { code: "wickets = wickets + 1;", mem: { score: 30, wickets: 1 }, note: "Same pattern: read, add, store back.", hi: "wickets" },
  { code: "int total = score * 2;", mem: { score: 30, wickets: 1, total: 60 }, note: "A new box made from an old one. score itself doesn't change.", hi: "total" },
];

function Trace() {
  const [s, setS] = useState(0);
  const st = STEPS[s];
  return (
    <div style={{ margin: "6px 0 10px", display: "grid", gridTemplateColumns: "minmax(240px, 1fr) minmax(200px, 1fr)", gap: 14 }}>
      <div>
        <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, background: T.codeBg, padding: "8px 0", fontFamily: CODE_FONT, fontSize: 14 }}>
          {STEPS.map((x, k) => (
            <div key={k} style={{ padding: "3px 12px", background: k === s ? tint(T.amber, "33") : "transparent", color: k > s ? T.muted : T.text }}>{k === s ? "▶ " : "  "}{x.code}</div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
          <button onClick={() => setS(Math.max(0, s - 1))} style={pill(false)}>◀ Back</button>
          <button onClick={() => setS(Math.min(STEPS.length - 1, s + 1))} style={pill(true, T.blue)}>Next ▶</button>
        </div>
      </div>
      <div>
        <div style={{ border: `1.5px solid ${T.teal}`, borderRadius: 12, padding: "10px 12px", background: tint(T.teal, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.teal, letterSpacing: 1.2, marginBottom: 6 }}>MEMORY</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {Object.entries(st.mem).map(([k, v]) => (
              <div key={k} style={{ border: `2px solid ${st.hi === k ? T.amber : T.teal}`, borderRadius: 8, background: T.card, padding: "6px 10px", minWidth: 70, textAlign: "center" }}>
                <div style={{ fontFamily: CODE_FONT, fontSize: 12, color: T.teal }}>{k}</div>
                <div style={{ fontFamily: CODE_FONT, fontSize: 20, fontWeight: 700 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ fontSize: 13.5, color: T.slate, marginTop: 8 }}>{st.note}</div>
      </div>
    </div>
  );
}

// ── Naming rules sorter ──
const NAMES = [
  ["studentName", true, "camelCase: the Java style for variables."],
  ["1stMark", false, "A name can't start with a digit. Try firstMark or mark1."],
  ["total marks", false, "No spaces. Write totalMarks."],
  ["_total", true, "Underscore is allowed (but not _ on its own)."],
  ["$price", true, "Dollar is allowed, though rarely used."],
  ["class", false, "class is a keyword: it already means something in Java."],
  ["my-var", false, "A hyphen is read as minus. Use myVar."],
  ["marks1", true, "Digits are fine after the first character."],
  ["int", false, "Keyword. You can't name a box after a type."],
];

function NameSorter() {
  const [pick, setPick] = useState({});
  const right = NAMES.filter((n, i) => pick[i] !== undefined && pick[i] === n[1]).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "grid", gap: 6, gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))" }}>
        {NAMES.map(([n, ok, why], i) => {
          const p = pick[i];
          const col = p === undefined ? T.border : p === ok ? T.green : T.red;
          return (
            <div key={n} style={{ border: `1.5px solid ${col}`, borderRadius: 10, background: T.card, padding: "7px 10px" }}>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <span style={{ flex: 1, fontFamily: CODE_FONT, fontSize: 14.5 }}>{n}</span>
                <button onClick={() => setPick({ ...pick, [i]: true })} style={{ ...pill(p === true, T.green), padding: "3px 10px", fontSize: 12.5 }}>valid</button>
                <button onClick={() => setPick({ ...pick, [i]: false })} style={{ ...pill(p === false, T.red), padding: "3px 10px", fontSize: 12.5 }}>invalid</button>
              </div>
              {p !== undefined && <div style={{ fontSize: 12.5, color: p === ok ? T.green : T.red, marginTop: 4 }}>{p === ok ? "✓ " : "✗ "}{why}</div>}
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>{right} / {NAMES.length} right</div>
    </div>
  );
}

// ── Exercises ──
const SCORE = `public class Main {
    public static void main(String[] args) {
        int runs = 0;
        runs = runs + 4;
        runs = runs + 6;
        System.out.println("Runs: " + runs);

        int balls = 2;
        double strikeRate = (double) runs / balls * 100;
        System.out.println("Strike rate: " + strikeRate);
    }
}`;

const PREDICT = `public class Main {
    public static void main(String[] args) {
        int a = 5;
        int b = a;
        a = 9;
        System.out.println(a);
        System.out.println(b);
        b = b + a;
        System.out.println(b);
    }
}`;

export const EXERCISES = {
  score: {
    id: "score", kind: "type", title: "A changing score",
    task: <>Type it and press ▶ Run. <code>runs</code> is declared once, then changed twice. The strike rate uses the cast from Lesson 4.2.</>,
    show: SCORE, typeLines: [4, 6, 9], solution: SCORE,
    hints: ["Declare with the type once: int runs = 0;", "Change it without the type: runs = runs + 4;", "(double) runs / balls * 100 keeps the decimals."],
    tests: [{ expect: "Runs: 10\nStrike rate: 500.0" }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: copy, then change",
    task: <><code>int b = a;</code> copies the value. When <code>a</code> changes later, does <code>b</code> change too? Type exactly what Java prints.</>,
    code: PREDICT, solution: "9\n5\n14",
    hints: ["b got a copy of 5. Changing a later doesn't reach into b's box.", "Last line: b (5) + a (9)."],
  },
  fixVars: {
    id: "fixVars", kind: "fix", title: "Bug: three variable mistakes",
    task: <>It should print <code>Attendance: 42</code> and then <code>Attendance: 43</code>. javac reports three problems: a bad name, a box declared twice, and a box with nothing in it. Fix them.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int 1stDay;
        int present;
        System.out.println("Attendance: " + present);
        int present = present + 1;
        System.out.println("Attendance: " + present);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int present = 42;
        System.out.println("Attendance: " + present);
        present = present + 1;
        System.out.println("Attendance: " + present);
    }
}`,
    hints: ["1stDay starts with a digit, and it isn't used anyway: delete that line.", "present is printed before it has a value. Give it 42 when you declare it.", "Changing a value doesn't repeat the type: present = present + 1;"],
    tests: [{ expect: "Attendance: 42\nAttendance: 43" }],
    forbids: [{ re: /\b(int|double)\s+\d/, msg: "A variable name can't start with a digit." }],
  },
  wallet: {
    id: "wallet", kind: "make", title: "Your canteen wallet",
    task: <>You start the day with some money in a <code>double</code> variable (say ₹200.0). Spend money on <strong>at least two</strong> things by changing the <strong>same</strong> variable (no new variable for each purchase), printing the balance after each one.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        double wallet = 200.0;
        System.out.println("Start: " + wallet);

        // spend on something, print

        // spend on something else, print
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        double wallet = 200.0;
        System.out.println("Start: " + wallet);

        wallet = wallet - 45.5;
        System.out.println("After dosa: " + wallet);

        wallet = wallet - 20;
        System.out.println("After tea: " + wallet);
    }
}`,
    hints: ["Subtract and store back: wallet = wallet - 45.5;", "Don't write double again: the box already exists.", "Print after each purchase."],
    requires: [{ re: /(\w+)\s*=\s*\1\s*-[\s\S]*\b\1\s*=\s*\1\s*-/, msg: "Change the same variable at least twice, like wallet = wallet - 45.5;" }],
    tests: [{
      check: (out) => {
        const l = out.replace(/\r/g, "").split("\n").map((s) => s.trim()).filter(Boolean);
        if (l.length < 3) return "Print the starting balance and the balance after each purchase (three lines or more).";
        const nums = l.map((s) => parseFloat((s.match(/-?\d+(\.\d+)?\s*$/) || [])[0]));
        if (nums.some(isNaN)) return "End every line with the balance, like After tea: 134.5";
        for (let i = 1; i < nums.length; i++) if (!(nums[i] < nums[i - 1])) return "Each balance should be less than the one before: you're spending money.";
        return null;
      },
    }],
    success: "One box, many values over time: that is what a variable is.",
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY VARIABLES?", title: "A score that keeps changing",
    blocks: [
      <P>A cricket scoreboard can't print a fixed number: the runs change every ball. You need a named box whose value can be replaced as the program runs.</P>,
      <Scoreboard />,
      <KeyIdea>A <strong>variable</strong> is a named memory location that stores a value. The name stays the same; the value can change while the program runs.</KeyIdea>,
    ],
  },
  {
    label: "Anatomy", kicker: "DECLARE AND INITIALISE", title: "type name = value;",
    blocks: [
      <P>Hover over each part of the line:</P>,
      <Anatomy />,
      <Note color={T.orange} icon="🔧">In C, <code>int x;</code> inside a function holds whatever garbage was in that memory before, and the program happily prints it. Java refuses: a local variable must get a value before you read it, or javac stops with "variable might not have been initialized".</Note>,
      <KeyIdea>Write the type <strong>once</strong>, when you create the box. After that, use just the name. <code>=</code> means "store", and the right side is worked out first.</KeyIdea>,
      <Note color={T.blue} icon="⌨️">Here every value is written into the code. Want the user to type it instead, as in <code>int age = sc.nextInt();</code>? That is keyboard input with a Scanner, in Lesson 7.0. You can jump there any time; it needs only what you know by the end of Module 6.</Note>,
    ],
  },
  {
    label: "Trace It", kicker: "STEP THROUGH", title: "Watch the boxes change",
    blocks: [
      <P>Step through six lines and watch memory. The highlighted box is the one that just changed.</P>,
      <Trace />,
      <KeyIdea><code>score = score + 5</code> is not a maths equation (that would be false!). It is an instruction: read score, add 5, store the result back in score.</KeyIdea>,
    ],
  },
  {
    label: "Naming Rules", kicker: "WHAT JAVAC ACCEPTS", title: "Valid or invalid?",
    blocks: [
      <P>Names can use letters, digits, <code>_</code> and <code>$</code>, but can't start with a digit, can't contain spaces, and can't be a keyword. Judge each one:</P>,
      <NameSorter />,
      <Note color={T.blue} icon="ℹ️">Java is case-sensitive: <code>age</code>, <code>Age</code> and <code>AGE</code> are three different names. Style: variables in <code>camelCase</code>, classes in <code>PascalCase</code>, constants in <code>UPPER_CASE</code> (Lesson 4.5).</Note>,
      <KeyIdea>A good name says what's inside: <code>totalMarks</code> beats <code>t</code> or <code>x1</code>. Your future self will read this code.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Boxes that change",
    blocks: [
      <P>Create, change, read back. Then fix the three most common variable errors.</P>,
      E.score,
      E.predict,
      E.fixVars,
      <P>Your turn:</P>,
      E.wallet,
      <KeyIdea>All the variables so far live inside <code>main</code>. Next lesson: variables can also live inside objects, or be shared by a whole class.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which name is a valid Java variable name?", options: ["2ndPlace", "total-marks", "totalMarks", "public"], answer: 2, explain: "2ndPlace starts with a digit, total-marks has a hyphen (read as minus), and public is a keyword." },
  { q: "int x = 7; int y = x; x = 3; What is y?", options: ["3", "7", "10", "0"], answer: 1, explain: "y got a copy of 7. Changing x afterwards doesn't reach into y's box." },
  { q: "What does javac say about this code inside main?  int n;  System.out.println(n);", options: ["Prints 0", "Prints garbage, like C", "Error: variable n might not have been initialized", "Prints null"], answer: 2, explain: "Local variables get no default value. Java refuses to compile code that reads one before giving it a value." },
  { q: "score is already declared. Which line correctly adds 4 to it?", options: ["int score = score + 4;", "score + 4 = score;", "score = score + 4;", "score == score + 4;"], answer: 2, explain: "Don't repeat the type, and the box being stored into goes on the LEFT of =." },
];

export default function Unit4_3(props) {
  return (
    <LessonShell {...props} unitId="Unit4_3" crumb="MODULE 4 › LESSON 4.3" title="Labelled Boxes: Variables"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 4.4 — Local, Instance, Static", text: "One box per method, one per object, or one for the whole class. Where a variable is declared decides how long it lives and who shares it." }} />
  );
}
