import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "6px 12px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── Flashcards ──
const CARDS = [
  ["Polymorphism", T.blue, "The ability of one method call or name to take many forms, behaving differently depending on the arguments or the object it is called on.", "One remote button, many TVs", "a.sound() prints Woof or Meow"],
  ["Method overloading", T.blue, "Two or more methods in the same class with the same name but different parameter lists (number, type or order of parameters).", "\"Call\" a friend, \"call\" a taxi", "add(int, int) and add(double, double)"],
  ["Method overriding", T.purple, "A subclass provides its own implementation of an inherited method with the same name, parameters and return type.", "Same recipe name, your own way of cooking", "@Override void sound() { … }"],
  ["Dynamic method dispatch", T.purple, "The mechanism by which a call to an overridden method is resolved at run time, using the type of the object rather than the reference.", "The JVM asks the object, not the label", "Animal a = new Dog(); a.sound();"],
  ["Exception", T.red, "An object representing an abnormal condition that occurs during program execution and disrupts the normal flow of instructions.", "A ball thrown to the boundary", "ArithmeticException: / by zero"],
  ["Checked exception", T.orange, "An exception checked at compile time; the method must catch it or declare it with throws. Subclasses of Exception except RuntimeException.", "A form the compiler won't let you skip", "IOException, FileNotFoundException"],
  ["Unchecked exception", T.orange, "An exception not checked at compile time: RuntimeException and its subclasses, usually caused by programming errors.", "A bug the compiler can't see", "NullPointerException, ArithmeticException"],
  ["finally", T.teal, "A block after try/catch that always executes, whether or not an exception occurred; used for clean-up code.", "Switching off the lights whatever happened", "finally { file.close(); }"],
];

function Flashcards() {
  const [flip, setFlip] = useState({});
  return (
    <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", margin: "6px 0 10px" }}>
      {CARDS.map(([term, col, def, ex, code], i) => (
        <div key={term} onClick={() => setFlip({ ...flip, [i]: !flip[i] })} style={{ cursor: "pointer", minHeight: 150, border: `2px solid ${col}`, borderRadius: 14, padding: "12px 14px", background: flip[i] ? tint(col, "0C") : T.card }}>
          {!flip[i] ? (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 6 }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: col, textAlign: "center" }}>{term}</div>
              <div style={{ fontSize: 12, color: T.muted }}>Say the definition aloud, then tap</div>
            </div>
          ) : (
            <div style={{ fontSize: 13.5, color: T.slate, lineHeight: 1.55 }}>
              <div style={{ fontWeight: 700, color: col, marginBottom: 3 }}>{term}</div>
              {def}
              <div style={{ marginTop: 6 }}>🌍 {ex}</div>
              <div style={{ marginTop: 6, fontFamily: CODE_FONT, fontSize: 12.5, color: T.navy, background: T.codeBg, borderRadius: 6, padding: "3px 7px" }}>{code}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Differences ──
const DIFFS = {
  ov: { a: "Overloading", b: "Overriding", rows: [
    ["Same name, different parameter list", "a"], ["Same name and same parameter list", "b"],
    ["Usually within one class", "a"], ["Between a superclass and a subclass", "b"],
    ["Resolved at compile time", "a"], ["Resolved at run time", "b"],
    ["Compile-time (static) polymorphism", "a"], ["Runtime (dynamic) polymorphism", "b"],
    ["Return type alone cannot differ", "a"], ["Access cannot be made weaker", "b"],
  ] },
  cu: { a: "Checked", b: "Unchecked", rows: [
    ["Checked at compile time", "a"], ["Not checked at compile time", "b"],
    ["Must be caught or declared with throws", "a"], ["Catching or declaring is optional", "b"],
    ["Subclasses of Exception (not RuntimeException)", "a"], ["RuntimeException and its subclasses", "b"],
    ["e.g. IOException, InterruptedException", "a"], ["e.g. ArithmeticException, NullPointerException", "b"],
  ] },
  tt: { a: "throw", b: "throws", rows: [
    ["Used inside a method body", "a"], ["Used in a method header", "b"],
    ["Followed by an exception object", "a"], ["Followed by exception class names", "b"],
    ["Throws one exception at a time", "a"], ["Can list several, comma-separated", "b"],
    ["throw new IOException(\"disk\");", "a"], ["void read() throws IOException", "b"],
  ] },
  ff: { a: "final", b: "finally", rows: [
    ["A keyword (modifier)", "a"], ["A block in exception handling", "b"],
    ["Applies to variables, methods, classes", "a"], ["Follows try or catch", "b"],
    ["Stops change: constant, no override, no subclass", "a"], ["Always runs: used for clean-up", "b"],
  ] },
};

function DiffTable() {
  const [k, setK] = useState("ov");
  const [pick, setPick] = useState({});
  const d = DIFFS[k];
  const placed = (side) => d.rows.filter(([t, a]) => pick[k + t] === side && a === side).map(([t]) => t);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {Object.entries(DIFFS).map(([key, v]) => <button key={key} onClick={() => setK(key)} style={pill(k === key)}>{v.a} vs {v.b}</button>)}
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        {d.rows.map(([t, a]) => {
          const p = pick[k + t];
          if (p === a) return null;
          return (
            <div key={t} style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${p ? T.red : T.border}`, borderRadius: 10, padding: "6px 10px", background: T.card }}>
              <span style={{ flex: "1 1 240px", fontSize: 14 }}>{t}</span>
              <button onClick={() => setPick({ ...pick, [k + t]: "a" })} style={pill(false, T.purple)}>← {d.a}</button>
              <button onClick={() => setPick({ ...pick, [k + t]: "b" })} style={pill(false, T.teal)}>{d.b} →</button>
              {p && <span style={{ fontSize: 12.5, color: T.red }}>Not that one</span>}
            </div>
          );
        })}
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12, fontSize: 14 }}>
        <thead><tr>{[d.a, d.b].map((h, i) => <th key={h} style={{ textAlign: "left", padding: "8px 10px", background: tint(i ? T.teal : T.purple, "14"), color: i ? T.teal : T.purple, border: `1px solid ${T.border}` }}>{h}</th>)}</tr></thead>
        <tbody>
          {Array.from({ length: d.rows.length / 2 }).map((_, r) => (
            <tr key={r}>{["a", "b"].map((s) => <td key={s} style={{ padding: "7px 10px", border: `1px solid ${T.border}`, color: T.slate, background: T.card, height: 22 }}>{placed(s)[r] || ""}</td>)}</tr>
          ))}
        </tbody>
      </table>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Sort every statement; the exam-ready table fills itself in.</div>
    </div>
  );
}

// ── Long answers ──
const LONG = {
  poly: {
    q: "What is polymorphism? Explain compile-time and runtime polymorphism with examples.",
    parts: [
      ["Definition", "Polymorphism (Greek: many forms) is the ability of a single method name or call to behave differently in different situations. It is one of the four pillars of OOP."],
      ["Types", "Compile-time (static) polymorphism, achieved by method overloading; runtime (dynamic) polymorphism, achieved by method overriding."],
      ["Compile-time: overloading", "Several methods in a class share a name but differ in the number, type or order of parameters. The compiler chooses the version from the arguments. Example: int add(int a, int b) and double add(double a, double b). Return type alone cannot distinguish them."],
      ["Runtime: overriding", "A subclass redefines an inherited method with the same signature. Example: class Animal { void sound() } and class Dog extends Animal { void sound() { System.out.println(\"Woof\"); } }."],
      ["Dynamic method dispatch", "A superclass reference can refer to a subclass object: Animal a = new Dog(); a.sound(); The JVM decides at run time, from the object's type, which version to run, so Woof is printed."],
      ["Rules of overriding", "Same name, parameters and return type; access cannot be reduced; final, static and private methods are not overridden; @Override lets the compiler check."],
      ["Advantages", "One interface for many forms, code that works for future subclasses without change, easier extension and maintenance."],
      ["Example program with output", "Animal with sound(); Dog and Cat override it; Animal[] holding a Dog and a Cat; a for-each loop calls a.sound(); output Woof and Meow written below."],
    ],
  },
  exc: {
    q: "What is exception handling? Explain try, catch, finally, throw and throws with an example.",
    parts: [
      ["Definition", "An exception is an abnormal event during execution that disrupts the normal flow. Exception handling lets the program detect it, respond, and continue instead of terminating."],
      ["Hierarchy", "Throwable at the top; Error (serious JVM problems, not handled) and Exception; RuntimeException under Exception. Draw the tree."],
      ["try and catch", "try encloses code that may throw. When an exception occurs, the rest of the try is skipped and control passes to the first matching catch block. Multiple catches are allowed, specific before general."],
      ["finally", "A block that always executes after try/catch, whether or not an exception occurred. Used to close files and release resources."],
      ["throw", "Used inside a method to throw an exception object explicitly: throw new ArithmeticException(\"Invalid\");"],
      ["throws", "Used in a method header to declare checked exceptions the method may pass to its caller: void read() throws IOException."],
      ["Checked vs unchecked", "Checked exceptions must be caught or declared (compile-time check); unchecked (RuntimeException) need not be."],
      ["Example program with output", "Divide by zero inside try, catch ArithmeticException and print a message, finally prints a line, then a statement after the try shows the program continues. Output written below."],
    ],
  },
  user: {
    q: "How do you create a user-defined exception in Java? Explain with a program.",
    parts: [
      ["Need", "Built-in exceptions can't describe rules of your own problem (low balance, invalid age). A user-defined exception names that situation."],
      ["Steps", "1. Create a class that extends Exception (checked) or RuntimeException (unchecked). 2. Add a constructor that passes the message to super(msg). 3. throw it where the rule is broken. 4. Declare it with throws. 5. Catch it in the caller."],
      ["The exception class", "class LowBalanceException extends Exception { LowBalanceException(String msg) { super(msg); } }"],
      ["Throwing it", "void withdraw(int amt) throws LowBalanceException { if (amt > balance) throw new LowBalanceException(\"Only \" + balance + \" left\"); balance -= amt; }"],
      ["Catching it", "try { a.withdraw(900); } catch (LowBalanceException e) { System.out.println(\"Refused: \" + e.getMessage()); }"],
      ["Output and flow", "Write the output, and note that the exception travels up the call stack until a matching catch is found."],
    ],
  },
};

function LongAnswer() {
  const [k, setK] = useState("poly");
  const [open, setOpen] = useState({});
  const [tick, setTick] = useState({});
  const L = LONG[k];
  const n = L.parts.filter((_, i) => tick[k + i]).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        <button onClick={() => setK("poly")} style={pill(k === "poly", T.bronze)}>Polymorphism and its types</button>
        <button onClick={() => setK("exc")} style={pill(k === "exc", T.bronze)}>Exception handling</button>
        <button onClick={() => setK("user")} style={pill(k === "user", T.bronze)}>User-defined exceptions</button>
      </div>
      <div style={{ border: `1.5px solid ${T.amber}`, background: tint(T.amber, "12"), borderRadius: 12, padding: "10px 14px", fontSize: 15, marginBottom: 10 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>LIKELY EXAM QUESTION</span><br />
        <strong>{L.q}</strong>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 8 }}>Write your answer on paper first. Then open each part, compare, and tick it if yours had it.</div>
      {L.parts.map(([h, txt], i) => (
        <div key={k + h} style={{ border: `1px solid ${tick[k + i] ? T.green : T.border}`, borderRadius: 10, background: T.card, marginBottom: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px" }}>
            <input type="checkbox" checked={!!tick[k + i]} onChange={() => setTick({ ...tick, [k + i]: !tick[k + i] })} style={{ accentColor: T.green, width: 17, height: 17 }} />
            <span onClick={() => setOpen({ ...open, [k + i]: !open[k + i] })} style={{ flex: 1, cursor: "pointer", fontWeight: 700, fontSize: 14.5 }}>{h}</span>
            <span onClick={() => setOpen({ ...open, [k + i]: !open[k + i] })} style={{ cursor: "pointer", color: T.muted }}>{open[k + i] ? "▲" : "▼ model"}</span>
          </div>
          {open[k + i] && <div style={{ padding: "0 12px 10px 37px", fontSize: 14, color: T.slate, lineHeight: 1.65 }}>{txt}</div>}
        </div>
      ))}
      <div style={{ fontSize: 14, marginTop: 8, color: n === L.parts.length ? T.green : T.slate }}>Your answer covered <strong>{n} / {L.parts.length}</strong> parts.{n === L.parts.length && " Full marks shape ✓"}</div>
    </div>
  );
}

// ── Program finder ──
const QB = [
  ["Method overloading: area of square and rectangle", "area(int) and area(int, int) in one class", "Lesson 10.1"],
  ["Constructor overloading", "Student(), Student(name), Student(name, roll) with this(...)", "Lesson 10.2"],
  ["Method overriding: Animal sounds", "Dog and Cat override sound(); Animal[] loop", "Lesson 10.3"],
  ["Runtime polymorphism: shapes and area", "Shape s = new Square(3); s.area()", "Lesson 10.3"],
  ["Divide by zero with try-catch-finally", "catch (ArithmeticException e); finally always runs", "Lesson 10.4"],
  ["Multiple catch blocks", "specific catches first, catch (Exception e) last", "Lesson 10.4"],
  ["User-defined exception: bank withdrawal", "class LowBalanceException extends Exception; throw; throws", "Lesson 10.5"],
  ["Voting age check with own exception", "throw new AgeException(...) when age < 18", "Lesson 10.5"],
];
function Finder() {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ display: "grid", gap: 6, gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", margin: "6px 0 10px" }}>
      {QB.map(([q, how, where], i) => (
        <div key={q} onClick={() => setOpen(open === i ? null : i)} style={{ cursor: "pointer", border: `1.5px solid ${open === i ? T.green : T.border}`, borderRadius: 10, padding: "8px 12px", background: open === i ? tint(T.green, "08") : T.card }}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>{q}</div>
          {open === i ? <div style={{ fontSize: 13, marginTop: 4 }}><span style={{ fontFamily: CODE_FONT, color: T.green }}>{how}</span><br /><span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>{where}</span></div>
            : <div style={{ fontSize: 12, color: T.muted }}>Name the key idea, then tap</div>}
        </div>
      ))}
    </div>
  );
}

const PROGRAM = `class Animal {
    void sound() {
        System.out.println("Some sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {                       // overriding
        System.out.println("Woof");
    }
}

public class Main {
    static int add(int a, int b) {       // overloading
        return a + b;
    }

    static double add(double a, double b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println(add(2, 3));       // compile time picks int version
        System.out.println(add(2.5, 1.5));   // compile time picks double version
        Animal a = new Dog();
        a.sound();                           // run time picks Dog's version
        int zero = 0;
        try {
            System.out.println(10 / zero);
        } catch (ArithmeticException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            System.out.println("Done");
        }
    }
}
// Output:
// 5
// 4.0
// Woof
// Error: / by zero
// Done`;

const sections = [
  {
    label: "Flashcards", kicker: "DEFINITIONS", title: "Eight terms, one line each",
    blocks: [
      <P>Every syllabus Unit III answer on polymorphism and exceptions is built from these words. Say each definition aloud before you flip the card.</P>,
      <Flashcards />,
      <KeyIdea>Overloading is chosen by the compiler, overriding by the object. try watches, catch handles, finally cleans up, throw throws, throws warns.</KeyIdea>,
    ],
  },
  {
    label: "Differences", kicker: "DIFFERENTIATE", title: "Four pairs examiners love",
    blocks: [
      <P>Sort the statements; the answer table builds itself.</P>,
      <DiffTable />,
      <KeyIdea>Write differences as a two-column table, each row comparing the <em>same</em> aspect, with an example row at the end.</KeyIdea>,
    ],
  },
  {
    label: "Long Answer", kicker: "LONG ANSWER", title: "Polymorphism · Exceptions · Your own exception",
    blocks: [
      <P>Three likely long-answer questions from syllabus Unit III. For exception handling, <strong>draw the Throwable family tree</strong>: examiners give marks for the diagram.</P>,
      <LongAnswer />,
      <CodeBlock title="Overloading, overriding and an exception in one program (with output)" code={PROGRAM} />,
      <Note color={T.purple} icon="💡">Memory trick: <strong>"LOad at compile, RIde at run"</strong>: overLOading is decided at compile time, overRIding at run time.</Note>,
      <KeyIdea>Definition + types + a short code line for each + a program with output = a complete answer.</KeyIdea>,
    ],
  },
  {
    label: "Programs", kicker: "PROGRAM QUESTIONS", title: "Eight programs, one key idea each",
    blocks: [
      <P>The programs from the course plan (sessions 25 to 28). Before tapping, say the one idea that cracks it:</P>,
      <Finder />,
      <KeyIdea>In the exam, write the key idea as a comment above your code. If the program has a small slip, the examiner can still see you knew the method.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Method overloading is an example of…", options: ["Runtime polymorphism", "Compile-time polymorphism", "Inheritance", "Encapsulation"], answer: 1, explain: "The compiler chooses the overloaded version from the arguments." },
  { q: "Which is an unchecked exception?", options: ["IOException", "FileNotFoundException", "NullPointerException", "InterruptedException"], answer: 2, explain: "NullPointerException is a RuntimeException subclass, so it's unchecked." },
  { q: "Which statement about finally is true?", options: ["It runs only if an exception occurs", "It runs whether or not an exception occurs", "It replaces catch", "It must come before try"], answer: 1, explain: "finally always runs; that's why it's used for clean-up." },
  { q: "Animal a = new Dog(); a.sound(); Dog overrides sound(). This is resolved…", options: ["At compile time, Animal's version", "At run time, Dog's version", "At compile time, Dog's version", "It is an error"], answer: 1, explain: "Dynamic method dispatch uses the object's type at run time." },
];

export default function Unit10_T(props) {
  return (
    <LessonShell {...props} unitId="Unit10_T" crumb="MODULE 10 › THEORY CORNER" title="Theory Corner: Polymorphism and Exceptions"
      sections={sections} quiz={quiz}
      next={{ title: "Module 10 complete! Next: Module 11 — Threads", text: "Two things at once: threads, their life cycle, a race on a shared counter, synchronized, and ReentrantLock." }} />
  );
}
