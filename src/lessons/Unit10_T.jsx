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
  ["Polymorphism", T.blue, "The ability of one method call or name to take many forms, behaving differently depending on the arguments or the object it is called on.", "One remote button, many TVs", "a.sound() prints Woof or Meow"],
  ["Method overloading", T.blue, "Two or more methods in the same class with the same name but different parameter lists (number, type or order of parameters).", "\"Call\" a friend, \"call\" a taxi", "add(int, int) and add(double, double)"],
  ["Method overriding", T.purple, "A subclass provides its own implementation of an inherited method with the same name, parameters and return type.", "Same recipe name, your own way of cooking", "@Override void sound() { System.out.println(\"Woof\"); }"],
  ["Dynamic method dispatch", T.purple, "The mechanism by which a call to an overridden method is resolved at run time, using the type of the object rather than the reference.", "The JVM asks the object, not the label", "Animal a = new Dog(); a.sound();"],
  ["Exception", T.red, "An object representing an abnormal condition that occurs during program execution and disrupts the normal flow of instructions.", "A ball thrown to the boundary", "ArithmeticException: / by zero"],
  ["Checked exception", T.orange, "An exception checked at compile time; the method must catch it or declare it with throws. Subclasses of Exception except RuntimeException.", "A form the compiler won't let you skip", "IOException, FileNotFoundException"],
  ["Unchecked exception", T.orange, "An exception not checked at compile time: RuntimeException and its subclasses, usually caused by programming errors.", "A bug the compiler can't see", "NullPointerException, ArithmeticException"],
  ["finally", T.teal, "A block after try/catch that always executes, whether or not an exception occurred; used for clean-up code.", "Switching off the lights whatever happened", "finally { file.close(); }"],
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
  ov: { a: "Overloading", b: "Overriding", rows: [
    ["Same name, different parameter list", "a"], ["Same name and same parameter list", "b"],
    ["Usually within one class", "a"], ["Between a superclass and a subclass", "b"],
    ["Resolved at compile time", "a"], ["Resolved at run time", "b"],
    ["Compile-time (static) polymorphism", "a"], ["Runtime (dynamic) polymorphism", "b"],
    ["Return type alone cannot differ", "a"], ["Access cannot be made weaker", "b"],
  ] },
  cu: { a: "Checked", b: "Unchecked", rows: [
    ["Checked at compile time", "a"], ["Not checked at compile time", "b"],
    ["Must be caught or declared with throws", "a"], ["Catching or declaring is optional", "b"],
    ["Subclasses of Exception (not RuntimeException)", "a"], ["RuntimeException and its subclasses", "b"],
    ["e.g. IOException, InterruptedException", "a"], ["e.g. ArithmeticException, NullPointerException", "b"],
  ] },
  tt: { a: "throw", b: "throws", rows: [
    ["Used inside a method body", "a"], ["Used in a method header", "b"],
    ["Followed by an exception object", "a"], ["Followed by exception class names", "b"],
    ["Throws one exception at a time", "a"], ["Can list several, comma-separated", "b"],
    ["throw new IOException(\"disk\");", "a"], ["void read() throws IOException", "b"],
  ] },
  ff: { a: "final", b: "finally", rows: [
    ["A keyword (modifier)", "a"], ["A block in exception handling", "b"],
    ["Applies to variables, methods, classes", "a"], ["Follows try or catch", "b"],
    ["Stops change: constant, no override, no subclass", "a"], ["Always runs: used for clean-up", "b"],
  ] },
};

function DiffTable() {
  const [k, setK] = useState("ov");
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
const SRC = "LIKELY EXAM QUESTION · SYLLABUS UNIT III";

const BANK_PROGRAM = `class LowBalanceException extends Exception {
    LowBalanceException(String msg) {
        super(msg);
    }
}

class Account {
    int balance = 500;
    void withdraw(int amount) throws LowBalanceException {
        if (amount > balance) {
            throw new LowBalanceException("Only " + balance + " left");
        }
        balance -= amount;
        System.out.println("Withdrawn " + amount);
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        try {
            a.withdraw(200);
            a.withdraw(900);
        } catch (LowBalanceException e) {
            System.out.println("Refused: " + e.getMessage());
        }
        System.out.println("Balance = " + a.balance);
    }
}`;

const AREA_PROGRAM = `public class Main {
    static int area(int side) {
        return side * side;
    }

    static int area(int length, int width) {
        return length * width;
    }

    public static void main(String[] args) {
        System.out.println("Square: " + area(5));
        System.out.println("Rectangle: " + area(4, 6));
    }
}`;

const STUDENT_PROGRAM = `class Student {
    String name;
    int roll;

    Student() {
        this("Unknown", 0);
    }

    Student(String name) {
        this(name, 0);
    }

    Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
    }

    void show() {
        System.out.println(name + " " + roll);
    }
}

public class Main {
    public static void main(String[] args) {
        new Student().show();
        new Student("Asha").show();
        new Student("Ravi", 15).show();
    }
}`;

const THIS_SUPER_PROGRAM = `class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    void show() {
        System.out.println("Name: " + name);
    }
}

class Student extends Person {
    int roll;

    Student(String name) {
        this(name, 0);
    }

    Student(String name, int roll) {
        super(name);
        this.roll = roll;
    }

    @Override
    void show() {
        super.show();
        System.out.println("Roll: " + roll);
    }
}

public class Main {
    public static void main(String[] args) {
        new Student("Asha", 12).show();
        new Student("Ravi").show();
    }
}`;

export const ANSWERS = [
  {
    id: "poly", tab: "Polymorphism", source: SRC, marks: "5 or 14 marks",
    q: "What is polymorphism? Explain compile-time and runtime polymorphism with examples.",
    three: "Polymorphism means one name, many forms. Compile-time polymorphism is method overloading, decided by the compiler from the arguments; runtime polymorphism is method overriding, decided by the JVM from the actual object (dynamic method dispatch).",
    parts: [
      { h: "Definition",
        core: ["**Polymorphism** (Greek: \"many forms\") is the ability of **one method name or call to behave differently** in different situations. It is one of the four pillars of OOP."],
        more: ["Real-life example: one person is a student in class, a customer in a shop and a son or daughter at home: the same person, different behaviour in each place.",
          { pre: "             Polymorphism\n            /            \\\n   Compile-time          Runtime\n   (static)              (dynamic)\n   method overloading    method overriding", title: "Draw the two types" }] },
      { h: "Compile-time polymorphism: method overloading",
        core: ["**Several methods in one class share a name but differ in the number, type or order of parameters.** The **compiler** chooses which one to call from the arguments, so it is decided at compile time.",
          { code: "class Calc {\n    int add(int a, int b) {\n        return a + b;\n    }\n    int add(int a, int b, int c) {\n        return a + b + c;\n    }\n    double add(double a, double b) {\n        return a + b;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Calc c = new Calc();\n        System.out.println(c.add(2, 3));\n        System.out.println(c.add(2, 3, 4));\n        System.out.println(c.add(2.5, 1.5));\n    }\n}", out: "5\n9\n4.0" }],
        more: ["Rule: the **return type alone cannot** distinguish overloaded methods; `int add(int a, int b)` and `double add(int a, int b)` together are a compile error.",
          "If no exact match exists, Java widens the argument: `add(2, 3L)` would use a `long` or `double` version if there is one.",
          "Real-life example: \"draw\" a line, a circle or a picture: the same verb, different inputs."] },
      { h: "Runtime polymorphism: method overriding",
        core: ["**A subclass redefines an inherited method with the same name, parameters and return type.** Which version runs is decided **at run time** from the actual object.",
          { code: "class Animal {\n    void sound() { System.out.println(\"Some sound\"); }\n}\nclass Dog extends Animal {\n    @Override\n    void sound() { System.out.println(\"Woof\"); }\n}" }] },
      { h: "Dynamic method dispatch",
        core: ["A **superclass reference can refer to a subclass object**: `Animal a = new Dog();`. When `a.sound()` is called, the **JVM looks at the object, not the reference type**, and runs `Dog`'s version."],
        more: [{ code: "class Animal {\n    void sound() {\n        System.out.println(\"Some sound\");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    void sound() {\n        System.out.println(\"Woof\");\n    }\n}\n\nclass Cat extends Animal {\n    @Override\n    void sound() {\n        System.out.println(\"Meow\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Animal[] zoo = { new Animal(), new Dog(), new Cat() };\n        for (Animal a : zoo) {\n            a.sound();\n        }\n    }\n}", out: "Some sound\nWoof\nMeow" },
          "The same line `a.sound()` prints three different things: that is runtime polymorphism. A new subclass (Cow) would work in this loop without changing it."] },
      { h: "Rules of overriding",
        core: ["Same name, parameters and return type; the access **cannot be reduced** (a public method stays public); `final`, `static` and `private` methods are **not** overridden; constructors are not overridden; `@Override` asks the compiler to check."] },
      { h: "Overloading vs overriding",
        core: [{ table: [["Point", "Overloading", "Overriding"], ["Polymorphism", "Compile-time (static)", "Runtime (dynamic)"], ["Where", "Same class", "Parent and child classes"], ["Parameters", "Must differ", "Must be the same"], ["Return type", "Can differ", "Same (or a subtype)"], ["Decided by", "Compiler, from the arguments", "JVM, from the object"], ["Inheritance needed", "No", "Yes"], ["static / final methods", "Can be overloaded", "Cannot be overridden"]] }] },
      { h: "Advantages",
        core: ["One interface for many forms, code that works for future subclasses without change, cleaner names (one `add` instead of `addInt`, `addDouble`), easier extension and maintenance."] },
      { h: "Conclusion",
        core: ["Polymorphism lets one name do many jobs: overloading chooses at compile time by parameters, overriding chooses at run time by the object."] },
    ],
    check: { short: "definition, the two types, overloading with a program, overriding with dynamic method dispatch, the comparison table.", full: "real-life examples, the types diagram, overloading rules, the Animal array program, rules of overriding, advantages." },
  },
  {
    id: "over", tab: "Overloading", source: SRC, marks: "5 or 14 marks",
    q: "Explain method overloading and constructor overloading with examples.",
    three: "Overloading means two or more methods, or constructors, of one class share a name but have different parameter lists. The compiler picks the version from the arguments, so it is compile-time polymorphism. Overloaded constructors create objects in different ways and can call each other with this(...).",
    parts: [
      { h: "Definition",
        core: ["**Method overloading** is having **two or more methods in the same class with the same name but different parameter lists**. **Constructor overloading** is the same idea for constructors. The **compiler** chooses the version from the arguments, so overloading is **compile-time polymorphism**."],
        more: ["Real-life example: the word \"call\". Call a friend, call a taxi, call a meeting: one word, and what follows it tells you which meaning.",
          "Without overloading, each version needs its own name: `addInt`, `addDouble`, `addThree`."] },
      { h: "Rules of overloading",
        core: ["The parameter lists must differ in at least one of these:",
          { table: [["Differ in", "Example"], ["**Number** of parameters", "`area(int)` and `area(int, int)`"], ["**Type** of parameters", "`show(int)` and `show(String)`"], ["**Order** of types", "`add(int, double)` and `add(double, int)`"]] },
          "The **return type alone** is not enough, and changing only the parameter names is not enough: both are compile errors."] },
      { h: "Method overloading: program",
        core: [{ code: AREA_PROGRAM, out: "Square: 25\nRectangle: 24" }],
        more: ["`area(5)` has one argument, so the compiler picks `area(int)`; `area(4, 6)` has two, so it picks `area(int, int)`."] },
      { h: "How the compiler chooses: type promotion", full: true,
        core: ["An **exact match** is used first. If there is none, Java **widens** the argument to the nearest larger type:",
          { pre: "byte -> short -> int -> long -> float -> double\n                  ^\n         char ----+", title: "Widening ladder" },
          { code: "public class Main {\n    static void f(int x) {\n        System.out.println(\"int version\");\n    }\n\n    static void f(double x) {\n        System.out.println(\"double version\");\n    }\n\n    public static void main(String[] args) {\n        f(5);\n        f('A');\n        f(5L);\n    }\n}", out: "int version\nint version\ndouble version" },
          "If two versions fit equally well, the call is **ambiguous** and does not compile."] },
      { h: "Constructor overloading: program",
        core: ["A class can have **several constructors with different parameter lists**, so an object can be created with whatever details are known. **this(...)** calls another constructor of the same class, so the setting-up code is written only once.",
          { code: STUDENT_PROGRAM, out: "Unknown 0\nAsha 0\nRavi 15" }],
        more: ["`new Student()` calls `this(\"Unknown\", 0)`, so the two-parameter constructor does the real work. `this(...)` must be the **first statement** of the constructor."] },
      { h: "Method overloading vs constructor overloading", full: true,
        core: [{ table: [["Point", "Method overloading", "Constructor overloading"], ["Name", "Any method name", "Always the class name"], ["Return type", "Has one; it may differ", "None"], ["Called", "On an object or class: `area(5)`", "With `new`: `new Student(\"Asha\")`"], ["Purpose", "One job for different inputs", "Create objects in different ways"], ["Calling another version", "By its name: `max(a, b)`", "`this(...)`, first statement"]] }] },
      { h: "Advantages",
        core: ["One easy name for one job, readable code, objects that can be created with full or partial details, and less repeated code. `System.out.println` is itself overloaded: it accepts an int, a double, a String and more."] },
      { h: "Conclusion",
        core: ["Overloading gives one name several parameter lists: overloaded methods do one job for different inputs, overloaded constructors create an object in different ways, and the compiler picks the right one."] },
    ],
    check: { short: "definition of both, the rules table, one program with output for each, this(...), advantages.", full: "the real-life example, type promotion with the ladder, ambiguous calls, the method vs constructor table." },
  },
  {
    id: "ts", tab: "this and super", source: SRC, marks: "5 or 14 marks",
    q: "Explain the uses of the this and super keywords with examples.",
    three: "this refers to the current object: this.name is its field and this(...) calls another constructor of the same class. super refers to the parent part of the object: super.show() is the parent's method and super(...) calls the parent's constructor.",
    parts: [
      { h: "Definition",
        core: ["**this** is a reference to the **current object**, the one whose method or constructor is running. **super** refers to the **parent class part** of the current object. Both are used only in instance methods and constructors, **never in a static method**."],
        more: ["Real-life example: in a family house, \"my room\" is `this`; \"my parents' room\" is `super`. Same house, two parts."] },
      { h: "Uses of this",
        core: ["1. **this.field**: the object's own field, when a parameter has the same name.",
          { code: "Student(String name) {\n    this.name = name;     // field = parameter\n}" },
          "2. **this(...)**: calls **another constructor of the same class**.",
          { code: "Student(String name) {\n    this(name, 0);\n}" },
          "3. **this.method()**: calls a method of the current object (writing `this.` is optional)."],
        more: ["4. `this` can be passed as an argument or returned from a method: `return this;` gives the caller the current object.",
          "Common mistake: `name = name;` copies the parameter into itself, and the field stays null."] },
      { h: "Uses of super",
        core: ["1. **super(...)**: calls the **parent's constructor**, so the parent sets up its own fields.",
          { code: "Student(String name, int roll) {\n    super(name);\n    this.roll = roll;\n}" },
          "2. **super.method()**: calls the **parent's version** of an overridden method.",
          { code: "void show() {\n    super.show();\n    System.out.println(\"Roll: \" + roll);\n}" },
          "3. **super.field**: the parent's field, when the child has a field with the same name."],
        more: [{ code: "class Person {\n    String type = \"Person\";\n}\n\nclass Student extends Person {\n    String type = \"Student\";\n\n    void show() {\n        System.out.println(this.type);\n        System.out.println(super.type);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new Student().show();\n    }\n}", out: "Student\nPerson" },
          "A user-defined exception uses `super(msg)` to hand its message to the class `Exception`."] },
      { h: "Program using both",
        core: [{ code: THIS_SUPER_PROGRAM, out: "Name: Asha\nRoll: 12\nName: Ravi\nRoll: 0" }] },
      { h: "Order of the constructor calls", full: true,
        core: [{ pre: "new Student(\"Ravi\")\n      |\n      v\nStudent(String)  --- this(name, 0) --->  Student(String, int)\n                                              |\n                                              |  super(name)\n                                              v\n                                         Person(String)   sets name\n                                              |\n                                              v\n                                         back in Student: roll = 0", title: "Constructor chain" }] },
      { h: "Rules",
        core: ["`this(...)` and `super(...)` are allowed only in a constructor and must be its **first statement**, so **one constructor cannot have both**. If neither is written, the compiler adds **super()**; if the parent has no constructor without parameters, that is a compile error."] },
      { h: "this vs super",
        core: [{ table: [["Point", "this", "super"], ["Refers to", "Current object", "Parent part of the current object"], ["Field", "`this.name`", "`super.name`"], ["Method", "`this.show()`: own version", "`super.show()`: parent's version"], ["Constructor", "`this(...)`: same class", "`super(...)`: parent class"], ["Needs inheritance", "No", "Yes"]] }] },
      { h: "Conclusion",
        core: ["`this` reaches the current object's own members and constructors; `super` reaches the parent's. Together they avoid name clashes and let a child class reuse the parent's code."] },
    ],
    check: { short: "definition of both, three uses of each with a code line, one program with output, the first-statement rule, the comparison table.", full: "passing and returning this, the super.field program, the constructor chain diagram, the common mistake." },
  },
  {
    id: "exc", tab: "Exception handling", source: SRC, marks: "5 or 14 marks",
    q: "What is exception handling? Explain try, catch, finally, throw and throws with an example.",
    three: "An exception is an abnormal event at run time that disrupts the normal flow. Exception handling uses `try` (risky code), `catch` (handle it), `finally` (always runs), `throw` (raise one) and `throws` (declare one), so the program continues instead of crashing.",
    parts: [
      { h: "Definition",
        core: ["An **exception** is an **abnormal event during execution** that disrupts the normal flow of the program (dividing by zero, a wrong array index, a missing file). **Exception handling** lets the program detect it, respond, and **continue instead of terminating**."],
        more: ["Without handling, the JVM prints the error and stops; the lines after it never run:",
          { code: "int a = 10, b = 0;\nSystem.out.println(a / b);\nSystem.out.println(\"End\");", out: "Exception in thread \"main\" java.lang.ArithmeticException: / by zero", noRun: true },
          "Real-life example: a car has a spare tyre. A puncture (exception) does not end the journey; you handle it and drive on."] },
      { h: "Exception hierarchy",
        core: [{ pre: "                 Throwable\n               /           \\\n           Error           Exception\n   (StackOverflowError,    /          \\\n    OutOfMemoryError)  IOException   RuntimeException\n                       (checked)     (unchecked)\n                                     ArithmeticException\n                                     ArrayIndexOutOfBoundsException\n                                     NullPointerException", title: "Draw this tree" },
          "**Error**: serious JVM problems, not handled by programs. **Exception**: problems a program can handle."] },
      { h: "try and catch",
        core: ["`try` encloses code that may throw an exception. When one occurs, the rest of the `try` is skipped and control jumps to the matching `catch` block.",
          { code: "int a = 10, b = 0;\ntry {\n    int c = a / b;\n    System.out.println(\"Result = \" + c);\n} catch (ArithmeticException e) {\n    System.out.println(\"Cannot divide by zero\");\n}\nSystem.out.println(\"Program continues\");", out: "Cannot divide by zero\nProgram continues" }],
        more: ["**Multiple catch blocks** handle different exceptions; Java uses the first that matches, so put specific ones before the general `Exception`.",
          { code: "int[] a = {1, 2, 3};\ntry {\n    System.out.println(a[5]);\n} catch (ArithmeticException e) {\n    System.out.println(\"Maths error\");\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.println(\"Bad index: the array has only \" + a.length + \" elements\");\n} catch (Exception e) {\n    System.out.println(\"Some other error\");\n}", out: "Bad index: the array has only 3 elements" }] },
      { h: "finally",
        core: ["A block that **always executes** after `try`/`catch`, whether or not an exception occurred. Used to close files and release resources.",
          { code: "int x = 5, y = 0;\ntry {\n    System.out.println(\"Opening file\");\n    System.out.println(x / y);\n} catch (ArithmeticException e) {\n    System.out.println(\"Error: \" + e.getMessage());\n} finally {\n    System.out.println(\"Closing file\");\n}", out: "Opening file\nError: / by zero\nClosing file" }] },
      { h: "throw",
        core: ["Used **inside a method** to **throw an exception object explicitly**, usually when a rule of our own is broken.",
          { code: "int age = 15;\ntry {\n    if (age < 18) {\n        throw new IllegalArgumentException(\"Not eligible to vote\");\n    }\n    System.out.println(\"Eligible\");\n} catch (IllegalArgumentException e) {\n    System.out.println(\"Caught: \" + e.getMessage());\n}", out: "Caught: Not eligible to vote" }] },
      { h: "throws",
        core: ["Used in a **method header** to **declare** the checked exceptions the method may pass on to its caller, who must handle them.",
          { code: "public class Main {\n    static void checkAge(int age) throws Exception {\n        if (age < 18) {\n            throw new Exception(\"Not eligible to vote\");\n        }\n        System.out.println(\"Eligible\");\n    }\n\n    public static void main(String[] args) {\n        try {\n            checkAge(20);\n            checkAge(15);\n        } catch (Exception e) {\n            System.out.println(\"Caught: \" + e.getMessage());\n        }\n    }\n}", out: "Eligible\nCaught: Not eligible to vote" }],
        more: [{ table: [["throw", "throws"], ["Throws an exception", "Declares an exception"], ["Inside a method body", "In the method header"], ["Followed by an object: `throw new X(...)`", "Followed by class names: `throws IOException`"], ["One exception at a time", "Can list several, separated by commas"]] }] },
      { h: "Checked vs unchecked exceptions",
        core: [{ table: [["Checked", "Unchecked"], ["Checked by the compiler", "Not checked by the compiler"], ["Must be caught or declared with `throws`", "Handling is optional"], ["Subclasses of `Exception` (not Runtime)", "Subclasses of `RuntimeException`"], ["`IOException`, `FileNotFoundException`", "`ArithmeticException`, `NullPointerException`"]] }] },
      { h: "Conclusion",
        core: ["Exception handling keeps a program running when something goes wrong: `try` and `catch` handle the problem, `finally` cleans up, `throw` raises an exception and `throws` passes it to the caller."] },
    ],
    check: { short: "definition, hierarchy, each of the five keywords with a short example and output, checked vs unchecked.", full: "the crash without handling, multiple catch blocks, the throw vs throws table, real-life example." },
  },
  {
    id: "user", tab: "User-defined exception", source: SRC, marks: "5 or 14 marks",
    q: "How do you create a user-defined exception in Java? Explain with a program.",
    three: "A user-defined exception is our own exception class made by extending `Exception` (checked) or `RuntimeException` (unchecked). It is raised with `throw`, declared with `throws` and handled with `try`-`catch`.",
    parts: [
      { h: "Need",
        core: ["Built-in exceptions cannot describe the rules of our own problem, such as a low bank balance or an invalid age. A **user-defined (custom) exception** gives that situation its own name and message."] },
      { h: "Steps",
        core: ["1. Create a class that **extends `Exception`** (checked) or **`RuntimeException`** (unchecked). 2. Add a **constructor** that passes the message to `super(msg)`. 3. **`throw`** it where the rule is broken. 4. Declare it with **`throws`** (for a checked exception). 5. **Catch** it in the caller."] },
      { h: "The exception class",
        core: [{ code: "class LowBalanceException extends Exception {\n    LowBalanceException(String msg) {\n        super(msg);\n    }\n}" }],
        more: ["`super(msg)` stores the message in the parent `Exception`, so `e.getMessage()` can return it later. By convention the class name ends in `Exception`."] },
      { h: "Throwing and catching it",
        core: [{ code: "void withdraw(int amount) throws LowBalanceException {\n    if (amount > balance) {\n        throw new LowBalanceException(\"Only \" + balance + \" left\");\n    }\n    balance -= amount;\n}" },
          { code: "try {\n    a.withdraw(900);\n} catch (LowBalanceException e) {\n    System.out.println(\"Refused: \" + e.getMessage());\n}" }] },
      { h: "Complete program with output",
        core: [{ code: BANK_PROGRAM, out: "Withdrawn 200\nRefused: Only 300 left\nBalance = 300" }],
        more: ["How it runs: the first withdrawal succeeds. The second asks for 900 when only 300 is left, so `withdraw` throws; the rest of `withdraw` is skipped, the exception travels up to `main`, and the `catch` prints the message. The program then continues normally."] },
      { h: "How the exception travels", full: true,
        core: [{ pre: "main()  calls  withdraw(900)\n                  |\n                  |  throw new LowBalanceException(...)\n                  v\nwithdraw() ends at once (no catch here)\n                  |\n                  v\nmain(): matching catch (LowBalanceException e) runs\n                  |\n                  v\nnext statement after try-catch", title: "Stack unwinding" }] },
      { h: "An unchecked custom exception", full: true,
        core: ["Extending `RuntimeException` makes it unchecked: no `throws` is needed in the header.",
          { code: "class InvalidAgeException extends RuntimeException {\n    InvalidAgeException(String msg) {\n        super(msg);\n    }\n}\n\npublic class Main {\n    static void register(int age) {\n        if (age < 17) {\n            throw new InvalidAgeException(\"Age \" + age + \" is below 17\");\n        }\n        System.out.println(\"Registered, age \" + age);\n    }\n\n    public static void main(String[] args) {\n        try {\n            register(19);\n            register(15);\n        } catch (InvalidAgeException e) {\n            System.out.println(\"Error: \" + e.getMessage());\n        }\n    }\n}", out: "Registered, age 19\nError: Age 15 is below 17" }] },
      { h: "Conclusion",
        core: ["Custom exceptions make error messages meaningful for the problem being solved. Extend `Exception` when the caller must handle it, `RuntimeException` when handling is optional."] },
    ],
    check: { short: "need, the five steps, the exception class, throw and catch, a complete program with output.", full: "how it runs, the stack-unwinding diagram, an unchecked custom exception." },
  },
];

// ── Program finder ──
const QB = [
  ["Method overloading: area of square and rectangle", "area(int) and area(int, int) in one class", "Lesson 10.1"],
  ["Method overloading: largest of two and of three", "max(int, int) and max(int, int, int); the second calls the first", "Lesson 10.1"],
  ["Constructor overloading", "Student(), Student(name), Student(name, roll) with this(...)", "Lesson 10.2"],
  ["Constructor chaining: a square is a rectangle", "Rect(int side) calls this(side, side)", "Lesson 10.2"],
  ["Method overriding: Animal sounds", "Dog and Cat override sound(); Animal[] loop", "Lesson 10.3"],
  ["Runtime polymorphism: shapes and area", "Shape s = new Square(3); s.area()", "Lesson 10.3"],
  ["Overriding toString() and equals()", "public String toString(); public boolean equals(Object o), cast inside", "Lesson 10.7"],
  ["Divide by zero with try-catch-finally", "catch (ArithmeticException e); finally always runs", "Lesson 10.4"],
  ["Multiple catch blocks", "specific catches first, catch (Exception e) last", "Lesson 10.4"],
  ["Ticket cost from typed text", "Integer.parseInt in try; catch (NumberFormatException e), carry on", "Lesson 10.4"],
  ["User-defined exception: bank withdrawal", "class LowBalanceException extends Exception; throw; throws", "Lesson 10.5"],
  ["Voting age check with own exception", "throw new AgeException(...) when age < 18", "Lesson 10.5"],
  ["Marks outside 0 to 100 refused", "throw new IllegalArgumentException(...); unchecked, so no throws", "Lesson 10.5"],
  ["Ticket counter", "overloaded book(), overridden price(), SoldOutException", "Lesson 10.6"],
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
      <P>Every syllabus Unit III answer on polymorphism and exceptions is built from these words. Say each definition aloud before you flip the card.</P>,
      <Flashcards />,
      <KeyIdea>Overloading is chosen by the compiler, overriding by the object. try watches, catch handles, finally cleans up, throw throws, throws warns.</KeyIdea>,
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
    label: "Long Answer", kicker: "LONG ANSWER", title: "Polymorphism · this and super · Exceptions",
    blocks: [
      <P>The five long-answer questions on polymorphism and exceptions (question bank, syllabus Unit III). Pick a question, write your answer on paper, then compare. <strong>Key points only</strong> is the short, to-the-point answer; <strong>Full answer</strong> adds the extra programs, diagrams and tables.</P>,
      <ExamAnswers answers={ANSWERS} />,
      <Note color={T.purple} icon="💡">Memory trick: <strong>"LOad at compile, RIde at run"</strong>: overLOading is decided at compile time, overRIding at run time.</Note>,
      <KeyIdea>Definition + types + a short code line for each + a program with output = a complete answer.</KeyIdea>,
    ],
  },
  {
    label: "Programs", kicker: "PROGRAM QUESTIONS", title: "Fourteen programs, one key idea each",
    blocks: [
      <P>The programs of the question bank for sessions 25 to 28. Before tapping, say the one idea that cracks it:</P>,
      <Finder />,
      <KeyIdea>In the exam, write the key idea as a comment above your code. If the program has a small slip, the examiner can still see you knew the method.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Method overloading is an example of…", options: ["Runtime polymorphism", "Compile-time polymorphism", "Inheritance", "Encapsulation"], answer: 1, explain: "The compiler chooses the overloaded version from the arguments." },
  { q: "Which is an unchecked exception?", options: ["IOException", "FileNotFoundException", "NullPointerException", "InterruptedException"], answer: 2, explain: "NullPointerException is a RuntimeException subclass, so it's unchecked." },
  { q: "Which statement about finally is true?", options: ["It runs only if an exception occurs", "It runs whether or not an exception occurs", "It replaces catch", "It must come before try"], answer: 1, explain: "finally always runs; that's why it's used for clean-up." },
  { q: "Animal a = new Dog(); a.sound(); Dog overrides sound(). This is resolved…", options: ["At compile time, Animal's version", "At run time, Dog's version", "At compile time, Dog's version", "It is an error"], answer: 1, explain: "Dynamic method dispatch uses the object's type at run time." },
];

export default function Unit10_T(props) {
  return (
    <LessonShell {...props} unitId="Unit10_T" crumb="MODULE 10 › THEORY CORNER" title="Theory Corner: Polymorphism and Exceptions"
      sections={sections} quiz={quiz}
      next={{ title: "Module 10 complete! Next: Module 11 — Threads", text: "Two things at once: threads, their life cycle, a race on a shared counter, synchronized, and ReentrantLock." }} />
  );
}
