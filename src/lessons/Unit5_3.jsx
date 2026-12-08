import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const Bool = ({ v }) => <strong style={{ fontFamily: CODE_FONT, color: v ? T.green : T.red }}>{String(v)}</strong>;

// ── Relational playground ──
const REL = [["==", "equal to", (a, b) => a === b], ["!=", "not equal to", (a, b) => a !== b], ["<", "less than", (a, b) => a < b],
  [">", "greater than", (a, b) => a > b], ["<=", "less than or equal", (a, b) => a <= b], [">=", "greater than or equal", (a, b) => a >= b]];

function Relational() {
  const [age, setAge] = useState(17);
  const lim = 18;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <label style={{ fontSize: 14, color: T.slate }}>int age = <strong style={{ color: T.navy, fontFamily: CODE_FONT }}>{age}</strong>
        <input type="range" min={14} max={22} value={age} onChange={(e) => setAge(+e.target.value)} style={{ display: "block", width: 260, accentColor: T.blue }} />
      </label>
      <div style={{ display: "grid", gap: 6, gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", marginTop: 10 }}>
        {REL.map(([op, name, f]) => {
          const v = f(age, lim);
          return (
            <div key={op} style={{ border: `1.5px solid ${v ? T.green : T.red}`, borderRadius: 10, padding: "6px 12px", background: tint(v ? T.green : T.red, "08") }}>
              <div style={{ fontFamily: CODE_FONT, fontSize: 15 }}>age {op} 18 → <Bool v={v} /></div>
              <div style={{ fontSize: 12, color: T.muted }}>{name}</div>
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Which row answers "can this person vote?" Slide across 18 and watch the rows flip.</div>
    </div>
  );
}

// ── C vs Java: = vs == and 1/0 vs true/false ──
function CvsJava() {
  const [k, setK] = useState("print");
  const d = {
    print: [`printf("%d", 5 > 3);`, "1", "System.out.println(5 > 3);", "true", "C has no real true/false: a comparison gives the int 1 or 0. Java has a boolean type, so it prints true or false."],
    assign: [`if (marks = 100) { ... }`, "compiles; marks becomes 100, and the if is always true", "if (marks = 100) { ... }", "error: incompatible types: int cannot be converted to boolean", "The classic C bug: = (store) typed instead of == (compare). Java refuses to compile it, because an int is not a boolean."],
  }[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        <button onClick={() => setK("print")} style={pill(k === "print")}>Printing a comparison</button>
        <button onClick={() => setK("assign")} style={pill(k === "assign")}>= instead of ==</button>
      </div>
      <div className="fh-two">
        <div style={{ border: `1.5px solid ${T.orange}`, borderRadius: 12, padding: "10px 14px", background: tint(T.orange, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze }}>C</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13.5, margin: "4px 0" }}>{d[0]}</div>
          <div style={{ fontSize: 13, color: T.orange }}>→ {d[1]}</div>
        </div>
        <div style={{ border: `1.5px solid ${T.green}`, borderRadius: 12, padding: "10px 14px", background: tint(T.green, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze }}>JAVA</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13.5, margin: "4px 0" }}>{d[2]}</div>
          <div style={{ fontSize: 13, color: k === "assign" ? T.red : T.green }}>→ {d[3]}</div>
        </div>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 8 }}>{d[4]}</div>
    </div>
  );
}

// ── Logical operators: scholarship & free-entry rules ──
function Logic() {
  const [marks, setMarks] = useState(92);
  const [att, setAtt] = useState(70);
  const [age, setAge] = useState(30);
  const a = marks >= 90, b = att >= 75, c = age < 5, d = age > 60;
  const row = (lhs, rhs, op, res, title, note) => (
    <div style={{ border: `1.5px solid ${res ? T.green : T.red}`, borderRadius: 12, padding: "8px 14px", background: tint(res ? T.green : T.red, "06") }}>
      <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze, letterSpacing: 1 }}>{title}</div>
      <div style={{ fontFamily: CODE_FONT, fontSize: 14, lineHeight: 1.9 }}>
        {lhs[0]} <span style={{ color: T.blue, fontWeight: 700 }}>{op}</span> {rhs[0]}<br />
        <Bool v={lhs[1]} /> <span style={{ color: T.blue, fontWeight: 700 }}>{op}</span> <Bool v={rhs[1]} /> → <Bool v={res} />
      </div>
      <div style={{ fontSize: 12.5, color: T.muted }}>{note}</div>
    </div>
  );
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {[["marks", marks, setMarks, 50, 100], ["attendance %", att, setAtt, 50, 100], ["age", age, setAge, 1, 80]].map(([n, v, set, lo, hi]) => (
          <label key={n} style={{ fontSize: 13.5, color: T.slate }}>{n}: <strong style={{ color: T.navy }}>{v}</strong>
            <input type="range" min={lo} max={hi} value={v} onChange={(e) => set(+e.target.value)} style={{ display: "block", width: 170, accentColor: T.blue }} />
          </label>
        ))}
      </div>
      <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", marginTop: 10 }}>
        {row(["marks >= 90", a], ["attendance >= 75", b], "&&", a && b, "SCHOLARSHIP: BOTH NEEDED", "&& (AND) is true only if both sides are true.")}
        {row(["age < 5", c], ["age > 60", d], "||", c || d, "FREE ENTRY: EITHER WILL DO", "|| (OR) is true if at least one side is true.")}
      </div>
      <div style={{ marginTop: 8, fontFamily: CODE_FONT, fontSize: 14 }}>!(age &gt; 60) → <Bool v={!d} /> <span style={{ fontFamily: "inherit", fontSize: 12.5, color: T.muted }}>&nbsp;! (NOT) flips true and false.</span></div>
    </div>
  );
}

// ── Short-circuit: the guard that saves a division ──
function ShortCircuit() {
  const [count, setCount] = useState(0);
  const [sc, setSc] = useState(true);
  const left = count != 0;
  const runsRight = sc ? left : true;
  const crash = runsRight && count === 0;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
        <label style={{ fontSize: 14, color: T.slate }}>int count = <strong style={{ fontFamily: CODE_FONT }}>{count}</strong>
          <input type="range" min={0} max={5} value={count} onChange={(e) => setCount(+e.target.value)} style={{ width: 120, marginLeft: 6, accentColor: T.blue, verticalAlign: "middle" }} />
        </label>
        <button onClick={() => setSc(!sc)} style={{ ...pill(true, sc ? T.green : T.orange), fontFamily: CODE_FONT }}>{sc ? "&&" : "&"} (tap to switch)</button>
      </div>
      <div style={{ fontFamily: CODE_FONT, fontSize: 15, marginTop: 12, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "10px 14px" }}>
        <span style={{ background: tint(left ? T.green : T.red, "22"), borderRadius: 4, padding: "0 4px" }}>count != 0</span>
        {" "}<span style={{ color: T.blue, fontWeight: 700 }}>{sc ? "&&" : "&"}</span>{" "}
        <span style={{ opacity: runsRight ? 1 : 0.3, textDecoration: runsRight ? "none" : "line-through", background: runsRight ? tint(crash ? T.red : T.green, "22") : "none", borderRadius: 4, padding: "0 4px" }}>300 / count &gt; 50</span>
      </div>
      <div style={{ fontSize: 14, marginTop: 8, color: crash ? T.red : T.slate }}>
        {crash ? "💥 ArithmeticException: / by zero. & always works out both sides, so it divided by 0."
          : !runsRight ? "Left side is false, so the whole && must be false. Java never even looks at the right side: no division, no crash."
          : `Both sides run: 300 / ${count} = ${Math.trunc(300 / count)}, and ${Math.trunc(300 / count)} > 50 is ${Math.trunc(300 / count) > 50}.`}
      </div>
    </div>
  );
}

// ── Leap year: one boolean expression ──
function LeapYear() {
  const [y, setY] = useState(1900);
  const p4 = y % 4 === 0, n100 = y % 100 !== 0, p400 = y % 400 === 0;
  const leap = (p4 && n100) || p400;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {[1900, 2000, 2023, 2024, 2100].map((v) => <button key={v} onClick={() => setY(v)} style={pill(y === v, T.blue)}>{v}</button>)}
        <input type="number" value={y} onChange={(e) => setY(Math.max(1, +e.target.value || 1))} style={{ width: 90, padding: "6px 9px", fontFamily: CODE_FONT, border: `1.5px solid ${T.border}`, borderRadius: 8, background: T.codeBg, color: T.text }} />
      </div>
      <div style={{ fontFamily: CODE_FONT, fontSize: 14.5, marginTop: 12, lineHeight: 2.1, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 14px" }}>
        (<span style={{ color: p4 ? T.green : T.red }}>year % 4 == 0</span> &amp;&amp; <span style={{ color: n100 ? T.green : T.red }}>year % 100 != 0</span>) || <span style={{ color: p400 ? T.green : T.red }}>year % 400 == 0</span><br />
        (<Bool v={p4} /> &amp;&amp; <Bool v={n100} />) || <Bool v={p400} /><br />
        <Bool v={p4 && n100} /> || <Bool v={p400} /> → <Bool v={leap} /> <span style={{ fontFamily: "inherit", fontSize: 13, color: T.muted }}>{y} {leap ? "is" : "is not"} a leap year</span>
      </div>
    </div>
  );
}

// ── Exercises ──
const ELIG = `public class Main {
    public static void main(String[] args) {
        int age = 19;
        int marks = 82;
        boolean canVote = age >= 18;
        boolean scholarship = marks >= 90 && age < 21;
        boolean discount = age < 12 || age > 60;
        System.out.println("Can vote: " + canVote);
        System.out.println("Scholarship: " + scholarship);
        System.out.println("Discount: " + discount);
        System.out.println("Not senior: " + !(age > 60));
    }
}`;

const PREDICT = `public class Main {
    public static void main(String[] args) {
        int x = 10;
        int y = 20;
        System.out.println(x > y);
        System.out.println(x == 10 && y < 15);
        System.out.println(x != y || y > 100);
        System.out.println(!(x < y));
        System.out.println(5 == 5.0);
    }
}`;

export const EXERCISES = {
  elig: {
    id: "elig", kind: "type", title: "Who gets what?",
    task: <>Type it and press ▶ Run. Every comparison stores a <code>boolean</code>.</>,
    show: ELIG, typeLines: [5, 6, 7, 8], solution: ELIG,
    hints: ["boolean scholarship = marks >= 90 && age < 21;", "The last line needs brackets: !(age > 60)"],
    tests: [{ expect: "Can vote: true\nScholarship: false\nDiscount: false\nNot senior: true" }],
    requires: [{ re: /&&/, msg: "The scholarship rule needs &&." }, { re: /\|\|/, msg: "The discount rule needs ||." }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: true or false?",
    task: <>Five lines, each <code>true</code> or <code>false</code>. Work out each side of <code>&&</code> and <code>||</code> first.</>,
    code: PREDICT, solution: "false\nfalse\ntrue\nfalse\ntrue",
    hints: ["x == 10 is true, y < 15 is false. true && false?", "x != y is true. true || anything?", "5 == 5.0 compares the values: the int is widened to 5.0 first."],
  },
  fixLeap: {
    id: "fixLeap", kind: "fix", title: "Bug: the leap-year checker",
    task: <>It should print <code>1900 leap: false</code> and <code>2024 leap: true</code>. javac stops on one symbol, and once that's fixed, 1900 still comes out as a leap year. The rule: divisible by 4 <strong>and</strong> not by 100, <strong>or</strong> divisible by 400.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int year = 1900;
        boolean leap = (year % 4 == 0 || year % 100 != 0) || year % 400 = 0;
        System.out.println(year + " leap: " + leap);

        year = 2024;
        leap = (year % 4 == 0 || year % 100 != 0) || year % 400 = 0;
        System.out.println(year + " leap: " + leap);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int year = 1900;
        boolean leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
        System.out.println(year + " leap: " + leap);

        year = 2024;
        leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
        System.out.println(year + " leap: " + leap);
    }
}`,
    hints: ["year % 400 = 0 tries to store 0. To compare, use ==.", "\"divisible by 4 AND not by 100\": the first || should be &&.", "Fix both lines: the expression appears twice."],
    tests: [{ expect: "1900 leap: false\n2024 leap: true" }],
    forbids: [{ re: /%\s*400\s*=\s*0/, msg: "% 400 = 0 is an assignment. Compare with ==." }],
  },
  make: {
    id: "make", kind: "make", title: "Make: can they enter the exam hall?",
    task: <>A student may sit the exam if attendance is at least 75 <strong>and</strong> fees are paid, <strong>or</strong> if they have a medical certificate. Set <code>int attendance = 68;</code>, <code>boolean feesPaid = true;</code>, <code>boolean medical = true;</code>. Store the rule in one <code>boolean</code> and print <code>Can sit exam: true</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int attendance = 68;
        boolean feesPaid = true;
        boolean medical = true;
        // one boolean for the rule, then print it
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int attendance = 68;
        boolean feesPaid = true;
        boolean medical = true;
        boolean canSit = (attendance >= 75 && feesPaid) || medical;
        System.out.println("Can sit exam: " + canSit);
    }
}`,
    hints: ["Part one: attendance >= 75 && feesPaid", "Join part two with ||: ( … ) || medical", "Store it: boolean canSit = …;"],
    tests: [{ expect: "Can sit exam: true" }],
    requires: [{ re: /attendance\s*>=\s*75/, msg: "Compare attendance with >= 75." }, { re: /&&/, msg: "Use && for \"and\"." }, { re: /\|\|/, msg: "Use || for \"or\"." }, { re: /boolean\s+\w+\s*=[^;]*attendance/, msg: "Store the whole rule in one boolean variable." }],
    forbids: [{ re: /println\([^)]*\btrue\b/, msg: "Don't print the word true yourself: print your boolean variable." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Comparing", kicker: "RELATIONAL OPERATORS", title: "Questions with yes/no answers",
    blocks: [
      <P>Can this person vote? A program can't decide anything until it can ask. <strong>Relational operators</strong> compare two values and answer with a <code>boolean</code> (Lesson 4.1):</P>,
      <Relational />,
      <CvsJava />,
      <KeyIdea>Six relational operators: <code>== != &lt; &gt; &lt;= &gt;=</code>. Each gives <code>true</code> or <code>false</code>. One <code>=</code> stores; two <code>==</code> compare.</KeyIdea>,
    ],
  },
  {
    label: "AND, OR, NOT", kicker: "LOGICAL OPERATORS", title: "Joining questions",
    blocks: [
      <P>Real rules have more than one condition. <strong>Logical operators</strong> join booleans. Move the sliders:</P>,
      <Logic />,
      <CodeBlock title="Truth table" code={`a      b      a && b   a || b   !a\ntrue   true   true     true     false\ntrue   false  false    true     false\nfalse  true   false    true     true\nfalse  false  false    false    true`} />,
      <KeyIdea><code>&&</code> needs <strong>both</strong>, <code>||</code> needs <strong>at least one</strong>, <code>!</code> flips.</KeyIdea>,
    ],
  },
  {
    label: "Short-Circuit", kicker: "LAZY ON PURPOSE", title: "Java stops as soon as it knows",
    blocks: [
      <P>If the left side of <code>&&</code> is false, the answer is false whatever the right side says, so Java skips it. That laziness can save your program. Set count to 0 and switch between <code>&&</code> and <code>&</code>:</P>,
      <ShortCircuit />,
      <P>Put it all together: the leap-year rule is one boolean expression.</P>,
      <LeapYear />,
      <Note color={T.blue} icon="ℹ️">Comparing text? <code>==</code> on Strings checks whether two variables point to the <em>same object</em>, not the same letters. Use <code>name.equals("Asha")</code>. More on Strings later in the course.</Note>,
      <KeyIdea><code>&&</code> and <code>||</code> are <strong>short-circuit</strong> operators: they skip the right side when the left side already decides. Put the safety check on the left.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Rules in code",
    blocks: [
      <P>Four programs. Type, predict, fix, make.</P>,
      E.elig,
      E.predict,
      E.fixLeap,
      E.make,
      <KeyIdea>Booleans are the fuel for decisions. In Module 6, <code>if</code> will use exactly these expressions to choose what runs.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "int a = 4, b = 7; What is (a > 2 && b < 5)?", options: ["true", "false", "1", "Compile error"], answer: 1, explain: "a > 2 is true but b < 5 is false; && needs both, so false." },
  { q: "What does Java say about: if (x = 10) where x is an int?", options: ["Always true", "Always false", "Compile error: int cannot be converted to boolean", "Same as x == 10"], answer: 2, explain: "x = 10 is an assignment that gives an int. An if needs a boolean, so javac rejects it. (C would quietly accept it.)" },
  { q: "int count = 0; Which line is safe?", options: ["count != 0 & 10 / count > 2", "10 / count > 2 && count != 0", "count != 0 && 10 / count > 2", "All three are safe"], answer: 2, explain: "&& short-circuits: with the check on the left, the division never runs when count is 0." },
  { q: "!(5 >= 5) is…", options: ["true", "false", "5", "Compile error"], answer: 1, explain: "5 >= 5 is true, and ! flips it to false." },
];

export default function Unit5_3(props) {
  return (
    <LessonShell {...props} unitId="Unit5_3" crumb="MODULE 5 › LESSON 5.3" title="Asking Questions: Relational and Logical Operators"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 5.4 — Bits and the One-Line If", text: "Flip the switches inside a number with & | ^ ~ and shifts, then choose between two values with ? :" }} />
  );
}
