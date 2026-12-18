import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const Line = ({ on, dim, children, col = T.green }) => (
  <div style={{ fontFamily: CODE_FONT, fontSize: 13.5, whiteSpace: "pre", padding: "1px 8px", borderRadius: 4, background: on ? tint(col, "22") : "none", opacity: dim ? 0.35 : 1 }}>{children}</div>
);
const Term = ({ lines }) => (
  <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13.5, borderRadius: 10, padding: "8px 14px", minHeight: 40, whiteSpace: "pre-wrap" }}>{lines.join("\n") || " "}</div>
);

// ── Menu: if-ladder vs switch ──
const OPS = [["+", (a, b) => a + b], ["-", (a, b) => a - b], ["*", (a, b) => a * b], ["/", (a, b) => Math.trunc(a / b)]];
function Menu() {
  const [ch, setCh] = useState(3);
  const a = 20, b = 5;
  const op = OPS[ch - 1];
  const res = op ? `${a} ${op[0]} ${b} = ${op[1](a, b)}` : "Invalid choice";
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontSize: 14, color: T.slate }}>int choice =</span>
        {[1, 2, 3, 4, 7].map((v) => <button key={v} onClick={() => setCh(v)} style={{ ...pill(ch === v, T.blue), fontFamily: CODE_FONT }}>{v}</button>)}
      </div>
      <div className="fh-two" style={{ marginTop: 10 }}>
        <div style={{ border: `1.5px solid ${T.orange}`, borderRadius: 10, padding: "8px 4px", background: tint(T.orange, "06") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze, padding: "0 8px" }}>ELSE-IF LADDER: ASKS EVERY RUNG</div>
          {[1, 2, 3, 4].map((v, i) => <Line key={v} on={ch === v} dim={ch < v && ch <= 4}>{`${i ? "else if" : "if"} (choice == ${v}) …   ${ch === v ? "✓" : ch > v || ch > 4 ? "✗ asked" : ""}`}</Line>)}
          <Line on={ch > 4} dim={ch <= 4} col={T.red}>{"else …"}</Line>
        </div>
        <div style={{ border: `1.5px solid ${T.green}`, borderRadius: 10, padding: "8px 4px", background: tint(T.green, "06") }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze, padding: "0 8px" }}>SWITCH: JUMPS STRAIGHT TO THE LABEL</div>
          <Line>{"switch (choice) {"}</Line>
          {[1, 2, 3, 4].map((v) => <Line key={v} on={ch === v} dim={ch !== v}>{`    case ${v}: … break;  ${ch === v ? "← jump" : ""}`}</Line>)}
          <Line on={ch > 4} dim={ch <= 4} col={T.red}>{`    default: …  ${ch > 4 ? "← no label matched" : ""}`}</Line>
          <Line>{"}"}</Line>
        </div>
      </div>
      <div style={{ marginTop: 8 }}><Term lines={[res]} /></div>
    </div>
  );
}

// ── Fall-through ──
const DRINKS = ["Tea", "Coffee", "Juice", "Water"];
function FallThrough() {
  const [ch, setCh] = useState(2);
  const [brk, setBrk] = useState([true, false, true, false]);
  const out = [];
  let on = false;
  for (let i = 0; i < 4; i++) {
    if (i + 1 === ch) on = true;
    if (on) { out.push(DRINKS[i]); if (brk[i]) break; }
  }
  const stopped = out.length && brk[DRINKS.indexOf(out[out.length - 1])];
  if (!stopped) out.push("Nothing");
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontSize: 14, color: T.slate }}>int choice =</span>
        {[1, 2, 3, 4, 5].map((v) => <button key={v} onClick={() => setCh(v)} style={{ ...pill(ch === v, T.blue), fontFamily: CODE_FONT }}>{v}</button>)}
      </div>
      <div className="fh-two" style={{ marginTop: 10 }}>
        <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 4px", background: T.codeBg }}>
          <Line>{"switch (choice) {"}</Line>
          {DRINKS.map((d, i) => (
            <div key={d} style={{ display: "flex", alignItems: "center" }}>
              <Line on={out.includes(d)}>{`    case ${i + 1}: println("${d}");`}</Line>
              <button onClick={() => setBrk(brk.map((x, k) => (k === i ? !x : x)))} style={{ ...pill(brk[i], T.green), padding: "2px 9px", fontSize: 12, fontFamily: CODE_FONT }}>{brk[i] ? "break;" : "+ break"}</button>
            </div>
          ))}
          <Line on={out.includes("Nothing")} col={T.red}>{"    default: println(\"Nothing\");"}</Line>
          <Line>{"}"}</Line>
        </div>
        <Term lines={out} />
      </div>
      <div style={{ fontSize: 13.5, color: out.length > 1 ? T.red : T.green, marginTop: 6 }}>
        {out.length > 1 ? `Fall-through! Java jumped to case ${ch}, then kept going down through every case until it met a break (or the end).` : "Exactly one line: a break stopped it."} Tap the break buttons to add or remove them.
      </div>
    </div>
  );
}

// ── Modern switch: String labels and arrows ──
function DayType() {
  const [d, setD] = useState("Sat");
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const type = d === "Sat" || d === "Sun" ? "Weekend" : d === "Wed" ? "Lab day" : "College day";
  const row = d === "Sat" || d === "Sun" ? 0 : d === "Wed" ? 1 : 2;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {days.map((x) => <button key={x} onClick={() => setD(x)} style={{ ...pill(d === x, T.blue), fontFamily: CODE_FONT }}>"{x}"</button>)}
      </div>
      <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 4px", background: T.codeBg, marginTop: 10 }}>
        <Line>{`String day = "${d}";`}</Line>
        <Line>{"String type = switch (day) {"}</Line>
        <Line on={row === 0} dim={row !== 0}>{"    case \"Sat\", \"Sun\" -> \"Weekend\";"}</Line>
        <Line on={row === 1} dim={row !== 1}>{"    case \"Wed\"        -> \"Lab day\";"}</Line>
        <Line on={row === 2} dim={row !== 2}>{"    default           -> \"College day\";"}</Line>
        <Line>{"};"}</Line>
      </div>
      <div style={{ fontSize: 14, marginTop: 6 }}>type = <strong style={{ fontFamily: CODE_FONT, color: T.green }}>"{type}"</strong></div>
    </div>
  );
}

// ── Exercises ──
const CALC = `public class Main {
    public static void main(String[] args) {
        int a = 20, b = 5;
        int choice = 3;
        switch (choice) {
            case 1:
                System.out.println(a + " + " + b + " = " + (a + b));
                break;
            case 2:
                System.out.println(a + " - " + b + " = " + (a - b));
                break;
            case 3:
                System.out.println(a + " * " + b + " = " + (a * b));
                break;
            case 4:
                System.out.println(a + " / " + b + " = " + (a / b));
                break;
            default:
                System.out.println("Invalid choice");
        }
    }
}`;

const PREDICT = `public class Main {
    public static void main(String[] args) {
        int choice = 2;
        switch (choice) {
            case 1:
                System.out.println("Tea");
            case 2:
                System.out.println("Coffee");
            case 3:
                System.out.println("Juice");
                break;
            case 4:
                System.out.println("Water");
            default:
                System.out.println("Nothing");
        }
    }
}`;

export const EXERCISES = {
  calc: {
    id: "calc", kind: "type", title: "The menu calculator",
    task: <><strong>The question:</strong> a menu calculator. Choice 1 adds <code>a</code> and <code>b</code>, 2 subtracts, 3 multiplies, 4 divides, and any other choice prints "Invalid choice". Once it runs, try <code>choice = 1</code> and <code>choice = 9</code>.</>,
    show: CALC, typeLines: [2, 5, 12, 14, 18], solution: CALC,
    hints: ["Every case ends with break;", "(a * b) needs brackets, or + would join a and b as text first (Lesson 5.5)."],
    tests: [{ expect: "20 * 5 = 100" }],
    requires: [{ re: /switch\s*\(\s*choice\s*\)/, msg: "Switch on choice." }, { re: /default\s*:/, msg: "Add a default case." }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: where's the break?",
    task: <>Java jumps to <code>case 2</code>. Then what? Follow it down until a <code>break</code>.</>,
    code: PREDICT, solution: "Coffee\nJuice",
    hints: ["case 2 prints Coffee and has no break.", "It falls into case 3, prints Juice, and meets break."],
  },
  fixGrade: {
    id: "fixGrade", kind: "fix", title: "Bug: the remark printer",
    task: <>For grade <code>'B'</code> it should print just <code>Good</code>. javac stops on one line, and after that the output has one line too many.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        char grade = 'B';
        switch (grade) {
            case 'A':
                System.out.println("Excellent");
                break;
            case 'B':
                System.out.println("Good")
            case 'C':
                System.out.println("Fair");
                break;
            default:
                System.out.println("Try again");
        }
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        char grade = 'B';
        switch (grade) {
            case 'A':
                System.out.println("Excellent");
                break;
            case 'B':
                System.out.println("Good");
                break;
            case 'C':
                System.out.println("Fair");
                break;
            default:
                System.out.println("Try again");
        }
    }
}`,
    hints: ["The println for Good is missing its ;", "case 'B' has no break, so it falls into case 'C'.", "Add break; after the Good line."],
    tests: [{ expect: "Good" }],
  },
  day: {
    id: "day", kind: "make", title: "Make: day number to day name",
    task: <>Set <code>int day = 6;</code>. Use a <code>switch</code> with cases 1 to 7 (1 = Monday … 7 = Sunday) and a <code>default</code> that prints <code>Invalid day</code>. For 6 it prints <code>Saturday</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int day = 6;
        // switch (day) { … }
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int day = 6;
        switch (day) {
            case 1: System.out.println("Monday"); break;
            case 2: System.out.println("Tuesday"); break;
            case 3: System.out.println("Wednesday"); break;
            case 4: System.out.println("Thursday"); break;
            case 5: System.out.println("Friday"); break;
            case 6: System.out.println("Saturday"); break;
            case 7: System.out.println("Sunday"); break;
            default: System.out.println("Invalid day");
        }
    }
}`,
    hints: ["case 1: System.out.println(\"Monday\"); break;", "One case per day, each with its own break.", "default: System.out.println(\"Invalid day\");"],
    tests: [{ expect: "Saturday" }],
    requires: [{ re: /switch\s*\(\s*day\s*\)/, msg: "Switch on day." }, { re: /case\s+7/, msg: "Cover all seven days (case 1 to case 7)." }, { re: /Sunday/, msg: "Day 7 is Sunday." }, { re: /default/, msg: "Add a default for numbers outside 1 to 7." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Menu", kicker: "WHY SWITCH?", title: "One variable, many fixed choices",
    blocks: [
      <P>A canteen machine: press 1 for add, 2 for subtract… An else-if ladder works, but it asks <code>choice == 1?</code>, <code>choice == 2?</code>… one by one. A <strong>switch</strong> reads the value once and jumps to the matching label:</P>,
      <Menu />,
      <CodeBlock title="The shape" code={`switch (expression) {\n    case value1:\n        // statements\n        break;\n    case value2:\n        // statements\n        break;\n    default:\n        // when no case matches\n}`} />,
      <KeyIdea>Use <code>switch</code> when <strong>one</strong> variable is compared with <strong>fixed values</strong> (1, 2, 3 or 'A', 'B'). Ranges like <code>marks &gt;= 90</code> still need an if ladder.</KeyIdea>,
    ],
  },
  {
    label: "Fall-Through", kicker: "THE MISSING BREAK", title: "break is the exit door",
    blocks: [
      <P>A <code>case</code> label is only an <strong>entry point</strong>. Once in, Java keeps running down the lines, into the next cases, until it hits <code>break</code>. Try different choices and toggle the breaks:</P>,
      <FallThrough />,
      <Note color={T.green} icon="✅">Fall-through can be useful: <code>case 'a': case 'e': case 'i': case 'o': case 'u': System.out.println("Vowel"); break;</code> lets five labels share one line.</Note>,
      <KeyIdea>Forget a <code>break</code> and the next case runs too. <code>default</code> runs when nothing matches; it is optional, and usually goes last.</KeyIdea>,
    ],
  },
  {
    label: "Modern Switch", kicker: "STRINGS · ARROWS · C VS JAVA", title: "What Java's switch can do that C's can't",
    blocks: [
      <P>In C, a switch works only on whole numbers and characters. Java also switches on <code>String</code> (since Java 7), and since Java 14 has the <strong>arrow</strong> form: no fall-through, no break, and it can hand back a value. Pick a day:</P>,
      <DayType />,
      <Note color={T.blue} icon="ℹ️">Allowed in a Java switch: <code>byte short char int</code>, their wrapper classes, <code>String</code> and enums. Not allowed: <code>long</code>, <code>float</code>, <code>double</code>, <code>boolean</code>. Case labels must be constants, and no two may be the same.</Note>,
      <KeyIdea>Classic <code>case x:</code> needs <code>break</code>. Arrow <code>case x -&gt;</code> never falls through. Exams usually ask for the classic form, so learn that one by heart.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Switches in code",
    blocks: [
      <P>The QB menu calculator, then predict, fix, make.</P>,
      E.calc,
      E.predict,
      E.fixGrade,
      E.day,
      <KeyIdea>if and switch choose a road once. Lesson 6.3 makes a program go round the same road again and again.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What happens when a case has no break?", options: ["Compile error", "The switch ends anyway", "Execution falls through into the next case", "default runs"], answer: 2, explain: "A case label is just an entry point. Without break, Java keeps running the next case's statements." },
  { q: "Which type can NOT be used in a Java switch?", options: ["String", "char", "int", "double"], answer: 3, explain: "double (and float, long, boolean) are not allowed. String works since Java 7." },
  { q: "int c = 9; switch (c) { case 1: …; case 2: …; default: System.out.println(\"X\"); } prints…", options: ["Nothing", "X", "Compile error", "The case 1 line"], answer: 1, explain: "No case matches 9, so default runs." },
  { q: "Grade from marks (90+, 80+, 70+ …) is best written with…", options: ["switch on marks", "an else-if ladder", "a switch with 100 cases", "the ternary operator only"], answer: 1, explain: "Ranges need conditions like marks >= 80. A classic switch matches only exact constant values." },
];

export default function Unit6_2(props) {
  return (
    <LessonShell {...props} unitId="Unit6_2" crumb="MODULE 6 › LESSON 6.2" title="The Menu: switch"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 6.3 — Going Round: while, do-while, for", text: "Five hundred println lines or four lines of loop? Step through every round, and meet the loop that always runs once." }} />
  );
}
