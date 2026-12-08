import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── The Need: left-to-right vs Java ──
const RACE = [
  ["2 + 3 * 4", 20, 14, "* before +: 3 * 4 = 12, then 2 + 12."],
  ["20 - 8 / 2", 6, 16, "/ before -: 8 / 2 = 4, then 20 - 4."],
  ["1 + 2 * 3 % 4", 1, 3, "* and % share a level, left to right: 2 * 3 = 6, 6 % 4 = 2, then 1 + 2."],
  ["10 - 4 - 3", 3, 3, "Same level, so left to right: (10 - 4) - 3. Here both agree."],
];

function Race() {
  const [shown, setShown] = useState({});
  return (
    <div style={{ display: "grid", gap: 8, margin: "6px 0 10px" }}>
      {RACE.map(([e, naive, java, why], i) => (
        <div key={e} style={{ border: `1px solid ${T.border}`, borderRadius: 12, background: T.card, padding: "8px 14px", display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontFamily: CODE_FONT, fontSize: 16, flex: "1 1 150px" }}>{e}</span>
          <span style={{ fontSize: 13, color: T.orange }}>strictly left to right: <strong style={{ fontFamily: CODE_FONT }}>{naive}</strong></span>
          {shown[i] ? <span style={{ fontSize: 13, color: T.green }}>Java: <strong style={{ fontFamily: CODE_FONT, fontSize: 16 }}>{java}</strong></span>
            : <button onClick={() => setShown({ ...shown, [i]: true })} style={pill(false, T.green)}>What does Java say?</button>}
          {shown[i] && <div style={{ flexBasis: "100%", fontSize: 13, color: T.slate }}>{why}</div>}
        </div>
      ))}
    </div>
  );
}

// ── The precedence ladder ──
const LADDER = [
  ["Postfix", "x++  x--", "L → R", T.teal],
  ["Unary", "++x  --x  +x  -x  !  ~  (type)", "R → L", T.teal],
  ["Multiplicative", "*  /  %", "L → R", T.blue],
  ["Additive", "+  -", "L → R", T.blue],
  ["Shift", "<<  >>  >>>", "L → R", T.purple],
  ["Relational", "<  >  <=  >=  instanceof", "L → R", T.orange],
  ["Equality", "==  !=", "L → R", T.orange],
  ["Bitwise AND", "&", "L → R", T.purple],
  ["Bitwise XOR", "^", "L → R", T.purple],
  ["Bitwise OR", "|", "L → R", T.purple],
  ["Logical AND", "&&", "L → R", T.green],
  ["Logical OR", "||", "L → R", T.green],
  ["Ternary", "? :", "R → L", T.red],
  ["Assignment", "=  +=  -=  *=  /=  %=  …", "R → L", T.red],
];

function Ladder() {
  const [sel, setSel] = useState(null);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      {LADDER.map(([name, ops, assoc, col], i) => (
        <div key={name} onClick={() => setSel(i)} style={{ display: "flex", gap: 10, alignItems: "center", cursor: "pointer", padding: "5px 12px", marginBottom: 3, marginLeft: i * 6, borderRadius: 8, border: `1.5px solid ${sel === i ? col : T.border}`, background: sel === i ? tint(col, "14") : sel !== null && i < sel ? tint(T.green, "08") : T.card }}>
          <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, width: 20 }}>{i + 1}</span>
          <span style={{ fontSize: 13.5, fontWeight: 700, color: col, width: 130 }}>{name}</span>
          <span style={{ fontFamily: CODE_FONT, fontSize: 14, flex: 1 }}>{ops}</span>
          <span style={{ fontSize: 12, color: assoc === "R → L" ? T.red : T.muted }}>{assoc}</span>
        </div>
      ))}
      <div style={{ fontSize: 13, color: T.slate, marginTop: 6 }}>
        {sel === null ? "Tap a row. Higher rows bind tighter: they are worked out first."
          : sel === 0 ? `${LADDER[0][0]} is at the top: nothing binds tighter.`
          : `${LADDER[sel][0]} waits for the ${sel} level${sel > 1 ? "s" : ""} above it (shaded green) to finish first.`}
      </div>
    </div>
  );
}

// ── Duel: which goes first? ──
const OPS = [["*", 2], ["+", 3], ["<<", 4], ["<", 5], ["==", 6], ["&", 7], ["&&", 10], ["||", 11], ["?:", 12], ["=", 13], ["!", 1], ["%", 2], ["-", 3], ["^", 8], ["|", 9], [">=", 5]];

function Duel() {
  const pick = () => { let a, b; do { a = OPS[Math.floor(Math.random() * OPS.length)]; b = OPS[Math.floor(Math.random() * OPS.length)]; } while (a[1] === b[1]); return [a, b]; };
  const [pair, setPair] = useState(() => [OPS[1], OPS[0]]);
  const [ans, setAns] = useState(null);
  const [score, setScore] = useState([0, 0]);
  const winner = pair[0][1] < pair[1][1] ? 0 : 1;
  const choose = (i) => { if (ans !== null) return; setAns(i); setScore([score[0] + (i === winner ? 1 : 0), score[1] + 1]); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ fontSize: 14, color: T.slate, marginBottom: 8 }}>Which operator is worked out <strong>first</strong>? <span style={{ color: T.muted }}>Score {score[0]} / {score[1]}</span></div>
      <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
        {pair.map(([op, lv], i) => {
          const col = ans === null ? T.blue : i === winner ? T.green : ans === i ? T.red : T.border;
          return <button key={i} onClick={() => choose(i)} style={{ minWidth: 90, padding: "14px 18px", fontFamily: CODE_FONT, fontSize: 24, fontWeight: 700, borderRadius: 12, cursor: "pointer", border: `2px solid ${col}`, background: tint(col, "10"), color: T.navy }}>{op}</button>;
        })}
        {ans !== null && <button onClick={() => { setPair(pick()); setAns(null); }} style={pill(false, T.navy)}>Next pair ▶</button>}
      </div>
      {ans !== null && <div style={{ fontSize: 13.5, marginTop: 8, color: ans === winner ? T.green : T.red }}>{ans === winner ? "Right. " : "Not quite. "}<code>{pair[winner][0]}</code> is on rung {pair[winner][1] + 1}; <code>{pair[1 - winner][0]}</code> is on rung {pair[1 - winner][1] + 1}.</div>}
    </div>
  );
}

// ── Step-through evaluator ──
const EXPRS = [
  { e: "10 + 20 * 3 / 4 - 5", steps: [["20 * 3", "* and / first, left to right"], ["60 / 4", "still the * / % level"], ["10 + 15", "now + and -, left to right"], ["25 - 5", ""]], vals: ["10 + 60 / 4 - 5", "10 + 15 - 5", "25 - 5", "20"] },
  { e: "5 + 3 > 7 && 10 % 3 == 1", steps: [["10 % 3", "% is highest here"], ["5 + 3", "then +"], ["8 > 7", "then relational"], ["1 == 1", "then equality"], ["true && true", "&& is near the bottom"]], vals: ["5 + 3 > 7 && 1 == 1", "8 > 7 && 1 == 1", "true && 1 == 1", "true && true", "true"] },
  { e: "2 + 3 + \"4\" + 5", steps: [["2 + 3", "same level: left to right, two ints add"], ["5 + \"4\"", "now a String: + glues"], ["\"54\" + 5", "String + int glues again"]], vals: ["5 + \"4\" + 5", "\"54\" + 5", "\"545\""] },
  { e: "!false || true && false", steps: [["!false", "unary ! is near the top"], ["true && false", "&& before ||"], ["true || false", ""]], vals: ["true || true && false", "true || false", "true"] },
  { e: "a = b = c = 7", steps: [["c = 7", "assignment goes RIGHT to left"], ["b = 7", "c = 7 gives the value 7"], ["a = 7", ""]], vals: ["a = b = 7", "a = 7", "7  (a, b and c all hold 7)"] },
];

function Stepper() {
  const [k, setK] = useState(0);
  const [s, setS] = useState(0);
  const d = EXPRS[k];
  const lines = [d.e, ...d.vals.slice(0, s)];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {EXPRS.map((x, i) => <button key={i} onClick={() => { setK(i); setS(0); }} style={{ ...pill(k === i, T.blue), fontFamily: CODE_FONT, fontSize: 12.5 }}>{x.e}</button>)}
      </div>
      <div style={{ background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "10px 14px", fontFamily: CODE_FONT, fontSize: 15.5, lineHeight: 2 }}>
        {lines.map((l, i) => {
          const last = i === lines.length - 1;
          const nxt = d.steps[i];
          if (last && nxt) {
            const at = l.indexOf(nxt[0]);
            return <div key={i}>{i ? "→ " : ""}{l.slice(0, at)}<span style={{ background: tint(T.amber, "55"), borderRadius: 4, padding: "0 3px", fontWeight: 700 }}>{nxt[0]}</span>{l.slice(at + nxt[0].length)}</div>;
          }
          return <div key={i} style={{ color: last ? T.green : T.muted, fontWeight: last ? 700 : 400 }}>{i ? "→ " : ""}{l}</div>;
        })}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 8, alignItems: "center", flexWrap: "wrap" }}>
        <button onClick={() => setS(Math.min(s + 1, d.steps.length))} disabled={s === d.steps.length} style={pill(false, T.navy)}>Step ▶</button>
        <button onClick={() => setS(0)} style={pill(false)}>Reset</button>
        {s < d.steps.length && <span style={{ fontSize: 13, color: T.slate }}>Next: <strong>{d.steps[s][0]}</strong>{d.steps[s][1] && ` (${d.steps[s][1]})`}</span>}
      </div>
    </div>
  );
}

// ── Exercises ──
const CHAIN = `public class Main {
    public static void main(String[] args) {
        int a, b, c;
        a = b = c = 7;
        System.out.println(a + b + c);
        int x = 10;
        x += 3 * 2;
        System.out.println(x);
        System.out.println(-x * 2 + 1);
        boolean ok = x > 15 && x % 2 == 0;
        System.out.println(ok);
    }
}`;

const PREDICT = `public class Main {
    public static void main(String[] args) {
        System.out.println(10 + 20 * 3 / 4 - 5);
        System.out.println(2 + 3 + "4" + 5);
        System.out.println(100 / 10 / 5);
        System.out.println(5 + 3 > 7 && 10 % 3 == 1);
        System.out.println(1 + 2 * 3 % 4);
    }
}`;

export const EXERCISES = {
  chain: {
    id: "chain", kind: "type", title: "Right to left, top to bottom",
    task: <>Type it and press ▶ Run. Before you run, guess each line: the assignment chain, <code>+=</code> with a <code>*</code> inside, unary minus, and a mix of <code>&gt;</code>, <code>%</code>, <code>==</code> and <code>&&</code>.</>,
    show: CHAIN, typeLines: [1, 4, 7, 10], solution: CHAIN,
    hints: ["a = b = c = 7 runs right to left: all three become 7.", "x += 3 * 2 works out 3 * 2 first, then adds: 16.", "-x * 2 + 1: unary minus first, so -16 * 2 + 1."],
    tests: [{ expect: "21\n16\n-31\ntrue" }],
    requires: [{ re: /a\s*=\s*b\s*=\s*c\s*=\s*7/, msg: "Keep the chain: a = b = c = 7;" }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: the precedence worksheet",
    task: <>Five expressions you stepped through above (plus one new one). Type exactly what Java prints.</>,
    code: PREDICT, solution: "20\n545\n2\ntrue\n3",
    hints: ["Do * / % first, left to right, then + -.", "100 / 10 / 5 is left to right: (100 / 10) / 5.", "1 + 2 * 3 % 4: 2 * 3 = 6, 6 % 4 = 2, then 1 + 2."],
  },
  fixFormula: {
    id: "fixFormula", kind: "fix", title: "Bug: two formulas, wrong order",
    task: <>Marks 70, 80, 90 should average <code>Average: 80.0</code>, and 40 °C should be <code>Fahrenheit: 104.0</code>. Both formulas compile but give wrong answers. Fix the order (brackets, or a decimal in the right place).</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int m1 = 70;
        int m2 = 80;
        int m3 = 90;
        double avg = m1 + m2 + m3 / 3.0;
        System.out.println("Average: " + avg);

        int c = 40;
        double f = 9 / 5 * c + 32;
        System.out.println("Fahrenheit: " + f);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int m1 = 70;
        int m2 = 80;
        int m3 = 90;
        double avg = (m1 + m2 + m3) / 3.0;
        System.out.println("Average: " + avg);

        int c = 40;
        double f = c * 9 / 5.0 + 32;
        System.out.println("Fahrenheit: " + f);
    }
}`,
    hints: ["/ binds tighter than +, so only m3 is divided. Put the sum in brackets.", "9 / 5 is int ÷ int = 1, so the formula becomes c + 32. Use 5.0 (or 9.0) so the division keeps its decimals."],
    tests: [{ expect: "Average: 80.0\nFahrenheit: 104.0" }],
    requires: [{ re: /\(\s*m1\s*\+\s*m2\s*\+\s*m3\s*\)/, msg: "Bracket the sum: (m1 + m2 + m3)" }],
    forbids: [{ re: /println\([^)]*(80\.0|104)/, msg: "Don't type the answers: fix the formulas." }],
  },
  gst: {
    id: "gst", kind: "make", title: "Make: bill with GST, one expression",
    task: <>A shirt costs <code>int price = 450;</code>, you buy <code>int qty = 3;</code>, and GST is <code>int gst = 18;</code> percent. In <strong>one</strong> expression (no brackets needed, if you trust precedence!), work out price × qty plus the GST on it, and print <code>Total with GST: 1593</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int price = 450;
        int qty = 3;
        int gst = 18;
        // int total = ... ;
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int price = 450;
        int qty = 3;
        int gst = 18;
        int total = price * qty + price * qty * gst / 100;
        System.out.println("Total with GST: " + total);
    }
}`,
    hints: ["Subtotal: price * qty = 1350. GST: price * qty * gst / 100 = 243.", "* and / come before +, so price * qty + price * qty * gst / 100 works without brackets.", "Multiply before you divide: 1350 * 18 / 100 is 243, but 18 / 100 * 1350 is 0 (int division)."],
    tests: [{ expect: "Total with GST: 1593" }],
    requires: [{ re: /gst\s*\/\s*100|\/\s*100/, msg: "Divide by 100 for the percentage." }, { re: /price\s*\*\s*qty/, msg: "Use price * qty." }],
    forbids: [{ re: /println\([^)]*(1593|1350|243)/, msg: "Don't type the numbers: let the expression work them out." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY PRECEDENCE?", title: "Who goes first?",
    blocks: [
      <P>A line of code often has several operators. If Java just went left to right, <code>2 + 3 * 4</code> would be 20. Guess first, then check:</P>,
      <Race />,
      <KeyIdea><strong>Precedence</strong> decides which operator goes first. <strong>Associativity</strong> decides the order when two operators share a level. It's the BODMAS you know from school, extended to every Java operator.</KeyIdea>,
    ],
  },
  {
    label: "The Ladder", kicker: "PRECEDENCE TABLE", title: "Fourteen rungs",
    blocks: [
      <P>Higher on the ladder means "worked out first". You don't need every rung by heart: remember the order of the groups. Tap a row:</P>,
      <Ladder />,
      <Note color={T.purple} icon="💡">The group order in one line: <strong>unary → arithmetic (* / % before + −) → shift → compare (relational, then equality) → bitwise (&, ^, |) → logical (&&, then ||) → ternary → assignment</strong>.</Note>,
      <P>Test yourself. Pairs come at random:</P>,
      <Duel />,
      <KeyIdea>Nearly everything goes <strong>left to right</strong>. Three groups go <strong>right to left</strong>: unary, ternary and assignment. That's why <code>a = b = c = 7</code> works.</KeyIdea>,
    ],
  },
  {
    label: "Step Through", kicker: "EVALUATE BY HAND", title: "One operator at a time",
    blocks: [
      <P>This is how to solve "evaluate the expression" questions: find the highest-precedence operator, replace it by its value, repeat. Pick an expression and press Step:</P>,
      <Stepper />,
      <Note color={T.blue} icon="🛟">When in doubt, add brackets. <code>(a + b) / 2</code> is clearer than relying on the table, and brackets always win.</Note>,
      <KeyIdea>Write each step on its own line, with the reduced part underlined. That's the full-marks format for precedence questions.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Order, order!",
    blocks: [
      <P>Four programs. Type, predict, fix, make.</P>,
      E.chain,
      E.predict,
      E.fixFormula,
      E.gst,
      <KeyIdea>All the operators, and the order they run in. The capstone puts them to work in one real program.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What is 4 + 6 / 2 * 3?", options: ["15", "13", "4", "6"], answer: 1, explain: "/ and * first, left to right: 6 / 2 = 3, 3 * 3 = 9. Then 4 + 9 = 13." },
  { q: "Which operator has the LOWEST precedence?", options: ["&&", "==", "=", "? :"], answer: 2, explain: "Assignment is the bottom rung: everything on the right is worked out before it stores." },
  { q: "int a = 20 - 5 - 3; What is a?", options: ["18", "12", "8", "Compile error"], answer: 1, explain: "- is left to right: (20 - 5) - 3 = 12." },
  { q: "Which group is evaluated right to left?", options: ["Multiplicative", "Relational", "Assignment", "Logical AND"], answer: 2, explain: "Unary, ternary and assignment are right-to-left. That's why a = b = 5 sets b first." },
];

export default function Unit5_5(props) {
  return (
    <LessonShell {...props} unitId="Unit5_5" crumb="MODULE 5 › LESSON 5.5" title="Who Goes First? Precedence and Associativity"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 5.6 — Capstone: The Canteen Bill", text: "Totals, GST, a student discount and a fair split: every operator in Module 5, in one program." }} />
  );
}
