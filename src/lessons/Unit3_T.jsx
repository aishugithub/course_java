import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "6px 12px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── Flashcards ──
const CARDS = [
  ["Class", T.purple, "A blueprint that defines the fields (data) and methods (behaviour) its objects will have.", "Student: every student has a name and can introduce()", "class Student { … }"],
  ["Object", T.teal, "An instance of a class: a real thing in memory with its own values for the fields.", "Asha, CSE, roll no. 21", "Student a = new Student();"],
  ["Encapsulation", T.green, "Wrapping data and the methods that use it into one unit, and hiding the data from outside access.", "ATM: you can't touch the balance, only withdraw() through checks", "private int balance;"],
  ["Abstraction", T.blue, "Showing only the essential features and hiding the implementation details.", "Car: steering and pedals, not the fuel-injection system", "abstract class / interface (syllabus Unit II)"],
  ["Inheritance", T.orange, "One class acquiring the fields and methods of another (IS-A relationship); promotes reuse.", "Dog IS AN Animal: gets eat() and sleep() free", "class Dog extends Animal"],
  ["Polymorphism", T.red, "One name, many forms: the same method call behaves differently depending on the object.", "makeSound(): Woof, Meow, Moo", "overriding, overloading (syllabus Unit III)"],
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
  co: { a: "Class", b: "Object", rows: [
    ["A blueprint or template", "a"], ["An instance: a real thing", "b"], ["Logical entity: takes no heap memory by itself", "a"],
    ["Physical entity: occupies memory on the heap", "b"], ["Declared once, with the class keyword", "a"], ["Created many times, with new", "b"],
  ] },
  ea: { a: "Encapsulation", b: "Abstraction", rows: [
    ["Hides the DATA", "a"], ["Hides the COMPLEXITY (how it works)", "b"], ["Achieved with private fields + methods", "a"],
    ["Achieved with abstract classes and interfaces", "b"], ["ATM guarding the balance", "a"], ["Car pedals hiding the engine", "b"],
  ] },
  ih: { a: "IS-A (inheritance)", b: "HAS-A (a part)", rows: [
    ["Dog and Animal", "a"], ["Car and Engine", "b"], ["Uses extends", "a"], ["One object stored as a field inside another", "b"],
  ] },
};

function DiffTable() {
  const [k, setK] = useState("co");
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

// ── The long answer, part by part ──
const PARTS = [
  ["Introduction", "Object-oriented programming (OOP) organises a program around objects, which combine data (fields) and behaviour (methods), instead of around functions alone as in C. Java is an object-oriented language: every program is built from classes."],
  ["Class & Object", "A class is a blueprint that defines fields and methods; an object is an instance of a class created with new. Example: class Student with name and dept; Student a = new Student(); creates one student object."],
  ["Encapsulation", "Encapsulation wraps data and methods into one unit and hides the data using private, allowing access only through methods. Example: a bank account's balance is private; it can change only through withdraw() and deposit(), which check the PIN and the balance. Advantage: data security."],
  ["Abstraction", "Abstraction shows only essential features and hides implementation details. Example: a driver uses the steering wheel and pedals without knowing how the engine works. In Java it is achieved with abstract classes and interfaces. Advantage: reduces complexity."],
  ["Inheritance", "Inheritance lets a child class acquire the fields and methods of a parent class using extends (IS-A relationship). Example: class Dog extends Animal; Dog gets eat() and sleep() and adds bark(). Advantage: code reusability."],
  ["Polymorphism", "Polymorphism means one name, many forms. With method overriding, the same call makeSound() prints Woof for a Dog and Meow for a Cat; with overloading, methods share a name but take different parameters. Advantage: flexibility and extensibility."],
  ["Conclusion", "Together, the four pillars make Java programs modular, secure, reusable and easy to maintain, which is why Java is used for large real-world systems."],
];

const SNIPPET = `class Animal {                 // class
    void makeSound() { System.out.println("..."); }
}
class Dog extends Animal {      // inheritance
    void makeSound() { System.out.println("Woof"); }  // polymorphism
}
// in main:
Animal a = new Dog();           // object
a.makeSound();                  // prints Woof`;

function LongAnswer() {
  const [open, setOpen] = useState({});
  const [tick, setTick] = useState({});
  const n = PARTS.filter((_, i) => tick[i]).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ border: `1.5px solid ${T.amber}`, background: tint(T.amber, "12"), borderRadius: 12, padding: "10px 14px", fontSize: 15, marginBottom: 10 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>QUESTION BANK</span><br />
        <strong>Explain in detail about the various object-oriented programming concepts with an example.</strong>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 8 }}>Write your answer on paper first. Then open each part, compare, and tick it if yours had it.</div>
      {PARTS.map(([h, txt], i) => (
        <div key={h} style={{ border: `1px solid ${tick[i] ? T.green : T.border}`, borderRadius: 10, background: T.card, marginBottom: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px" }}>
            <input type="checkbox" checked={!!tick[i]} onChange={() => setTick({ ...tick, [i]: !tick[i] })} style={{ accentColor: T.green, width: 17, height: 17 }} />
            <span onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ flex: 1, cursor: "pointer", fontWeight: 700, fontSize: 14.5 }}>{i + 1}. {h}</span>
            <span onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ cursor: "pointer", color: T.muted }}>{open[i] ? "▲" : "▼ model"}</span>
          </div>
          {open[i] && <div style={{ padding: "0 12px 10px 37px", fontSize: 14, color: T.slate, lineHeight: 1.65 }}>{txt}</div>}
        </div>
      ))}
      <div style={{ fontSize: 14, marginTop: 8, color: n === PARTS.length ? T.green : T.slate }}>Your answer covered <strong>{n} / {PARTS.length}</strong> parts.{n === PARTS.length && " Full marks shape ✓"}</div>
    </div>
  );
}

const sections = [
  {
    label: "Flashcards", kicker: "DEFINITIONS", title: "Six terms, one line each",
    blocks: [
      <P>Every OOP answer is built from these six definitions. Say each one aloud before you flip the card.</P>,
      <Flashcards />,
      <KeyIdea>A good definition has three parts: <strong>what it is</strong>, a <strong>real-world example</strong>, and the <strong>Java keyword</strong> that does it.</KeyIdea>,
    ],
  },
  {
    label: "Differences", kicker: "DIFFERENTIATE", title: "The \"differentiate\" questions",
    blocks: [
      <P>Examiners love "differentiate X and Y". Sort the statements; the answer table builds itself.</P>,
      <DiffTable />,
      <Note color={T.purple} icon="💡">Encapsulation vs abstraction is the most-confused pair. Shortcut: encapsulation hides the <strong>data</strong>; abstraction hides the <strong>complexity</strong>.</Note>,
      <KeyIdea>Write differences as a two-column table with at least four rows, each row comparing the <em>same</em> aspect.</KeyIdea>,
    ],
  },
  {
    label: "Long Answer", kicker: "THE BIG QUESTION", title: "Explain the OOP concepts with an example",
    blocks: [
      <P>The question bank's big theory question on OOP (syllabus Unit I). A full answer has seven parts:</P>,
      <LongAnswer />,
      <P>Close with one small program that shows several pillars at once:</P>,
      <CodeBlock title="One example, four ideas" code={SNIPPET} />,
      <KeyIdea>Structure wins marks: a heading per concept, definition → example → advantage, and one small code snippet. Add a diagram (the Animal family tree) if you have time.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which statement about a class is TRUE?", options: ["It occupies heap memory as soon as it is written", "It is a blueprint; objects are created from it with new", "A program can have only one object per class", "It is the same thing as an object"], answer: 1, explain: "A class is the blueprint. Memory for an object is allocated on the heap only when new runs, and you can make as many objects as you like." },
  { q: "\"Hides the implementation and shows only the essential features\" defines…", options: ["Encapsulation", "Abstraction", "Inheritance", "Polymorphism"], answer: 1, explain: "Abstraction hides complexity. Encapsulation is about hiding the data inside a class." },
  { q: "The advantage most associated with inheritance is…", options: ["Data security", "Code reusability", "Faster compilation", "Smaller .class files"], answer: 1, explain: "The child reuses the parent's fields and methods instead of rewriting them." },
  { q: "In a 'differentiate' answer, the best format is…", options: ["One long paragraph", "A two-column table comparing the same aspect in each row", "Only code", "Only a diagram"], answer: 1, explain: "Examiners scan for point-by-point comparison. A table with matched rows makes every difference easy to mark." },
];

export default function Unit3_T(props) {
  return (
    <LessonShell {...props} unitId="Unit3_T" crumb="MODULE 3 › THEORY CORNER" title="Theory Corner: OOP Concepts"
      sections={sections} quiz={quiz}
      next={{ title: "Module 3 complete! Next: Module 4 — Data", text: "Your objects can only hold text so far. Next: the eight primitive types, casting, variables and constants, so they can hold marks, prices and more." }} />
  );
}
