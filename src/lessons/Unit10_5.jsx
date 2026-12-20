import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });

// ── The Need: a silent setter vs throw ──
function Need() {
  const [age, setAge] = useState(-5);
  const [mode, setMode] = useState("silent");
  const bad = age < 0 || age > 120;
  const code = mode === "silent" ? `void setAge(int a) {
    if (a < 0 || a > 120) {
        System.out.println("Invalid age");
        return;
    }
    age = a;
}` : `void setAge(int a) {
    if (a < 0 || a > 120) {
        throw new IllegalArgumentException("Age must be 0 to 120");
    }
    age = a;
}`;
  const out = !bad ? `Saved: ${age}\nTicket booked for age ${age}` : mode === "silent"
    ? "Invalid age\nTicket booked for age 0"
    : `Exception in thread "main" java.lang.IllegalArgumentException: Age must be 0 to 120`;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setMode("silent")} style={pill(mode === "silent", T.orange)}>Print and return (Lesson 8.4)</button>
        <button onClick={() => setMode("throw")} style={pill(mode === "throw", T.green)}>throw</button>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ ...pre, flex: "1 1 320px" }}>{code}</div>
        <div style={{ flex: "1 1 240px", marginTop: 8 }}>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13 }}>p.setAge({age}); book(p);</div>
          <input type="range" min={-10} max={130} value={age} onChange={(e) => setAge(+e.target.value)} style={{ width: "100%", accentColor: T.blue }} />
          <div style={term(bad && mode === "throw")}>{out}</div>
        </div>
      </div>
      <div style={{ fontSize: 14, color: !bad ? T.slate : mode === "silent" ? T.orange : T.green }}>
        {!bad ? "A sensible age: both versions behave the same. Drag below 0 or above 120." : mode === "silent" ? "The setter complained, but the caller never knew. It booked a ticket for age 0 anyway. The error was printed and forgotten." : "The bad value stops the caller in its tracks. The caller can't ignore it; it must catch it or crash."}
      </div>
    </div>
  );
}

// ── Unwind: the exception travels up the stack ──
const UNWIND = [
  { stack: ["main"], at: "main", out: [], say: "main calls a.withdraw(900) inside a try." },
  { stack: ["main", "withdraw(900)"], at: "withdraw", out: [], say: "withdraw checks: 900 > balance 500." },
  { stack: ["main", "withdraw(900)"], at: "throw", out: [], say: "throw new LowBalanceException(\"Only 500 left\"). An exception object is made on the heap and thrown." },
  { stack: ["main"], at: "pop", out: [], say: "withdraw has no catch, so its frame is thrown away. The rest of withdraw (balance = balance - amount) never runs." },
  { stack: ["main"], at: "catch", out: ["Refused: Only 500 left"], say: "main's try has a matching catch. It runs, with e.getMessage() = \"Only 500 left\". The balance is still 500." },
];
function Unwind() {
  const [s, setS] = useState(0);
  const u = UNWIND[s];
  const last = s === UNWIND.length - 1;
  const thrown = s >= 2;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "flex-end" }}>
        <div style={{ display: "flex", flexDirection: "column-reverse", gap: 4, minWidth: 190 }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.muted, order: -1 }}>call stack (top = running)</div>
          {u.stack.map((f, i) => (
            <div key={f} style={{ border: `2px solid ${i === u.stack.length - 1 ? (u.at === "throw" ? T.red : T.blue) : T.border}`, background: i === u.stack.length - 1 ? tint(u.at === "throw" ? T.red : T.blue, "10") : T.card, borderRadius: 8, padding: "4px 10px", fontFamily: CODE_FONT, fontSize: 13 }}>
              {f}{u.at === "catch" && f === "main" && <span style={{ color: T.green }}> ◀ catch</span>}
            </div>
          ))}
        </div>
        {thrown && (
          <div style={{ border: `2px solid ${T.red}`, borderRadius: 10, padding: 8, background: tint(T.red, "08"), minWidth: 190 }}>
            <div style={{ fontFamily: MONO, fontSize: 11, color: T.red }}>heap: exception object</div>
            <div style={{ fontFamily: CODE_FONT, fontSize: 13 }}>LowBalanceException</div>
            <div style={{ fontFamily: CODE_FONT, fontSize: 13 }}>message = "Only 500 left"</div>
          </div>
        )}
        <div style={{ ...term(false), minWidth: 190, minHeight: 40 }}>{u.out.length ? u.out.join("\n") : <span style={{ opacity: 0.5 }}>(no output yet)</span>}</div>
      </div>
      <div style={{ fontSize: 14, color: T.slate, margin: "8px 0" }}>{u.say}</div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setS(Math.max(0, s - 1))} style={btnStyle(T.card, T.navy)}>◀ Back</button>
        <button disabled={last} onClick={() => setS(s + 1)} style={btnStyle(last ? T.muted : T.navy, "#fff", last)}>Step ▶</button>
        <span style={{ fontFamily: MONO, fontSize: 12, color: T.muted, alignSelf: "center" }}>{s + 1} / {UNWIND.length}</span>
      </div>
    </div>
  );
}

// ── Checked vs unchecked ──
const KINDS = [
  ["ArithmeticException", "u", "A bug in your logic: check the divisor first."],
  ["IOException", "c", "A disk or network can fail however good your code is."],
  ["NullPointerException", "u", "A bug: you forgot to create the object."],
  ["FileNotFoundException", "c", "The file may simply not be there. Plan for it."],
  ["ArrayIndexOutOfBoundsException", "u", "A bug: your loop went one box too far."],
  ["InterruptedException", "c", "Another thread can wake you early (Module 11)."],
  ["NumberFormatException", "u", "A RuntimeException child, so unchecked, even though users cause it."],
  ["LowBalanceException extends Exception", "c", "Extends Exception (not RuntimeException), so it's checked."],
];
function Kinds() {
  const [pick, setPick] = useState({});
  return (
    <div style={{ margin: "6px 0 10px", display: "grid", gap: 6 }}>
      {KINDS.map(([n, a, why]) => {
        const p = pick[n];
        const ok = p === a;
        return (
          <div key={n} style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${!p ? T.border : ok ? T.green : T.red}`, borderRadius: 10, padding: "6px 10px", background: ok ? tint(T.green, "08") : T.card }}>
            <span style={{ flex: "1 1 240px", fontFamily: CODE_FONT, fontSize: 13.5 }}>{n}</span>
            {ok ? <span style={{ fontSize: 13, color: T.green }}>✓ <strong>{a === "c" ? "Checked" : "Unchecked"}</strong>: {why}</span> : <>
              <button onClick={() => setPick({ ...pick, [n]: "c" })} style={pill(false, T.purple)}>Checked</button>
              <button onClick={() => setPick({ ...pick, [n]: "u" })} style={pill(false, T.red)}>Unchecked</button>
              {p && <span style={{ fontSize: 12.5, color: T.red }}>Look at its family tree (Lesson 10.4)</span>}
            </>}
          </div>
        );
      })}
    </div>
  );
}

// ── throw vs throws ──
function ThrowThrows() {
  const [k, setK] = useState("throw");
  const T1 = {
    throw: { where: "Inside a method body", what: "One exception OBJECT", when: "Actually throws it, now", ex: "throw new LowBalanceException(\"Only 500 left\");" },
    throws: { where: "In the method header", what: "One or more exception CLASS names", when: "Warns callers it MIGHT throw", ex: "void withdraw(int amt) throws LowBalanceException {" },
  };
  const r = T1[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6 }}>
        {["throw", "throws"].map((x) => <button key={x} onClick={() => setK(x)} style={{ ...pill(k === x, x === "throw" ? T.red : T.purple), fontFamily: CODE_FONT }}>{x}</button>)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: "4px 10px", margin: "10px 0", fontSize: 14 }}>
        <span style={{ color: T.muted }}>Where</span><span>{r.where}</span>
        <span style={{ color: T.muted }}>Followed by</span><span>{r.what}</span>
        <span style={{ color: T.muted }}>Does</span><span>{r.when}</span>
      </div>
      <div style={{ ...pre, borderLeft: `4px solid ${k === "throw" ? T.red : T.purple}` }}>{r.ex}</div>
    </div>
  );
}

// ── Exercises ──
const BANK = `class LowBalanceException extends Exception {
    LowBalanceException(String msg) {
        super(msg);
    }
}

class Account {
    int balance = 500;

    void withdraw(int amount) throws LowBalanceException {
        if (amount > balance) {
            throw new LowBalanceException("Only " + balance + " left");
        }
        balance = balance - amount;
        System.out.println("Withdrew " + amount);
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        try {
            a.withdraw(200);
            a.withdraw(400);
        } catch (LowBalanceException e) {
            System.out.println("Refused: " + e.getMessage());
        }
    }
}`;

const UNW = `public class Main {
    static void inner() {
        System.out.println("inner start");
        int zero = 0;
        int x = 10 / zero;
        System.out.println("inner end");
    }

    static void outer() {
        System.out.println("outer start");
        inner();
        System.out.println("outer end");
    }

    public static void main(String[] args) {
        try {
            outer();
        } catch (ArithmeticException e) {
            System.out.println("caught in main");
        }
        System.out.println("done");
    }
}`;

const MARKS_START = `class Result {
    int marks;

    void setMarks(int m) {
        // if m is below 0 or above 100, throw an IllegalArgumentException
        // with the message "Marks must be 0 to 100"
        marks = m;
    }
}

public class Main {
    public static void main(String[] args) {
        Result r = new Result();
        int[] tries = { 85, 120, -4, 60 };
        for (int t : tries) {
            try {
                r.setMarks(t);
                System.out.println("Saved " + t);
            } catch (IllegalArgumentException e) {
                System.out.println(t + ": " + e.getMessage());
            }
        }
    }
}`;

export const EXERCISES = {
  bankTyped: {
    id: "bankTyped", kind: "type", title: "Your own exception, thrown and caught",
    task: <><strong>The question:</strong> refuse a withdrawal larger than the balance by throwing your own exception, <code>LowBalanceException</code>, and catch it in <code>main</code>. Type the new exception class's header, the <code>throws</code> header, the <code>throw</code>, the <code>catch</code>, and the <code>Main</code> class header.</>,
    show: BANK, typeLines: [1, 10, 12, 19, 25], solution: BANK,
    hints: ["class LowBalanceException extends Exception {", "void withdraw(int amount) throws LowBalanceException {", "throw new LowBalanceException(\"Only \" + balance + \" left\");", "public class Main {", "} catch (LowBalanceException e) {"],
    tests: [{ expect: "Withdrew 200\nRefused: Only 300 left" }],
    requires: [{ re: /extends\s+Exception/, msg: "Your exception class should extend Exception." }, { re: /throw\s+new\s+LowBalanceException/, msg: "Throw it with throw new LowBalanceException(...)" }],
  },
  unwind: {
    id: "unwind", kind: "predict", title: "Predict: who catches it?",
    task: <><strong>The question:</strong> <code>main</code> calls <code>outer()</code>, which calls <code>inner()</code>, which divides by zero. Only <code>main</code> has a catch. Which lines print, and which are skipped?</>,
    code: UNW, solution: "outer start\ninner start\ncaught in main\ndone",
    hints: ["inner has no catch, outer has no catch: both frames are thrown away.", "So \"inner end\" and \"outer end\" never print."],
  },
  fixVote: {
    id: "fixVote", kind: "fix", title: "Bug: the unannounced exception",
    task: <><strong>The question:</strong> check whether a person may vote (18 or older), and throw an <code>AgeException</code> for someone younger. It should print <code>Can vote</code> then <code>Too young to vote</code>. Java says the exception is unhandled inside <code>check</code>. Announce it in the header.</>,
    starter: `class AgeException extends Exception {
    AgeException(String msg) {
        super(msg);
    }
}

public class Main {
    static void check(int age) {
        if (age < 18) {
            throw new AgeException("Too young to vote");
        }
        System.out.println("Can vote");
    }

    public static void main(String[] args) {
        try {
            check(20);
            check(15);
        } catch (AgeException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
    solution: `class AgeException extends Exception {
    AgeException(String msg) {
        super(msg);
    }
}

public class Main {
    static void check(int age) throws AgeException {
        if (age < 18) {
            throw new AgeException("Too young to vote");
        }
        System.out.println("Can vote");
    }

    public static void main(String[] args) {
        try {
            check(20);
            check(15);
        } catch (AgeException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
    hints: ["AgeException extends Exception, so it's CHECKED: catch it or declare it.", "main already catches it, so declare it on check: static void check(int age) throws AgeException {"],
    tests: [{ expect: "Can vote\nToo young to vote" }],
    requires: [{ re: /throws\s+AgeException/, msg: "Add throws AgeException to check's header." }],
  },
  marks: {
    id: "marks", kind: "make", title: "Make: marks that refuse nonsense",
    task: <><strong>The question:</strong> save a student's marks only when they are 0 to 100, and refuse anything else with an exception. Make <code>setMarks</code> throw an <code>IllegalArgumentException</code> with the message <code>Marks must be 0 to 100</code> for a bad value. Expected: <code>Saved 85</code>, <code>120: Marks must be 0 to 100</code>, <code>-4: Marks must be 0 to 100</code>, <code>Saved 60</code>.</>,
    starter: MARKS_START,
    solution: MARKS_START.replace(`        // if m is below 0 or above 100, throw an IllegalArgumentException
        // with the message "Marks must be 0 to 100"
`, `        if (m < 0 || m > 100) {
            throw new IllegalArgumentException("Marks must be 0 to 100");
        }
`),
    hints: ["if (m < 0 || m > 100) {", "throw new IllegalArgumentException(\"Marks must be 0 to 100\");", "IllegalArgumentException is unchecked, so no throws is needed in the header."],
    tests: [{ expect: "Saved 85\n120: Marks must be 0 to 100\n-4: Marks must be 0 to 100\nSaved 60" }],
    requires: [{ re: /throw\s+new\s+IllegalArgumentException/, msg: "Use throw new IllegalArgumentException(\"Marks must be 0 to 100\");" }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY throw?", title: "An error the caller can't ignore",
    blocks: [
      <P>In Lesson 8.4 a setter refused bad values by printing a message. Drag the age and compare that with <code>throw</code>:</P>,
      <Need />,
      <KeyIdea><code>throw new SomeException("message");</code> stops the method at once and hands the problem to whoever called it.</KeyIdea>,
    ],
  },
  {
    label: "Your Own", kicker: "CUSTOM EXCEPTIONS", title: "Invent a new kind of problem",
    blocks: [
      <P>Java has no "low balance" exception, so make one: a class that <code>extends Exception</code>. Then follow it from the <code>throw</code> up the call stack to the <code>catch</code>:</P>,
      <div style={{ ...pre }}>{`class LowBalanceException extends Exception {
    LowBalanceException(String msg) {
        super(msg);          // Exception stores the message (Lesson 9.2)
    }
}`}</div>,
      <Unwind />,
      <Note color={T.blue} icon="🎈">A thrown exception rises like a balloon through the call stack. Each method without a matching catch is left immediately, until one catches it. If even main doesn't, the program ends with the red trace you saw in Lesson 10.4.</Note>,
      <KeyIdea>A custom exception is a normal class extending <code>Exception</code>. Its name says exactly what went wrong.</KeyIdea>,
    ],
  },
  {
    label: "Checked?", kicker: "CHECKED vs UNCHECKED", title: "Which ones must you deal with?",
    blocks: [
      <P><strong>Checked</strong> exceptions (children of <code>Exception</code> but not <code>RuntimeException</code>) are problems outside your control. The compiler insists you <em>catch</em> them or <em>declare</em> them with <code>throws</code>. <strong>Unchecked</strong> ones (<code>RuntimeException</code> and its children) are usually bugs; the compiler leaves them to you. Sort them:</P>,
      <Kinds />,
      <KeyIdea>Checked: "handle or declare", enforced at compile time. Unchecked: fix the bug, or catch it if you choose.</KeyIdea>,
    ],
  },
  {
    label: "throw vs throws", kicker: "COMPARE", title: "One letter, two jobs",
    blocks: [
      <P>They look alike but sit in different places. Switch between them:</P>,
      <ThrowThrows />,
      <Note color={T.purple} icon="📢"><code>throws</code> is the warning sign on the gate ("this method may throw LowBalanceException"); <code>throw</code> is the moment it actually happens.</Note>,
      <KeyIdea>throw + object, inside the body. throws + class names, in the header.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Throw, declare, catch",
    blocks: [
      <P>Type a bank with its own exception, predict how far an exception travels, fix a missing <code>throws</code>, then make a setter that throws.</P>,
      E.bankTyped,
      E.unwind,
      E.fixVote,
      E.marks,
      <KeyIdea>Overriding, overloading, throwing, catching: Lesson 10.6 puts them all in one cinema ticket counter.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which line THROWS an exception?", options: ["void f() throws IOException", "throw new IOException(\"disk\");", "catch (IOException e)", "import java.io.IOException;"], answer: 1, explain: "throw + an exception object actually throws. throws in a header only declares." },
  { q: "class MyEx extends Exception { }. MyEx is…", options: ["Unchecked", "Checked", "An Error", "Not an exception"], answer: 1, explain: "It extends Exception but not RuntimeException, so the compiler checks it." },
  { q: "A method throws a checked exception and doesn't catch it. What must it have?", options: ["A finally block", "throws in its header", "A static modifier", "Nothing"], answer: 1, explain: "Handle or declare: without a catch, it must declare throws." },
  { q: "inner() throws; outer() called inner(); main called outer() inside try-catch. Which method's remaining lines still run?", options: ["inner's", "outer's", "main's (after the catch)", "None"], answer: 2, explain: "inner and outer are abandoned as the exception rises; main catches and continues." },
];

export default function Unit10_5(props) {
  return (
    <LessonShell {...props} unitId="Unit10_5" crumb="MODULE 10 › LESSON 10.5" title="throw, throws and Your Own Exceptions"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 10.6 — Capstone: The Ticket Counter", text: "Adult, student and child tickets that price themselves, overloaded book() calls, and a SoldOutException when the hall is full." }} />
  );
}
