import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── The Need: a cricket scoreboard ──
function Scoreboard() {
  const [score, setScore] = useState(0);
  const [log, setLog] = useState([]);
  const add = (r) => { setLog([[score, r], ...log].slice(0, 4)); setScore(score + r); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {[1, 2, 4, 6].map((r) => <button key={r} onClick={() => add(r)} style={pill(false, T.blue)}>+{r} {r === 4 ? "FOUR" : r === 6 ? "SIX" : "run" + (r > 1 ? "s" : "")}</button>)}
        <button onClick={() => { setScore(0); setLog([]); }} style={pill(false)}>Reset</button>
        <div style={{ marginLeft: "auto", border: `2px solid ${T.teal}`, borderRadius: 10, padding: "4px 14px", fontFamily: CODE_FONT, background: tint(T.teal, "0C") }}>
          <span style={{ fontSize: 12, color: T.teal }}>score</span> <strong style={{ fontSize: 24, color: T.teal }}>{score}</strong>
        </div>
      </div>
      <div className="fh-two" style={{ marginTop: 12 }}>
        <div style={{ border: `1.5px solid ${T.orange}`, borderRadius: 12, padding: "10px 14px", background: tint(T.orange, "08"), fontFamily: CODE_FONT, fontSize: 13.5, lineHeight: 1.8, minHeight: 90 }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze }}>LONG WAY</div>
          {log.length ? log.map(([b, r], i) => <div key={i} style={{ opacity: i ? 0.5 : 1 }}>score = score + {r};  <span style={{ color: T.muted }}>// {b} → {b + r}</span></div>) : <span style={{ color: T.muted }}>tap a button</span>}
        </div>
        <div style={{ border: `1.5px solid ${T.green}`, borderRadius: 12, padding: "10px 14px", background: tint(T.green, "08"), fontFamily: CODE_FONT, fontSize: 13.5, lineHeight: 1.8, minHeight: 90 }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze }}>SHORT WAY</div>
          {log.length ? log.map(([b, r], i) => <div key={i} style={{ opacity: i ? 0.5 : 1 }}>{r === 1 ? "score++;" : `score += ${r};`}  <span style={{ color: T.muted }}>// {b} → {b + r}</span></div>) : <span style={{ color: T.muted }}>…</span>}
        </div>
      </div>
    </div>
  );
}

// ── Compound assignment table ──
const CMP = [["+=", (x, v) => x + v], ["-=", (x, v) => x - v], ["*=", (x, v) => x * v], ["/=", (x, v) => Math.trunc(x / v)], ["%=", (x, v) => x % v]];

function Compound() {
  const [op, setOp] = useState(0);
  const [v, setV] = useState(3);
  const x = 20;
  const [sym, f] = CMP[op];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {CMP.map(([s], i) => <button key={s} onClick={() => setOp(i)} style={{ ...pill(op === i, T.blue), fontFamily: CODE_FONT }}>{s}</button>)}
        <label style={{ fontSize: 14, color: T.slate, marginLeft: 10 }}>value: <strong style={{ fontFamily: CODE_FONT }}>{v}</strong>
          <input type="range" min={1} max={9} value={v} onChange={(e) => setV(+e.target.value)} style={{ width: 120, marginLeft: 6, accentColor: T.blue, verticalAlign: "middle" }} />
        </label>
      </div>
      <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap", marginTop: 12, fontFamily: CODE_FONT, fontSize: 15 }}>
        <div style={{ background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 14px", lineHeight: 1.8 }}>
          int x = {x};<br /><strong style={{ color: T.blue }}>x {sym} {v};</strong><br /><span style={{ color: T.muted }}>// same as: x = x {sym[0]} {v};</span>
        </div>
        <div style={{ border: `2px solid ${T.teal}`, borderRadius: 10, padding: "6px 14px", background: tint(T.teal, "0C") }}>
          <span style={{ fontSize: 12, color: T.teal }}>x</span> <span style={{ textDecoration: "line-through", color: T.muted }}>{x}</span> <strong style={{ fontSize: 22, color: T.teal }}>{f(x, v)}</strong>
        </div>
      </div>
    </div>
  );
}

// ── Pre vs post increment stepper ──
const PRE_POST = {
  post: { code: "int b = a++;", steps: [
    ["Start", 5, "–", "a holds 5."],
    ["USE the old value", 5, 5, "a++ hands out a's current value, 5, to b…"],
    ["THEN add 1", 6, 5, "…and only then adds 1 to a."],
  ] },
  pre: { code: "int b = ++a;", steps: [
    ["Start", 5, "–", "a holds 5."],
    ["ADD 1 first", 6, "–", "++a adds 1 to a straight away…"],
    ["THEN use it", 6, 6, "…and hands the new value, 6, to b."],
  ] },
};

function PrePost() {
  const [k, setK] = useState("post");
  const [s, setS] = useState(0);
  const d = PRE_POST[k];
  const [label, a, b, why] = d.steps[s];
  const box = (name, val, col) => (
    <div style={{ border: `2px solid ${col}`, borderRadius: 10, padding: "6px 16px", background: tint(col, "0C"), textAlign: "center", minWidth: 70 }}>
      <div style={{ fontSize: 12, color: col }}>{name}</div><div style={{ fontFamily: CODE_FONT, fontSize: 24, fontWeight: 700, color: col }}>{val}</div>
    </div>
  );
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        <button onClick={() => { setK("post"); setS(0); }} style={{ ...pill(k === "post", T.blue), fontFamily: CODE_FONT }}>a++ (post)</button>
        <button onClick={() => { setK("pre"); setS(0); }} style={{ ...pill(k === "pre", T.blue), fontFamily: CODE_FONT }}>++a (pre)</button>
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ fontFamily: CODE_FONT, fontSize: 15, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 14px", lineHeight: 1.8 }}>int a = 5;<br /><strong style={{ color: T.blue }}>{d.code}</strong></div>
        {box("a", a, T.teal)}{box("b", b, T.purple)}
      </div>
      <div style={{ marginTop: 10, fontSize: 14, color: T.slate }}><strong style={{ color: T.blue }}>Step {s + 1}: {label}.</strong> {why}</div>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button onClick={() => setS(Math.min(s + 1, 2))} disabled={s === 2} style={pill(false, T.navy)}>Step ▶</button>
        <button onClick={() => setS(0)} style={pill(false)}>Reset</button>
      </div>
    </div>
  );
}

// ── Exercises ──
const WALLET = `public class Main {
    public static void main(String[] args) {
        int wallet = 500;
        wallet -= 120;
        System.out.println("After snacks: " + wallet);
        wallet += 50;
        System.out.println("After pocket money: " + wallet);
        wallet *= 2;
        System.out.println("Doubled: " + wallet);
        wallet++;
        System.out.println("Found a coin: " + wallet);
    }
}`;

const PREDICT = `public class Main {
    public static void main(String[] args) {
        int a = 5;
        int b = a++;
        int c = ++a;
        System.out.println(a);
        System.out.println(b);
        System.out.println(c);
        int d = a--;
        System.out.println(d);
        System.out.println(a);
    }
}`;

export const EXERCISES = {
  wallet: {
    id: "wallet", kind: "type", title: "Your wallet",
    task: <>Type it and press ▶ Run. Each line changes <code>wallet</code> in place.</>,
    show: WALLET, typeLines: [2, 4, 6, 8, 10], solution: WALLET,
    hints: ["wallet -= 120; means wallet = wallet - 120;", "wallet++; adds exactly 1."],
    tests: [{ expect: "After snacks: 380\nAfter pocket money: 430\nDoubled: 860\nFound a coin: 861" }],
    requires: [{ re: /wallet\s*\*=\s*2/, msg: "Double it with wallet *= 2;" }, { re: /wallet\s*\+\+/, msg: "Add one with wallet++;" }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: before or after?",
    task: <>Trace <code>a</code> line by line on paper (a box for each variable). Then type the five lines Java prints.</>,
    code: PREDICT, solution: "7\n5\n7\n7\n6",
    hints: ["b = a++: b gets 5, then a becomes 6.", "c = ++a: a becomes 7, then c gets 7.", "d = a--: d gets 7, then a becomes 6."],
  },
  fixSteps: {
    id: "fixSteps", kind: "fix", title: "Bug: the step counter",
    task: <>A fitness app adds three walks: 1000, 2500 and 1500 steps, and then moves you up one level. It should print <code>Steps: 5000</code> and <code>Level: 2</code>. javac rejects one line, and two others don't add at all. Keep <code>level</code> a <code>byte</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int steps = 0;
        steps =+ 1000;
        steps =+ 2500;
        steps += 1500;
        byte level = 1;
        level = level + 1;
        System.out.println("Steps: " + steps);
        System.out.println("Level: " + level);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int steps = 0;
        steps += 1000;
        steps += 2500;
        steps += 1500;
        byte level = 1;
        level++;
        System.out.println("Steps: " + steps);
        System.out.println("Level: " + level);
    }
}`,
    hints: ["level + 1 is an int (Lesson 4.2), so it won't fit back into a byte. level++ or level += 1 casts for you.", "=+ is not an operator: steps =+ 1000 means steps = +1000. Swap the two symbols."],
    tests: [{ expect: "Steps: 5000\nLevel: 2" }],
    requires: [{ re: /byte\s+level/, msg: "Keep level a byte." }],
    forbids: [{ re: /=\s*\+\s*\d/, msg: "=+ just assigns a positive number. Use += to add." }, { re: /\(\s*byte\s*\)/, msg: "No cast needed: level++ or level += 1 does it for you." }],
  },
  make: {
    id: "make", kind: "make", title: "Make: a bus ticket machine",
    task: <>Start with <code>int balance = 200;</code> on a bus card. Use only <strong>compound operators</strong> (<code>-=</code>, <code>+=</code>, <code>*=</code>, <code>++</code> …) to change it: pay two fares of 35, top up 100, then pay one more fare. Print the balance after each change, four lines ending with <code>Balance: 195</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int balance = 200;
        // change balance four times, print after each
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int balance = 200;
        balance -= 35;
        System.out.println("Balance: " + balance);
        balance -= 35;
        System.out.println("Balance: " + balance);
        balance += 100;
        System.out.println("Balance: " + balance);
        balance -= 35;
        System.out.println("Balance: " + balance);
    }
}`,
    hints: ["Pay a fare: balance -= 35;", "Top up: balance += 100;", "200 - 35 - 35 + 100 - 35 = 195."],
    requires: [{ re: /balance\s*-=\s*\d+[\s\S]*balance\s*\+=\s*\d+/, msg: "Use balance -= … for fares and balance += … for the top-up." }],
    forbids: [{ re: /balance\s*=\s*balance/, msg: "Use the short form: balance -= 35; not balance = balance - 35;" }],
    tests: [{ check: (out) => {
      const l = out.replace(/\r/g, "").split("\n").map((s) => s.trim()).filter(Boolean);
      if (l.length < 4) return "Print the balance after each of the four changes.";
      if (!/195\s*$/.test(l[l.length - 1])) return "The last line should end with 195 (200 - 35 - 35 + 100 - 35).";
      return null;
    } }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY SHORTCUTS?", title: "Keeping score",
    blocks: [
      <P>A scoreboard changes the same box again and again. Writing <code>score = score + 4;</code> every time names <code>score</code> twice. Hit some runs and compare:</P>,
      <Scoreboard />,
      <KeyIdea><code>=</code> is the <strong>assignment operator</strong>: work out the right side, then store it in the box on the left. That is why <code>score = score + 4</code> makes sense in Java even though it is nonsense in maths.</KeyIdea>,
    ],
  },
  {
    label: "Compound", kicker: "ASSIGNMENT OPERATORS", title: "+=  -=  *=  /=  %=",
    blocks: [
      <P>Each compound operator does the arithmetic and the storing in one go. Pick one:</P>,
      <Compound />,
      <Note color={T.blue} icon="🎁">A hidden bonus: compound operators cast for you. <code>byte b = 10; b = b + 5;</code> fails (b + 5 is an int), but <code>b += 5;</code> compiles, because it means <code>b = (byte)(b + 5);</code>.</Note>,
      <KeyIdea><code>x op= v</code> means <code>x = x op v</code>. Watch the order: <code>+=</code> adds, but <code>=+</code> just stores a positive number.</KeyIdea>,
    ],
  },
  {
    label: "++ and --", kicker: "INCREMENT & DECREMENT", title: "Before or after?",
    blocks: [
      <P>Adding 1 is so common it has its own operator. <code>a++</code> and <code>++a</code> both add 1 to <code>a</code>; the difference is what value the <em>expression</em> hands out. Step through both:</P>,
      <PrePost />,
      <div className="fh-two">
        <CodeBlock title="post: use, then change" code={`int a = 5;\nint b = a++;   // b = 5, a = 6`} />
        <CodeBlock title="pre: change, then use" code={`int a = 5;\nint b = ++a;   // a = 6, b = 6`} />
      </div>,
      <Note color={T.orange} icon="🔧">In C, <code>i = i++ + ++i;</code> is <strong>undefined behaviour</strong>: different compilers print different answers. Java fixes the order (left to right), so it always gives the same result. Still, don't write it: one <code>++</code> per line is kind to the next reader.</Note>,
      <KeyIdea>On a line of its own, <code>a++;</code> and <code>++a;</code> do the same thing. They only differ when the value is <em>used</em> in the same expression.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Change in place",
    blocks: [
      <P>Four programs. Type, predict, fix, make.</P>,
      E.wallet,
      E.predict,
      E.fixSteps,
      E.make,
      <KeyIdea>You can compute and store. Next: operators that ask <em>questions</em> and answer <code>true</code> or <code>false</code>.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "int x = 10; x -= 3; x *= 2; What is x?", options: ["14", "4", "17", "20"], answer: 0, explain: "x -= 3 → 7, then x *= 2 → 14." },
  { q: "int a = 3; int b = a++; What are a and b?", options: ["a = 3, b = 3", "a = 4, b = 3", "a = 4, b = 4", "a = 3, b = 4"], answer: 1, explain: "Post-increment: b gets the old value 3, then a becomes 4." },
  { q: "int n = 0; n =+ 5; n =+ 5; What is n?", options: ["10", "5", "0", "Compile error"], answer: 1, explain: "=+ is not an operator: n =+ 5 means n = +5. Doing it twice still leaves 5." },
  { q: "byte b = 10; Which line compiles?", options: ["b = b + 1;", "b += 1;", "b = b * 2;", "None of them"], answer: 1, explain: "b + 1 is an int and won't fit back in a byte. Compound operators cast for you, so b += 1 compiles." },
];

export default function Unit5_2(props) {
  return (
    <LessonShell {...props} unitId="Unit5_2" crumb="MODULE 5 › LESSON 5.2" title="Shortcuts: Assignment, ++ and --"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 5.3 — Asking Questions", text: "Can you vote? Do you get the scholarship? Is it a leap year? Operators that answer true or false." }} />
  );
}
