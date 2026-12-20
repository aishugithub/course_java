import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };

// ── Many ways in: overloaded constructors ──
const CTORS = [
  { sig: "Student()", body: "name = \"Unknown\"; roll = 0;" },
  { sig: "Student(String name)", body: "this.name = name; roll = 0;" },
  { sig: "Student(String name, int roll)", body: "this.name = name; this.roll = roll;" },
];
const NEWS = [
  { call: "new Student()", hit: 0, name: "\"Unknown\"", roll: 0, say: "A new admission with no details yet." },
  { call: "new Student(\"Asha\")", hit: 1, name: "\"Asha\"", roll: 0, say: "Name known, roll number not given yet." },
  { call: "new Student(\"Ravi\", 15)", hit: 2, name: "\"Ravi\"", roll: 15, say: "Everything known up front." },
  { call: "new Student(15)", hit: -1, say: "No constructor takes just an int: compile error 'The constructor Student(int) is undefined'." },
];
function Admit() {
  const [k, setK] = useState(0);
  const n = NEWS[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {NEWS.map((x, i) => <button key={x.call} onClick={() => setK(i)} style={{ ...pill(k === i, T.blue), fontFamily: CODE_FONT }}>{x.call}</button>)}
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "flex-start", marginTop: 10 }}>
        <div style={{ display: "grid", gap: 6, flex: "1 1 300px" }}>
          {CTORS.map((c, i) => (
            <div key={c.sig} style={{ fontFamily: CODE_FONT, fontSize: 13, padding: "6px 10px", borderRadius: 8, border: `2px solid ${n.hit === i ? T.green : T.border}`, background: n.hit === i ? tint(T.green, "12") : T.card }}>
              <div style={{ fontWeight: 700 }}>{c.sig}</div>
              <div style={{ color: T.slate }}>{c.body}</div>
            </div>
          ))}
        </div>
        <div style={{ border: `2px solid ${n.hit === -1 ? T.red : T.purple}`, borderRadius: 10, padding: 10, minWidth: 170, background: tint(n.hit === -1 ? T.red : T.purple, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: n.hit === -1 ? T.red : T.purple }}>{n.hit === -1 ? "no object made" : "heap: Student object"}</div>
          {n.hit !== -1 && <>
            <div style={{ fontFamily: CODE_FONT, fontSize: 14 }}>name = {n.name}</div>
            <div style={{ fontFamily: CODE_FONT, fontSize: 14 }}>roll = {n.roll}</div>
          </>}
        </div>
      </div>
      <div style={{ fontSize: 14, color: n.hit === -1 ? T.red : T.slate, marginTop: 8 }}>{n.say}</div>
    </div>
  );
}

// ── this(...): stop repeating yourself ──
const CHAIN = [
  { at: 0, say: "new Student(\"Asha\") matches Student(String name)." },
  { at: 1, say: "Its only line is this(name, 0): hand over to the two-parameter constructor." },
  { at: 2, say: "Student(String, int) does the real work: this.name = \"Asha\"; this.roll = 0;" },
  { at: 3, say: "Back in Student(String): nothing left to do. The object is ready. The setting-up code lives in ONE place." },
];
const CHAIN_CODE = [
  ["Student(String name) {", 0],
  ["    this(name, 0);", 1],
  ["}", 3],
  ["", -1],
  ["Student(String name, int roll) {", 2],
  ["    this.name = name;", 2],
  ["    this.roll = roll;", 2],
  ["}", 2],
];
function ThisChain() {
  const [s, setS] = useState(0);
  const c = CHAIN[s];
  const last = s === CHAIN.length - 1;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ ...pre, padding: "6px 0" }}>
        {CHAIN_CODE.map(([l, at], i) => (
          <div key={i} style={{ padding: "0 12px", background: at === c.at ? tint(T.amber, "30") : "transparent", minHeight: "1.6em" }}>{l}</div>
        ))}
      </div>
      <div style={{ fontSize: 14, color: T.slate, margin: "6px 0" }}>{c.say}</div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setS(Math.max(0, s - 1))} style={btnStyle(T.card, T.navy)}>◀ Back</button>
        <button disabled={last} onClick={() => setS(s + 1)} style={btnStyle(last ? T.muted : T.navy, "#fff", last)}>Step ▶</button>
        <span style={{ fontFamily: MONO, fontSize: 12, color: T.muted, alignSelf: "center" }}>{s + 1} / {CHAIN.length}</span>
      </div>
    </div>
  );
}

// ── Closest match: the widening ladder ──
const LADDER = ["byte", "short", "int", "long", "float", "double"];
const ARGS = [
  { arg: "5", type: "int" },
  { arg: "'A'", type: "char" },
  { arg: "5L", type: "long" },
  { arg: "2.5f", type: "float" },
  { arg: "(byte) 3", type: "byte" },
];
const HAVE = { "int + double": ["int", "double"], "long + double": ["long", "double"], "only double": ["double"] };
function Ladder() {
  const [a, setA] = useState(0);
  const [h, setH] = useState("int + double");
  const arg = ARGS[a];
  const have = HAVE[h];
  const start = arg.type === "char" ? 2 : LADDER.indexOf(arg.type);
  let chosen = null;
  for (let i = start; i < LADDER.length; i++) if (have.includes(LADDER[i])) { chosen = LADDER[i]; break; }
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ fontSize: 13, color: T.muted, marginBottom: 4 }}>Versions of f() that exist:</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        {Object.keys(HAVE).map((key) => <button key={key} onClick={() => setH(key)} style={pill(h === key, T.purple)}>{key}</button>)}
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginBottom: 4 }}>The call:</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {ARGS.map((x, i) => <button key={x.arg} onClick={() => setA(i)} style={{ ...pill(a === i, T.blue), fontFamily: CODE_FONT }}>f({x.arg})</button>)}
      </div>
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center", margin: "12px 0" }}>
        {arg.type === "char" && <><div style={{ fontFamily: CODE_FONT, fontSize: 13, padding: "6px 10px", borderRadius: 8, border: `2px solid ${T.orange}`, background: tint(T.orange, "10") }}>char</div><span style={{ color: T.muted }}>→</span></>}
        {LADDER.map((t, i) => {
          const passed = i >= start && (chosen === null || i <= LADDER.indexOf(chosen));
          const isChosen = t === chosen;
          return (
            <span key={t} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{ fontFamily: CODE_FONT, fontSize: 13, padding: "6px 10px", borderRadius: 8, border: `2px solid ${isChosen ? T.green : passed ? T.amber : T.border}`, background: isChosen ? tint(T.green, "14") : passed ? tint(T.amber, "14") : T.card, color: i < start ? T.muted : T.text }}>
                {t}{have.includes(t) && <span style={{ color: T.purple }}> ●</span>}
              </div>
              {i < LADDER.length - 1 && <span style={{ color: T.muted }}>→</span>}
            </span>
          );
        })}
      </div>
      <div style={{ fontSize: 14, color: chosen ? T.green : T.red }}>
        {chosen ? <>f({arg.arg}) runs <strong style={{ fontFamily: CODE_FONT }}>f({chosen} x)</strong>{chosen === arg.type ? ": an exact match." : `: no f(${arg.type}), so Java climbed the ladder to the first version that exists.`}</> : <>Compile error: no version of f() is at or above {arg.type} on the ladder. Java never narrows on its own.</>}
      </div>
      <div style={{ fontSize: 12.5, color: T.muted, marginTop: 4 }}>● = a version of f() exists for that type. A char climbs in at int.</div>
    </div>
  );
}

// ── Exercises ──
const STUDENT = `class Student {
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

const WIDEN = `public class Main {
    static void f(int x) {
        System.out.println("int");
    }

    static void f(double x) {
        System.out.println("double");
    }

    public static void main(String[] args) {
        f(5);
        f('A');
        f(5L);
        f(2.5f);
    }
}`;

export const EXERCISES = {
  studentTyped: {
    id: "studentTyped", kind: "type", title: "Three constructors, one does the work",
    task: <><strong>The question:</strong> a <code>Student</code> can be made with no details, with a name only, or with a name and roll number, and only one constructor does the real work. Type the two <code>this(...)</code> calls, the full constructor's header, and <code>main</code>'s header.</>,
    show: STUDENT, typeLines: [6, 10, 13, 24], solution: STUDENT,
    hints: ["this(\"Unknown\", 0);", "this(name, 0);", "Student(String name, int roll) {", "public static void main(String[] args) {"],
    tests: [{ expect: "Unknown 0\nAsha 0\nRavi 15" }],
    requires: [{ re: /this\s*\(\s*name\s*,\s*0\s*\)/, msg: "Let Student(String name) hand over with this(name, 0);" }],
  },
  widen: {
    id: "widen", kind: "predict", title: "Predict: climb the ladder",
    task: <><strong>The question:</strong> only <code>f(int)</code> and <code>f(double)</code> exist. <code>main</code> calls <code>f</code> with an <code>int</code>, a <code>char</code>, a <code>long</code> and a <code>float</code>. Which version runs each time? Four lines.</>,
    code: WIDEN, solution: "int\nint\ndouble\ndouble",
    hints: ["'A' is a char: it climbs in at int.", "5L is a long: there is no f(long), and a long can't go down to int. Climb up."],
  },
  fixPay: {
    id: "fixPay", kind: "fix", title: "Bug: Java can't decide",
    task: <><strong>The question:</strong> pay a bill of 250 with a tip of 20 by calling the right <code>pay</code> method. It should print <code>Bill 250, tip 20.0</code>. Java says the call is <em>ambiguous</em>. Change the call (not the methods) so only one version fits exactly.</>,
    starter: `public class Main {
    static void pay(int bill, double tip) {
        System.out.println("Bill " + bill + ", tip " + tip);
    }

    static void pay(double amount, int table) {
        System.out.println("Amount " + amount + " at table " + table);
    }

    public static void main(String[] args) {
        pay(250, 20);
    }
}`,
    solution: `public class Main {
    static void pay(int bill, double tip) {
        System.out.println("Bill " + bill + ", tip " + tip);
    }

    static void pay(double amount, int table) {
        System.out.println("Amount " + amount + " at table " + table);
    }

    public static void main(String[] args) {
        pay(250, 20.0);
    }
}`,
    hints: ["pay(250, 20): both versions need ONE widening, so neither is better. That's 'ambiguous'.", "Make the second argument a double: pay(250, 20.0);"],
    tests: [{ expect: "Bill 250, tip 20.0" }],
  },
  rect: {
    id: "rect", kind: "make", title: "Make: a square is a rectangle",
    task: <><strong>The question:</strong> a square is a rectangle whose sides are equal: make a <code>Rect</code> from one number as well as from two. Add a constructor <code>Rect(int side)</code> that uses <code>this(...)</code> to call the two-number constructor. Expected: <code>25</code> then <code>12</code>.</>,
    starter: `class Rect {
    int w;
    int h;

    Rect(int w, int h) {
        this.w = w;
        this.h = h;
    }

    // add Rect(int side) here

    int area() {
        return w * h;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Rect(5).area());
        System.out.println(new Rect(3, 4).area());
    }
}`,
    solution: `class Rect {
    int w;
    int h;

    Rect(int w, int h) {
        this.w = w;
        this.h = h;
    }

    Rect(int side) {
        this(side, side);
    }

    int area() {
        return w * h;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Rect(5).area());
        System.out.println(new Rect(3, 4).area());
    }
}`,
    hints: ["Rect(int side) {", "A square has width = height = side: this(side, side);"],
    tests: [{ expect: "25\n12" }],
    requires: [{ re: /Rect\s*\(\s*int\s+\w+\s*\)\s*\{\s*this\s*\(/, msg: "Inside Rect(int side), the first line should be this(side, side);" }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Many Ways In", kicker: "CONSTRUCTOR OVERLOADING", title: "Three ways to admit a student",
    blocks: [
      <P>Constructors are overloaded the same way methods are (Lesson 10.1): same name, different parameters. Pick how the student arrives:</P>,
      <Admit />,
      <KeyIdea>Overloaded constructors let callers create an object with as much or as little detail as they have.</KeyIdea>,
    ],
  },
  {
    label: "this(...)", kicker: "CHAINING", title: "Write the setting-up code once",
    blocks: [
      <P>Three constructors could each repeat <code>this.name = …; this.roll = …;</code>. Instead, the shorter ones pass their values to the full one with <code>this(...)</code>. Step through <code>new Student("Asha")</code>:</P>,
      <ThisChain />,
      <Note color={T.blue} icon="↪️"><code>this(...)</code> calls another constructor of the <em>same</em> class; <code>super(...)</code> (Lesson 9.2) calls the <em>parent's</em>. Both must be the first line, so a constructor can have one or the other, not both.</Note>,
      <KeyIdea>Short constructors fill in defaults and call the full one. A change to the setting-up code is made in one place.</KeyIdea>,
    ],
  },
  {
    label: "Closest Match", kicker: "TYPE PROMOTION", title: "No exact match? Java climbs",
    blocks: [
      <P>If no version takes exactly the argument's type, Java widens it step by step (Lesson 4.2) and takes the first version it reaches. Choose which versions exist, then try each call:</P>,
      <Ladder />,
      <Note color={T.red} icon="🤷">If two versions are equally close, for example <code>pay(int, double)</code> and <code>pay(double, int)</code> called as <code>pay(250, 20)</code>, Java refuses: "The method pay is ambiguous". You fix that one in Code It.</Note>,
      <KeyIdea>Exact match, else the nearest widening. Never narrowing, and never a guess between two equal choices.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Chain, predict, decide",
    blocks: [
      <P>Type a three-constructor Student, predict the ladder, fix an ambiguous call, then build a square from a rectangle.</P>,
      E.studentTyped,
      E.widen,
      E.fixPay,
      E.rect,
      <KeyIdea>All of this was decided at compile time. Lesson 10.3: a call where Java waits until the program runs to decide.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What does this(name, 0) do inside a constructor?", options: ["Calls the parent's constructor", "Calls another constructor of the same class", "Creates a second object", "Sets this to null"], answer: 1, explain: "this(...) chains to another constructor in the same class. super(...) is the parent's." },
  { q: "Only f(int) and f(double) exist. Which runs for f('B')?", options: ["f(int)", "f(double)", "Compile error", "Neither; it prints B"], answer: 0, explain: "A char widens to int first, and f(int) exists." },
  { q: "Only f(int) exists. What happens with f(5L)?", options: ["f(int) runs with 5", "Compile error", "Runtime error", "It is rounded"], answer: 1, explain: "long to int is narrowing, which Java never does automatically." },
  { q: "Where can this(...) appear?", options: ["Anywhere in a method", "First line of a constructor", "Last line of a constructor", "Only in main"], answer: 1, explain: "Like super(...), a this(...) call must be the constructor's first statement." },
];

export default function Unit10_2(props) {
  return (
    <LessonShell {...props} unitId="Unit10_2" crumb="MODULE 10 › LESSON 10.2" title="Overloaded Constructors and this(...)"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 10.3 — Overriding: One Call, Many Behaviours", text: "Animal a = new Dog(); a.sound(); prints Woof. The variable says Animal; the object decides." }} />
  );
}
