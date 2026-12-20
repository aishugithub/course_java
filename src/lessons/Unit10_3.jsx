import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };

// ── The Need: a ladder that grows with every new animal ──
const ANIMALS = ["Dog", "Cat", "Cow", "Duck"];
const SOUND = { Dog: "Woof", Cat: "Meow", Cow: "Moo", Duck: "Quack" };
function Need() {
  const [n, setN] = useState(2);
  const [mode, setMode] = useState("c");
  const list = ANIMALS.slice(0, n);
  const cCode = `// C: a type tag and a switch
switch (a.type) {
${list.map((x) => `    case ${x.toUpperCase()}: printf("${SOUND[x]}\\n"); break;`).join("\n")}
}`;
  const jCode = `// Java: each class knows its own sound
for (Animal a : zoo) {
    a.sound();
}`;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        <button onClick={() => setMode("c")} style={pill(mode === "c", T.orange)}>C way</button>
        <button onClick={() => setMode("j")} style={pill(mode === "j", T.green)}>Java way</button>
        <span style={{ width: 10 }} />
        <button disabled={n >= ANIMALS.length} onClick={() => setN(n + 1)} style={btnStyle(n >= ANIMALS.length ? T.muted : T.amber, T.navy, n >= ANIMALS.length)}>+ add a new animal</button>
        <button onClick={() => setN(2)} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0" }}>
        {list.map((x) => <span key={x} style={{ padding: "4px 10px", borderRadius: 999, background: tint(T.teal, "14"), color: T.teal, fontSize: 13 }}>{x}</span>)}
      </div>
      <div style={{ ...pre, borderLeft: `4px solid ${mode === "c" ? T.orange : T.green}` }}>{mode === "c" ? cCode : jCode}</div>
      <div style={{ fontSize: 14, color: mode === "c" ? T.orange : T.green }}>
        {mode === "c" ? `${n} animals, ${n} cases. Every new animal means editing this switch, and every other switch like it.` : `${n} animals, still 3 lines. A new animal is a new class with its own sound(); this loop never changes.`}
      </div>
    </div>
  );
}

// ── Reference type vs object type ──
const REFS = ["Animal", "Dog"];
const OBJS = ["Animal", "Dog", "Cat"];
function verdict(ref, obj, call) {
  if (ref === "Dog" && obj !== "Dog") return { err: `Type mismatch: cannot convert from ${obj} to Dog`, why: `A Dog variable can only point at a Dog. ${obj === "Animal" ? "Not every Animal is a Dog." : "A Cat is not a Dog."}` };
  if (call === "fetch()" && ref === "Animal") return { err: "The method fetch() is undefined for the type Animal", why: "The VARIABLE's type decides what you may call. Animal has no fetch(), even if the object is a Dog." };
  if (call === "fetch()") return { out: "Fetching the ball", why: "Dog variable, Dog object: Dog's own extra method is allowed." };
  const s = obj === "Animal" ? "Some sound" : SOUND[obj];
  return { out: s, why: obj === ref ? `${obj} object, ${obj}'s sound().` : `The variable says ${ref}, but the OBJECT is a ${obj}. The object's own sound() runs.` };
}
function RefObj() {
  const [ref, setRef] = useState("Animal");
  const [obj, setObj] = useState("Dog");
  const [call, setCall] = useState("sound()");
  const v = verdict(ref, obj, call);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", fontFamily: CODE_FONT, fontSize: 15 }}>
        <select value={ref} onChange={(e) => setRef(e.target.value)} style={{ fontFamily: CODE_FONT, fontSize: 14, padding: 4, borderRadius: 6, border: `1.5px solid ${T.blue}` }}>{REFS.map((r) => <option key={r}>{r}</option>)}</select>
        <span>a = new</span>
        <select value={obj} onChange={(e) => setObj(e.target.value)} style={{ fontFamily: CODE_FONT, fontSize: 14, padding: 4, borderRadius: 6, border: `1.5px solid ${T.purple}` }}>{OBJS.map((r) => <option key={r}>{r}</option>)}</select>
        <span>(); a.</span>
        <select value={call} onChange={(e) => setCall(e.target.value)} style={{ fontFamily: CODE_FONT, fontSize: 14, padding: 4, borderRadius: 6, border: `1.5px solid ${T.border}` }}><option>sound()</option><option>fetch()</option></select>
        <span>;</span>
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", margin: "14px 0" }}>
        <div style={{ border: `2px solid ${T.blue}`, borderRadius: 10, padding: "8px 12px", minWidth: 110 }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.blue }}>stack: variable</div>
          <div style={{ fontFamily: CODE_FONT }}>{ref} a</div>
        </div>
        <div style={{ fontSize: 22, color: v.err ? T.red : T.muted }}>{v.err && ref === "Dog" && obj !== "Dog" ? "✗" : "──▶"}</div>
        <div style={{ border: `2px solid ${T.purple}`, borderRadius: 10, padding: "8px 12px", minWidth: 120, background: tint(T.purple, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.purple }}>heap: object</div>
          <div style={{ fontFamily: CODE_FONT }}>{obj}</div>
        </div>
        <div style={{ background: T.termBg, color: v.err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", minWidth: 160 }}>{v.err || v.out || "(compile error above)"}</div>
      </div>
      <div style={{ fontSize: 14, color: v.err ? T.red : T.slate }}>{v.why}</div>
      <div style={{ fontSize: 12.5, color: T.muted, marginTop: 6 }}>Dog adds fetch(); Dog and Cat override sound().</div>
    </div>
  );
}

// ── Dynamic dispatch: one call, looked up at run time ──
const ZOO = ["Dog", "Cat", "Animal", "Cow"];
const DEF = { Animal: ["sound()"], Dog: ["sound()", "fetch()"], Cat: ["sound()"], Cow: [] };
function Dispatch() {
  const [i, setI] = useState(0);
  const obj = ZOO[i];
  const found = DEF[obj].includes("sound()") ? obj : "Animal";
  const out = ZOO.slice(0, i + 1).map((o) => (DEF[o].includes("sound()") && o !== "Animal" ? SOUND[o] : "Some sound"));
  const last = i === ZOO.length - 1;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ ...pre, marginTop: 0 }}>{`Animal[] zoo = { new Dog(), new Cat(), new Animal(), new Cow() };
for (Animal a : zoo) {
    a.sound();          // which sound()? decided now, at run time
}`}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {ZOO.map((z, j) => <span key={j} style={{ padding: "5px 11px", borderRadius: 8, fontFamily: CODE_FONT, fontSize: 13, border: `2px solid ${j === i ? T.amber : T.border}`, background: j === i ? tint(T.amber, "20") : T.card }}>zoo[{j}]: {z}</span>)}
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 220 }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.muted }}>JVM looks up sound(), starting at the object's class</div>
          {(obj === "Animal" ? ["Animal"] : [obj, "Animal"]).map((c) => (
            <div key={c} style={{ border: `2px solid ${c === found ? T.green : T.border}`, borderRadius: 8, padding: "5px 10px", fontFamily: CODE_FONT, fontSize: 13, background: c === found ? tint(T.green, "12") : T.card }}>
              class {c}: {DEF[c].includes("sound()") ? "has sound() " : "no sound() here, go up "}{c === found && <span style={{ color: T.green }}>✓ run this</span>}
            </div>
          ))}
        </div>
        <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", minWidth: 150 }}>{out.map((o, j) => <div key={j}>{o}</div>)}</div>
      </div>
      <div style={{ fontSize: 14, color: T.slate, margin: "8px 0" }}>
        {obj === "Cow" ? "Cow didn't override sound(), so the lookup climbs to Animal (the same walk up the family tree as Lesson 9.3)." : obj === "Animal" ? "A plain Animal object: Animal's own sound()." : `The object is a ${obj}, and ${obj} overrides sound(). Its version wins.`}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setI(Math.max(0, i - 1))} style={btnStyle(T.card, T.navy)}>◀ Back</button>
        <button disabled={last} onClick={() => setI(i + 1)} style={btnStyle(last ? T.muted : T.navy, "#fff", last)}>Next animal ▶</button>
      </div>
    </div>
  );
}

// ── Overloading vs overriding sort ──
const SORT = [
  ["Same name, DIFFERENT parameters", "lo"], ["Same name, SAME parameters", "ri"],
  ["Usually inside one class", "lo"], ["Needs a parent and a child class", "ri"],
  ["Chosen at compile time", "lo"], ["Chosen at run time, by the object", "ri"],
  ["Compile-time (static) polymorphism", "lo"], ["Runtime (dynamic) polymorphism", "ri"],
  ["add(int, int) and add(double, double)", "lo"], ["Dog's sound() replaces Animal's sound()", "ri"],
];
function Sort() {
  const [pick, setPick] = useState({});
  return (
    <div style={{ margin: "6px 0 10px", display: "grid", gap: 6 }}>
      {SORT.map(([t, a]) => {
        const p = pick[t];
        const ok = p === a;
        return (
          <div key={t} style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${!p ? T.border : ok ? T.green : T.red}`, borderRadius: 10, padding: "6px 10px", background: ok ? tint(T.green, "08") : T.card }}>
            <span style={{ flex: "1 1 240px", fontSize: 14 }}>{t}</span>
            {ok ? <span style={{ fontSize: 13, color: T.green, fontWeight: 700 }}>✓ {a === "lo" ? "Overloading" : "Overriding"}</span> : <>
              <button onClick={() => setPick({ ...pick, [t]: "lo" })} style={pill(false, T.blue)}>Overloading</button>
              <button onClick={() => setPick({ ...pick, [t]: "ri" })} style={pill(false, T.purple)}>Overriding</button>
              {p && <span style={{ fontSize: 12.5, color: T.red }}>Not that one</span>}
            </>}
          </div>
        );
      })}
    </div>
  );
}

// ── Rules of overriding ──
const RULES = [
  { code: `class Account {
    public void show() { }
}
class Savings extends Account {
    void show() { }
}`, err: "Cannot reduce the visibility of the inherited method from Account", fix: "An override may keep or widen access (Lesson 8.4), never narrow it. Write public void show()." },
  { code: `class Animal {
    final void breathe() { }
}
class Fish extends Animal {
    void breathe() { }
}`, err: "Cannot override the final method from Animal", fix: "final methods are sealed (Lesson 9.4)." },
  { code: `class Animal {
    static void info() { }
}
class Dog extends Animal {
    static void info() { }
}`, err: "(compiles, but it is NOT overriding)", fix: "Static methods belong to the class, not the object, so there's no runtime choice. This is called method hiding." },
];
function Rules() {
  const [open, setOpen] = useState({});
  return (
    <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", margin: "6px 0 10px" }}>
      {RULES.map((g, i) => (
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
const ZOO_CODE = `class Animal {
    void sound() {
        System.out.println("Some sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Woof");
    }
}

class Cat extends Animal {
    @Override
    void sound() {
        System.out.println("Meow");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal[] pets = { new Dog(), new Cat(), new Animal() };
        for (Animal a : pets) {
            a.sound();
        }
    }
}`;

const PARENT = `class Parent {
    void hello() {
        System.out.println("Parent hello");
    }
}

class Child extends Parent {
    @Override
    void hello() {
        System.out.println("Child hello");
    }
}

public class Main {
    public static void main(String[] args) {
        Parent p = new Child();
        p.hello();
        p = new Parent();
        p.hello();
        Child c = new Child();
        c.hello();
    }
}`;

const SHAPES_START = `class Shape {
    double area() {
        return 0;
    }
}

class Square extends Shape {
    double side;

    Square(double side) {
        this.side = side;
    }

    // override area() here
}

class Rect extends Shape {
    double w;
    double h;

    Rect(double w, double h) {
        this.w = w;
        this.h = h;
    }

    // override area() here
}

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Square(3), new Rect(2, 5) };
        double total = 0;
        for (Shape s : shapes) {
            total = total + s.area();
        }
        System.out.println("Total area: " + total);
    }
}`;

export const EXERCISES = {
  zooTyped: {
    id: "zooTyped", kind: "type", title: "One loop, many sounds",
    task: <><strong>The question:</strong> keep a dog, a cat and a plain animal in one array and make each one give its own sound with one loop. Type an override header, a <code>println</code>, the mixed array and the one call that does it all.</>,
    show: ZOO_CODE, typeLines: [9, 17, 23, 25], solution: ZOO_CODE,
    hints: ["void sound() {", "System.out.println(\"Meow\");", "Animal[] pets = { new Dog(), new Cat(), new Animal() };", "a.sound();"],
    tests: [{ expect: "Woof\nMeow\nSome sound" }],
    requires: [{ re: /Animal\s*\[\s*\]\s*pets/, msg: "Keep the array type Animal[] so it can hold every kind of animal." }],
  },
  parent: {
    id: "parent", kind: "predict", title: "Predict: the variable or the object?",
    task: <><strong>The question:</strong> <code>Child</code> overrides <code>Parent</code>'s <code>hello()</code>. The same variable <code>p</code> points first at a Child, then at a Parent, and then a Child variable calls it too. Which <code>hello()</code> runs each time? Three lines.</>,
    code: PARENT, solution: "Child hello\nParent hello\nChild hello",
    hints: ["For an overridden method, ignore the variable's type. Ask: what object is it pointing at right now?", "First a Child object, then a Parent object, then c is a Child."],
  },
  fixAccess: {
    id: "fixAccess", kind: "fix", title: "Bug: the shy override",
    task: <><strong>The question:</strong> a savings account overrides <code>show()</code> so that it describes itself. It should print <code>Savings account</code>. The override won't compile. Fix it with one word.</>,
    starter: `class Account {
    public void show() {
        System.out.println("Account");
    }
}

class Savings extends Account {
    @Override
    void show() {
        System.out.println("Savings account");
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Savings();
        a.show();
    }
}`,
    solution: `class Account {
    public void show() {
        System.out.println("Account");
    }
}

class Savings extends Account {
    @Override
    public void show() {
        System.out.println("Savings account");
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Savings();
        a.show();
    }
}`,
    hints: ["'Cannot reduce the visibility of the inherited method'.", "The parent's show() is public, so the override must be public too."],
    tests: [{ expect: "Savings account" }],
  },
  shapes: {
    id: "shapes", kind: "make", title: "Make: the right area for every shape",
    task: <><strong>The question:</strong> add up the areas of a mixed list of shapes, where each shape works out its own area. Right now every shape says area 0. Override <code>area()</code> in <code>Square</code> (side x side) and <code>Rect</code> (w x h). Expected: <code>Total area: 19.0</code>.</>,
    starter: SHAPES_START,
    solution: SHAPES_START.replace("    // override area() here\n}\n\nclass Rect", "    @Override\n    double area() {\n        return side * side;\n    }\n}\n\nclass Rect").replace("    // override area() here\n}", "    @Override\n    double area() {\n        return w * h;\n    }\n}"),
    hints: ["In Square: @Override double area() { return side * side; }", "In Rect: @Override double area() { return w * h; }", "Leave main alone: s.area() already picks the right version."],
    tests: [{ expect: "Total area: 19.0" }],
    requires: [{ re: /side\s*\*\s*side/, msg: "Square's area() should return side * side." }, { re: /w\s*\*\s*h/, msg: "Rect's area() should return w * h." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY POLYMORPHISM?", title: "Every new animal breaks the switch",
    blocks: [
      <P>A zoo program prints each animal's sound. In C you'd store a type tag and switch on it. Add animals and watch both versions:</P>,
      <Need />,
      <Note color={T.purple} icon="📺">Like a TV remote's power button: the same press turns off any brand of TV, and each TV does it its own way. The remote doesn't need a switch for brands.</Note>,
      <KeyIdea><strong>Polymorphism</strong> ("many forms"): one call, <code>a.sound()</code>, behaves differently depending on the object.</KeyIdea>,
    ],
  },
  {
    label: "Variable vs Object", kicker: "UPCASTING", title: "Animal a = new Dog();",
    blocks: [
      <P>A parent-type variable may point at a child object (a Dog IS-A Animal, Lesson 9.1). Change the variable type, the object, and the call:</P>,
      <RefObj />,
      <KeyIdea>The <strong>variable's type</strong> decides WHAT you may call (checked at compile time). The <strong>object's type</strong> decides WHICH version runs (at run time).</KeyIdea>,
    ],
  },
  {
    label: "Dispatch", kicker: "SEE IT RUN", title: "Looking up sound() at run time",
    blocks: [
      <P>One line, <code>a.sound()</code>, runs four times. Each time, the JVM looks at the actual object and starts searching in its class:</P>,
      <Dispatch />,
      <Note color={T.blue} icon="🔎">This run-time lookup is called <strong>dynamic method dispatch</strong>. It's the reason overriding is called <strong>runtime polymorphism</strong>, while overloading (Lesson 10.1) is compile-time.</Note>,
      <KeyIdea>Overriding + a parent-type variable = one call that adapts to whatever object it meets.</KeyIdea>,
    ],
  },
  {
    label: "Overload vs Override", kicker: "COMPARE", title: "Two kinds of polymorphism",
    blocks: [
      <P>Exams love this pair. Sort each statement:</P>,
      <Sort />,
      <P>Three rules of overriding, each a compile error (or a surprise) waiting to happen:</P>,
      <Rules />,
      <KeyIdea>Overloading: same name, new parameters, compile time. Overriding: same signature in a child, chosen by the object at run time.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Make one call do many things",
    blocks: [
      <P>Type a polymorphic zoo, predict which hello() runs, fix an override, then give every shape its own area.</P>,
      E.zooTyped,
      E.parent,
      E.fixAccess,
      E.shapes,
      <KeyIdea>So far every program worked. Lesson 10.4: what happens when one goes wrong (divide by zero, a missing box) and how Java lets you recover.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Animal a = new Cat(); a.sound(); — Cat overrides sound(). Which version runs?", options: ["Animal's", "Cat's", "Both", "Compile error"], answer: 1, explain: "For overridden methods, the object (a Cat) decides, at run time." },
  { q: "Animal a = new Dog(); a.fetch(); — only Dog has fetch(). Result?", options: ["Dog's fetch() runs", "Compile error", "Runtime error", "Animal's fetch() runs"], answer: 1, explain: "The variable's type, Animal, has no fetch(), so the compiler refuses." },
  { q: "Which is runtime polymorphism?", options: ["Method overloading", "Constructor overloading", "Method overriding", "Type casting"], answer: 2, explain: "Overriding is resolved by dynamic method dispatch while the program runs." },
  { q: "Parent has public void show(). Which child version compiles as an override?", options: ["void show()", "private void show()", "public void show()", "protected void show()"], answer: 2, explain: "An override can't reduce access; from public, only public is allowed." },
];

export default function Unit10_3(props) {
  return (
    <LessonShell {...props} unitId="Unit10_3" crumb="MODULE 10 › LESSON 10.3" title="Overriding: One Call, Many Behaviours"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 10.4 — When Things Go Wrong: try and catch", text: "Divide by zero and your program dies. Unless you catch it." }} />
  );
}
