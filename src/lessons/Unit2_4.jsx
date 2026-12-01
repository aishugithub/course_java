import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

// ── Nested boxes, with the kitchen analogy as a toggle ──
const BOXES = {
  jdk: { n: "JDK", full: "Java Development Kit", c: T.blue, tech: "Everything to WRITE Java: the JRE plus developer tools — javac, jshell, jar, javadoc, jdb, javap.", kit: "🧑‍🍳 The whole restaurant kitchen + the chef's knives and recipe book. You need this to COOK (develop).", who: "You — a programmer." },
  jre: { n: "JRE", full: "Java Runtime Environment", c: T.purple, tech: "Everything to RUN Java: the JVM plus the standard class library (String, System, Scanner, ArrayList… thousands of ready classes).", kit: "🍽️ A kitchen with a stove AND a fully stocked pantry. Enough to heat and serve a ready meal, but no tools to create new dishes.", who: "Someone who only runs Java apps." },
  jvm: { n: "JVM", full: "Java Virtual Machine", c: T.teal, tech: "The engine that executes bytecode: class loader, verifier, interpreter, JIT, garbage collector (Lesson 2.3). One per OS + chip.", kit: "🔥 The stove itself. It cooks whatever is put on it, but alone it has no ingredients.", who: "Nobody installs it alone — it comes inside the JRE/JDK." },
};

function Nested() {
  const [sel, setSel] = useState("jvm");
  const [kitchen, setKitchen] = useState(false);
  const box = (k, children) => {
    const b = BOXES[k], on = sel === k;
    return (
      <div onClick={(e) => { e.stopPropagation(); setSel(k); }} style={{ cursor: "pointer", border: `2px solid ${b.c}`, borderRadius: 14, padding: "10px 12px 12px", background: on ? tint(b.c, "16") : tint(b.c, "06"), transition: "background .2s" }}>
        <div style={{ fontWeight: 700, color: b.c, fontSize: 15 }}>{b.n} <span style={{ fontWeight: 400, fontSize: 12.5, color: T.slate }}>{b.full}</span></div>
        {children && <div style={{ marginTop: 8 }}>{children}</div>}
      </div>
    );
  };
  const b = BOXES[sel];
  return (
    <div className="fh-two" style={{ margin: "6px 0 10px" }}>
      <div>
        {box("jdk", <>
          {box("jre", <>
            {box("jvm", null)}
            <div style={{ fontSize: 12.5, color: T.slate, marginTop: 8 }}>+ class library (String, System, Math, Scanner…)</div>
          </>)}
          <div style={{ fontSize: 12.5, color: T.slate, marginTop: 8 }}>+ tools: javac, jshell, jar, javadoc, jdb, javap</div>
        </>)}
      </div>
      <div>
        <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
          {[[false, "⚙️ Technical"], [true, "🍳 Kitchen"]].map(([v, n]) => (
            <button key={n} onClick={() => setKitchen(v)} style={{ padding: "6px 12px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13,
              border: `1.5px solid ${kitchen === v ? T.navy : T.border}`, background: kitchen === v ? T.navy : T.card, color: kitchen === v ? "#fff" : T.slate }}>{n}</button>
          ))}
        </div>
        <div style={{ border: `1.5px solid ${b.c}`, borderRadius: 12, padding: "14px 16px", background: T.card }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: b.c }}>{b.n}</div>
          <div style={{ fontSize: 14.5, color: T.slate, lineHeight: 1.65, marginTop: 6 }}>{kitchen ? b.kit : b.tech}</div>
          <div style={{ fontSize: 13, color: T.muted, marginTop: 10 }}>👤 Who needs it: {b.who}</div>
        </div>
        <div style={{ fontSize: 12.5, color: T.muted, marginTop: 6 }}>👈 Click a box.</div>
      </div>
    </div>
  );
}

// ── Sort the tools into the innermost box they belong to ──
const TOOLS = [
  { t: "javac", a: "jdk", d: "The compiler — only developers need it. JDK only." },
  { t: "jshell", a: "jdk", d: "Try-a-line-of-Java console (since JDK 9). A developer tool." },
  { t: "javadoc", a: "jdk", d: "Builds HTML documentation from your comments. Developer tool." },
  { t: "jar", a: "jdk", d: "Zips many .class files into one .jar to ship. Developer tool." },
  { t: "jdb (debugger)", a: "jdk", d: "Steps through your program line by line. Developer tool." },
  { t: "String, System, Math classes", a: "jre", d: "The standard library: any running program needs these, so they're in the JRE — outside the JVM engine." },
  { t: "java (the launcher)", a: "jre", d: "The command that starts a JVM and hands it your class. Needed to RUN, so it's in the JRE." },
  { t: "Class loader", a: "jvm", d: "Part of the engine itself (Lesson 2.3)." },
  { t: "Bytecode verifier", a: "jvm", d: "Part of the engine — checks bytecode before it runs." },
  { t: "JIT compiler", a: "jvm", d: "Not javac! The JIT is inside the JVM, compiling hot bytecode at run-time." },
  { t: "Garbage collector", a: "jvm", d: "Part of the engine — frees unreachable objects." },
];
const ORDER = [3, 7, 0, 9, 5, 1, 10, 6, 2, 8, 4];

function ToolSort() {
  const [pick, setPick] = useState(null);
  const [placed, setPlaced] = useState({});
  const [msg, setMsg] = useState(null);
  const drop = (box) => {
    if (pick === null) { setMsg({ ok: false, t: "First click a tool card, then click a box." }); return; }
    const tool = TOOLS[pick];
    if (tool.a === box) { setPlaced({ ...placed, [pick]: box }); setMsg({ ok: true, t: `✓ ${tool.t}: ${tool.d}` }); }
    else setMsg({ ok: false, t: `✗ ${tool.t} doesn't go in the ${box.toUpperCase()} ring. Think: is it needed to write code, to run code, or is it part of the engine?` });
    setPick(null);
  };
  const left = ORDER.filter((i) => !placed[i]);
  const zone = (k) => (
    <div onClick={() => drop(k)} style={{ flex: "1 1 200px", minHeight: 130, cursor: "pointer", border: `2px dashed ${BOXES[k].c}`, borderRadius: 12, padding: 10, background: pick !== null ? tint(BOXES[k].c, "0E") : T.card }}>
      <div style={{ fontWeight: 700, color: BOXES[k].c }}>{k === "jdk" ? "JDK only (dev tools)" : k === "jre" ? "JRE (outside the JVM)" : "Inside the JVM"}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 6 }}>
        {Object.entries(placed).filter(([, v]) => v === k).map(([i]) => (
          <span key={i} style={{ fontSize: 12, padding: "3px 8px", borderRadius: 999, background: tint(BOXES[k].c, "20"), color: T.text }}>{TOOLS[i].t}</span>
        ))}
      </div>
    </div>
  );
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10, minHeight: 36 }}>
        {left.map((i) => (
          <button key={i} onClick={() => setPick(i)} style={{ padding: "7px 12px", borderRadius: 8, cursor: "pointer", fontFamily: CODE_FONT, fontSize: 13,
            border: `1.5px solid ${pick === i ? T.amber : T.border}`, background: pick === i ? tint(T.amber, "22") : T.card, color: T.text }}>{TOOLS[i].t}</button>
        ))}
        {left.length === 0 && <div style={{ fontSize: 15, color: T.green, fontWeight: 700 }}>🎉 All {TOOLS.length} sorted!</div>}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{zone("jdk")}{zone("jre")}{zone("jvm")}</div>
      {msg && <div style={{ marginTop: 8, fontSize: 13.5, color: msg.ok ? T.green : T.red, lineHeight: 1.55 }}>{msg.t}</div>}
    </div>
  );
}

// ── Then vs now: how you get Java ──
function ThenNow() {
  const [now, setNow] = useState(true);
  const rows = now
    ? [["Install", "A JDK — one download has everything"], ["Separate JRE?", "No. Since JDK 11 (2018) there's no separate JRE download from Oracle"], ["Ship an app", "jlink builds a small custom runtime with just the modules your app uses"], ["Who builds it", "OpenJDK is the open-source source code; Eclipse Temurin, Oracle, Amazon Corretto, Microsoft, Azul Zulu… all ship free builds of it"]]
    : [["Install", "Users: the JRE from java.com. Developers: the JDK"], ["Separate JRE?", "Yes — the famous 'Java Update available' pop-up was the JRE"], ["Ship an app", "Ask the user to install the right JRE first"], ["Who builds it", "Mostly Sun / Oracle"]];
  return (
    <div style={{ margin: "6px 0 10px", maxWidth: 820 }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
        {[[false, "Java 8 era (2014)"], [true, "Today (JDK 11+)"]].map(([v, n]) => (
          <button key={n} onClick={() => setNow(v)} style={{ padding: "7px 14px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
            border: `1.5px solid ${now === v ? T.navy : T.border}`, background: now === v ? T.navy : T.card, color: now === v ? "#fff" : T.slate }}>{n}</button>
        ))}
      </div>
      {rows.map(([k, v]) => (
        <div key={k} style={{ display: "flex", gap: 12, padding: "9px 12px", borderBottom: `1px solid ${T.border}`, background: T.card }}>
          <div style={{ width: 130, flexShrink: 0, fontFamily: MONO, fontSize: 12, color: T.bronze, paddingTop: 2 }}>{k}</div>
          <div style={{ fontSize: 14.5, color: T.text }}>{v}</div>
        </div>
      ))}
    </div>
  );
}

// ── Exercises ──
export const EXERCISES = {
  whoRuns: {
    id: "whoRuns", kind: "complete", title: "Which JVM is running you?",
    task: <>Your code is running on a JVM inside this browser. Ask it who it is! <code>System.getProperty("…")</code> reads a fact about the running JVM. Complete the two missing lines so it prints the <strong>Java version</strong>, then the <strong>JVM vendor</strong> (keys: <code>java.version</code>, <code>java.vendor</code>).</>,
    starter: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from inside a JVM!");
        // print System.getProperty("java.version")
        // print System.getProperty("java.vendor")
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from inside a JVM!");
        System.out.println(System.getProperty("java.version"));
        System.out.println(System.getProperty("java.vendor"));
    }
}`,
    hints: ["Put the whole getProperty call inside println( … );", "System.out.println(System.getProperty(\"java.version\"));"],
    tests: [{
      check: (out) => {
        const l = out.replace(/\r/g, "").split("\n").filter((s) => s.trim() !== "");
        if (l.length < 3) return `Expected 3 lines (greeting, version, vendor); got ${l.length}.`;
        if (!/^\d/.test(l[1].trim())) return "Line 2 should be the version — it starts with a number.";
        if (l[2].trim() === "null") return "Line 3 printed null — check the key spelling: java.vendor";
        return null;
      },
    }],
    requires: [
      { re: /getProperty\s*\(\s*"java\.version"\s*\)/, msg: "Read the \"java.version\" property." },
      { re: /getProperty\s*\(\s*"java\.vendor"\s*\)/, msg: "Read the \"java.vendor\" property." },
    ],
    success: "That's the JVM inside your browser talking. On your lab PC, the same program prints that machine's JVM — same bytecode, different JVM.",
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Three Boxes", kicker: "THE VIVA QUESTION", title: "JDK ⊃ JRE ⊃ JVM",
    blocks: [
      <P>Every Java viva asks it. The answer is a picture: three boxes, one inside the other. Click each box, then flip to the kitchen view.</P>,
      <Nested />,
      <KeyIdea><strong>JVM</strong> runs bytecode. <strong>JRE</strong> = JVM + libraries (enough to run). <strong>JDK</strong> = JRE + tools (enough to develop). Programmers install the JDK.</KeyIdea>,
    ],
  },
  {
    label: "Sort the Tools", kicker: "CLICK TO PLACE", title: "Put every piece in its innermost box",
    blocks: [
      <P>Click a tool, then click the box it lives in. Choose the <em>innermost</em> one: the JIT is technically in the JDK too, but it lives inside the JVM.</P>,
      <ToolSort />,
      <Note color={T.orange} icon="⚠️"><strong>Trap:</strong> javac and the JIT are both "compilers". javac (JDK) makes bytecode from your .java, once. The JIT (JVM) makes machine code from bytecode, while the program runs.</Note>,
      <KeyIdea>Ask: "Do I need this to <em>write</em> code, to <em>run</em> code, or is it the engine itself?" That tells you the box.</KeyIdea>,
    ],
  },
  {
    label: "Then & Now", kicker: "WHAT YOU ACTUALLY INSTALL", title: "The JRE quietly disappeared",
    blocks: [
      <P>Textbooks still draw the JRE — the idea matters. But what you download changed in 2018. Toggle:</P>,
      <ThenNow />,
      E.whoRuns,
      <KeyIdea>Today you install one JDK (any OpenJDK build is fine — all are free). The JRE survives as an idea: "the part needed to run".</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "You only want to RUN a Java game someone gave you as a .jar. What's the minimum you need?", options: ["The JDK", "A Java runtime (JRE / the JVM + libraries)", "javac", "Nothing; .jar runs natively"], answer: 1, explain: "Running needs the JVM plus the class library — the JRE part. javac and the other tools are for developers." },
  { q: "Where does javac belong?", options: ["Inside the JVM", "In the JRE", "In the JDK only", "In the operating system"], answer: 2, explain: "javac is a development tool; it ships only with the JDK." },
  { q: "Which is INSIDE the JVM?", options: ["javadoc", "The JIT compiler", "jshell", "The jar tool"], answer: 1, explain: "The JIT compiles hot bytecode at run-time — it's part of the execution engine, inside the JVM." },
  { q: "Correct relationship?", options: ["JVM ⊃ JRE ⊃ JDK", "JDK ⊃ JRE ⊃ JVM", "JRE ⊃ JDK ⊃ JVM", "They are three unrelated programs"], answer: 1, explain: "The JDK contains the JRE, which contains the JVM." },
];

export default function Unit2_4(props) {
  return (
    <LessonShell {...props} unitId="Unit2_4" crumb="MODULE 2 › LESSON 2.4" title="JDK vs JRE vs JVM"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 2.5 — Java Then and Now", text: "Applets are gone, a new Java ships every six months, and Hello World just got shorter. Flip the cards." }} />
  );
}
