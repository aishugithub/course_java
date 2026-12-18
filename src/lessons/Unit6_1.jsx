import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const Line = ({ on, dim, children, col = T.green }) => (
  <div style={{ fontFamily: CODE_FONT, fontSize: 14, whiteSpace: "pre", padding: "1px 8px", borderRadius: 4, background: on ? tint(col, "22") : "none", opacity: dim ? 0.35 : 1 }}>{children}</div>
);
const Term = ({ lines }) => (
  <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13.5, borderRadius: 10, padding: "8px 14px", minHeight: 40, whiteSpace: "pre-wrap" }}>{lines.join("\n") || " "}</div>
);

// ── The need: a program that cannot choose ──
function Fork() {
  const [marks, setMarks] = useState(35);
  const [useIf, setUseIf] = useState(false);
  const pass = marks >= 40;
  const out = useIf ? [pass ? "Pass" : "Fail"] : ["Pass", "Fail"];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
        <label style={{ fontSize: 14, color: T.slate }}>int marks = <strong style={{ fontFamily: CODE_FONT, color: T.navy }}>{marks}</strong>
          <input type="range" min={0} max={100} value={marks} onChange={(e) => setMarks(+e.target.value)} style={{ display: "block", width: 220, accentColor: T.blue }} />
        </label>
        <button onClick={() => setUseIf(!useIf)} style={pill(useIf, T.green)}>{useIf ? "With if / else ✓" : "Add if / else"}</button>
      </div>
      <div className="fh-two" style={{ marginTop: 10 }}>
        <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 4px", background: T.codeBg }}>
          {useIf ? (<>
            <Line>{"if (marks >= 40) {"}</Line>
            <Line on={pass} dim={!pass}>{"    System.out.println(\"Pass\");"}</Line>
            <Line>{"} else {"}</Line>
            <Line on={!pass} dim={pass} col={T.red}>{"    System.out.println(\"Fail\");"}</Line>
            <Line>{"}"}</Line>
          </>) : (<>
            <Line on>{"System.out.println(\"Pass\");"}</Line>
            <Line on col={T.red}>{"System.out.println(\"Fail\");"}</Line>
          </>)}
        </div>
        <Term lines={out} />
      </div>
      <div style={{ fontSize: 13.5, color: useIf ? T.green : T.red, marginTop: 6 }}>
        {useIf ? `marks >= 40 is ${pass}, so only the ${pass ? "if" : "else"} block runs. One road, never both.` : "Every line runs, top to bottom, every time. The program says Pass and Fail to the same student."}
      </div>
    </div>
  );
}

// ── The else-if ladder ──
const RUNGS = [[90, "O"], [80, "A+"], [70, "A"], [60, "B+"], [50, "B"], [40, "C"]];
function Ladder() {
  const [m, setM] = useState(73);
  const [wrong, setWrong] = useState(false);
  const rungs = wrong ? [...RUNGS].reverse() : RUNGS;
  const hit = rungs.findIndex(([lo]) => m >= lo);
  const grade = hit < 0 ? "F" : rungs[hit][1];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
        <label style={{ fontSize: 14, color: T.slate }}>int marks = <strong style={{ fontFamily: CODE_FONT, color: T.navy }}>{m}</strong>
          <input type="range" min={0} max={100} value={m} onChange={(e) => setM(+e.target.value)} style={{ display: "block", width: 240, accentColor: T.blue }} />
        </label>
        <button onClick={() => setWrong(!wrong)} style={pill(wrong, T.orange)}>{wrong ? "Wrong order (40 first)" : "Try the wrong order"}</button>
      </div>
      <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 4px", background: T.codeBg, marginTop: 10 }}>
        {rungs.map(([lo, g], i) => {
          const checked = hit < 0 || i <= hit;
          const isHit = i === hit;
          return (
            <div key={lo} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Line on={isHit} dim={!checked}>{`${i ? "} else if" : "if"} (marks >= ${lo}) {  grade = "${g}";`}</Line>
              {checked && <span style={{ fontSize: 12.5, fontFamily: CODE_FONT, color: isHit ? T.green : T.red }}>{isHit ? "true → stop here" : "false"}</span>}
              {!checked && <span style={{ fontSize: 12, color: T.muted }}>skipped</span>}
            </div>
          );
        })}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Line on={hit < 0} dim={hit >= 0} col={T.red}>{"} else {  grade = \"F\";"}</Line>
        </div>
        <Line>{"}"}</Line>
      </div>
      <div style={{ fontSize: 15, marginTop: 8 }}>Grade: <strong style={{ fontFamily: CODE_FONT, color: grade === "F" ? T.red : T.green }}>{grade}</strong>
        {wrong && m >= 50 && <span style={{ color: T.red, fontSize: 13.5 }}> ← wrong! {m} passes the first check (≥ 40) and the ladder stops there.</span>}
      </div>
    </div>
  );
}

// ── Largest of three: two ways ──
function Largest() {
  const [v, setV] = useState([40, 25, 55]);
  const [a, b, c] = v;
  const big = a >= b && a >= c ? "a" : b >= c ? "b" : "c";
  const set = (i, x) => setV(v.map((y, k) => (k === i ? x : y)));
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        {["a", "b", "c"].map((n, i) => (
          <label key={n} style={{ fontSize: 13.5, color: T.slate }}>{n} = <strong style={{ fontFamily: CODE_FONT, color: big === n ? T.green : T.navy }}>{v[i]}</strong>
            <input type="range" min={0} max={99} value={v[i]} onChange={(e) => set(i, +e.target.value)} style={{ display: "block", width: 140, accentColor: T.blue }} />
          </label>
        ))}
      </div>
      <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 4px", background: T.codeBg, marginTop: 10 }}>
        <Line on={big === "a"} dim={big !== "a"}>{`if (a >= b && a >= c)        → ${a >= b} && ${a >= c}`}</Line>
        <Line on={big === "b"} dim={big === "a"}>{`else if (b >= c)              → ${big === "a" ? "skipped" : b >= c}`}</Line>
        <Line on={big === "c"} dim={big !== "c"}>{"else                          → c wins"}</Line>
      </div>
      <div style={{ fontSize: 14, marginTop: 6 }}>Largest: <strong style={{ color: T.green, fontFamily: CODE_FONT }}>{Math.max(a, b, c)}</strong> <span style={{ color: T.muted, fontSize: 13 }}>(once a has lost, the second test only needs to compare b with c)</span></div>
    </div>
  );
}

// ── C vs Java: conditions must be boolean ──
function CvsJava() {
  const [k, setK] = useState("int");
  const d = {
    int: ["int n = 5;\nif (n) printf(\"non-zero\");", "prints non-zero: any int that isn't 0 counts as true", "int n = 5;\nif (n) System.out.println(\"non-zero\");", "error: incompatible types: int cannot be converted to boolean", "Java wants a real true/false. Write the question out: if (n != 0)."],
    semi: ["if (marks >= 40);\n    printf(\"Pass\");", "always prints Pass", "if (marks >= 40);\n    System.out.println(\"Pass\");", "compiles, always prints Pass", "Same trap in both languages: the ; ends the if with an empty statement, so the next line is no longer inside it."],
    brace: ["if (marks >= 40)\n    printf(\"Pass\");\n    printf(\"Well done\");", "Well done prints even for 10 marks", "if (marks >= 40)\n    System.out.println(\"Pass\");\n    System.out.println(\"Well done\");", "Well done prints even for 10 marks", "Without { }, an if controls only ONE statement. Indentation means nothing to javac. Always use braces."],
  }[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
        <button onClick={() => setK("int")} style={pill(k === "int")}>if (n)</button>
        <button onClick={() => setK("semi")} style={pill(k === "semi")}>Stray ;</button>
        <button onClick={() => setK("brace")} style={pill(k === "brace")}>Missing { }</button>
      </div>
      <div className="fh-two">
        <div style={{ border: `1.5px solid ${T.orange}`, borderRadius: 12, padding: "10px 14px", background: tint(T.orange, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze }}>C</div>
          <pre style={{ fontFamily: CODE_FONT, fontSize: 13.5, margin: "4px 0" }}>{d[0]}</pre>
          <div style={{ fontSize: 13, color: T.orange }}>→ {d[1]}</div>
        </div>
        <div style={{ border: `1.5px solid ${k === "int" ? T.green : T.red}`, borderRadius: 12, padding: "10px 14px", background: tint(k === "int" ? T.green : T.red, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze }}>JAVA</div>
          <pre style={{ fontFamily: CODE_FONT, fontSize: 13.5, margin: "4px 0" }}>{d[2]}</pre>
          <div style={{ fontSize: 13, color: T.red }}>→ {d[3]}</div>
        </div>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 8 }}>{d[4]}</div>
    </div>
  );
}

// ── Exercises ──
const SIGN = `public class Main {
    public static void main(String[] args) {
        int n = -7;
        if (n > 0) {
            System.out.println(n + " is positive");
        } else if (n < 0) {
            System.out.println(n + " is negative");
        } else {
            System.out.println(n + " is zero");
        }
    }
}`;

const PREDICT = `public class Main {
    public static void main(String[] args) {
        int marks = 65;
        if (marks >= 40) {
            System.out.println("Pass");
        }
        if (marks >= 60) {
            System.out.println("First class");
        } else {
            System.out.println("Second class");
        }
        if (marks > 90) {
            System.out.println("Gold medal");
        }
        System.out.println("Done");
    }
}`;

export const EXERCISES = {
  sign: {
    id: "sign", kind: "type", title: "Positive, negative or zero?",
    task: <><strong>The question:</strong> look at a number <code>n</code> and say whether it is positive, negative or zero. Once it runs, change <code>n</code> to <code>0</code> and to <code>12</code> and run again: a different road each time.</>,
    show: SIGN, typeLines: [1, 4, 6, 8], solution: SIGN,
    hints: ["Each block opens with { and closes with }.", "} else if (n < 0) { sits on one line."],
    tests: [{ expect: "-7 is negative" }],
    requires: [{ re: /else\s+if/, msg: "Use an else if for the second question." }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: three ifs, not a ladder",
    task: <>These are three <strong>separate</strong> <code>if</code>s, not one ladder. Each one is asked on its own. What prints?</>,
    code: PREDICT, solution: "Pass\nFirst class\nDone",
    hints: ["65 >= 40 is true: Pass.", "The second if has its own else. 65 >= 60?", "65 > 90 is false and that if has no else."],
  },
  fixBig: {
    id: "fixBig", kind: "fix", title: "Bug: largest of three",
    task: <>It should print <code>Largest: 55</code>. javac stops first (a brace is missing). Then it prints the wrong number: the first test lets <code>a</code> win when it beats just <em>one</em> of the others.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int a = 40, b = 25, c = 55;
        if (a > b || a > c) {
            System.out.println("Largest: " + a);
        } else if (b > c)
            System.out.println("Largest: " + b);
        } else {
            System.out.println("Largest: " + c);
        }
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int a = 40, b = 25, c = 55;
        if (a > b && a > c) {
            System.out.println("Largest: " + a);
        } else if (b > c) {
            System.out.println("Largest: " + b);
        } else {
            System.out.println("Largest: " + c);
        }
    }
}`,
    hints: ["} else if (b > c) needs a { at the end of the line.", "a is the largest only if it beats b AND c.", "Change || to &&."],
    tests: [{ expect: "Largest: 55" }],
    forbids: [{ re: /"Largest: 55"/, msg: "Print the variable, don't type 55 into the text." }],
  },
  grade: {
    id: "grade", kind: "make", title: "Make: the grade calculator",
    task: <>Set <code>int marks = 73;</code> and use an else-if ladder to store a <code>String grade</code>: 90+ <code>O</code>, 80+ <code>A+</code>, 70+ <code>A</code>, 60+ <code>B+</code>, 50+ <code>B</code>, 40+ <code>C</code>, below 40 <code>F</code>. Print <code>Marks: 73, Grade: A</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int marks = 73;
        String grade;
        // the ladder goes here, highest first
        System.out.println("Marks: " + marks + ", Grade: " + grade);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int marks = 73;
        String grade;
        if (marks >= 90) {
            grade = "O";
        } else if (marks >= 80) {
            grade = "A+";
        } else if (marks >= 70) {
            grade = "A";
        } else if (marks >= 60) {
            grade = "B+";
        } else if (marks >= 50) {
            grade = "B";
        } else if (marks >= 40) {
            grade = "C";
        } else {
            grade = "F";
        }
        System.out.println("Marks: " + marks + ", Grade: " + grade);
    }
}`,
    hints: ["Start with if (marks >= 90) { grade = \"O\"; }", "Then } else if (marks >= 80) { … and so on down.", "End with } else { grade = \"F\"; } so grade always gets a value (javac checks that!)."],
    tests: [{ expect: "Marks: 73, Grade: A" }],
    requires: [{ re: /else\s+if[\s\S]*else\s+if[\s\S]*else\s+if/, msg: "Build the full ladder with else if, one rung per grade." }, { re: /else\s*\{/, msg: "End the ladder with a plain else for F." }, { re: /"O"/, msg: "The top grade is \"O\"." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY DECISIONS?", title: "A program that can't choose",
    blocks: [
      <P>Every program so far ran every line, top to bottom. Lesson 5.3 gave you questions with <code>true</code>/<code>false</code> answers; now a program can <strong>act</strong> on the answer. Slide the marks, then add the <code>if</code>:</P>,
      <Fork />,
      <CodeBlock title="The shape" code={`if (condition) {\n    // runs when condition is true\n} else {\n    // runs when condition is false\n}`} />,
      <KeyIdea><code>if</code> is a fork in the road: the condition (a boolean) picks <strong>one</strong> block. <code>else</code> is optional: leave it out and nothing happens when the condition is false.</KeyIdea>,
    ],
  },
  {
    label: "The Ladder", kicker: "ELSE IF", title: "More than two roads",
    blocks: [
      <P>Grades have seven roads, not two. An <strong>else-if ladder</strong> asks its questions top to bottom and <strong>stops at the first true</strong>. Slide the marks, then try the wrong order:</P>,
      <Ladder />,
      <KeyIdea>In a ladder, exactly one block runs: the first one whose condition is true. Put the <strong>strictest</strong> test first (90 before 80 before 40).</KeyIdea>,
    ],
  },
  {
    label: "Two Ways", kicker: "LARGEST OF THREE · C VS JAVA", title: "Combining conditions, and three traps",
    blocks: [
      <P>A classic exam program. Join conditions with <code>&&</code> from Lesson 5.3. Move the sliders and watch which line wins:</P>,
      <Largest />,
      <P>Coming from C? Java's <code>if</code> is stricter. Click through the traps:</P>,
      <CvsJava />,
      <Note color={T.blue} icon="ℹ️">An if can sit inside another if (a <strong>nested if</strong>): <code>if (a &gt; b) {"{"} if (a &gt; c) … {"}"}</code>. Often <code>&&</code> says the same thing in one line.</Note>,
      <KeyIdea>Java's condition must be a <code>boolean</code>: no <code>if (n)</code>. Always use braces, and never put <code>;</code> straight after <code>if (…)</code>.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Decisions in code",
    blocks: [
      <P>Four programs straight from the question bank. Type, predict, fix, make.</P>,
      E.sign,
      E.predict,
      E.fixBig,
      E.grade,
      <KeyIdea>A tower of <code>else if</code>s that all compare one variable with fixed values is begging to be a <code>switch</code>. That's Lesson 6.2.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "int x = 0; if (x) { … } in Java gives…", options: ["The block is skipped", "The block runs", "Compile error: int cannot be converted to boolean", "A run-time crash"], answer: 2, explain: "Java needs a boolean condition. Write if (x != 0)." },
  { q: "marks = 85. Ladder: if (marks >= 40) C, else if (marks >= 80) A+, else F. Grade?", options: ["A+", "C", "F", "Both C and A+"], answer: 1, explain: "The ladder stops at the first true test. 85 >= 40 is true, so C. Put the strictest test first." },
  { q: "What does this print for marks = 30?  if (marks >= 40); System.out.println(\"Pass\");", options: ["Nothing", "Pass", "Compile error", "Fail"], answer: 1, explain: "The ; ends the if with an empty statement. The println is outside the if and always runs." },
  { q: "In an if / else if / else chain, how many blocks run?", options: ["All true ones", "Exactly one", "At most two", "None if else is present"], answer: 1, explain: "The first true block runs, or the else if none are true. Exactly one." },
];

export default function Unit6_1(props) {
  return (
    <LessonShell {...props} unitId="Unit6_1" crumb="MODULE 6 › LESSON 6.1" title="Fork in the Road: if, else, else if"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 6.2 — The Menu: switch", text: "Press 1 to add, 2 to subtract: one switch replaces a tower of ifs, until a missing break falls through." }} />
  );
}
