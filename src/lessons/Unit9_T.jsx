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
  ["Inheritance", T.blue, "The mechanism by which one class (subclass) acquires the fields and methods of another class (superclass), so common code is written once and reused.", "A child inherits features from a parent", "class Student extends Person { }"],
  ["Superclass / Subclass", T.blue, "The class being inherited from is the superclass (parent, base); the class that inherits is the subclass (child, derived).", "Parent and child", "Person is the superclass of Student"],
  ["super", T.purple, "A keyword referring to the parent: super(…) calls the parent's constructor (first line only); super.m() calls the parent's version of a method.", "Asking your parent to do their part", "super(name);  super.show();"],
  ["Method overriding", T.purple, "A subclass gives its own body to an inherited method with the same name and parameters, replacing the parent's version for its objects.", "Same recipe name, your own way of cooking", "@Override void show() { System.out.println(\"Child\"); }"],
  ["Abstract class", T.orange, "A class declared abstract that cannot be instantiated; it may contain abstract and concrete methods, fields and constructors.", "A building plan, not a building", "abstract class Shape { abstract int area(); }"],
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
const SRC = "LIKELY EXAM QUESTION · SYLLABUS UNIT II";

const INH_PROGRAM = `class Person {                          // superclass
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
}`;

const IFACE_PROGRAM = `interface Payable {
    void pay(int amount);
}

class Upi implements Payable {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " by UPI");
    }
}

class Card implements Payable {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " by card");
    }
}

public class Main {
    public static void main(String[] args) {
        Payable a = new Upi();
        Payable b = new Card();
        a.pay(250);
        b.pay(999);
    }
}`;

const IFACE_ANSWER = {
    id: "iface", tab: "Interfaces", source: SRC, marks: "5 or 14 marks",
    q: "What is an interface? Explain with an example.",
    three: "An interface is a contract: a reference type that lists methods a class promises to provide. Its methods are public abstract and its fields public static final. A class implements it with `implements`, and one class can implement many interfaces.",
    parts: [
      { h: "Definition",
        core: ["An **interface** is a **contract**: a reference type, declared with **`interface`**, that lists the methods a class **must** provide, without saying how. A class **signs** the contract with **`implements`** and gives every method a body."],
        more: ["Real-life example: a phone charger socket. Any plug of the right shape fits, whatever company made it. The checkout counter does not care whether you pay by UPI or card; it only needs something that can `pay`."] },
      { h: "Syntax",
        core: [{ code: "interface Payable {\n    void pay(int amount);\n}\n\nclass Upi implements Payable {\n    public void pay(int amount) {\n        System.out.println(\"Paid \" + amount + \" by UPI\");\n    }\n}" }] },
      { h: "Rules of an interface",
        core: ["Methods are **`public abstract`** by default. Fields are **`public static final`** (constants). **No constructors**, and **no object** of an interface can be created. A class that implements it must give a **`public`** body to **every** method, or be declared `abstract`. A class can implement **many** interfaces; an interface can **extend** other interfaces."] },
      { h: "Example program with output",
        core: [{ code: IFACE_PROGRAM, out: "Paid 250 by UPI\nPaid 999 by card" },
          "An interface **reference** (`Payable a`) can hold an object of any class that implements it; the call `a.pay(250)` runs that object's own version."] },
      { h: "Multiple inheritance through interfaces",
        core: ["A class can extend only one class, but it can implement **several interfaces**, so Java gets multiple inheritance of type without the diamond problem.",
          { code: "interface Camera {\n    void click();\n}\n\ninterface MusicPlayer {\n    void play();\n}\n\nclass Phone implements Camera, MusicPlayer {\n    public void click() {\n        System.out.println(\"Photo taken\");\n    }\n    public void play() {\n        System.out.println(\"Song playing\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Phone p = new Phone();\n        p.click();\n        p.play();\n    }\n}", out: "Photo taken\nSong playing" }] },
      { h: "default and static methods (Java 8)", full: true,
        core: ["Since Java 8 an interface may also have **`default`** methods (with a body, inherited by every implementing class) and **`static`** methods (called on the interface name).",
          { code: "interface Greeter {\n    void hello();\n\n    default void bye() {\n        System.out.println(\"Bye\");\n    }\n\n    static void info() {\n        System.out.println(\"Greeter v1\");\n    }\n}\n\nclass Desk implements Greeter {\n    public void hello() {\n        System.out.println(\"Hello\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Desk d = new Desk();\n        d.hello();\n        d.bye();\n        Greeter.info();\n    }\n}", out: "Hello\nBye\nGreeter v1" }] },
      { h: "Common errors", full: true,
        core: ["Leaving out `public` on the implementing method:",
          { code: "class Upi implements Payable {\n    void pay(int amount) { }\n}", out: "error: pay(int) in Upi cannot implement pay(int) in Payable\n  attempting to assign weaker access privileges; was public", noRun: true },
          "Writing `new Payable()` fails too: an interface is abstract and cannot be instantiated."] },
      { h: "Uses",
        core: ["Define a **common ability** for unrelated classes (Payable, Comparable, Runnable); achieve **multiple inheritance**; write code that works with **any** implementing class (**loose coupling**); full **abstraction**: what, not how."] },
      { h: "Conclusion",
        core: ["An interface says what a class must do; each implementing class decides how. It is Java's way to share a contract among unrelated classes and to inherit from more than one type."] },
    ],
    check: { short: "definition, syntax, rules (public abstract methods, constants, no constructor), one program with output, multiple inheritance with interfaces.", full: "the plug analogy, interface references, default and static methods, the weaker-access error, uses." },
};

export const ANSWERS = [
  {
    id: "inh", tab: "Inheritance and its types", source: SRC, marks: "5 or 14 marks",
    q: "What is inheritance? Explain its types with examples.",
    three: "Inheritance is the mechanism by which a subclass acquires the fields and methods of a superclass using `extends` (an IS-A relationship). Types: single, multilevel and hierarchical; multiple and hybrid only through interfaces.",
    parts: [
      { h: "Definition",
        core: ["**Inheritance** is the process by which one class **acquires the properties (fields) and behaviour (methods) of another class**. It gives **code reuse** and models an **IS-A** relationship: a Student IS-A Person."],
        more: ["Real-life example: a child inherits features such as eye colour from the parents, and also has features of its own.",
          "Without inheritance, Student, Staff and HOD classes would each repeat the same `name` field and `greet()` method."] },
      { h: "Terms and syntax",
        core: ["The class that is inherited from is the **superclass** (parent, base class); the class that inherits is the **subclass** (child, derived class).",
          { code: "class Subclass extends Superclass {\n    // new fields and methods\n}" }],
        more: ["The subclass gets every non-private member of the superclass, can **add** new members, and can **override** inherited methods. Constructors are not inherited; the subclass calls the parent's with `super(...)`."] },
      { h: "Single inheritance",
        core: ["**One subclass inherits from one superclass.**",
          { pre: "  Person\n    |\n  Student" }],
        more: [{ code: "class Person {\n    String name = \"Asha\";\n    void greet() {\n        System.out.println(\"Hi, I am \" + name);\n    }\n}\n\nclass Student extends Person {\n    int roll = 12;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.greet();\n        System.out.println(\"Roll \" + s.roll);\n    }\n}", out: "Hi, I am Asha\nRoll 12" }] },
      { h: "Multilevel inheritance",
        core: ["**A chain**: a class inherits from a class that itself inherits from another.",
          { pre: "  Vehicle\n     |\n    Car\n     |\n   ECar" }],
        more: [{ code: "class Vehicle {\n    void move() {\n        System.out.println(\"Vehicle moves\");\n    }\n}\n\nclass Car extends Vehicle {\n    void honk() {\n        System.out.println(\"Car honks\");\n    }\n}\n\nclass ECar extends Car {\n    void charge() {\n        System.out.println(\"ECar charges\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        ECar e = new ECar();\n        e.move();\n        e.honk();\n        e.charge();\n    }\n}", out: "Vehicle moves\nCar honks\nECar charges" },
          "Real-life example: grandparent, parent, child."] },
      { h: "Hierarchical inheritance",
        core: ["**Several subclasses inherit from one superclass.**",
          { pre: "        Person\n       /      \\\n  Student    Staff" }],
        more: ["Real-life example: one parent with several children. In the full program below, Student and Staff both extend Person."] },
      { h: "Multiple and hybrid inheritance",
        core: ["**Multiple**: one class with two parent classes. **Not supported with classes** in Java because of the **diamond problem**; it is achieved with **interfaces**. **Hybrid** is a mix of types; its multiple part again needs interfaces.",
          { pre: "        A\n       / \\\n      B   C     both B and C override show()\n       \\ /\n        D       D.show(): B's or C's?  (ambiguous)", title: "The diamond problem" }],
        more: [{ code: "interface Camera {\n    void click();\n}\n\ninterface MusicPlayer {\n    void play();\n}\n\nclass Phone implements Camera, MusicPlayer {\n    public void click() {\n        System.out.println(\"Photo taken\");\n    }\n    public void play() {\n        System.out.println(\"Song playing\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Phone p = new Phone();\n        p.click();\n        p.play();\n    }\n}", out: "Photo taken\nSong playing" },
          "Interfaces avoid the diamond problem because they carry no method bodies to clash (the class writes its own)."] },
      { h: "The super keyword", full: true,
        core: ["`super(...)` calls the parent's constructor (it must be the first line); `super.method()` calls the parent's version of an overridden method. The parent part of an object is always built first.",
          { code: "class Person {\n    String name;\n    Person(String name) {\n        this.name = name;\n        System.out.println(\"Person constructor\");\n    }\n}\n\nclass Student extends Person {\n    Student(String name) {\n        super(name);\n        System.out.println(\"Student constructor\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s = new Student(\"Asha\");\n        System.out.println(s.name);\n    }\n}", out: "Person constructor\nStudent constructor\nAsha" }] },
      { h: "Advantages",
        core: ["**Code reuse**, less duplication, easier maintenance (fix once in the parent), **method overriding** (runtime polymorphism), and a natural model of real-world hierarchies."] },
      { h: "One program, three types", full: true,
        core: [{ code: INH_PROGRAM, out: "Hi, I am Asha\nHi, I am Meena\nHi, I am Dr. Rao\nI head the department" }] },
      { h: "Conclusion",
        core: ["Inheritance lets new classes be built from existing ones. Java supports single, multilevel and hierarchical inheritance with classes, and multiple and hybrid inheritance through interfaces."] },
    ],
    check: { short: "definition, terms and syntax, each type with a diagram, why multiple inheritance needs interfaces (diamond problem), advantages.", full: "a program with output for each type, the super keyword and constructor order, real-life examples, one program showing three types." },
  },
  IFACE_ANSWER,
  {
    id: "absint", tab: "Abstract class vs interface", source: SRC, marks: "5 or 14 marks",
    q: "Differentiate between an abstract class and an interface with an example.",
    three: "An abstract class (declared `abstract`) can have abstract and normal methods, fields and constructors; a class extends only one. An interface is a contract of public abstract methods and constants; a class can implement many interfaces.",
    parts: [
      { h: "Abstract class",
        core: ["A class declared with **`abstract`**. It **cannot be instantiated**; it may contain **abstract methods** (no body) as well as normal methods, fields and constructors. A subclass must override every abstract method.",
          { code: "abstract class Shape {\n    abstract int area();\n    void show() {\n        System.out.println(\"Area: \" + area());\n    }\n}\n\nclass Square extends Shape {\n    int side = 4;\n    int area() {\n        return side * side;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape s = new Square();\n        s.show();\n    }\n}", out: "Area: 16" }],
        more: ["`new Shape()` is a compile error: \"Shape is abstract; cannot be instantiated\".",
          "Real-life example: \"Shape\" is an idea; you can draw a square or a circle, but not a plain \"shape\". Abstract classes give 0 to 100 percent abstraction."] },
      { h: "Interface",
        core: ["A **contract** declared with **`interface`**. Its methods are `public abstract` by default (Java 8 allows `default` and `static` methods with bodies), and its fields are `public static final` constants. A class **implements** it.",
          { code: "interface Payable {\n    int FEE = 10;\n    void pay(int amount);\n}\n\nclass Upi implements Payable {\n    public void pay(int amount) {\n        System.out.println(\"Paid \" + (amount + FEE) + \" by UPI\");\n    }\n}\n\nclass Card implements Payable {\n    public void pay(int amount) {\n        System.out.println(\"Paid \" + (amount + FEE) + \" by card\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Payable[] ways = { new Upi(), new Card() };\n        for (Payable p : ways) {\n            p.pay(500);\n        }\n    }\n}", out: "Paid 510 by UPI\nPaid 510 by card" }],
        more: ["The implementing method must be `public`; leaving it out is an error (\"attempting to assign weaker access privileges\").",
          "Real-life example: a power socket is an interface. Any plug that follows the shape works, whatever the appliance."] },
      { h: "Differences",
        core: [{ table: [["Point", "Abstract class", "Interface"], ["Keyword", "`abstract class`", "`interface`"], ["Used with", "`extends` (only one)", "`implements` (many)"], ["Methods", "Abstract and normal", "Abstract (plus `default`, `static`)"], ["Variables", "Any kind (instance, static)", "Only `public static final` constants"], ["Constructors", "Yes", "No"], ["Access of members", "Any (private, protected...)", "Public"], ["Multiple inheritance", "Not possible", "Possible"], ["Abstraction", "0 to 100 percent", "100 percent (before Java 8)"], ["Best for", "Related classes sharing code", "Unrelated classes sharing an ability"]] }] },
      { h: "Using both together", full: true,
        core: ["A class can extend one abstract class and implement interfaces at the same time.",
          { code: "interface Drawable {\n    void draw();\n}\n\nabstract class Shape implements Drawable {\n    String color = \"red\";\n    abstract double area();\n}\n\nclass Circle extends Shape {\n    double r = 1;\n    double area() {\n        return 3.14 * r * r;\n    }\n    public void draw() {\n        System.out.println(\"Drawing a \" + color + \" circle of area \" + area());\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new Circle().draw();\n    }\n}", out: "Drawing a red circle of area 3.14" }] },
      { h: "When to use which",
        core: ["Use an **abstract class** for closely related classes that share code and state (Shape, Square, Circle). Use an **interface** when unrelated classes share a capability (Payable for UPI and Card), or when a class needs several types."] },
      { h: "Conclusion",
        core: ["Both provide abstraction and cannot be instantiated. An abstract class is a partly built parent; an interface is a pure contract that any class can sign, any number of times."] },
    ],
    check: { short: "a definition of each, one program each with output, the difference table.", full: "real-life examples, the instantiation and weaker-access errors, a class using both, when to use which." },
  },
  {
    id: "fin", tab: "The final keyword", source: SRC, marks: "3 or 5 marks",
    q: "Explain the uses of the final keyword in Java.",
    three: "`final` means \"cannot be changed\": a final variable is a constant, a final method cannot be overridden, and a final class cannot be extended.",
    parts: [
      { h: "Definition",
        core: ["`final` is a **non-access modifier** meaning the item **cannot be changed** after it is defined. It can be applied to **variables, methods and classes**."] },
      { h: "final variable",
        core: ["Its value **cannot be changed** once assigned: it is a **constant**. Constants are written in UPPER_CASE.",
          { code: "final int MAX_SEATS = 60;\nfinal double PI = 3.14159;\nSystem.out.println(\"Seats: \" + MAX_SEATS);\nSystem.out.println(\"PI: \" + PI);", out: "Seats: 60\nPI: 3.14159" }],
        more: [{ code: "MAX_SEATS = 70;", out: "error: cannot assign a value to final variable MAX_SEATS", noRun: true },
          "A **blank final** instance variable is given its value once, in the constructor, so every object can have its own unchangeable value:",
          { code: "class Student {\n    final int roll;\n    Student(int roll) {\n        this.roll = roll;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student a = new Student(1);\n        Student b = new Student(2);\n        System.out.println(a.roll + \" \" + b.roll);\n    }\n}", out: "1 2" }] },
      { h: "final method",
        core: ["**Cannot be overridden** by a subclass. It is still inherited and can be called. Used to protect behaviour that must not change.",
          { code: "class Bank {\n    final double interestRate() {\n        return 7.5;\n    }\n}\n\nclass MyBank extends Bank {\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        MyBank b = new MyBank();\n        System.out.println(\"Rate: \" + b.interestRate());\n    }\n}", out: "Rate: 7.5" }],
        more: [{ code: "class MyBank extends Bank {\n    double interestRate() {\n        return 12.0;\n    }\n}", out: "error: interestRate() in MyBank cannot override interestRate() in Bank\n  overridden method is final", noRun: true }] },
      { h: "final class",
        core: ["**Cannot be extended** (no subclass). Example: `java.lang.String` is final. Used for security and to stop behaviour being changed.",
          { code: "final class Config { }\nclass MyConfig extends Config { }", out: "error: cannot inherit from final Config", noRun: true }] },
      { h: "Summary table",
        core: [{ table: [["Applied to", "Meaning", "Example"], ["Variable", "Value cannot change (constant)", "`final int MAX = 60;`"], ["Method", "Cannot be overridden", "`final void show()`"], ["Class", "Cannot be extended", "`final class String`"]] }],
        more: ["`final` and `abstract` together is a compile error: `abstract` needs a subclass to complete it, while `final` forbids one."] },
      { h: "Conclusion",
        core: ["`final` locks a value, a method or a whole class, which protects constants, important behaviour and security-sensitive classes from change."] },
    ],
    check: { short: "definition, final variable, method and class each with an example, the summary table.", full: "the compile errors for each, blank final variables, final vs abstract." },
  },
];

// ── Program finder ──
const QB = [
  ["Single inheritance: Person and Student", "class Student extends Person; call inherited greet()", "Lesson 9.1"],
  ["Constructor chaining with super", "super(name) first line; parent constructor runs first", "Lesson 9.2"],
  ["Method overriding with super.method()", "@Override void show() { super.show(); System.out.println(roll); }", "Lesson 9.2"],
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

// How the Theory Corner PDF (src/shell/theoryPdf.js) prints the interactive blocks.
Flashcards.print = () => ({ cards: CARDS });
DiffTable.print = () => ({ diffs: DIFFS });
Finder.print = () => ({ programs: QB });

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
    label: "Long Answer", kicker: "LONG ANSWER", title: "Inheritance · Interfaces · Abstract vs interface · final",
    blocks: [
      <P>The four long-answer questions on inheritance and interfaces (syllabus Unit II). Pick a question, write your answer on paper, then compare. <strong>Key points only</strong> is the short, to-the-point answer; <strong>Full answer</strong> adds a program for every type and the compile errors examiners ask about.</P>,
      <ExamAnswers answers={ANSWERS} />,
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
