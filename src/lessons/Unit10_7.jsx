import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });

// ── The Need: the family tree has a root ──
const OBJ_METHODS = [
  { m: "toString()", d: "Returns the object as text. Object's version: the class name, @, and the hash code in hex.", out: "Student@1b6d3586" },
  { m: "equals(Object obj)", d: "Is obj \"equal\" to this one? Object's version is the same as ==: only the very same object.", out: "false (two objects, same data)" },
  { m: "hashCode()", d: "A number for the object, used by HashSet and HashMap to find it fast. Object's version: based on where the object lives.", out: "459296537" },
  { m: "getClass()", d: "Which class the object really is, at run time. getClass().getName() gives its name as text.", out: "Student" },
];
function Tree() {
  const [k, setK] = useState(0);
  const Box = ({ name, col, children }) => (
    <div style={{ border: `2px solid ${col}`, borderRadius: 10, padding: "6px 12px", background: tint(col, "0C"), fontFamily: CODE_FONT, fontWeight: 700, textAlign: "center" }}>{name}{children}</div>
  );
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <Box name="Object" col={T.purple}><div style={{ fontSize: 11, fontWeight: 400, color: T.purple }}>java.lang.Object: the root of every class</div></Box>
        <div style={{ color: T.muted }}>▲ extends (written for you)</div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          <Box name="String" col={T.blue} /><Box name="Integer" col={T.blue} /><Box name="Person" col={T.teal} /><Box name="Student" col={T.teal} />
        </div>
      </div>
      <div style={{ ...pre, marginTop: 14 }}>{`class Student { }             // what you write
class Student extends Object { }   // what Java reads`}</div>
      <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2, marginTop: 6 }}>EVERY OBJECT INHERITS THESE: CLICK ONE</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0" }}>
        {OBJ_METHODS.map((x, j) => <button key={x.m} onClick={() => setK(j)} style={pill(k === j, T.purple)}>{x.m}</button>)}
      </div>
      <div style={{ fontSize: 14, color: T.slate }}>{OBJ_METHODS[k].d}</div>
      <div style={{ ...term(false), marginTop: 6 }}>{OBJ_METHODS[k].out}</div>
    </div>
  );
}

// ── toString: on and off ──
function ToStr() {
  const [over, setOver] = useState(false);
  const txt = over ? "Student Asha, roll 12" : "Student@1b6d3586";
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setOver(false)} style={pill(!over, T.red)}>Object's toString</button>
        <button onClick={() => setOver(true)} style={pill(over, T.green)}>my override</button>
      </div>
      <div style={pre}>{`class Student {
    String name = "Asha";
    int roll = 12;
${over ? `
    @Override
    public String toString() {
        return "Student " + name + ", roll " + roll;
    }
` : "    // no toString here: Object's is used\n"}}

Student s = new Student();
System.out.println(s);
System.out.println("Topper: " + s);`}</div>
      <div style={term(false)}>{`${txt}\nTopper: ${txt}`}</div>
      <div style={{ fontSize: 14, color: over ? T.green : T.red, marginTop: 6 }}>
        {over ? "println(s) and \"Topper: \" + s both call s.toString() for you, and now it's yours." : "That number changes from run to run. It tells you nothing about Asha."}
      </div>
    </div>
  );
}

// ── equals(Object), traced ──
const EQ_LINES = [
  "public boolean equals(Object obj) {",
  "    if (this == obj) {",
  "        return true;",
  "    }",
  "    if (obj == null || getClass() != obj.getClass()) {",
  "        return false;",
  "    }",
  "    Student other = (Student) obj;",
  "    return roll == other.roll && name.equals(other.name);",
  "}",
];
const ARGS = [
  { label: "a.equals(a)", path: [1, 2], res: "true", why: "The very same object: no need to look further." },
  { label: "a.equals(null)", path: [1, 4, 5], res: "false", why: "Nothing to compare with. Checking null first also stops a NullPointerException later." },
  { label: "a.equals(\"Asha\")", path: [1, 4, 5], res: "false", why: "A String is not a Student: getClass() differs. Without this check the cast would throw ClassCastException." },
  { label: "a.equals(new Student(\"Asha\", 12))", path: [1, 4, 7, 8], res: "true", why: "Same class, so cast obj back to Student and compare each field: numbers with ==, Strings with equals." },
  { label: "a.equals(new Student(\"Asha\", 13))", path: [1, 4, 7, 8], res: "false", why: "Same name, different roll: not equal." },
];
function EqTrace() {
  const [k, setK] = useState(3);
  const [step, setStep] = useState(0);
  const a = ARGS[k];
  const cur = a.path[Math.min(step, a.path.length - 1)];
  const done = step >= a.path.length - 1;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 6 }}><code>Student a = new Student("Asha", 12);</code> Pick what a is compared with:</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {ARGS.map((x, j) => <button key={j} onClick={() => { setK(j); setStep(0); }} style={pill(k === j, T.blue)}>{x.label}</button>)}
      </div>
      <div style={pre}>{EQ_LINES.map((l, j) => (
        <div key={j} style={{ background: j === cur ? tint(T.amber, "35") : a.path.slice(0, step + 1).includes(j) ? tint(T.amber, "12") : "transparent" }}>{l}</div>
      ))}</div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <button onClick={() => setStep(Math.max(0, step - 1))} style={btnStyle(T.card, T.navy)}>◀ Back</button>
        <button disabled={done} onClick={() => setStep(step + 1)} style={btnStyle(done ? T.muted : T.navy, "#fff", done)}>Next line ▶</button>
        {done && <span style={{ ...term(false), color: a.res === "true" ? "#9BE7B5" : T.termErr }}>returns {a.res}</span>}
      </div>
      {done && <div style={{ fontSize: 14, color: T.slate, marginTop: 8 }}>{a.why}</div>}
    </div>
  );
}

// ── Casting back, and why hashCode must agree ──
function CastHash() {
  const [mode, setMode] = useState("cast");
  const [hashOver, setHashOver] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setMode("up")} style={pill(mode === "up", T.red)}>o.name</button>
        <button onClick={() => setMode("cast")} style={pill(mode === "cast", T.green)}>((Student) o).name</button>
        <button onClick={() => setMode("bad")} style={pill(mode === "bad", T.red)}>(Student) text</button>
      </div>
      <div style={pre}>{mode === "bad" ? `Object text = "Asha";
Student s = (Student) text;` : `Object o = new Student("Asha", 12);   // upcast: always allowed
${mode === "up" ? "System.out.println(o.name);" : "Student s = (Student) o;             // cast back down\nSystem.out.println(s.name);"}`}</div>
      <div style={term(mode !== "cast")}>{mode === "up" ? "error: cannot find symbol: variable name, location: variable o of type Object" : mode === "cast" ? "Asha" : "Exception in thread \"main\" java.lang.ClassCastException: class java.lang.String cannot be cast to class Student"}</div>
      <div style={{ fontSize: 14, color: T.slate, margin: "6px 0 16px" }}>
        {mode === "up" ? "Same rule as Lesson 10.3: the variable's type (Object) decides what you may use, and Object has no name." : mode === "cast" ? "The cast says: I know this Object is really a Student. Now its fields are visible. That's what equals does with other." : "A wrong cast compiles but fails when it runs. That's why equals checks getClass() before casting."}
      </div>
      <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>A HASHSET OF STUDENTS: ADD TWO EQUAL ONES</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0" }}>
        <button onClick={() => setHashOver(false)} style={pill(!hashOver, T.red)}>equals only</button>
        <button onClick={() => setHashOver(true)} style={pill(hashOver, T.green)}>equals + hashCode</button>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {[0, 1, 2, 3].map((b) => {
          const holds = hashOver ? (b === 2 ? ["Asha 12"] : []) : b === 0 ? ["Asha 12"] : b === 3 ? ["Asha 12"] : [];
          return (
            <div key={b} style={{ border: `1.5px dashed ${T.borderStrong}`, borderRadius: 8, padding: 6, minWidth: 90, minHeight: 56 }}>
              <div style={{ fontFamily: MONO, fontSize: 10, color: T.muted }}>bucket {b}</div>
              {holds.map((h, j) => <div key={j} style={{ fontFamily: CODE_FONT, fontSize: 12, border: `1.5px solid ${T.teal}`, borderRadius: 4, padding: "2px 6px", marginTop: 4, background: tint(T.teal, "12") }}>{h}</div>)}
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 14, color: hashOver ? T.green : T.red, marginTop: 8 }}>
        {hashOver ? "Equal objects give the same hashCode, so the set looks in one bucket, finds an equal Student and keeps just one. size() is 1." : "Two equal Students, two different Object hash codes, two different buckets: the set never even calls equals, and keeps both. size() is 2."}
      </div>
    </div>
  );
}

// ── Exercises ──
const STUDENT = `class Student {
    String name;
    int roll;

    Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
    }

    @Override
    public String toString() {
        return "Student " + name + ", roll " + roll;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) {
            return true;
        }
        if (obj == null || getClass() != obj.getClass()) {
            return false;
        }
        Student other = (Student) obj;
        return roll == other.roll && name.equals(other.name);
    }

    @Override
    public int hashCode() {
        return name.hashCode() + roll;
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student("Asha", 12);
        Student b = new Student("Asha", 12);
        System.out.println(a);
        System.out.println(a == b);
        System.out.println(a.equals(b));
        System.out.println(a.equals("Asha"));
        System.out.println(a.hashCode() == b.hashCode());
        System.out.println(a.getClass().getName());
    }
}`;

const OBJ_PREDICT = `class Pen {
    String colour;

    Pen(String colour) {
        this.colour = colour;
    }
}

class Book {
    String title;

    Book(String title) {
        this.title = title;
    }

    public boolean equals(Book other) {
        return title.equals(other.title);
    }

    public String toString() {
        return "Book: " + title;
    }
}

public class Main {
    public static void main(String[] args) {
        Pen p = new Pen("blue");
        Pen q = new Pen("blue");
        System.out.println(p.equals(q));
        Pen r = p;
        System.out.println(p.equals(r));
        Book x = new Book("Java");
        Book y = new Book("Java");
        System.out.println(x.equals(y));
        Object z = y;
        System.out.println(x.equals(z));
        System.out.println("I read " + x);
    }
}`;

const TEAM_BUG = `import java.util.ArrayList;

class Player {
    String name;

    Player(String name) {
        this.name = name;
    }

    public boolean equals(Player other) {
        return name.equals(other.name);
    }
}

public class Main {
    public static void main(String[] args) {
        ArrayList<Player> team = new ArrayList<>();
        team.add(new Player("Arjun"));
        team.add(new Player("Vikram"));
        System.out.println("Arjun in the team? " + team.contains(new Player("Arjun")));
        System.out.println("Ravi in the team? " + team.contains(new Player("Ravi")));
    }
}`;

const TEAM_FIX = TEAM_BUG.replace(`    public boolean equals(Player other) {
        return name.equals(other.name);
    }`, `    @Override
    public boolean equals(Object obj) {
        if (obj == null || getClass() != obj.getClass()) {
            return false;
        }
        Player other = (Player) obj;
        return name.equals(other.name);
    }`);

export const EXERCISES = {
  objTyped: {
    id: "objTyped", kind: "type", title: "A Student that prints, compares and hashes itself",
    task: <><strong>The question:</strong> make a Student print as <code>Student Asha, roll 12</code>, and make two Students with the same name and roll count as equal (with equal hash codes), while == still tells the two objects apart. Then ask an object its class.</>,
    show: STUDENT, typeLines: [12, 16, 20, 23, 24, 29, 37], solution: STUDENT,
    hints: ["return \"Student \" + name + \", roll \" + roll;", "public boolean equals(Object obj) {  takes an Object, or it doesn't override.", "if (obj == null || getClass() != obj.getClass()) {  then  Student other = (Student) obj;", "return name.hashCode() + roll;  and line 37 prints a: System.out.println(a);"],
    tests: [{ expect: "Student Asha, roll 12\nfalse\ntrue\nfalse\ntrue\nStudent" }],
    requires: [{ re: /public\s+boolean\s+equals\s*\(\s*Object\s+\w+\s*\)/, msg: "equals must take an Object: public boolean equals(Object obj)." }, { re: /\(\s*Student\s*\)\s*obj/, msg: "Cast obj back to a Student: (Student) obj." }],
  },
  objPredict: {
    id: "objPredict", kind: "predict", title: "Predict: which equals runs?",
    task: <><strong>The question:</strong> Pen has no equals of its own. Book has an equals that takes a Book (not an Object) and a toString. Two pens and two books are compared, one book through an Object variable, and a book is printed. What are the five lines?</>,
    code: OBJ_PREDICT, solution: "false\ntrue\ntrue\nfalse\nI read Book: Java",
    hints: ["Pen uses Object's equals, which is ==: two pens, false; the same pen through r, true.", "Book's equals(Book) is an OVERLOAD, not an override (Lesson 10.1). With a Book argument it runs: true. With an Object argument Java picks Object's equals(Object), which is ==: false."],
  },
  fixTeam: {
    id: "fixTeam", kind: "fix", title: "Bug: the team can't find Arjun",
    task: <><strong>The question:</strong> a team list should say whether a player is in it: <code>Arjun in the team? true</code>, <code>Ravi in the team? false</code>. ArrayList's contains asks each element <code>equals(Object)</code>, but Player's equals takes a Player, so it is never called. Make it a real override.</>,
    starter: TEAM_BUG, solution: TEAM_FIX,
    hints: ["Write @Override above it: the compiler then tells you it doesn't override anything.", "public boolean equals(Object obj): check null and getClass(), then Player other = (Player) obj;"],
    tests: [{ expect: "Arjun in the team? true\nRavi in the team? false" }],
    requires: [{ re: /public\s+boolean\s+equals\s*\(\s*Object\s+\w+\s*\)/, msg: "Override equals(Object obj), the version contains calls." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHERE DID IT COME FROM?", title: "Student@1b6d3586",
    blocks: [
      <P>Print a Student you made in Module 8 and Java prints something like <code>Student@1b6d3586</code>. You never wrote a method that does that. It comes from the very top of the family tree (Lesson 9.3): every class extends <code>Object</code>, even when you don't write <code>extends</code>.</P>,
      <Tree />,
      <KeyIdea><code>java.lang.Object</code> is the parent of every class. Its methods (toString, equals, hashCode, getClass) are inherited by every object, and you override them (Lesson 10.3) to make them useful.</KeyIdea>,
    ],
  },
  {
    label: "toString", kicker: "OVERRIDE IT", title: "Teach an object to describe itself",
    blocks: [
      <P><code>println(s)</code> and <code>"text" + s</code> both quietly call <code>s.toString()</code>. Switch between Object's version and an override:</P>,
      <ToStr />,
      <Note color={T.blue} icon="🏷️">The header must match Object's exactly: <code>public String toString()</code>. Put <code>@Override</code> above it so the compiler checks that for you.</Note>,
      <KeyIdea>Override <code>toString()</code> and every print of the object shows real data. That's Lab Experiment 4's first job.</KeyIdea>,
    ],
  },
  {
    label: "equals", kicker: "TRACE IT", title: "Same data, equal objects",
    blocks: [
      <P>Two Students made with the same name and roll are two objects, so <code>==</code> says false (Lesson TK.2 met the same trap with Strings). Object's <code>equals</code> does exactly what == does. Override it with four checks, and trace them with different arguments:</P>,
      <EqTrace />,
      <Note color={T.red} icon="⚠️">The parameter must be <code>Object</code>. <code>equals(Student other)</code> compiles, but it is an <strong>overload</strong> (Lesson 10.1), not an override, and lists and sets never call it.</Note>,
      <KeyIdea>The pattern: same object → true; null or another class → false; cast back and compare every field (numbers with ==, Strings with equals).</KeyIdea>,
    ],
  },
  {
    label: "Cast & hashCode", kicker: "THE LAST TWO", title: "Casting back, and equal hash codes",
    blocks: [
      <P>Inside equals, <code>obj</code> arrives as a plain Object: to read its fields you cast it back. And once equals changes, hashCode must follow, or sets and maps break. Try both:</P>,
      <CastHash />,
      <Note color={T.purple} icon="📜">The rule: if <code>a.equals(b)</code> is true, then <code>a.hashCode() == b.hashCode()</code> must be true. A simple way: add up the hash codes of the fields equals compares, e.g. <code>name.hashCode() + roll</code>. (Unequal objects may still share a hash code; that only slows a set down a little.)</Note>,
      <KeyIdea>Override <code>equals</code> and <code>hashCode</code> together, built from the same fields. <code>getClass()</code> tells you what an object really is.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Objects that know themselves",
    blocks: [
      <P>Type a Student with all three overrides, predict which equals runs, and fix a team list that can't find its own player.</P>,
      E.objTyped,
      E.objPredict,
      E.fixTeam,
      <KeyIdea>Lab Experiment 4 (the cricket player) is exactly this lesson: toString, equals and hashCode for a class with five fields.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "A class written without extends has which parent?", options: ["None", "Object", "String", "Main"], answer: 1, explain: "Every class that names no parent extends java.lang.Object." },
  { q: "Why does System.out.println(s) print Student@1b6d3586?", options: ["s is null", "Student didn't override toString(), so Object's version runs", "println can't print objects", "The JVM crashed"], answer: 1, explain: "Object's toString gives the class name, @, and the hash code in hex." },
  { q: "Which header really overrides equals?", options: ["public boolean equals(Student s)", "public boolean equals(Object obj)", "public int equals(Object obj)", "boolean equal(Object obj)"], answer: 1, explain: "It must match Object's method exactly: public boolean equals(Object obj)." },
  { q: "a.equals(b) is true. What must be true as well?", options: ["a == b", "a.hashCode() == b.hashCode()", "a.toString() is \"true\"", "a.getClass() is Object"], answer: 1, explain: "Equal objects must give equal hash codes, or HashSet and HashMap break." },
];

export default function Unit10_7(props) {
  return (
    <LessonShell {...props} unitId="Unit10_7" crumb="MODULE 10 › LESSON 10.7" title="The Object Class: Every Class's Parent"
      sections={sections} quiz={quiz}
      next={{ title: "Theory Corner — Polymorphism and Exceptions", text: "Overloading vs overriding, checked vs unchecked, throw vs throws: the exam answers, part by part." }} />
  );
}
