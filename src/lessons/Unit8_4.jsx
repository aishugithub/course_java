import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };

// ── The Need: anyone can write balance ──
function Sneaky() {
  const [priv, setPriv] = useState(false);
  const [bal, setBal] = useState(1000);
  const [msg, setMsg] = useState("");
  const hack = () => {
    if (priv) setMsg("error: balance has private access in Account. The line doesn't even compile.");
    else { setBal(-5000); setMsg("Accepted. The bank now owes nobody anything, and you owe 5000."); }
  };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
        <button onClick={() => { setPriv(false); setMsg(""); }} style={{ ...pill(!priv, T.red), fontFamily: CODE_FONT }}>int balance;</button>
        <button onClick={() => { setPriv(true); setMsg(""); setBal(1000); }} style={{ ...pill(priv, T.green), fontFamily: CODE_FONT }}>private int balance;</button>
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ border: `2px solid ${bal < 0 ? T.red : T.purple}`, borderRadius: 12, padding: "8px 14px", background: tint(bal < 0 ? T.red : T.purple, "0C") }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.purple }}>Account (Asha)</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 20, fontWeight: 700, color: bal < 0 ? T.red : T.text }}>balance = {bal}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ fontSize: 13, color: T.muted }}>Some other class, written by someone else:</span>
          <button onClick={hack} style={{ ...btnStyle(T.red), fontFamily: CODE_FONT }}>a.balance = -5000;</button>
          <button onClick={() => { setBal(1000); setMsg(""); }} style={btnStyle(T.card, T.navy)}>Reset</button>
        </div>
      </div>
      {msg && <div style={{ fontSize: 14, marginTop: 8, color: priv ? T.green : T.red, fontFamily: priv ? CODE_FONT : "inherit" }}>{msg}</div>}
    </div>
  );
}

// ── The four specifiers grid ──
const COLS = ["Same class", "Same package", "Subclass, other package", "Any class, other package"];
const ROWS = [["private", [1, 0, 0, 0]], ["default (no word)", [1, 1, 0, 0]], ["protected", [1, 1, 1, 0]], ["public", [1, 1, 1, 1]]];
function Grid() {
  const [g, setG] = useState({});
  const [check, setCheck] = useState(false);
  const cyc = (k) => { setCheck(false); setG({ ...g, [k]: g[k] === 1 ? 0 : 1 }); };
  const right = ROWS.reduce((n, [, a], r) => n + a.filter((v, c) => g[r + "-" + c] === v).length, 0);
  return (
    <div style={{ margin: "6px 0 10px", overflowX: "auto" }}>
      <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 6 }}>Tap each cell: ✓ = can access, ✗ = can't. Then check.</div>
      <table style={{ borderCollapse: "collapse", fontSize: 13.5, minWidth: 520 }}>
        <thead><tr><th />{COLS.map((c) => <th key={c} style={{ padding: "6px 8px", fontSize: 12.5, color: T.slate, border: `1px solid ${T.border}`, background: T.deep }}>{c}</th>)}</tr></thead>
        <tbody>
          {ROWS.map(([name, ans], r) => (
            <tr key={name}>
              <td style={{ padding: "6px 10px", fontFamily: CODE_FONT, fontWeight: 700, border: `1px solid ${T.border}`, background: T.card }}>{name}</td>
              {ans.map((a, c) => {
                const k = r + "-" + c, v = g[k];
                const ok = check && v === a, bad = check && v !== a;
                return (
                  <td key={c} onClick={() => cyc(k)} style={{ cursor: "pointer", textAlign: "center", fontSize: 18, padding: 6, border: `1px solid ${T.border}`, background: ok ? tint(T.green, "1A") : bad ? tint(T.red, "1A") : T.card, color: v === 1 ? T.green : v === 0 ? T.red : T.muted }}>
                    {v === 1 ? "✓" : v === 0 ? "✗" : "?"}{bad && <span style={{ fontSize: 11, display: "block", color: T.red }}>should be {a ? "✓" : "✗"}</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ display: "flex", gap: 8, marginTop: 8, alignItems: "center" }}>
        <button onClick={() => setCheck(true)} style={btnStyle()}>Check</button>
        <button onClick={() => { setG({}); setCheck(false); }} style={btnStyle(T.card, T.navy)}>Clear</button>
        {check && <span style={{ fontSize: 14, color: right === 16 ? T.green : T.slate }}>{right} / 16 right{right === 16 && " ✓ exam-ready"}</span>}
      </div>
    </div>
  );
}

// ── Getters and setters: the ATM ──
function Atm() {
  const [bal, setBal] = useState(1000);
  const [amt, setAmt] = useState(300);
  const [log, setLog] = useState([]);
  const [path, setPath] = useState(null);
  const withdraw = () => {
    if (amt > 0 && amt <= bal) { setBal(bal - amt); setPath("ok"); setLog([`withdraw(${amt}) → true`, ...log].slice(0, 5)); }
    else { setPath("no"); setLog([`withdraw(${amt}) → false (refused)`, ...log].slice(0, 5)); }
  };
  const deposit = () => {
    if (amt > 0) { setBal(bal + amt); setLog([`deposit(${amt}) ✓`, ...log].slice(0, 5)); }
    else setLog([`deposit(${amt}) ignored`, ...log].slice(0, 5));
    setPath(null);
  };
  const hl = (p) => ({ background: path === p ? tint(p === "ok" ? T.green : T.red, "2A") : "transparent", borderRadius: 4 });
  return (
    <div style={{ margin: "6px 0 10px", display: "flex", gap: 14, flexWrap: "wrap" }}>
      <div style={{ ...pre, flex: "1 1 300px", margin: 0, whiteSpace: "normal" }}>
        <div style={{ whiteSpace: "pre" }}>{"private int balance;\n\npublic int getBalance() {\n    return balance;\n}\n\npublic boolean withdraw(int amount) {"}</div>
        <div style={{ whiteSpace: "pre", ...hl("ok") }}>{"    if (amount > 0 && amount <= balance) {\n        balance = balance - amount;\n        return true;\n    }"}</div>
        <div style={{ whiteSpace: "pre", ...hl("no") }}>{"    return false;"}</div>
        <div>{"}"}</div>
      </div>
      <div style={{ flex: "1 1 220px" }}>
        <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>getBalance()</div>
        <div style={{ fontFamily: CODE_FONT, fontSize: 24, fontWeight: 700 }}>{bal}</div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", margin: "8px 0", flexWrap: "wrap" }}>
          <span style={{ fontSize: 13 }}>amount</span>
          {[300, 800, 5000, -200].map((v) => <button key={v} onClick={() => setAmt(v)} style={{ ...pill(amt === v, T.amber), fontFamily: CODE_FONT }}>{v}</button>)}
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={withdraw} style={btnStyle()}>withdraw</button>
          <button onClick={deposit} style={btnStyle(T.green)}>deposit</button>
          <button onClick={() => { setBal(1000); setLog([]); setPath(null); }} style={btnStyle(T.card, T.navy)}>Reset</button>
        </div>
        <div style={{ fontFamily: CODE_FONT, fontSize: 12.5, color: T.slate, marginTop: 8 }}>{log.map((l, i) => <div key={i}>{l}</div>)}</div>
      </div>
    </div>
  );
}

// ── Which should be private? ──
const MEMBERS = [
  ["int balance", "private", "Data: only the class's own methods may change it."],
  ["int pin", "private", "Never let outsiders read or write a PIN."],
  ["void deposit(int amt)", "public", "A service the outside world needs."],
  ["int getBalance()", "public", "A read-only window onto the private field."],
  ["boolean pinMatches(int p)", "private", "A helper only withdraw() uses. Outsiders don't need it."],
];
function Choose() {
  const [p, setP] = useState({});
  return (
    <div style={{ margin: "6px 0 10px", display: "grid", gap: 6 }}>
      {MEMBERS.map(([m, ans, why], i) => (
        <div key={m} style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${p[i] ? (p[i] === ans ? T.green : T.red) : T.border}`, borderRadius: 10, padding: "6px 10px", background: T.card }}>
          <span style={{ flex: "1 1 200px", fontFamily: CODE_FONT, fontSize: 14 }}>{m}</span>
          {["private", "public"].map((s) => <button key={s} onClick={() => setP({ ...p, [i]: s })} style={{ ...pill(p[i] === s, s === "private" ? T.purple : T.blue), fontFamily: CODE_FONT }}>{s}</button>)}
          {p[i] && <div style={{ flexBasis: "100%", fontSize: 13, color: p[i] === ans ? T.green : T.red }}>{p[i] === ans ? "✓ " : `✗ It should be ${ans}. `}{why}</div>}
        </div>
      ))}
    </div>
  );
}

// ── Exercises ──
const ACCOUNT = `class Account {
    private int balance;

    public void deposit(int amount) {
        if (amount > 0) {
            balance = balance + amount;
        }
    }

    public int getBalance() {
        return balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        a.deposit(500);
        a.deposit(-200);
        System.out.println("Balance: " + a.getBalance());
    }
}`;

const THERMO = `class Thermostat {
    private int temp = 24;

    public void setTemp(int t) {
        if (t >= 16 && t <= 30) {
            temp = t;
        }
    }

    public int getTemp() {
        return temp;
    }
}

public class Main {
    public static void main(String[] args) {
        Thermostat th = new Thermostat();
        th.setTemp(10);
        System.out.println(th.getTemp());
        th.setTemp(18);
        System.out.println(th.getTemp());
        th.setTemp(45);
        System.out.println(th.getTemp());
    }
}`;

export const EXERCISES = {
  account: {
    id: "account", kind: "type", title: "A guarded balance",
    task: <><strong>The question:</strong> keep a bank balance safe: deposits of a negative amount are refused, and the balance can only be read through a method. The field is <code>private</code>; the only ways in are <code>deposit</code> (which refuses negatives) and <code>getBalance</code>.</>,
    show: ACCOUNT, typeLines: [2, 5, 10, 11, 22], solution: ACCOUNT,
    hints: ["private int balance;", "if (amount > 0) {", "public int getBalance() {  then  return balance;"],
    tests: [{ expect: "Balance: 500" }],
    requires: [{ re: /private\s+int\s+balance/, msg: "Make the field private." }],
  },
  thermo: {
    id: "thermo", kind: "predict", title: "Predict: the setter says no",
    task: <><strong>The question:</strong> a thermostat starts at 24 and only accepts 16 to 30 degrees. <code>main</code> asks for 10, then 18, then 45, and prints the temperature after each. What are the three lines?</>,
    code: THERMO, solution: "24\n18\n18",
    hints: ["10 is refused, so temp stays 24.", "18 is accepted. 45 is refused, so it stays 18."],
  },
  fixGet: {
    id: "fixGet", kind: "fix", title: "Bug: reaching into private fields",
    task: <><strong>The question:</strong> print a student's name and mark from a class whose fields are private. It should print <code>Kavya scored 88</code>, without making the fields public. Add what's missing and use getters.</>,
    starter: `class Student {
    private String name;
    private int marks;

    public Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }

    public String getName() {
        return name;
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Kavya", 88);
        System.out.println(s.name + " scored " + s.marks);
    }
}`,
    solution: `class Student {
    private String name;
    private int marks;

    public Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }

    public String getName() {
        return name;
    }

    public int getMarks() {
        return marks;
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Kavya", 88);
        System.out.println(s.getName() + " scored " + s.getMarks());
    }
}`,
    hints: ["'The field Student.name is not visible': Main can't touch private fields.", "Add public int getMarks() { return marks; }", "In main use s.getName() and s.getMarks()."],
    tests: [{ expect: "Kavya scored 88" }],
    requires: [{ re: /int\s+getMarks\s*\(\s*\)/, msg: "Add a getter: public int getMarks()." }, { re: /private\s+int\s+marks/, msg: "Keep marks private." }, { re: /private\s+String\s+name/, msg: "Keep name private." }],
  },
  player: {
    id: "player", kind: "make", title: "Make: a setter that checks",
    task: <><strong>The question:</strong> keep a player's age sensible: only ages 10 to 60 may be stored. Write <code>setAge(int a)</code> and <code>getAge()</code> for <code>Player</code>. Ages 10 to 60 are accepted; anything else prints <code>Invalid age: </code> and the value, and leaves age unchanged. Expected output: <code>Invalid age: 5</code> then <code>Age: 25</code>.</>,
    starter: `class Player {
    private int age;

    // setAge and getAge
}

public class Main {
    public static void main(String[] args) {
        Player p = new Player();
        p.setAge(25);
        p.setAge(5);
        System.out.println("Age: " + p.getAge());
    }
}`,
    solution: `class Player {
    private int age;

    public void setAge(int a) {
        if (a >= 10 && a <= 60) {
            age = a;
        } else {
            System.out.println("Invalid age: " + a);
        }
    }

    public int getAge() {
        return age;
    }
}

public class Main {
    public static void main(String[] args) {
        Player p = new Player();
        p.setAge(25);
        p.setAge(5);
        System.out.println("Age: " + p.getAge());
    }
}`,
    hints: ["public void setAge(int a) { if (a >= 10 && a <= 60) … else … }", "In the else: System.out.println(\"Invalid age: \" + a);", "public int getAge() { return age; }"],
    tests: [{ expect: "Invalid age: 5\nAge: 25" }],
    requires: [{ re: /private\s+int\s+age/, msg: "Keep age private." }, { re: /void\s+setAge\s*\(\s*int/, msg: "Write void setAge(int a)." }, { re: /int\s+getAge\s*\(\s*\)/, msg: "Write int getAge()." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY HIDE DATA?", title: "Anyone can write balance = -5000",
    blocks: [
      <P>Your <code>Account</code> from Lesson 8.3 has a perfect constructor. But any other class can still change its fields directly. Try it:</P>,
      <Sneaky />,
      <Note color={T.orange} icon="🔁">C vs Java: every member of a C <code>struct</code> is open to the whole program. Java lets the class decide, field by field, who may touch what.</Note>,
      <KeyIdea>An <strong>access specifier</strong> (<code>private</code>, <code>public</code>, …) in front of a field or method says who may use it.</KeyIdea>,
    ],
  },
  {
    label: "Four Levels", kicker: "PRIVATE · DEFAULT · PROTECTED · PUBLIC", title: "Who can see what",
    blocks: [
      <P>A <strong>package</strong> is a folder of related classes (like <code>java.util</code>). A <strong>subclass</strong> is a child class (Module 9). From tightest to widest:</P>,
      <Grid />,
      <Note color={T.purple} icon="🏠">House analogy. <strong>private</strong>: your diary, only you. <strong>default</strong>: things in the house, the whole family (package). <strong>protected</strong>: the family plus your children who moved out (subclasses elsewhere). <strong>public</strong>: the notice on the gate, anyone.</Note>,
      <KeyIdea>Each step down the table opens one more column: private → default → protected → public.</KeyIdea>,
    ],
  },
  {
    label: "Get & Set", kicker: "THE CONTROLLED DOOR", title: "Getters and setters",
    blocks: [
      <P>Make the field <code>private</code>, then offer <code>public</code> methods that check every request. Try withdrawing too much, or a negative amount:</P>,
      <Atm />,
      <KeyIdea>Getter: <code>getX()</code> returns the field. Setter or action method: checks the value first, then changes the field.</KeyIdea>,
    ],
  },
  {
    label: "Encapsulation", kicker: "PILLAR 1, IN CODE", title: "Private data, public services",
    blocks: [
      <P>This is the encapsulation pillar from Lesson 3.2, now in real code. Decide for each member of a bank account:</P>,
      <Choose />,
      <KeyIdea><strong>Encapsulation</strong> = bundle the data and its methods in one class, make the data private, and allow changes only through checked public methods.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Lock it, then open a door",
    blocks: [
      <P>Private fields, getters, and setters that say no.</P>,
      E.account,
      E.thermo,
      E.fixGet,
      E.player,
      <KeyIdea>Every method so far needs an object: <code>a.deposit(…)</code>. But <code>Math.sqrt(16)</code> doesn't. Lesson 8.5: static methods, and factory methods that build objects for you.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which access specifier allows use only inside the same class?", options: ["public", "protected", "default", "private"], answer: 3, explain: "private is the tightest: only the class's own code." },
  { q: "A field has no access specifier written. Who can use it?", options: ["Only the class", "Classes in the same package", "Everyone", "Only subclasses"], answer: 1, explain: "No word means default (package-private): the same package only." },
  { q: "Why make balance private and give withdraw() a check?", options: ["To make the program faster", "So every change goes through code that can refuse bad values", "Because Java requires it", "To save memory"], answer: 1, explain: "That's encapsulation: the class protects its own data." },
  { q: "Main writes s.marks where marks is private in Student. What happens?", options: ["It prints 0", "Compile error: marks is not visible", "Run-time exception", "It works if Main is public"], answer: 1, explain: "Access is checked by the compiler. Use a getter like s.getMarks()." },
];

export default function Unit8_4(props) {
  return (
    <LessonShell {...props} unitId="Unit8_4" crumb="MODULE 8 › LESSON 8.4" title="Lock the Fields: Access Specifiers"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 8.5 — No Object Needed: Static and Factory Methods", text: "Math.sqrt without a Math object, a counter every student shares, and methods that build objects with a name that says what you get." }} />
  );
}
