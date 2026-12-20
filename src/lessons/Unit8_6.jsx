import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── The Mission ──
const NEEDS = [
  ["Each account has a number, an owner and a balance, hidden from other classes", "private fields", "Lesson 8.4"],
  ["Account numbers 1001, 1002, … handed out automatically", "a static counter", "Lessons 4.4, 8.5"],
  ["Accounts are opened only through Account.open(\"Asha\")", "private constructor + factory method", "Lessons 8.3, 8.5"],
  ["The constructor's parameters have the same names as the fields", "this.owner = owner", "Lesson 8.2"],
  ["withdraw refuses overdrafts and tells the caller", "a method returning boolean", "Lessons 8.1, 8.4"],
  ["deposit ignores zero or negative amounts", "a checking method", "Lesson 8.4"],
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
    name: "v1 · The shape", why: "Private fields and a constructor. Already no other class can write balance = -5000.",
    code: `class Account {
    private int number;
    private String owner;
    private int balance;

    Account(int number, String owner) {
        this.number = number;
        this.owner = owner;
    }

    void show() {
        System.out.println(number + " " + owner + " " + balance);
    }
}

// main: Account a = new Account(1001, "Asha");`,
  },
  {
    name: "v2 · Guarded doors", why: "deposit and withdraw check every amount. withdraw returns true or false so the caller knows what happened.",
    code: `    void deposit(int amount) {
        if (amount > 0) {
            balance = balance + amount;
        }
    }

    boolean withdraw(int amount) {
        if (amount > 0 && amount <= balance) {
            balance = balance - amount;
            return true;
        }
        return false;
    }`,
  },
  {
    name: "v3 · Numbers and a front door", why: "The caller no longer picks the number (two accounts could both be 1001!). A static counter numbers them, and the private constructor means Account.open is the only way in.",
    code: `    private static int nextNo = 1001;

    private Account(String owner, int balance) {
        this.number = nextNo;
        nextNo++;
        this.owner = owner;
        this.balance = balance;
    }

    static Account open(String owner) {
        return new Account(owner, 0);
    }

// main: Account a = Account.open("Asha");`,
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

// ── Play It: the bank ──
function Bank() {
  const [accs, setAccs] = useState([]);
  const [sel, setSel] = useState(0);
  const [amt, setAmt] = useState(500);
  const [log, setLog] = useState([]);
  const owners = ["Asha", "Ravi", "Kavya", "Arjun"];
  const say = (l) => setLog([l, ...log].slice(0, 6));
  const open = () => {
    if (accs.length >= owners.length) return;
    const a = { no: 1001 + accs.length, owner: owners[accs.length], bal: 0 };
    setAccs([...accs, a]); setSel(accs.length);
    say(`Account.open("${a.owner}") → ${a.no}`);
  };
  const act = (kind) => {
    const a = accs[sel]; if (!a) return;
    let line;
    const next = accs.map((x, i) => {
      if (i !== sel) return x;
      if (kind === "dep") {
        if (amt > 0) { line = `${x.no}.deposit(${amt}) ✓`; return { ...x, bal: x.bal + amt }; }
        line = `${x.no}.deposit(${amt}) ignored`; return x;
      }
      if (amt > 0 && amt <= x.bal) { line = `${x.no}.withdraw(${amt}) → true`; return { ...x, bal: x.bal - amt }; }
      line = `${x.no}.withdraw(${amt}) → false`; return x;
    });
    setAccs(next); say(line);
  };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "stretch" }}>
        {accs.map((a, i) => (
          <div key={a.no} onClick={() => setSel(i)} style={{ cursor: "pointer", border: `2px solid ${sel === i ? T.purple : T.border}`, borderRadius: 12, padding: "8px 12px", background: sel === i ? tint(T.purple, "0E") : T.card, minWidth: 120 }}>
            <div style={{ fontFamily: MONO, fontSize: 11, color: T.purple }}>{a.no}</div>
            <div style={{ fontWeight: 700 }}>{a.owner}</div>
            <div style={{ fontFamily: CODE_FONT, fontSize: 18 }}>{a.bal}</div>
          </div>
        ))}
        <button onClick={open} disabled={accs.length >= owners.length} style={{ ...btnStyle(T.amber, T.navy, accs.length >= owners.length), minWidth: 120 }}>+ Account.open()</button>
      </div>
      <div style={{ border: `1.5px dashed ${T.amber}`, borderRadius: 10, padding: "6px 12px", display: "inline-block", margin: "10px 0", fontFamily: CODE_FONT, fontSize: 13.5 }}>static nextNo = {1001 + accs.length}</div>
      {accs.length > 0 && (
        <>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontSize: 13 }}>amount</span>
            {[500, 200, 1500, 0, -100].map((v) => <button key={v} onClick={() => setAmt(v)} style={{ ...pill(amt === v, T.amber), fontFamily: CODE_FONT }}>{v}</button>)}
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
            <button onClick={() => act("dep")} style={btnStyle(T.green)}>deposit</button>
            <button onClick={() => act("wd")} style={btnStyle()}>withdraw</button>
            <button onClick={() => { setAccs([]); setLog([]); setSel(0); }} style={btnStyle(T.card, T.navy)}>Close the bank</button>
          </div>
        </>
      )}
      <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", marginTop: 10, minHeight: 40 }}>
        {log.length ? log.map((l, i) => <div key={i} style={{ opacity: i ? 0.7 : 1 }}>{l}</div>) : "Open an account to start."}
      </div>
    </div>
  );
}

// ── Exercises ──
const BANK = `class Account {
    private static int nextNo = 1001;
    private int number;
    private String owner;
    private int balance;

    private Account(String owner, int balance) {
        this.number = nextNo;
        nextNo++;
        this.owner = owner;
        this.balance = balance;
    }

    static Account open(String owner) {
        return new Account(owner, 0);
    }

    boolean withdraw(int amount) {
        if (amount > 0 && amount <= balance) {
            balance = balance - amount;
            return true;
        }
        return false;
    }

    void deposit(int amount) {
        if (amount > 0) {
            balance = balance + amount;
        }
    }

    void show() {
        System.out.println(number + " " + owner + " " + balance);
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = Account.open("Asha");
        Account b = Account.open("Ravi");
        a.deposit(1000);
        b.deposit(300);
        boolean ok = b.withdraw(500);
        System.out.println("Ravi withdraw 500: " + ok);
        a.withdraw(250);
        a.show();
        b.show();
    }
}`;

export const EXERCISES = {
  bank: {
    id: "bank", kind: "type", title: "The bank, full program",
    task: <><strong>The question:</strong> a small bank: every account gets the next account number automatically, accounts are opened only through a factory method, and a withdrawal larger than the balance is refused. Most of the program is here. Type the key lines: the shared counter, the private constructor, the factory, and the withdraw check.</>,
    show: BANK, typeLines: [2, 7, 14, 15, 19, 38], solution: BANK,
    hints: ["private static int nextNo = 1001;", "private Account(String owner, int balance) {", "static Account open(String owner) {  then  return new Account(owner, 0);", "if (amount > 0 && amount <= balance) {"],
    tests: [{ expect: "Ravi withdraw 500: false\n1001 Asha 750\n1002 Ravi 300" }],
    requires: [{ re: /static\s+int\s+nextNo/, msg: "nextNo must be static." }, { re: /static\s+Account\s+open\s*\(/, msg: "Write the factory method open." }],
  },
  fixBank: {
    id: "fixBank", kind: "fix", title: "Bug hunt: three bugs in the bank",
    task: <><strong>The question:</strong> the same bank: numbered accounts, deposits, and a withdrawal that is refused when the balance is too low. Expected: <code>Arjun withdraw 100: false</code>, <code>1001 Meena 200</code>, <code>1002 Arjun 0</code>. Run it, read the output, fix one bug at a time.</>,
    starter: `class Account {
    private int nextNo = 1001;
    private int number;
    private String owner;
    private int balance;

    Account(String owner) {
        number = nextNo;
        nextNo++;
        owner = owner;
    }

    boolean withdraw(int amount) {
        balance = balance - amount;
        return true;
    }

    void deposit(int amount) {
        if (amount > 0) {
            balance = balance + amount;
        }
    }

    void show() {
        System.out.println(number + " " + owner + " " + balance);
    }
}

public class Main {
    public static void main(String[] args) {
        Account m = new Account("Meena");
        Account r = new Account("Arjun");
        m.deposit(500);
        m.withdraw(300);
        System.out.println("Arjun withdraw 100: " + r.withdraw(100));
        m.show();
        r.show();
    }
}`,
    solution: `class Account {
    private static int nextNo = 1001;
    private int number;
    private String owner;
    private int balance;

    Account(String owner) {
        number = nextNo;
        nextNo++;
        this.owner = owner;
    }

    boolean withdraw(int amount) {
        if (amount > 0 && amount <= balance) {
            balance = balance - amount;
            return true;
        }
        return false;
    }

    void deposit(int amount) {
        if (amount > 0) {
            balance = balance + amount;
        }
    }

    void show() {
        System.out.println(number + " " + owner + " " + balance);
    }
}

public class Main {
    public static void main(String[] args) {
        Account m = new Account("Meena");
        Account r = new Account("Arjun");
        m.deposit(500);
        m.withdraw(300);
        System.out.println("Arjun withdraw 100: " + r.withdraw(100));
        m.show();
        r.show();
    }
}`,
    hints: ["Both accounts are 1001: each object has its own nextNo. Make it static so there's one shared counter.", "Owner prints null: owner = owner copies the parameter to itself. Use this.owner.", "Arjun's balance goes to -100: withdraw must check amount <= balance and return false otherwise."],
    tests: [{ expect: "Arjun withdraw 100: false\n1001 Meena 200\n1002 Arjun 0" }],
    requires: [{ re: /static\s+int\s+nextNo/, msg: "One shared counter: static." }],
  },
  library: {
    id: "library", kind: "make", title: "Make: the library book",
    task: <><strong>The question:</strong> model a library book that can be issued and given back, and count how many books were made. Write class <code>Book</code> so main works: private <code>title</code> and <code>issued</code> (boolean) fields; a constructor taking the title; <code>boolean issue()</code> that returns false if already issued, else marks it issued and returns true; <code>void giveBack()</code>; getters <code>getTitle()</code> and <code>isIssued()</code>; and a static count of books made, read by <code>static int getCount()</code>.</>,
    starter: `class Book {
    // fields, constructor, issue, giveBack, getters, static count
}

public class Main {
    public static void main(String[] args) {
        Book a = new Book("Wings of Fire");
        Book b = new Book("Godan");
        System.out.println(a.issue());
        System.out.println(a.issue());
        a.giveBack();
        System.out.println(a.issue());
        System.out.println(b.getTitle() + " issued: " + b.isIssued());
        System.out.println("Books: " + Book.getCount());
    }
}`,
    solution: `class Book {
    private static int count = 0;
    private String title;
    private boolean issued;

    Book(String title) {
        this.title = title;
        count++;
    }

    boolean issue() {
        if (issued) {
            return false;
        }
        issued = true;
        return true;
    }

    void giveBack() {
        issued = false;
    }

    String getTitle() {
        return title;
    }

    boolean isIssued() {
        return issued;
    }

    static int getCount() {
        return count;
    }
}

public class Main {
    public static void main(String[] args) {
        Book a = new Book("Wings of Fire");
        Book b = new Book("Godan");
        System.out.println(a.issue());
        System.out.println(a.issue());
        a.giveBack();
        System.out.println(a.issue());
        System.out.println(b.getTitle() + " issued: " + b.isIssued());
        System.out.println("Books: " + Book.getCount());
    }
}`,
    hints: ["Fields: private static int count = 0; private String title; private boolean issued;", "Constructor: this.title = title; count++;", "issue(): if (issued) return false; then issued = true; return true;", "static int getCount() { return count; }"],
    tests: [{ expect: "true\nfalse\ntrue\nGodan issued: false\nBooks: 2" }],
    requires: [{ re: /private\s+String\s+title/, msg: "title should be a private field." }, { re: /private\s+boolean\s+issued/, msg: "issued should be a private boolean field." }, { re: /static\s+int\s+getCount\s*\(\s*\)/, msg: "Write static int getCount()." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "CAPSTONE", title: "A tiny bank that can't be cheated",
    blocks: [
      <P>Build an <code>Account</code> class that a careless (or sneaky) programmer can't break. For each requirement, name the tool before you tap:</P>,
      <Mission />,
      <KeyIdea>Every line of the bank uses a Module 8 idea. That's what a well-designed class looks like.</KeyIdea>,
    ],
  },
  {
    label: "Build in Steps", kicker: "ONE IDEA AT A TIME", title: "Three versions",
    blocks: [
      <P>Professionals don't write a class top to bottom in one go. They add one idea, run it, then add the next:</P>,
      <Steps />,
      <KeyIdea>Shape first (fields + constructor), then behaviour (checked methods), then the class-level extras (static counter, factory).</KeyIdea>,
    ],
  },
  {
    label: "Play It", kicker: "THE FINISHED PROGRAM", title: "Run the bank",
    blocks: [
      <P>Open accounts through the factory, then try to break them: overdraw, deposit 0, withdraw a negative amount.</P>,
      <Bank />,
      <Note color={T.purple} icon="🔍">Watch <code>nextNo</code>: it lives on the class, so it keeps counting no matter which account you're using.</Note>,
      <KeyIdea>The objects protect themselves. No outside code can make a balance negative or reuse an account number.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "BUILD IT", title: "Write the bank, then a library",
    blocks: [
      <P>Type the full bank, hunt three bugs, then build a library book class on your own.</P>,
      E.bank,
      E.fixBank,
      E.library,
      <KeyIdea>Challenge: add <code>transfer(Account to, int amount)</code> that uses <code>withdraw</code> and <code>deposit</code>, and only deposits if the withdraw returned true.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Why is the Account constructor private in v3?", options: ["To make it faster", "So accounts can be made only through the factory Account.open", "Constructors must be private", "So it can return a value"], answer: 1, explain: "A private constructor forces every caller through the factory, which numbers and sets up each account." },
  { q: "If nextNo were NOT static, the second account's number would be…", options: ["1002", "1001", "0", "A compile error"], answer: 1, explain: "Each object would get its own nextNo starting at 1001. Static gives one shared counter." },
  { q: "Why does withdraw return boolean instead of void?", options: ["Java requires it", "So the caller knows whether the money actually came out", "To store the balance", "It doesn't matter"], answer: 1, explain: "A refused withdrawal should be visible to the caller: true means done, false means refused." },
  { q: "Which line could another class still compile?", options: ["a.balance = 100;", "new Account(\"X\", 0);", "Account.open(\"X\");", "a.nextNo = 5;"], answer: 2, explain: "Only the factory is open. Fields and the constructor are private." },
];

export default function Unit8_6(props) {
  return (
    <LessonShell {...props} unitId="Unit8_6" crumb="MODULE 8 › LESSON 8.6" title="Capstone: The Bank"
      sections={sections} quiz={quiz}
      next={{ title: "Module 8 Theory Corner", text: "Constructors and their types, static vs instance, access specifiers, scope and lifetime: the exam answers, part by part." }} />
  );
}
