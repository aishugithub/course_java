import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

// ── Input → Process → Output: every program has the same shape ──
const IPO = [
  { k: "atm", n: "🏧 ATM", i: "Card + PIN + ₹2000", p: "Check PIN, check balance, subtract 2000", o: "Cash + receipt" },
  { k: "calc", n: "🧮 Calculator", i: "12 × 7", p: "Multiply the two numbers", o: "84 on the screen" },
  { k: "zomato", n: "🍛 Food app", i: "Your location + 'biryani'", p: "Find open restaurants nearby, sort by rating", o: "A list of 20 restaurants" },
  { k: "hello", n: "👋 Hello.java", i: "(nothing)", p: "Run main, one println after another", o: "Hello from Java!" },
];

function IPOWidget() {
  const [k, setK] = useState("atm");
  const cur = IPO.find((x) => x.k === k);
  const cell = (title, txt, col) => (
    <div style={{ flex: "1 1 160px", border: `1.5px solid ${col}`, borderRadius: 12, background: tint(col, "0C"), padding: "12px 14px" }}>
      <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.3, color: col, fontWeight: 700 }}>{title}</div>
      <div style={{ fontSize: 15, color: T.text, marginTop: 4 }}>{txt}</div>
    </div>
  );
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {IPO.map((x) => (
          <button key={x.k} onClick={() => setK(x.k)} style={{ padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
            border: `1.5px solid ${k === x.k ? T.navy : T.border}`, background: k === x.k ? T.navy : T.card, color: k === x.k ? "#fff" : T.slate }}>{x.n}</button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        {cell("INPUT", cur.i, T.blue)}<span style={{ fontSize: 20, color: T.muted }}>→</span>
        {cell("PROCESS", cur.p, T.purple)}<span style={{ fontSize: 20, color: T.muted }}>→</span>
        {cell("OUTPUT", cur.o, T.green)}
      </div>
    </div>
  );
}

// ── Why languages: the same job at four levels ──
const LEVELS = [
  { n: "Machine code", c: T.red, code: "B8 01 00 00 00 BF 01 00 00 00 48 BE\n00 20 40 00 00 00 00 00 BA 06 00 00\n00 0F 05 ...", d: "What the CPU really runs: numbers. Different for every chip family. Nobody writes this by hand any more." },
  { n: "Assembly", c: T.purple, code: "mov eax, 1     ; job 1 = write\nmov edi, 1     ; where: the screen\nmov rsi, msg   ; what: \"Hello\\n\"\nmov edx, 6     ; how many bytes\nsyscall        ; ask the OS to do it", d: "The same machine code (slide one step left), one line per instruction, with names instead of numbers (B8 01 00 00 00 is mov eax, 1). An assembler turns it back into numbers. Still tied to ONE chip family: this is x86-64; a phone's ARM chip needs a different program." },
  { n: "C", c: T.orange, code: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello\\n");\n    return 0;\n}', d: "Readable, but the compiler turns it into machine code for ONE kind of machine (Lesson 1.1)." },
  { n: "Java", c: T.blue, code: 'public class Hello {\n    public static void main(String[] args) {\n        System.out.println("Hello");\n    }\n}', d: "Readable, and compiled once into bytecode that any JVM runs (Lesson 1.3). A little more ceremony — this lesson explains every word." },
];

function Levels() {
  const [i, setI] = useState(LEVELS.length - 1);
  const L = LEVELS[i];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <input type="range" min={0} max={LEVELS.length - 1}value={i} onChange={(e) => setI(+e.target.value)} style={{ width: "100%", maxWidth: 520, accentColor: L.c }} />
      <div style={{ display: "flex", justifyContent: "space-between", maxWidth: 520, fontSize: 12, color: T.muted, fontFamily: MONO }}>
        <span>CPU-friendly</span><span>human-friendly</span>
      </div>
      <div className="fh-two" style={{ marginTop: 10 }}>
        <CodeBlock title={L.n} code={L.code} />
        <div style={{ border: `1.5px solid ${L.c}`, borderRadius: 10, padding: "12px 14px", fontSize: 14.5, color: T.slate, lineHeight: 1.65, background: T.card }}>{L.d}</div>
      </div>
    </div>
  );
}

// ── Hover-to-explain every token of Hello World ──
const TOKENS = [
  [["public", "Anyone may use this class — including the JVM, which has to find it.", T.blue, "No equivalent: C has no classes."],
   ["class", "Starts a class: Java's container for code. Every Java program lives in at least one.", T.blue, "C has no classes — code sits loose in the file."],
   ["Hello", "The class's name. Capital first letter by convention. The file MUST be Hello.java.", T.teal, "C doesn't care what the file is called."],
   ["{", "Opens the class body. Everything up to the matching } belongs to Hello.", T.muted, "Same braces as C."]],
  [["public", "The JVM (outside your class) must be allowed to call main.", T.blue, ""],
   ["static", "main belongs to the class itself — the JVM can call it without first making an object. (Objects arrive in Module 3.)", T.purple, "Every C function is like this already."],
   ["void", "main gives nothing back when it finishes.", T.purple, "C's main returns int (return 0;). Java's returns nothing."],
   ["main", "The exact name the JVM looks for. Spell it differently and the program has no starting point.", T.green, "Same as C: execution starts at main."],
   ["(String[] args)", "A list of words typed after the program name on the command line (java Hello a b). Unused for now, but required.", T.orange, "C's (int argc, char *argv[])."],
   ["{", "Opens main's body.", T.muted, ""]],
  [["System", "A built-in class that represents the computer running you.", T.blue, ""],
   [".out", "System's output stream: the console.", T.blue, "C's stdout."],
   [".println", "Print this, then end the line.", T.green, "printf(\"...\\n\")"],
   ['("Hello")', "The text to print. Text in Java goes in double quotes.", T.orange, ""],
   [";", "End of statement — Java's full stop. Every statement needs one.", T.red, "Same as C."]],
  [["}", "Closes main.", T.muted, ""]],
  [["}", "Closes the class. Every { has exactly one }.", T.muted, ""]],
];

function Anatomy() {
  const [sel, setSel] = useState([0, 2]);
  const t = TOKENS[sel[0]][sel[1]];
  const indent = ["", "    ", "        ", "    ", ""];
  return (
    <div className="fh-two" style={{ margin: "6px 0 10px" }}>
      <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, background: T.codeBg, padding: "12px 14px", fontFamily: CODE_FONT, fontSize: 15, lineHeight: 2 }}>
        {TOKENS.map((line, li) => (
          <div key={li} style={{ whiteSpace: "pre" }}>
            {indent[li]}
            {line.map((tk, ti) => {
              const on = sel[0] === li && sel[1] === ti;
              return (
                <span key={ti} onMouseEnter={() => setSel([li, ti])} onClick={() => setSel([li, ti])} style={{
                  cursor: "pointer", padding: "2px 3px", borderRadius: 4, marginRight: tk[0].startsWith(".") || tk[0].startsWith("(") || tk[0] === ";" ? 0 : 6,
                  background: on ? tint(tk[2], "26") : "transparent", outline: on ? `1.5px solid ${tk[2]}` : "none", color: T.text,
                }}>{tk[0]}</span>
              );
            })}
          </div>
        ))}
      </div>
      <div style={{ border: `1.5px solid ${t[2]}`, borderRadius: 10, background: T.card, padding: "14px 16px" }}>
        <div style={{ fontFamily: CODE_FONT, fontSize: 18, fontWeight: 700, color: t[2] }}>{t[0]}</div>
        <div style={{ fontSize: 14.5, color: T.slate, lineHeight: 1.65, marginTop: 6 }}>{t[1]}</div>
        {t[3] && <div style={{ marginTop: 10, fontSize: 13.5, color: T.orange, background: tint(T.orange, "10"), borderRadius: 8, padding: "6px 10px" }}><strong>In C:</strong> {t[3]}</div>}
        <div style={{ marginTop: 12, fontSize: 12.5, color: T.muted }}>👆 Hover (or tap) any word on the left.</div>
      </div>
    </div>
  );
}

// ── File name must match the public class name ──
function FileName() {
  const [file, setFile] = useState("Hello.java");
  const [cls, setCls] = useState("Hello");
  const ok = file === `${cls}.java`;
  const field = (v, set, label) => (
    <label style={{ display: "block", fontSize: 12.5, color: T.slate }}>
      {label}
      <input value={v} onChange={(e) => set(e.target.value.replace(/\s/g, ""))} style={{ display: "block", marginTop: 4, padding: "8px 10px", fontFamily: CODE_FONT, fontSize: 15, border: `1.5px solid ${T.border}`, borderRadius: 8, width: 200, background: T.codeBg, color: T.text }} />
    </label>
  );
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 10 }}>
        {field(file, setFile, "📄 File name")}
        {field(cls, setCls, "public class …")}
      </div>
      <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13.5, borderRadius: 10, padding: "12px 14px", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
        <span style={{ color: T.termIn }}>&gt; javac {file}</span>{"\n"}
        {ok ? <span style={{ color: "#9BE3BC" }}>(no message — {cls}.class created ✓)</span>
          : <span style={{ color: T.termErr }}>{file}:1: error: class {cls} is public, should be declared in a file named {cls}.java{"\n"}public class {cls} {"{"}{"\n"}       ^</span>}
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Try: rename the class to <code>hello</code> (small h), or the file to <code>Main.java</code>.</div>
    </div>
  );
}

// ── Exercises ──
const CARD = `public class Main {
    public static void main(String[] args) {
        System.out.println("*** Happy Diwali ***");
        System.out.println("Dear Amma,");
        System.out.println("Wishing you light and joy.");
        System.out.println("Love, Karthik");
    }
}`;
const CARD_OUT = "*** Happy Diwali ***\nDear Amma,\nWishing you light and joy.\nLove, Karthik";

export const EXERCISES = {
  card: {
    id: "card", kind: "type", title: "A greeting card",
    task: <>Type this program — every word you just hovered over — then press ▶ Run.</>,
    show: CARD, typeLines: [2, 4, 5], solution: CARD,
    hints: ["Start with the two skeleton lines: public class Main { and public static void main(String[] args) {", "Four println lines, each ending with ;", "Close with two } — one for main, one for the class."],
    tests: [{ expect: CARD_OUT }],
  },
  fixBrace: {
    id: "fixBrace", kind: "fix", title: "Bug: a lonely brace",
    task: <>It should print <code>Braces come in pairs</code>. Count the <code>{"{"}</code> and the <code>{"}"}</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        System.out.println("Braces come in pairs");

}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Braces come in pairs");
    }
}`,
    hints: ["Two { open, but only one } closes.", "Add a } after the println line to close main."],
    tests: [{ expect: "Braces come in pairs" }],
  },
  fixSystem: {
    id: "fixSystem", kind: "fix", title: "Bug: two case mistakes",
    task: <>Two words have the wrong case. Fix both so it prints <code>Java is case-sensitive</code>.</>,
    starter: `public class Main {
    public static void Main(String[] args) {
        system.out.println("Java is case-sensitive");
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Java is case-sensitive");
    }
}`,
    hints: ["System is a class: capital S.", "The JVM looks for main — all lowercase. Main (capital M) is a different name, so there's no start point."],
    tests: [{ expect: "Java is case-sensitive" }],
  },
  myCard: {
    id: "myCard", kind: "make", title: "Your own greeting card",
    task: <>Make a card for someone real — a friend's birthday, a festival, a thank-you to a teacher. At least <strong>4 lines</strong>: a top border, at least two lines of message, and a bottom border. A border is any short line of symbols, like <code>***</code> or <code>~~~</code>; it doesn't have to match the top one.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        // your card here
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("~~~");
        System.out.println("Happy Birthday, Divya!");
        System.out.println("From the whole CSE-A gang");
        System.out.println("~~~");
    }
}`,
    hints: ["Plan the lines first: border, message, message, border.", "A border can be as short as *** — no need to count long lines."],
    tests: [{
      check: (out) => {
        const l = out.replace(/\r/g, "").split("\n").map((s) => s.trimEnd()).filter((s) => s !== "");
        if (l.length < 4) return `Your card has ${l.length} line(s); it needs at least 4.`;
        const isBorder = (s) => s.trim().length >= 3 && !/[A-Za-z0-9]/.test(s);
        if (!isBorder(l[0])) return "Start with a border line: 3 or more symbols and no letters, like ***.";
        if (!isBorder(l[l.length - 1])) return "End with a border line: 3 or more symbols and no letters, like ***.";
        if (l.slice(1, -1).filter((s) => /[A-Za-z]/.test(s)).length < 2) return "Put at least two lines of message (with words) between the borders.";
        return null;
      },
    }],
    success: "A real card, from a real program. Send them a screenshot!",
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "What's a Program?", kicker: "BEFORE THE SYNTAX", title: "Every program: Input → Process → Output",
    blocks: [
      <P>A program is a recipe a computer follows. Whatever it does, it has the same three parts. Click through:</P>,
      <IPOWidget />,
      <P>Why not talk to the CPU directly? Slide from what the CPU understands to what humans understand:</P>,
      <Levels />,
      <KeyIdea>A programming language is a translator's agreement: you write something humans can read, a tool turns it into something the machine runs. Java's tool makes ONE output for ALL machines.</KeyIdea>,
    ],
  },
  {
    label: "Anatomy", kicker: "WORD BY WORD", title: "public static void main — decoded",
    blocks: [
      <P>In Lesson 1.6 you copied the skeleton on trust. Now every word earns its place. The orange boxes show what C does instead.</P>,
      <Anatomy />,
      <KeyIdea>Two layers: a <strong>class</strong> (the container) holding a <strong>main method</strong> (the starting point). Your statements go inside main, one per line, each ending in ;.</KeyIdea>,
    ],
  },
  {
    label: "The Rules", kicker: "FIVE RULES JAVAC ENFORCES", title: "File name = class name (and four more rules)",
    blocks: [
      <P>C never cared what you called hello.c. Java does: a <code>public class Hello</code> must live in <code>Hello.java</code>. Break it and see what javac says:</P>,
      <FileName />,
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8, margin: "14px 0" }}>
        {[["1", "File name = public class name", "Hello.java ↔ class Hello"], ["2", "Case matters", "System ≠ system, main ≠ Main"], ["3", "Every statement ends with ;", "println(\"Hi\");"], ["4", "Every { has its }", "class { main { } }"], ["5", "Text goes in \"double quotes\"", "'Hi' is not a String"]].map(([n, a, b]) => (
          <div key={n} style={{ border: `1px solid ${T.border}`, borderRadius: 10, background: T.card, padding: "10px 12px" }}>
            <div style={{ fontFamily: MONO, color: T.bronze, fontSize: 11 }}>RULE {n}</div>
            <div style={{ fontWeight: 700, fontSize: 14, margin: "3px 0" }}>{a}</div>
            <div style={{ fontFamily: CODE_FONT, fontSize: 12.5, color: T.slate }}>{b}</div>
          </div>
        ))}
      </div>,
      E.card,
      <Note color={T.blue} icon="ℹ️">In this course the editor always uses <code>public class Main</code> — the site saves it as Main.java for you.</Note>,
      <KeyIdea>javac checks these rules before anything runs. A rule broken = no .class file = nothing to run.</KeyIdea>,
    ],
  },
  {
    label: "Fix & Make", kicker: "HANDS ON", title: "Break the rules, then follow them",
    blocks: [
      <P>Two broken programs: read javac's message, find the rule, fix it.</P>,
      E.fixBrace,
      E.fixSystem,
      <P>Now no template to type from — just the skeleton.</P>,
      E.myCard,
      <KeyIdea>You now know what every word of the skeleton means. Next: what happens <em>after</em> you press Run — javac, bytecode and the JVM.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "A food-delivery app shows you 20 restaurants. In Input → Process → Output, the list of 20 is the…", options: ["Input", "Process", "Output", "Compiler"], answer: 2, explain: "What the program gives back to you is the output. Your location and search word were the input." },
  { q: "You save public class Marks { … } in a file called marks.java. What happens?", options: ["It compiles fine", "javac: class Marks is public, should be declared in a file named Marks.java", "It runs but prints nothing", "Windows renames the file automatically"], answer: 1, explain: "The file name must match the public class name exactly — including the capital M." },
  { q: "Why is main declared static?", options: ["So it runs faster", "So the JVM can call it without first creating an object", "Because it prints text", "Because C requires it"], answer: 1, explain: "static means it belongs to the class itself. The JVM calls Main.main(...) directly — no object needed. Objects come in Module 3." },
  { q: "Which is the Java version of C's printf(\"Hi\\n\");?", options: ["print(\"Hi\")", "System.out.println(\"Hi\");", "system.out.println('Hi');", "cout << \"Hi\";"], answer: 1, explain: "Capital-S System, .out, .println — which ends the line for you — double quotes and a semicolon." },
];

export default function Unit2_1(props) {
  return (
    <LessonShell {...props} unitId="Unit2_1" crumb="MODULE 2 › LESSON 2.1" title="Anatomy of a Java Program"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 2.2 — Compile, Then Run", text: "Watch your Main.java turn into bytecode, and learn which mistakes javac catches and which slip through to run-time." }} />
  );
}
