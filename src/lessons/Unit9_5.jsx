import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };

// ── The Need: a checkout that accepts anything that can pay ──
const METHODS = [
  { cls: "Upi", impl: true, line: (a) => `Paid ${a} by UPI` },
  { cls: "Card", impl: true, line: (a) => `Paid ${a} by card` },
  { cls: "Cash", impl: true, line: (a) => `Paid ${a} in cash` },
  { cls: "Coupon", impl: false, line: () => "" },
];
function Checkout() {
  const [amt, setAmt] = useState(250);
  const [log, setLog] = useState([]);
  const pay = (m) => setLog([m.impl ? { ok: true, t: `checkout(new ${m.cls}()) → ${m.line(amt)}` } : { ok: false, t: `checkout(new Coupon()) → compile error: Coupon is not a Payable` }, ...log].slice(0, 5));
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ ...pre, flex: "1 1 270px", margin: 0 }}>{`interface Payable {
    void pay(int amount);
}

class Shop {
    static void checkout(Payable p) {
        p.pay(${amt});
    }
}`}</div>
        <div style={{ flex: "1 1 240px" }}>
          <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", marginBottom: 8 }}>
            <span style={{ fontSize: 13 }}>bill ₹</span>
            {[250, 999, 40].map((v) => <button key={v} onClick={() => setAmt(v)} style={{ ...pill(amt === v, T.amber), fontFamily: CODE_FONT }}>{v}</button>)}
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {METHODS.map((m) => (
              <button key={m.cls} onClick={() => pay(m)} style={{ border: `2px ${m.impl ? "solid" : "dashed"} ${m.impl ? T.teal : T.red}`, background: T.card, borderRadius: 10, padding: "6px 10px", cursor: "pointer", fontFamily: CODE_FONT, fontSize: 13, textAlign: "left" }}>
                <div style={{ fontWeight: 700 }}>{m.cls}</div>
                <div style={{ fontSize: 11, color: m.impl ? T.teal : T.red }}>{m.impl ? "implements Payable" : "no pay()"}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", marginTop: 10, minHeight: 40 }}>
        {log.length ? log.map((l, i) => <div key={i} style={{ color: l.ok ? T.termText : T.termErr, opacity: i ? 0.65 : 1 }}>{l.t}</div>) : "Hand the checkout a payment method."}
      </div>
    </div>
  );
}

// ── Anatomy: hover each part ──
const PARTS = [
  ["interface Payable {", "interface instead of class. It's a list of promises, with no objects of its own."],
  ["    int LIMIT = 100000;", "Any field is automatically public static final: a shared constant."],
  ["    void pay(int amount);", "Automatically public abstract: no body, just the signature."],
  ["}", ""],
  ["", ""],
  ["class Upi implements Payable {", "implements, not extends. Upi signs the contract and must keep every promise in it."],
  ["    public void pay(int amount) {", "Must be public: the interface's method is public, and you can't make it less visible."],
  ["        System.out.println(\"Paid \" + amount + \" by UPI\");", ""],
  ["    }", ""],
  ["}", ""],
];
function Anatomy() {
  const [h, setH] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ ...pre, whiteSpace: "normal", padding: 6 }}>
        {PARTS.map(([code, tip], i) => (
          <div key={i} onMouseEnter={() => tip && setH(i)} onClick={() => tip && setH(i)} style={{ whiteSpace: "pre", padding: "1px 6px", borderRadius: 6, cursor: tip ? "pointer" : "default", background: h === i && tip ? tint(T.blue, "18") : "transparent", borderLeft: `3px solid ${tip ? (h === i ? T.blue : T.border) : "transparent"}`, minHeight: 20 }}>{code}</div>
        ))}
      </div>
      <div style={{ fontSize: 14, color: T.blue, minHeight: 22 }}>{PARTS[h][1]}</div>
      <div style={{ fontSize: 12.5, color: T.muted }}>Hover or tap a marked line.</div>
    </div>
  );
}

// ── Many interfaces at once ──
const CAPS = {
  Camera: { m: "void click();", out: "Photo taken" },
  MusicPlayer: { m: "void play();", out: "Playing song" },
  Gps: { m: "void locate();", out: "You are in Chennai" },
};
function Many() {
  const [on, setOn] = useState({ Camera: true, MusicPlayer: true, Gps: false });
  const list = Object.keys(CAPS).filter((k) => on[k]);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {Object.keys(CAPS).map((k) => <button key={k} onClick={() => setOn({ ...on, [k]: !on[k] })} style={{ ...pill(on[k], T.teal), fontFamily: CODE_FONT }}>{on[k] ? "✓ " : "+ "}{k}</button>)}
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div style={{ ...pre, flex: "1 1 300px" }}>{`class Phone${list.length ? " implements " + list.join(", ") : ""} {
${list.map((k) => `    public ${CAPS[k].m.replace(";", " {")}\n        System.out.println("${CAPS[k].out}");\n    }`).join("\n\n") || "    // a plain phone"}
}`}</div>
        <div style={{ flex: "0 1 200px", marginTop: 8, background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", alignSelf: "flex-start" }}>
          {list.length ? list.map((k) => <div key={k}>{CAPS[k].out}</div>) : "Calls only"}
        </div>
      </div>
      <div style={{ fontSize: 14, color: T.slate }}>Remember the diamond from Lesson 9.3? Interfaces have no method bodies to clash, so a class may implement as many as it likes. It can even <code>extends</code> one class AND <code>implements</code> several: <code>class Phone extends Device implements Camera, Gps</code>.</div>
    </div>
  );
}

// ── Abstract class vs interface sort ──
const ROWS = [
  ["Keyword to use it: extends", "a"], ["Keyword to use it: implements", "b"],
  ["A class can have only one of these as parent", "a"], ["A class can have many of these", "b"],
  ["Can have constructors", "a"], ["No constructors", "b"],
  ["Fields can be ordinary instance variables", "a"], ["Fields are always public static final constants", "b"],
  ["Can mix abstract and normal methods freely", "a"], ["Methods are public abstract unless marked default or static", "b"],
  ["Best for: closely related classes sharing code (Shape)", "a"], ["Best for: unrelated classes sharing an ability (Payable)", "b"],
];
function Sort() {
  const [pick, setPick] = useState({});
  const left = ROWS.filter(([t, a]) => pick[t] !== a);
  const placed = (s) => ROWS.filter(([t, a]) => a === s && pick[t] === a).map(([t]) => t);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      {left.map(([t, a]) => (
        <div key={t} style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${pick[t] ? T.red : T.border}`, borderRadius: 10, padding: "6px 10px", marginBottom: 6, background: T.card }}>
          <span style={{ flex: "1 1 240px", fontSize: 14 }}>{t}</span>
          <button onClick={() => setPick({ ...pick, [t]: "a" })} style={pill(false, T.purple)}>← Abstract class</button>
          <button onClick={() => setPick({ ...pick, [t]: "b" })} style={pill(false, T.teal)}>Interface →</button>
          {pick[t] && <span style={{ fontSize: 12.5, color: T.red }}>Not that one</span>}
        </div>
      ))}
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 8, fontSize: 14 }}>
        <thead><tr>{["Abstract class", "Interface"].map((h, i) => <th key={h} style={{ textAlign: "left", padding: "8px 10px", background: tint(i ? T.teal : T.purple, "14"), color: i ? T.teal : T.purple, border: `1px solid ${T.border}` }}>{h}</th>)}</tr></thead>
        <tbody>
          {Array.from({ length: ROWS.length / 2 }).map((_, r) => (
            <tr key={r}>{["a", "b"].map((s) => <td key={s} style={{ padding: "7px 10px", border: `1px solid ${T.border}`, color: T.slate, background: T.card, height: 22 }}>{placed(s)[r] || ""}</td>)}</tr>
          ))}
        </tbody>
      </table>
      {left.length === 0 && <div style={{ fontSize: 14, color: T.green, marginTop: 6 }}>Complete. That table is a full exam answer.</div>}
    </div>
  );
}

// ── Exercises ──
const PAY = `interface Payable {
    void pay(int amount);
}

class Upi implements Payable {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " by UPI");
    }
}

class Card implements Payable {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " by card");
    }
}

public class Main {
    public static void main(String[] args) {
        Payable a = new Upi();
        Payable b = new Card();
        a.pay(250);
        b.pay(999);
    }
}`;

const MANY = `interface Camera {
    void click();
}

interface MusicPlayer {
    void play();
}

class Phone implements Camera, MusicPlayer {
    public void click() {
        System.out.println("Photo taken");
    }

    public void play() {
        System.out.println("Playing song");
    }
}

public class Main {
    public static void main(String[] args) {
        Phone p = new Phone();
        p.play();
        p.click();
        Camera c = p;
        c.click();
    }
}`;

export const EXERCISES = {
  pay: {
    id: "pay", kind: "type", title: "A Payable contract",
    task: <><strong>The question:</strong> a shop takes payment by UPI or by card. Both promise one thing, <code>pay(amount)</code>, through a <code>Payable</code> interface. Type the interface's method, an <code>implements</code> line, its <code>public</code> method header and the <code>Main</code> header.</>,
    show: PAY, typeLines: [2, 5, 6, 17], solution: PAY,
    hints: ["void pay(int amount);", "class Upi implements Payable {", "public void pay(int amount) {", "public class Main {"],
    tests: [{ expect: "Paid 250 by UPI\nPaid 999 by card" }],
    requires: [{ re: /interface\s+Payable/, msg: "Declare interface Payable." }, { re: /class\s+Upi\s+implements\s+Payable/, msg: "Write class Upi implements Payable {" }],
  },
  many: {
    id: "many", kind: "predict", title: "Predict: one phone, two contracts",
    task: <><strong>The question:</strong> Phone implements two interfaces, Camera and MusicPlayer. <code>main</code> plays a song, takes a photo, then takes a photo again through a <code>Camera</code> variable. Watch the order of the calls: what are the three lines?</>,
    code: MANY, solution: "Playing song\nPhoto taken\nPhoto taken",
    hints: ["p.play() first, then p.click().", "Camera c = p; points at the same phone, so c.click() is Phone's click()."],
  },
  fixFan: {
    id: "fixFan", kind: "fix", title: "Bug: the switch that won't compile",
    task: <><strong>The question:</strong> a fan can be switched on and off through a <code>Switchable</code> interface. It should print <code>Fan on</code> then <code>Fan off</code>. Two bugs: one keyword, one missing word.</>,
    starter: `interface Switchable {
    void on();
    void off();
}

class Fan extends Switchable {
    void on() {
        System.out.println("Fan on");
    }

    void off() {
        System.out.println("Fan off");
    }
}

public class Main {
    public static void main(String[] args) {
        Fan f = new Fan();
        f.on();
        f.off();
    }
}`,
    solution: `interface Switchable {
    void on();
    void off();
}

class Fan implements Switchable {
    public void on() {
        System.out.println("Fan on");
    }

    public void off() {
        System.out.println("Fan off");
    }
}

public class Main {
    public static void main(String[] args) {
        Fan f = new Fan();
        f.on();
        f.off();
    }
}`,
    hints: ["A class implements an interface; it doesn't extend it.", "'Cannot reduce the visibility of the inherited method': interface methods are public, so write public void on() and public void off()."],
    tests: [{ expect: "Fan on\nFan off" }],
    requires: [{ re: /class\s+Fan\s+implements\s+Switchable/, msg: "Write class Fan implements Switchable {" }],
  },
  shape: {
    id: "shape", kind: "make", title: "Make: two shapes, one interface",
    task: <><strong>The question:</strong> two shapes promise the same thing, <code>area()</code>, through one interface: print the area of a square and of a rectangle. Write <code>interface Shape</code> with <code>int area();</code>, then <code>Square</code> (side 3) and <code>Rect</code> (4 by 5) that implement it. Expected: <code>9</code> then <code>20</code>.</>,
    starter: `// interface Shape here

// class Square implements Shape (side = 3)

// class Rect implements Shape (4 by 5)

public class Main {
    public static void main(String[] args) {
        Shape a = new Square();
        Shape b = new Rect();
        System.out.println(a.area());
        System.out.println(b.area());
    }
}`,
    solution: `interface Shape {
    int area();
}

class Square implements Shape {
    int side = 3;

    public int area() {
        return side * side;
    }
}

class Rect implements Shape {
    int w = 4;
    int h = 5;

    public int area() {
        return w * h;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape a = new Square();
        Shape b = new Rect();
        System.out.println(a.area());
        System.out.println(b.area());
    }
}`,
    hints: ["interface Shape { int area(); }", "class Square implements Shape { int side = 3; public int area() { return side * side; } }", "Don't forget public on area()."],
    tests: [{ expect: "9\n20" }],
    requires: [{ re: /interface\s+Shape/, msg: "Declare interface Shape." }, { re: /implements\s+Shape/, msg: "The shapes should implement Shape." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY INTERFACES?", title: "The checkout doesn't care how you pay",
    blocks: [
      <P>UPI, a card and cash have nothing in common except one ability: they can <em>pay</em>. They aren't one family, so <code>extends</code> doesn't fit. Hand each one to the checkout:</P>,
      <Checkout />,
      <Note color={T.purple} icon="🔌">Like a USB-C port: the laptop doesn't care whether you plug in a charger, a phone or a pen drive, only that it has the right plug. The interface is the shape of the plug.</Note>,
      <KeyIdea>An <strong>interface</strong> is a contract: a list of methods. Any class that <code>implements</code> it promises to have them, so code can accept "anything Payable".</KeyIdea>,
    ],
  },
  {
    label: "Anatomy", kicker: "interface · implements", title: "Writing and signing a contract",
    blocks: [
      <P>An interface looks like a class with only method headers. Explore each line:</P>,
      <Anatomy />,
      <Note color={T.blue} icon="🆕">Since Java 8 an interface may also have <code>default</code> methods (with a body) and <code>static</code> methods. You'll mostly write plain abstract ones.</Note>,
      <KeyIdea>Interface methods are <code>public abstract</code>; fields are <code>public static final</code>. Implementing methods must be <code>public</code>.</KeyIdea>,
    ],
  },
  {
    label: "Many", kicker: "MULTIPLE INHERITANCE, SOLVED", title: "One class, many contracts",
    blocks: [
      <P>A phone is a camera, a music player and a GPS. Add or remove abilities:</P>,
      <Many />,
      <KeyIdea>One parent class, but any number of interfaces. That's how Java gets multiple inheritance without the diamond problem.</KeyIdea>,
    ],
  },
  {
    label: "Compare", kicker: "ABSTRACT CLASS VS INTERFACE", title: "Which tool when?",
    blocks: [
      <P>The course plan asks you to compare the two. Sort each statement into the right column:</P>,
      <Sort />,
      <KeyIdea>Related classes sharing code → abstract class. Unrelated classes sharing an ability → interface.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Write and implement interfaces",
    blocks: [
      <P>Type a payment contract, predict a two-interface phone, fix a fan, then design a Shape interface yourself.</P>,
      E.pay,
      E.many,
      E.fixFan,
      E.shape,
      <KeyIdea>You now have every tool of syllabus Unit II. Lesson 9.6 puts them together: abstract Person, Student, Staff and a Payable contract.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which keyword does a class use with an interface?", options: ["extends", "implements", "inherits", "interface"], answer: 1, explain: "class Upi implements Payable. (One interface can extend another interface, though.)" },
  { q: "A field declared in an interface is automatically…", options: ["private", "an instance variable", "public static final", "abstract"], answer: 2, explain: "Interface fields are constants shared by everyone." },
  { q: "Fan implements Switchable and writes void on() { } (no public). Result?", options: ["Compiles fine", "Compile error: cannot reduce the visibility", "Runtime error", "on() becomes private"], answer: 1, explain: "Interface methods are public; the implementation can't be less visible." },
  { q: "Which is legal Java?", options: ["class A extends B, C", "class A implements B, C", "interface A implements B", "class A implements B extends C"], answer: 1, explain: "Many interfaces are fine. extends (one class) must come before implements." },
];

export default function Unit9_5(props) {
  return (
    <LessonShell {...props} unitId="Unit9_5" crumb="MODULE 9 › LESSON 9.5" title="Interfaces: Sign the Contract"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 9.6 — Capstone: College People", text: "Abstract Person, Student and Staff, a Payable contract, and one loop that greets everyone." }} />
  );
}
