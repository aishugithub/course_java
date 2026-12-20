import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };

// ── Family-tree diagram (boxes placed on a small grid, arrows child → parent) ──
function Tree({ nodes, edges, bad }) {
  const W = 360, H = 200, bw = 96, bh = 34;
  const pos = (n) => ({ x: n.x * W, y: n.y * H });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: 380, height: "auto", display: "block" }}>
      <defs>
        <marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill={T.slate} /></marker>
        <marker id="ahr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill={T.red} /></marker>
      </defs>
      {edges.map(([c, p], i) => {
        const a = pos(nodes[c]), b = pos(nodes[p]);
        const red = bad && bad.includes(i);
        return <line key={i} x1={a.x} y1={a.y - bh / 2} x2={b.x} y2={b.y + bh / 2 + 2} stroke={red ? T.red : T.slate} strokeWidth="2" strokeDasharray={red ? "5 4" : "0"} markerEnd={red ? "url(#ahr)" : "url(#ah)"} />;
      })}
      {Object.entries(nodes).map(([k, n]) => {
        const p = pos(n);
        return (
          <g key={k}>
            <rect x={p.x - bw / 2} y={p.y - bh / 2} width={bw} height={bh} rx="8" fill={n.iface ? tint(T.teal, "18") : T.card} stroke={n.iface ? T.teal : T.purple} strokeWidth="2" strokeDasharray={n.iface ? "4 3" : "0"} />
            <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="13" fontFamily="ui-monospace, Consolas, monospace" fill={T.navy}>{k}</text>
          </g>
        );
      })}
    </svg>
  );
}

const TYPES = {
  single: {
    name: "Single", ok: true,
    nodes: { Person: { x: 0.5, y: 0.22 }, Student: { x: 0.5, y: 0.78 } }, edges: [["Student", "Person"]],
    code: `class Person { }\nclass Student extends Person { }`,
    say: "One parent, one child. The simplest family.",
  },
  multi: {
    name: "Multilevel", ok: true,
    nodes: { Vehicle: { x: 0.5, y: 0.13 }, Car: { x: 0.5, y: 0.5 }, ECar: { x: 0.5, y: 0.87 } }, edges: [["Car", "Vehicle"], ["ECar", "Car"]],
    code: `class Vehicle { }\nclass Car extends Vehicle { }\nclass ECar extends Car { }`,
    say: "A chain: grandparent → parent → child. ECar gets everything from Car AND Vehicle.",
  },
  hier: {
    name: "Hierarchical", ok: true,
    nodes: { Person: { x: 0.5, y: 0.22 }, Student: { x: 0.2, y: 0.78 }, Staff: { x: 0.8, y: 0.78 } }, edges: [["Student", "Person"], ["Staff", "Person"]],
    code: `class Person { }\nclass Student extends Person { }\nclass Staff extends Person { }`,
    say: "One parent, many children. Student and Staff are siblings: both get Person's members, but not each other's.",
  },
  multiple: {
    name: "Multiple", ok: false,
    nodes: { Camera: { x: 0.2, y: 0.22 }, Music: { x: 0.8, y: 0.22 }, Phone: { x: 0.5, y: 0.78 } }, edges: [["Phone", "Camera"], ["Phone", "Music"]], bad: [0, 1],
    code: `class Phone extends Camera, Music { }   // ✗ compile error`,
    say: "One child, two parent CLASSES. Java does not allow this with classes. It does allow it with interfaces (Lesson 9.5).",
  },
  hybrid: {
    name: "Hybrid", ok: false,
    nodes: { A: { x: 0.5, y: 0.13 }, B: { x: 0.2, y: 0.5 }, C: { x: 0.8, y: 0.5 }, D: { x: 0.5, y: 0.87 } }, edges: [["B", "A"], ["C", "A"], ["D", "B"], ["D", "C"]], bad: [2, 3],
    code: `class B extends A { }\nclass C extends A { }\nclass D extends B, C { }   // ✗ the multiple part fails`,
    say: "A mix of two or more types. Any part that needs multiple class parents is not allowed in Java; build that part with interfaces.",
  },
};
function Types() {
  const [k, setK] = useState("single");
  const t = TYPES[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        {Object.entries(TYPES).map(([key, v]) => <button key={key} onClick={() => setK(key)} style={pill(k === key, v.ok ? T.blue : T.red)}>{v.name}{v.ok ? "" : " ✗"}</button>)}
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ flex: "1 1 260px", border: `1px solid ${T.border}`, borderRadius: 12, background: T.surface, padding: 6 }}><Tree nodes={t.nodes} edges={t.edges} bad={t.bad} /></div>
        <div style={{ flex: "1 1 260px" }}>
          <div style={pre}>{t.code}</div>
          <div style={{ fontSize: 14, color: t.ok ? T.slate : T.red }}>{t.say}</div>
        </div>
      </div>
      <div style={{ fontSize: 12.5, color: T.muted, marginTop: 6 }}>Arrows point from child to parent: "extends".</div>
    </div>
  );
}

// ── Diamond problem ──
function Diamond() {
  const [pick, setPick] = useState(null);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ ...pre, flex: "1 1 280px", margin: 0 }}>{`class Camera {
    void click() { System.out.println("Photo taken"); }
}
class Music {
    void click() { System.out.println("Song paused"); }
}
class Phone extends Camera, Music { }   // imagine

new Phone().click();   // ???`}</div>
        <div style={{ flex: "1 1 220px" }}>
          <div style={{ fontSize: 14, marginBottom: 6 }}>You're the JVM. Which click() runs?</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {["Photo taken", "Song paused", "Both"].map((o) => <button key={o} onClick={() => setPick(o)} style={pill(pick === o, T.amber)}>{o}</button>)}
          </div>
          {pick && <div style={{ fontSize: 14, color: T.red, marginTop: 8 }}>There is no right answer, and that's the problem. "{pick}" is as good a guess as any other. To avoid this ambiguity (the <strong>diamond problem</strong>), Java allows only ONE parent class.</div>}
        </div>
      </div>
      <Note color={T.orange} icon="🔁">C++ allows multiple class parents and needs extra rules (virtual inheritance) to sort out this mess. Java's designers kept it simple: one parent class, but as many interfaces as you like.</Note>
    </div>
  );
}

// ── Method lookup: walking up the chain ──
const CHAIN = [
  { cls: "ECar", methods: ["charge()"] },
  { cls: "Car", methods: ["drive()", "honk()"] },
  { cls: "Vehicle", methods: ["start()", "honk()"] },
];
function Lookup() {
  const [m, setM] = useState(null);
  const [step, setStep] = useState(0);
  const foundAt = m ? CHAIN.findIndex((c) => c.methods.includes(m)) : -1;
  const end = foundAt === -1 ? CHAIN.length : foundAt;
  const call = (x) => { setM(x); setStep(0); };
  const done = m && step >= end;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ fontSize: 14, marginBottom: 6 }}><code>ECar e = new ECar();</code> Call a method:</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {["charge()", "drive()", "start()", "honk()", "fly()"].map((x) => <button key={x} onClick={() => call(x)} style={{ ...pill(m === x, T.blue), fontFamily: CODE_FONT }}>e.{x}</button>)}
      </div>
      <div style={{ display: "flex", flexDirection: "column-reverse", gap: 6, maxWidth: 360 }}>
        {CHAIN.map((c, i) => {
          const looking = m && i === Math.min(step, CHAIN.length - 1) && !done;
          const hit = m && done && i === foundAt;
          const passed = m && i < step && i !== foundAt;
          return (
            <div key={c.cls} style={{ border: `2px solid ${hit ? T.green : looking ? T.amber : T.border}`, borderRadius: 10, padding: "6px 12px", background: hit ? tint(T.green, "10") : looking ? tint(T.amber, "14") : T.card, opacity: passed ? 0.55 : 1 }}>
              <span style={{ fontFamily: CODE_FONT, fontWeight: 700 }}>{c.cls}</span>{i ? "" : " (the object's class)"}
              <div style={{ fontFamily: CODE_FONT, fontSize: 13, color: T.slate }}>{c.methods.join("  ")}</div>
            </div>
          );
        })}
      </div>
      {m && (
        <div style={{ marginTop: 8, display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          {!done && <button onClick={() => setStep(step + 1)} style={btnStyle()}>Not here, go up ▲</button>}
          <span style={{ fontSize: 14, color: done ? (foundAt === -1 ? T.red : T.green) : T.slate }}>
            {!done ? `Is ${m} in ${CHAIN[step].cls}?` : foundAt === -1 ? `Not found anywhere up the chain: compile error "The method ${m} is undefined for the type ECar".` : foundAt === 0 ? `Found in ECar itself.` : `Found in ${CHAIN[foundAt].cls}.${m === "honk()" ? " Car's honk() overrides Vehicle's, so Vehicle's is never reached." : ""}`}
          </span>
        </div>
      )}
    </div>
  );
}

// ── Exercises ──
const MULTI = `class Vehicle {
    void start() {
        System.out.println("Engine on");
    }
}

class Car extends Vehicle {
    void drive() {
        System.out.println("Driving");
    }
}

class ECar extends Car {
    void charge() {
        System.out.println("Charging");
    }
}

public class Main {
    public static void main(String[] args) {
        ECar e = new ECar();
        e.start();
        e.drive();
        e.charge();
    }
}`;

const HIER = `class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    void hello() {
        System.out.println("Hello, " + name);
    }
}

class Student extends Person {
    Student(String name) {
        super(name);
    }

    void study() {
        System.out.println(name + " is studying");
    }
}

class Staff extends Person {
    Staff(String name) {
        super(name);
    }

    void teach() {
        System.out.println(name + " is teaching");
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Asha");
        Staff t = new Staff("Meena");
        s.hello();
        t.hello();
        s.study();
        t.teach();
    }
}`;

export const EXERCISES = {
  multi: {
    id: "multi", kind: "type", title: "Multilevel: three generations",
    task: <><strong>The question:</strong> an electric car is a car, and a car is a vehicle (multilevel inheritance): make an <code>ECar</code> start, drive and charge. Type both <code>extends</code> lines, a <code>println</code> and the calls. <code>e</code> reaches methods two levels up.</>,
    show: MULTI, typeLines: [3, 7, 13, 22], solution: MULTI,
    hints: ["System.out.println(\"Engine on\");", "class Car extends Vehicle {", "class ECar extends Car {", "e.start();"],
    tests: [{ expect: "Engine on\nDriving\nCharging" }],
    requires: [{ re: /class\s+Car\s+extends\s+Vehicle/, msg: "Car should extend Vehicle." }, { re: /class\s+ECar\s+extends\s+Car/, msg: "ECar should extend Car." }],
  },
  hier: {
    id: "hier", kind: "predict", title: "Predict: siblings",
    task: <><strong>The question:</strong> Person → Student and Person → Staff (the course plan's example): two children share one parent. A student and a staff member each say hello, then do their own job. Predict all four lines.</>,
    code: HIER, solution: "Hello, Asha\nHello, Meena\nAsha is studying\nMeena is teaching",
    hints: ["Both children inherit hello() from Person.", "Each child also has its own method."],
  },
  fixMultiple: {
    id: "fixMultiple", kind: "fix", title: "Bug: two parents",
    task: <><strong>The question:</strong> a <code>Topper</code> is a student with a rank: print the topper's name and rank. Someone tried multiple inheritance. Make <code>Topper</code> extend <code>Student</code> only (Student already extends Person, so Topper still gets <code>name</code>). Expected: <code>Kavya</code> then <code>Rank 1</code>.</>,
    starter: `class Person {
    String name = "Kavya";
}

class Student extends Person {
    int rank = 1;
}

class Topper extends Student, Person {
    void show() {
        System.out.println(name);
        System.out.println("Rank " + rank);
    }
}

public class Main {
    public static void main(String[] args) {
        new Topper().show();
    }
}`,
    solution: `class Person {
    String name = "Kavya";
}

class Student extends Person {
    int rank = 1;
}

class Topper extends Student {
    void show() {
        System.out.println(name);
        System.out.println("Rank " + rank);
    }
}

public class Main {
    public static void main(String[] args) {
        new Topper().show();
    }
}`,
    hints: ["A class can extend only ONE class.", "Topper extends Student is enough: that's multilevel, and name comes down from Person."],
    tests: [{ expect: "Kavya\nRank 1" }],
    requires: [{ re: /class\s+Topper\s+extends\s+Student\s*\{/, msg: "Write class Topper extends Student {" }],
  },
  puppy: {
    id: "puppy", kind: "make", title: "Make: a multilevel pet",
    task: <><strong>The question:</strong> build a three-level family: Animal → Dog → Puppy, where a puppy can eat, bark and whimper. Write <code>Dog extends Animal</code> with <code>bark()</code> printing <code>Woof</code>, and <code>Puppy extends Dog</code> with <code>weep()</code> printing <code>Whimper</code>. Expected: <code>Eating</code>, <code>Woof</code>, <code>Whimper</code>.</>,
    starter: `class Animal {
    void eat() {
        System.out.println("Eating");
    }
}

// Dog and Puppy here

public class Main {
    public static void main(String[] args) {
        Puppy p = new Puppy();
        p.eat();
        p.bark();
        p.weep();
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

class Puppy extends Dog {
    void weep() {
        System.out.println("Whimper");
    }
}

public class Main {
    public static void main(String[] args) {
        Puppy p = new Puppy();
        p.eat();
        p.bark();
        p.weep();
    }
}`,
    hints: ["class Dog extends Animal { void bark() { System.out.println(\"Woof\"); } }", "class Puppy extends Dog { void weep() { System.out.println(\"Whimper\"); } }"],
    tests: [{ expect: "Eating\nWoof\nWhimper" }],
    requires: [{ re: /class\s+Puppy\s+extends\s+Dog/, msg: "Puppy should extend Dog (multilevel)." }, { re: /class\s+Dog\s+extends\s+Animal/, msg: "Dog should extend Animal." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Five Shapes", kicker: "TYPES OF INHERITANCE", title: "Every shape a family can take",
    blocks: [
      <P>Textbooks list five types of inheritance. Three work with Java classes; two need help. Tap each:</P>,
      <Types />,
      <KeyIdea>With classes, Java supports <strong>single, multilevel and hierarchical</strong>. <strong>Multiple</strong> (and the multiple part of hybrid) needs interfaces.</KeyIdea>,
    ],
  },
  {
    label: "Diamond", kicker: "WHY NOT MULTIPLE?", title: "The diamond problem",
    blocks: [
      <P>Suppose Java let a Phone extend both Camera and Music, and both had a <code>click()</code> method:</P>,
      <Diamond />,
      <KeyIdea>One parent class only. That rule removes the "which version?" question completely.</KeyIdea>,
    ],
  },
  {
    label: "Lookup", kicker: "SEE IT RUN", title: "Walking up the family tree",
    blocks: [
      <P>When you call a method, Java first looks in the object's own class, then its parent, then the grandparent, until it finds it. Try each call:</P>,
      <Lookup />,
      <KeyIdea>Search starts at the object's class and climbs. The first match wins, so a child's override hides the parent's version.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Multilevel and hierarchical",
    blocks: [
      <P>Type a three-generation chain, predict siblings, remove a second parent, then build a chain yourself.</P>,
      E.multi,
      E.hier,
      E.fixMultiple,
      E.puppy,
      <KeyIdea>Our Vehicle never really starts anything: what does a plain "vehicle" do? Lesson 9.4: abstract classes that can't be created, and final ones that can't be extended.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Vehicle → Car → ECar is which type?", options: ["Single", "Multilevel", "Hierarchical", "Multiple"], answer: 1, explain: "A chain of three or more generations is multilevel." },
  { q: "Person → Student and Person → Staff is which type?", options: ["Hierarchical", "Multilevel", "Multiple", "Hybrid"], answer: 0, explain: "One parent with several children is hierarchical." },
  { q: "Why doesn't Java allow class C extends A, B?", options: ["It's too slow", "To avoid ambiguity when both parents have the same method (diamond problem)", "Because C must be abstract", "It is allowed"], answer: 1, explain: "Two parents with the same method would leave Java guessing which one to run." },
  { q: "e.honk() where Car and Vehicle both define honk() and e is an ECar (ECar extends Car extends Vehicle). Which runs?", options: ["Vehicle's", "Car's", "Both", "Compile error"], answer: 1, explain: "The search climbs from ECar; Car is reached first, so its honk() wins." },
];

export default function Unit9_3(props) {
  return (
    <LessonShell {...props} unitId="Unit9_3" crumb="MODULE 9 › LESSON 9.3" title="Types of Inheritance"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 9.4 — Abstract Classes and final", text: "What is the area of a \"shape\"? abstract forces every child to answer, and final says no more changes." }} />
  );
}
