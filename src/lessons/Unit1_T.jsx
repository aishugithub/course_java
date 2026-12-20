import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { T, tint } from "../kit/theme.js";
import ExamAnswers from "../kit/ExamAnswer.jsx";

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

// ── Long answers ──
export const ANSWERS = [
  {
    id: "features", tab: "Features of Java", source: "QUESTION BANK · SYLLABUS UNIT I", marks: "5 or 12 marks",
    q: "List and explain the features of Java.",
    three: "Java is simple, object-oriented, platform independent, portable, robust, secure, multithreaded, high-performance, distributed and dynamic. Its best-known feature is \"Write Once, Run Anywhere\": bytecode runs on any machine that has a JVM.",
    parts: [
      { h: "Introduction",
        core: ["Java is a high-level, object-oriented programming language developed by **James Gosling** and his team at **Sun Microsystems**, released in **1995**. Its main features are called the **Java buzzwords**."],
        more: ["Java was designed to run the same program safely on many different kinds of machines, from set-top boxes to servers. Today it runs Android apps, banking systems and big-data tools. Each feature below says what it means and how Java achieves it."] },
      { h: "Simple",
        core: ["Java's syntax is close to C and C++, so it is easy to learn, but the difficult, error-prone parts are removed: **no explicit pointers**, no header files, no operator overloading, no `goto`, and no manual memory freeing."],
        more: ["Memory is freed automatically by the **garbage collector**, so there is no `free()` or `delete` to forget.",
          { table: [["C / C++", "Java"], ["Pointers (`*p`)", "No pointers; references only"], ["Header files (`#include`)", "`import` of packages"], ["`malloc` / `free`", "`new` + garbage collector"], ["Multiple inheritance of classes", "Interfaces instead"]] }] },
      { h: "Object-oriented",
        core: ["Everything in Java is written inside **classes**. A program is a collection of **objects** that combine data (fields) and behaviour (methods). Java supports all four OOP concepts: encapsulation, abstraction, inheritance and polymorphism."],
        more: [{ code: "class Student {\n    String name = \"Asha\";\n    void greet() {\n        System.out.println(\"Hi, I am \" + name);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.greet();\n    }\n}", out: "Hi, I am Asha" },
          "Even `main` lives inside a class. Object orientation makes large programs modular, reusable and easy to maintain."] },
      { h: "Platform independent",
        core: ["`javac` compiles source code into **bytecode** (a `.class` file), not into machine code. Bytecode runs on any machine that has a **JVM**, so the same program runs on Windows, Linux or macOS: **\"Write Once, Run Anywhere\"** (WORA)."],
        more: [{ pre: "            Main.java\n                |  javac (compile once)\n                v\n       Main.class (bytecode)\n        /        |        \\\n JVM on        JVM on      JVM on\n Windows       Linux       macOS\n    |            |            |\n  same output on every machine", title: "Draw this diagram" },
          "Contrast with C: a C program compiled on Windows gives a `.exe` that will not run on Linux; it must be recompiled for every platform."] },
      { h: "Architecture-neutral and portable",
        core: ["Bytecode is not tied to any processor, and the **sizes of data types are fixed** by the language (an `int` is always 32 bits), so results do not change from machine to machine."],
        more: [{ code: "System.out.println(Integer.MAX_VALUE);", out: "2147483647" },
          "This prints the same value on every computer. In C, the size of `int` can be 16 or 32 bits depending on the machine, so the same program can give different answers."] },
      { h: "Compiled and interpreted",
        core: ["Java uses both steps: the compiler (`javac`) turns source code into bytecode, and the JVM interprets that bytecode at run time."],
        more: [{ pre: "Main.java  --javac-->  Main.class  --JVM (interpreter + JIT)-->  machine code  -->  output" }] },
      { h: "Robust",
        core: ["Robust means reliable. Java checks **types strictly** at compile time, checks **every array index** at run time, has **no pointers**, handles errors with **exceptions**, and frees memory with the **garbage collector**."],
        more: [{ code: "int[] a = {1, 2, 3};\nSystem.out.println(a[5]);", out: "Exception in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 3", noRun: true },
          "In C, `a[5]` silently reads some other memory and the program may crash later. Java stops at once with a clear message, which the program can catch and handle."] },
      { h: "Secure",
        core: ["Java programs run inside the JVM (a \"sandbox\"). The **bytecode verifier** checks code before it runs, and since there are no pointers, a program cannot read or change memory it does not own."],
        more: ["The class loader keeps local classes separate from classes downloaded over a network, and the security manager limits what untrusted code may do (files, network). This is why Java is trusted for banking and payment systems."] },
      { h: "High performance",
        core: ["Bytecode is interpreted, but the **Just-In-Time (JIT) compiler** converts frequently used code into native machine code while the program runs, giving speed close to C."] },
      { h: "Multithreaded",
        core: ["Java supports **threads** in the language itself, so one program can carry out several tasks at the same time."],
        more: ["Example: a music app plays a song in one thread while the user scrolls the playlist in another. Java provides the `Thread` class and the `Runnable` interface for this."] },
      { h: "Distributed",
        core: ["Java is designed for networked computing. Its libraries (for example `java.net`) let programs reach files and objects on other computers through URLs, almost as easily as local files."],
        more: ["RMI (Remote Method Invocation) lets a program call a method on an object that lives on another machine."] },
      { h: "Dynamic",
        core: ["Classes are loaded into the JVM **only when they are needed**, at run time, so new classes and libraries can be added without recompiling the whole program."] },
      { h: "Conclusion",
        core: ["These features make Java simple to learn, safe, reliable and able to run anywhere, which is why it is used for enterprise servers, Android apps, banking systems and big-data tools."] },
    ],
    check: { short: "introduction, every feature as a heading with what it means and how Java achieves it (bytecode, JVM, no pointers, JIT, garbage collector), conclusion.", full: "the WORA diagram, the C vs Java table, small programs for object-oriented, portable and robust, real-life examples." },
  },
  {
    id: "history", tab: "History of Java", source: "SYLLABUS UNIT I TOPIC", marks: "3 or 5 marks",
    q: "Write a short note on the history of Java.",
    three: "Java was created by James Gosling's team at Sun Microsystems in 1991 (Green project), first named Oak, renamed Java and released in 1995; Oracle has owned it since 2010.",
    parts: [
      { h: "1991: the Green project",
        core: ["A team at **Sun Microsystems** led by **James Gosling**, with Mike Sheridan and Patrick Naughton, started the **Green project** to write software for consumer devices such as TV set-top boxes."],
        more: ["The devices used many different chips, so the team needed a language whose programs would run on any chip without being rewritten."] },
      { h: "Oak",
        core: ["Gosling created a new language for these devices: small, safe and independent of the chip. It was named **Oak**, after an oak tree outside his office."],
        more: ["Oak kept the familiar look of C and C++ but dropped their dangerous parts, such as pointers."] },
      { h: "The Web and the new name",
        core: ["The device market failed, but the **World Wide Web** was growing. Oak was renamed **Java** (the name Oak was already a trademark) and aimed at the Web."],
        more: ["The name came from Java coffee, which the team drank a lot of; that is why the logo is a coffee cup. The HotJava browser showed Java **applets**: small programs running inside web pages."] },
      { h: "1995 and 1996",
        core: ["Sun announced Java on **23 May 1995** with the slogan **\"Write Once, Run Anywhere\"**. **JDK 1.0**, the first official version, came out in **January 1996**."] },
      { h: "After that",
        core: ["Sun made Java open source as **OpenJDK** in 2006 to 2007. **Oracle** bought Sun in **2010** and now leads Java's development."],
        more: ["Since 2018 a new version is released every six months, with a long-term-support (LTS) version every two years (Java 11, 17, 21, 25). Java is not related to JavaScript; the similar name was a marketing choice."] },
    ],
    check: { short: "1991 Green project, Gosling, Sun, Oak, renamed Java, 1995 release, JDK 1.0 in 1996, Oracle 2010.", full: "why a chip-independent language was needed, the coffee name, applets, OpenJDK, the six-month release cycle." },
  },
];

// How the Theory Corner PDF (src/shell/theoryPdf.js) prints the interactive blocks.
Flashcards.print = () => ({ cards: FEATURES });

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
      <P>The question bank's theory question on Java's features (syllabus Unit I). Write your answer on paper first, then compare. <strong>Key points only</strong> gives the short, to-the-point answer; <strong>Full answer</strong> adds diagrams, tables and small programs.</P>,
      <ExamAnswers answers={[ANSWERS[0]]} />,
      <KeyIdea>Structure wins marks: one heading per feature, a definition, then the "how". Underline the key terms: bytecode, JVM, JIT, garbage collector, bytecode verifier.</KeyIdea>,
    ],
  },
  {
    label: "History", kicker: "SYLLABUS UNIT I", title: "The history of Java in five points",
    blocks: [
      <P>"History of Java" is the first topic of syllabus Unit I. Lessons 1.1 to 1.4 told the full story; this is the short version to write in an exam.</P>,
      <ExamAnswers answers={[ANSWERS[1]]} />,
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
