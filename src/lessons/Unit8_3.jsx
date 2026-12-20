import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };

function Obj({ title, fields, col = T.purple, dim }) {
  return (
    <div style={{ border: `2px solid ${col}`, borderRadius: 10, padding: "6px 10px", background: tint(col, "0C"), minWidth: 150, opacity: dim ? 0.55 : 1 }}>
      <div style={{ fontFamily: MONO, fontSize: 12, color: col, fontWeight: 700 }}>{title}</div>
      {fields.map(([n, v]) => {
        const empty = v === "null" || v === 0;
        return <div key={n} style={{ fontFamily: CODE_FONT, fontSize: 14, color: empty ? T.red : T.text }}>{n} = <strong>{v}</strong>{empty && " ⚠"}</div>;
      })}
    </div>
  );
}

// ── The Need: forgetting a line ──
const LINES = [["name", "\"Asha\""], ["age", 19], ["dept", "\"CSE\""]];
function Forget() {
  const [ctor, setCtor] = useState(false);
  const [on, setOn] = useState({ name: true, age: false, dept: true });
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
        <button onClick={() => setCtor(false)} style={pill(!ctor, T.red)}>Fill it field by field</button>
        <button onClick={() => setCtor(true)} style={pill(ctor, T.green)}>Use a constructor</button>
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 260px" }}>
          {!ctor ? (
            <div style={{ ...pre, whiteSpace: "normal" }}>
              <div>Student s = new Student();</div>
              {LINES.map(([n, v]) => (
                <label key={n} style={{ display: "flex", gap: 6, alignItems: "center", cursor: "pointer", opacity: on[n] ? 1 : 0.45, textDecoration: on[n] ? "none" : "line-through" }}>
                  <input type="checkbox" checked={on[n]} onChange={() => setOn({ ...on, [n]: !on[n] })} style={{ accentColor: T.navy }} />
                  s.{n} = {v};
                </label>
              ))}
              <div style={{ fontFamily: "inherit", fontSize: 12, color: T.muted, marginTop: 4 }}>Untick a line: that's the one you forgot.</div>
            </div>
          ) : (
            <div style={pre}>{`Student s = new Student("Asha", 19, "CSE");`}</div>
          )}
        </div>
        <Obj title="s → Student" fields={LINES.map(([n, v]) => [n, ctor || on[n] ? v : n === "age" ? 0 : "null"])} />
      </div>
      <div style={{ fontSize: 14, marginTop: 8, color: ctor ? T.green : T.slate }}>
        {ctor ? "One line, and the object is born complete. Leave out an argument and the compiler stops you." : "Forget a line and Java doesn't complain: the field just stays null or 0, and the bug appears much later."}
      </div>
    </div>
  );
}

// ── Rules ──
const RULES = [
  ["Same name as the class", "class Student → Student(…). Capital S, exactly."],
  ["No return type, not even void", "Write void Student() and it becomes an ordinary method. new no longer runs it."],
  ["Runs automatically on new", "You never call it like s.Student(). new Student(…) calls it once, at birth."],
  ["Java adds a default one only if you wrote none", "Write Student(String n) and new Student() stops compiling: the free no-argument one is gone."],
];
function Rules() {
  const [open, setOpen] = useState({});
  const [voidOn, setVoid] = useState(true);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        {RULES.map(([h, d], i) => (
          <div key={h} onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ cursor: "pointer", border: `1.5px solid ${open[i] ? T.blue : T.border}`, borderRadius: 10, padding: "8px 12px", background: open[i] ? tint(T.blue, "0A") : T.card }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{i + 1}. {h}</div>
            <div style={{ fontSize: 13, color: open[i] ? T.slate : T.muted, marginTop: 3 }}>{open[i] ? d : "Tap for the detail"}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 12, fontWeight: 700, fontSize: 14 }}>Spot the difference:</div>
      <div style={{ display: "flex", gap: 6, margin: "6px 0" }}>
        <button onClick={() => setVoid(true)} style={{ ...pill(voidOn, T.red), fontFamily: CODE_FONT }}>void Phone()</button>
        <button onClick={() => setVoid(false)} style={{ ...pill(!voidOn, T.green), fontFamily: CODE_FONT }}>Phone()</button>
      </div>
      <div style={pre}>{`class Phone {
    String brand;
    ${voidOn ? "void Phone() {" : "Phone() {     "}
        brand = "Nokia";
    }
}

public class Main {
    public static void main(String[] args) {
        Phone p = new Phone();
        System.out.println(p.brand);   // ${voidOn ? "null" : "Nokia"}
    }
}`}</div>
      <div style={{ fontSize: 14, color: voidOn ? T.red : T.green }}>{voidOn ? "With void it's just a method that happens to be named Phone. new uses Java's free default constructor, which sets nothing: null." : "No return type: a real constructor. new runs it, so brand is Nokia."}</div>
    </div>
  );
}

// ── Three types ──
// Each type is shown as a whole program: the constructor(s) inside class Student, the objects made in main.
const typeProgram = (ctor, mainLines) => `class Student {
    String name;
    int age;

${ctor.map((l) => (l ? "    " + l : "")).join("\n")}
}

public class Main {
    public static void main(String[] args) {
${mainLines.map((l) => "        " + l).join("\n")}
    }
}`;
const TYPES = {
  def: {
    name: "Default (no-arg)", code: typeProgram(["Student() {", "    name = \"New student\";", "    age = 18;", "}"], ["Student a = new Student();"]),
    objs: [["a → Student", [["name", "\"New student\""], ["age", 18]]]],
    say: "No parameters. Every object starts with the same sensible values. (If you write NO constructor at all, Java adds an empty one that leaves null and 0.)",
  },
  par: {
    name: "Parameterised", code: typeProgram(["Student(String name, int age) {", "    this.name = name;", "    this.age = age;", "}"], ["Student a = new Student(\"Asha\", 19);", "Student b = new Student(\"Ravi\", 20);"]),
    objs: [["a → Student", [["name", "\"Asha\""], ["age", 19]]], ["b → Student", [["name", "\"Ravi\""], ["age", 20]]]],
    say: "The caller passes the values. Each object is born with its own data. this.name = name from Lesson 8.2 is in every one of these.",
  },
  copy: {
    name: "Copy", code: typeProgram(["Student(String name, int age) {", "    this.name = name;", "    this.age = age;", "}", "", "Student(Student other) {", "    this.name = other.name;", "    this.age = other.age;", "}"], ["Student a = new Student(\"Asha\", 19);", "Student b = new Student(a);", "b.age = 25;"]),
    objs: [["a → Student", [["name", "\"Asha\""], ["age", 19]]], ["b → Student (a NEW object)", [["name", "\"Asha\""], ["age", 25]]]],
    say: "Takes an object of the same class and copies its fields into a brand-new object. Changing b leaves a alone. Compare b = a (Lesson 7.1): that makes two arrows to ONE object.",
  },
};
function Types() {
  const [k, setK] = useState("par");
  const t = TYPES[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        {Object.entries(TYPES).map(([key, v]) => <button key={key} onClick={() => setK(key)} style={pill(k === key, T.blue)}>{v.name}</button>)}
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ ...pre, flex: "1 1 280px", margin: 0 }}>{t.code}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {t.objs.map(([title, f]) => <Obj key={title} title={title} fields={f} />)}
        </div>
      </div>
      <div style={{ fontSize: 14, color: T.slate, marginTop: 8 }}>{t.say}</div>
    </div>
  );
}

// ── Trace: what new does ──
const BIRTH = [
  { say: "new asks the heap for space for one Student. Every field gets its default value first.", fields: [["name", "null"], ["age", 0]], frame: null, s: "?" },
  { say: "The constructor is called. Its parameters are copied in, just like a method call.", fields: [["name", "null"], ["age", 0]], frame: [["name", "\"Asha\""], ["age", 19]], s: "?" },
  { say: "this.name = name; the field takes the parameter's value.", fields: [["name", "\"Asha\""], ["age", 0]], frame: [["name", "\"Asha\""], ["age", 19]], s: "?" },
  { say: "this.age = age;", fields: [["name", "\"Asha\""], ["age", 19]], frame: [["name", "\"Asha\""], ["age", 19]], s: "?" },
  { say: "The constructor ends (its frame goes). new hands back the reference, and s points to a complete object.", fields: [["name", "\"Asha\""], ["age", 19]], frame: null, s: "→ Student" },
];
function Birth() {
  const [s, setS] = useState(0);
  const b = BIRTH[s];
  const last = s === BIRTH.length - 1;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ fontFamily: CODE_FONT, fontSize: 15, marginBottom: 8 }}>Student s = new Student("Asha", 19);</div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ border: `2px solid ${T.teal}`, borderRadius: 10, padding: "6px 10px", minWidth: 140 }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.teal }}>main</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 14 }}>s = <strong>{b.s}</strong></div>
        </div>
        {b.frame && (
          <div style={{ border: `2px solid ${T.blue}`, borderRadius: 10, padding: "6px 10px", minWidth: 150 }}>
            <div style={{ fontFamily: MONO, fontSize: 11, color: T.blue }}>Student(…) parameters</div>
            {b.frame.map(([n, v]) => <div key={n} style={{ fontFamily: CODE_FONT, fontSize: 14 }}>{n} = <strong>{v}</strong></div>)}
          </div>
        )}
        <Obj title="heap: Student" fields={b.fields} />
      </div>
      <div style={{ fontSize: 14, color: T.slate, margin: "8px 0" }}>{b.say}</div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setS(Math.max(0, s - 1))} style={btnStyle(T.card, T.navy)}>◀ Back</button>
        <button disabled={last} onClick={() => setS(s + 1)} style={btnStyle(last ? T.muted : T.navy, "#fff", last)}>Step ▶</button>
        <span style={{ fontFamily: MONO, fontSize: 12, color: T.muted, alignSelf: "center" }}>{s + 1} / {BIRTH.length}</span>
      </div>
    </div>
  );
}

// ── Exercises ──
const STUDENT = `class Student {
    String name;
    int age;

    Student(String name, int age) {
        this.name = name;
        this.age = age;
    }

    void show() {
        System.out.println(name + ", " + age);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student("Asha", 19);
        Student b = new Student("Ravi", 20);
        a.show();
        b.show();
    }
}`;

const VOIDPHONE = `class Phone {
    String brand;

    void Phone() {
        brand = "Nokia";
    }
}

public class Main {
    public static void main(String[] args) {
        Phone p = new Phone();
        System.out.println("Brand: " + p.brand);
    }
}`;

const BOOK = `class Book {
    String title = "None";
    int pages;

    Book() {
        title = "Untitled";
        pages = 100;
    }

    Book(String t, int p) {
        title = t;
        pages = p;
    }
}

public class Main {
    public static void main(String[] args) {
        Book a = new Book();
        Book b = new Book("Java", 450);
        System.out.println(a.title + " " + a.pages);
        System.out.println(b.title + " " + b.pages);
    }
}`;

export const EXERCISES = {
  student: {
    id: "student", kind: "type", title: "A parameterised constructor",
    task: <><strong>The question:</strong> give every <code>Student</code> its name and age the moment it is created, with a parameterised constructor, then show two students. Notice: no return type, same name as the class.</>,
    show: STUDENT, typeLines: [5, 6, 7, 11, 17], solution: STUDENT,
    hints: ["Student(String name, int age) {", "this.name = name;  and  this.age = age;", "Student a = new Student(\"Asha\", 19);"],
    tests: [{ expect: "Asha, 19\nRavi, 20" }],
    requires: [{ re: /Student\s*\(\s*String\s+\w+\s*,\s*int\s+\w+\s*\)/, msg: "Write the constructor Student(String name, int age)." }],
  },
  voidPhone: {
    id: "voidPhone", kind: "predict", title: "Predict: the sneaky void",
    task: <><strong>The question:</strong> a <code>Phone</code> class tries to set its brand to Nokia when it is created. What does it print? Look closely at the line that looks like a constructor.</>,
    code: VOIDPHONE, solution: "Brand: null",
    hints: ["void Phone() has a return type, so it's a method, not a constructor.", "new Phone() uses Java's default constructor, which sets nothing."],
  },
  book: {
    id: "book", kind: "predict", title: "Predict: two constructors",
    task: <><strong>The question:</strong> a <code>Book</code> class has two constructors, and <code>main</code> makes one book with each. What are the title and pages of each book? <code>new</code> picks the constructor whose parameters match the arguments.</>,
    code: BOOK, solution: "Untitled 100\nJava 450",
    hints: ["new Book() matches the no-argument constructor.", "new Book(\"Java\", 450) matches Book(String t, int p)."],
  },
  fixAcc: {
    id: "fixAcc", kind: "fix", title: "Bug: the account that won't open",
    task: <><strong>The question:</strong> open a bank account with its owner and balance through a constructor, and print them. It should print <code>Meena has 500</code>. Two bugs in the constructor.</>,
    starter: `class Account {
    String owner;
    int balance;

    void Account(String owner, int balance) {
        owner = owner;
        balance = balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account("Meena", 500);
        System.out.println(a.owner + " has " + a.balance);
    }
}`,
    solution: `class Account {
    String owner;
    int balance;

    Account(String owner, int balance) {
        this.owner = owner;
        this.balance = balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account("Meena", 500);
        System.out.println(a.owner + " has " + a.balance);
    }
}`,
    hints: ["'The constructor Account(String, int) is undefined': with void it is a method, so there's no such constructor.", "Delete void.", "Then it prints null has 0: use this.owner = owner; and this.balance = balance;"],
    tests: [{ expect: "Meena has 500" }],
    requires: [{ re: /this\.owner\s*=\s*owner/, msg: "Set the field with this.owner = owner;" }, { re: /this\.balance\s*=\s*balance/, msg: "Set the field with this.balance = balance;" }],
  },
  copyPoint: {
    id: "copyPoint", kind: "make", title: "Make: a copy constructor",
    task: <><strong>The question:</strong> make a second point that starts as a copy of the first, so that changing the copy leaves the first alone. Add a copy constructor <code>Point(Point p)</code> so that <code>b</code> is a separate copy of <code>a</code>. Expected: <code>a: 3,4</code> then <code>b: 10,4</code>.</>,
    starter: `class Point {
    int x;
    int y;

    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    // copy constructor here
}

public class Main {
    public static void main(String[] args) {
        Point a = new Point(3, 4);
        Point b = new Point(a);
        b.x = 10;
        System.out.println("a: " + a.x + "," + a.y);
        System.out.println("b: " + b.x + "," + b.y);
    }
}`,
    solution: `class Point {
    int x;
    int y;

    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    Point(Point p) {
        this.x = p.x;
        this.y = p.y;
    }
}

public class Main {
    public static void main(String[] args) {
        Point a = new Point(3, 4);
        Point b = new Point(a);
        b.x = 10;
        System.out.println("a: " + a.x + "," + a.y);
        System.out.println("b: " + b.x + "," + b.y);
    }
}`,
    hints: ["Header: Point(Point p) {", "Copy each field: this.x = p.x;  this.y = p.y;"],
    tests: [{ expect: "a: 3,4\nb: 10,4" }],
    requires: [{ re: /Point\s*\(\s*Point\s+\w+\s*\)/, msg: "Write the copy constructor Point(Point p)." }],
  },
  threeCtors: {
    id: "threeCtors", kind: "make", title: "Make: all three constructors in one class",
    task: <><strong>The question:</strong> give one class a default, a parameterised and a copy constructor, and make an object with each (the question-bank program). In <code>Student</code>, write <code>Student()</code> (name <code>"New student"</code>, age <code>18</code>), <code>Student(String name, int age)</code>, and the copy constructor <code>Student(Student other)</code>. main is written; it should print <code>New student, 18</code>, <code>Asha, 19</code>, <code>Asha, 25</code>. The copy <code>c</code> gets age 25, and <code>b</code> must stay 19.</>,
    starter: `class Student {
    String name;
    int age;

    // 1. default constructor
    // 2. parameterised constructor
    // 3. copy constructor

    void show() {
        System.out.println(name + ", " + age);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        Student b = new Student("Asha", 19);
        Student c = new Student(b);
        c.age = 25;
        a.show();
        b.show();
        c.show();
    }
}`,
    solution: `class Student {
    String name;
    int age;

    Student() {
        name = "New student";
        age = 18;
    }

    Student(String name, int age) {
        this.name = name;
        this.age = age;
    }

    Student(Student other) {
        this.name = other.name;
        this.age = other.age;
    }

    void show() {
        System.out.println(name + ", " + age);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        Student b = new Student("Asha", 19);
        Student c = new Student(b);
        c.age = 25;
        a.show();
        b.show();
        c.show();
    }
}`,
    hints: ["Student() {  name = \"New student\";  age = 18;  }", "Student(String name, int age) {  this.name = name;  this.age = age;  }", "Student(Student other) {  this.name = other.name;  this.age = other.age;  }"],
    tests: [{ expect: "New student, 18\nAsha, 19\nAsha, 25" }],
    requires: [{ re: /Student\s*\(\s*\)\s*\{/, msg: "Write the default constructor Student()." }, { re: /Student\s*\(\s*String\s+\w+\s*,\s*int\s+\w+\s*\)/, msg: "Write the constructor Student(String name, int age)." }, { re: /Student\s*\(\s*Student\s+\w+\s*\)/, msg: "Write the copy constructor Student(Student other)." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY CONSTRUCTORS?", title: "Objects that arrive half-filled",
    blocks: [
      <P>Until now you made an object, then filled each field on its own line. Untick a line to "forget" it:</P>,
      <Forget />,
      <Note color={T.orange} icon="🔁">C vs Java: in C, <code>malloc</code> gives a struct full of garbage, and you must remember to call your own <code>init_student(…)</code> function. In Java, <code>new</code> always runs a constructor, so an object can't skip its setup.</Note>,
      <KeyIdea>A <strong>constructor</strong> is a special block that runs when the object is created, to give it its starting values.</KeyIdea>,
    ],
  },
  {
    label: "Rules", kicker: "ANATOMY", title: "Four rules of a constructor",
    blocks: [
      <P>A constructor looks like a method, with two differences that trip everyone up.</P>,
      <Rules />,
      <KeyIdea>Same name as the class, <strong>no return type</strong>. Put <code>void</code> in front and it stops being a constructor.</KeyIdea>,
    ],
  },
  {
    label: "Three Types", kicker: "DEFAULT · PARAMETERISED · COPY", title: "The three kinds examiners ask about",
    blocks: [
      <P>Pick each type and watch the objects it builds.</P>,
      <Types />,
      <KeyIdea>Default: same start for everyone. Parameterised: caller chooses. Copy: a new object with another object's values.</KeyIdea>,
    ],
  },
  {
    label: "Trace new", kicker: "SEE IT RUN", title: "What happens inside new",
    blocks: [
      <P>One line of code, five things happen:</P>,
      <Birth />,
      <KeyIdea>new: allocate with defaults → run the constructor → return the reference.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Write constructors",
    blocks: [
      <P>Parameterised, two at once, a copy constructor, the void bug, and all three kinds in one class.</P>,
      E.student,
      E.voidPhone,
      E.book,
      E.fixAcc,
      E.copyPoint,
      E.threeCtors,
      <KeyIdea>Right now anyone can still write <code>a.balance = -5000</code>. Lesson 8.4: <code>private</code> locks the fields, and methods guard the door.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which is a valid constructor for class Car?", options: ["void Car() { }", "Car() { }", "car() { }", "Car void() { }"], answer: 1, explain: "Same name as the class, exact case, and no return type." },
  { q: "A class has only Car(String model). What does new Car() do?", options: ["Uses the default constructor", "Compile error: no such constructor", "Sets model to null", "Calls Car(String) with null"], answer: 1, explain: "Java adds the free default constructor only when you write none at all." },
  { q: "What is a copy constructor?", options: ["A constructor that copies the class file", "A constructor taking an object of the same class and copying its fields into a new object", "b = a", "A constructor with no parameters"], answer: 1, explain: "e.g. Point(Point p) { x = p.x; y = p.y; } makes a separate object." },
  { q: "When does a constructor run?", options: ["When you call obj.Student()", "Once, when the object is created with new", "Every time a method is called", "When main ends"], answer: 1, explain: "new allocates the object, then runs the constructor exactly once." },
];

export default function Unit8_3(props) {
  return (
    <LessonShell {...props} unitId="Unit8_3" crumb="MODULE 8 › LESSON 8.3" title="Born Ready: Constructors"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 8.4 — Lock the Fields: Access Specifiers", text: "Anyone can write a.balance = -5000. private, default, protected, public, and getters and setters that say no." }} />
  );
}
