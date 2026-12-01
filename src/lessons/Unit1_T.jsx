import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { T, MONO, tint } from "../kit/theme.js";

// ── Flashcards: every feature of Java, one line each ──
// [feature, colour, definition, where you saw it in Module 1]
const FEATURES = [
  ["Simple", T.blue, "Syntax familiar from C/C++, without the hard parts: no pointers, no header files, no operator overloading.", "Lesson 1.2: Oak kept C's look, dropped C's traps"],
  ["Object-oriented", T.purple, "Everything is written inside classes; programs are built from objects that hold data and behaviour together.", "Lesson 1.5: everything lives in a class (Module 3 goes deeper)"],
  ["Platform independent", T.green, "A program compiled once runs on any machine that has a JVM: Write Once, Run Anywhere.", "Lesson 1.3: one Hello.class, four computers"],
  ["Architecture-neutral", T.teal, "javac produces bytecode for the JVM, not machine code for one particular chip.", "Lesson 1.1: no more one build per machine"],
  ["Portable", T.teal, "Sizes of data types are fixed by the language: an int is 32 bits on every machine.", "Lesson 1.1: the 16-bit fee that went negative"],
  ["Compiled and interpreted", T.orange, "javac compiles source to bytecode; the JVM then interprets that bytecode on the machine it runs on.", "Lesson 1.3: javac → Hello.class → JVM"],
  ["Robust", T.red, "Strong type checking, array bounds checking, no pointers and automatic memory management catch bugs early.", "Lesson 1.5: the Bug Lab"],
  ["Secure", T.red, "Bytecode is checked by the verifier before it runs, and programs cannot reach memory through pointers.", "Lesson 1.5: no forged pointers"],
  ["High performance", T.green, "The JIT compiler turns frequently used bytecode into native machine code while the program runs.", "Lesson 1.5: the buzzword cards"],
  ["Multithreaded", T.blue, "One program can do several tasks at the same time; threads are part of the language.", "Coming later in the course"],
  ["Distributed", T.purple, "Built for networks: the standard library can reach other computers and URLs almost as easily as a file.", "Lesson 1.3: born for the Web"],
  ["Dynamic", T.orange, "Classes are loaded only when first needed, even while the program runs, so programs can grow without being rebuilt.", "Lesson 1.5: the buzzword cards"],
];

function Flashcards() {
  const [flip, setFlip] = useState({});
  const n = Object.values(flip).filter(Boolean).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 10 }}>
        {FEATURES.map(([term, col, def, seen], i) => (
          <div key={term} onClick={() => setFlip({ ...flip, [i]: !flip[i] })} style={{ cursor: "pointer", minHeight: 130, border: `2px solid ${col}`, borderRadius: 14, padding: "12px 14px", background: flip[i] ? tint(col, "0C") : T.card, transition: "background .2s" }}>
            {!flip[i] ? (
              <>
                <div style={{ fontSize: 19, fontWeight: 700, color: col }}>{term}</div>
                <div style={{ fontSize: 12.5, color: T.muted, marginTop: 8 }}>Say what it means aloud, then tap</div>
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
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Flipped: {n} / {FEATURES.length}</div>
    </div>
  );
}

// ── A model answer, part by part, with a self-check tick ──
function ModelAnswer({ source, question, parts }) {
  const [open, setOpen] = useState({});
  const [tick, setTick] = useState({});
  const n = parts.filter((_, i) => tick[i]).length;
  return (
    <div style={{ margin: "6px 0 10px", maxWidth: 900 }}>
      <div style={{ border: `1.5px solid ${T.amber}`, background: tint(T.amber, "12"), borderRadius: 12, padding: "10px 14px", fontSize: 15, marginBottom: 10 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>{source}</span><br />
        <strong>{question}</strong>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 8 }}>Write your answer on paper first. Then open each part, compare, and tick it if yours had it.</div>
      {parts.map(([h, txt], i) => (
        <div key={h} style={{ border: `1px solid ${tick[i] ? T.green : T.border}`, borderRadius: 10, background: T.card, marginBottom: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px" }}>
            <input type="checkbox" checked={!!tick[i]} onChange={() => setTick({ ...tick, [i]: !tick[i] })} style={{ accentColor: T.green, width: 17, height: 17 }} />
            <span onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ flex: 1, cursor: "pointer", fontWeight: 700, fontSize: 14.5 }}>{i + 1}. {h}</span>
            <span onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ cursor: "pointer", color: T.muted }}>{open[i] ? "▲" : "▼ model"}</span>
          </div>
          {open[i] && <div style={{ padding: "0 12px 10px 37px", fontSize: 14, color: T.slate, lineHeight: 1.65 }}>{txt}</div>}
        </div>
      ))}
      <div style={{ fontSize: 14, marginTop: 8, color: n === parts.length ? T.green : T.slate }}>Your answer covered <strong>{n} / {parts.length}</strong> parts.{n === parts.length && " Full marks shape ✓"}</div>
    </div>
  );
}

const FEATURES_ANSWER = [
  ["Introduction", "Java is a high-level, object-oriented programming language developed by James Gosling and his team at Sun Microsystems and released in 1995. It was designed to run the same program on many different machines, safely. Its main features (the 'Java buzzwords') are listed below."],
  ["Simple", "Java's syntax is close to C and C++, so it is easy to learn, but it removes their difficult and error-prone parts: explicit pointers, header files, #define macros, operator overloading and manual memory management."],
  ["Object-oriented", "Everything in Java is written inside classes. A program is a collection of objects that combine data (fields) and behaviour (methods), and it supports encapsulation, abstraction, inheritance and polymorphism."],
  ["Platform independent and portable", "javac compiles source code into bytecode (.class file), not into machine code. Bytecode runs on any machine that has a JVM, so the same program runs on Windows, Linux or macOS: 'Write Once, Run Anywhere'. The sizes of data types are fixed (for example, int is always 32 bits), so results do not change from machine to machine."],
  ["Architecture-neutral", "Bytecode is not tied to any processor. Each platform has its own JVM, which translates the same bytecode for its own CPU."],
  ["Compiled and interpreted", "Java uses both: the compiler (javac) turns source code into bytecode, and the JVM interprets that bytecode at run time."],
  ["Robust", "Java checks types strictly at compile time, checks every array index at run time, has no pointers, and handles errors with exceptions. The garbage collector frees unused memory automatically, so memory leaks and crashes are rare."],
  ["Secure", "Java programs run inside the JVM. The bytecode verifier checks code before it runs, and since there are no pointers, a program cannot read or change memory it does not own."],
  ["High performance", "Although bytecode is interpreted, the Just-In-Time (JIT) compiler converts frequently used code into native machine code while the program runs, giving speed close to C."],
  ["Multithreaded", "Java supports threads in the language itself, so one program can carry out several tasks at the same time, such as downloading a file while the user keeps typing."],
  ["Distributed", "Java is designed for networked computing. Its libraries (for example java.net) let programs access files and objects across the network using URLs, almost as easily as local files."],
  ["Dynamic", "Classes are loaded into the JVM only when they are needed, at run time. New classes and libraries can be added to a program without recompiling the whole application."],
  ["Conclusion", "These features make Java simple to learn, safe, and able to run anywhere, which is why it is used for enterprise servers, Android apps, banking systems and big-data tools."],
];

const HISTORY_ANSWER = [
  ["1991: the Green project", "A team at Sun Microsystems led by James Gosling, Mike Sheridan and Patrick Naughton started the Green project to write software for consumer devices such as TV set-top boxes."],
  ["Oak", "Gosling created a new language for these devices, small, safe and independent of the chip. It was named Oak, after an oak tree outside his office."],
  ["The Web and the new name", "The device market failed, but the World Wide Web was growing. Oak was renamed Java (the name Oak was already a trademark) and aimed at the Web, with the HotJava browser running Java applets."],
  ["1995 and 1996", "Sun announced Java on 23 May 1995 with the slogan 'Write Once, Run Anywhere'. JDK 1.0, the first official version, was released in January 1996."],
  ["After that", "Sun made Java open source as OpenJDK in 2006–2007. Oracle bought Sun in 2010 and now leads Java's development. Since 2018 a new version is released every six months, with a long-term-support (LTS) version every two years."],
];

const sections = [
  {
    label: "Flashcards", kicker: "FEATURES OF JAVA", title: "Twelve features, one line each",
    blocks: [
      <P>You met most of these features in Module 1, inside a story. Now learn each as a one-line definition. Say it aloud before you flip the card.</P>,
      <Flashcards />,
      <Note color={T.blue} icon="ℹ️">Textbooks group them a little differently: some list "compiled and interpreted" or "platform independent" as one feature, some split them. Learn the meaning of each word and any grouping your teacher uses will make sense.</Note>,
      <KeyIdea>A feature answer has three parts: the <strong>name</strong>, <strong>what it means</strong>, and <strong>how Java achieves it</strong> (bytecode, the JVM, no pointers, the JIT…).</KeyIdea>,
    ],
  },
  {
    label: "Long Answer", kicker: "QUESTION BANK", title: "List and explain the features of Java",
    blocks: [
      <P>The question bank's theory question on Java's features (syllabus Unit I). A full answer has an introduction, one paragraph per feature, and a conclusion:</P>,
      <ModelAnswer source="QUESTION BANK · SYLLABUS UNIT I" question="List and explain the features of Java." parts={FEATURES_ANSWER} />,
      <KeyIdea>Structure wins marks: one heading per feature, a definition, then the "how". Underline the key terms: bytecode, JVM, JIT, garbage collector, bytecode verifier.</KeyIdea>,
    ],
  },
  {
    label: "History", kicker: "SYLLABUS UNIT I", title: "The history of Java in five points",
    blocks: [
      <P>"History of Java" is the first topic of syllabus Unit I. Lessons 1.1 to 1.4 told the full story; this is the short version to write in an exam.</P>,
      <ModelAnswer source="SYLLABUS UNIT I TOPIC" question="Write a short note on the history of Java." parts={HISTORY_ANSWER} />,
      <KeyIdea>Dates and names carry the marks: 1991 Green project, Gosling, Oak, 23 May 1995, JDK 1.0 in 1996, Oracle in 2010.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which feature of Java is described by \"Write Once, Run Anywhere\"?", options: ["Multithreaded", "Platform independent", "Robust", "Dynamic"], answer: 1, explain: "The same bytecode runs on any machine that has a JVM: that is platform independence." },
  { q: "Which feature comes from the JIT compiler?", options: ["Secure", "Simple", "High performance", "Distributed"], answer: 2, explain: "The JIT turns frequently used bytecode into native machine code at run time, so Java runs fast." },
  { q: "\"Java has no pointers and checks every array index\" supports which TWO features?", options: ["Robust and secure", "Simple and dynamic", "Distributed and portable", "Multithreaded and interpreted"], answer: 0, explain: "No pointers and bounds checks stop crashes (robust) and stop programs reaching memory they don't own (secure)." },
  { q: "Java was first named…", options: ["Green", "Oak", "HotJava", "C++--"], answer: 1, explain: "Gosling named it Oak; it was renamed Java because the name Oak was already a trademark." },
];

export default function Unit1_T(props) {
  return (
    <LessonShell {...props} unitId="Unit1_T" crumb="MODULE 1 › THEORY CORNER" title="Theory Corner: Features of Java"
      sections={sections} quiz={quiz}
      next={{ title: "Module 1 complete! Next: Module 2 — From Your Code to Any Machine", text: "Follow your Main.java through javac, bytecode and the JVM, all the way to the CPU." }} />
  );
}
