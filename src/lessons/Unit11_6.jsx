import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });

// ── The Need: a helper that needs private data ──
function Outside() {
  const [inside, setInside] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setInside(false)} style={pill(!inside, T.red)}>Teller outside Bank</button>
        <button onClick={() => setInside(true)} style={pill(inside, T.green)}>Teller inside Bank</button>
      </div>
      <div style={pre}>{inside ? `class Bank {
    private int balance = 0;

    class Teller implements Runnable {      // an inner class
        public void run() {
            balance = balance + 100;          // sees Bank's private field
        }
    }
}` : `class Bank {
    private int balance = 0;
}

class Teller implements Runnable {
    Bank bank;
    public void run() {
        bank.balance = bank.balance + 100;
    }
}`}</div>
      <div style={term(!inside)}>{inside ? "Compiles. The Teller belongs to its Bank and may use everything inside it." : "error: The field Bank.balance is not visible"}</div>
      <div style={{ fontSize: 14, color: T.slate, marginTop: 6 }}>{inside ? "Teller is only ever used by Bank, so it lives inside Bank: grouped, hidden, and with the key to Bank's private fields." : "balance is private (Lesson 8.4): an outside class can't touch it. You'd need a public setter that anyone could call."}</div>
    </div>
  );
}

// ── Four kinds of class inside a class ──
const KINDS = [
  { k: "static nested", code: `class Bank {
    static class Receipt {
        void print() { ... }
    }
}
Bank.Receipt r = new Bank.Receipt();`, outer: "No: made on its own, like any class.", sees: "Only Bank's static members.", use: "A helper that belongs with Bank but needs no particular bank." },
  { k: "inner", code: `class Bank {
    private int balance;
    class Teller {
        void pay() { balance += 100; }
    }
}
Bank b = new Bank();
Bank.Teller t = b.new Teller();`, outer: "Yes: every Teller is tied to one Bank object (b.new Teller()).", sees: "Everything in its Bank object, private fields too.", use: "A helper that works on one outer object's data, like a Runnable for that object." },
  { k: "local", code: `void openBranch() {
    class Clerk {
        void hello() { System.out.println("Hi"); }
    }
    new Clerk().hello();
}`, outer: "Declared inside a method; exists only there.", sees: "The outer object, and the method's local variables if they never change.", use: "A class needed in just one method." },
  { k: "anonymous", code: `Runnable job = new Runnable() {
    public void run() {
        System.out.println("Ringing");
    }
};
new Thread(job).start();`, outer: "No name: declared and made in one expression.", sees: "Like a local class.", use: "A one-off Runnable or listener. (A lambda, () -> ..., is a shorter form you will meet later.)" },
];
function Kinds() {
  const [k, setK] = useState(1);
  const x = KINDS[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {KINDS.map((y, j) => <button key={y.k} onClick={() => setK(j)} style={pill(k === j, T.purple)}>{y.k}</button>)}
      </div>
      <div style={pre}>{x.code}</div>
      <div style={{ fontSize: 14, color: T.slate, lineHeight: 1.6 }}>
        <div><strong>Needs an outer object?</strong> {x.outer}</div>
        <div><strong>Can use:</strong> {x.sees}</div>
        <div><strong>Use it for:</strong> {x.use}</div>
      </div>
    </div>
  );
}

// ── The hidden link: Outer.this ──
function HiddenLink() {
  const [which, setWhich] = useState(0);
  const banks = [{ name: "b1", bal: 500 }, { name: "b2", bal: 900 }];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ fontSize: 13.5, color: T.slate }}>Which bank is the Teller made from?</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "6px 0" }}>
        {banks.map((b, j) => <button key={b.name} onClick={() => setWhich(j)} style={pill(which === j, T.teal)}>{b.name}.new Teller()</button>)}
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
        {banks.map((b, j) => (
          <div key={b.name} style={{ border: `2px solid ${which === j ? T.teal : T.border}`, borderRadius: 10, padding: "6px 12px", fontFamily: CODE_FONT, fontSize: 13, background: which === j ? tint(T.teal, "10") : T.card }}>Bank {b.name}<br />balance = {b.bal}</div>
        ))}
        <div style={{ border: `2px solid ${T.purple}`, borderRadius: 10, padding: "6px 12px", fontFamily: CODE_FONT, fontSize: 13 }}>Teller<br /><span style={{ color: T.purple }}>Bank.this ➜ {banks[which].name}</span></div>
      </div>
      <div style={{ ...term(false), marginTop: 8 }}>{`teller.show();   // prints balance ${banks[which].bal}`}</div>
      <div style={{ fontSize: 14, color: T.slate, marginTop: 6 }}>An inner object carries a hidden reference to the object it was made from, written <code>Bank.this</code>. When Teller says <code>balance</code>, Java reads <code>Bank.this.balance</code>.</div>
    </div>
  );
}

// ── Exercises ──
const BANK = `class Bank {
    private int balance = 0;

    synchronized void deposit(int amount) {
        balance = balance + amount;
    }

    int getBalance() {
        return balance;
    }

    class Teller implements Runnable {
        public void run() {
            for (int i = 0; i < 5; i++) {
                deposit(100);
            }
        }
    }

    static class Receipt {
        static void print(int amount) {
            System.out.println("Receipt: balance " + amount);
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Bank bank = new Bank();
        Thread t1 = new Thread(bank.new Teller(), "Teller 1");
        Thread t2 = new Thread(bank.new Teller(), "Teller 2");
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        Bank.Receipt.print(bank.getBalance());
    }
}`;

const BELL_BUG = `class School {
    private String name = "Green Valley School";

    static class Bell implements Runnable {
        public void run() {
            System.out.println("Bell rings at " + name);
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        School s = new School();
        Thread t = new Thread(new School.Bell());
        t.start();
        t.join();
    }
}`;
const BELL_FIX = BELL_BUG.replace("    static class Bell", "    class Bell").replace("new Thread(new School.Bell())", "new Thread(s.new Bell())");

const SHADOW = `class Outer {
    int x = 1;

    class Inner {
        int x = 2;

        void show(int x) {
            System.out.println(x + " " + this.x + " " + Outer.this.x);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Outer o = new Outer();
        Outer.Inner in = o.new Inner();
        in.show(3);
        o.x = 10;
        in.show(4);
    }
}`;

export const EXERCISES = {
  tellers: {
    id: "tellers", kind: "type", title: "Tellers inside the bank",
    task: <><strong>The question:</strong> two teller threads each pay 100 rupees five times into one bank's private balance, using an inner class that implements Runnable; then a static nested Receipt class prints the final balance (1000).</>,
    show: BANK, typeLines: [12, 20, 28, 30, 36], solution: BANK,
    tests: [{ expect: "Receipt: balance 1000" }],
    requires: [{ re: /bank\s*\.\s*new\s+Teller\s*\(/, msg: "An inner object is made from its outer object: bank.new Teller()." }, { re: /static\s+class\s+Receipt/, msg: "Receipt is a static nested class." }],
    hints: ["class Teller implements Runnable {  and  static class Receipt {", "Line 28 is the main method line: public static void main(String[] args) throws InterruptedException {", "Thread t1 = new Thread(bank.new Teller(), \"Teller 1\");  and  Bank.Receipt.print(bank.getBalance());"],
  },
  fixBell: {
    id: "fixBell", kind: "fix", title: "Bug: the static bell can't see the school",
    task: <><strong>The question:</strong> the bell thread must print <code>Bell rings at Green Valley School</code>, the name of its own School object. It doesn't compile: a <em>static</em> nested class has no School object, so it has no <code>name</code>. Make Bell an inner class and make it from the school <code>s</code>.</>,
    starter: BELL_BUG, solution: BELL_FIX,
    tests: [{ expect: "Bell rings at Green Valley School" }],
    requires: [{ re: /\bs\s*\.\s*new\s+Bell\s*\(/, msg: "Make the inner Bell from the school: s.new Bell()." }],
    hints: ["Remove the word static from class Bell.", "An inner class needs its outer object: new Thread(s.new Bell())"],
  },
  traceShadow: {
    id: "traceShadow", kind: "predict", title: "Predict: three x's",
    task: <><strong>The question:</strong> a parameter, the Inner object and the Outer object each have an <code>x</code>. <code>this.x</code> is Inner's; <code>Outer.this.x</code> is the outer object's. show is called, the outer x changes to 10, and show is called again. What are the two lines?</>,
    code: SHADOW, solution: "3 2 1\n4 2 10",
    hints: ["Plain x is the nearest one: the parameter.", "Outer.this is the very object o, so after o.x = 10 it reads 10."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "A CLASS THAT BELONGS TO ANOTHER", title: "A Runnable that needs private data",
    blocks: [
      <P>A thread's job often works on one object's data: a Teller pays into one Bank. As a separate class it can't touch Bank's private fields. Move it inside:</P>,
      <Outside />,
      <KeyIdea>A class declared inside another class is a <strong>nested class</strong>. It groups a helper with the only class that uses it, and can reach that class's private members.</KeyIdea>,
    ],
  },
  {
    label: "Four Kinds", kicker: "NESTED VS INNER", title: "static nested, inner, local, anonymous",
    blocks: [
      <P>Nested classes come in two families. <strong>Static nested</strong> classes are marked <code>static</code> and stand alone. <strong>Inner</strong> classes (no static) belong to an object of the outer class; local and anonymous classes are special inner classes. Compare:</P>,
      <Kinds />,
      <Note color={T.purple} icon="📜">The rule in one line: a static nested class is like a <code>static</code> method (no outer object, only static members); an inner class is like an instance method (it has an outer object and sees its fields).</Note>,
      <KeyIdea>Static nested: <code>new Outer.Nested()</code>, no outer object. Inner: <code>outer.new Inner()</code>, tied to that outer object.</KeyIdea>,
    ],
  },
  {
    label: "Outer.this", kicker: "THE HIDDEN LINK", title: "Which outer object?",
    blocks: [
      <P>Two banks, one Teller class. Which balance does a Teller use? The one of the bank it was made from:</P>,
      <HiddenLink />,
      <Note color={T.blue} icon="🧵">That's why an inner class makes a good Runnable: <code>new Thread(bank.new Teller())</code> gives the thread a job that already knows its bank. An anonymous <code>new Runnable() {"{ ... }"}</code> does the same in one go.</Note>,
      <KeyIdea>Every inner object keeps a link to its outer object, Outer.this. A static nested object has none.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Classes inside classes",
    blocks: [
      <P>Type tellers as an inner class beside a static nested receipt, fix a static class that needs an object, and trace three x's.</P>,
      E.tellers,
      E.fixBell,
      E.traceShadow,
      <KeyIdea>Exam answers on nested vs inner classes: definition, the two kinds with code, how each is created, and what each can access.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "How is an inner (non-static) class Teller of Bank created?", options: ["new Bank.Teller()", "bank.new Teller()", "Teller.new Bank()", "new Teller(Bank)"], answer: 1, explain: "An inner object needs its outer object: outerObject.new Inner()." },
  { q: "A static nested class can use the outer class's…", options: ["instance fields", "static members only", "everything", "nothing"], answer: 1, explain: "It has no outer object, so only static members are reachable." },
  { q: "Inside an inner class, Outer.this means…", options: ["The inner object", "The outer object this inner object belongs to", "The Outer class itself", "A new Outer object"], answer: 1, explain: "It is the hidden link to the enclosing object." },
  { q: "new Runnable() { public void run() { ... } } is…", options: ["An error: interfaces can't be created", "An anonymous class", "A static nested class", "A lambda"], answer: 1, explain: "A class with no name, declared and created in one expression." },
];

export default function Unit11_6(props) {
  return (
    <LessonShell {...props} unitId="Unit11_6" crumb="MODULE 11 › LESSON 11.6" title="Classes Inside Classes: Nested and Inner"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 11.7 — Capstone: The Ticket Rush", text: "Three booking windows, one hall, a race that oversells it, and the locks that make every ticket count." }} />
  );
}
