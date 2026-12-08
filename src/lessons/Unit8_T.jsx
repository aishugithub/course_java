import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "6px 12px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── Flashcards ──
const CARDS = [
  ["Method", T.blue, "A named block of code inside a class that performs a task; it may take parameters and return a value.", "A recipe you can follow again and again", "int square(int n) { return n * n; }"],
  ["Scope", T.teal, "The region of the program where a variable can be used: from its declaration to the end of its block.", "Which rooms of the house can use the TV", "a loop variable is visible only in its loop"],
  ["Lifetime", T.teal, "How long a variable exists in memory: locals for one method call, fields as long as their object.", "How long the guest stays", "local dies when the method returns"],
  ["Constructor", T.purple, "A special member with the class's name and no return type, run automatically by new to initialise an object.", "Setting up a new phone before first use", "Student(String n) { name = n; }"],
  ["this", T.purple, "A reference to the current object, used to reach its fields when a parameter has the same name.", "Saying \"my\" name", "this.name = name;"],
  ["Access specifier", T.red, "A keyword (private, default, protected, public) that controls where a member can be used.", "Locks on doors of a house", "private int balance;"],
  ["Static method", T.amber, "A method that belongs to the class, not an object; called as ClassName.method() and cannot use instance fields directly.", "A shared office calculator", "Math.sqrt(16)"],
  ["Factory method", T.green, "A static method that creates and returns an object of its class, often with a private constructor.", "Ordering by menu name instead of listing ingredients", "Pizza.margherita()"],
];

function Flashcards() {
  const [flip, setFlip] = useState({});
  return (
    <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", margin: "6px 0 10px" }}>
      {CARDS.map(([term, col, def, ex, code], i) => (
        <div key={term} onClick={() => setFlip({ ...flip, [i]: !flip[i] })} style={{ cursor: "pointer", minHeight: 150, border: `2px solid ${col}`, borderRadius: 14, padding: "12px 14px", background: flip[i] ? tint(col, "0C") : T.card }}>
          {!flip[i] ? (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 6 }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: col, textAlign: "center" }}>{term}</div>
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

// ── Differences ──
const DIFFS = {
  cm: { a: "Constructor", b: "Method", rows: [
    ["Same name as the class", "a"], ["Any name (a verb)", "b"], ["No return type, not even void", "a"],
    ["Has a return type or void", "b"], ["Runs automatically once, on new", "a"], ["Runs whenever it is called", "b"],
    ["Initialises a new object", "a"], ["Performs a task on an object", "b"],
  ] },
  si: { a: "Static method", b: "Instance method", rows: [
    ["Belongs to the class", "a"], ["Belongs to each object", "b"], ["Called as ClassName.m()", "a"],
    ["Called as object.m()", "b"], ["Cannot use instance fields or this directly", "a"], ["Can use instance and static fields", "b"],
    ["Math.max(a, b)", "a"], ["acc.deposit(500)", "b"],
  ] },
  lv: { a: "Local variable", b: "Instance variable", rows: [
    ["Declared inside a method or block", "a"], ["Declared in the class, outside methods", "b"], ["Scope: its block only", "a"],
    ["Scope: the whole class", "b"], ["Lives for one method call (stack)", "a"], ["Lives as long as its object (heap)", "b"],
    ["No default value: must be set before use", "a"], ["Gets a default value (0, null, false)", "b"],
  ] },
  pp: { a: "private", b: "public", rows: [
    ["Visible only inside its own class", "a"], ["Visible to every class, any package", "b"], ["Used for fields (data hiding)", "a"],
    ["Used for services the outside world needs", "b"], ["private int balance;", "a"], ["public int getBalance()", "b"],
  ] },
};

function DiffTable() {
  const [k, setK] = useState("cm");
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

// ── Long answers ──
const LONG = {
  ctor: {
    q: "Explain constructors and their types with an example.",
    parts: [
      ["Definition", "A constructor is a special member of a class that is called automatically when an object is created with new. It initialises the object's fields."],
      ["Rules", "Same name as the class; no return type (not even void); can have parameters; runs once per object; if no constructor is written, the compiler supplies a default (no-argument) one."],
      ["Type 1: default (no-argument) constructor", "Takes no parameters and gives every object the same starting values. Student() { name = \"New\"; age = 18; }"],
      ["Type 2: parameterised constructor", "Takes parameters so each object can start with different values. Student(String name, int age) { this.name = name; this.age = age; }"],
      ["Type 3: copy constructor", "Takes an object of the same class and copies its fields into a new, separate object. Student(Student s) { name = s.name; age = s.age; }"],
      ["Constructor vs method (short table)", "Name = class name vs any name; no return type vs return type/void; called automatically by new vs called explicitly; initialises vs performs a task."],
      ["Example program with output", "A Student class with all three constructors, three objects created in main and printed, with the output written below the code."],
    ],
  },
  access: {
    q: "Explain access specifiers in Java.",
    parts: [
      ["Definition", "Access specifiers are keywords that set the visibility of classes, fields, methods and constructors, i.e. which other code may use them."],
      ["private", "Accessible only within the same class. Used to hide data (encapsulation): private int balance;"],
      ["default (no keyword)", "Accessible within the same package only. Also called package-private."],
      ["protected", "Accessible within the same package and in subclasses, even in other packages."],
      ["public", "Accessible from every class in every package: public int getBalance()"],
      ["Table", "Rows private / default / protected / public; columns same class, same package, subclass in other package, other package. ✓ count grows 1, 2, 3, 4."],
      ["Example and use", "A class with a private field and public getter/setter that validates input; trying obj.balance from another class gives a compile error."],
    ],
  },
};

function LongAnswer() {
  const [k, setK] = useState("ctor");
  const [open, setOpen] = useState({});
  const [tick, setTick] = useState({});
  const L = LONG[k];
  const n = L.parts.filter((_, i) => tick[k + i]).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        <button onClick={() => setK("ctor")} style={pill(k === "ctor", T.bronze)}>Constructors</button>
        <button onClick={() => setK("access")} style={pill(k === "access", T.bronze)}>Access specifiers</button>
      </div>
      <div style={{ border: `1.5px solid ${T.amber}`, background: tint(T.amber, "12"), borderRadius: 12, padding: "10px 14px", fontSize: 15, marginBottom: 10 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>LIKELY EXAM QUESTION</span><br />
        <strong>{L.q}</strong>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 8 }}>Write your answer on paper first. Then open each part, compare, and tick it if yours had it.</div>
      {L.parts.map(([h, txt], i) => (
        <div key={k + h} style={{ border: `1px solid ${tick[k + i] ? T.green : T.border}`, borderRadius: 10, background: T.card, marginBottom: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px" }}>
            <input type="checkbox" checked={!!tick[k + i]} onChange={() => setTick({ ...tick, [k + i]: !tick[k + i] })} style={{ accentColor: T.green, width: 17, height: 17 }} />
            <span onClick={() => setOpen({ ...open, [k + i]: !open[k + i] })} style={{ flex: 1, cursor: "pointer", fontWeight: 700, fontSize: 14.5 }}>{h}</span>
            <span onClick={() => setOpen({ ...open, [k + i]: !open[k + i] })} style={{ cursor: "pointer", color: T.muted }}>{open[k + i] ? "▲" : "▼ model"}</span>
          </div>
          {open[k + i] && <div style={{ padding: "0 12px 10px 37px", fontSize: 14, color: T.slate, lineHeight: 1.65 }}>{txt}</div>}
        </div>
      ))}
      <div style={{ fontSize: 14, marginTop: 8, color: n === L.parts.length ? T.green : T.slate }}>Your answer covered <strong>{n} / {L.parts.length}</strong> parts.{n === L.parts.length && " Full marks shape ✓"}</div>
    </div>
  );
}

// ── Program finder ──
const QB = [
  ["Student class with methods", "fields + void display() + a method that returns", "Lesson 8.1"],
  ["Area and perimeter of a rectangle", "int area() { return length * width; }", "Lesson 8.1"],
  ["Local vs instance variable demo", "local resets each call, field keeps counting", "Lesson 8.2"],
  ["Default, parameterised, copy constructors", "three constructors, this.x = x, Point(Point p)", "Lesson 8.3"],
  ["Getters and setters with validation", "private field; setter checks range first", "Lesson 8.4"],
  ["Count objects created", "static int count; count++ in the constructor", "Lesson 8.5"],
  ["Utility class (static methods)", "MathUtil.cube(3), no object", "Lesson 8.5"],
  ["Bank account", "private balance, withdraw returns boolean, factory open()", "Lesson 8.6"],
];
function Finder() {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ display: "grid", gap: 6, gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", margin: "6px 0 10px" }}>
      {QB.map(([q, how, where], i) => (
        <div key={q} onClick={() => setOpen(open === i ? null : i)} style={{ cursor: "pointer", border: `1.5px solid ${open === i ? T.green : T.border}`, borderRadius: 10, padding: "8px 12px", background: open === i ? tint(T.green, "08") : T.card }}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>{q}</div>
          {open === i ? <div style={{ fontSize: 13, marginTop: 4 }}><span style={{ fontFamily: CODE_FONT, color: T.green }}>{how}</span><br /><span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>{where}</span></div>
            : <div style={{ fontSize: 12, color: T.muted }}>Name the key idea, then tap</div>}
        </div>
      ))}
    </div>
  );
}

const PROGRAM = `class Student {
    String name;
    int age;

    Student() {                          // default
        name = "New student";
        age = 18;
    }

    Student(String name, int age) {      // parameterised
        this.name = name;
        this.age = age;
    }

    Student(Student s) {                 // copy
        this.name = s.name;
        this.age = s.age;
    }

    void display() {
        System.out.println(name + " " + age);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        Student b = new Student("Asha", 19);
        Student c = new Student(b);
        a.display();
        b.display();
        c.display();
    }
}
// Output:
// New student 18
// Asha 19
// Asha 19`;

const sections = [
  {
    label: "Flashcards", kicker: "DEFINITIONS", title: "Eight terms, one line each",
    blocks: [
      <P>Every syllabus Unit II answer about classes is built from these words. Say each definition aloud before you flip the card.</P>,
      <Flashcards />,
      <KeyIdea>Method does, constructor sets up, specifier guards, static shares.</KeyIdea>,
    ],
  },
  {
    label: "Differences", kicker: "DIFFERENTIATE", title: "Four pairs examiners love",
    blocks: [
      <P>Sort the statements; the answer table builds itself.</P>,
      <DiffTable />,
      <KeyIdea>Write differences as a two-column table, each row comparing the <em>same</em> aspect, with an example row at the end.</KeyIdea>,
    ],
  },
  {
    label: "Long Answer", kicker: "LONG ANSWER", title: "Constructors · Access specifiers",
    blocks: [
      <P>Two likely long-answer questions from syllabus Unit II. A full answer has a definition, the rules, each type with a line of code, and a program with output:</P>,
      <LongAnswer />,
      <CodeBlock title="The example program for constructors (with output)" code={PROGRAM} />,
      <Note color={T.purple} icon="💡">Memory trick for constructors: <strong>"Same name, No type, Runs on new"</strong>. For access specifiers, the count of ✓ grows <strong>1, 2, 3, 4</strong> from private to public.</Note>,
      <KeyIdea>Definition + rules + types with examples + a program with output = a complete answer.</KeyIdea>,
    ],
  },
  {
    label: "Programs", kicker: "PROGRAM QUESTIONS", title: "Eight programs, one key idea each",
    blocks: [
      <P>The class programs from the course plan (sessions 15 to 20). Before tapping, say the one idea that cracks it:</P>,
      <Finder />,
      <KeyIdea>In the exam, write the key idea as a comment above your code. If the program has a small slip, the examiner can still see you knew the method.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which statement about constructors is FALSE?", options: ["They have the class's name", "They have no return type", "They can be called like obj.Student()", "Java supplies a default one if none is written"], answer: 2, explain: "A constructor runs only through new; it is never called on an object like a method." },
  { q: "Which variable gets a default value automatically?", options: ["A local variable", "A method parameter", "An instance variable", "A loop variable"], answer: 2, explain: "Fields get 0, null or false. Locals must be assigned before use." },
  { q: "Which access level is visible in the same package but not in a subclass in another package?", options: ["private", "default", "protected", "public"], answer: 1, explain: "default is package-only; protected adds subclasses in other packages." },
  { q: "A factory method is usually…", options: ["An instance method returning void", "A static method that returns a new object of its class", "A constructor with parameters", "A private field"], answer: 1, explain: "e.g. static Pizza margherita() { return new Pizza(\"Margherita\", 10); }" },
];

export default function Unit8_T(props) {
  return (
    <LessonShell {...props} unitId="Unit8_T" crumb="MODULE 8 › THEORY CORNER" title="Theory Corner: Classes, Constructors and Access"
      sections={sections} quiz={quiz}
      next={{ title: "Module 8 complete! Next: Module 9 — Inheritance", text: "Person, Student, Staff: write the shared parts once and pass them down. Types of inheritance, interfaces, final and abstract classes." }} />
  );
}
