import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "6px 12px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── Flashcards ──
const CARDS = [
  ["Inheritance", T.blue, "The mechanism by which one class (subclass) acquires the fields and methods of another class (superclass), so common code is written once and reused.", "A child inherits features from a parent", "class Student extends Person { }"],
  ["Superclass / Subclass", T.blue, "The class being inherited from is the superclass (parent, base); the class that inherits is the subclass (child, derived).", "Parent and child", "Person is the superclass of Student"],
  ["super", T.purple, "A keyword referring to the parent: super(…) calls the parent's constructor (first line only); super.m() calls the parent's version of a method.", "Asking your parent to do their part", "super(name);  super.show();"],
  ["Method overriding", T.purple, "A subclass gives its own body to an inherited method with the same name and parameters, replacing the parent's version for its objects.", "Same recipe name, your own way of cooking", "@Override void show() { … }"],
  ["Abstract class", T.orange, "A class declared abstract that cannot be instantiated; it may contain abstract and concrete methods, fields and constructors.", "A building plan, not a building", "abstract class Shape { … }"],
  ["Abstract method", T.orange, "A method declared without a body; every concrete subclass must implement it.", "A blank on a form every child must fill", "abstract int area();"],
  ["Interface", T.teal, "A reference type that lists methods a class promises to provide; methods are public abstract by default and fields are public static final.", "A plug shape: anything with the plug fits", "interface Payable { void pay(int a); }"],
  ["final", T.red, "A modifier meaning 'no further change': final variable = constant, final method = cannot be overridden, final class = cannot be extended.", "A sealed envelope", "final class String"],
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
  ai: { a: "Abstract class", b: "Interface", rows: [
    ["Declared with abstract class", "a"], ["Declared with interface", "b"],
    ["A class extends only one", "a"], ["A class can implement many", "b"],
    ["Can have constructors", "a"], ["Has no constructors", "b"],
    ["Can have instance variables", "a"], ["Variables are public static final", "b"],
    ["Methods can have any access level", "a"], ["Methods are public", "b"],
  ] },
  ei: { a: "extends", b: "implements", rows: [
    ["Class inherits from a class", "a"], ["Class signs an interface", "b"],
    ["Only one name may follow it", "a"], ["Many names may follow it, comma-separated", "b"],
    ["Child gets the parent's code", "a"], ["Class must write the interface's methods", "b"],
  ] },
  fa: { a: "final", b: "abstract", rows: [
    ["final class cannot be extended", "a"], ["abstract class must be extended to be used", "b"],
    ["final method cannot be overridden", "a"], ["abstract method must be overridden", "b"],
    ["Can create objects of a final class", "a"], ["Cannot create objects of an abstract class", "b"],
  ] },
  ov: { a: "this", b: "super", rows: [
    ["Refers to the current object", "a"], ["Refers to the parent part of the current object", "b"],
    ["this(…) calls another constructor of the same class", "a"], ["super(…) calls the parent's constructor", "b"],
    ["this.name: this object's field", "a"], ["super.show(): the parent's version of show()", "b"],
  ] },
};

function DiffTable() {
  const [k, setK] = useState("ai");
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
  inh: {
    q: "What is inheritance? Explain its types with examples.",
    parts: [
      ["Definition", "Inheritance is the process by which one class acquires the properties (fields) and behaviour (methods) of another class. It gives code reuse and an IS-A relationship."],
      ["Terms and syntax", "Superclass (parent/base) and subclass (child/derived). Syntax: class Subclass extends Superclass { … }"],
      ["Single", "One subclass inherits from one superclass. class Student extends Person { }  (diagram: Person → Student)"],
      ["Multilevel", "A chain: a class inherits from a class that itself inherits from another. Vehicle → Car → ECar."],
      ["Hierarchical", "Several subclasses inherit from one superclass. Person → Student, Person → Staff."],
      ["Multiple and hybrid", "Multiple: one class with two parent classes. Not supported with classes in Java because of the diamond problem (ambiguity when both parents have the same method); achieved with interfaces: class Phone implements Camera, MusicPlayer. Hybrid: a mix of types; the multiple part again needs interfaces."],
      ["Advantages", "Code reuse, less duplication, easier maintenance, method overriding (runtime polymorphism), a natural model of real-world hierarchies."],
      ["Example program with output", "Person with name and greet(); Student extends Person adding roll; main creates a Student, calls the inherited greet() and prints roll, with output written below."],
    ],
  },
  absint: {
    q: "Differentiate between an abstract class and an interface with an example.",
    parts: [
      ["Abstract class: definition", "A class declared with abstract; cannot be instantiated; may contain abstract methods (no body) and concrete methods, fields and constructors."],
      ["Interface: definition", "A contract declared with interface; methods are public abstract by default (default and static methods allowed since Java 8); fields are public static final."],
      ["Difference table", "Keyword abstract class vs interface; extends (one) vs implements (many); constructors yes vs no; instance variables yes vs constants only; any access vs public; related classes sharing code vs unrelated classes sharing an ability."],
      ["Example: abstract class", "abstract class Shape { abstract int area(); void show() { System.out.println(\"Area: \" + area()); } } and class Square extends Shape { int area() { return side * side; } }"],
      ["Example: interface", "interface Payable { void pay(int amount); } and class Upi implements Payable { public void pay(int amount) { … } }"],
      ["When to use which", "Abstract class: closely related classes that share code and state. Interface: unrelated classes that share a capability, or when a class needs several types (multiple inheritance)."],
    ],
  },
  fin: {
    q: "Explain the uses of the final keyword in Java.",
    parts: [
      ["Definition", "final is a non-access modifier meaning the item cannot be changed after it is defined."],
      ["final variable", "Its value cannot be changed once assigned: a constant. final int MAX_SEATS = 60; Assigning again gives a compile error. Constants are written in UPPER_CASE."],
      ["final method", "Cannot be overridden by a subclass (it can still be inherited and called). Used to protect behaviour that must not change."],
      ["final class", "Cannot be extended. Example: java.lang.String is final. Used for security and to stop behaviour being changed by subclasses."],
      ["final vs abstract", "abstract needs a subclass to complete it; final forbids subclassing, so abstract final together is a compile error."],
      ["Example", "Short program showing each: a constant, a final method in a parent with a child that tries to override it (error noted), and a final class."],
    ],
  },
};

function LongAnswer() {
  const [k, setK] = useState("inh");
  const [open, setOpen] = useState({});
  const [tick, setTick] = useState({});
  const L = LONG[k];
  const n = L.parts.filter((_, i) => tick[k + i]).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        <button onClick={() => setK("inh")} style={pill(k === "inh", T.bronze)}>Inheritance and its types</button>
        <button onClick={() => setK("absint")} style={pill(k === "absint", T.bronze)}>Abstract class vs interface</button>
        <button onClick={() => setK("fin")} style={pill(k === "fin", T.bronze)}>final keyword</button>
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
  ["Single inheritance: Person and Student", "class Student extends Person; call inherited greet()", "Lesson 9.1"],
  ["Constructor chaining with super", "super(name) first line; parent constructor runs first", "Lesson 9.2"],
  ["Method overriding with super.method()", "@Override show() { super.show(); … }", "Lesson 9.2"],
  ["Multilevel: Vehicle, Car, ECar", "ECar extends Car extends Vehicle; e.start() climbs two levels", "Lesson 9.3"],
  ["Hierarchical: Person, Student, Staff", "two subclasses of one parent", "Lesson 9.3"],
  ["Abstract Shape with area()", "abstract int area(); Square and Rect implement it", "Lesson 9.4"],
  ["Payment interface", "interface Payable; Upi and Card implement pay()", "Lesson 9.5"],
  ["Multiple inheritance using interfaces", "class Phone implements Camera, MusicPlayer", "Lesson 9.5"],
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

const PROGRAM = `class Person {                          // superclass
    String name;
    Person(String name) {
        this.name = name;
    }
    void greet() {
        System.out.println("Hi, I am " + name);
    }
}

class Student extends Person {          // single
    int roll;
    Student(String name, int roll) {
        super(name);
        this.roll = roll;
    }
}

class Staff extends Person {            // hierarchical (with Student)
    Staff(String name) {
        super(name);
    }
}

class HOD extends Staff {               // multilevel: Person -> Staff -> HOD
    HOD(String name) {
        super(name);
    }
    @Override
    void greet() {
        super.greet();
        System.out.println("I head the department");
    }
}

public class Main {
    public static void main(String[] args) {
        new Student("Asha", 12).greet();
        new Staff("Meena").greet();
        new HOD("Dr. Rao").greet();
    }
}
// Output:
// Hi, I am Asha
// Hi, I am Meena
// Hi, I am Dr. Rao
// I head the department`;

const sections = [
  {
    label: "Flashcards", kicker: "DEFINITIONS", title: "Eight terms, one line each",
    blocks: [
      <P>Every syllabus Unit II answer about inheritance is built from these words. Say each definition aloud before you flip the card.</P>,
      <Flashcards />,
      <KeyIdea>extends passes code down, super reaches up, abstract demands, interface promises, final forbids.</KeyIdea>,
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
    label: "Long Answer", kicker: "LONG ANSWER", title: "Inheritance · Abstract vs interface · final",
    blocks: [
      <P>Three likely long-answer questions from syllabus Unit II. For the types of inheritance, <strong>draw a small box-and-arrow diagram for each type</strong>: examiners give marks for the diagrams.</P>,
      <LongAnswer />,
      <CodeBlock title="One program, three types of inheritance (with output)" code={PROGRAM} />,
      <Note color={T.purple} icon="💡">Memory trick for the types: <strong>"S-M-H work, M-H need help"</strong>: Single, Multilevel, Hierarchical work with classes; Multiple and Hybrid need interfaces.</Note>,
      <KeyIdea>Definition + syntax + each type with a diagram and a line of code + a program with output = a complete answer.</KeyIdea>,
    ],
  },
  {
    label: "Programs", kicker: "PROGRAM QUESTIONS", title: "Eight programs, one key idea each",
    blocks: [
      <P>The inheritance programs from the course plan (sessions 21 to 24). Before tapping, say the one idea that cracks it:</P>,
      <Finder />,
      <KeyIdea>In the exam, write the key idea as a comment above your code. If the program has a small slip, the examiner can still see you knew the method.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which type of inheritance does Java NOT support with classes?", options: ["Single", "Multilevel", "Hierarchical", "Multiple"], answer: 3, explain: "A class can extend only one class; multiple inheritance is done with interfaces." },
  { q: "Which statement about interfaces is FALSE?", options: ["A class can implement several", "Fields are public static final", "They can have constructors", "Methods are public by default"], answer: 2, explain: "Interfaces have no constructors; you can't create an object of one." },
  { q: "Which combination is a compile error?", options: ["abstract class with a normal method", "final class with a final method", "abstract final class", "class extends one class and implements two interfaces"], answer: 2, explain: "abstract needs a subclass; final forbids one." },
  { q: "super(…) in a constructor must be…", options: ["The last statement", "The first statement", "Inside a method", "Static"], answer: 1, explain: "The parent part is built before the child's code runs." },
];

export default function Unit9_T(props) {
  return (
    <LessonShell {...props} unitId="Unit9_T" crumb="MODULE 9 › THEORY CORNER" title="Theory Corner: Inheritance, Interfaces and final"
      sections={sections} quiz={quiz}
      next={{ title: "Module 9 complete! Next: Module 10 — Polymorphism and Exceptions", text: "One call, many behaviours: overloading, overriding, how Java picks which version runs, and programs that survive errors. Syllabus Unit III begins." }} />
  );
}
