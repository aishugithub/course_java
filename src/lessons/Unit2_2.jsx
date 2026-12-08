import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

// ── Two roads: C vs Java pipeline, step by step ──
const MACHINES = [
  { n: "Windows laptop", chip: "x86-64" },
  { n: "MacBook (M-series)", chip: "ARM64" },
  { n: "Linux server", chip: "x86-64 Linux" },
  { n: "Raspberry Pi", chip: "ARM Linux" },
];
const ROADS = {
  c: { col: T.orange, steps: ["hello.c", "gcc (on Windows)", "hello.exe — x86-64 machine code for Windows", "Copy hello.exe to each machine…"], works: [true, false, false, false],
    why: ["Built for exactly this chip + OS ✓", "Wrong chip: ARM can't read x86 instructions", "Right chip, wrong OS: Linux can't load a Windows .exe", "Wrong chip AND wrong OS"] },
  java: { col: T.blue, steps: ["Main.java", "javac (on Windows)", "Main.class — bytecode for the JVM, not for any chip", "Copy Main.class to each machine…"], works: [true, true, true, true],
    why: ["Windows JVM translates bytecode to x86 ✓", "Mac JVM translates bytecode to ARM ✓", "Linux JVM ✓", "Pi's JVM ✓"] },
};

function Roads() {
  const [road, setRoad] = useState("c");
  const [step, setStep] = useState(0);
  const R = ROADS[road];
  const swap = (r) => { setRoad(r); setStep(0); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        {[["c", "C road"], ["java", "Java road"]].map(([k, n]) => (
          <button key={k} onClick={() => swap(k)} style={{ padding: "7px 14px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5, fontWeight: 700,
            border: `1.5px solid ${ROADS[k].col}`, background: road === k ? ROADS[k].col : T.card, color: road === k ? "#fff" : ROADS[k].col }}>{n}</button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 6, alignItems: "stretch", flexWrap: "wrap" }}>
        {R.steps.map((s, i) => (
          <div key={i} style={{ flex: "1 1 150px", borderRadius: 10, padding: "10px 12px", fontSize: 13.5, fontFamily: i === 0 ? CODE_FONT : "inherit",
            border: `1.5px solid ${i <= step ? R.col : T.border}`, background: i <= step ? tint(R.col, "10") : T.surface, color: i <= step ? T.text : T.muted, transition: "all .3s" }}>
            <div style={{ fontFamily: MONO, fontSize: 10.5, color: R.col }}>STEP {i + 1}</div>{s}
          </div>
        ))}
      </div>
      {step === 3 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 8, marginTop: 10 }}>
          {MACHINES.map((m, i) => {
            const ok = R.works[i];
            return (
              <div key={i} style={{ borderRadius: 10, padding: "10px 12px", border: `1.5px solid ${ok ? T.green : T.red}`, background: tint(ok ? T.green : T.red, "0E") }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{ok ? "✅" : "❌"} {m.n}</div>
                <div style={{ fontFamily: MONO, fontSize: 11, color: T.muted }}>{m.chip}</div>
                <div style={{ fontSize: 13, color: T.slate, marginTop: 4 }}>{R.why[i]}</div>
              </div>
            );
          })}
        </div>
      )}
      <button onClick={() => setStep(step < 3 ? step + 1 : 0)} style={{ marginTop: 10, padding: "8px 16px", borderRadius: 8, border: "none", background: T.navy, color: "#fff", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
        {step < 3 ? "Next step →" : "↺ Start again"}
      </button>
    </div>
  );
}

// ── Look inside Main.class: hex, javap, and what each instruction means ──
const HEX = `CA FE BA BE 00 00 00 41  00 1D 0A 00 02 00 03 07
00 04 0C 00 05 00 06 01  00 10 6A 61 76 61 2F 6C
61 6E 67 2F 4F 62 6A 65  63 74 01 00 06 3C 69 6E
...  (about 420 bytes in all)`;
const BYTES = [
  ["CA FE BA BE", "The 'magic number' every .class file starts with. Yes, it spells CAFE BABE — Java's coffee joke, kept since 1995.", T.amber],
  ["00 00", "Minor version: 0.", T.muted],
  ["00 41", "Major version 0x41 = 65 = Java 21. A Java 17 JVM sees 65, knows it's too new, and refuses politely.", T.teal],
  ["00 1D …", "The constant pool: every name the code uses — java/lang/System, println, \"Hello\" — stored once, referred to by number (#7, #13…).", T.purple],
];
const OPS = [
  ["0: getstatic #7", "Fetch System.out (the console) and push it on the operand stack.", "System.out"],
  ['3: ldc #13', 'Load the constant "Hello" from the pool and push it.', '"Hello"'],
  ["5: invokevirtual #15", "Call println on System.out with \"Hello\" — the text appears.", ".println(…)"],
  ["8: return", "main is finished; the JVM shuts down.", "}"],
];

function ClassFile() {
  const [tab, setTab] = useState("src");
  const [b, setB] = useState(0);
  const [o, setO] = useState(0);
  const tabs = [["src", "Main.java (you)"], ["hex", "Main.class (raw bytes)"], ["javap", "javap -c Main (readable)"]];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {tabs.map(([k, n]) => (
          <button key={k} onClick={() => setTab(k)} style={{ padding: "7px 13px", borderRadius: 8, cursor: "pointer", fontFamily: CODE_FONT, fontSize: 13,
            border: `1.5px solid ${tab === k ? T.navy : T.border}`, background: tab === k ? T.navy : T.card, color: tab === k ? "#fff" : T.slate }}>{n}</button>
        ))}
      </div>
      {tab === "src" && <CodeBlock title="Main.java — 5 lines of text" code={'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello");\n    }\n}'} />}
      {tab === "hex" && (
        <div className="fh-two">
          <CodeBlock title="Main.class — not text, bytes" code={HEX} />
          <div>
            {BYTES.map(([h, d, c], i) => (
              <button key={i} onClick={() => setB(i)} style={{ display: "block", width: "100%", textAlign: "left", marginBottom: 6, padding: "8px 12px", borderRadius: 9, cursor: "pointer", fontFamily: "inherit",
                border: `1.5px solid ${b === i ? c : T.border}`, background: b === i ? tint(c, "12") : T.card }}>
                <div style={{ fontFamily: CODE_FONT, fontWeight: 700, color: c === T.muted ? T.slate : c }}>{h}</div>
                {b === i && <div style={{ fontSize: 13.5, color: T.slate, marginTop: 4, lineHeight: 1.55 }}>{d}</div>}
              </button>
            ))}
          </div>
        </div>
      )}
      {tab === "javap" && (
        <div className="fh-two">
          <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, background: T.codeBg, padding: "10px 0" }}>
            <div style={{ fontFamily: CODE_FONT, fontSize: 12.5, color: T.muted, padding: "0 14px 6px" }}>public static void main(java.lang.String[]);</div>
            {OPS.map(([op], i) => (
              <div key={i} onClick={() => setO(i)} onMouseEnter={() => setO(i)} style={{ fontFamily: CODE_FONT, fontSize: 14, padding: "4px 14px 4px 28px", cursor: "pointer",
                background: o === i ? tint(T.blue, "16") : "transparent", borderLeft: `3px solid ${o === i ? T.blue : "transparent"}` }}>{op}</div>
            ))}
          </div>
          <div style={{ border: `1.5px solid ${T.blue}`, borderRadius: 10, background: T.card, padding: "12px 14px" }}>
            <div style={{ fontFamily: CODE_FONT, color: T.blue, fontWeight: 700 }}>{OPS[o][0]}</div>
            <div style={{ fontSize: 14.5, color: T.slate, lineHeight: 1.6, marginTop: 6 }}>{OPS[o][1]}</div>
            <div style={{ fontSize: 13, color: T.muted, marginTop: 8 }}>From your line: <code>{OPS[o][2]}</code></div>
          </div>
        </div>
      )}
      <div style={{ fontSize: 12.5, color: T.muted, marginTop: 6 }}>Real output of javac (JDK 21) and javap, the JDK's class-file viewer. Constant-pool numbers vary a little between javac versions.</div>
    </div>
  );
}

// ── A pretend terminal: the classic javac / java command mistakes ──
const CMDS = [
  { c: "javac Main.java", out: () => "(silence = success. Main.class now sits next to Main.java)", ok: true },
  { c: "java Main", out: (comp) => (comp ? "Hello" : "Error: Could not find or load main class Main\nCaused by: java.lang.ClassNotFoundException: Main"), ok: true },
  { c: "java Main.class", out: () => "Error: Could not find or load main class Main.class\nCaused by: java.lang.ClassNotFoundException: Main.class", ok: false },
  { c: "javac Main", out: () => "error: Class names, 'Main', are only accepted if annotation processing is explicitly requested", ok: false },
];

function Terminal() {
  const [lines, setLines] = useState([]);
  const [compiled, setCompiled] = useState(false);
  const [path, setPath] = useState(true);
  const run = (cmd) => {
    let out;
    if (!path) out = `'${cmd.c.split(" ")[0]}' is not recognized as an internal or external command,\noperable program or batch file.`;
    else out = cmd.out(compiled);
    if (path && cmd.c === "javac Main.java") setCompiled(true);
    setLines([...lines, { c: cmd.c, out, bad: !path || !cmd.ok || (cmd.c === "java Main" && !compiled) }].slice(-5));
  };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8, alignItems: "center" }}>
        {CMDS.map((c) => (
          <button key={c.c} onClick={() => run(c)} style={{ padding: "7px 12px", borderRadius: 8, cursor: "pointer", fontFamily: CODE_FONT, fontSize: 13, border: `1.5px solid ${T.border}`, background: T.card, color: T.text }}>{c.c}</button>
        ))}
        <label style={{ fontSize: 13, color: T.slate, marginLeft: 8, cursor: "pointer" }}>
          <input type="checkbox" checked={path} onChange={(e) => setPath(e.target.checked)} /> JDK on PATH
        </label>
        <button onClick={() => { setLines([]); setCompiled(false); }} style={{ padding: "6px 10px", borderRadius: 8, cursor: "pointer", fontFamily: "inherit", fontSize: 12.5, border: `1px solid ${T.border}`, background: "transparent", color: T.slate }}>↺ clear</button>
      </div>
      <div style={{ background: T.termBg, borderRadius: 10, padding: "12px 14px", minHeight: 120, fontFamily: CODE_FONT, fontSize: 13, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
        {lines.length === 0 && <span style={{ color: "#8EA0BF" }}>C:\students\priya&gt; click a command above (Main.java is in this folder)</span>}
        {lines.map((l, i) => (
          <div key={i} style={{ marginBottom: 6 }}>
            <span style={{ color: T.termIn }}>C:\students\priya&gt; {l.c}</span>{"\n"}
            <span style={{ color: l.bad ? T.termErr : "#9BE3BC" }}>{l.out}</span>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 12.5, color: T.muted, marginTop: 6 }}>Try: <code>java Main</code> before compiling · <code>java Main.class</code> · untick "JDK on PATH".</div>
    </div>
  );
}

// ── Sorting game: compile-time or run-time? ──
const ERRS = [
  { t: "Missing ; after println(\"Hi\")", a: "compile", d: "javac reads every line before anything runs — a missing ; stops it cold." },
  { t: "System.out.println(10 / 0);", a: "run", d: "Grammatically perfect, so javac is happy. Only when the division actually happens does Java throw ArithmeticException." },
  { t: "system.out.println(\"Hi\");", a: "compile", d: "javac can't find anything called system (small s): \"error: package system does not exist\"." },
  { t: "public class Main saved as Hello.java", a: "compile", d: "javac checks the file name against the public class." },
  { t: "Printed \"Totel\" instead of \"Total\"", a: "neither", d: "No error at all! Java prints exactly what you wrote. Only a human (or a test) catches a logic/typo bug." },
  { t: "java Main when Main.class doesn't exist yet", a: "run", d: "Nothing wrong with the code — the JVM just has no class file to load. Compile first." },
];

function Sorter() {
  const [ans, setAns] = useState({});
  const pick = (i, a) => setAns({ ...ans, [i]: a });
  const right = ERRS.filter((e, i) => ans[i] === e.a).length;
  const opts = [["compile", "Compile-time", T.red], ["run", "Run-time", T.orange], ["neither", "No error shown", T.purple]];
  return (
    <div style={{ margin: "6px 0 10px", display: "grid", gap: 8 }}>
      {ERRS.map((e, i) => {
        const a = ans[i], ok = a === e.a;
        return (
          <div key={i} style={{ border: `1.5px solid ${a ? (ok ? T.green : T.red) : T.border}`, borderRadius: 10, background: T.card, padding: "10px 12px" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ flex: "1 1 260px", fontFamily: CODE_FONT, fontSize: 13.5 }}>{e.t}</div>
              {opts.map(([k, n, c]) => (
                <button key={k} onClick={() => pick(i, k)} style={{ padding: "5px 10px", borderRadius: 7, cursor: "pointer", fontFamily: "inherit", fontSize: 12.5,
                  border: `1.5px solid ${c}`, background: a === k ? c : "transparent", color: a === k ? "#fff" : c }}>{n}</button>
              ))}
            </div>
            {a && <div style={{ fontSize: 13.5, color: ok ? T.green : T.red, marginTop: 6 }}>{ok ? "✓ " : "✗ Not quite. "}<span style={{ color: T.slate }}>{e.d}</span></div>}
          </div>
        );
      })}
      <div style={{ fontSize: 13.5, color: T.slate }}>Score: <strong>{right} / {ERRS.length}</strong></div>
    </div>
  );
}

// ── Exercises ──
export const EXERCISES = {
  fixCompile: {
    id: "fixCompile", kind: "fix", title: "A compile-time error",
    task: <>javac refuses this one. Fix it so it prints <code>Compiled at last</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        System.out.println("Compiled at last";
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Compiled at last");
    }
}`,
    hints: ["Every ( needs its ).", "Close the bracket after the text: (\"…\");"],
    tests: [{ expect: "Compiled at last" }],
  },
  fixRuntime: {
    id: "fixRuntime", kind: "fix", title: "A run-time error",
    task: <>This compiles perfectly — then crashes halfway. 100 laddus are shared among <strong>4</strong> friends. Run it, see where it stops, fix the calculation. It should print <code>Laddus each:</code> then <code>25</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        System.out.println("Laddus each:");
        System.out.println(100 / 0);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Laddus each:");
        System.out.println(100 / 4);
    }
}`,
    hints: ["Notice: the first line DID print. The crash came at run-time, on line 4.", "Dividing by zero has no answer — divide by the number of friends instead."],
    tests: [{ expect: "Laddus each:\n25" }],
    requires: [{ re: /100\s*\/\s*4/, msg: "Let Java do the division: println(100 / 4)." }],
  },
  typeTwo: {
    id: "typeTwo", kind: "type", title: "Compile once, run twice",
    task: <>Type it and run it. Then press ▶ Run again: no change to the code means the same bytecode, the same output — on any machine.</>,
    show: `public class Main {
    public static void main(String[] args) {
        System.out.println("Compiled by javac");
        System.out.println("Run by the JVM");
        System.out.println(7 * 24);
    }
}`,
    typeLines: [3, 6],
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Compiled by javac");
        System.out.println("Run by the JVM");
        System.out.println(7 * 24);
    }
}`,
    hints: ["Numbers without quotes are calculated: 7 * 24 prints 168.", "Three println lines, each ending with ;"],
    tests: [{ expect: "Compiled by javac\nRun by the JVM\n168" }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Two Roads", kicker: "C vs JAVA", title: "One build per machine — or one build for all",
    blocks: [
      <P>Lesson 1.1's problem, now as a pipeline. Follow each road to the end and watch which machines can run the result.</P>,
      <Roads />,
      <KeyIdea>C compiles straight to one chip's machine code. Java compiles to <strong>bytecode</strong> — instructions for an imaginary machine, the JVM — and every real machine brings its own JVM.</KeyIdea>,
    ],
  },
  {
    label: "Bytecode", kicker: "OPEN THE .CLASS FILE", title: "What javac actually produces",
    blocks: [
      <P>Main.class isn't text. Open it three ways — and tap the parts.</P>,
      <ClassFile />,
      <P>On a real computer you run two commands. Try them in this pretend terminal — including the classic mistakes.</P>,
      <Terminal />,
      <Note color={T.orange} icon="⚠️"><strong>Classic lab errors:</strong> <code>java Main.class</code> (no .class — you name the class, not the file) and <code>'javac' is not recognized</code> (the JDK's bin folder isn't on your PATH).</Note>,
      <KeyIdea><code>javac Main.java</code> → Main.class (bytecode). <code>java Main</code> → the JVM loads and runs it. Two steps, two tools.</KeyIdea>,
    ],
  },
  {
    label: "When Did It Break?", kicker: "SORTING GAME", title: "Compile-time vs run-time",
    blocks: [
      <P>Two steps means two moments things can go wrong. javac checks the <em>grammar</em>; the JVM discovers problems only when a line actually runs. Sort each mistake:</P>,
      <Sorter />,
      <KeyIdea>Compile-time errors are the friendly ones — javac finds them before anyone runs your program. Run-time errors appear only when that line executes.</KeyIdea>,
    ],
  },
  {
    label: "Fix One of Each", kicker: "HANDS ON", title: "One compile-time, one run-time",
    blocks: [
      E.fixCompile,
      E.fixRuntime,
      <Note color={T.green} icon="✅">Did you notice? The compile error printed <em>nothing</em>; the run-time error printed the first line, then crashed. That's how you tell them apart.</Note>,
      E.typeTwo,
      <KeyIdea>javac protects you from grammar mistakes; the JVM protects the machine from bad operations (like ÷ 0) with a clear exception instead of a silent crash. Next: what's inside that JVM.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What does javac produce from Main.java?", options: ["Main.exe — machine code for your CPU", "Main.class — bytecode for the JVM", "Main.c — C code", "Nothing; Java is never compiled"], answer: 1, explain: "javac compiles to bytecode in a .class file. The JVM on each machine runs that bytecode." },
  { q: "Which command runs the compiled program?", options: ["java Main.class", "javac Main", "java Main", "run Main.java"], answer: 2, explain: "You give java the CLASS name, not the file name: java Main." },
  { q: "System.out.println(5 / 0); — when does Java complain?", options: ["Compile-time: javac refuses", "Run-time: ArithmeticException when the line runs", "Never; it prints Infinity", "Only on Windows"], answer: 1, explain: "The line is grammatically correct, so javac compiles it. The division fails only when it executes." },
  { q: "'javac' is not recognized as an internal or external command. What's wrong?", options: ["Your code has a syntax error", "The JDK isn't installed or its bin folder isn't on PATH", "The class name is wrong", "You need to restart Java"], answer: 1, explain: "The shell can't even find the javac tool — your code hasn't been looked at yet. Install the JDK and add its bin folder to PATH." },
];

export default function Unit2_2(props) {
  return (
    <LessonShell {...props} unitId="Unit2_2" crumb="MODULE 2 › LESSON 2.2" title="Compile, Then Run"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 2.3 — Inside the JVM", text: "The class loader, the verifier, the JIT compiler that makes Java fast, and the garbage collector that cleans up after you." }} />
  );
}
