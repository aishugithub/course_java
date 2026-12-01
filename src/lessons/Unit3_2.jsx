import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const panel = (col) => ({ border: `1.5px solid ${col}`, borderRadius: 12, background: tint(col, "08"), padding: "12px 14px" });
const kick = (col) => ({ fontFamily: MONO, fontSize: 11, letterSpacing: 1.2, color: col, fontWeight: 700, marginBottom: 6 });
const term = { background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 12.5, borderRadius: 8, padding: "8px 10px", whiteSpace: "pre-wrap", minHeight: 54, marginTop: 8 };
const rupee = (n) => "₹" + n.toLocaleString("en-IN");

// ── Encapsulation: open account vs guarded account ──
function BankVault() {
  const [open, setOpen] = useState(5000);
  const [safe, setSafe] = useState(5000);
  const [amt, setAmt] = useState(8000);
  const [pin, setPin] = useState("");
  const [logO, setLogO] = useState("");
  const [logS, setLogS] = useState("");
  const reset = () => { setOpen(5000); setSafe(5000); setLogO(""); setLogS(""); };
  const btn = (label, onClick, col) => <button onClick={onClick} style={{ ...pill(false, col), fontFamily: CODE_FONT, fontSize: 12.5, marginRight: 6, marginTop: 6 }}>{label}</button>;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-end", marginBottom: 10 }}>
        <label style={{ fontSize: 14, color: T.slate }}>Withdraw: <strong>{rupee(amt)}</strong>
          <input type="range" min={500} max={10000} step={500} value={amt} onChange={(e) => setAmt(+e.target.value)} style={{ display: "block", width: 220, accentColor: T.blue }} />
        </label>
        <label style={{ fontSize: 13, color: T.slate }}>PIN (it's 1234)
          <input value={pin} maxLength={4} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} style={{ display: "block", width: 80, padding: "6px 8px", fontFamily: CODE_FONT, border: `1.5px solid ${T.border}`, borderRadius: 8 }} />
        </label>
        <button onClick={reset} style={pill(false)}>↺ Reset</button>
      </div>
      <div className="fh-two">
        <div style={panel(T.red)}>
          <div style={kick(T.red)}>🔓 OPEN ACCOUNT (anyone can touch balance)</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: open < 0 ? T.red : T.navy }}>{rupee(open)}</div>
          {btn(`acc.balance = acc.balance - ${amt};`, () => { setOpen(open - amt); setLogO(open - amt < 0 ? "Done. Balance is now negative. Nobody checked!" : "Done. No PIN was asked."); }, T.red)}
          {btn("acc.balance = 1000000;", () => { setOpen(1000000); setLogO("Done. Someone just gave themselves ₹10 lakh."); }, T.red)}
          <div style={term}>{logO || "…"}</div>
        </div>
        <div style={panel(T.green)}>
          <div style={kick(T.green)}>💊 ENCAPSULATED (balance is private)</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: T.navy }}>{rupee(safe)}</div>
          {btn(`acc.withdraw(${amt}, "${pin || "____"}");`, () => {
            if (pin !== "1234") setLogS("Refused: wrong PIN.");
            else if (amt > safe) setLogS(`Refused: only ${rupee(safe)} in the account.`);
            else { setSafe(safe - amt); setLogS(`Here is ${rupee(amt)}. Receipt printed.`); }
          }, T.green)}
          {btn("acc.balance = 1000000;", () => setLogS("javac: error: balance has private access in Account\n(the line never even compiles)"), T.green)}
          <div style={term}>{logS || "…"}</div>
        </div>
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Try ₹8,000 on both sides, then try the ₹10 lakh trick on both.</div>
    </div>
  );
}

const ACC = `class Account {
    private int balance;        // hidden inside the capsule

    void withdraw(int amount, String pin) {
        // checks PIN and balance first,
        // only then changes balance
    }
}`;

// ── Abstraction: driver's view vs mechanic's view ──
const PEDALS = {
  accelerate: ["Pedal position sensor reads 40%", "Engine computer opens the throttle valve", "Fuel injectors spray more petrol", "Spark plugs fire faster", "Crankshaft spins faster → wheels turn"],
  brake: ["Brake fluid pressure rises", "ABS sensor checks every wheel for skidding", "Calipers squeeze the discs", "Car slows without locking the wheels"],
  gear: ["Clutch separates engine from gearbox", "Selector fork slides to the new gear", "Synchro ring matches the speeds", "Clutch reconnects"],
};

function CarViews() {
  const [view, setView] = useState("driver");
  const [act, setAct] = useState(null);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        <button onClick={() => setView("driver")} style={pill(view === "driver", T.blue)}>🧑 Driver's view</button>
        <button onClick={() => setView("mech")} style={pill(view === "mech", T.orange)}>🔧 Mechanic's view</button>
      </div>
      <div className="fh-two">
        <div style={panel(T.blue)}>
          <div style={kick(T.blue)}>WHAT YOU SEE (3 controls)</div>
          {Object.keys(PEDALS).map((k) => (
            <button key={k} onClick={() => setAct(k)} style={{ ...pill(act === k, T.blue), display: "block", width: "100%", textAlign: "left", marginBottom: 6, fontFamily: CODE_FONT }}>car.{k}()</button>
          ))}
          <div style={{ fontSize: 13, color: T.slate }}>{act ? (view === "driver" ? "✓ It just works. That's all a driver needs." : "Look right: that's what one press really does.") : "Press a control."}</div>
        </div>
        <div style={{ ...panel(T.orange), filter: view === "driver" ? "blur(3px)" : "none", transition: "filter .3s" }}>
          <div style={kick(T.orange)}>WHAT'S HIDDEN</div>
          {act ? PEDALS[act].map((s, i) => <div key={i} style={{ fontSize: 13.5, color: T.slate, padding: "3px 0" }}>{i + 1}. {s}</div>)
            : <div style={{ fontSize: 13, color: T.muted }}>Hundreds of parts, sensors and rules.</div>}
        </div>
      </div>
      {view === "driver" && <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>The right side is blurred on purpose. Switch to the mechanic's view to peek.</div>}
    </div>
  );
}

const SEE = [
  ["Tapping 'Call' on your phone", "see"], ["Signal hopping between towers", "hidden"],
  ["The 'Withdraw' button on an ATM", "see"], ["The bank server updating its records", "hidden"],
  ["System.out.println(\"Hi\")", "see"], ["Bytes travelling to the screen driver", "hidden"],
];

function SeeOrHidden() {
  const [pick, setPick] = useState({});
  return (
    <div style={{ display: "grid", gap: 6, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", margin: "6px 0 10px" }}>
      {SEE.map(([t, a], i) => {
        const p = pick[i];
        return (
          <div key={i} style={{ border: `1.5px solid ${p ? (p === a ? T.green : T.red) : T.border}`, borderRadius: 10, padding: "8px 10px", background: T.card }}>
            <div style={{ fontSize: 14, marginBottom: 6 }}>{t}</div>
            <button onClick={() => setPick({ ...pick, [i]: "see" })} style={{ ...pill(p === "see", T.blue), padding: "3px 10px", fontSize: 12.5, marginRight: 6 }}>👀 You see</button>
            <button onClick={() => setPick({ ...pick, [i]: "hidden" })} style={{ ...pill(p === "hidden", T.orange), padding: "3px 10px", fontSize: 12.5 }}>🙈 Hidden</button>
            {p && p !== a && <span style={{ fontSize: 12.5, color: T.red, marginLeft: 6 }}>Not quite</span>}
          </div>
        );
      })}
    </div>
  );
}

// ── Inheritance: family tree with inherited members ──
const TREE = {
  Animal: { parent: null, own: ["name", "eat()", "sleep()"], emoji: "🐾" },
  Dog: { parent: "Animal", own: ["bark()", "fetch()"], emoji: "🐕" },
  Cat: { parent: "Animal", own: ["meow()", "climb()"], emoji: "🐈" },
  Cow: { parent: "Animal", own: ["moo()", "giveMilk()"], emoji: "🐄" },
};

function FamilyTree() {
  const [sel, setSel] = useState("Dog");
  const node = (k) => (
    <button key={k} onClick={() => setSel(k)} style={{ ...pill(sel === k, k === "Animal" ? T.purple : T.blue), fontFamily: CODE_FONT, fontSize: 14 }}>{TREE[k].emoji} {k}</button>
  );
  const c = TREE[sel];
  const inherited = c.parent ? TREE[c.parent].own : [];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ textAlign: "center" }}>{node("Animal")}</div>
      <div style={{ textAlign: "center", color: T.muted, fontSize: 18, lineHeight: 1.2 }}>↙ ↓ ↘</div>
      <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>{["Dog", "Cat", "Cow"].map(node)}</div>
      <div style={{ ...panel(T.blue), marginTop: 12, maxWidth: 480, marginLeft: "auto", marginRight: "auto" }}>
        <div style={kick(T.blue)}>A {sel.toUpperCase()} OBJECT CAN USE</div>
        {inherited.map((m) => <div key={m} style={{ fontFamily: CODE_FONT, fontSize: 14, color: T.purple }}>{m} <span style={{ fontFamily: "inherit", fontSize: 12, color: T.muted }}>← inherited from Animal, written 0 times here</span></div>)}
        {c.own.map((m) => <div key={m} style={{ fontFamily: CODE_FONT, fontSize: 14, color: T.navy }}>{m} <span style={{ fontSize: 12, color: T.muted }}>← its own</span></div>)}
        {c.parent && <div style={{ marginTop: 8, fontFamily: CODE_FONT, fontSize: 13, color: T.slate, background: T.codeBg, borderRadius: 6, padding: "4px 8px" }}>class {sel} extends Animal {"{ … }"}</div>}
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6, textAlign: "center" }}>Write eat() and sleep() once in Animal; three children get them free.</div>
    </div>
  );
}

const ISA = [
  ["Dog → Animal", true, "A dog IS AN animal."],
  ["Car → Engine", false, "A car HAS AN engine. That's not inheritance; the engine is a part."],
  ["Student → Person", true, "A student IS A person."],
  ["Phone → Battery", false, "A phone HAS A battery."],
];

function IsAOrHasA() {
  const [pick, setPick] = useState({});
  return (
    <div style={{ display: "grid", gap: 6, margin: "6px 0 10px" }}>
      {ISA.map(([t, a, why], i) => {
        const p = pick[i];
        return (
          <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${p === undefined ? T.border : p === a ? T.green : T.red}`, borderRadius: 10, padding: "7px 10px", background: T.card }}>
            <span style={{ flex: "0 0 160px", fontFamily: CODE_FONT, fontSize: 14 }}>{t}</span>
            <button onClick={() => setPick({ ...pick, [i]: true })} style={{ ...pill(p === true, T.purple), padding: "3px 10px", fontSize: 12.5 }}>IS-A (extends)</button>
            <button onClick={() => setPick({ ...pick, [i]: false })} style={{ ...pill(p === false, T.teal), padding: "3px 10px", fontSize: 12.5 }}>HAS-A (a part)</button>
            {p !== undefined && <span style={{ fontSize: 12.5, color: p === a ? T.green : T.red }}>{p === a ? "✓" : "✗"} {why}</span>}
          </div>
        );
      })}
    </div>
  );
}

// ── Polymorphism: one call, many behaviours ──
const ZOO = [["🐕", "Dog", "Woof!"], ["🐈", "Cat", "Meow"], ["🐄", "Cow", "Moooo"], ["🦆", "Duck", "Quack quack"]];

function OneCall() {
  const [lit, setLit] = useState(-1);
  const [out, setOut] = useState([]);
  const play = () => {
    setOut([]);
    ZOO.forEach((z, i) => setTimeout(() => { setLit(i); setOut((o) => [...o, `${z[1]}: ${z[2]}`]); }, 450 * i));
    setTimeout(() => setLit(-1), 450 * ZOO.length + 200);
  };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <button onClick={play} style={{ ...pill(true, T.blue), fontFamily: CODE_FONT, padding: "9px 16px" }}>▶ every animal: a.makeSound();</button>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "12px 0" }}>
        {ZOO.map((z, i) => (
          <div key={i} style={{ border: `2px solid ${lit === i ? T.amber : T.border}`, borderRadius: 12, padding: "10px 14px", textAlign: "center", background: lit === i ? tint(T.amber, "22") : T.card, transform: lit === i ? "scale(1.08)" : "none", transition: "all .2s", minWidth: 80 }}>
            <div style={{ fontSize: 30 }}>{z[0]}</div>
            <div style={{ fontFamily: CODE_FONT, fontSize: 12.5, color: T.slate }}>{z[1]}</div>
          </div>
        ))}
      </div>
      <div style={term}>{out.join("\n") || "the same line of code, four times…"}</div>
    </div>
  );
}

const ROLES = { college: ["🎓", "a student", "attends class, writes the exam"], shop: ["🛒", "a customer", "picks items, pays the bill"], home: ["🏠", "a daughter", "helps at home, argues about the TV remote"], match: ["🏏", "a bowler", "runs in, bowls six balls"] };

function ManyForms() {
  const [k, setK] = useState("college");
  const r = ROLES[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        {Object.keys(ROLES).map((x) => <button key={x} onClick={() => setK(x)} style={pill(k === x)}>{ROLES[x][0]} {x}</button>)}
      </div>
      <div style={{ ...panel(T.purple), fontSize: 15 }}>
        At the {k}, <strong>Priya</strong> is {r[1]}: she {r[2]}.
        <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>Same person, different behaviour in each place. Poly = many, morph = form.</div>
      </div>
    </div>
  );
}

// ── Exercises (read-and-predict: the full syntax comes in syllabus Unit II) ──
const INHERIT = `class Animal {
    String name;

    void eat() {
        System.out.println(name + " is eating");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println(name + " says Woof");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.name = "Tommy";
        d.eat();
        d.bark();
    }
}`;

const POLY = `class Animal {
    void makeSound() {
        System.out.println("...");
    }
}

class Dog extends Animal {
    void makeSound() {
        System.out.println("Woof");
    }
}

class Cat extends Animal {
    void makeSound() {
        System.out.println("Meow");
    }
}

class Fish extends Animal {
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.makeSound();
        a = new Cat();
        a.makeSound();
        a = new Fish();
        a.makeSound();
    }
}`;

const CAT_BASE = `class Animal {
    String name;

    void eat() {
        System.out.println(name + " is eating");
    }
}
`;
const CAT_MAIN = `
public class Main {
    public static void main(String[] args) {
        Cat c = new Cat();
        c.name = "Kitty";
        c.eat();
        c.meow();
    }
}`;

export const EXERCISES = {
  inherit: {
    id: "inherit", kind: "predict", title: "Predict: what does Dog know?",
    task: <>Dog has no <code>eat()</code> of its own. Does <code>d.eat()</code> still work? Type exactly what Java prints.</>,
    code: INHERIT, solution: "Tommy is eating\nTommy says Woof",
    hints: ["Dog extends Animal, so a Dog gets name and eat() from Animal.", "d.name is \"Tommy\" for both methods."],
  },
  fixExtends: {
    id: "fixExtends", kind: "fix", title: "Bug: one missing letter",
    task: <>Cat should inherit from Animal and print <code>Kitty is eating</code> then <code>Kitty says Meow</code>. javac is confused by one word.</>,
    starter: `${CAT_BASE}
class Cat extend Animal {
    void meow() {
        System.out.println(name + " says Meow");
    }
}
${CAT_MAIN}`,
    solution: `${CAT_BASE}
class Cat extends Animal {
    void meow() {
        System.out.println(name + " says Meow");
    }
}
${CAT_MAIN}`,
    hints: ["The keyword for inheritance has an s at the end.", "class Cat extends Animal"],
    tests: [{ expect: "Kitty is eating\nKitty says Meow" }],
    requires: [{ re: /class\s+Cat\s+extends\s+Animal/, msg: "Cat must extend Animal (don't copy eat() into Cat)." }],
    forbids: [{ re: /class\s+Cat[^{]*\{[\s\S]*void\s+eat\s*\(/, msg: "Don't write eat() again inside Cat: it should be inherited." }],
  },
  poly: {
    id: "poly", kind: "predict", title: "Predict: one variable, three animals",
    task: <>The same line <code>a.makeSound();</code> runs three times. Fish wrote no <code>makeSound()</code> of its own. Type exactly what Java prints.</>,
    code: POLY, solution: "Woof\nMeow\n...",
    hints: ["Java asks the OBJECT which makeSound to run, not the variable's type.", "Fish has none of its own, so it uses the one it inherited from Animal."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Encapsulation", kicker: "PILLAR 1 · THE ATM", title: "Encapsulation: guard what's inside",
    blocks: [
      <P>A bank never lets you walk into the vault and change your balance by hand. You go through the ATM, which checks your PIN and your balance first. Here are two accounts, one open and one guarded:</P>,
      <BankVault />,
      <P>Like a medicine capsule, the data is sealed inside; the only way in is through the methods the class chooses to offer. In Java the seal is one word, <code>private</code>:</P>,
      <CodeBlock title="Account.java (the idea)" code={ACC} />,
      <Note color={T.blue} icon="ℹ️">You'll write real <code>private</code> fields and checks in syllabus Unit II, after <code>int</code> (Module 4) and <code>if</code> (Module 6).</Note>,
      <KeyIdea><strong>Encapsulation</strong> = data + the methods that work on it, packed together, with the data hidden. Nobody outside can set <code>balance</code> to a crazy value.</KeyIdea>,
    ],
  },
  {
    label: "Abstraction", kicker: "PILLAR 2 · THE CAR", title: "Abstraction: show what, hide how",
    blocks: [
      <P>You can drive without knowing how fuel injection works. The car gives you three simple controls and hides hundreds of parts. Press a control, then switch views:</P>,
      <CarViews />,
      <P>You meet abstraction all day. You see or hidden?</P>,
      <SeeOrHidden />,
      <Note color={T.purple} icon="💡">You have used <code>System.out.println</code> since Lesson 1.6 without ever seeing how it reaches the screen. That's abstraction working for you.</Note>,
      <KeyIdea><strong>Abstraction</strong> = show only the essential controls, hide the details. Encapsulation hides the <em>data</em>; abstraction hides the <em>complexity</em>.</KeyIdea>,
    ],
  },
  {
    label: "Inheritance", kicker: "PILLAR 3 · THE ANIMAL FAMILY", title: "Inheritance: write it once, pass it down",
    blocks: [
      <P>Every animal has a name, eats and sleeps. Writing those three in Dog, Cat <em>and</em> Cow is copy-paste. Instead, put them in a parent class and let the children <strong>extend</strong> it. Click each class:</P>,
      <FamilyTree />,
      <P>Use inheritance only when the child really IS A kind of the parent:</P>,
      <IsAOrHasA />,
      E.inherit,
      E.fixExtends,
      <KeyIdea><strong>Inheritance</strong> = a child class gets the parent's fields and methods for free (<code>extends</code>), then adds its own. Test: "a Dog IS AN Animal".</KeyIdea>,
    ],
  },
  {
    label: "Polymorphism", kicker: "PILLAR 4 · makeSound()", title: "Polymorphism: one call, many forms",
    blocks: [
      <P>You already behave polymorphically. Pick a place:</P>,
      <ManyForms />,
      <P>Objects do the same. Tell four different animals the same thing, <code>makeSound()</code>, and each answers in its own way:</P>,
      <OneCall />,
      E.poly,
      <Note color={T.blue} icon="ℹ️">This is <strong>overriding</strong> (a child rewrites a parent's method). Its cousin <strong>overloading</strong> (same method name, different inputs, like <code>println(5)</code> and <code>println("Hi")</code>) comes in syllabus Unit III.</Note>,
      <KeyIdea><strong>Polymorphism</strong> = the same call does different things depending on which object receives it. The caller doesn't need to know which animal it has.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Making balance private so it can only change through withdraw() and deposit() is…", options: ["Abstraction", "Encapsulation", "Inheritance", "Polymorphism"], answer: 1, explain: "Hiding the data and allowing changes only through the class's own methods is encapsulation, the capsule around the data." },
  { q: "A driver uses the steering wheel and pedals without knowing how the engine works. Which pillar?", options: ["Abstraction", "Encapsulation", "Inheritance", "Polymorphism"], answer: 0, explain: "Showing only the essential controls and hiding the complexity is abstraction." },
  { q: "Which pair should use inheritance (extends)?", options: ["Car and Engine", "Phone and Battery", "Teacher and Person", "College and Classroom"], answer: 2, explain: "A teacher IS A person. The others are HAS-A: a car has an engine, a phone has a battery, a college has classrooms." },
  { q: "Animal a = new Cat(); a.makeSound(); Cat overrides makeSound() to print Meow. What prints?", options: ["Meow", "Nothing", "Whatever Animal's makeSound prints", "Compile error"], answer: 0, explain: "Java runs the method of the actual object, a Cat. One call, the object decides: polymorphism." },
];

export default function Unit3_2(props) {
  return (
    <LessonShell {...props} unitId="Unit3_2" crumb="MODULE 3 › LESSON 3.2" title="The Four Pillars in Real Life"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 3.3 — Model It", text: "A college and a food app, described in plain words. Find the classes, what they have, what they do, and which pillar each one uses." }} />
  );
}
