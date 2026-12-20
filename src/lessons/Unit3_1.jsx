import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── The Need: loose variables vs one blueprint ──
const FIELDS = ["name", "dept", "phone", "blood"];

function LooseVsBlueprint() {
  const [n, setN] = useState(3);
  const [f, setF] = useState(2);
  const loose = [];
  for (let s = 1; s <= Math.min(n, 4); s++) FIELDS.slice(0, f).forEach((x) => loose.push(`${x}${s}`));
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center", marginBottom: 12 }}>
        <label style={{ fontSize: 14, color: T.slate }}>
          Students in the class: <strong style={{ color: T.navy }}>{n}</strong>
          <input type="range" min={1} max={60} value={n} onChange={(e) => setN(+e.target.value)} style={{ display: "block", width: 240, accentColor: T.blue }} />
        </label>
        <button onClick={() => setF(f < 4 ? f + 1 : 2)} style={pill(false)}>
          {f < 4 ? `➕ Principal wants "${FIELDS[f]}" too` : "↺ Back to 2 details"}
        </button>
      </div>
      <div className="fh-two">
        <div style={{ border: `1.5px solid ${T.orange}`, borderRadius: 12, background: tint(T.orange, "0A"), padding: "12px 14px" }}>
          <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.2, color: T.orange, fontWeight: 700 }}>LOOSE VARIABLES</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 12.5, color: T.slate, margin: "8px 0", lineHeight: 1.7 }}>
            {loose.join("  ")}{n > 4 && "  …"}
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: T.orange }}>{n * f}</div>
          <div style={{ fontSize: 13, color: T.slate }}>separate variables to keep track of. Each new detail means writing <strong>{n}</strong> more.</div>
        </div>
        <div style={{ border: `1.5px solid ${T.green}`, borderRadius: 12, background: tint(T.green, "0A"), padding: "12px 14px" }}>
          <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.2, color: T.green, fontWeight: 700 }}>ONE BLUEPRINT</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 12.5, color: T.slate, margin: "8px 0", lineHeight: 1.7 }}>
            Student = {"{ "}{FIELDS.slice(0, f).join(", ")}{" }"}
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: T.green }}>1</div>
          <div style={{ fontSize: 13, color: T.slate }}>plan to change, and <strong>{n}</strong> student{n > 1 ? "s" : ""} made from it. A new detail? Edit the plan once.</div>
        </div>
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 8 }}>Try it: slide to 60 students, then add "phone" and "blood".</div>
    </div>
  );
}

// ── Class or object? quick sorter ──
const SORT = [
  ["Car", "class", "A general idea. Any car fits it."],
  ["Your uncle's white Swift, TN 09 AB 1234", "object", "One real car with its own number plate."],
  ["Student", "class", "The plan that says every student has a name, a roll number…"],
  ["Asha, roll no. 21, CSE-A", "object", "One real student, with real values."],
  ["Priya's phone, 34% battery", "object", "A particular phone in a particular state."],
  ["Mobile phone", "class", "The kind of thing, not any one handset."],
];

function ClassOrObject() {
  const [pick, setPick] = useState({});
  const right = SORT.filter((s, i) => pick[i] === s[1]).length;
  return (
    <div style={{ margin: "6px 0 10px", display: "grid", gap: 8 }}>
      {SORT.map(([txt, ans, why], i) => {
        const p = pick[i];
        const col = p ? (p === ans ? T.green : T.red) : T.border;
        return (
          <div key={i} style={{ border: `1.5px solid ${col}`, borderRadius: 10, background: T.card, padding: "9px 12px" }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ flex: "1 1 220px", fontSize: 14.5 }}>{txt}</span>
              {["class", "object"].map((k) => (
                <button key={k} onClick={() => setPick({ ...pick, [i]: k })} style={pill(p === k, k === "class" ? T.purple : T.teal)}>{k === "class" ? "📐 Class" : "🧱 Object"}</button>
              ))}
            </div>
            {p && <div style={{ fontSize: 13, color: p === ans ? T.green : T.red, marginTop: 5 }}>{p === ans ? "✓ " : "✗ It's an " + ans + ". "}{why}</div>}
          </div>
        );
      })}
      <div style={{ fontSize: 13, color: T.muted }}>{right} / {SORT.length} right</div>
    </div>
  );
}

// ── Stamp objects from the blueprint into the heap ──
const DEFAULTS = [["Asha", "CSE"], ["Ravi", "ECE"], ["Meena", "MECH"], ["Arjun", "IT"]];
const VARS = ["a", "b", "c", "d"];

function Stamper() {
  const [objs, setObjs] = useState([]);
  const [name, setName] = useState("Asha");
  const [dept, setDept] = useState("CSE");
  const [out, setOut] = useState([]);
  const [hi, setHi] = useState(null);
  const full = objs.length >= 4;
  const stamp = () => {
    if (full) return;
    const next = [...objs, { name: name.trim() || "?", dept: dept.trim() || "?", addr: `@${(0x1a2 + objs.length * 0x18).toString(16)}` }];
    setObjs(next);
    const d = DEFAULTS[next.length] || ["", ""];
    setName(d[0]); setDept(d[1]);
  };
  const field = (v, set, label) => (
    <label style={{ fontSize: 12.5, color: T.slate }}>{label}
      <input value={v} onChange={(e) => set(e.target.value.slice(0, 12))} style={{ display: "block", marginTop: 3, padding: "6px 9px", width: 110, fontFamily: CODE_FONT, fontSize: 14, border: `1.5px solid ${T.border}`, borderRadius: 8, background: T.codeBg, color: T.text }} />
    </label>
  );
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-end", marginBottom: 12 }}>
        <div style={{ border: `2px dashed ${T.purple}`, borderRadius: 12, padding: "10px 14px", background: tint(T.purple, "08"), fontFamily: CODE_FONT, fontSize: 13.5, lineHeight: 1.6 }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.purple, letterSpacing: 1.2 }}>📐 CLASS (the blueprint)</div>
          class Student {"{"}<br />&nbsp;&nbsp;name<br />&nbsp;&nbsp;dept<br />&nbsp;&nbsp;introduce()<br />{"}"}
        </div>
        {field(name, setName, "name")}
        {field(dept, setDept, "dept")}
        <button onClick={stamp} disabled={full} style={{ ...pill(true, full ? T.muted : T.blue), padding: "9px 16px", fontFamily: CODE_FONT }}>
          {full ? "heap full for this demo" : `Student ${VARS[objs.length]} = new Student();`}
        </button>
        {objs.length > 0 && <button onClick={() => { setObjs([]); setOut([]); setName("Asha"); setDept("CSE"); }} style={pill(false)}>↺ Reset</button>}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(120px, 160px) 1fr", gap: 10 }}>
        <div style={{ border: `1.5px solid ${T.teal}`, borderRadius: 12, padding: "10px 12px", background: tint(T.teal, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.teal, letterSpacing: 1.2, marginBottom: 6 }}>STACK (main)</div>
          {objs.length === 0 && <div style={{ fontSize: 12.5, color: T.muted }}>no variables yet</div>}
          {objs.map((o, i) => (
            <div key={i} onMouseEnter={() => setHi(i)} onMouseLeave={() => setHi(null)} style={{ fontFamily: CODE_FONT, fontSize: 13.5, padding: "4px 6px", borderRadius: 6, marginBottom: 4, background: hi === i ? tint(T.amber, "33") : T.card, border: `1px solid ${T.border}` }}>
              {VARS[i]} ──▶ <span style={{ color: T.blue }}>{o.addr}</span>
            </div>
          ))}
        </div>
        <div style={{ border: `1.5px solid ${T.blue}`, borderRadius: 12, padding: "10px 12px", background: tint(T.blue, "06") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.blue, letterSpacing: 1.2, marginBottom: 6 }}>HEAP (where objects live)</div>
          {objs.length === 0 && <div style={{ fontSize: 12.5, color: T.muted }}>empty: a class alone makes no objects. Press the blue button.</div>}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {objs.map((o, i) => (
              <div key={i} onMouseEnter={() => setHi(i)} onMouseLeave={() => setHi(null)} style={{ border: `1.5px solid ${hi === i ? T.amber : T.blue}`, borderRadius: 10, background: T.card, padding: "8px 10px", minWidth: 130, fontFamily: CODE_FONT, fontSize: 13 }}>
                <div style={{ color: T.blue, fontSize: 11.5 }}>{o.addr} · Student</div>
                <div>name = <span style={{ color: T.str }}>"{o.name}"</span></div>
                <div>dept = <span style={{ color: T.str }}>"{o.dept}"</span></div>
                <button onClick={() => setOut([...out, `Hi, I am ${o.name} from ${o.dept}`].slice(-4))} style={{ marginTop: 6, fontFamily: CODE_FONT, fontSize: 12, padding: "3px 8px", borderRadius: 6, border: `1px solid ${T.green}`, background: tint(T.green, "10"), color: T.green, cursor: "pointer" }}>
                  {VARS[i]}.introduce()
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      {out.length > 0 && (
        <div style={{ marginTop: 8, background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 10, padding: "10px 12px", whiteSpace: "pre" }}>{out.join("\n")}</div>
      )}
      <div style={{ marginTop: 8, fontSize: 13, color: T.slate }}>
        Classes: <strong>1</strong> · Objects: <strong>{objs.length}</strong> {objs.length > 1 && "· Same blueprint, different values. Hover a variable to find its object."}
      </div>
    </div>
  );
}

// ── HAS vs DOES: properties and actions of real objects ──
const THINGS = {
  phone: { n: "📱 Phone", cls: "Phone", has: ["brand", "colour", "owner"], does: ["call", "sendMessage", "takePhoto"] },
  bank: { n: "🏦 Bank account", cls: "BankAccount", has: ["holderName", "accountNo", "branch"], does: ["deposit", "withdraw", "showBalance"] },
  player: { n: "🏏 Cricketer", cls: "Cricketer", has: ["name", "team", "role"], does: ["bat", "bowl", "field"] },
  order: { n: "🍛 Food order", cls: "Order", has: ["dish", "restaurant", "address"], does: ["place", "track", "cancel"] },
};

function HasDoes() {
  const [k, setK] = useState("phone");
  const [pick, setPick] = useState({});
  const t = THINGS[k];
  const chips = [...t.has, ...t.does].sort();
  const done = chips.every((c) => pick[k + c]);
  const ans = (c) => (t.has.includes(c) ? "has" : "does");
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {Object.entries(THINGS).map(([key, v]) => <button key={key} onClick={() => setK(key)} style={pill(k === key)}>{v.n}</button>)}
      </div>
      <div style={{ display: "grid", gap: 6, gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))" }}>
        {chips.map((c) => {
          const p = pick[k + c];
          const col = p ? (p === ans(c) ? T.green : T.red) : T.border;
          return (
            <div key={c} style={{ display: "flex", alignItems: "center", gap: 6, border: `1.5px solid ${col}`, borderRadius: 10, padding: "6px 10px", background: T.card }}>
              <span style={{ flex: 1, fontFamily: CODE_FONT, fontSize: 14 }}>{c}</span>
              <button onClick={() => setPick({ ...pick, [k + c]: "has" })} style={{ ...pill(p === "has", T.teal), padding: "4px 10px", fontSize: 12.5 }}>HAS</button>
              <button onClick={() => setPick({ ...pick, [k + c]: "does" })} style={{ ...pill(p === "does", T.green), padding: "4px 10px", fontSize: 12.5 }}>DOES</button>
            </div>
          );
        })}
      </div>
      {done ? (
        <div className="fh-two" style={{ marginTop: 12 }}>
          <CodeBlock title={`${t.cls}.java (the shape)`} code={`class ${t.cls} {\n${t.has.map((h) => `    String ${h};`).join("\n")}\n\n${t.does.map((d) => `    void ${d}() {\n        // the steps of ${d} go here\n    }`).join("\n")}\n}`} />
          <div style={{ fontSize: 14, color: T.slate, lineHeight: 1.65, alignSelf: "center" }}>
            What it <strong style={{ color: T.teal }}>HAS</strong> becomes <strong>fields</strong> (variables inside the class).<br />
            What it <strong style={{ color: T.green }}>DOES</strong> becomes <strong>methods</strong> (actions, with <code>()</code>).
          </div>
        </div>
      ) : <div style={{ fontSize: 13, color: T.muted, marginTop: 8 }}>Sort all six to see the Java class it turns into.</div>}
    </div>
  );
}

// ── C contrast: struct vs class ──
const C_CODE = `#include <stdio.h>

struct Student {
    char name[20];
    char dept[10];
};

/* the action lives OUTSIDE */
void introduce(struct Student s) {
    printf("Hi, I am %s from %s\\n",
           s.name, s.dept);
}

int main() {
    struct Student a = {"Asha", "CSE"};
    introduce(a);
    return 0;
}`;
const J_CODE = `class Student {
    String name;
    String dept;

    // the action lives INSIDE
    void introduce() {
        System.out.println("Hi, I am "
            + name + " from " + dept);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        a.name = "Asha";
        a.dept = "CSE";
        a.introduce();
    }
}`;

// ── Exercises ──
const TWO = `class Student {
    String name;
    String dept;

    void introduce() {
        System.out.println("Hi, I am " + name + " from " + dept);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        a.name = "Asha";
        a.dept = "CSE";

        Student b = new Student();
        b.name = "Ravi";
        b.dept = "ECE";

        a.introduce();
        b.introduce();
    }
}`;

const PREDICT = `class Student {
    String name;
    String dept;

    void introduce() {
        System.out.println("Hi, I am " + name + " from " + dept);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        a.name = "Asha";
        a.dept = "CSE";

        Student b = new Student();
        b.name = "Ravi";
        b.dept = "ECE";

        b.introduce();
        a.dept = "IT";
        a.introduce();
    }
}`;

const CLS = `class Student {
    String name;
    String dept;

    void introduce() {
        System.out.println("Hi, I am " + name + " from " + dept);
    }
}
`;

export const EXERCISES = {
  two: {
    id: "two", kind: "type", title: "One class, two students",
    task: <>Type this program, then press ▶ Run. One blueprint (<code>Student</code>), two objects (<code>a</code> and <code>b</code>).</>,
    show: TWO, typeLines: [1, 5, 12, 13, 20], solution: TWO,
    hints: ["Write class Student first: two fields, then the introduce() method.", "Then public class Main with main. Each object needs: Student x = new Student(); and two lines setting its fields.", "The + sign joins pieces of text together."],
    tests: [{ expect: "Hi, I am Asha from CSE\nHi, I am Ravi from ECE" }],
    requires: [{ re: /new\s+Student\s*\(\s*\)[\s\S]*new\s+Student\s*\(\s*\)/, msg: "Make two objects, each with new Student()." }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: who changed?",
    task: <>Don't run it in your head line by line too fast. <code>a.dept = "IT";</code> changes which object? Type exactly what Java prints.</>,
    code: PREDICT, solution: "Hi, I am Ravi from ECE\nHi, I am Asha from IT",
    hints: ["b introduces first.", "Changing a.dept touches only the object a points to. b is a different object."],
  },
  fixNew: {
    id: "fixNew", kind: "fix", title: "Bug: a variable with no object",
    task: <>It should print <code>Hi, I am Meena from MECH</code>. javac complains about <code>m</code>. What is missing?</>,
    starter: `${CLS}
public class Main {
    public static void main(String[] args) {
        Student m;
        m.name = "Meena";
        m.dept = "MECH";
        m.introduce();
    }
}`,
    solution: `${CLS}
public class Main {
    public static void main(String[] args) {
        Student m = new Student();
        m.name = "Meena";
        m.dept = "MECH";
        m.introduce();
    }
}`,
    hints: ["Student m; makes a variable (a label on the stack), but no object in the heap.", "Only new Student() builds an object. Write: Student m = new Student();"],
    tests: [{ expect: "Hi, I am Meena from MECH" }],
    requires: [{ re: /new\s+Student\s*\(\s*\)/, msg: "Build the object with new Student()." }],
  },
  myClass: {
    id: "myClass", kind: "make", title: "Your own class",
    task: <>Pick a real thing: a phone, a movie, a cricket player, a food order. Write a class for it with <strong>at least two</strong> <code>String</code> fields and <strong>one method</strong> that prints them. In <code>main</code>, make <strong>two objects</strong> with different values and call the method on both.</>,
    starter: `class Phone {
    // fields here

    // a method here
}

public class Main {
    public static void main(String[] args) {
        // two objects here
    }
}`,
    solution: `class Phone {
    String brand;
    String owner;

    void show() {
        System.out.println(owner + "'s phone is a " + brand);
    }
}

public class Main {
    public static void main(String[] args) {
        Phone p = new Phone();
        p.brand = "Redmi";
        p.owner = "Priya";

        Phone q = new Phone();
        q.brand = "iPhone";
        q.owner = "Karthik";

        p.show();
        q.show();
    }
}`,
    hints: ["Fields look like: String brand;", "A method looks like: void show() { System.out.println(...); }", "In main: Phone p = new Phone(); p.brand = \"Redmi\"; … then p.show();"],
    requires: [
      { re: /\bclass\s+(?!Main\b)[A-Z]\w*\s*\{[\s\S]*String\s+\w+\s*;[\s\S]*String\s+\w+\s*;/, msg: "Your class (not Main) needs at least two String fields, like String brand;" },
      { re: /void\s+\w+\s*\(\s*\)\s*\{/, msg: "Add a method inside your class, like void show() { … }" },
      { re: /new\s+([A-Z]\w*)\s*\(\s*\)[\s\S]*new\s+\1\s*\(\s*\)/, msg: "Make two objects of your class with new." },
    ],
    tests: [{
      check: (out) => {
        const l = out.replace(/\r/g, "").split("\n").map((s) => s.trim()).filter(Boolean);
        if (l.length < 2) return "Call the method on both objects, so at least two lines print.";
        if (l[0] === l[1]) return "Both lines are the same. Give the two objects different values.";
        if (/null/.test(out)) return "Something printed null: a field was never given a value.";
        return null;
      },
    }],
    success: "Your first blueprint, and two real things built from it.",
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY OBJECTS?", title: "60 students, 4 details each",
    blocks: [
      <P>Your class teacher wants a program that remembers every student's name and department. With only what you know so far, every detail is its own loose variable. Watch what happens as the class grows:</P>,
      <LooseVsBlueprint />,
      <KeyIdea>Real things come as bundles: a student <em>has</em> a name, a dept, a phone. Java lets you describe the bundle once (a <strong>class</strong>) and make as many as you need (<strong>objects</strong>).</KeyIdea>,
    ],
  },
  {
    label: "Blueprint vs Thing", kicker: "THE BIG IDEA", title: "A class is the plan. An object is the thing.",
    blocks: [
      <P>An architect draws one plan for a flat; the builder builds a hundred flats from it. Every flat has the same rooms, but different families, different curtains. The plan is the <strong>class</strong>; each flat is an <strong>object</strong>. Sort these:</P>,
      <ClassOrObject />,
      <P>Now build some. Every press of the blue button runs <code>new Student()</code>: Java copies the blueprint into the <strong>heap</strong> (the memory area from Lesson 2.3) and puts a label (a <strong>reference</strong>) on the stack that points to it.</P>,
      <Stamper />,
      <KeyIdea>One class, many objects. Each object has its own copy of the fields, so changing Asha never changes Ravi. <code>new</code> is the word that actually builds one.</KeyIdea>,
    ],
  },
  {
    label: "Has & Does", kicker: "PROPERTIES AND ACTIONS", title: "What it has, what it does",
    blocks: [
      <P>Every real object has two kinds of things: what it <strong>has</strong> (properties) and what it <strong>does</strong> (actions). Sort each one:</P>,
      <HasDoes />,
      <P>C, which you used last semester, can bundle the <em>data</em> in a <code>struct</code>, but the actions stay outside as separate functions. A Java class keeps both together:</P>,
      <div className="fh-two"><CodeBlock title="C: struct + separate function" code={C_CODE} /><CodeBlock title="Java: one class" code={J_CODE} /></div>,
      <Note color={T.blue} icon="ℹ️">Remember <code>static</code> on main in Lesson 2.1? <code>introduce()</code> has no <code>static</code>: it belongs to each object, so you call it on one: <code>a.introduce()</code>. For now every field is a <code>String</code>; Module 4 brings numbers and the other types.</Note>,
      <KeyIdea>Properties become <strong>fields</strong>. Actions become <strong>methods</strong>. The dot reaches inside one object: <code>a.name</code>, <code>a.introduce()</code>.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Your first class and objects",
    blocks: [
      <P>Everything from the widgets, in real Java: a class, two objects built with <code>new</code>, fields set with the dot, a method called on each.</P>,
      E.two,
      E.predict,
      E.fixNew,
      <P>Your turn, from a blank blueprint:</P>,
      E.myClass,
      <KeyIdea>That is the whole idea of object-oriented programming in miniature. Next: the four big ideas (pillars) built on top of it, shown with things you use every day.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which is an OBJECT, not a class?", options: ["Car", "Student", "Asha, roll no. 21, CSE-A", "BankAccount"], answer: 2, explain: "Car, Student and BankAccount describe a kind of thing. Asha is one real student with real values: an object." },
  { q: "You write class Student { … } but never write new Student(). How many Student objects exist?", options: ["0", "1", "60", "As many as there are fields"], answer: 0, explain: "A class is only the plan. No new, no object, just like a building plan with no flats built yet." },
  { q: "A bank account's balance and its withdraw action become, in Java…", options: ["Both fields", "Both methods", "balance → field, withdraw → method", "balance → method, withdraw → field"], answer: 2, explain: "What it HAS becomes a field; what it DOES becomes a method." },
  { q: "a and b are two Student objects. After a.dept = \"IT\"; what is b.dept?", options: ["\"IT\"", "Whatever b.dept was before", "null", "A compile error"], answer: 1, explain: "Each object has its own copy of the fields. Changing a's dept doesn't touch b." },
];

export default function Unit3_1(props) {
  return (
    <LessonShell {...props} unitId="Unit3_1" crumb="MODULE 3 › LESSON 3.1" title="Blueprint vs Thing"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 3.2 — The Four Pillars in Real Life", text: "An ATM that guards your balance, a car that hides its engine, a family of animals that each speak differently. Four big OOP words, all things you already use." }} />
  );
}
