import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── The Mission ──
const NEEDS = [
  ["Everyone in college has a name and can show() themselves", "a parent class Person", "Lesson 9.1"],
  ["There is no such thing as a plain \"person\" record: each must say its role()", "abstract class + abstract method", "Lesson 9.4"],
  ["Student and Staff set their own extra field, but let Person set the name", "super(name)", "Lesson 9.2"],
  ["Student and Staff both come from Person", "hierarchical inheritance", "Lesson 9.3"],
  ["Only staff get paid; the payroll accepts anything with salary()", "interface Payable", "Lesson 9.5"],
  ["One loop shows everyone, whatever their type", "a Person[] array + for-each", "Lessons 7.2, 9.4"],
];
function Mission() {
  const [t, setT] = useState({});
  const n = Object.values(t).filter(Boolean).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      {NEEDS.map(([need, tool, where], i) => (
        <div key={i} onClick={() => setT({ ...t, [i]: !t[i] })} style={{ cursor: "pointer", display: "flex", gap: 10, alignItems: "flex-start", border: `1.5px solid ${t[i] ? T.green : T.border}`, borderRadius: 10, padding: "8px 12px", marginBottom: 6, background: t[i] ? tint(T.green, "08") : T.card }}>
          <span style={{ fontSize: 17, color: t[i] ? T.green : T.muted }}>{t[i] ? "☑" : "☐"}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14.5 }}>{need}</div>
            {t[i] ? <div style={{ fontSize: 13, color: T.green, marginTop: 2 }}>Tool: <strong>{tool}</strong> <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>{where}</span></div>
              : <div style={{ fontSize: 12, color: T.muted }}>Which tool? Think, then tap.</div>}
          </div>
        </div>
      ))}
      <div style={{ fontSize: 14, color: n === NEEDS.length ? T.green : T.slate }}>{n} / {NEEDS.length} tools named{n === NEEDS.length && ". You have everything. Let's build."}</div>
    </div>
  );
}

// ── Build in steps ──
const V = [
  {
    name: "v1 · The family", why: "An abstract parent with the shared name and show(), and two children that each answer role().",
    code: `abstract class Person {
    String name;
    Person(String name) { this.name = name; }
    abstract String role();
    void show() {
        System.out.println(name + ": " + role());
    }
}

class Student extends Person {
    int roll;
    Student(String name, int roll) {
        super(name);
        this.roll = roll;
    }
    String role() { return "Student, roll " + roll; }
}

class Staff extends Person {
    Staff(String name) { super(name); }
    String role() { return "Staff"; }
}`,
  },
  {
    name: "v2 · One loop for all", why: "A Person[] holds Students and Staff together. p.show() calls each object's own role().",
    code: `Person[] people = {
    new Student("Asha", 12),
    new Staff("Meena"),
    new Student("Ravi", 15)
};
for (Person p : people) {
    p.show();
}
// Asha: Student, roll 12
// Meena: Staff
// Ravi: Student, roll 15`,
  },
  {
    name: "v3 · The pay contract", why: "Staff signs Payable. The payroll loop only sees salary(), so it can't accidentally pay a student.",
    code: `interface Payable {
    int salary();
}

class Staff extends Person implements Payable {
    int pay;
    Staff(String name, int pay) {
        super(name);
        this.pay = pay;
    }
    String role() { return "Staff"; }
    public int salary() { return pay; }
}

Payable[] payroll = { meena, arun };
int total = 0;
for (Payable x : payroll) {
    total = total + x.salary();
}`,
  },
];
function Steps() {
  const [k, setK] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        {V.map((v, i) => <button key={v.name} onClick={() => setK(i)} style={pill(k === i, T.blue)}>{v.name}</button>)}
      </div>
      <div style={{ fontSize: 14, color: T.green, marginBottom: 4 }}>{k > 0 && "Added: "}{V[k].why}</div>
      <CodeBlock code={V[k].code} />
    </div>
  );
}

// ── Play It: the college ──
const POOL = {
  Student: [["Asha", 12], ["Ravi", 15], ["Kavya", 21], ["Arjun", 7]],
  Staff: [["Meena", 40000], ["Arun", 35000], ["Divya", 52000]],
  Guest: [["Mr. Rao"], ["Dr. Iyer"]],
};
function College() {
  const [people, setPeople] = useState([]);
  const [out, setOut] = useState(null);
  const count = (t) => people.filter((p) => p.type === t).length;
  const add = (t) => {
    const next = POOL[t][count(t)];
    if (!next) return;
    setPeople([...people, { type: t, name: next[0], x: next[1] }]);
    setOut(null);
  };
  const role = (p) => p.type === "Student" ? `Student, roll ${p.x}` : p.type;
  const run = () => {
    const lines = people.map((p) => `${p.name}: ${role(p)}`);
    const total = people.filter((p) => p.type === "Staff").reduce((s, p) => s + p.x, 0);
    setOut([...lines, `Salary bill: ${total}`]);
  };
  const COL = { Student: T.blue, Staff: T.teal, Guest: T.bronze };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {Object.keys(POOL).map((t) => (
          <button key={t} disabled={count(t) >= POOL[t].length} onClick={() => add(t)} style={{ ...btnStyle(T.card, COL[t], count(t) >= POOL[t].length), border: `2px solid ${COL[t]}`, fontFamily: CODE_FONT }}>+ new {t}(…)</button>
        ))}
        <button onClick={() => { setPeople([]); setOut(null); }} style={btnStyle(T.card, T.navy)}>Clear</button>
      </div>
      <div style={{ fontFamily: MONO, fontSize: 11, color: T.muted, marginBottom: 4 }}>Person[] people</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", minHeight: 64 }}>
        {people.length === 0 && <div style={{ fontSize: 13, color: T.muted, alignSelf: "center" }}>Empty. Add some people.</div>}
        {people.map((p, i) => (
          <div key={i} style={{ border: `2px solid ${COL[p.type]}`, borderRadius: 10, padding: "5px 10px", background: tint(COL[p.type], "0C"), minWidth: 100 }}>
            <div style={{ fontFamily: MONO, fontSize: 10, color: T.muted }}>[{i}]</div>
            <div style={{ fontFamily: MONO, fontSize: 11, color: COL[p.type] }}>{p.type}{p.type === "Staff" && " · Payable"}</div>
            <div style={{ fontWeight: 700 }}>{p.name}</div>
          </div>
        ))}
      </div>
      <button disabled={!people.length} onClick={run} style={{ ...btnStyle(T.navy, "#fff", !people.length), marginTop: 10 }}>▶ Run the loops</button>
      {out && (
        <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", marginTop: 10 }}>
          {out.map((l, i) => <div key={i} style={{ color: i === out.length - 1 ? T.termIn : T.termText }}>{l}</div>)}
        </div>
      )}
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 8 }}>
        Guest is a third child class: <code>class Guest extends Person</code> with <code>role()</code> returning "Guest". It doesn't implement Payable, so it never reaches the salary bill. You'll write it in the last exercise.
      </div>
    </div>
  );
}

// ── Exercises ──
const COLLEGE = `interface Payable {
    int salary();
}

abstract class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    abstract String role();

    void show() {
        System.out.println(name + ": " + role());
    }
}

class Student extends Person {
    int roll;

    Student(String name, int roll) {
        super(name);
        this.roll = roll;
    }

    String role() {
        return "Student, roll " + roll;
    }
}

class Staff extends Person implements Payable {
    int pay;

    Staff(String name, int pay) {
        super(name);
        this.pay = pay;
    }

    String role() {
        return "Staff";
    }

    public int salary() {
        return pay;
    }
}

public class Main {
    public static void main(String[] args) {
        Staff meena = new Staff("Meena", 40000);
        Staff arun = new Staff("Arun", 35000);
        Person[] people = { new Student("Asha", 12), meena, new Student("Ravi", 15), arun };
        for (Person p : people) {
            p.show();
        }
        Payable[] payroll = { meena, arun };
        int total = 0;
        for (Payable x : payroll) {
            total = total + x.salary();
        }
        System.out.println("Salary bill: " + total);
    }
}`;

const FIX_START = `abstract class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    abstract String role();

    void show() {
        System.out.println(name + ": " + role());
    }
}

class Student extends Person {
    Student(String name) {
        this.name = name;
    }

    String role() {
        return "Student";
    }
}

class Staff extends Person {
    Staff(String name) {
        super(name);
    }
}

public class Main {
    public static void main(String[] args) {
        Person[] people = { new Student("Asha"), new Staff("Meena"), new Person("Ravi") };
        for (Person p : people) {
            p.show();
        }
    }
}`;

const FIX_SOL = `abstract class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    abstract String role();

    void show() {
        System.out.println(name + ": " + role());
    }
}

class Student extends Person {
    Student(String name) {
        super(name);
    }

    String role() {
        return "Student";
    }
}

class Staff extends Person {
    Staff(String name) {
        super(name);
    }

    String role() {
        return "Staff";
    }
}

public class Main {
    public static void main(String[] args) {
        Person[] people = { new Student("Asha"), new Staff("Meena"), new Student("Ravi") };
        for (Person p : people) {
            p.show();
        }
    }
}`;

const GUEST_START = `abstract class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    abstract String role();

    void show() {
        System.out.println(name + ": " + role());
    }
}

class Student extends Person {
    Student(String name) {
        super(name);
    }

    String role() {
        return "Student";
    }
}

// class Guest here

public class Main {
    public static void main(String[] args) {
        Person[] people = { new Student("Asha"), new Guest("Dr. Iyer", "AI") };
        for (Person p : people) {
            p.show();
        }
    }
}`;

const GUEST_SOL = `abstract class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    abstract String role();

    void show() {
        System.out.println(name + ": " + role());
    }
}

class Student extends Person {
    Student(String name) {
        super(name);
    }

    String role() {
        return "Student";
    }
}

class Guest extends Person {
    String topic;

    Guest(String name, String topic) {
        super(name);
        this.topic = topic;
    }

    String role() {
        return "Guest, talk on " + topic;
    }
}

public class Main {
    public static void main(String[] args) {
        Person[] people = { new Student("Asha"), new Guest("Dr. Iyer", "AI") };
        for (Person p : people) {
            p.show();
        }
    }
}`;

export const EXERCISES = {
  college: {
    id: "college", kind: "type", title: "The full college program",
    task: <><strong>The question:</strong> model a college: show every person with their role (students with their roll number), and add up the salary bill of the staff. The whole module in one file. Type the six key lines: the abstract parts, <code>super</code>, the <code>extends ... implements</code> header, <code>main</code>'s header and the call inside the loop.</>,
    show: COLLEGE, typeLines: [5, 12, 23, 32, 50, 55], solution: COLLEGE,
    hints: ["abstract class Person {", "abstract String role();", "super(name);", "class Staff extends Person implements Payable {", "public static void main(String[] args) {", "p.show();"],
    tests: [{ expect: "Asha: Student, roll 12\nMeena: Staff\nRavi: Student, roll 15\nArun: Staff\nSalary bill: 75000" }],
    requires: [{ re: /abstract\s+class\s+Person/, msg: "Person should be abstract." }, { re: /class\s+Staff\s+extends\s+Person\s+implements\s+Payable/, msg: "Write class Staff extends Person implements Payable {" }],
  },
  fixCollege: {
    id: "fixCollege", kind: "fix", title: "Bug hunt: three broken rules",
    task: <><strong>The question:</strong> the college again: show each person's name and role. Expected: <code>Asha: Student</code>, <code>Meena: Staff</code>, <code>Ravi: Student</code>. Three bugs: one from Lesson 9.2, two from Lesson 9.4.</>,
    starter: FIX_START, solution: FIX_SOL,
    hints: ["Student's constructor must hand the name up: super(name);", "Staff doesn't write role(), which Person says every child must.", "Person is abstract: new Person(\"Ravi\") is not allowed. Ravi is a Student."],
    tests: [{ expect: "Asha: Student\nMeena: Staff\nRavi: Student" }],
    forbids: [{ re: /new\s+Person\s*\(/, msg: "Person is abstract: you can't create one." }],
  },
  guest: {
    id: "guest", kind: "make", title: "Make: the guest lecturer",
    task: <><strong>The question:</strong> a guest lecturer visits the college: add a new kind of person who shows the topic of their talk. Write <code>class Guest extends Person</code> with a <code>topic</code> field, a constructor <code>Guest(String name, String topic)</code> and <code>role()</code> returning <code>"Guest, talk on " + topic</code>. Expected: <code>Asha: Student</code> then <code>Dr. Iyer: Guest, talk on AI</code>.</>,
    starter: GUEST_START, solution: GUEST_SOL,
    hints: ["class Guest extends Person { String topic; … }", "Guest(String name, String topic) { super(name); this.topic = topic; }", "String role() { return \"Guest, talk on \" + topic; }"],
    tests: [{ expect: "Asha: Student\nDr. Iyer: Guest, talk on AI" }],
    requires: [{ re: /class\s+Guest\s+extends\s+Person/, msg: "Guest should extend Person." }, { re: /super\s*\(\s*name\s*\)/, msg: "Pass the name up with super(name);" }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "CAPSTONE", title: "Model a college",
    blocks: [
      <P>Students, staff and visitors: one program that shows everyone and pays only the staff. For each requirement, name the tool before you tap:</P>,
      <Mission />,
      <KeyIdea>Every Module 9 idea has a job here. That's the course plan's Person, Student, Staff example, done properly.</KeyIdea>,
    ],
  },
  {
    label: "Build in Steps", kicker: "ONE IDEA AT A TIME", title: "Three versions",
    blocks: [
      <P>Build the family first, then the loop that treats them all alike, then the contract that only staff sign:</P>,
      <Steps />,
      <Note color={T.purple} icon="🔍">In v2, <code>p</code> is a Person reference, yet <code>p.show()</code> prints "Student, roll 12" for Asha. Java runs the object's own <code>role()</code>. Syllabus Unit III gives this a name: <strong>polymorphism</strong>.</Note>,
      <KeyIdea>Family (classes) → treat them alike (parent-type array) → add an ability only some have (interface).</KeyIdea>,
    ],
  },
  {
    label: "Play It", kicker: "SEE IT RUN", title: "Fill the college",
    blocks: [
      <P>Add people of each type to the <code>Person[]</code>, then run both loops:</P>,
      <College />,
      <KeyIdea>The show loop sees everyone as a Person. The payroll loop sees only Payable objects. Same people, two views.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Build, debug, extend",
    blocks: [
      <P>Type the whole college, hunt three bugs, then add a guest lecturer.</P>,
      E.college,
      E.fixCollege,
      E.guest,
      <KeyIdea>You built a class hierarchy with an abstract parent, an interface and a parent-type array. That's the design behind most real Java code.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Why is Person abstract in the capstone?", options: ["So it can't have fields", "Every person must be a Student, Staff or Guest, and each must write role()", "To make it faster", "Because it has a constructor"], answer: 1, explain: "Abstract stops plain Person objects and forces every child to answer role()." },
  { q: "Which header is correct?", options: ["class Staff implements Payable extends Person", "class Staff extends Person implements Payable", "class Staff extends Person, Payable", "class Staff implements Person, Payable"], answer: 1, explain: "extends (one class) first, then implements (interfaces)." },
  { q: "people[0] is a Student. In p.show(), which role() runs?", options: ["Person's", "Student's", "None: role() is abstract", "Compile error"], answer: 1, explain: "Java runs the object's own version, even through a Person reference." },
  { q: "Why can't a Student be put in Payable[] payroll?", options: ["Students are not Persons", "Student doesn't implement Payable", "Arrays can't hold objects", "Payable is abstract"], answer: 1, explain: "Only classes that implement Payable fit in a Payable[]." },
];

export default function Unit9_6(props) {
  return (
    <LessonShell {...props} unitId="Unit9_6" crumb="MODULE 9 › LESSON 9.6" title="Capstone: College People"
      sections={sections} quiz={quiz}
      next={{ title: "Theory Corner — Inheritance, Interfaces, final", text: "\"Explain inheritance and its types\", abstract class vs interface, and the three uses of final, as exam answers." }} />
  );
}
