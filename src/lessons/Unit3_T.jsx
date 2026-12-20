import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import ExamAnswers from "../kit/ExamAnswer.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "6px 12px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── Flashcards ──
const CARDS = [
  ["Class", T.purple, "A blueprint that defines the fields (data) and methods (behaviour) its objects will have.", "Student: every student has a name and can introduce()", "class Student { String name; }"],
  ["Object", T.teal, "An instance of a class: a real thing in memory with its own values for the fields.", "Asha, CSE, roll no. 21", "Student a = new Student();"],
  ["Encapsulation", T.green, "Wrapping data and the methods that use it into one unit, and hiding the data from outside access.", "ATM: you can't touch the balance, only withdraw() through checks", "private int balance;"],
  ["Abstraction", T.blue, "Showing only the essential features and hiding the implementation details.", "Car: steering and pedals, not the fuel-injection system", "abstract class / interface (syllabus Unit II)"],
  ["Inheritance", T.orange, "One class acquiring the fields and methods of another (IS-A relationship); promotes reuse.", "Dog IS AN Animal: gets eat() and sleep() free", "class Dog extends Animal { }"],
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

// ── Long answer ──
const FULL_OOP = `abstract class Animal {                    // abstraction
    private String name;                   // encapsulation
    Animal(String name) {
        this.name = name;
    }
    String getName() {
        return name;
    }
    abstract void makeSound();
}

class Dog extends Animal {                 // inheritance
    Dog(String name) {
        super(name);
    }
    void makeSound() {                     // polymorphism (overriding)
        System.out.println(getName() + " says Woof");
    }
}

class Cat extends Animal {
    Cat(String name) {
        super(name);
    }
    void makeSound() {
        System.out.println(getName() + " says Meow");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal[] pets = { new Dog("Tommy"), new Cat("Kitty") };   // objects
        for (Animal a : pets) {
            a.makeSound();
        }
    }
}`;

export const ANSWERS = [
  {
    id: "oop", tab: "OOP concepts", source: "QUESTION BANK · SYLLABUS UNIT I", marks: "5 or 12 marks",
    q: "Explain in detail about the various object-oriented programming concepts with an example.",
    three: "OOP builds programs from objects that hold data and methods together. Its concepts are class, object, encapsulation (hiding data), abstraction (hiding complexity), inheritance (reusing a parent class) and polymorphism (one name, many forms).",
    parts: [
      { h: "Introduction",
        core: ["**Object-oriented programming (OOP)** organises a program around **objects**, which combine data (fields) and behaviour (methods), instead of around functions alone as in C. Java is an object-oriented language: every program is built from classes."],
        more: ["Real-life view: a college has students, teachers and courses. In OOP each of these becomes a class, and each real student becomes an object with its own name and marks.",
          { table: [["Procedural (C)", "Object-oriented (Java)"], ["Program = functions", "Program = objects"], ["Data and functions are separate", "Data and methods are bundled in a class"], ["Data is open to every function", "Data can be hidden with `private`"], ["Hard to reuse and extend", "Reuse through inheritance"]] }] },
      { h: "Class and object",
        core: ["A **class** is a blueprint (template) that defines fields and methods. An **object** is an instance of a class, created with `new`; it has its own copy of the fields.",
          { code: "class Student {\n    String name;\n    int marks;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s1 = new Student();   // s1 is an object\n    }\n}" }],
        more: ["Real-life example: a house plan is the class; each house built from it is an object. One class can make any number of objects.",
          { code: "class Student {\n    String name;\n    int marks;\n    void show() {\n        System.out.println(name + \" scored \" + marks);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s1 = new Student();\n        s1.name = \"Asha\";\n        s1.marks = 92;\n        Student s2 = new Student();\n        s2.name = \"Ravi\";\n        s2.marks = 85;\n        s1.show();\n        s2.show();\n    }\n}", out: "Asha scored 92\nRavi scored 85" }] },
      { h: "Encapsulation",
        core: ["Encapsulation **wraps data and methods into one unit** (a class) and **hides the data** with `private`, so it can be reached only through methods. Advantage: data security and control.",
          "Real-life example: a capsule hides the medicine inside; a bank hides your balance, which changes only through deposit and withdraw."],
        more: [{ code: "class Account {\n    private int balance = 1000;\n    public void withdraw(int amount) {\n        if (amount <= balance) {\n            balance = balance - amount;\n            System.out.println(\"Withdrawn \" + amount);\n        } else {\n            System.out.println(\"Insufficient balance\");\n        }\n    }\n    public int getBalance() {\n        return balance;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Account acc = new Account();\n        acc.withdraw(300);\n        acc.withdraw(5000);\n        System.out.println(\"Balance = \" + acc.getBalance());\n    }\n}", out: "Withdrawn 300\nInsufficient balance\nBalance = 700" },
          "Writing `acc.balance = 99999;` in `Main` gives a compile error, because `balance` is private. The method checks every change."] },
      { h: "Abstraction",
        core: ["Abstraction **shows only the essential features and hides the implementation details**. In Java it is achieved with **abstract classes** and **interfaces**. Advantage: reduces complexity.",
          "Real-life example: a driver uses the steering wheel and pedals without knowing how the engine works."],
        more: [{ code: "abstract class Shape {\n    abstract double area();\n}\n\nclass Circle extends Shape {\n    double r = 2;\n    double area() {\n        return 3.14 * r * r;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape s = new Circle();\n        System.out.println(\"Area = \" + s.area());\n    }\n}", out: "Area = 12.56" },
          "The user of `Shape` only knows that every shape has an `area()`; how it is calculated is hidden inside each subclass.",
          "Encapsulation vs abstraction: encapsulation hides the **data**; abstraction hides the **complexity**."] },
      { h: "Inheritance",
        core: ["Inheritance lets a **child class acquire the fields and methods of a parent class** using `extends`. It models an **IS-A** relationship (a Dog is an Animal). Advantage: code reusability.",
          { code: "class Animal {\n    void eat() {\n        System.out.println(\"Animal eats\");\n    }\n}\n\nclass Dog extends Animal {   // Dog gets eat() from Animal\n}" }],
        more: [{ code: "class Animal {\n    void eat() {\n        System.out.println(\"Animal eats\");\n    }\n}\n\nclass Dog extends Animal {\n    void bark() {\n        System.out.println(\"Dog barks\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Dog d = new Dog();\n        d.eat();\n        d.bark();\n    }\n}", out: "Animal eats\nDog barks" },
          { pre: "        Animal\n       /      \\\n     Dog      Cat", title: "Draw the family tree" },
          "Real-life example: a child inherits features from the parents and also has features of its own. Types: single, multilevel, hierarchical (and multiple through interfaces)."] },
      { h: "Polymorphism",
        core: ["Polymorphism means **one name, many forms**. **Compile-time** polymorphism is method **overloading** (same name, different parameters); **runtime** polymorphism is method **overriding** (a child redefines a parent's method). Advantage: flexibility.",
          "Real-life example: one person is a student in class, a customer in a shop and a son or daughter at home."],
        more: [{ code: "class Calc {\n    int add(int a, int b) {\n        return a + b;\n    }\n    int add(int a, int b, int c) {\n        return a + b + c;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Calc c = new Calc();\n        System.out.println(c.add(2, 3));\n        System.out.println(c.add(2, 3, 4));\n    }\n}", out: "5\n9" },
          "Overriding is shown in the full program below: the same call `a.makeSound()` prints Woof for a Dog and Meow for a Cat."] },
      { h: "One program, all the concepts", full: true,
        core: [{ code: FULL_OOP, out: "Tommy says Woof\nKitty says Meow" }] },
      { h: "Conclusion",
        core: ["Together, class, object and the four pillars make Java programs **modular, secure, reusable and easy to maintain**, which is why Java is used for large real-world systems."] },
    ],
    check: { short: "introduction, class and object, each pillar with a definition, a real-life example and its advantage, a small code line each, conclusion.", full: "procedural vs OOP table, a program with output for every concept, the family-tree diagram, one program using all four." },
  },
];

// How the Theory Corner PDF (src/shell/theoryPdf.js) prints the interactive blocks.
Flashcards.print = () => ({ cards: CARDS });
DiffTable.print = () => ({ diffs: DIFFS });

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
      <P>The question bank's big theory question on OOP (syllabus Unit I). Write your answer on paper first, then compare. <strong>Key points only</strong> is the short, to-the-point answer; <strong>Full answer</strong> adds a program with output for every concept.</P>,
      <ExamAnswers answers={ANSWERS} />,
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
