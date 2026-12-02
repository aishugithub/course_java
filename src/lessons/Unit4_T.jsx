import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "6px 12px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── Flashcards ──
const CARDS = [
  ["Data type", T.blue, "Tells the compiler what kind of value a variable holds and how much memory it needs.", "Marks are numbers, a name is text", "int marks; String name;"],
  ["Primitive type", T.blue, "One of the 8 built-in types that store a simple value directly: byte, short, int, long, float, double, char, boolean.", "A locker with the value inside", "int age = 18;"],
  ["Non-primitive type", T.teal, "A type that refers to an object: String, arrays, classes, interfaces. Not predefined as raw values.", "A token that says where your bag is", "String s = \"Asha\";"],
  ["Type casting", T.orange, "Converting a value from one data type to another: widening (automatic) or narrowing (explicit).", "Pouring between cups of different sizes", "int q = (int) 9.78;"],
  ["Variable", T.teal, "A named memory location whose value can change while the program runs.", "A labelled box: score goes 10 → 25 → 30", "int score = 10;"],
  ["Constant", T.purple, "A variable declared final: its value cannot change once set. Named in UPPER_CASE.", "Maximum marks for an exam", "final int MAX_MARKS = 100;"],
];

function Flashcards() {
  const [flip, setFlip] = useState({});
  return (
    <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", margin: "6px 0 10px" }}>
      {CARDS.map(([term, col, def, ex, code], i) => (
        <div key={term} onClick={() => setFlip({ ...flip, [i]: !flip[i] })} style={{ cursor: "pointer", minHeight: 150, border: `2px solid ${col}`, borderRadius: 14, padding: "12px 14px", background: flip[i] ? tint(col, "0C") : T.card, transition: "background .2s" }}>
          {!flip[i] ? (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 6 }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: col }}>{term}</div>
              <div style={{ fontSize: 12, color: T.muted }}>Say the definition aloud, then tap</div>
            </div>
          ) : (
            <div style={{ fontSize: 13.5, color: T.slate, lineHeight: 1.55 }}>
              <div style={{ fontWeight: 700, color: col, marginBottom: 3 }}>{term}</div>
              {def}
              <div style={{ marginTop: 6 }}>🌍 {ex}</div>
              <div style={{ marginTop: 6, fontFamily: CODE_FONT, fontSize: 12.5, color: T.navy, background: T.codeBg, borderRadius: 6, padding: "3px 7px" }}>{code}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Differences: sort statements into the right column ──
const DIFFS = {
  pn: { a: "Primitive", b: "Non-primitive", rows: [
    ["Predefined by Java (8 types)", "a"], ["Created by the programmer (except String)", "b"], ["Stores the value itself", "a"],
    ["Stores a reference to an object", "b"], ["Name starts lower case: int, char", "a"], ["Name starts upper case: String, Student", "b"],
    ["Has a fixed size, e.g. int is 4 bytes", "a"], ["Can be null", "b"],
  ] },
  wn: { a: "Widening", b: "Narrowing", rows: [
    ["Smaller type → larger type", "a"], ["Larger type → smaller type", "b"], ["Automatic (implicit)", "a"],
    ["Needs a cast (explicit)", "b"], ["No data is lost", "a"], ["Data may be lost: 9.78 → 9", "b"],
  ] },
  li: { a: "Local", b: "Instance", rows: [
    ["Declared inside a method", "a"], ["Declared in a class, outside methods", "b"], ["No default value: must be initialised", "a"],
    ["Default value: 0, 0.0, false or null", "b"], ["Lives only while the method runs (stack)", "a"], ["Lives as long as its object (heap)", "b"],
  ] },
  is: { a: "Instance", b: "Static", rows: [
    ["One copy per object", "a"], ["One copy shared by all objects", "b"], ["Declared without static", "a"],
    ["Declared with the static keyword", "b"], ["Accessed through an object: s1.name", "a"], ["Can be accessed through the class: Student.college", "b"],
  ] },
};

function DiffTable() {
  const [k, setK] = useState("pn");
  const [pick, setPick] = useState({});
  const d = DIFFS[k];
  const placed = (side) => d.rows.filter(([t, a]) => pick[k + t] === side && a === side).map(([t]) => t);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {Object.entries(DIFFS).map(([key, v]) => <button key={key} onClick={() => setK(key)} style={pill(k === key)}>{v.a} vs {v.b}</button>)}
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        {d.rows.map(([t, a]) => {
          const p = pick[k + t];
          if (p === a) return null;
          return (
            <div key={t} style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${p ? T.red : T.border}`, borderRadius: 10, padding: "6px 10px", background: T.card }}>
              <span style={{ flex: "1 1 240px", fontSize: 14 }}>{t}</span>
              <button onClick={() => setPick({ ...pick, [k + t]: "a" })} style={pill(false, T.purple)}>← {d.a}</button>
              <button onClick={() => setPick({ ...pick, [k + t]: "b" })} style={pill(false, T.teal)}>{d.b} →</button>
              {p && <span style={{ fontSize: 12.5, color: T.red }}>Not that one</span>}
            </div>
          );
        })}
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12, fontSize: 14 }}>
        <thead><tr>{[d.a, d.b].map((h, i) => <th key={h} style={{ textAlign: "left", padding: "8px 10px", background: tint(i ? T.teal : T.purple, "14"), color: i ? T.teal : T.purple, border: `1px solid ${T.border}` }}>{h}</th>)}</tr></thead>
        <tbody>
          {Array.from({ length: d.rows.length / 2 }).map((_, r) => (
            <tr key={r}>{["a", "b"].map((s) => <td key={s} style={{ padding: "7px 10px", border: `1px solid ${T.border}`, color: T.slate, background: T.card, height: 22 }}>{placed(s)[r] || ""}</td>)}</tr>
          ))}
        </tbody>
      </table>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Sort every statement; the exam-ready table fills itself in.</div>
    </div>
  );
}

// ── Long answers, part by part ──
const QUESTIONS = {
  types: {
    q: "List and explain the data types with an example.",
    parts: [
      ["Definition", "A data type specifies the kind of value a variable can hold and the amount of memory it needs. Java is statically typed: every variable's type is declared before use."],
      ["Classification", "Java data types are of two kinds: primitive (8 built-in types) and non-primitive (String, arrays, classes, interfaces). Draw the tree: Data types → Primitive (numeric: integer, floating-point; char; boolean) and Non-primitive."],
      ["Integer types", "byte (1 byte, -128 to 127), short (2 bytes, -32,768 to 32,767), int (4 bytes, about ±2.1 billion), long (8 bytes, about ±9.2 × 10¹⁸, literal needs L). Example: int marks = 87; long mobile = 9876543210L;"],
      ["Floating-point types", "float (4 bytes, about 7 significant digits, literal needs f) and double (8 bytes, about 15 digits, the default for decimals). Example: float temp = 36.6f; double price = 99.99;"],
      ["char and boolean", "char (2 bytes) holds one Unicode character in single quotes: char grade = 'A'; boolean holds only true or false: boolean passed = true; (its size is not fixed by the Java specification)."],
      ["Non-primitive types", "They refer to objects. Example: String name = \"Asha\"; int[] marks = {80, 75, 92}; They can be null, and their names start with a capital letter."],
      ["Table + conclusion", "Give the size/range table for all eight. Conclude: Java fixes every size on every platform, which supports platform independence."],
    ],
  },
  vars: {
    q: "Explain the types of variables in Java.",
    parts: [
      ["Definition", "A variable is a named memory location that stores a value which can change during execution. Syntax: dataType name = value;"],
      ["Local variable", "Declared inside a method or block. Exists only while that method runs (on the stack). Has no default value: it must be initialised before use. Example: int marks = 90; inside showDetails()."],
      ["Instance variable", "Declared inside a class but outside any method, without static. Each object gets its own copy, created with new and stored in the heap. Gets a default value (0, 0.0, false, null). Example: String name; in class Student."],
      ["Static variable", "Declared in a class with the static keyword. Only one copy exists, shared by all objects; created when the class is loaded. Example: static String college = \"ABC\"; Accessed as Student.college."],
      ["Example program", "Write the Student class with name and age (instance), college (static) and marks inside showDetails() (local). Two objects s1 and s2 share college but have their own name and age."],
      ["Comparison table", "Columns: Local / Instance / Static. Rows: where declared, memory, lifetime, default value, how many copies."],
    ],
  },
};

function LongAnswer({ k }) {
  const Q = QUESTIONS[k];
  const [open, setOpen] = useState({});
  const [tick, setTick] = useState({});
  const n = Q.parts.filter((_, i) => tick[i]).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ border: `1.5px solid ${T.amber}`, background: tint(T.amber, "12"), borderRadius: 12, padding: "10px 14px", fontSize: 15, marginBottom: 10 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>QUESTION BANK</span><br />
        <strong>{Q.q}</strong>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 8 }}>Write your answer on paper first. Then open each part, compare, and tick it if yours had it.</div>
      {Q.parts.map(([h, txt], i) => (
        <div key={h} style={{ border: `1px solid ${tick[i] ? T.green : T.border}`, borderRadius: 10, background: T.card, marginBottom: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px" }}>
            <input type="checkbox" checked={!!tick[i]} onChange={() => setTick({ ...tick, [i]: !tick[i] })} style={{ accentColor: T.green, width: 17, height: 17 }} />
            <span onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ flex: 1, cursor: "pointer", fontWeight: 700, fontSize: 14.5 }}>{i + 1}. {h}</span>
            <span onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ cursor: "pointer", color: T.muted }}>{open[i] ? "▲" : "▼ model"}</span>
          </div>
          {open[i] && <div style={{ padding: "0 12px 10px 37px", fontSize: 14, color: T.slate, lineHeight: 1.65 }}>{txt}</div>}
        </div>
      ))}
      <div style={{ fontSize: 14, marginTop: 8, color: n === Q.parts.length ? T.green : T.slate }}>Your answer covered <strong>{n} / {Q.parts.length}</strong> parts.{n === Q.parts.length && " Full marks shape ✓"}</div>
    </div>
  );
}

const TABLE = `Type     Size     Range / values           Example
byte     1 byte   -128 to 127              byte day = 25;
short    2 bytes  -32,768 to 32,767        short roll = 1042;
int      4 bytes  about ±2.1 billion       int marks = 87;
long     8 bytes  about ±9.2 × 10^18       long mobile = 9876543210L;
float    4 bytes  ~7 significant digits    float temp = 36.6f;
double   8 bytes  ~15 significant digits   double price = 99.99;
char     2 bytes  one Unicode character    char grade = 'A';
boolean  not fixed  true / false           boolean pass = true;`;

const sections = [
  {
    label: "Flashcards", kicker: "DEFINITIONS", title: "Six terms, one line each",
    blocks: [
      <P>Every Module 4 answer is built from these definitions. Say each one aloud before you flip the card.</P>,
      <Flashcards />,
      <KeyIdea>A good definition has three parts: <strong>what it is</strong>, a <strong>real-world example</strong>, and a <strong>line of Java</strong>.</KeyIdea>,
    ],
  },
  {
    label: "Differences", kicker: "DIFFERENTIATE", title: "The \"differentiate\" questions",
    blocks: [
      <P>Four pairs examiners love. Sort the statements; the answer table builds itself.</P>,
      <DiffTable />,
      <KeyIdea>Write differences as a two-column table, each row comparing the <em>same</em> aspect (where declared, memory, default value…).</KeyIdea>,
    ],
  },
  {
    label: "Data Types", kicker: "LONG ANSWER", title: "List and explain the data types",
    blocks: [
      <P>The question bank's data-types question (syllabus Unit I). Seven parts make a full answer:</P>,
      <LongAnswer k="types" />,
      <P>Every data-types answer should include this table. Practise writing it from memory:</P>,
      <CodeBlock title="The eight primitives" code={TABLE} />,
      <Note color={T.purple} icon="💡">Memory trick for sizes: <strong>1-2-4-8</strong> for byte, short, int, long; float and double copy int and long (4 and 8); char is 2 because of Unicode.</Note>,
      <KeyIdea>Classification tree + one example per type + the table = a complete answer.</KeyIdea>,
    ],
  },
  {
    label: "Variables", kicker: "LONG ANSWER", title: "Types of variables",
    blocks: [
      <P>The question bank's "Types of variables". Use the Student example from Lesson 4.4:</P>,
      <LongAnswer k="vars" />,
      <CodeBlock title="The example to write" code={`class Student {\n    String name;                   // instance\n    int age;                       // instance\n    static String college = "ABC"; // static\n\n    void showDetails() {\n        int marks = 90;            // local\n        System.out.println(name + " " + age + " " + college + " " + marks);\n    }\n}`} />,
      <KeyIdea>Three kinds, each with: where declared, memory area, lifetime, default value, number of copies. Label every variable in your example with a comment.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What is the size of a char in Java?", options: ["1 byte", "2 bytes", "4 bytes", "Depends on the machine"], answer: 1, explain: "Java's char is 2 bytes so it can hold Unicode characters, unlike C's 1-byte char." },
  { q: "Which is a non-primitive data type?", options: ["boolean", "double", "String", "char"], answer: 2, explain: "String is a class; its values are objects (references). The other three are primitives." },
  { q: "Which variable has NO default value?", options: ["Instance variable", "Static variable", "Local variable", "All have defaults"], answer: 2, explain: "Local variables must be initialised before use. Instance and static variables start at 0, 0.0, false or null." },
  { q: "double d = 7.9; int i = (int) d; This is an example of…", options: ["Widening, implicit", "Narrowing, explicit", "Widening, explicit", "Narrowing, implicit"], answer: 1, explain: "double → int is larger → smaller (narrowing), and it needs a written cast (explicit). i becomes 7." },
];

export default function Unit4_T(props) {
  return (
    <LessonShell {...props} unitId="Unit4_T" crumb="MODULE 4 › THEORY CORNER" title="Theory Corner: Data Types and Variables"
      sections={sections} quiz={quiz}
      next={{ title: "Module 4 complete! Next: Module 5 — Operators", text: "Your boxes hold the right values. Next: every operator that works on them, and the order Java applies them in." }} />
  );
}
