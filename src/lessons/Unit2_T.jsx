import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── Flashcards: the terms of Module 2 ──
const CARDS = [
  ["JVM", T.teal, "Java Virtual Machine: the program that loads, verifies and runs bytecode. One JVM per platform (operating system + chip).", "Lesson 2.3"],
  ["JRE", T.purple, "Java Runtime Environment: the JVM plus the standard class library. Enough to RUN Java programs.", "Lesson 2.4"],
  ["JDK", T.blue, "Java Development Kit: the JRE plus developer tools such as javac, jar, javadoc and jshell. Needed to WRITE Java programs.", "Lesson 2.4"],
  ["Bytecode", T.orange, "The instructions javac writes into a .class file. Not machine code for any chip: code for the JVM.", "Lesson 2.2"],
  ["javac", T.blue, "The Java compiler. Checks the source code and turns Main.java into Main.class (bytecode).", "Lesson 2.2"],
  ["Class loader", T.teal, "The part of the JVM that finds .class files and loads them into memory when they are first needed.", "Lesson 2.3"],
  ["Bytecode verifier", T.red, "Checks the bytecode is safe before it runs; rejects broken or tampered code with a VerifyError.", "Lesson 2.3"],
  ["JIT compiler", T.green, "Just-In-Time compiler inside the JVM: turns frequently used ('hot') bytecode into native machine code at run time.", "Lesson 2.3"],
  ["Garbage collector", T.teal, "Finds objects that nothing refers to any more and frees their memory automatically.", "Lesson 2.3"],
  ["Stack and heap", T.purple, "The stack holds each method's local variables; the heap holds objects. A variable on the stack holds a reference to its object on the heap.", "Lesson 2.3"],
];

function Flashcards() {
  const [flip, setFlip] = useState({});
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 10, margin: "6px 0 10px" }}>
      {CARDS.map(([term, col, def, seen], i) => (
        <div key={term} onClick={() => setFlip({ ...flip, [i]: !flip[i] })} style={{ cursor: "pointer", minHeight: 130, border: `2px solid ${col}`, borderRadius: 14, padding: "12px 14px", background: flip[i] ? tint(col, "0C") : T.card, transition: "background .2s" }}>
          {!flip[i] ? (
            <>
              <div style={{ fontSize: 19, fontWeight: 700, color: col, fontFamily: term === "javac" ? CODE_FONT : "inherit" }}>{term}</div>
              <div style={{ fontSize: 12.5, color: T.muted, marginTop: 8 }}>Say the definition aloud, then tap</div>
            </>
          ) : (
            <div style={{ fontSize: 14, color: T.slate, lineHeight: 1.6 }}>
              <div style={{ fontWeight: 700, color: col, marginBottom: 3 }}>{term}</div>
              {def}
              <div style={{ marginTop: 6, fontSize: 13, color: T.muted }}>📍 {seen}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Differences: sort statements into the right column ──
const DIFFS = {
  jdk: { a: "JDK", b: "JRE", rows: [
    ["Used to develop (write and compile) programs", "a"], ["Used only to run programs", "b"],
    ["Contains javac, jar, javadoc, jshell", "a"], ["Contains the JVM and the class library, no compiler", "b"],
    ["Installed by programmers", "a"], ["Enough for someone who only runs a Java app", "b"],
  ] },
  ct: { a: "Compile-time error", b: "Run-time error", rows: [
    ["Found by javac before the program runs", "a"], ["Found by the JVM while the program runs", "b"],
    ["No .class file is produced", "a"], ["The program starts, then stops at the bad line", "b"],
    ["Missing semicolon, wrong case in System", "a"], ["Dividing by zero, array index out of bounds", "b"],
  ] },
  jit: { a: "javac", b: "JIT compiler", rows: [
    ["Part of the JDK", "a"], ["Part of the JVM", "b"],
    ["Turns .java source into bytecode", "a"], ["Turns bytecode into native machine code", "b"],
    ["Runs once, before the program is shipped", "a"], ["Runs while the program is running, on hot code", "b"],
  ] },
};

function DiffTable() {
  const [k, setK] = useState("jdk");
  const [pick, setPick] = useState({});
  const d = DIFFS[k];
  const placed = (side) => d.rows.filter(([t, a]) => pick[k + t] === side && a === side).map(([t]) => t);
  return (
    <div style={{ margin: "6px 0 10px", maxWidth: 900 }}>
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

// ── The long answer, part by part ──
const PARTS = [
  ["Introduction", "A Java program goes through two steps: it is compiled once by javac into bytecode, and the bytecode is then run by the Java Virtual Machine (JVM) on any machine. This is how Java achieves platform independence."],
  ["Step 1: Writing and compiling", "The programmer writes the source code in a file such as Main.java. The command javac Main.java checks the code for compile-time errors and, if there are none, produces Main.class, which contains bytecode."],
  ["Step 2: Running", "The command java Main starts the JVM and asks it to run the class Main. The same Main.class can be copied to any machine with a JVM and run without recompiling."],
  ["Class loader", "The class loader finds Main.class and loads it into memory, along with the classes it uses (such as System and String), each one only when it is first needed."],
  ["Bytecode verifier", "The verifier checks that the bytecode is valid and safe: correct types, no illegal memory access, no tampering. Unsafe code is rejected with a VerifyError before it runs."],
  ["Execution engine: interpreter and JIT", "The interpreter executes the bytecode instruction by instruction. The Just-In-Time (JIT) compiler watches for frequently used methods and compiles them to native machine code, so they run much faster."],
  ["Memory areas and garbage collector", "Local variables are kept on the stack, objects on the heap. The garbage collector automatically frees objects that are no longer referenced, so the programmer never calls free()."],
  ["Diagram and conclusion", "Draw: Main.java → javac → Main.class → class loader → bytecode verifier → interpreter + JIT → machine code, with the garbage collector beside the heap. Conclude: compile once, run on any JVM: 'Write Once, Run Anywhere'."],
];

function LongAnswer() {
  const [open, setOpen] = useState({});
  const [tick, setTick] = useState({});
  const n = PARTS.filter((_, i) => tick[i]).length;
  return (
    <div style={{ margin: "6px 0 10px", maxWidth: 900 }}>
      <div style={{ border: `1.5px solid ${T.amber}`, background: tint(T.amber, "12"), borderRadius: 12, padding: "10px 14px", fontSize: 15, marginBottom: 10 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>VIVA AND EXAM QUESTION</span><br />
        <strong>Explain how a Java program is compiled and executed, with the role of the JVM.</strong>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 8 }}>Write your answer on paper first. Then open each part, compare, and tick it if yours had it.</div>
      {PARTS.map(([h, txt], i) => (
        <div key={h} style={{ border: `1px solid ${tick[i] ? T.green : T.border}`, borderRadius: 10, background: T.card, marginBottom: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px" }}>
            <input type="checkbox" checked={!!tick[i]} onChange={() => setTick({ ...tick, [i]: !tick[i] })} style={{ accentColor: T.green, width: 17, height: 17 }} />
            <span onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ flex: 1, cursor: "pointer", fontWeight: 700, fontSize: 14.5 }}>{i + 1}. {h}</span>
            <span onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ cursor: "pointer", color: T.muted }}>{open[i] ? "▲" : "▼ model"}</span>
          </div>
          {open[i] && <div style={{ padding: "0 12px 10px 37px", fontSize: 14, color: T.slate, lineHeight: 1.65 }}>{txt}</div>}
        </div>
      ))}
      <div style={{ fontSize: 14, marginTop: 8, color: n === PARTS.length ? T.green : T.slate }}>Your answer covered <strong>{n} / {PARTS.length}</strong> parts.{n === PARTS.length && " Full marks shape ✓"}</div>
    </div>
  );
}

// How the Theory Corner PDF (src/shell/theoryPdf.js) prints the interactive blocks.
Flashcards.print = () => ({ cards: CARDS });
DiffTable.print = () => ({ diffs: DIFFS });
LongAnswer.print = () => ({ answers: [{ q: "Explain how a Java program is compiled and executed, with the role of the JVM.", source: "VIVA AND EXAM QUESTION", marks: "5 or 12 marks", parts: PARTS.map(([h, t]) => ({ h, core: [t] })) }] });

const sections = [
  {
    label: "Flashcards", kicker: "DEFINITIONS", title: "Ten terms, one line each",
    blocks: [
      <P>Every Module 2 answer is built from these terms. Say each definition aloud before you flip the card.</P>,
      <Flashcards />,
      <KeyIdea>Always say <em>where</em> a part lives: javac is in the JDK; the class loader, verifier, JIT and garbage collector are inside the JVM.</KeyIdea>,
    ],
  },
  {
    label: "Differences", kicker: "DIFFERENTIATE", title: "The \"differentiate\" questions",
    blocks: [
      <P>Three pairs that examiners and viva panels love. Sort the statements; the answer table builds itself.</P>,
      <DiffTable />,
      <Note color={T.purple} icon="💡">The JVM vs JRE vs JDK question is easiest as a picture: three boxes, one inside the other (JDK ⊃ JRE ⊃ JVM), as in Lesson 2.4.</Note>,
      <KeyIdea>Write differences as a two-column table, each row comparing the <em>same</em> aspect.</KeyIdea>,
    ],
  },
  {
    label: "Long Answer", kicker: "THE BIG QUESTION", title: "How a Java program runs",
    blocks: [
      <P>This question is not in the question bank, but it is a standard viva and lab-exam question, and it covers the "platform independent" feature from the Module 1 Theory Corner.</P>,
      <LongAnswer />,
      <KeyIdea>Structure wins marks: the two commands, then each JVM part in order, then the diagram.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which one do you need to COMPILE a Java program?", options: ["JVM", "JRE", "JDK", "The garbage collector"], answer: 2, explain: "javac, the compiler, comes only with the JDK." },
  { q: "Which part of the JVM rejects tampered bytecode?", options: ["Class loader", "Bytecode verifier", "JIT compiler", "Garbage collector"], answer: 1, explain: "The verifier checks bytecode before it runs and throws VerifyError if it is unsafe." },
  { q: "javac and the JIT are both compilers. What does the JIT produce?", options: ["Bytecode from .java files", "Native machine code from bytecode, at run time", ".class files", "HTML documentation"], answer: 1, explain: "javac makes bytecode once; the JIT makes machine code from hot bytecode while the program runs." },
  { q: "An ArrayIndexOutOfBoundsException is a…", options: ["Compile-time error", "Run-time error", "Logic error that Java never reports", "JDK installation error"], answer: 1, explain: "The code compiles; the JVM finds the bad index only when that line runs." },
];

export default function Unit2_T(props) {
  return (
    <LessonShell {...props} unitId="Unit2_T" crumb="MODULE 2 › THEORY CORNER" title="Theory Corner: How Java Runs"
      sections={sections} quiz={quiz}
      next={{ title: "Module 2 complete! Next: The Crucible (optional) and Module 3 — Thinking in Objects", text: "You know how Java runs. Next, you learn how Java thinks: classes, objects and the four pillars of OOP." }} />
  );
}
