import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: 0, lineHeight: 1.55, overflowX: "auto", whiteSpace: "pre" };

// ── The Need: copy-paste vs extends ──
const COPY = {
  Student: `class Student {
    String name;
    int age;
    void greet() {
        System.out.println("Hi, I am " + name);
    }
    int roll;
}`,
  Staff: `class Staff {
    String name;
    int age;
    void greet() {
        System.out.println("Hi, I am " + name);
    }
    int salary;
}`,
  Guest: `class Guest {
    String name;
    int age;
    void greet() {
        System.out.println("Hi, I am " + name);
    }
    String purpose;
}`,
};
const EXT = {
  Person: `class Person {
    String name;
    int age;
    void greet() {
        System.out.println("Hi, I am " + name);
    }
}`,
  Student: `class Student extends Person {
    int roll;
}`,
  Staff: `class Staff extends Person {
    int salary;
}`,
  Guest: `class Guest extends Person {
    String purpose;
}`,
};
function CopyPaste() {
  const [ext, setExt] = useState(false);
  const [fixed, setFixed] = useState({});
  const files = ext ? EXT : COPY;
  const places = Object.keys(files).filter((k) => files[k].includes("greet()"));
  const done = places.filter((k) => fixed[k]).length;
  const switchTo = (v) => { setExt(v); setFixed({}); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
        <button onClick={() => switchTo(false)} style={pill(!ext, T.red)}>Copy-paste the shared part</button>
        <button onClick={() => switchTo(true)} style={pill(ext, T.green)}>Write it once, extends</button>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 8 }}>
        The principal wants greet() to say <strong>"Hello, I am …"</strong>. Click every class whose greet() you must edit.
      </div>
      <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
        {Object.entries(files).map(([k, code]) => {
          const has = code.includes("greet()");
          const f = fixed[k];
          return (
            <div key={k} onClick={() => has && setFixed({ ...fixed, [k]: true })} style={{ cursor: has ? "pointer" : "default", border: `2px solid ${f ? T.green : has ? T.amber : T.border}`, borderRadius: 10, overflow: "hidden" }}>
              <pre style={{ ...pre, border: "none", borderRadius: 0, background: f ? tint(T.green, "0A") : T.codeBg }}>{f ? code.replace("Hi, I am", "Hello, I am") : code}</pre>
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 14, marginTop: 8, color: done === places.length ? T.green : T.slate }}>
        Edited {done} / {places.length} place{places.length > 1 ? "s" : ""}.{" "}
        {done === places.length && (ext ? "One edit, and Student, Staff and Guest all say Hello. They inherit it." : "Three edits for one change. Miss one and Guest still says Hi. Now try the extends version.")}
      </div>
    </div>
  );
}

// ── Anatomy: IS-A test ──
const PAIRS = [
  ["Student", "Person", true, "A student IS a person: Student extends Person."],
  ["Car", "Vehicle", true, "A car IS a vehicle: Car extends Vehicle."],
  ["Engine", "Car", false, "An engine is not a car. A car HAS an engine: make it a field, Engine engine;"],
  ["SavingsAccount", "Account", true, "A savings account IS an account."],
  ["Classroom", "Student", false, "A classroom HAS students (an array of Student), it is not one."],
  ["Mango", "Fruit", true, "A mango IS a fruit."],
];
function IsA() {
  const [ans, setAns] = useState({});
  const right = PAIRS.filter(([a, , ok]) => ans[a] === ok).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      {PAIRS.map(([a, b, ok, why]) => {
        const g = ans[a];
        return (
          <div key={a} style={{ border: `1.5px solid ${g === undefined ? T.border : g === ok ? T.green : T.red}`, borderRadius: 10, padding: "7px 12px", marginBottom: 6, background: T.card }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ flex: "1 1 220px", fontFamily: CODE_FONT, fontSize: 14 }}>class {a} extends {b}?</span>
              <button onClick={() => setAns({ ...ans, [a]: true })} style={pill(g === true, T.green)}>IS-A ✓</button>
              <button onClick={() => setAns({ ...ans, [a]: false })} style={pill(g === false, T.red)}>No</button>
            </div>
            {g !== undefined && <div style={{ fontSize: 13, color: g === ok ? T.green : T.red, marginTop: 4 }}>{g === ok ? "Right. " : "Not quite. "}{why}</div>}
          </div>
        );
      })}
      <div style={{ fontSize: 14, color: right === PAIRS.length ? T.green : T.slate }}>{right} / {PAIRS.length} correct</div>
    </div>
  );
}

// ── Inside the object ──
const MEMBERS = [
  ["name", "Person", "field"], ["age", "Person", "field"], ["greet()", "Person", "method"],
  ["roll", "Student", "field"], ["study()", "Student", "method"],
];
function Inside() {
  const [ref, setRef] = useState("Student");
  const [pick, setPick] = useState(null);
  const objs = ref === "Student" ? ["Person", "Student"] : ["Person"];
  const can = (m) => objs.includes(m[1]);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
        <button onClick={() => { setRef("Student"); setPick(null); }} style={{ ...pill(ref === "Student", T.blue), fontFamily: CODE_FONT }}>Student s = new Student();</button>
        <button onClick={() => { setRef("Person"); setPick(null); }} style={{ ...pill(ref === "Person", T.blue), fontFamily: CODE_FONT }}>Person p = new Person();</button>
      </div>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ border: `2px solid ${T.purple}`, borderRadius: 12, padding: 8, background: tint(T.purple, "08"), minWidth: 190 }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.purple, marginBottom: 4 }}>heap: ONE {ref} object</div>
          {objs.map((o) => (
            <div key={o} style={{ border: `1.5px dashed ${o === "Person" ? T.teal : T.blue}`, borderRadius: 8, padding: "4px 8px", marginBottom: 4, background: T.card }}>
              <div style={{ fontFamily: MONO, fontSize: 10.5, color: o === "Person" ? T.teal : T.blue }}>{o === "Person" ? (ref === "Student" ? "inherited from Person" : "Person part") : "added by Student"}</div>
              {MEMBERS.filter((m) => m[1] === o).map((m) => <div key={m[0]} style={{ fontFamily: CODE_FONT, fontSize: 13.5, color: pick === m[0] ? T.green : T.text, fontWeight: pick === m[0] ? 700 : 400 }}>{m[0]}</div>)}
            </div>
          ))}
        </div>
        <div style={{ flex: "1 1 240px" }}>
          <div style={{ fontSize: 13.5, marginBottom: 6 }}>Try a member on <code>{ref === "Student" ? "s" : "p"}</code>:</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {MEMBERS.map((m) => <button key={m[0]} onClick={() => setPick(m[0])} style={{ ...pill(pick === m[0], can(m) ? T.green : T.red), fontFamily: CODE_FONT }}>{ref === "Student" ? "s" : "p"}.{m[0]}</button>)}
          </div>
          {pick && (() => {
            const m = MEMBERS.find((x) => x[0] === pick);
            return <div style={{ fontSize: 14, marginTop: 8, color: can(m) ? T.green : T.red }}>{can(m) ? (m[1] === "Person" && ref === "Student" ? `Works: ${pick} was written in Person, and Student inherited it.` : `Works: ${pick} belongs to ${m[1]}.`) : `Compile error: ${pick} is not defined for Person. Inheritance flows DOWN only: a parent knows nothing about its children's members.`}</div>;
          })()}
        </div>
      </div>
    </div>
  );
}

// ── Exercises ──
const PERSON = `class Person {
    String name;

    void greet() {
        System.out.println("Hi, I am " + name);
    }
}

class Student extends Person {
    int roll;
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.name = "Asha";
        s.roll = 12;
        s.greet();
        System.out.println("Roll: " + s.roll);
    }
}`;

const PREDICT = `class Vehicle {
    int wheels = 4;

    void start() {
        System.out.println("Engine on");
    }
}

class Bike extends Vehicle {
    void ring() {
        System.out.println("Tring tring");
    }
}

public class Main {
    public static void main(String[] args) {
        Bike b = new Bike();
        b.wheels = 2;
        b.start();
        b.ring();
        System.out.println(b.wheels);
    }
}`;

export const EXERCISES = {
  person: {
    id: "person", kind: "type", title: "Your first subclass",
    task: <><strong>The question:</strong> a <code>Student</code> is a <code>Person</code> with a roll number. Make <code>Student</code> inherit the name and <code>greet()</code> from <code>Person</code>, then show a student. Type the <code>extends</code> line, the class header and the calls. <code>Student</code> never declares <code>name</code> or <code>greet()</code>, yet it can use both.</>,
    show: PERSON, typeLines: [9, 13, 16, 18], solution: PERSON,
    hints: ["class Student extends Person {", "public class Main {", "s.name = \"Asha\";  then  s.greet();"],
    tests: [{ expect: "Hi, I am Asha\nRoll: 12" }],
    requires: [{ re: /class\s+Student\s+extends\s+Person/, msg: "Write class Student extends Person {" }],
  },
  bike: {
    id: "bike", kind: "predict", title: "Predict: what the bike can do",
    task: <><strong>The question:</strong> <code>Bike</code> extends <code>Vehicle</code> and adds only <code>ring()</code>. <code>main</code> sets the bike's wheels, starts it and rings it. What are the three lines? What does Bike inherit?</>,
    code: PREDICT, solution: "Engine on\nTring tring\n2",
    hints: ["start() and wheels come from Vehicle.", "b.wheels = 2 changes this bike's own copy of the field."],
  },
  fixStaff: {
    id: "fixStaff", kind: "fix", title: "Bug: the family that won't compile",
    task: <><strong>The question:</strong> a <code>Staff</code> member is a <code>Person</code> with a salary: print a staff member's name and salary. It should print <code>Ravi earns 30000</code>. Two bugs: one in the class header, one in <code>main</code>.</>,
    starter: `class Person {
    String name;
}

class Staff extend Person {
    int salary;
}

public class Main {
    public static void main(String[] args) {
        Person r = new Person();
        r.name = "Ravi";
        r.salary = 30000;
        System.out.println(r.name + " earns " + r.salary);
    }
}`,
    solution: `class Person {
    String name;
}

class Staff extends Person {
    int salary;
}

public class Main {
    public static void main(String[] args) {
        Staff r = new Staff();
        r.name = "Ravi";
        r.salary = 30000;
        System.out.println(r.name + " earns " + r.salary);
    }
}`,
    hints: ["The keyword is extends, with an s.", "A Person object has no salary field: salary was added by Staff.", "Make r a Staff: Staff r = new Staff();"],
    tests: [{ expect: "Ravi earns 30000" }],
    requires: [{ re: /class\s+Staff\s+extends\s+Person/, msg: "Staff should extend Person." }],
  },
  dog: {
    id: "dog", kind: "make", title: "Make: Animal and Dog",
    task: <><strong>The question:</strong> a dog is an animal that can also bark: it should eat (inherited) and bark (its own). Write <code>class Dog extends Animal</code> with a method <code>bark()</code> that prints <code>Woof</code>. Expected: <code>Eating</code> then <code>Woof</code>.</>,
    starter: `class Animal {
    void eat() {
        System.out.println("Eating");
    }
}

// class Dog here

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat();
        d.bark();
    }
}`,
    solution: `class Animal {
    void eat() {
        System.out.println("Eating");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Woof");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat();
        d.bark();
    }
}`,
    hints: ["class Dog extends Animal {", "Inside: void bark() { System.out.println(\"Woof\"); }", "Don't write eat() again: Dog inherits it."],
    tests: [{ expect: "Eating\nWoof" }],
    requires: [{ re: /class\s+Dog\s+extends\s+Animal/, msg: "Write class Dog extends Animal." }],
    forbids: [{ re: /class\s+Dog[\s\S]*void\s+eat\s*\(/, msg: "Dog shouldn't write eat() again. It inherits it from Animal." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY INHERITANCE?", title: "The same lines in three classes",
    blocks: [
      <P>A college portal needs Student, Staff and Guest. All three have a name, an age and a greet(). Make one small change and count the edits:</P>,
      <CopyPaste />,
      <KeyIdea><strong>Inheritance</strong>: write the shared part once in a parent class, and let each child class <em>extend</em> it and add only what is new.</KeyIdea>,
    ],
  },
  {
    label: "IS-A", kicker: "ANATOMY", title: "class Child extends Parent",
    blocks: [
      <P>The parent is also called the <strong>superclass</strong> or base class; the child is the <strong>subclass</strong> or derived class. Before writing <code>extends</code>, say the sentence "a Child IS A Parent". If it sounds wrong, don't inherit.</P>,
      <IsA />,
      <Note color={T.orange} icon="🔁">C vs Java: in C you'd put one struct inside another, <code>struct Student {"{"} struct Person p; int roll; {"}"}</code>, and write <code>s.p.name</code>. With <code>extends</code>, Java lets you write <code>s.name</code> directly, and the methods come along too.</Note>,
      <KeyIdea>IS-A → <code>extends</code>. HAS-A → a field. A Car extends Vehicle but has an Engine.</KeyIdea>,
    ],
  },
  {
    label: "Inside", kicker: "SEE IT IN MEMORY", title: "One object, two parts",
    blocks: [
      <P><code>new Student()</code> makes ONE object on the heap. It carries the Person part and the Student part together. Try members on each reference:</P>,
      <Inside />,
      <KeyIdea>A child has everything the parent has, plus its own extras. The parent never gets the child's extras.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Write subclasses",
    blocks: [
      <P>Type a subclass, predict an inherited call, fix a broken family, then build one yourself.</P>,
      E.person,
      E.bike,
      E.fixStaff,
      E.dog,
      <KeyIdea>So far we set <code>s.name = "Asha"</code> by hand. Lesson 9.2: a Student constructor that hands the name up to Person with <code>super</code>.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which keyword makes one class inherit from another?", options: ["implements", "extends", "inherits", "super"], answer: 1, explain: "class Student extends Person. implements is for interfaces (Lesson 9.5)." },
  { q: "Which pair is a good IS-A relationship?", options: ["Engine extends Car", "Room extends House", "Teacher extends Person", "Wheel extends Bicycle"], answer: 2, explain: "A teacher IS a person. The others are HAS-A: a car has an engine." },
  { q: "Staff extends Person and adds salary. Which line does NOT compile?", options: ["Staff s = new Staff(); s.name = \"Ravi\";", "Staff s = new Staff(); s.salary = 100;", "Person p = new Person(); p.salary = 100;", "Person p = new Person(); p.name = \"Ravi\";"], answer: 2, explain: "salary was added by Staff. A plain Person object doesn't have it." },
  { q: "new Student() where Student extends Person creates…", options: ["Two objects: a Person and a Student", "One object that holds both the Person and Student parts", "Only a Person object", "No object until a constructor is written"], answer: 1, explain: "One object, with the inherited fields and the new ones together." },
];

export default function Unit9_1(props) {
  return (
    <LessonShell {...props} unitId="Unit9_1" crumb="MODULE 9 › LESSON 9.1" title="Write It Once: extends"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 9.2 — Calling the Parent: super", text: "Who builds the Person part of a Student? Constructor chains, super(name), and a child that replaces a parent's method." }} />
  );
}
