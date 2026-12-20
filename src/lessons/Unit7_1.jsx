import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

const Cell = ({ i, v, col = T.teal, hot, onClick }) => (
  <div onClick={onClick} style={{ cursor: onClick ? "pointer" : "default", minWidth: 50, textAlign: "center" }}>
    <div style={{ border: `2px solid ${hot ? T.amber : col}`, background: hot ? tint(T.amber, "22") : tint(col, "0C"), borderRadius: 8, padding: "8px 6px", fontFamily: CODE_FONT, fontWeight: 700, fontSize: 16 }}>{v}</div>
    <div style={{ fontFamily: MONO, fontSize: 11, color: hot ? T.bronze : T.muted, marginTop: 2 }}>[{i}]</div>
  </div>
);

// ── The need: 5 variables vs one array ──
function Need() {
  const [n, setN] = useState(5);
  const [arr, setArr] = useState(false);
  const marks = Array.from({ length: n }, (_, i) => 40 + ((i * 37) % 59));
  const lines = arr
    ? [`int[] marks = new int[${n}];`, "int sum = 0;", "for (int i = 0; i < marks.length; i++) {", "    sum += marks[i];", "}"]
    : [...marks.map((m, i) => `int m${i + 1} = ${m};`), `int sum = ${marks.map((_, i) => `m${i + 1}`).join(" + ")};`];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <label style={{ fontSize: 14, color: T.slate }}>Students in the class: <strong style={{ fontFamily: CODE_FONT }}>{n}</strong>
        <input type="range" min={3} max={60} value={n} onChange={(e) => setN(+e.target.value)} style={{ width: 240, marginLeft: 8, accentColor: T.blue, verticalAlign: "middle" }} />
      </label>
      <div style={{ display: "flex", gap: 6, margin: "8px 0" }}>
        <button onClick={() => setArr(false)} style={pill(!arr, T.red)}>One variable per student</button>
        <button onClick={() => setArr(true)} style={pill(arr, T.green)}>One array</button>
      </div>
      <pre style={{ fontFamily: CODE_FONT, fontSize: 13, background: T.codeBg, border: `1.5px solid ${arr ? T.green : T.red}`, borderRadius: 10, padding: "8px 12px", maxHeight: 220, overflow: "auto", whiteSpace: "pre-wrap", wordBreak: "break-word", margin: 0 }}>{lines.join("\n")}</pre>
      <div style={{ fontSize: 13.5, marginTop: 6, color: arr ? T.green : T.red }}>
        {arr ? `Still 5 lines, whether the class has 3 students or ${n}. Change one number and you're done.` : `${lines.length} lines, and the sum line grows with every student. A class of 60 means 60 names to type, and no way to loop over m1, m2, m3…`}
      </div>
    </div>
  );
}

// ── Anatomy: declare, create, fill ──
const STEPS = [
  { code: "int[] marks;", say: "Declare: marks can refer to an array of ints. No boxes exist yet: marks holds null.", boxes: null },
  { code: "marks = new int[5];", say: "Create: new makes 5 int boxes in one row, numbered 0 to 4. Java fills every box with 0 (the default for int).", boxes: [0, 0, 0, 0, 0] },
  { code: "marks[0] = 72;", say: "Store: index 0 is the FIRST box.", boxes: [72, 0, 0, 0, 0], hot: 0 },
  { code: "marks[4] = 99;", say: "Index 4 is the LAST box: length 5 means indexes 0 to 4.", boxes: [72, 0, 0, 0, 99], hot: 4 },
  { code: "int[] marks = {72, 85, 90, 64, 99};", say: "Shortcut: declare, create and fill in one line. Java counts the values to set the length.", boxes: [72, 85, 90, 64, 99] },
];
function Anatomy() {
  const [k, setK] = useState(0);
  const s = STEPS[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ fontFamily: CODE_FONT, fontSize: 17, fontWeight: 700, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "10px 14px" }}>{s.code}</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "12px 0", minHeight: 62, alignItems: "center" }}>
        {s.boxes ? s.boxes.map((v, i) => <Cell key={i} i={i} v={v} hot={s.hot === i} />) : <span style={{ fontFamily: CODE_FONT, color: T.muted }}>marks → null (no array yet)</span>}
      </div>
      <div style={{ fontSize: 14.5, color: T.slate, minHeight: 44 }}>{s.say}</div>
      <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
        <button onClick={() => setK(Math.max(0, k - 1))} style={btnStyle(T.card, T.navy)}>◀ Back</button>
        <button onClick={() => setK(Math.min(STEPS.length - 1, k + 1))} style={btnStyle(k === STEPS.length - 1 ? T.muted : T.navy, "#fff", k === STEPS.length - 1)} disabled={k === STEPS.length - 1}>Next line ▶</button>
        <span style={{ alignSelf: "center", fontFamily: MONO, fontSize: 12, color: T.muted }}>{k + 1} / {STEPS.length}</span>
      </div>
    </div>
  );
}

// ── Default values ──
const DEF = [["int[]", "0"], ["double[]", "0.0"], ["boolean[]", "false"], ["char[]", "'\\u0000' (blank)"], ["String[]", "null"]];
function Defaults() {
  const [t, setT] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {DEF.map(([ty], i) => <button key={ty} onClick={() => setT(i)} style={{ ...pill(t === i, T.teal), fontFamily: CODE_FONT }}>new {ty.replace("[]", "")}[3]</button>)}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        {[0, 1, 2].map((i) => <Cell key={i} i={i} v={DEF[t][1].split(" ")[0]} />)}
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 6 }}>Every box of a new <code>{DEF[t][0]}</code> starts as <strong>{DEF[t][1]}</strong>, the same defaults instance variables got in Lesson 4.4.</div>
    </div>
  );
}

// ── Memory: reference on the stack, boxes on the heap ──
function Memory() {
  const [k, setK] = useState(0);
  const a = k >= 2 ? [72, 85, 100] : [72, 85, 90];
  const lines = ["int[] a = {72, 85, 90};", "int[] b = a;", "b[2] = 100;"];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div className="fh-two">
        <div>
          {lines.map((l, i) => (
            <div key={l} style={{ fontFamily: CODE_FONT, fontSize: 14.5, padding: "5px 10px", borderRadius: 6, background: i === k ? tint(T.amber, "28") : "transparent", color: i <= k ? T.text : T.muted }}>{l}</div>
          ))}
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <button onClick={() => setK(Math.max(0, k - 1))} style={btnStyle(T.card, T.navy)}>◀</button>
            <button onClick={() => setK(Math.min(2, k + 1))} style={btnStyle()}>Run next line ▶</button>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
          <div style={{ flex: "0 0 96px", border: `1.5px dashed ${T.borderStrong}`, borderRadius: 10, padding: 8 }}>
            <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze }}>STACK</div>
            {["a", ...(k >= 1 ? ["b"] : [])].map((v) => (
              <div key={v} style={{ marginTop: 6, border: `2px solid ${T.teal}`, borderRadius: 8, padding: "4px 8px", fontFamily: CODE_FONT, fontWeight: 700 }}>{v} ──→</div>
            ))}
          </div>
          <div style={{ flex: 1, border: `1.5px dashed ${T.borderStrong}`, borderRadius: 10, padding: 8 }}>
            <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze }}>HEAP</div>
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              {a.map((v, i) => <Cell key={i} i={i} v={v} hot={k === 2 && i === 2} />)}
            </div>
            <div style={{ fontFamily: MONO, fontSize: 11, color: T.muted, marginTop: 4 }}>length = 3</div>
          </div>
        </div>
      </div>
      <div style={{ fontSize: 14, color: k === 2 ? T.red : T.slate, marginTop: 8 }}>
        {k === 0 && "a lives on the stack and holds only an arrow (a reference). The three boxes live on the heap."}
        {k === 1 && "b = a copies the ARROW, not the boxes. Now two names point at one array."}
        {k === 2 && "Changing b[2] changed a[2] too: there was only ever one array. System.out.println(a[2]) prints 100."}
      </div>
    </div>
  );
}

// ── Out of bounds: C vs Java ──
function Bounds() {
  const [i, setI] = useState(2);
  const arr = [72, 85, 90, 64, 99];
  const ok = i >= 0 && i < arr.length;
  const garbage = [32767, -1094795586, 4196320, 0, 1][(i + 10) % 5];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {[-1, 0, 1, 2, 3, 4, 5, 6].map((v) => <button key={v} onClick={() => setI(v)} style={{ ...pill(i === v, v >= 0 && v < 5 ? T.blue : T.red), fontFamily: CODE_FONT }}>marks[{v}]</button>)}
      </div>
      <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>
        {arr.map((v, k) => <Cell key={k} i={k} v={v} hot={k === i} />)}
      </div>
      <div className="fh-two">
        <div style={{ border: `1.5px solid ${T.orange}`, borderRadius: 10, padding: "8px 12px", background: tint(T.orange, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.orange }}>C: printf("%d", marks[{i}]);</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 15, marginTop: 4 }}>{ok ? arr[i] : garbage}</div>
          <div style={{ fontSize: 13, color: ok ? T.slate : T.red }}>{ok ? "Fine." : "No error. C reads whatever bytes sit next to the array: a silent wrong answer, or a crash later."}</div>
        </div>
        <div style={{ border: `1.5px solid ${ok ? T.green : T.red}`, borderRadius: 10, padding: "8px 12px", background: tint(ok ? T.green : T.red, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: ok ? T.green : T.red }}>Java: System.out.println(marks[{i}]);</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: ok ? 15 : 12.5, marginTop: 4, wordBreak: "break-word" }}>{ok ? arr[i] : `Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index ${i} out of bounds for length 5`}</div>
          <div style={{ fontSize: 13, color: ok ? T.slate : T.red }}>{ok ? "Fine." : "Java checks every index and stops at once, telling you the bad index and the length."}</div>
        </div>
      </div>
    </div>
  );
}

// ── Exercises ──
const FIRST = `public class Main {
    public static void main(String[] args) {
        int[] marks = {72, 85, 90, 64, 99};
        System.out.println("First: " + marks[0]);
        System.out.println("Last: " + marks[4]);
        System.out.println("Length: " + marks.length);
    }
}`;

const ALIAS = `public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = a;
        b[0] = 50;
        int x = a[1];
        x = 99;
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(b.length);
    }
}`;

export const EXERCISES = {
  first: {
    id: "first", kind: "type", title: "Your first array",
    task: <><strong>The question:</strong> keep five marks in one array, then print the first mark, the last mark and how many marks there are. Once it runs, change <code>marks[4]</code> to <code>marks[5]</code> and run again to meet the exception.</>,
    show: FIRST, typeLines: [1, 3, 4, 6], solution: FIRST,
    hints: ["int[] marks = {72, 85, 90, 64, 99};  (curly braces, commas)", "The first box is marks[0]; .length has no brackets."],
    tests: [{ expect: "First: 72\nLast: 99\nLength: 5" }],
    requires: [{ re: /int\s*\[\]\s*marks/, msg: "Declare marks as int[]." }, { re: /marks\.length/, msg: "Print marks.length." }],
  },
  alias: {
    id: "alias", kind: "predict", title: "Predict: two names, one array",
    task: <><strong>The question:</strong> <code>b = a</code> gives the array a second name, and <code>x</code> takes one value out of it. After the changes, what do <code>a[0]</code>, <code>a[1]</code> and <code>b.length</code> print? Draw the stack and heap on paper: which lines change the array, and which only change a copy?</>,
    code: ALIAS, solution: "50\n2\n3",
    hints: ["b = a copies the arrow, so b[0] = 50 changes a[0].", "x = a[1] copies the VALUE 2 into x. Changing x doesn't touch the array."],
  },
  fixArr: {
    id: "fixArr", kind: "fix", title: "Bug: C habits",
    task: <><strong>The question:</strong> keep the days in each month of a year in an array, print the days in month 1, and add them all up. It should print <code>Day 1: 31</code> then <code>Days in a year: 365</code>. A C programmer wrote it: fix the declaration, the first index and the length.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int days[12] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
        System.out.println("Day 1: " + days[1]);
        int total = 0;
        for (int i = 0; i < days.length(); i++) {
            total += days[i];
        }
        System.out.println("Days in a year: " + total);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int[] days = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
        System.out.println("Day 1: " + days[0]);
        int total = 0;
        for (int i = 0; i < days.length; i++) {
            total += days[i];
        }
        System.out.println("Days in a year: " + total);
    }
}`,
    hints: ["Java never puts the size in the declaration: int[] days = {…};", "The first month is days[0].", "length is a field, not a method: days.length (no brackets). Strings use length(); arrays don't."],
    tests: [{ expect: "Day 1: 31\nDays in a year: 365" }],
    forbids: [{ re: /"Day 1: 31"/, msg: "Print days[0], not the typed number." }, { re: /365/, msg: "Let the loop add up the total." }],
  },
  makeWeek: {
    id: "makeWeek", kind: "make", title: "Make: a week of steps",
    task: <><strong>The question:</strong> keep a week of step counts in an array that starts as all zeros, record two days, and read three days back. Create <code>int[] steps = new int[7];</code>. Store <code>4000</code> in the first day and <code>9000</code> in the last day, using <code>steps.length - 1</code> for the last index. Print <code>Mon: 4000</code>, <code>Wed: 0</code> and <code>Sun: 9000</code>, reading each from the array.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int[] steps = new int[7];
        // store, then print three days
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int[] steps = new int[7];
        steps[0] = 4000;
        steps[steps.length - 1] = 9000;
        System.out.println("Mon: " + steps[0]);
        System.out.println("Wed: " + steps[2]);
        System.out.println("Sun: " + steps[6]);
    }
}`,
    hints: ["steps[0] = 4000;", "steps[steps.length - 1] = 9000;  (7 - 1 = 6, the last box)", "Wednesday is the third day: index 2. Its box still holds the default 0."],
    tests: [{ expect: "Mon: 4000\nWed: 0\nSun: 9000" }],
    requires: [{ re: /new\s+int\s*\[\s*7\s*\]/, msg: "Create the array with new int[7]." }, { re: /steps\.length\s*-\s*1/, msg: "Use steps.length - 1 for the last index." }],
    forbids: [{ re: /"(Mon|Wed|Sun): \d/, msg: "Read each value from the array, don't type it." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Why Arrays?", kicker: "THE NEED", title: "Sixty students, sixty variables?",
    blocks: [
      <P>Your loops from Module 6 can repeat anything, but they can't loop over <code>m1</code>, <code>m2</code>, <code>m3</code>: those are separate names. Slide up the class size:</P>,
      <Need />,
      <P>An array is a <strong>row of numbered lockers</strong> with one name on the whole row. The locker number (the <strong>index</strong>) can be a variable, so a loop can visit every locker.</P>,
      <KeyIdea>An array stores many values of <strong>one type</strong> under <strong>one name</strong>; each value is reached by its index: <code>marks[i]</code>.</KeyIdea>,
    ],
  },
  {
    label: "Anatomy", kicker: "DECLARE · CREATE · FILL", title: "int[] marks = new int[5];",
    blocks: [
      <P>Step through each line and watch the lockers appear:</P>,
      <Anatomy />,
      <P>New boxes are never empty in Java. Pick a type:</P>,
      <Defaults />,
      <Note color={T.orange} icon="🔁">C vs Java: in C you write <code>int marks[5];</code> and the boxes hold leftover garbage. In Java the brackets go with the type, <code>int[] marks</code>, the size goes after <code>new</code>, and every box starts at a safe default. (<code>int marks[]</code> also compiles, but <code>int[]</code> is the Java style.)</Note>,
      <KeyIdea>Indexes run from <strong>0 to length − 1</strong>. <code>marks.length</code> (no brackets) tells you how many boxes there are, and it never changes once the array is made.</KeyIdea>,
    ],
  },
  {
    label: "In Memory", kicker: "STACK AND HEAP", title: "The name is an arrow",
    blocks: [
      <P>From Lesson 2.3: objects live on the heap, and variables hold arrows to them. An array is an object. Run the three lines:</P>,
      <Memory />,
      <KeyIdea><code>b = a</code> copies the <strong>reference</strong>, not the boxes. Two names, one array: a change through either name shows up in both.</KeyIdea>,
    ],
  },
  {
    label: "Out of Bounds", kicker: "GOTCHA", title: "marks[5] in a 5-box array",
    blocks: [
      <P>Ask for a box that doesn't exist. Try <code>-1</code>, <code>5</code> and <code>6</code>:</P>,
      <Bounds />,
      <KeyIdea>Java checks every index at run time. A wrong index is a loud <code>ArrayIndexOutOfBoundsException</code>, never a silent wrong answer: one of the "robust" features from Lesson 1.5.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Make, read, break",
    blocks: [
      <P>Four programs. Draw the boxes on paper if you get stuck.</P>,
      E.first,
      E.alias,
      E.fixArr,
      E.makeWeek,
      <KeyIdea>The index can be a variable, so <code>for (int i = 0; i &lt; marks.length; i++)</code> visits every box. That's Lesson 7.2.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "int[] a = new int[4]; What are the valid indexes?", options: ["1 to 4", "0 to 4", "0 to 3", "Any int"], answer: 2, explain: "Length 4 means indexes 0, 1, 2, 3. a[4] throws ArrayIndexOutOfBoundsException." },
  { q: "What does a new double[3] hold before you store anything?", options: ["Garbage values", "0.0, 0.0, 0.0", "null", "It won't compile"], answer: 1, explain: "Java fills new arrays with defaults: 0 for int, 0.0 for double, false for boolean, null for objects." },
  { q: "int[] a = {5, 6}; int[] b = a; b[0] = 9; What is a[0]?", options: ["5", "9", "6", "Compile error"], answer: 1, explain: "b = a copies the reference. Both names point at the same array, so a[0] is 9." },
  { q: "How do you get the number of boxes in int[] marks?", options: ["marks.length()", "marks.size()", "marks.length", "sizeof(marks)"], answer: 2, explain: "Arrays have a length field, no brackets. length() is for Strings; sizeof is C." },
];

export default function Unit7_1(props) {
  return (
    <LessonShell {...props} unitId="Unit7_1" crumb="MODULE 7 › LESSON 7.1" title="One Name, Many Boxes: Arrays"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 7.2 — Walking the Row", text: "One for loop, every box: total the marks, find the average, crown the topper and the lowest score." }} />
  );
}
