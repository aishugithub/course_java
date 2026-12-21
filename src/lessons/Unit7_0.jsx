import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

// Lesson 7.0: keyboard input with Scanner. Added 2026-12-20 as the opener of Module 7
// (id Unit7_0 so no later lesson is renumbered). Exercises feed typed input through
// tests[].inputs; the runner shows each line the program reads, like a terminal.

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const term = { fontFamily: CODE_FONT, fontSize: 14, background: T.termBg, color: T.termText, borderRadius: 8, padding: "8px 12px", margin: 0, minHeight: 48, whiteSpace: "pre-wrap" };

// ── The need: a value baked in vs a value asked for ──
function Need() {
  const [asked, setAsked] = useState(false);
  const [typed, setTyped] = useState("72");
  const ok = /^-?\d+$/.test(typed.trim());
  const marks = asked ? (ok ? +typed.trim() : null) : 72;
  const grade = marks === null ? null : marks >= 75 ? "Distinction" : marks >= 40 ? "Pass" : "Fail";
  const code = asked
    ? `Scanner sc = new Scanner(System.in);\nSystem.out.print("Enter your marks: ");\nint marks = sc.nextInt();\n// ... the same if-else as before`
    : `int marks = 72;\n// ... if-else prints the result`;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
        <button onClick={() => setAsked(false)} style={pill(!asked, T.red)}>Value written in the code</button>
        <button onClick={() => setAsked(true)} style={pill(asked, T.green)}>Value asked from the user</button>
      </div>
      <div className="fh-two">
        <pre style={{ fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1.5px solid ${asked ? T.green : T.red}`, borderRadius: 10, padding: "8px 12px", margin: 0, whiteSpace: "pre-wrap" }}>{code}</pre>
        <div>
          {asked && (
            <label style={{ fontSize: 14, color: T.slate }}>You are the user. Type marks:{" "}
              <input value={typed} onChange={(e) => setTyped(e.target.value)} style={{ width: 90, fontFamily: CODE_FONT, fontSize: 15, padding: "3px 6px", border: `1.5px solid ${T.border}`, borderRadius: 6 }} />
            </label>
          )}
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze, marginTop: 8 }}>OUTPUT</div>
          <pre style={term}>{asked
            ? (ok ? `Enter your marks: ${typed.trim()}\n${grade}` : `Enter your marks: ${typed}\nException in thread "main" java.util.InputMismatchException`)
            : grade}</pre>
        </div>
      </div>
      <div style={{ fontSize: 13.5, marginTop: 6, color: asked ? T.green : T.red }}>
        {asked ? "One program, any student: each person who runs it types their own marks." : "To check another student's marks you must edit the code and compile again. The user can't change anything."}
      </div>
    </div>
  );
}

// ── Anatomy: the three lines ──
const STEPS = [
  { code: "import java.util.Scanner;", say: "Scanner is a ready-made class in the package java.util. Java knows String, System and Math (package java.lang) without being told, but for anything else you say where it lives. The import line goes at the very top, above the class." },
  { code: "Scanner sc = new Scanner(System.in);", say: "Make one Scanner object and call it sc. System.in is the keyboard, the partner of System.out, the screen. Make it once, at the start of main, and use it for every read." },
  { code: "System.out.print(\"Enter your age: \");", say: "Tell the user what to type: a prompt. Use print, not println, so the cursor waits on the same line, right after the colon." },
  { code: "int age = sc.nextInt();", say: "The program stops and waits. The user types 19 and presses Enter; nextInt() turns the typed text \"19\" into the int 19 and stores it in age." },
];
function Anatomy() {
  const [k, setK] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      {STEPS.map((s, i) => (
        <div key={s.code} style={{ fontFamily: CODE_FONT, fontSize: 15.5, fontWeight: i === k ? 700 : 500, padding: "5px 12px", borderRadius: 6, background: i === k ? tint(T.amber, "28") : "transparent", color: i <= k ? T.text : T.muted }}>{s.code}</div>
      ))}
      <div style={{ fontSize: 14.5, color: T.slate, minHeight: 64, margin: "10px 0 6px" }}>{STEPS[k].say}</div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setK(Math.max(0, k - 1))} style={btnStyle(T.card, T.navy)}>◀ Back</button>
        <button onClick={() => setK(Math.min(STEPS.length - 1, k + 1))} style={btnStyle(k === STEPS.length - 1 ? T.muted : T.navy, "#fff", k === STEPS.length - 1)} disabled={k === STEPS.length - 1}>Next line ▶</button>
        <span style={{ alignSelf: "center", fontFamily: MONO, fontSize: 12, color: T.muted }}>{k + 1} / {STEPS.length}</span>
      </div>
    </div>
  );
}

// ── The reader: what each method takes from the typed text ──
const BUFFERS = [
  { label: "19 ⏎ Asha Rao ⏎", text: "19\nAsha Rao\n", say: "The user typed an age, pressed Enter, then a name and Enter. Try nextInt() then nextLine()." },
  { label: "Asha Rao 19 ⏎", text: "Asha Rao 19\n", say: "One line with three words. Compare next() with nextLine()." },
  { label: "seventy ⏎", text: "seventy\n", say: "The user typed a word where the program wants a number. Try nextInt()." },
  { label: "7.5 ⏎ 3 ⏎", text: "7.5\n3\n", say: "A decimal, then a whole number. Which method can read 7.5?" },
];
const isWs = (ch) => ch === " " || ch === "\n";
function readToken(text, pos) {
  let s = pos;
  while (s < text.length && isWs(text[s])) s++;
  if (s >= text.length) return null;
  let e = s;
  while (e < text.length && !isWs(text[e])) e++;
  return { tok: text.slice(s, e), end: e };
}
const METHODS = {
  "nextInt()": (text, pos) => {
    const t = readToken(text, pos);
    if (!t) return { wait: true };
    if (!/^-?\d+$/.test(t.tok)) return { error: `InputMismatchException: "${t.tok}" is not a whole number. Nothing was read.` };
    return { value: t.tok, show: t.tok, end: t.end };
  },
  "nextDouble()": (text, pos) => {
    const t = readToken(text, pos);
    if (!t) return { wait: true };
    if (!/^-?\d+(\.\d+)?$/.test(t.tok)) return { error: `InputMismatchException: "${t.tok}" is not a number. Nothing was read.` };
    return { value: t.tok, show: String(t.tok.includes(".") ? +t.tok : (+t.tok).toFixed(1)), end: t.end };
  },
  "next()": (text, pos) => {
    const t = readToken(text, pos);
    if (!t) return { wait: true };
    return { value: t.tok, show: `"${t.tok}"`, end: t.end };
  },
  "nextLine()": (text, pos) => {
    if (pos >= text.length) return { wait: true };
    const nl = text.indexOf("\n", pos);
    const line = text.slice(pos, nl < 0 ? text.length : nl);
    return { value: line, show: `"${line}"`, end: nl < 0 ? text.length : nl + 1, empty: line === "" };
  },
};
function Reader() {
  const [b, setB] = useState(0);
  const [pos, setPos] = useState(0);
  const [log, setLog] = useState([]);
  const { text } = BUFFERS[b];
  const pick = (i) => { setB(i); setPos(0); setLog([]); };
  const call = (name) => {
    const r = METHODS[name](text, pos);
    if (r.wait) return setLog([...log, { name, msg: "Nothing left: the program stops and waits for the user to type more.", col: T.muted }]);
    if (r.error) return setLog([...log, { name, msg: r.error, col: T.red }]);
    setPos(r.end);
    setLog([...log, { name, msg: `gives ${r.show}${r.empty ? "  (an EMPTY string: only the leftover Enter was there)" : ""}`, col: r.empty ? T.orange : T.green }]);
  };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 6 }}>What the user typed:</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {BUFFERS.map((x, i) => <button key={x.label} onClick={() => pick(i)} style={{ ...pill(b === i, T.teal), fontFamily: CODE_FONT }}>{x.label}</button>)}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 2, margin: "12px 0 4px", fontFamily: CODE_FONT, fontSize: 17 }}>
        {text.split("").map((ch, i) => (
          <span key={i} style={{ position: "relative", minWidth: 18, textAlign: "center", padding: "4px 3px", borderRadius: 4,
            background: i < pos ? T.deep : ch === "\n" ? tint(T.purple, "18") : tint(T.teal, "12"), color: i < pos ? T.muted : ch === "\n" ? T.purple : T.text,
            textDecoration: i < pos ? "line-through" : "none", borderLeft: i === pos ? `3px solid ${T.amber}` : "3px solid transparent" }}>{ch === "\n" ? "⏎" : ch === " " ? "·" : ch}</span>
        ))}
        <span style={{ borderLeft: pos >= text.length ? `3px solid ${T.amber}` : "3px solid transparent", padding: "4px 3px" }}>&nbsp;</span>
      </div>
      <div style={{ fontSize: 12.5, color: T.muted, marginBottom: 8 }}>{BUFFERS[b].say} The amber bar is where the Scanner has got to; crossed-out text is already read. ⏎ is the Enter key, · a space.</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {Object.keys(METHODS).map((m) => <button key={m} onClick={() => call(m)} style={{ ...btnStyle(T.navy, "#fff"), fontFamily: CODE_FONT }}>sc.{m}</button>)}
        <button onClick={() => pick(b)} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
      <div style={{ marginTop: 10, minHeight: 30 }}>
        {log.map((l, i) => (
          <div key={i} style={{ fontSize: 14, color: l.col, padding: "2px 0" }}><code style={{ fontFamily: CODE_FONT }}>sc.{l.name}</code> {l.msg}</div>
        ))}
      </div>
    </div>
  );
}

// ── Exercises ──
const GREET = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Your name: ");
        String name = sc.nextLine();
        System.out.print("Your age: ");
        int age = sc.nextInt();
        System.out.println("Hello, " + name + "! Next year you will be " + (age + 1) + ".");
    }
}`;

const PRED = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("First: ");
        int a = sc.nextInt();
        System.out.print("Second: ");
        int b = sc.nextInt();
        System.out.println(a + b);
        System.out.println(a / b);
        System.out.println("" + a + b);
    }
}`;

export const EXERCISES = {
  greet: {
    id: "greet", kind: "type", title: "Ask, then answer",
    task: <><strong>The question:</strong> ask the user for their name and their age, then greet them and say how old they will be next year. Press ▶ Run: the program stops and waits for you, as on any computer. Type <code>Asha Rao</code> in the output box and press Enter, then <code>19</code> and Enter. Once it runs, change <code>nextLine()</code> to <code>next()</code> and run again: what happened to "Rao"?</>,
    show: GREET, typeLines: [1, 5, 7, 9, 12], solution: GREET,
    hints: ["The first line is import java.util.Scanner;  (a capital S, and a semicolon).", "Scanner sc = new Scanner(System.in);  (System.in is the keyboard)", "Text with spaces: sc.nextLine(). A whole number: sc.nextInt()."],
    tests: [
      { inputs: ["Asha Rao", "19"], expect: "Your name: Asha Rao\nYour age: 19\nHello, Asha Rao! Next year you will be 20." },
      { inputs: ["Ravi", "17"], expect: "Your name: Ravi\nYour age: 17\nHello, Ravi! Next year you will be 18.", hidden: true, why: "Use the variables name and age, not typed values." },
    ],
    requires: [{ re: /import\s+java\.util\.Scanner\s*;/, msg: "Start with import java.util.Scanner;" }, { re: /new\s+Scanner\s*\(\s*System\.in\s*\)/, msg: "Make the Scanner with new Scanner(System.in)." }],
  },
  pred: {
    id: "pred", kind: "predict", title: "Predict: the user types 8, then 5",
    inputs: ["8", "5"],
    task: <><strong>The question:</strong> the program reads two whole numbers and prints three results. The user types <code>8</code> and then <code>5</code>. What is on the screen at the end? Write it the way a terminal shows it: each prompt with what the user typed after it on the same line (Enter then moves to a new line), then the three printed lines.</>,
    code: PRED, solution: "First: 8\nSecond: 5\n13\n1\n85",
    hints: ["The screen shows the prompt First: and the 8 the user typed on one line, because print leaves the cursor there.", "8 / 5 with two ints is integer division (Lesson 5.1).", "\"\" + a + b works left to right: \"\" + 8 is the text \"8\", then + 5 sticks on \"5\"."],
  },
  fixRoll: {
    id: "fixRoll", kind: "fix", title: "Bug: the vanishing name",
    task: <><strong>The question:</strong> read a roll number and then a full name, and print them together. With the input <code>12</code> and <code>Asha Rao</code> it should end with <code>Roll 12 is Asha Rao</code>. First it won't compile. After that, the name comes out empty: use the Reader above to see why.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Roll number: ");
        int roll = sc.nextInt();
        System.out.print("Name: ");
        String name = sc.nextLine();
        System.out.println("Roll " + roll + " is " + name);
    }
}`,
    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Roll number: ");
        int roll = sc.nextInt();
        sc.nextLine();
        System.out.print("Name: ");
        String name = sc.nextLine();
        System.out.println("Roll " + roll + " is " + name);
    }
}`,
    hints: ["cannot find symbol Scanner: Java doesn't know where Scanner lives. Add import java.util.Scanner; as the first line.", "nextInt() reads 12 but leaves the Enter behind. The nextLine() for the name reads that leftover Enter: an empty string.", "Add one extra sc.nextLine(); right after the nextInt() line, to throw away the leftover Enter."],
    tests: [
      { inputs: ["12", "Asha Rao"], expect: "Roll number: 12\nName: Asha Rao\nRoll 12 is Asha Rao" },
      { inputs: ["7", "Ravi Kumar"], expect: "Roll number: 7\nName: Ravi Kumar\nRoll 7 is Ravi Kumar", hidden: true },
    ],
    requires: [{ re: /import\s+java\.util\.Scanner\s*;/, msg: "Add import java.util.Scanner; at the top." }],
    forbids: [{ re: /Asha|Ravi/, msg: "Read the name from the user; don't type it into the code." }],
  },
  makeRect: {
    id: "makeRect", kind: "make", title: "Make: the room calculator",
    task: <><strong>The question:</strong> read the length and width of a room (in metres, decimals allowed) and print its area and perimeter. Prompt with <code>Length: </code> and <code>Width: </code> and read each with <code>nextDouble()</code>. For <code>4.5</code> and <code>3</code> the screen ends with <code>Area: 13.5</code> and <code>Perimeter: 15.0</code>.</>,
    starter: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        // make a Scanner, ask for length and width, print area and perimeter
    }
}`,
    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Length: ");
        double length = sc.nextDouble();
        System.out.print("Width: ");
        double width = sc.nextDouble();
        System.out.println("Area: " + (length * width));
        System.out.println("Perimeter: " + (2 * (length + width)));
    }
}`,
    hints: ["Scanner sc = new Scanner(System.in);  then  double length = sc.nextDouble();", "Area = length * width; perimeter = 2 * (length + width).", "Put each sum in brackets inside println, or Java joins the text first."],
    tests: [
      { inputs: ["4.5", "3"], expect: "Length: 4.5\nWidth: 3\nArea: 13.5\nPerimeter: 15.0" },
      { inputs: ["2.5", "2"], expect: "Length: 2.5\nWidth: 2\nArea: 5.0\nPerimeter: 9.0", hidden: true, why: "Work the answers out from length and width." },
    ],
    requires: [{ re: /nextDouble\s*\(/, msg: "Read the sizes with sc.nextDouble()." }],
    forbids: [{ re: /13\.5|15\.0/, msg: "Let Java calculate the area and perimeter." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Why Input?", kicker: "THE NEED", title: "A program the user can talk to",
    blocks: [
      <P>Every program so far had its values written into the code: <code>int marks = 72;</code>. A real program has three parts: <strong>input</strong> (values come in), <strong>process</strong> (work on them), <strong>output</strong> (show the result). You have done the last two. Now the first:</P>,
      <Need />,
      <KeyIdea>Input lets one program work for every user. The program stops, the user types, and the typed value goes into a variable.</KeyIdea>,
    ],
  },
  {
    label: "Three Lines", kicker: "IMPORT · CREATE · READ", title: "Scanner sc = new Scanner(System.in);",
    blocks: [
      <P>Reading from the keyboard takes three lines you'll write in almost every program from now on. Step through them:</P>,
      <Anatomy />,
      <CodeBlock title="Main.java" code={`import java.util.Scanner;              // 1. where Scanner lives

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);   // 2. one Scanner, reading the keyboard
        System.out.print("Enter your age: ");
        int age = sc.nextInt();                // 3. wait, read, store
        System.out.println("In 5 years you will be " + (age + 5));
    }
}`} />,
      <Note color={T.orange} icon="🔁">C vs Java: in C you write <code>scanf("%d", &amp;age);</code>. In Java there is no <code>%d</code> and no <code>&amp;</code>: the method's name says the type (<code>nextInt</code>), and it <em>returns</em> the value, so you store it with <code>=</code>.</Note>,
      <KeyIdea>Forget the import and Java says <code>cannot find symbol: class Scanner</code>. The fix is always the same first line: <code>import java.util.Scanner;</code></KeyIdea>,
    ],
  },
  {
    label: "Read Methods", kicker: "ONE PER TYPE", title: "nextInt, nextDouble, next, nextLine",
    blocks: [
      <P>Each method reads a different kind of value. Pick what the user typed, then call methods one after another and watch the Scanner move along the text:</P>,
      <Reader />,
      <CodeBlock title="Which method?" code={`int n       = sc.nextInt();      // a whole number: 19
double d    = sc.nextDouble();   // a decimal: 7.5 (a whole number like 3 is fine too)
String w    = sc.next();         // one word: stops at a space
String line = sc.nextLine();     // the rest of the line, spaces and all
char c      = sc.next().charAt(0);   // one character: read a word, keep its first letter
boolean b   = sc.nextBoolean();  // true or false`} />,
      <KeyIdea><code>next()</code> stops at a space; <code>nextLine()</code> takes the whole line. For a full name, use <code>nextLine()</code>.</KeyIdea>,
    ],
  },
  {
    label: "Gotchas", kicker: "TWO TRAPS", title: "The leftover Enter, and the wrong type",
    blocks: [
      <P><strong>Trap 1: nextInt() then nextLine().</strong> In the Reader, pick <code>19 ⏎ Asha Rao ⏎</code> and call <code>nextInt()</code> then <code>nextLine()</code>. The name comes back <strong>empty</strong>. <code>nextInt()</code> took <code>19</code> and stopped; the Enter after it is still waiting, and <code>nextLine()</code> reads up to that Enter: nothing.</P>,
      <CodeBlock title="The fix: throw the leftover Enter away" code={`int roll = sc.nextInt();
sc.nextLine();                  // eats the Enter left after the number
String name = sc.nextLine();    // now reads "Asha Rao"`} />,
      <P><strong>Trap 2: the wrong type.</strong> Pick <code>seventy ⏎</code> and call <code>nextInt()</code>. The program stops with <code>InputMismatchException</code>. The same happens if the user types <code>7.5</code> for <code>nextInt()</code>. For now, say in the prompt exactly what to type. Exception handling, a later topic, shows how to catch the mistake and ask again.</P>,
      <Note color={T.blue} icon="💡">You may see <code>sc.close();</code> at the end of programs in books. It is tidy, but a short program doesn't need it, and once closed, <code>System.in</code> can't be read again.</Note>,
      <KeyIdea>After <code>nextInt()</code> or <code>nextDouble()</code>, add one <code>sc.nextLine();</code> before reading a line of text.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Ask, read, answer",
    blocks: [
      <P>Four programs. ▶ Run works like a real terminal: when the program asks, type your answer in the output box and press Enter. ✓ Check types the test input by itself.</P>,
      E.greet,
      E.pred,
      E.fixRoll,
      E.makeRect,
      <KeyIdea>Now ask for the marks of 60 students. Sixty <code>nextInt()</code> calls into sixty variables? Lesson 7.1 gives you one name for all of them: an array.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which line must come before you can use Scanner?", options: ["#include <Scanner>", "import java.util.Scanner;", "using Scanner;", "Nothing: Java always knows Scanner"], answer: 1, explain: "Scanner lives in java.util. Only java.lang classes (String, System, Math) need no import." },
  { q: "What does System.in stand for in new Scanner(System.in)?", options: ["The screen", "A file called in", "The keyboard (standard input)", "The internet"], answer: 2, explain: "System.out is the screen; System.in is the keyboard." },
  { q: "The user types Asha Rao and presses Enter. What does sc.next() return?", options: ["\"Asha Rao\"", "\"Asha\"", "\"Rao\"", "\"\" (empty)"], answer: 1, explain: "next() reads one word and stops at the space. nextLine() would give \"Asha Rao\"." },
  { q: "int n = sc.nextInt(); String s = sc.nextLine(); The user types 19, Enter, Asha, Enter. What is s?", options: ["\"Asha\"", "\"19\"", "\"\" (an empty string)", "An error"], answer: 2, explain: "nextInt() leaves the Enter after 19. nextLine() reads up to that Enter: nothing. Add sc.nextLine(); after nextInt()." },
  { q: "sc.nextInt() is called and the user types 7.5. What happens?", options: ["n becomes 7", "n becomes 8", "InputMismatchException", "n becomes 7.5"], answer: 2, explain: "7.5 is not a whole number, so nextInt() throws InputMismatchException. Use nextDouble() for decimals." },
];

export default function Unit7_0(props) {
  return (
    <LessonShell {...props} unitId="Unit7_0" crumb="MODULE 7 › LESSON 7.0" title="Ask the User: Keyboard Input with Scanner"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 7.1 — One Name, Many Boxes", text: "Sixty marks, one name: declare, create and fill an array, and meet Java's loudest exception." }} />
  );
}
