import { useState, useEffect } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const Line = ({ on, dim, children, col = T.green }) => (
  <div style={{ fontFamily: CODE_FONT, fontSize: 13.5, whiteSpace: "pre", padding: "1px 8px", borderRadius: 4, background: on ? tint(col, "22") : "none", opacity: dim ? 0.35 : 1 }}>{children}</div>
);
const Term = ({ lines }) => (
  <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13.5, borderRadius: 10, padding: "8px 14px", minHeight: 40, maxHeight: 220, overflow: "auto", whiteSpace: "pre-wrap" }}>{lines.join("\n") || " "}</div>
);

// ── The need: copy-paste vs loop ──
function CopyPaste() {
  const [n, setN] = useState(10);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <label style={{ fontSize: 14, color: T.slate }}>Print the 7 times table up to <strong style={{ color: T.navy }}>{n}</strong>
        <input type="range" min={5} max={500} value={n} onChange={(e) => setN(+e.target.value)} style={{ display: "block", width: 280, accentColor: T.blue }} />
      </label>
      <div className="fh-two" style={{ marginTop: 10 }}>
        <div style={{ border: `1.5px solid ${T.red}`, borderRadius: 10, padding: "8px 4px", background: tint(T.red, "06") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze, padding: "0 8px" }}>COPY-PASTE: {n} LINES</div>
          {[1, 2, 3].map((i) => <Line key={i}>{`System.out.println("7 x ${i} = ${7 * i}");`}</Line>)}
          <Line dim>{`… ${n - 4} more lines …`}</Line>
          <Line>{`System.out.println("7 x ${n} = ${7 * n}");`}</Line>
        </div>
        <div style={{ border: `1.5px solid ${T.green}`, borderRadius: 10, padding: "8px 4px", background: tint(T.green, "06") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze, padding: "0 8px" }}>LOOP: 3 LINES, ANY n</div>
          <Line>{`for (int i = 1; i <= ${n}; i++) {`}</Line>
          <Line>{"    System.out.println(\"7 x \" + i + \" = \" + 7 * i);"}</Line>
          <Line>{"}"}</Line>
        </div>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 6 }}>Change 7 to 9 in the copy-paste version: <strong style={{ color: T.red }}>{n} edits</strong>. In the loop: <strong style={{ color: T.green }}>1 edit</strong>.</div>
    </div>
  );
}

// ── Three loops, one job ──
const FORMS = {
  while: { col: T.blue, lines: [["int i = 1;", "init"], ["while (i <= 5) {", "cond"], ["    System.out.println(i);", ""], ["    i++;", "upd"], ["}", ""]], note: "Checks first, then runs. Use it when you don't know in advance how many rounds (\"keep going while the number has digits\")." },
  do: { col: T.purple, lines: [["int i = 1;", "init"], ["do {", ""], ["    System.out.println(i);", ""], ["    i++;", "upd"], ["} while (i <= 5);", "cond"]], note: "Runs first, then checks, so the body runs at least once. Note the ; after while (…). Use it for menus: show the menu, then ask \"again?\"." },
  for: { col: T.green, lines: [["for (int i = 1; i <= 5; i++) {", "all"], ["    System.out.println(i);", ""], ["}", ""]], note: "Start, test and step on one line. Use it when you know the count (1 to 5, 1 to 10)." },
};
const PART = { init: [T.teal, "start"], cond: [T.orange, "test"], upd: [T.purple, "step"] };
function ThreeLoops() {
  const [k, setK] = useState("for");
  const f = FORMS[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {Object.keys(FORMS).map((x) => <button key={x} onClick={() => setK(x)} style={{ ...pill(k === x, FORMS[x].col), fontFamily: CODE_FONT }}>{x === "do" ? "do-while" : x}</button>)}
      </div>
      <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", background: T.codeBg }}>
        {f.lines.map(([code, part], i) => (
          <div key={i} style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ fontFamily: CODE_FONT, fontSize: 14, whiteSpace: "pre", background: part && part !== "all" ? tint(PART[part][0], "22") : "none", borderRadius: 4, padding: "1px 4px" }}>
              {part === "all" ? (<>for (<span style={{ background: tint(T.teal, "22") }}>int i = 1</span>; <span style={{ background: tint(T.orange, "22") }}>i &lt;= 5</span>; <span style={{ background: tint(T.purple, "22") }}>i++</span>) {"{"}</>) : code}
            </span>
            {part && part !== "all" && <span style={{ fontSize: 12, color: PART[part][0], fontFamily: MONO }}>← {PART[part][1]}</span>}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 14, fontSize: 12.5, marginTop: 6, fontFamily: MONO }}>
        {Object.values(PART).map(([c, n]) => <span key={n} style={{ color: c }}>■ {n}</span>)}
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 6 }}>All three print 1 to 5. {f.note}</div>
    </div>
  );
}

// ── Trace a for loop ──
function buildTrace(n) {
  const s = [{ ln: 0, i: null, sum: 0, msg: "int sum = 0;", out: [] }];
  let sum = 0;
  for (let i = 1; ; i++) {
    s.push({ ln: 1, i, sum, msg: `test: ${i} <= ${n} is ${i <= n}`, ok: i <= n, out: [] });
    if (i > n) break;
    sum += i;
    s.push({ ln: 2, i, sum, msg: `sum += ${i} → sum is ${sum}`, out: [] });
    s.push({ ln: 1, i, sum, msg: `step: i++ → i becomes ${i + 1}`, out: [] });
  }
  s.push({ ln: 4, i: null, sum, msg: "loop over: i no longer exists outside the for", out: [`Sum = ${sum}`] });
  return s;
}
function Trace() {
  const [n, setN] = useState(4);
  const [k, setK] = useState(0);
  const steps = buildTrace(n);
  const st = steps[Math.min(k, steps.length - 1)];
  const code = ["int sum = 0;", `for (int i = 1; i <= ${n}; i++) {`, "    sum += i;", "}", "System.out.println(\"Sum = \" + sum);"];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <label style={{ fontSize: 14, color: T.slate }}>n = <strong style={{ fontFamily: CODE_FONT }}>{n}</strong>
        <input type="range" min={1} max={6} value={n} onChange={(e) => { setN(+e.target.value); setK(0); }} style={{ width: 140, marginLeft: 8, accentColor: T.blue, verticalAlign: "middle" }} />
      </label>
      <div className="fh-two" style={{ marginTop: 10 }}>
        <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 4px", background: T.codeBg }}>
          {code.map((c, i) => <Line key={i} on={st.ln === i} col={st.ok === false && i === 1 ? T.red : T.green}>{c}</Line>)}
        </div>
        <div>
          <div style={{ display: "flex", gap: 8 }}>
            {[["i", st.i ?? "—"], ["sum", st.sum]].map(([nm, v]) => (
              <div key={nm} style={{ flex: 1, border: `2px solid ${T.teal}`, borderRadius: 10, padding: "6px 10px", background: tint(T.teal, "0C") }}>
                <div style={{ fontFamily: MONO, fontSize: 11, color: T.teal }}>{nm}</div>
                <div style={{ fontFamily: CODE_FONT, fontSize: 20, fontWeight: 700 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 13.5, color: T.slate, margin: "8px 0", minHeight: 20 }}>{st.msg}</div>
          <Term lines={st.out} />
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <button onClick={() => setK(Math.max(0, k - 1))} style={btnStyle(T.card, T.navy)}>◀ Back</button>
        <button onClick={() => setK(Math.min(steps.length - 1, k + 1))} style={btnStyle()}>Step ▶</button>
        <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>Reset</button>
        <span style={{ fontSize: 13, color: T.muted, alignSelf: "center" }}>{Math.min(k, steps.length - 1) + 1} / {steps.length}</span>
      </div>
    </div>
  );
}

// ── Entry vs exit controlled ──
function EntryExit() {
  const [start, setStart] = useState(10);
  const wOut = [], dOut = [];
  for (let i = start; i <= 5; i++) wOut.push(String(i));
  let j = start;
  do { dOut.push(String(j)); j++; } while (j <= 5);
  const box = (title, col, code, out, tag) => (
    <div style={{ border: `1.5px solid ${col}`, borderRadius: 12, padding: "8px 12px", background: tint(col, "06") }}>
      <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze }}>{title}</div>
      <pre style={{ fontFamily: CODE_FONT, fontSize: 13.5, margin: "4px 0" }}>{code}</pre>
      <Term lines={out} />
      <div style={{ fontSize: 13, color: col, marginTop: 4 }}>{out.length} round{out.length === 1 ? "" : "s"} · {tag}</div>
    </div>
  );
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <label style={{ fontSize: 14, color: T.slate }}>int i = <strong style={{ fontFamily: CODE_FONT }}>{start}</strong>
        <input type="range" min={1} max={10} value={start} onChange={(e) => setStart(+e.target.value)} style={{ width: 160, marginLeft: 8, accentColor: T.blue, verticalAlign: "middle" }} />
      </label>
      <div className="fh-two" style={{ marginTop: 10 }}>
        {box("WHILE · ENTRY-CONTROLLED", T.blue, `while (i <= 5) {\n    System.out.println(i);\n    i++;\n}`, wOut, "test at the door")}
        {box("DO-WHILE · EXIT-CONTROLLED", T.purple, `do {\n    System.out.println(i);\n    i++;\n} while (i <= 5);`, dOut, "test on the way out")}
      </div>
      <div style={{ fontSize: 13.5, color: start > 5 ? T.red : T.slate, marginTop: 6 }}>
        {start > 5 ? `i = ${start} fails the test straight away. while never enters; do-while has already run once.` : "Same output while the test starts true. Slide i past 5 to see them differ."}
      </div>
    </div>
  );
}

// ── Infinite loop ──
function Forever() {
  const [run, setRun] = useState(false);
  const [i, setI] = useState(1);
  useEffect(() => {
    if (!run) return;
    const t = setInterval(() => setI((x) => x + 1), 60);
    const stop = setTimeout(() => setRun(false), 3000);
    return () => { clearInterval(t); clearTimeout(stop); };
  }, [run]);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <pre style={{ fontFamily: CODE_FONT, fontSize: 13.5, margin: 0, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px" }}>{`int i = 1;\nwhile (i <= 5) {\n    System.out.println("Hi");\n    // forgot i++\n}`}</pre>
        <div>
          <button onClick={() => { setI(1); setRun(true); }} style={btnStyle(T.red)} disabled={run}>{run ? "Running…" : "▶ Run it"}</button>
          <div style={{ fontFamily: CODE_FONT, fontSize: 14, marginTop: 8 }}>"Hi" printed: <strong style={{ color: T.red }}>{run || i > 1 ? i * 37 : 0}</strong> times, i is still <strong>1</strong></div>
          {!run && i > 1 && <div style={{ fontSize: 13, color: T.red }}>Stopped by force. Nothing inside the loop ever changes i, so i &lt;= 5 stays true forever.</div>}
        </div>
      </div>
    </div>
  );
}

// ── Exercises ──
const TABLE = `public class Main {
    public static void main(String[] args) {
        int n = 7;
        for (int i = 1; i <= 10; i++) {
            System.out.println(n + " x " + i + " = " + (n * i));
        }
    }
}`;

const PREDICT = `public class Main {
    public static void main(String[] args) {
        int i = 10;
        while (i > 0) {
            System.out.println(i);
            i = i - 3;
        }
        int j = 50;
        do {
            System.out.println("do " + j);
            j++;
        } while (j < 5);
    }
}`;

export const EXERCISES = {
  table: {
    id: "table", kind: "type", title: "Multiplication table",
    task: <>The QB classic. Type it, run it, then change <code>n</code> to <code>12</code>.</>,
    show: TABLE, typeLines: [4, 5, 6], solution: TABLE,
    hints: ["for (int i = 1; i <= 10; i++) {", "(n * i) in brackets, so it multiplies instead of joining text."],
    tests: [{ expect: Array.from({ length: 10 }, (_, k) => `7 x ${k + 1} = ${7 * (k + 1)}`).join("\n") }],
    requires: [{ re: /for\s*\(/, msg: "Use a for loop." }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: count down, then do",
    task: <>Two loops. Track <code>i</code> round by round, then think about which loop always runs once.</>,
    code: PREDICT, solution: "10\n7\n4\n1\ndo 50",
    hints: ["i goes 10, 7, 4, 1, then -2 fails i > 0.", "j < 5 is false from the start, but do-while has already run once."],
  },
  fixSum: {
    id: "fixSum", kind: "fix", title: "Bug: sum of 1 to 10",
    task: <>It should print <code>Sum = 55</code>. javac stops on one symbol. Fix that, and the loop never ends (the checker stops it after 4 seconds).</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int sum = 0;
        int i = 1;
        while (i =< 10) {
            sum += i;
        }
        System.out.println("Sum = " + sum);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int sum = 0;
        int i = 1;
        while (i <= 10) {
            sum += i;
            i++;
        }
        System.out.println("Sum = " + sum);
    }
}`,
    hints: ["Java spells \"less than or equal\" as <=, never =<.", "What changes i inside the loop? Nothing yet.", "Add i++; after sum += i;"],
    tests: [{ expect: "Sum = 55" }],
  },
  evens: {
    id: "evens", kind: "make", title: "Make: sum of the even numbers",
    task: <>Add up every even number from 2 to 50 with a loop, then print <code>Sum of evens: </code> followed by the total. Let the loop do the maths: no total typed in by hand.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int sum = 0;
        // loop through 2, 4, 6 … 50
        System.out.println("Sum of evens: " + sum);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 2; i <= 50; i += 2) {
            sum += i;
        }
        System.out.println("Sum of evens: " + sum);
    }
}`,
    hints: ["Step by 2: for (int i = 2; i <= 50; i += 2)", "Or step by 1 and add only when i % 2 == 0.", "Inside: sum += i;"],
    tests: [{ expect: "Sum of evens: 650" }],
    requires: [{ re: /\b(for|while)\s*\(/, msg: "Use a loop." }],
    forbids: [{ re: /650/, msg: "Don't type the answer: let the loop work it out." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY LOOPS?", title: "Do it again, without writing it again",
    blocks: [
      <P>A times table is ten nearly identical lines. A thousand-row table is a thousand. Slide the size and compare:</P>,
      <CopyPaste />,
      <P>Java has three loops. Every loop needs a <strong>start</strong>, a <strong>test</strong> and a <strong>step</strong>. Find them in each:</P>,
      <ThreeLoops />,
      <Note color={T.orange} icon="🔁">Coming from C? The three loops look exactly the same. Two differences: the test must be a <code>boolean</code> (<code>while (1)</code> is a compile error; write <code>while (true)</code>), and a variable declared in <code>for (int i …)</code> exists only inside that loop.</Note>,
      <KeyIdea>A loop repeats a block while its condition is true. <code>for</code> when you know the count, <code>while</code> when you don't, <code>do-while</code> when the body must run at least once.</KeyIdea>,
    ],
  },
  {
    label: "Trace It", kicker: "STEP THROUGH", title: "Watch a loop think",
    blocks: [
      <P>The sum 1 + 2 + … + n. Press Step and watch the <strong>test → body → step</strong> rhythm, and the last test that fails:</P>,
      <Trace />,
      <KeyIdea>The test runs one more time than the body: for n = 4 the body runs 4 times and the test runs 5 times (the 5th says false and ends the loop).</KeyIdea>,
    ],
  },
  {
    label: "Entry vs Exit", kicker: "WHERE IS THE TEST?", title: "The loop that always runs once",
    blocks: [
      <P>A favourite exam question. <code>while</code> and <code>for</code> test <strong>before</strong> each round (entry-controlled). <code>do-while</code> tests <strong>after</strong> (exit-controlled). Slide i past 5:</P>,
      <EntryExit />,
      <P>And the most common loop bug of all: nothing in the body moves towards the end.</P>,
      <Forever />,
      <KeyIdea>Entry-controlled (<code>while</code>, <code>for</code>) may run <strong>zero</strong> times; exit-controlled (<code>do-while</code>) runs <strong>at least once</strong>. Every loop must change something its test looks at, or it runs forever.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Loops in code",
    blocks: [
      <P>Type, predict, fix, make.</P>,
      E.table,
      E.predict,
      E.fixSum,
      E.evens,
      <KeyIdea>Next, loops that pull a number apart one digit at a time: factorial, Fibonacci, palindrome and Armstrong numbers.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which loop is exit-controlled?", options: ["for", "while", "do-while", "All of them"], answer: 2, explain: "do-while checks its condition after the body, so the body always runs at least once." },
  { q: "How many times does the body run?  for (int i = 0; i < 5; i++) { … }", options: ["4", "5", "6", "Forever"], answer: 1, explain: "i takes 0, 1, 2, 3, 4: five rounds. At i = 5 the test i < 5 is false." },
  { q: "int i = 1; while (i <= 3) { System.out.println(i); } What happens?", options: ["Prints 1 2 3", "Prints 1 forever", "Compile error", "Prints nothing"], answer: 1, explain: "Nothing changes i, so i <= 3 stays true forever: an infinite loop." },
  { q: "What's wrong in Java (but fine in C)?  while (1) { … }", options: ["Nothing", "1 is not a boolean: compile error", "It runs once", "It never runs"], answer: 1, explain: "Java's loop test must be a boolean. Write while (true)." },
];

export default function Unit6_3(props) {
  return (
    <LessonShell {...props} unitId="Unit6_3" crumb="MODULE 6 › LESSON 6.3" title="Going Round: while, do-while, for"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 6.4 — Number Tricks: Digit by Digit", text: "Factorial, Fibonacci, reverse, palindrome, Armstrong: peel a number apart with % 10 and / 10." }} />
  );
}
