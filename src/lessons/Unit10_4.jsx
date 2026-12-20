import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });

// ── The Need: a crash ends everything ──
const CRASH = {
  c: {
    label: "C", col: T.orange,
    code: `int total = 450, subjects = 0;
int avg = total / subjects;
printf("Average: %d\\n", avg);
printf("Report done\\n");`,
    out: "Floating point exception (core dumped)", err: true,
    say: "C gives no line number and no reason you can act on. The OS kills the program, and in some cases (like a bad array index) C doesn't even stop: it carries on with garbage.",
  },
  java: {
    label: "Java, no try", col: T.red,
    code: `int total = 450, subjects = 0;
int avg = total / subjects;
System.out.println("Average: " + avg);
System.out.println("Report done");`,
    out: `Exception in thread "main" java.lang.ArithmeticException: / by zero
    at Main.main(Main.java:4)`, err: true,
    say: "Better: Java names the problem and the line. But the program still dies. \"Report done\" never prints.",
  },
  tryc: {
    label: "Java with try-catch", col: T.green,
    code: `int total = 450, subjects = 0;
try {
    int avg = total / subjects;
    System.out.println("Average: " + avg);
} catch (ArithmeticException e) {
    System.out.println("No subjects yet");
}
System.out.println("Report done");`,
    out: "No subjects yet\nReport done", err: false,
    say: "The program catches the problem, says something useful, and keeps going.",
  },
};
function Crash() {
  const [k, setK] = useState("c");
  const c = CRASH[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {Object.entries(CRASH).map(([key, v]) => <button key={key} onClick={() => setK(key)} style={pill(k === key, v.col)}>{v.label}</button>)}
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ ...pre, flex: "1 1 300px", borderLeft: `4px solid ${c.col}` }}>{c.code}</div>
        <div style={{ ...term(c.err), flex: "1 1 260px", marginTop: 8 }}>{c.out}</div>
      </div>
      <div style={{ fontSize: 14, color: c.col }}>{c.say}</div>
    </div>
  );
}

// ── Trace the flow: which lines run? ──
const FLOW = [
  "try {",
  "    System.out.println(\"Start\");",
  "    int avg = total / subjects;",
  "    System.out.println(\"Average: \" + avg);",
  "} catch (ArithmeticException e) {",
  "    System.out.println(\"Error: \" + e.getMessage());",
  "} finally {",
  "    System.out.println(\"Report done\");",
  "}",
  "System.out.println(\"Next student\");",
];
function Flow() {
  const [sub, setSub] = useState(5);
  const [s, setS] = useState(0);
  const bad = sub === 0;
  const path = bad ? [1, 2, 5, 7, 9] : [1, 2, 3, 7, 9];
  const outs = bad
    ? ["Start", null, "Error: / by zero", "Report done", "Next student"]
    : ["Start", null, `Average: ${Math.floor(450 / sub)}`, "Report done", "Next student"];
  const cur = path[s];
  const shown = outs.slice(0, s + 1).filter(Boolean);
  const last = s === path.length - 1;
  const change = (v) => { setSub(v); setS(0); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", fontFamily: CODE_FONT, fontSize: 14 }}>
        <span>int total = 450; int subjects =</span>
        {[5, 3, 0].map((v) => <button key={v} onClick={() => change(v)} style={{ ...pill(sub === v, v === 0 ? T.red : T.blue), fontFamily: CODE_FONT }}>{v}</button>)}
        <span>;</span>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ ...pre, padding: "6px 0", flex: "1 1 330px" }}>
          {FLOW.map((l, i) => {
            const skipped = bad && s >= 1 && i === 3;
            return (
              <div key={i} style={{ padding: "0 12px", background: i === cur ? tint(T.amber, "35") : "transparent", color: skipped ? T.muted : T.text, textDecoration: skipped ? "line-through" : "none" }}>{l}</div>
            );
          })}
        </div>
        <div style={{ ...term(false), flex: "0 1 220px", marginTop: 8, minHeight: 60 }}>{shown.map((o, i) => <div key={i} style={{ color: o.startsWith("Error") ? T.termErr : T.termText }}>{o}</div>)}</div>
      </div>
      <div style={{ fontSize: 14, color: T.slate, margin: "6px 0" }}>
        {cur === 2 && bad && "450 / 0: an ArithmeticException is THROWN here. The rest of the try block is skipped."}
        {cur === 2 && !bad && `450 / ${sub} works fine.`}
        {cur === 5 && "Jump straight to the matching catch. e.getMessage() is \"/ by zero\"."}
        {cur === 3 && "No problem, so the try block finishes and the catch is skipped entirely."}
        {cur === 7 && "finally runs either way: error or not."}
        {cur === 9 && "The program carries on. Nothing crashed."}
        {cur === 1 && "Enter the try block."}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setS(Math.max(0, s - 1))} style={btnStyle(T.card, T.navy)}>◀ Back</button>
        <button disabled={last} onClick={() => setS(s + 1)} style={btnStyle(last ? T.muted : T.navy, "#fff", last)}>Step ▶</button>
        <span style={{ fontFamily: MONO, fontSize: 12, color: T.muted, alignSelf: "center" }}>{s + 1} / {path.length}</span>
      </div>
    </div>
  );
}

// ── Which catch? ──
const TROUBLE = [
  { label: "nothing goes wrong", line: "int x = 10 / 2;", hit: -1, msg: "" },
  { label: "divide by zero", line: "int x = 10 / 0;", hit: 0, msg: "/ by zero" },
  { label: "box 5 of 3", line: "int x = marks[5];", hit: 1, msg: "Index 5 out of bounds for length 3" },
  { label: "\"12a\" as a number", line: "int x = Integer.parseInt(\"12a\");", hit: 2, msg: "For input string: \"12a\"" },
  { label: "a null String", line: "int x = name.length();   // name is null", hit: 3, msg: "NullPointerException" },
];
const CATCHES = ["ArithmeticException", "ArrayIndexOutOfBoundsException", "NumberFormatException", "Exception"];
function WhichCatch() {
  const [k, setK] = useState(0);
  const t = TROUBLE[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {TROUBLE.map((x, i) => <button key={x.label} onClick={() => setK(i)} style={pill(k === i, i ? T.red : T.green)}>{x.label}</button>)}
      </div>
      <div style={{ ...pre, padding: "6px 0" }}>
        <div style={{ padding: "0 12px" }}>try {"{"}</div>
        <div style={{ padding: "0 12px", background: tint(T.amber, "30") }}>    {t.line}</div>
        {CATCHES.map((c, i) => (
          <div key={c} style={{ padding: "0 12px", background: t.hit === i ? tint(T.green, "20") : "transparent", fontWeight: t.hit === i ? 700 : 400 }}>
            {"}"} catch ({c} e) {"{"}  ... {t.hit === i && <span style={{ color: T.green, fontFamily: MONO, fontSize: 11 }}> ◀ this one runs</span>}
          </div>
        ))}
        <div style={{ padding: "0 12px", background: tint(T.blue, "18") }}>{"}"} finally {"{"}  ...  <span style={{ color: T.blue, fontFamily: MONO, fontSize: 11 }}>◀ always runs</span></div>
        <div style={{ padding: "0 12px" }}>{"}"}</div>
      </div>
      <div style={{ fontSize: 14, color: T.slate }}>
        {t.hit === -1 ? "No exception: every catch is skipped. finally still runs." : t.hit === 3 ? "NullPointerException has no catch of its own, so it falls to catch (Exception e), the catch-all at the bottom." : <>Java checks the catches top to bottom and runs the FIRST one that matches. e.getMessage(): <code>{t.msg}</code></>}
      </div>
    </div>
  );
}

// ── The family tree ──
function Tree() {
  const box = (t, col, sub) => <div style={{ border: `2px solid ${col}`, borderRadius: 8, padding: "5px 9px", background: tint(col, "0E"), fontFamily: CODE_FONT, fontSize: 12.5, textAlign: "center" }}>{t}{sub && <div style={{ fontFamily: "inherit", fontSize: 11, color: T.muted }}>{sub}</div>}</div>;
  return (
    <div style={{ margin: "8px 0 10px", display: "grid", gap: 8, justifyItems: "center" }}>
      {box("Throwable", T.navy)}
      <div style={{ display: "flex", gap: 30, flexWrap: "wrap", justifyContent: "center" }}>
        <div style={{ display: "grid", gap: 6, justifyItems: "center" }}>
          {box("Error", T.muted, "JVM trouble: don't catch")}
          {box("OutOfMemoryError", T.muted)}
          {box("StackOverflowError", T.muted)}
        </div>
        <div style={{ display: "grid", gap: 6, justifyItems: "center" }}>
          {box("Exception", T.blue, "your program can recover")}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            <div style={{ display: "grid", gap: 6, justifyItems: "center" }}>
              {box("RuntimeException", T.red)}
              {box("ArithmeticException", T.red)}
              {box("ArrayIndexOutOfBounds...", T.red)}
              {box("NumberFormatException", T.red)}
              {box("NullPointerException", T.red)}
            </div>
            <div style={{ display: "grid", gap: 6, justifyItems: "center" }}>
              {box("IOException", T.purple)}
              {box("FileNotFoundException", T.purple)}
              {box("InterruptedException", T.purple)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Gotchas ──
const GOTCHAS = [
  { code: `try {
    int n = Integer.parseInt(s);
} catch (Exception e) {
    System.out.println("Something went wrong");
} catch (NumberFormatException e) {
    System.out.println("Not a number");
}`, err: "Unreachable catch block for NumberFormatException. It is already handled by the catch block for Exception", fix: "Exception catches everything below it. Put the specific catch first, the general one last." },
  { code: `try {
    int avg = 450 / 5;
}
System.out.println(avg);`, err: "'try' without 'catch', 'finally' or resource declarations", fix: "A try needs at least one catch or a finally. (And avg lives only inside the try's braces, Lesson 8.2.)" },
  { code: `try {
    int avg = 450 / 5;
} catch (ArithmeticException e) {
}
System.out.println(avg);`, err: "avg cannot be resolved to a variable", fix: "Variables declared inside try { } die at its closing brace. Declare int avg = 0; before the try." },
];
function Gotchas() {
  const [open, setOpen] = useState({});
  return (
    <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", margin: "6px 0 10px" }}>
      {GOTCHAS.map((g, i) => (
        <div key={i} style={{ border: `1.5px solid ${open[i] ? T.red : T.border}`, borderRadius: 10, padding: 10, background: T.card }}>
          <div style={{ ...pre, margin: 0, fontSize: 12.5 }}>{g.code}</div>
          {!open[i] ? <button onClick={() => setOpen({ ...open, [i]: true })} style={{ ...btnStyle(T.amber, T.navy), marginTop: 8 }}>Compile it</button> : (
            <div style={{ marginTop: 8 }}>
              <div style={{ background: T.termBg, color: T.termErr, fontFamily: CODE_FONT, fontSize: 12, borderRadius: 6, padding: "6px 9px" }}>{g.err}</div>
              <div style={{ fontSize: 13.5, color: T.slate, marginTop: 6 }}>{g.fix}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Exercises ──
const AVG = `public class Main {
    public static void main(String[] args) {
        int total = 450;
        int subjects = 0;
        try {
            int avg = total / subjects;
            System.out.println("Average: " + avg);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        } finally {
            System.out.println("Report done");
        }
        System.out.println("Program continues");
    }
}`;

const BOX = `public class Main {
    public static void main(String[] args) {
        int[] marks = { 70, 85, 90 };
        try {
            System.out.println("Start");
            System.out.println(marks[3]);
            System.out.println("After");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("No such box");
        } finally {
            System.out.println("Finally");
        }
        System.out.println("End");
    }
}`;

const TICKETS_START = `public class Main {
    public static void main(String[] args) {
        String[] typed = { "4", "four", "2" };
        for (String t : typed) {
            int n = Integer.parseInt(t);
            System.out.println("Total: " + n * 150);
        }
    }
}`;

export const EXERCISES = {
  avgTyped: {
    id: "avgTyped", kind: "type", title: "try, catch, finally",
    task: <><strong>The question:</strong> work out an average mark when the number of subjects is 0, without the program crashing: say what went wrong, always print "Report done", and carry on. Type the <code>try</code>, the <code>catch</code>, the <code>finally</code> and the brace that closes <code>main</code>.</>,
    show: AVG, typeLines: [5, 8, 10, 14], solution: AVG,
    hints: ["try {", "} catch (ArithmeticException e) {", "} finally {", "}  (four spaces, then the brace that closes main)"],
    tests: [{ expect: "Cannot divide by zero\nReport done\nProgram continues" }],
    requires: [{ re: /catch\s*\(\s*ArithmeticException\s+\w+\s*\)/, msg: "Catch the right problem: catch (ArithmeticException e)" }, { re: /finally\s*\{/, msg: "Keep the finally block." }],
  },
  box: {
    id: "box", kind: "predict", title: "Predict: what gets skipped?",
    task: <><strong>The question:</strong> the array has boxes 0 to 2, and the program tries to print box 3 inside a <code>try</code> with a <code>catch</code> and a <code>finally</code>. Trace carefully: which lines print?</>,
    code: BOX, solution: "Start\nNo such box\nFinally\nEnd",
    hints: ["marks[3] throws. Does \"After\" still print?", "After the throw: the matching catch, then finally, then the line after the whole try."],
  },
  fixOrder: {
    id: "fixOrder", kind: "fix", title: "Bug: the catch that can never run",
    task: <><strong>The question:</strong> turn the text <code>"12a"</code> into a number, and if it is not a number, say so. It should print <code>Not a number: 12a</code>. Java says one catch block is unreachable. Fix the order.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        String text = "12a";
        try {
            int n = Integer.parseInt(text);
            System.out.println(n * 2);
        } catch (Exception e) {
            System.out.println("Something went wrong");
        } catch (NumberFormatException e) {
            System.out.println("Not a number: " + text);
        }
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        String text = "12a";
        try {
            int n = Integer.parseInt(text);
            System.out.println(n * 2);
        } catch (NumberFormatException e) {
            System.out.println("Not a number: " + text);
        } catch (Exception e) {
            System.out.println("Something went wrong");
        }
    }
}`,
    hints: ["catch (Exception e) catches every exception, so nothing is left for the one below it.", "Swap the two catch blocks: specific first, general last."],
    tests: [{ expect: "Not a number: 12a" }],
  },
  tickets: {
    id: "tickets", kind: "make", title: "Make: a ticket counter that survives typos",
    task: <><strong>The question:</strong> work out the cost of each customer's tickets (150 each) from what they typed, and keep going when one customer types a word instead of digits. One customer typed <code>four</code> and the program crashes. Wrap the parse in try-catch: on a <code>NumberFormatException</code> print <code>Please type digits: four</code> and carry on. Expected: <code>Total: 600</code>, <code>Please type digits: four</code>, <code>Total: 300</code>.</>,
    starter: TICKETS_START,
    solution: `public class Main {
    public static void main(String[] args) {
        String[] typed = { "4", "four", "2" };
        for (String t : typed) {
            try {
                int n = Integer.parseInt(t);
                System.out.println("Total: " + n * 150);
            } catch (NumberFormatException e) {
                System.out.println("Please type digits: " + t);
            }
        }
    }
}`,
    hints: ["Put the try INSIDE the loop, so one bad entry doesn't end the loop.", "catch (NumberFormatException e) { System.out.println(\"Please type digits: \" + t); }"],
    tests: [{ expect: "Total: 600\nPlease type digits: four\nTotal: 300" }],
    requires: [{ re: /catch\s*\(\s*NumberFormatException\s+\w+\s*\)/, msg: "Catch the specific problem: catch (NumberFormatException e)" }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY EXCEPTIONS?", title: "One bad value, whole program dead",
    blocks: [
      <P>A report card divides the total by the number of subjects. A new student has 0 subjects so far. Compare what happens:</P>,
      <Crash />,
      <Note color={T.purple} icon="🏏">Like a fielder at the boundary: the ball (the problem) is <strong>thrown</strong>, and if someone <strong>catches</strong> it, the match goes on. If nobody does, it's six runs: game over for that ball.</Note>,
      <KeyIdea>An <strong>exception</strong> is an object Java throws when something goes wrong while the program runs. <code>try</code> marks risky code; <code>catch</code> handles the problem.</KeyIdea>,
    ],
  },
  {
    label: "Trace It", kicker: "SEE IT RUN", title: "The jump from try to catch",
    blocks: [
      <P>Choose the number of subjects, then step through. Watch which lines run and which get skipped:</P>,
      <Flow />,
      <KeyIdea>When an exception is thrown, the rest of the <code>try</code> is skipped and Java jumps to the matching <code>catch</code>. <code>finally</code> runs whether or not anything went wrong.</KeyIdea>,
    ],
  },
  {
    label: "Which Catch?", kicker: "MANY CATCHES", title: "One try, several catches",
    blocks: [
      <P>Different problems throw different exception classes. Pick what goes wrong inside the try:</P>,
      <WhichCatch />,
      <P>They're all classes in one family tree. A catch for a parent class also catches all its children:</P>,
      <Tree />,
      <Note color={T.teal} icon="🧹"><code>finally</code> is for clean-up that must always happen: closing a file (Unit IV), releasing a lock (Module 11). It even runs if the try block has a <code>return</code>.</Note>,
      <KeyIdea>Catches are checked top to bottom; the first match wins. Specific exceptions first, <code>Exception</code> last.</KeyIdea>,
    ],
  },
  {
    label: "Gotchas", kicker: "ERROR SPOTTING", title: "Three compile errors with try",
    blocks: [
      <P>Guess what's wrong with each, then compile it:</P>,
      <Gotchas />,
      <KeyIdea>Specific catch before general. A try needs a catch or a finally. Variables inside try { } stay inside.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Catch it before it crashes",
    blocks: [
      <P>Type a full try-catch-finally, predict what's skipped, fix the catch order, then make a ticket counter that survives a typo.</P>,
      E.avgTyped,
      E.box,
      E.fixOrder,
      E.tickets,
      <KeyIdea>So far Java threw the exceptions. Lesson 10.5: you throw your own, and invent new kinds like LowBalanceException.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "An exception is thrown on the 2nd of 4 lines in a try. What happens to lines 3 and 4?", options: ["They run after the catch", "They are skipped", "They run before the catch", "The program asks the user"], answer: 1, explain: "Control jumps from the throwing line straight to the matching catch." },
  { q: "When does a finally block run?", options: ["Only when there's an exception", "Only when there's no exception", "Always", "Never if there's a catch"], answer: 2, explain: "finally runs in both cases: it's for clean-up that must always happen." },
  { q: "Which order of catches compiles?", options: ["Exception, then ArithmeticException", "ArithmeticException, then Exception", "Either order", "Only one catch is allowed"], answer: 1, explain: "A general catch first would make the specific one unreachable: compile error." },
  { q: "Integer.parseInt(\"abc\") throws…", options: ["ArithmeticException", "NullPointerException", "NumberFormatException", "Nothing; it returns 0"], answer: 2, explain: "The text isn't a valid number, so parseInt throws NumberFormatException." },
];

export default function Unit10_4(props) {
  return (
    <LessonShell {...props} unitId="Unit10_4" crumb="MODULE 10 › LESSON 10.4" title="When Things Go Wrong: try, catch, finally"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 10.5 — throw, throws and Your Own Exceptions", text: "A withdrawal bigger than the balance isn't a Java error. Make it one: LowBalanceException." }} />
  );
}
