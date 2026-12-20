import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };

// ── The Need: the forgotten override ──
function Forgot() {
  const [abs, setAbs] = useState(false);
  const [forgot, setForgot] = useState(true);
  const parent = abs
    ? `abstract class Shape {
    abstract int area();
}`
    : `class Shape {
    int area() {
        return 0;     // a "dummy" answer
    }
}`;
  const square = forgot
    ? `class Square extends Shape {
    int side = 5;
    // forgot area()!
}`
    : `class Square extends Shape {
    int side = 5;
    int area() {
        return side * side;
    }
}`;
  const result = !forgot ? { col: T.green, out: "Area: 25", say: "The override is there, so both versions work." }
    : abs ? { col: T.green, err: "The type Square must implement the inherited abstract method Shape.area()", say: "The compiler refuses to build Square until it gives a real area(). The bug can't reach your users." }
    : { col: T.red, out: "Area: 0", say: "It compiles and runs, and silently prints 0. Nobody notices until the bill for 0 square metres of tiles arrives." };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setAbs(false)} style={pill(!abs, T.red)}>Shape with a dummy area()</button>
        <button onClick={() => setAbs(true)} style={pill(abs, T.green)}>abstract Shape</button>
        <span style={{ width: 12 }} />
        <label style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 13.5, cursor: "pointer" }}>
          <input type="checkbox" checked={forgot} onChange={() => setForgot(!forgot)} style={{ accentColor: T.red }} /> Square forgets to override area()
        </label>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div style={{ ...pre, flex: "1 1 230px" }}>{parent}</div>
        <div style={{ ...pre, flex: "1 1 230px" }}>{square}</div>
      </div>
      <div style={{ fontFamily: CODE_FONT, fontSize: 13, marginBottom: 4 }}>System.out.println("Area: " + new Square().area());</div>
      <div style={{ background: T.termBg, color: result.err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px" }}>{result.err || result.out}</div>
      <div style={{ fontSize: 14, color: result.col, marginTop: 6 }}>{result.say}</div>
    </div>
  );
}

// ── Rules + error identification ──
const SNIPS = [
  { code: `abstract class Shape {\n    abstract int area();\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape s = new Shape();\n    }\n}`, ok: false, why: "Cannot instantiate the type Shape. An abstract class is a plan, not a thing: you can't new it." },
  { code: `abstract class Shape {\n    abstract int area() {\n        return 0;\n    }\n}`, ok: false, why: "An abstract method has NO body: end it with a semicolon. abstract int area();" },
  { code: `class Shape {\n    abstract int area();\n}`, ok: false, why: "A class with an abstract method must itself be marked abstract." },
  { code: `abstract class Shape {\n    String name = "shape";\n    abstract int area();\n    void hello() {\n        System.out.println("I am a " + name);\n    }\n}`, ok: true, why: "Fine. An abstract class can have fields, constructors and normal methods too, alongside abstract ones." },
  { code: `abstract class Shape {\n    abstract int area();\n}\nclass Circle extends Shape {\n}`, ok: false, why: "Circle must implement area(), or be declared abstract itself." },
  { code: `abstract class Shape {\n    abstract int area();\n}\nclass Square extends Shape {\n    int area() {\n        return 16;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape s = new Square();\n    }\n}`, ok: true, why: "Fine. A Shape reference can point to a Square object (Square extends Shape and has area())." },
];
function Spot() {
  const [ans, setAns] = useState({});
  const right = SNIPS.filter((s, i) => ans[i] === s.ok).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
        {SNIPS.map((s, i) => {
          const g = ans[i];
          return (
            <div key={i} style={{ border: `1.5px solid ${g === undefined ? T.border : g === s.ok ? T.green : T.red}`, borderRadius: 10, padding: 10, background: T.card }}>
              <div style={{ ...pre, margin: 0, fontSize: 12.5 }}>{s.code}</div>
              <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                <button onClick={() => setAns({ ...ans, [i]: true })} style={pill(g === true, T.green)}>Compiles</button>
                <button onClick={() => setAns({ ...ans, [i]: false })} style={pill(g === false, T.red)}>Error</button>
              </div>
              {g !== undefined && <div style={{ fontSize: 13, color: g === s.ok ? T.green : T.red, marginTop: 6 }}>{g === s.ok ? "✓ " : "✗ "}{s.why}</div>}
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 14, marginTop: 8, color: right === SNIPS.length ? T.green : T.slate }}>{right} / {SNIPS.length} spotted</div>
    </div>
  );
}

// ── final, three ways ──
const FINALS = {
  v: { label: "final variable", code: `final int MAX_SEATS = 60;\nMAX_SEATS = 70;`, err: "The final local variable MAX_SEATS cannot be assigned", say: "A constant: set once, never changed. You met this in Lesson 4.5." },
  m: { label: "final method", code: `class Account {\n    final void showRules() {\n        System.out.println("Minimum balance 1000");\n    }\n}\n\nclass Savings extends Account {\n    void showRules() {   // try to override\n        System.out.println("No minimum balance");\n    }\n}`, err: "Cannot override the final method from Account", say: "Children inherit it and can call it, but can't replace it. Use it for rules that must never change." },
  c: { label: "final class", code: `final class Aadhaar {\n    String number;\n}\n\nclass FakeAadhaar extends Aadhaar { }`, err: "The type FakeAadhaar cannot subclass the final class Aadhaar", say: "No one can extend it. Java's own String class is final, so nobody can make a sneaky String that behaves differently." },
};
function Finals() {
  const [k, setK] = useState("v");
  const [run, setRun] = useState(false);
  const f = FINALS[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {Object.entries(FINALS).map(([key, v]) => <button key={key} onClick={() => { setK(key); setRun(false); }} style={pill(k === key, T.blue)}>{v.label}</button>)}
      </div>
      <div style={pre}>{f.code}</div>
      {!run ? <button onClick={() => setRun(true)} style={btnStyle(T.amber, T.navy)}>Compile</button> : (
        <>
          <div style={{ background: T.termBg, color: T.termErr, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px" }}>{f.err}</div>
          <div style={{ fontSize: 14, color: T.slate, marginTop: 6 }}>{f.say}</div>
        </>
      )}
    </div>
  );
}

// ── Exercises ──
const SHAPES = `abstract class Shape {
    abstract int area();

    void show() {
        System.out.println("Area: " + area());
    }
}

class Square extends Shape {
    int side = 4;

    int area() {
        return side * side;
    }
}

class Rect extends Shape {
    int w = 5;
    int h = 3;

    int area() {
        return w * h;
    }
}

public class Main {
    public static void main(String[] args) {
        Square s = new Square();
        Rect r = new Rect();
        s.show();
        r.show();
    }
}`;

const PREDICT = `abstract class Animal {
    String name;

    Animal(String name) {
        this.name = name;
    }

    abstract String sound();

    void speak() {
        System.out.println(name + " says " + sound());
    }
}

class Cat extends Animal {
    Cat() {
        super("Cat");
    }

    String sound() {
        return "Meow";
    }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Cat();
        a.speak();
    }
}`;

export const EXERCISES = {
  shapes: {
    id: "shapes", kind: "type", title: "An abstract Shape",
    task: <><strong>The question:</strong> every shape can show its area, but each kind works it out its own way: print the area of a square and of a rectangle. Type the abstract class header, the abstract method, one override and a closing brace. <code>show()</code> in Shape calls an <code>area()</code> that only the children write.</>,
    show: SHAPES, typeLines: [1, 2, 12, 15], solution: SHAPES,
    hints: ["abstract class Shape {", "abstract int area();   (no body, just a semicolon)", "int area() {", "}  closes class Square"],
    tests: [{ expect: "Area: 16\nArea: 15" }],
    requires: [{ re: /abstract\s+class\s+Shape/, msg: "Mark Shape abstract." }, { re: /abstract\s+int\s+area\s*\(\s*\)\s*;/, msg: "Declare abstract int area(); with no body." }],
  },
  cat: {
    id: "cat", kind: "predict", title: "Predict: who makes the sound?",
    task: <><strong>The question:</strong> Animal's <code>speak()</code> calls <code>sound()</code>, which Animal never writes; only <code>Cat</code> does. What does <code>a.speak()</code> print?</>,
    code: PREDICT, solution: "Cat says Meow",
    hints: ["super(\"Cat\") sets name.", "sound() runs Cat's version: Meow."],
  },
  fixShape: {
    id: "fixShape", kind: "fix", title: "Bug: two abstract mistakes",
    task: <><strong>The question:</strong> work out the area of a triangle (base 6, height 4) through an abstract <code>Shape</code>. It should print <code>Area: 12</code>. One bug is in Shape, one in <code>main</code>.</>,
    starter: `abstract class Shape {
    abstract int area() {
        return 0;
    }
}

class Tri extends Shape {
    int b = 6;
    int h = 4;

    int area() {
        return b * h / 2;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Shape();
        System.out.println("Area: " + s.area());
    }
}`,
    solution: `abstract class Shape {
    abstract int area();
}

class Tri extends Shape {
    int b = 6;
    int h = 4;

    int area() {
        return b * h / 2;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Tri();
        System.out.println("Area: " + s.area());
    }
}`,
    hints: ["'Abstract methods do not specify a body': end it with ; instead of { }.", "'Cannot instantiate the type Shape': make a Tri instead. Shape s = new Tri();"],
    tests: [{ expect: "Area: 12" }],
    requires: [{ re: /abstract\s+int\s+area\s*\(\s*\)\s*;/, msg: "The abstract method has no body: abstract int area();" }],
    forbids: [{ re: /new\s+Shape\s*\(/, msg: "You can't create a Shape: it's abstract." }],
  },
  employee: {
    id: "employee", kind: "make", title: "Make: abstract Employee",
    task: <><strong>The question:</strong> every employee gets paid, but a clerk and a manager are paid differently, and there is no such thing as a plain employee. Make <code>Employee</code> abstract with <code>abstract int pay();</code>. Write <code>Clerk extends Employee</code> whose <code>pay()</code> returns <code>20000</code>, and <code>Manager extends Employee</code> returning <code>50000</code>. Expected: <code>20000</code> then <code>50000</code>.</>,
    starter: `class Employee {
    // make this class abstract, add abstract int pay();
}

// Clerk and Manager here

public class Main {
    public static void main(String[] args) {
        Employee a = new Clerk();
        Employee b = new Manager();
        System.out.println(a.pay());
        System.out.println(b.pay());
    }
}`,
    solution: `abstract class Employee {
    abstract int pay();
}

class Clerk extends Employee {
    int pay() {
        return 20000;
    }
}

class Manager extends Employee {
    int pay() {
        return 50000;
    }
}

public class Main {
    public static void main(String[] args) {
        Employee a = new Clerk();
        Employee b = new Manager();
        System.out.println(a.pay());
        System.out.println(b.pay());
    }
}`,
    hints: ["abstract class Employee { abstract int pay(); }", "class Clerk extends Employee { int pay() { return 20000; } }", "Manager is the same with 50000."],
    tests: [{ expect: "20000\n50000" }],
    requires: [{ re: /abstract\s+class\s+Employee/, msg: "Make Employee abstract." }, { re: /abstract\s+int\s+pay\s*\(\s*\)\s*;/, msg: "Declare abstract int pay();" }],
  },
  fixFinal: {
    id: "fixFinal", kind: "fix", title: "Bug: three final rules broken",
    task: <><strong>The question:</strong> print the exam rules, the lab venue and a student's seat, in a program that uses <code>final</code> three ways. It should print <code>Pass mark: 40 of 100</code>, <code>Venue: Lab 3</code>, <code>Roll 12: Hall A</code>. It has three compile errors: a final variable is changed, a final method is overridden, a final class is extended. Find each one and remove what breaks the rule. Keep every <code>final</code>.</>,
    starter: `class Exam {
    final int MAX_MARKS = 100;

    final void rules() {
        System.out.println("Pass mark: 40 of " + MAX_MARKS);
    }
}

class LabExam extends Exam {
    void rules() {
        System.out.println("Pass mark: 20 of " + MAX_MARKS);
    }

    void venue() {
        System.out.println("Venue: Lab 3");
    }
}

final class Hall {
    void seat(int roll) {
        System.out.println("Roll " + roll + ": Hall A");
    }
}

class BigHall extends Hall {
}

public class Main {
    public static void main(String[] args) {
        LabExam lab = new LabExam();
        lab.MAX_MARKS = 50;
        lab.rules();
        lab.venue();
        Hall h = new Hall();
        h.seat(12);
    }
}`,
    solution: `class Exam {
    final int MAX_MARKS = 100;

    final void rules() {
        System.out.println("Pass mark: 40 of " + MAX_MARKS);
    }
}

class LabExam extends Exam {
    void venue() {
        System.out.println("Venue: Lab 3");
    }
}

final class Hall {
    void seat(int roll) {
        System.out.println("Roll " + roll + ": Hall A");
    }
}

public class Main {
    public static void main(String[] args) {
        LabExam lab = new LabExam();
        lab.rules();
        lab.venue();
        Hall h = new Hall();
        h.seat(12);
    }
}`,
    hints: ["The final variable cannot be assigned: MAX_MARKS is 100 for ever, so delete lab.MAX_MARKS = 50;", "Cannot override the final method from Exam: delete the rules() method inside LabExam. lab.rules() then runs Exam's version.", "The type BigHall cannot subclass the final class Hall: delete class BigHall (nothing uses it)."],
    tests: [{ expect: "Pass mark: 40 of 100\nVenue: Lab 3\nRoll 12: Hall A" }],
    requires: [{ re: /final\s+int\s+MAX_MARKS\s*=\s*100/, msg: "Keep MAX_MARKS final." }, { re: /final\s+void\s+rules\s*\(/, msg: "Keep rules() final." }, { re: /final\s+class\s+Hall/, msg: "Keep Hall final." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY ABSTRACT?", title: "What is the area of a \"shape\"?",
    blocks: [
      <P>Every shape has an area, but "shape" alone has no formula. A dummy <code>return 0;</code> in the parent is a trap. Toggle both switches:</P>,
      <Forgot />,
      <KeyIdea>An <strong>abstract method</strong> says "every child MUST write this". An <strong>abstract class</strong> is an incomplete plan that you can't create objects of.</KeyIdea>,
    ],
  },
  {
    label: "Rules", kicker: "ERROR IDENTIFICATION", title: "Compiles or error?",
    blocks: [
      <P>Decide for each snippet, then read why. These are the exact mistakes examiners put in "find the error" questions.</P>,
      <Spot />,
      <Note color={T.orange} icon="🔁">C vs Java: C has no way to say "every struct of this kind must supply this function"; a missing function pointer is just NULL and crashes at run time. Java's abstract turns that into a compile-time check.</Note>,
      <KeyIdea>Abstract method: no body, ends with <code>;</code>. Abstract class: can't <code>new</code> it; may still have fields, constructors and normal methods.</KeyIdea>,
    ],
  },
  {
    label: "final", kicker: "THE OPPOSITE OF ABSTRACT", title: "final: no more changes",
    blocks: [
      <P>abstract says "a child must finish this". <code>final</code> says the opposite: "this is finished, don't touch it". It works at three levels:</P>,
      <Finals />,
      <Note color={T.purple} icon="🧩">That's why <code>abstract final class</code> is a compile error: abstract needs a child, final forbids one.</Note>,
      <KeyIdea>final variable = constant. final method = can't override. final class = can't extend.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Write abstract classes, respect final",
    blocks: [
      <P>Type an abstract Shape, predict a call into the child, fix two abstract mistakes, design an Employee family, then find three broken <code>final</code> rules.</P>,
      E.shapes,
      E.cat,
      E.fixShape,
      E.employee,
      E.fixFinal,
      <KeyIdea>Shape was a parent with nothing but abstract methods. When a class is <em>only</em> a promise, Java has a cleaner tool: the interface, in Lesson 9.5.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which is a correct abstract method?", options: ["abstract int area() { }", "abstract int area();", "int abstract area();", "abstract area();"], answer: 1, explain: "No body, just a semicolon, with a return type." },
  { q: "Shape is abstract. Which line is an error?", options: ["Shape s = new Square();", "Shape s;", "Shape s = new Shape();", "Square q = new Square();"], answer: 2, explain: "You cannot create an object of an abstract class." },
  { q: "Circle extends abstract Shape but doesn't write area(). What happens?", options: ["area() returns 0", "Compile error unless Circle is also abstract", "Runtime error when area() is called", "Nothing"], answer: 1, explain: "A concrete child must implement every inherited abstract method." },
  { q: "A final method…", options: ["Can't be called", "Can't be overridden", "Can't be inherited", "Must be static"], answer: 1, explain: "Children inherit and can call it, but cannot replace it." },
];

export default function Unit9_4(props) {
  return (
    <LessonShell {...props} unitId="Unit9_4" crumb="MODULE 9 › LESSON 9.4" title="Abstract Classes and final"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 9.5 — Interfaces: Sign the Contract", text: "UPI, card, cash: the checkout only needs pay(). implements, many interfaces at once, and abstract class vs interface." }} />
  );
}
