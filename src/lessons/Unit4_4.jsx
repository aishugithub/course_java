import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── The Need: 60 copies of the college name ──
function SixtyCopies() {
  const [shared, setShared] = useState(false);
  const [name, setName] = useState("ABC");
  const [fixed, setFixed] = useState(0);
  const n = 60;
  const rename = () => { setName("ABC University"); setFixed(shared ? n : 0); };
  const fixOne = () => setFixed(Math.min(n, fixed + 1));
  const reset = () => { setName("ABC"); setFixed(0); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        <button onClick={() => { setShared(false); reset(); }} style={pill(!shared, T.orange)}>college in every object</button>
        <button onClick={() => { setShared(true); reset(); }} style={pill(shared, T.green)}>static college (one shared copy)</button>
      </div>
      <div style={{ display: "flex", gap: 3, flexWrap: "wrap", maxWidth: 640 }}>
        {Array.from({ length: n }).map((_, i) => {
          const up = name !== "ABC" && i < fixed;
          return <div key={i} title={up ? name : "ABC"} style={{ width: 18, height: 18, borderRadius: 4, background: name === "ABC" ? T.deep : up ? T.green : T.red }} />;
        })}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap", alignItems: "center" }}>
        {name === "ABC"
          ? <button onClick={rename} style={pill(true, T.blue)}>The college is renamed "ABC University"</button>
          : <>
            {!shared && fixed < n && <button onClick={fixOne} style={pill(true, T.orange)}>Update student {fixed + 1}…</button>}
            <button onClick={reset} style={pill(false)}>↺ Reset</button>
          </>}
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 8 }}>
        {name === "ABC" ? "60 student objects, each showing the college name. Press the blue button."
          : shared ? "One change to the one shared copy: all 60 students see the new name at once."
            : `${fixed} of ${n} updated. Each object has its own copy, so you must change every single one. Miss one, and that student is still at "ABC".`}
      </div>
    </div>
  );
}

// ── Three places a variable can live: step-through ──
const STEPS = [
  { line: 0, note: "Before main runs, the class is loaded. Its static variable is made ONCE, in the class's own area.", cls: "ABC", objs: [], local: null, out: [] },
  { line: 1, note: "new Student() builds an object. Its instance variables get default values: null for String, 0 for int.", cls: "ABC", objs: [{ name: null, age: 0 }], local: null, out: [] },
  { line: 2, note: "s1's own copies are filled in.", cls: "ABC", objs: [{ name: "Arun", age: 20 }], local: null, out: [] },
  { line: 3, note: "A second object, with its own name and age. Still only one college.", cls: "ABC", objs: [{ name: "Arun", age: 20 }, { name: "Priya", age: 21 }], local: null, out: [] },
  { line: 4, note: "showDetails() starts running on s1. Its local variable marks is born on the stack.", cls: "ABC", objs: [{ name: "Arun", age: 20 }, { name: "Priya", age: 21 }], local: { who: "s1", marks: 90 }, out: ["Arun, 20, ABC, 90"] },
  { line: 5, note: "The method ends. marks is gone. Locals live only while their method runs.", cls: "ABC", objs: [{ name: "Arun", age: 20 }, { name: "Priya", age: 21 }], local: null, out: ["Arun, 20, ABC, 90"] },
  { line: 6, note: "Change the static variable once…", cls: "XYZ", objs: [{ name: "Arun", age: 20 }, { name: "Priya", age: 21 }], local: null, out: ["Arun, 20, ABC, 90"] },
  { line: 7, note: "…and every object sees it. A brand-new marks is born for this call.", cls: "XYZ", objs: [{ name: "Arun", age: 20 }, { name: "Priya", age: 21 }], local: { who: "s2", marks: 90 }, out: ["Arun, 20, ABC, 90", "Priya, 21, XYZ, 90"] },
];
const LINES = [
  "// class Student is loaded",
  "Student s1 = new Student();",
  "s1.name = \"Arun\"; s1.age = 20;",
  "Student s2 = new Student(); // Priya, 21",
  "s1.showDetails();",
  "// showDetails() returns",
  "Student.college = \"XYZ\";",
  "s2.showDetails();",
];

function ThreeHomes() {
  const [s, setS] = useState(0);
  const st = STEPS[s];
  const box = (title, col, children) => (
    <div style={{ border: `1.5px solid ${col}`, borderRadius: 12, padding: "8px 10px", background: tint(col, "08"), minHeight: 92 }}>
      <div style={{ fontFamily: MONO, fontSize: 10.5, color: col, letterSpacing: 1.2, marginBottom: 6 }}>{title}</div>
      {children}
    </div>
  );
  const val = (v) => (v === null ? <span style={{ color: T.muted }}>null</span> : typeof v === "string" ? <span style={{ color: T.str }}>"{v}"</span> : v);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(250px, 1fr) minmax(280px, 1.3fr)", gap: 14 }}>
        <div>
          <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, background: T.codeBg, padding: "8px 0", fontFamily: CODE_FONT, fontSize: 13.5 }}>
            {LINES.map((l, k) => <div key={k} style={{ padding: "3px 12px", background: k === st.line ? tint(T.amber, "33") : "transparent", color: k > st.line ? T.muted : T.text }}>{l}</div>)}
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
            <button onClick={() => setS(Math.max(0, s - 1))} style={pill(false)}>◀ Back</button>
            <button onClick={() => setS(Math.min(STEPS.length - 1, s + 1))} style={pill(true, T.blue)}>Next ▶</button>
          </div>
          <div style={{ fontSize: 13.5, color: T.slate, marginTop: 8 }}>{st.note}</div>
        </div>
        <div style={{ display: "grid", gap: 8 }}>
          {box("CLASS AREA: static (one copy)", T.purple, <div style={{ fontFamily: CODE_FONT, fontSize: 14 }}>college = {val(st.cls)}</div>)}
          {box("HEAP: instance (one copy per object)", T.blue,
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {st.objs.length === 0 && <span style={{ fontSize: 12.5, color: T.muted }}>no objects yet</span>}
              {st.objs.map((o, i) => (
                <div key={i} style={{ border: `1px solid ${T.blue}`, borderRadius: 8, background: T.card, padding: "5px 9px", fontFamily: CODE_FONT, fontSize: 13 }}>
                  <div style={{ color: T.blue, fontSize: 11 }}>s{i + 1}</div>name = {val(o.name)}<br />age = {o.age}
                </div>
              ))}
            </div>)}
          {box("STACK: local (only while the method runs)", T.teal,
            st.local ? <div style={{ fontFamily: CODE_FONT, fontSize: 13.5 }}>showDetails() on {st.local.who}: marks = {st.local.marks}</div> : <span style={{ fontSize: 12.5, color: T.muted }}>no method running</span>)}
          {st.out.length > 0 && <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 12.5, borderRadius: 8, padding: "7px 10px", whiteSpace: "pre" }}>{st.out.join("\n")}</div>}
        </div>
      </div>
    </div>
  );
}

// ── Default values: instance field vs local variable ──
const DEFAULTS = [["int", "0"], ["double", "0.0"], ["boolean", "false"], ["char", "'\\u0000' (an invisible blank)"], ["String", "null"]];

function Defaults() {
  const [where, setWhere] = useState("field");
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        <button onClick={() => setWhere("field")} style={pill(where === "field", T.blue)}>declared as an instance / static field</button>
        <button onClick={() => setWhere("local")} style={pill(where === "local", T.teal)}>declared as a local variable</button>
      </div>
      <div style={{ display: "grid", gap: 6, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        {DEFAULTS.map(([t, d]) => (
          <div key={t} style={{ border: `1.5px solid ${where === "field" ? T.green : T.red}`, borderRadius: 10, background: T.card, padding: "8px 12px", fontFamily: CODE_FONT, fontSize: 13.5 }}>
            <div>{t} x;  <span style={{ color: T.com }}>// never assigned</span></div>
            <div style={{ marginTop: 4, color: where === "field" ? T.green : T.red }}>
              {where === "field" ? `println(x) → ${d}` : "✗ variable x might not have been initialized"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Classify each variable in a class ──
const CODE_VARS = [
  { id: "count", ans: "static", why: "Declared with static: one copy for the whole class." },
  { id: "name", ans: "instance", why: "Inside the class, outside every method, no static: each object has its own." },
  { id: "fare", ans: "instance", why: "Same as name: one per object." },
  { id: "discount", ans: "local", why: "Declared inside a method: it lives only while printTicket() runs." },
  { id: "pay", ans: "local", why: "Also inside the method: local." },
];
const KIND_COL = { local: T.teal, instance: T.blue, static: T.purple };

function Classify() {
  const [sel, setSel] = useState("count");
  const [pick, setPick] = useState({});
  const v = (id) => {
    const p = pick[id];
    const c = CODE_VARS.find((x) => x.id === id);
    const col = p ? (p === c.ans ? T.green : T.red) : T.blue;
    return <span onClick={() => setSel(id)} style={{ cursor: "pointer", borderBottom: `2px solid ${col}`, background: sel === id ? tint(T.amber, "33") : "transparent", borderRadius: 3, padding: "0 2px" }}>{id}</span>;
  };
  const cur = CODE_VARS.find((x) => x.id === sel);
  const p = pick[sel];
  return (
    <div style={{ margin: "6px 0 10px", display: "grid", gridTemplateColumns: "minmax(280px, 1.2fr) minmax(220px, 1fr)", gap: 14 }}>
      <pre style={{ margin: 0, border: `1px solid ${T.border}`, borderRadius: 10, background: T.codeBg, padding: "10px 14px", fontFamily: CODE_FONT, fontSize: 14, lineHeight: 1.65 }}>
        class BusPass {"{"}{"\n"}
        {"    "}static int {v("count")} = 0;{"\n"}
        {"    "}String {v("name")};{"\n"}
        {"    "}double {v("fare")};{"\n\n"}
        {"    "}void printTicket() {"{"}{"\n"}
        {"        "}double {v("discount")} = 0.5;{"\n"}
        {"        "}double {v("pay")} = fare * discount;{"\n"}
        {"        "}System.out.println(name + ": " + pay);{"\n"}
        {"    "}{"}"}{"\n"}
        {"}"}
      </pre>
      <div>
        <div style={{ fontSize: 14, color: T.slate, marginBottom: 8 }}>Click a variable in the code, then choose. Now: <strong style={{ fontFamily: CODE_FONT, color: T.navy }}>{sel}</strong></div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["local", "instance", "static"].map((k) => <button key={k} onClick={() => setPick({ ...pick, [sel]: k })} style={pill(p === k, KIND_COL[k])}>{k}</button>)}
        </div>
        {p && <div style={{ fontSize: 13.5, marginTop: 8, color: p === cur.ans ? T.green : T.red }}>{p === cur.ans ? "✓ " : `✗ It's ${cur.ans}. `}{cur.why}</div>}
        <div style={{ fontSize: 12.5, color: T.muted, marginTop: 8 }}>{CODE_VARS.filter((x) => pick[x.id] === x.ans).length} / {CODE_VARS.length} right</div>
      </div>
    </div>
  );
}

// ── Exercises ──
const STUDENT = `class Student {
    String name;
    int age;
    static String college = "ABC";

    void showDetails() {
        int marks = 90;
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("College: " + college);
        System.out.println("Marks: " + marks);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.name = "Arun";
        s1.age = 20;

        Student s2 = new Student();
        s2.name = "Priya";
        s2.age = 21;

        s1.showDetails();
        s2.showDetails();
    }
}`;

const PREDICT = `class Bus {
    static int boarded = 0;
    int trips = 0;
    String who;

    void ride() {
        boarded = boarded + 1;
        trips = trips + 1;
        System.out.println(who + " " + trips + " " + boarded);
    }
}

public class Main {
    public static void main(String[] args) {
        Bus a = new Bus();
        a.who = "Asha";
        Bus b = new Bus();
        b.who = "Ravi";
        a.ride();
        b.ride();
        a.ride();
    }
}`;

export const EXERCISES = {
  student: {
    id: "student", kind: "type", title: "All three kinds in one class",
    task: <>This is the classic syllabus example. Type it and press ▶ Run. Spot the instance variables, the static one and the local one as you type.</>,
    show: STUDENT, typeLines: [2, 4, 7, 12], solution: STUDENT,
    hints: ["Instance: String name; int age; (no static).", "Static: static String college = \"ABC\";", "Local: int marks = 90; inside showDetails()."],
    tests: [{ expect: "Name: Arun\nAge: 20\nCollege: ABC\nMarks: 90\nName: Priya\nAge: 21\nCollege: ABC\nMarks: 90" }],
    requires: [{ re: /static\s+String\s+college/, msg: "college must be static." }, { re: /void\s+showDetails\s*\(\s*\)\s*\{[^}]*int\s+marks\s*=/, msg: "marks is a local variable inside showDetails()." }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: shared or own?",
    task: <><code>boarded</code> is static; <code>trips</code> is an instance variable. Each line prints the name, that person's trips, and the total boarded. Type exactly what Java prints.</>,
    code: PREDICT, solution: "Asha 1 1\nRavi 1 2\nAsha 2 3",
    hints: ["boarded is ONE shared counter: it goes 1, 2, 3 whatever object rides.", "trips belongs to each object: Asha's and Ravi's are separate."],
  },
  fixStatic: {
    id: "fixStatic", kind: "fix", title: "Bug: the college that didn't change",
    task: <>The college is renamed once, through <code>s1</code>, and <em>both</em> students should show it: <code>Arun: XYZ</code> and <code>Priya: XYZ</code>. Right now Priya still shows ABC. Fix the class with one word (don't add a line for s2).</>,
    starter: `class Student {
    String name;
    String college = "ABC";
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.name = "Arun";
        Student s2 = new Student();
        s2.name = "Priya";

        s1.college = "XYZ";

        System.out.println(s1.name + ": " + s1.college);
        System.out.println(s2.name + ": " + s2.college);
    }
}`,
    solution: `class Student {
    String name;
    static String college = "ABC";
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.name = "Arun";
        Student s2 = new Student();
        s2.name = "Priya";

        s1.college = "XYZ";

        System.out.println(s1.name + ": " + s1.college);
        System.out.println(s2.name + ": " + s2.college);
    }
}`,
    hints: ["Each object has its own college right now.", "One shared copy for the whole class is a static variable."],
    tests: [{ expect: "Arun: XYZ\nPriya: XYZ" }],
    requires: [{ re: /static\s+String\s+college/, msg: "Make college shared by the whole class." }],
    forbids: [{ re: /s2\.college\s*=/, msg: "Don't set s2's college separately. Make the variable shared instead." }],
  },
  myCounter: {
    id: "myCounter", kind: "make", title: "Your own counter class",
    task: <>Write a class (a library book, a cinema ticket, a hostel room…) with <strong>one static</strong> variable shared by all objects, <strong>one instance</strong> variable, and a method that uses <strong>one local</strong> variable. Make two objects in <code>main</code>, call the method on both, and print something that shows the static variable is shared.</>,
    starter: `class Ticket {
    // a static variable

    // an instance variable

    void show() {
        // a local variable, then print
    }
}

public class Main {
    public static void main(String[] args) {
        // two objects, call show() on both
    }
}`,
    solution: `class Ticket {
    static int sold = 0;
    String movie;

    void show() {
        sold = sold + 1;
        int seat = sold * 2;
        System.out.println(movie + " seat " + seat + ", tickets sold: " + sold);
    }
}

public class Main {
    public static void main(String[] args) {
        Ticket a = new Ticket();
        a.movie = "Leo";
        Ticket b = new Ticket();
        b.movie = "Jailer";
        a.show();
        b.show();
    }
}`,
    hints: ["static int sold = 0;  (shared)", "String movie;  (one per object)", "Inside the method: int seat = sold * 2;  (local)"],
    validate: (code) => {
      const m = code.replace(/\/\/.*$/gm, "").match(/\bclass\s+(?!Main\b)\w+\s*\{([^(]*)/);
      if (!m) return "Write your own class (not Main).";
      const fields = m[1].split(";").slice(0, -1).map((f) => f.trim());
      if (!fields.some((f) => /^static\s+\w+\s+\w+/.test(f))) return "Add a static variable to your class, before the method.";
      if (!fields.some((f) => /^\w+\s+\w+/.test(f) && !/\bstatic\b/.test(f))) return "Add an instance variable (no static) to your class, before the method.";
      return null;
    },
    requires: [
      { re: /void\s+\w+\s*\(\s*\)\s*\{[^}]*\b(int|double|String|char|boolean|long)\s+\w+\s*=/, msg: "Declare a local variable inside your method." },
      { re: /new\s+([A-Z]\w*)\s*\(\s*\)[\s\S]*new\s+\1\s*\(\s*\)/, msg: "Make two objects of your class." },
    ],
    tests: [{
      check: (out) => {
        const l = out.replace(/\r/g, "").split("\n").map((s) => s.trim()).filter(Boolean);
        if (l.length < 2) return "Call the method on both objects, so at least two lines print.";
        if (/null/.test(out)) return "Something printed null: give each object's instance variable a value.";
        return null;
      },
    }],
    success: "Shared, per-object and temporary: three homes for three kinds of data.",
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY THREE KINDS?", title: "60 students, one college",
    blocks: [
      <P>In Lesson 3.1 every field belonged to one object. That's right for a name, but what about the college name, which is the same for every student? Try renaming the college both ways:</P>,
      <SixtyCopies />,
      <KeyIdea>Some data belongs to <strong>each object</strong> (name, age), some to the <strong>whole class</strong> (college), and some is just a <strong>scratch value</strong> inside one method (marks). Java has a kind of variable for each.</KeyIdea>,
    ],
  },
  {
    label: "Three Homes", kicker: "LOCAL · INSTANCE · STATIC", title: "Where each variable lives",
    blocks: [
      <P>Step through the syllabus example and watch three memory areas. Notice which boxes appear once, which once per object, and which come and go.</P>,
      <ThreeHomes />,
      <div className="fh-two">
        <CodeBlock title="Where you declare it decides its kind" code={`class Student {\n    String name;                  // instance\n    static String college = "ABC"; // static\n\n    void showDetails() {\n        int marks = 90;           // local\n    }\n}`} />
        <CodeBlock title="Lifetime" code={`local    → born when the method starts,\n           gone when it returns\ninstance → born with new, lives as\n           long as its object\nstatic   → born when the class loads,\n           one copy for the program`} />
      </div>,
      <KeyIdea><strong>Local</strong>: inside a method, gone when it ends. <strong>Instance</strong>: in the class, one per object. <strong>Static</strong>: in the class with <code>static</code>, one shared by all objects.</KeyIdea>,
    ],
  },
  {
    label: "Defaults", kicker: "WHAT'S IN AN EMPTY BOX?", title: "Default values",
    blocks: [
      <P>Remember the <code>null</code> you saw in Lesson 3.1 when a field was never set? Fields get a default value automatically. Local variables don't. Switch between the two:</P>,
      <Defaults />,
      <Note color={T.orange} icon="🔧">In C, a local variable you forget to set holds leftover garbage, and the program uses it silently. Java gives fields a safe default and stops the compile if a local is read before it is set. No garbage either way.</Note>,
      <P>Now classify every variable in this class:</P>,
      <Classify />,
      <KeyIdea>Only <strong>local</strong> variables must be initialised before use. Instance and static variables start at <code>0</code>, <code>0.0</code>, <code>false</code> or <code>null</code>.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Shared, own, temporary",
    blocks: [
      <P>The syllabus example in real Java, then a shared counter.</P>,
      E.student,
      E.predict,
      E.fixStatic,
      <P>Your turn:</P>,
      E.myCounter,
      <KeyIdea>Next: a variable that is not allowed to vary. Values like a maximum mark or the number of days in a week should never change, and Java can enforce that.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "A variable declared inside a method is a…", options: ["static variable", "instance variable", "local variable", "constant"], answer: 2, explain: "Declared inside a method (or block) = local. It exists only while that method runs." },
  { q: "100 Student objects exist. How many copies of a static variable college are there?", options: ["0", "1", "100", "101"], answer: 1, explain: "A static variable belongs to the class, not to any object. One copy, shared by all 100." },
  { q: "An instance variable int age; is never assigned. What does printing it show?", options: ["Garbage", "0", "null", "A compile error"], answer: 1, explain: "Instance (and static) variables get default values: 0 for int. Only local variables have no default." },
  { q: "Which variable is created fresh every time a method is called?", options: ["Static", "Instance", "Local", "All three"], answer: 2, explain: "Each call makes a new stack frame with new local variables, and they vanish when the call returns." },
];

export default function Unit4_4(props) {
  return (
    <LessonShell {...props} unitId="Unit4_4" crumb="MODULE 4 › LESSON 4.4" title="Local, Instance, Static"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 4.5 — Locked Boxes: Constants", text: "Some values must never change. One keyword, final, turns a variable into a constant, and javac guards it for you." }} />
  );
}
