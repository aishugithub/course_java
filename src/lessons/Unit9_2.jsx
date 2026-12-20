import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };

// ── The Need: who sets the private name? ──
const NEED = {
  direct: {
    label: "this.name = name;", col: T.red,
    code: `class Person {
    private String name;
    Person(String name) { this.name = name; }
}

class Student extends Person {
    int roll;
    Student(String name, int roll) {
        this.name = name;      // ✗
        this.roll = roll;
    }
}`,
    say: "Two errors. name is private to Person, so Student can't touch it. And Person has no no-argument constructor for Java to call silently.",
  },
  sup: {
    label: "super(name);", col: T.green,
    code: `class Person {
    private String name;
    Person(String name) { this.name = name; }
}

class Student extends Person {
    int roll;
    Student(String name, int roll) {
        super(name);           // ✓ Person sets its own name
        this.roll = roll;
    }
}`,
    say: "super(name) calls Person's constructor. The parent sets up its own part; the child sets up only what it added.",
  },
};
function Need() {
  const [k, setK] = useState("direct");
  const n = NEED[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {Object.entries(NEED).map(([key, v]) => <button key={key} onClick={() => setK(key)} style={{ ...pill(k === key, v.col), fontFamily: CODE_FONT }}>{v.label}</button>)}
      </div>
      <div style={pre}>{n.code}</div>
      <div style={{ fontSize: 14, color: n.col }}>{n.say}</div>
    </div>
  );
}

// ── Trace: constructor chain ──
const CHAIN = [
  { stack: ["main"], part: [], out: [], say: "main runs: new Student(\"Asha\", 12). Memory for ONE object is made; name = null, roll = 0." },
  { stack: ["main", "Student(\"Asha\", 12)"], part: [], out: [], say: "The Student constructor starts. Its very first line is super(name)…" },
  { stack: ["main", "Student(\"Asha\", 12)", "Person(\"Asha\")"], part: ["Person"], out: [], say: "…so Person's constructor runs first: this.name = \"Asha\". The Person part is ready." },
  { stack: ["main", "Student(\"Asha\", 12)", "Person(\"Asha\")"], part: ["Person"], out: ["Person part ready"], say: "Person's constructor prints its line, then returns." },
  { stack: ["main", "Student(\"Asha\", 12)"], part: ["Person", "Student"], out: ["Person part ready"], say: "Back in Student: this.roll = 12. The Student part is ready." },
  { stack: ["main", "Student(\"Asha\", 12)"], part: ["Person", "Student"], out: ["Person part ready", "Student part ready"], say: "Student's constructor prints its line." },
  { stack: ["main"], part: ["Person", "Student"], out: ["Person part ready", "Student part ready"], say: "Both frames are gone. s points to a complete object. Parent first, child second, always." },
];
function Chain() {
  const [s, setS] = useState(0);
  const c = CHAIN[s];
  const last = s === CHAIN.length - 1;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "flex-end" }}>
        <div style={{ display: "flex", flexDirection: "column-reverse", gap: 4, minWidth: 190 }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.muted, order: -1 }}>call stack (top = running)</div>
          {c.stack.map((f, i) => (
            <div key={f} style={{ border: `2px solid ${i === c.stack.length - 1 ? T.blue : T.border}`, background: i === c.stack.length - 1 ? tint(T.blue, "10") : T.card, borderRadius: 8, padding: "4px 10px", fontFamily: CODE_FONT, fontSize: 13 }}>{f}</div>
          ))}
        </div>
        <div style={{ border: `2px solid ${T.purple}`, borderRadius: 10, padding: 8, minWidth: 170, background: tint(T.purple, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.purple }}>heap: Student object</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 14, color: c.part.includes("Person") ? T.green : T.red }}>name = {c.part.includes("Person") ? "\"Asha\"" : "null"}</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 14, color: c.part.includes("Student") ? T.green : T.red }}>roll = {c.part.includes("Student") ? 12 : 0}</div>
        </div>
        <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", minWidth: 180, minHeight: 46 }}>
          {c.out.length ? c.out.map((o) => <div key={o}>{o}</div>) : <span style={{ opacity: 0.5 }}>(no output yet)</span>}
        </div>
      </div>
      <div style={{ fontSize: 14, color: T.slate, margin: "8px 0" }}>{c.say}</div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setS(Math.max(0, s - 1))} style={btnStyle(T.card, T.navy)}>◀ Back</button>
        <button disabled={last} onClick={() => setS(s + 1)} style={btnStyle(last ? T.muted : T.navy, "#fff", last)}>Step ▶</button>
        <span style={{ fontFamily: MONO, fontSize: 12, color: T.muted, alignSelf: "center" }}>{s + 1} / {CHAIN.length}</span>
      </div>
    </div>
  );
}

// ── Override and super.method() ──
const MODES = {
  none: { label: "No show() in Student", out: ["Name: Asha"], code: `class Student extends Person {
    int roll;
    // no show() here: inherits Person's
}`, say: "Student uses Person's show(). The roll number never prints." },
  over: { label: "Override show()", out: ["Roll: 12"], code: `class Student extends Person {
    int roll;
    @Override
    void show() {
        System.out.println("Roll: " + roll);
    }
}`, say: "Same name, same parameters: Student's show() REPLACES Person's for Student objects. But now the name is lost." },
  sup: { label: "Override + super.show()", out: ["Name: Asha", "Roll: 12"], code: `class Student extends Person {
    int roll;
    @Override
    void show() {
        super.show();
        System.out.println("Roll: " + roll);
    }
}`, say: "super.show() runs the parent's version first, then the child adds its line. Reuse plus extend." },
};
function Override() {
  const [k, setK] = useState("none");
  const m = MODES[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ ...pre, marginTop: 0 }}>{`class Person {
    String name = "Asha";
    void show() {
        System.out.println("Name: " + name);
    }
}`}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {Object.entries(MODES).map(([key, v]) => <button key={key} onClick={() => setK(key)} style={pill(k === key, T.blue)}>{v.label}</button>)}
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ ...pre, flex: "1 1 280px" }}>{m.code}</div>
        <div style={{ flex: "0 1 220px", marginTop: 8 }}>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13, marginBottom: 4 }}>new Student().show();</div>
          <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px" }}>{m.out.map((o) => <div key={o}>{o}</div>)}</div>
        </div>
      </div>
      <div style={{ fontSize: 14, color: T.slate }}>{m.say}</div>
    </div>
  );
}

// ── Gotchas ──
const GOTCHAS = [
  { code: `Student(String n, int r) {
    this.roll = r;
    super(n);
}`, err: "Constructor call must be the first statement in a constructor", fix: "super(n) must be the very first line. The parent is built before anything else." },
  { code: `class Person {
    Person(String n) { }
}
class Student extends Person {
    Student() { }
}`, err: "Implicit super constructor Person() is undefined", fix: "With no super(...) line, Java secretly adds super(). Person has no empty constructor, so it fails. Write super(\"some name\");" },
  { code: `@Override
void shwo() {
    System.out.println("Roll");
}`, err: "The method shwo() of type Student must override or implement a supertype method", fix: "A typo made a brand-new method instead of overriding show(). @Override caught it at compile time." },
];
function Gotchas() {
  const [open, setOpen] = useState({});
  return (
    <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", margin: "6px 0 10px" }}>
      {GOTCHAS.map((g, i) => (
        <div key={i} style={{ border: `1.5px solid ${open[i] ? T.red : T.border}`, borderRadius: 10, padding: 10, background: T.card }}>
          <div style={{ ...pre, margin: 0, fontSize: 12.5 }}>{g.code}</div>
          {!open[i] ? <button onClick={() => setOpen({ ...open, [i]: true })} style={{ ...btnStyle(T.amber, T.navy), marginTop: 8 }}>Compile it</button> : (
            <div style={{ marginTop: 8 }}>
              <div style={{ background: T.termBg, color: T.termErr, fontFamily: CODE_FONT, fontSize: 12, borderRadius: 6, padding: "6px 9px" }}>{g.err}</div>
              <div style={{ fontSize: 13.5, color: T.slate, marginTop: 6 }}>{g.fix}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Exercises ──
const SUPER = `class Person {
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
        Student s = new Student("Asha", 12);
        s.show();
    }
}`;

const ORDER = `class A {
    A() {
        System.out.println("A");
    }
}

class B extends A {
    B() {
        System.out.println("B");
    }
}

class C extends B {
    C() {
        System.out.println("C");
    }
}

public class Main {
    public static void main(String[] args) {
        new C();
    }
}`;

export const EXERCISES = {
  superTyped: {
    id: "superTyped", kind: "type", title: "super in a constructor and a method",
    task: <><strong>The question:</strong> a <code>Student</code> gets its name set by the parent's constructor, and its <code>show()</code> prints the parent's lines first, then the roll number. Type the two <code>super</code> lines, the child's constructor header and <code>main</code>'s header.</>,
    show: SUPER, typeLines: [16, 17, 23, 29], solution: SUPER,
    hints: ["Student(String name, int roll) {", "super(name);  must be the first line", "super.show();  runs Person's version", "public static void main(String[] args) {"],
    tests: [{ expect: "Name: Asha\nRoll: 12" }],
    requires: [{ re: /super\s*\(\s*name\s*\)/, msg: "Call the parent constructor with super(name);" }, { re: /super\s*\.\s*show\s*\(\s*\)/, msg: "Call the parent's show() with super.show();" }],
  },
  order: {
    id: "order", kind: "predict", title: "Predict: three generations",
    task: <><strong>The question:</strong> C extends B extends A, and each constructor prints its own letter. Only <code>new C()</code> is written. What prints, and in which order?</>,
    code: ORDER, solution: "A\nB\nC",
    hints: ["Each constructor secretly starts with super();", "So C's constructor calls B's, which calls A's, before printing anything."],
  },
  fixTeacher: {
    id: "fixTeacher", kind: "fix", title: "Bug: the teacher who won't be born",
    task: <><strong>The question:</strong> a <code>Teacher</code> is a <code>Person</code> with a subject; create one and print who teaches what. It should print <code>Meena teaches Java</code>. The constructor has two problems.</>,
    starter: `class Person {
    String name;

    Person(String name) {
        this.name = name;
    }
}

class Teacher extends Person {
    String subject;

    Teacher(String name, String subject) {
        this.subject = subject;
    }
}

public class Main {
    public static void main(String[] args) {
        Teacher t = new Teacher("Meena", "Java");
        System.out.println(t.name + " teaches " + t.subject);
    }
}`,
    solution: `class Person {
    String name;

    Person(String name) {
        this.name = name;
    }
}

class Teacher extends Person {
    String subject;

    Teacher(String name, String subject) {
        super(name);
        this.subject = subject;
    }
}

public class Main {
    public static void main(String[] args) {
        Teacher t = new Teacher("Meena", "Java");
        System.out.println(t.name + " teaches " + t.subject);
    }
}`,
    hints: ["'Implicit super constructor Person() is undefined': Person has no empty constructor.", "Pass the name up: add super(name); as the FIRST line of Teacher's constructor."],
    tests: [{ expect: "Meena teaches Java" }],
    requires: [{ re: /super\s*\(\s*name\s*\)/, msg: "Hand the name to Person with super(name);" }],
  },
  phone: {
    id: "phone", kind: "make", title: "Make: a smarter phone",
    task: <><strong>The question:</strong> a smartphone shows everything a phone shows, plus its camera. Override <code>info()</code> in <code>SmartPhone</code> so it first runs the parent's <code>info()</code>, then prints <code>Camera: 50 MP</code>. Expected: <code>Brand: Nokia</code> then <code>Camera: 50 MP</code>.</>,
    starter: `class Phone {
    String brand;

    Phone(String brand) {
        this.brand = brand;
    }

    void info() {
        System.out.println("Brand: " + brand);
    }
}

class SmartPhone extends Phone {
    int camera;

    SmartPhone(String brand, int camera) {
        super(brand);
        this.camera = camera;
    }

    // override info() here
}

public class Main {
    public static void main(String[] args) {
        SmartPhone p = new SmartPhone("Nokia", 50);
        p.info();
    }
}`,
    solution: `class Phone {
    String brand;

    Phone(String brand) {
        this.brand = brand;
    }

    void info() {
        System.out.println("Brand: " + brand);
    }
}

class SmartPhone extends Phone {
    int camera;

    SmartPhone(String brand, int camera) {
        super(brand);
        this.camera = camera;
    }

    @Override
    void info() {
        super.info();
        System.out.println("Camera: " + camera + " MP");
    }
}

public class Main {
    public static void main(String[] args) {
        SmartPhone p = new SmartPhone("Nokia", 50);
        p.info();
    }
}`,
    hints: ["@Override then void info() {", "First line inside: super.info();", "Then System.out.println(\"Camera: \" + camera + \" MP\");"],
    tests: [{ expect: "Brand: Nokia\nCamera: 50 MP" }],
    requires: [{ re: /super\s*\.\s*info\s*\(\s*\)/, msg: "Reuse the parent's version with super.info();" }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY super?", title: "Who sets the Person part?",
    blocks: [
      <P>Person keeps <code>name</code> private (Lesson 8.4) and sets it in its own constructor. A Student constructor needs a name too. Compare:</P>,
      <Need />,
      <KeyIdea><code>super(…)</code> calls the parent's constructor. Each class sets up its own fields; the child doesn't reach into the parent's.</KeyIdea>,
    ],
  },
  {
    label: "Chain", kicker: "SEE IT RUN", title: "Parents are built first",
    blocks: [
      <P>Each constructor prints a line. Step through <code>new Student("Asha", 12)</code> and watch the stack and the object:</P>,
      <Chain />,
      <Note color={T.purple} icon="🏗️">Like a building: the ground floor (Person) is finished before the first floor (Student) goes on top. If you don't write <code>super(…)</code>, Java quietly adds <code>super();</code> for you.</Note>,
      <KeyIdea>Constructors run top-down: the oldest ancestor first, the class you called new on last.</KeyIdea>,
    ],
  },
  {
    label: "Override", kicker: "super.method()", title: "Replacing a parent's method",
    blocks: [
      <P>A child can write its own version of an inherited method: same name, same parameters. That's <strong>overriding</strong>. Switch between the three versions:</P>,
      <Override />,
      <Note color={T.blue} icon="🏷️"><code>@Override</code> is optional, but it asks the compiler to check that you really are replacing a parent method. Overriding comes back in a big way in syllabus Unit III (polymorphism).</Note>,
      <KeyIdea><code>super(…)</code> = parent's constructor. <code>super.method()</code> = parent's version of a method you overrode.</KeyIdea>,
    ],
  },
  {
    label: "Gotchas", kicker: "ERROR SPOTTING", title: "Three compile errors you will meet",
    blocks: [
      <P>Guess what's wrong with each snippet, then compile it:</P>,
      <Gotchas />,
      <KeyIdea>super(…) goes first. No super line means super() with no arguments. @Override catches typos.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Chain constructors, extend methods",
    blocks: [
      <P>Type both uses of super, predict a three-level chain, fix a constructor, then override a method yourself.</P>,
      E.superTyped,
      E.order,
      E.fixTeacher,
      E.phone,
      <KeyIdea>A → B → C was a chain of three. Lesson 9.3 names every shape a family can take, and the one Java forbids.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Where must super(name) appear in a constructor?", options: ["Anywhere", "The last line", "The first line", "Outside the constructor"], answer: 2, explain: "The parent part is built before the child's code runs, so super(...) must come first." },
  { q: "C extends B, B extends A. Each constructor prints its letter. new C() prints…", options: ["C B A", "A B C", "C only", "A C"], answer: 1, explain: "Every constructor first calls its parent's, so the oldest ancestor finishes first." },
  { q: "What does super.show() do inside Student's show()?", options: ["Calls Student's show() again", "Calls Person's version of show()", "Creates a Person object", "Makes show() static"], answer: 1, explain: "super. reaches the parent's version of an overridden method." },
  { q: "Person only has Person(String n). Student's constructor has no super line. Result?", options: ["Compiles; name is null", "Compile error: implicit super constructor Person() is undefined", "Runtime error", "Java calls Person(String) with null"], answer: 1, explain: "Java inserts super(); but Person has no empty constructor to call." },
];

export default function Unit9_2(props) {
  return (
    <LessonShell {...props} unitId="Unit9_2" crumb="MODULE 9 › LESSON 9.2" title="Calling the Parent: super"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 9.3 — Types of Inheritance", text: "Single, multilevel, hierarchical, multiple, hybrid. And why Java refuses class C extends A, B." }} />
  );
}
