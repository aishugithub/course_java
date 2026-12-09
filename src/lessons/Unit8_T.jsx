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
const SRC = "LIKELY EXAM QUESTION · SYLLABUS UNIT II";

const CTOR_PROGRAM = `class Student {
    String name;
    int age;

    Student() {                          // default (no-argument)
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
}`;

export const ANSWERS = [
  {
    id: "ctor", tab: "Constructors", source: SRC, marks: "5 or 12 marks",
    q: "Explain constructors and their types with an example.",
    three: "A constructor is a special member with the same name as the class and no return type. It runs automatically when an object is created with `new` and initialises the object. Types: default (no-argument), parameterised and copy constructors.",
    parts: [
      { h: "Definition",
        core: ["A **constructor** is a special member of a class that is **called automatically when an object is created** with `new`. Its job is to **initialise** the object's fields."],
        more: ["Real-life example: a new phone is switched on with factory settings already in place; a student filling the admission form gives their own details at the start. Constructors do the same for objects.",
          "Without a constructor, every new object starts with default values (0, null) and the fields must be set one by one afterwards."] },
      { h: "Rules of a constructor",
        core: ["It has the **same name as the class**; it has **no return type**, not even `void`; it can take parameters; it runs **once per object**; it can be overloaded; if no constructor is written, the compiler supplies a default one."],
        more: ["Common mistake: writing `void Student() { }` makes it an ordinary method, not a constructor, so it does not run on `new`."] },
      { h: "Type 1: default (no-argument) constructor",
        core: ["Takes **no parameters** and gives every object the same starting values.",
          { code: "Student() {\n    name = \"New student\";\n    age = 18;\n}" }],
        more: ["If the class has no constructor at all, the compiler adds an invisible default constructor that leaves the fields at their default values:",
          { code: "class Student {\n    String name;\n    int age;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s = new Student();\n        System.out.println(s.name + \" \" + s.age);\n    }\n}", out: "null 0" },
          "Once you write any constructor yourself, the compiler no longer adds the default one, so `new Student()` becomes a compile error unless you write it too."] },
      { h: "Type 2: parameterised constructor",
        core: ["Takes **parameters**, so each object can start with **different values**.",
          { code: "Student(String name, int age) {\n    this.name = name;\n    this.age = age;\n}" }],
        more: ["`this.name` is the object's field; `name` alone is the parameter. `this` removes the confusion when both have the same name.",
          "Called as `new Student(\"Asha\", 19)`: the arguments must match the parameters in number, type and order."] },
      { h: "Type 3: copy constructor",
        core: ["Takes **an object of the same class** and copies its fields into a **new, separate** object.",
          { code: "Student(Student s) {\n    this.name = s.name;\n    this.age = s.age;\n}" }],
        more: ["The copy is independent: changing it does not change the original.",
          { code: "class Point {\n    int x, y;\n    Point(int x, int y) {\n        this.x = x;\n        this.y = y;\n    }\n    Point(Point p) {\n        this.x = p.x;\n        this.y = p.y;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Point a = new Point(2, 3);\n        Point b = new Point(a);\n        b.x = 10;\n        System.out.println(\"a = \" + a.x + \", \" + a.y);\n        System.out.println(\"b = \" + b.x + \", \" + b.y);\n    }\n}", out: "a = 2, 3\nb = 10, 3" },
          "Java has no built-in copy constructor as C++ does; we write it ourselves."] },
      { h: "Example program with output",
        core: [{ code: CTOR_PROGRAM, out: "New student 18\nAsha 19\nAsha 19" }],
        more: ["Having several constructors with different parameters in one class is **constructor overloading**; `new` picks the one whose parameters match the arguments."] },
      { h: "Constructor vs method",
        core: [{ table: [["Point", "Constructor", "Method"], ["Name", "Same as the class", "Any name"], ["Return type", "None, not even `void`", "Must have one (or `void`)"], ["Called", "Automatically by `new`", "Explicitly: `obj.display()`"], ["How many times", "Once per object", "Any number of times"], ["Purpose", "Initialise the object", "Perform a task"], ["Inherited", "No", "Yes"]] }] },
      { h: "Conclusion",
        core: ["Constructors make sure every object starts in a valid state. Use a default constructor for common starting values, a parameterised one for individual values, and a copy constructor to duplicate an object."] },
    ],
    check: { short: "definition, rules, the three types each with code, one program with output, constructor vs method table.", full: "real-life examples, the compiler's default constructor, the role of `this`, the independent-copy program, constructor overloading." },
  },
  {
    id: "access", tab: "Access specifiers", source: SRC, marks: "5 or 12 marks",
    q: "Explain access specifiers in Java.",
    three: "Access specifiers set which code can use a class member: `private` (same class only), default (same package), `protected` (same package and subclasses) and `public` (everywhere).",
    parts: [
      { h: "Definition",
        core: ["**Access specifiers** (access modifiers) are keywords that set the **visibility** of classes, fields, methods and constructors, that is, which other code may use them. Java has four levels: `private`, default, `protected`, `public`."],
        more: ["Real-life example: in a house, your diary is private, the family photo album is for the household (default), the family recipe is passed on to the children even when they move away (protected), and the name plate on the gate is public."] },
      { h: "private",
        core: ["Accessible **only within the same class**. Used to hide data (encapsulation).",
          { code: "private int balance;" }],
        more: ["Other classes can reach a private field only through public methods (getters and setters), which can check every change."] },
      { h: "default (no keyword)",
        core: ["When no specifier is written, the member is accessible **within the same package only**. Also called package-private.",
          { code: "int count;   // default access" }] },
      { h: "protected",
        core: ["Accessible **within the same package and in subclasses**, even subclasses in other packages.",
          { code: "protected String name;" }],
        more: ["Used for members a parent class wants to share with its children but not with unrelated classes."] },
      { h: "public",
        core: ["Accessible **from every class in every package**.",
          { code: "public int getBalance() {\n    return balance;\n}" }] },
      { h: "Access table",
        core: [{ table: [["Specifier", "Same class", "Same package", "Subclass (other package)", "Other package"], ["private", "Yes", "No", "No", "No"], ["default", "Yes", "Yes", "No", "No"], ["protected", "Yes", "Yes", "Yes", "No"], ["public", "Yes", "Yes", "Yes", "Yes"]] },
          "Memory trick: the number of \"Yes\" grows 1, 2, 3, 4 from private to public."] },
      { h: "Example program with output",
        core: [{ code: "class Account {\n    private int balance;\n    public void deposit(int amount) {\n        if (amount > 0) {\n            balance += amount;\n        } else {\n            System.out.println(\"Invalid amount\");\n        }\n    }\n    public int getBalance() {\n        return balance;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Account a = new Account();\n        a.deposit(500);\n        a.deposit(-100);\n        System.out.println(\"Balance = \" + a.getBalance());\n    }\n}", out: "Invalid amount\nBalance = 500" }],
        more: ["Trying `a.balance = 1000000;` in `Main` is stopped by the compiler:",
          { code: "a.balance = 1000000;", out: "error: balance has private access in Account", noRun: true },
          "The private field plus public methods is how Java achieves **encapsulation**: data is safe, and the setter rejects bad values."] },
      { h: "Rules for classes", full: true,
        core: ["A top-level class can only be `public` or default (not private or protected). A file can have only one public class, and the file name must match it (`Main.java` for `public class Main`). Constructors can be private too, to stop other classes creating objects."] },
      { h: "Conclusion",
        core: ["Access specifiers control visibility: keep data `private`, share with children through `protected`, and expose only the methods others need as `public`."] },
    ],
    check: { short: "definition, the four specifiers each with its scope and a code line, the access table, one program with output.", full: "the house analogy, the private-access compile error, encapsulation link, the rules for classes and files." },
  },
];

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
      <P>The two long-answer questions on building classes (syllabus Unit II). Pick a question, write your answer on paper, then compare. <strong>Key points only</strong> is the short, to-the-point answer; <strong>Full answer</strong> adds the extra programs and rules.</P>,
      <ExamAnswers answers={ANSWERS} />,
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
