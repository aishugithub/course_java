import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const Box = ({ name, v, col = T.teal }) => (
  <div style={{ flex: "1 1 90px", border: `2px solid ${col}`, borderRadius: 10, padding: "6px 10px", background: tint(col, "0C") }}>
    <div style={{ fontFamily: MONO, fontSize: 11, color: col }}>{name}</div>
    <div style={{ fontFamily: CODE_FONT, fontSize: 18, fontWeight: 700 }}>{v}</div>
  </div>
);
const gcd = (a, b) => { while (b) { const r = a % b; a = b; b = r; } return a; };
const euclidRounds = (a, b) => { const out = []; while (b) { out.push({ a, b, r: a % b }); const r = a % b; a = b; b = r; } return { rounds: out, g: a }; };

// ── Try-every-number vs Euclid: how much work? ──
const PAIRS = [[48, 18], [84, 36], [1071, 462], [987654, 123456]];
function WorkCount() {
  const [p, setP] = useState(0);
  const [a, b] = PAIRS[p];
  const g = gcd(a, b);
  const brute = Math.min(a, b) - g + 1;
  const { rounds } = euclidRounds(a, b);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {PAIRS.map(([x, y], i) => <button key={i} onClick={() => setP(i)} style={{ ...pill(p === i, T.blue), fontFamily: CODE_FONT }}>{x}, {y}</button>)}
      </div>
      <div className="fh-two" style={{ marginTop: 12 }}>
        <div style={{ border: `1.5px solid ${T.orange}`, borderRadius: 12, padding: "10px 14px", background: tint(T.orange, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.orange, letterSpacing: 1.2 }}>TRY EVERY NUMBER</div>
          <div style={{ fontSize: 14, color: T.slate, margin: "4px 0 8px" }}>Start at {Math.min(a, b)} and count down until one divides both.</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 26, fontWeight: 700, color: T.orange }}>{brute.toLocaleString()} checks</div>
        </div>
        <div style={{ border: `1.5px solid ${T.green}`, borderRadius: 12, padding: "10px 14px", background: tint(T.green, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.green, letterSpacing: 1.2 }}>EUCLID (300 BC)</div>
          <div style={{ fontSize: 14, color: T.slate, margin: "4px 0 8px" }}>Replace the pair with (b, a % b) until b is 0.</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 26, fontWeight: 700, color: T.green }}>{rounds.length} rounds</div>
        </div>
      </div>
      <div style={{ fontSize: 14, marginTop: 8, color: T.text }}>Both find GCD({a}, {b}) = <strong>{g}</strong>.</div>
    </div>
  );
}

// ── Tiles: the subtraction picture behind Euclid ──
function Tiles() {
  const [a0, b0] = [48, 18];
  const steps = [];
  let a = a0, b = b0;
  while (a !== b) { steps.push([a, b]); if (a > b) a -= b; else b -= a; }
  steps.push([a, b]);
  const [k, setK] = useState(0);
  const [x, y] = steps[k];
  const scale = 8;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
        <svg width={a0 * scale + 4} height={b0 * scale + 4} style={{ maxWidth: "100%" }} viewBox={`0 0 ${a0 * scale + 4} ${b0 * scale + 4}`}>
          <rect x={2} y={2} width={a0 * scale} height={b0 * scale} fill={T.deep} stroke={T.border} />
          <rect x={2} y={2} width={x * scale} height={y * scale} fill={tint(T.blue, "22")} stroke={T.blue} strokeWidth={2} />
          {x !== y && <rect x={2} y={2} width={Math.min(x, y) * scale} height={Math.min(x, y) * scale} fill={tint(T.amber, "55")} stroke={T.amber} strokeWidth={2} />}
        </svg>
        <div style={{ fontSize: 14, color: T.slate, maxWidth: 320 }}>
          <div style={{ fontFamily: CODE_FONT, fontSize: 18, fontWeight: 700, color: T.text }}>{x} × {y}</div>
          {x !== y
            ? <>Cut off the amber square ({Math.min(x, y)} × {Math.min(x, y)}). What is left is {Math.max(x, y) - Math.min(x, y)} × {Math.min(x, y)}.</>
            : <>A perfect square: {x} × {x}. Squares of side <strong>{x}</strong> tile the whole 48 × 18 floor, and no bigger square does. GCD(48, 18) = {x}.</>}
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button onClick={() => setK(Math.min(steps.length - 1, k + 1))} disabled={k === steps.length - 1} style={btnStyle(T.navy, "#fff", k === steps.length - 1)}>Cut a square ▶</button>
        <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
    </div>
  );
}

// ── Euclid stepper: (a, b) → (b, a % b) ──
function EuclidStepper() {
  const [pair, setPair] = useState([48, 18]);
  const [k, setK] = useState(0);
  const { rounds, g } = euclidRounds(pair[0], pair[1]);
  const shown = rounds.slice(0, k);
  const done = k >= rounds.length;
  const cur = done ? { a: g, b: 0, r: "-" } : rounds[k];
  const pick = (v) => { setPair(v); setK(0); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {[[48, 18], [1071, 462], [35, 64], [100, 75]].map((v) => <button key={v.join()} onClick={() => pick(v)} style={{ ...pill(pair[0] === v[0] && pair[1] === v[1], T.blue), fontFamily: CODE_FONT }}>{v[0]}, {v[1]}</button>)}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "10px 0" }}>
        <Box name="a" v={cur.a} col={T.blue} />
        <Box name="b" v={cur.b} col={T.purple} />
        <Box name="r = a % b" v={cur.r} col={T.teal} />
      </div>
      <table style={{ borderCollapse: "collapse", fontFamily: CODE_FONT, fontSize: 13.5 }}>
        <thead><tr>{["round", "a", "b", "a % b"].map((h) => <th key={h} style={{ textAlign: "left", padding: "5px 12px", background: T.deep, fontSize: 12 }}>{h}</th>)}</tr></thead>
        <tbody>{shown.map((r, i) => <tr key={i}><td style={{ padding: "4px 12px" }}>{i + 1}</td><td style={{ padding: "4px 12px" }}>{r.a}</td><td style={{ padding: "4px 12px" }}>{r.b}</td><td style={{ padding: "4px 12px", fontWeight: 700 }}>{r.r}</td></tr>)}</tbody>
      </table>
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <button onClick={() => setK(k + 1)} disabled={done} style={btnStyle(T.navy, "#fff", done)}>Next round ▶</button>
        <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
      {done
        ? <div style={{ marginTop: 10, fontSize: 15, fontWeight: 700, color: T.green }}>b is 0, so the loop stops. GCD({pair[0]}, {pair[1]}) = a = {g}{g === 1 ? " (no common factor: they are co-prime)" : ""}</div>
        : <div style={{ marginTop: 8, fontSize: 13.5, color: T.muted }}>Next: a becomes {cur.b}, b becomes {cur.r}.</div>}
    </div>
  );
}

// ── The same GCD, written recursively (shown, not typed: methods come in Module 8) ──
// Lab Experiment 1 uses this form; its Build it up tab has the student type it.
const LOOP_GCD = `static int gcd(int a, int b) {
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}`;
const REC_GCD = `static int gcd(int a, int b) {
    if (b == 0) {
        return a;
    }
    return gcd(b, a % b);
}`;
function CodeCard({ title, code, col }) {
  return (
    <div style={{ flex: "1 1 280px", minWidth: 0, border: `1.5px solid ${tint(col, "66")}`, borderRadius: 10, background: T.card, overflow: "hidden" }}>
      <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.2, color: "#fff", background: col, padding: "5px 12px", fontWeight: 700 }}>{title}</div>
      <pre style={{ margin: 0, padding: "10px 12px", fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13.5, lineHeight: 1.6, color: T.text, whiteSpace: "pre", overflowX: "auto" }}>{code}</pre>
    </div>
  );
}
function RecursiveGcd() {
  const [pair, setPair] = useState([48, 18]);
  const [k, setK] = useState(0);
  const { rounds, g } = euclidRounds(pair[0], pair[1]);
  // The calls: gcd(a, b) for every round, then the last one, gcd(g, 0).
  const calls = [...rounds.map((r) => [r.a, r.b]), [g, 0]];
  const steps = calls.length * 2 - 1;   // each call going down, then each answer coming back up
  const pick = (v) => { setPair(v); setK(0); };
  const shown = [];
  for (let i = 0; i < Math.min(k, calls.length); i++) {
    const [a, b] = calls[i];
    shown.push({ depth: i, text: b === 0 ? `gcd(${a}, 0): b is 0, so it returns ${a}` : `gcd(${a}, ${b}) calls gcd(${b}, ${a} % ${b}) = gcd(${b}, ${a % b})`, col: b === 0 ? T.green : T.blue });
  }
  for (let j = calls.length; j < k; j++) {
    const depth = 2 * calls.length - 2 - j;
    const [a, b] = calls[depth];
    shown.push({ depth, text: `gcd(${a}, ${b}) returns ${g}`, col: T.purple });
  }
  const done = k >= steps;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <CodeCard title="WITH A LOOP (THIS LESSON)" code={LOOP_GCD} col={T.blue} />
        <CodeCard title="CALLING ITSELF (RECURSION)" code={REC_GCD} col={T.purple} />
      </div>
      <div style={{ fontSize: 14, color: T.slate, lineHeight: 1.65, margin: "10px 0" }}>
        Both follow (a, b) → (b, a % b) until b is 0. The loop changes a and b in place; the recursive one hands the new pair to a fresh call of itself, and the call with b = 0 sends the answer back. Trace the calls:
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {[[48, 18], [3125, 1000], [1071, 462], [35, 64]].map((v) => <button key={v.join()} onClick={() => pick(v)} style={{ ...pill(pair[0] === v[0] && pair[1] === v[1], T.purple), fontFamily: CODE_FONT }}>gcd({v[0]}, {v[1]})</button>)}
      </div>
      <div style={{ marginTop: 10, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "8px 12px", minHeight: 40, fontFamily: CODE_FONT, fontSize: 13.5, lineHeight: 1.7 }}>
        {shown.length === 0 && <span style={{ color: T.muted }}>Press "Next step" to make the first call.</span>}
        {shown.map((x, i) => <div key={i} style={{ paddingLeft: x.depth * 22, color: x.col }}>{x.text}</div>)}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <button onClick={() => setK(k + 1)} disabled={done} style={btnStyle(T.navy, "#fff", done)}>Next step ▶</button>
        <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
      {done
        ? <div style={{ marginTop: 10, fontSize: 15, fontWeight: 700, color: T.green }}>Every call has answered: gcd({pair[0]}, {pair[1]}) = {g}, the same as the loop gives.</div>
        : <div style={{ marginTop: 8, fontSize: 13.5, color: T.muted }}>{k < calls.length ? "Going down: each call makes a smaller one." : "Coming back up: each call returns what the call below it returned."}</div>}
    </div>
  );
}

// ── LCM from GCD ──
function Lcm() {
  const [a, setA] = useState(4);
  const [b, setB] = useState(6);
  const g = gcd(a, b), l = (a / g) * b;
  const ma = Array.from({ length: Math.min(12, Math.ceil(l / a) + 2) }, (_, i) => a * (i + 1));
  const mb = Array.from({ length: Math.min(12, Math.ceil(l / b) + 2) }, (_, i) => b * (i + 1));
  const row = (list, col) => (
    <div style={{ display: "flex", gap: 5, flexWrap: "wrap", margin: "4px 0" }}>
      {list.map((v) => <span key={v} style={{ fontFamily: CODE_FONT, fontSize: 13.5, padding: "3px 8px", borderRadius: 6, border: `1.5px solid ${v === l ? T.green : T.border}`, background: v === l ? tint(T.green, "18") : T.card, color: v === l ? T.green : col, fontWeight: v === l ? 700 : 400 }}>{v}</span>)}
    </div>
  );
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", fontSize: 14, color: T.slate }}>
        <label>a = <strong style={{ fontFamily: CODE_FONT }}>{a}</strong> <input type="range" min={2} max={15} value={a} onChange={(e) => setA(+e.target.value)} style={{ accentColor: T.blue, verticalAlign: "middle" }} /></label>
        <label>b = <strong style={{ fontFamily: CODE_FONT }}>{b}</strong> <input type="range" min={2} max={15} value={b} onChange={(e) => setB(+e.target.value)} style={{ accentColor: T.blue, verticalAlign: "middle" }} /></label>
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 8 }}>Multiples of {a}:</div>{row(ma, T.slate)}
      <div style={{ fontSize: 13, color: T.muted }}>Multiples of {b}:</div>{row(mb, T.slate)}
      <div style={{ fontFamily: CODE_FONT, fontSize: 14.5, marginTop: 8, color: T.text }}>
        GCD = {g} → LCM = a / GCD * b = {a} / {g} * {b} = <strong style={{ color: T.green }}>{l}</strong>
      </div>
    </div>
  );
}

// ── Fractions: why the lab needs GCD ──
const DECIMALS = [["0.75", 75, 100], ["3.125", 3125, 1000], ["2.5", 25, 10], ["0.36", 36, 100], ["1.6", 16, 10]];
function Fraction() {
  const [i, setI] = useState(1);
  const [s, num, den] = DECIMALS[i];
  const g = gcd(num, den);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {DECIMALS.map((d, j) => <button key={d[0]} onClick={() => setI(j)} style={{ ...pill(i === j, T.blue), fontFamily: CODE_FONT }}>{d[0]}</button>)}
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginTop: 12, fontFamily: CODE_FONT, fontSize: 18 }}>
        <span style={{ fontWeight: 700 }}>{s}</span><span style={{ color: T.muted }}>=</span>
        <span>{num} / {den}</span><span style={{ color: T.muted, fontSize: 13 }}>÷ GCD {g} →</span>
        <span style={{ fontWeight: 700, color: T.green, border: `2px solid ${T.green}`, borderRadius: 8, padding: "2px 10px" }}>{num / g} / {den / g}</span>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 8 }}>{s.split(".")[1].length} digit{s.split(".")[1].length > 1 ? "s" : ""} after the point → put it over {den}, then divide top and bottom by their GCD.</div>
    </div>
  );
}

// ── Exercises ──
const GCD = `public class Main {
    public static void main(String[] args) {
        int a = 48;
        int b = 18;
        int x = a;
        int y = b;
        while (b != 0) {
            int r = a % b;
            a = b;
            b = r;
        }
        System.out.println("GCD of " + x + " and " + y + " is " + a);
    }
}`;

const TRACE = `public class Main {
    public static void main(String[] args) {
        int a = 1071;
        int b = 462;
        while (b != 0) {
            System.out.println(a + " " + b);
            int r = a % b;
            a = b;
            b = r;
        }
        System.out.println("GCD = " + a);
    }
}`;

export const EXERCISES = {
  gcd: {
    id: "gcd", kind: "type", title: "Euclid's GCD",
    task: <>Type the highlighted lines. <code>x</code> and <code>y</code> keep copies, because the loop changes a and b. Then try 1071 and 462, and 35 and 64.</>,
    show: GCD, typeLines: [2, 7, 8, 9, 10], solution: GCD,
    hints: ["Line 2 is the main header: public static void main(String[] args) {", "while (b != 0) {  keeps going until the remainder is 0.", "Inside: int r = a % b;  then a = b;  then b = r;  in that order."],
    tests: [{ expect: "GCD of 48 and 18 is 6" }],
    requires: [{ re: /%/, msg: "Euclid's step uses a % b." }],
  },
  trace: {
    id: "trace", kind: "predict", title: "Predict: GCD(1071, 462)",
    task: <>Each round prints a and b before the step. Write every line the program prints.</>,
    code: TRACE, solution: "1071 462\n462 147\n147 21\nGCD = 21",
    hints: ["1071 % 462 = 147 (462 × 2 = 924, 1071 - 924 = 147).", "462 % 147 = 21, then 147 % 21 = 0, so the loop stops with a = 21."],
  },
  fixGcd: {
    id: "fixGcd", kind: "fix", title: "Bug: GCD(48, 18) = 18?",
    task: <>It should print <code>GCD is 6</code>. javac stops first. Then the answer comes out 18: trace the three lines in the loop for one round.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int a = 48;
        int b = 18;
        while (b =! 0) {
            a = b;
            int r = a % b;
            b = r;
        }
        System.out.println("GCD is " + a);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int a = 48;
        int b = 18;
        while (b != 0) {
            int r = a % b;
            a = b;
            b = r;
        }
        System.out.println("GCD is " + a);
    }
}`,
    hints: ["\"Not equal\" is != (exclamation mark first). =! means \"assign NOT 0\", which Java rejects.", "Round 1: a = b makes a = 18, then 18 % 18 = 0. The remainder must be found BEFORE a changes.", "Order: int r = a % b;  a = b;  b = r;"],
    tests: [{ expect: "GCD is 6" }],
  },
  lcm: {
    id: "lcm", kind: "make", title: "Make: LCM",
    task: <>Find the LCM of 4 and 6 and print <code>LCM of 4 and 6 is 12</code>. The algorithm is in the comments.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int a = 4;
        int b = 6;
        // Step 1: copy a into x and b into y
        // Step 2: while y is not 0, replace (x, y) with (y, x % y)
        // Step 3: now x is the GCD; lcm = a / x * b
        // Step 4: print "LCM of ", a, " and ", b, " is ", lcm
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int a = 4;
        int b = 6;
        // Step 1: copy a into x and b into y
        int x = a;
        int y = b;
        // Step 2: while y is not 0, replace (x, y) with (y, x % y)
        while (y != 0) {
            int r = x % y;
            x = y;
            y = r;
        }
        // Step 3: now x is the GCD; lcm = a / x * b
        int lcm = a / x * b;
        // Step 4: print "LCM of ", a, " and ", b, " is ", lcm
        System.out.println("LCM of " + a + " and " + b + " is " + lcm);
    }
}`,
    hints: ["Step 1: int x = a; int y = b;  (Euclid will change x and y, not a and b.)", "Step 2: while (y != 0) { int r = x % y; x = y; y = r; }", "Step 3: int lcm = a / x * b;  Step 4: println after."],
    tests: [{ expect: "LCM of 4 and 6 is 12" }],
    requires: [{ re: /while\s*\(/, msg: "Step 2 needs Euclid's while loop." }, { re: /%/, msg: "Euclid's step uses %." }],
    forbids: [{ re: /"[^"]*\b12\b[^"]*"/, msg: "Let the program work out 12: print the variable lcm." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "GREATEST COMMON DIVISOR", title: "Is there a faster way than trying every number?",
    blocks: [
      <P>The GCD of two numbers is the biggest number that divides both: GCD(48, 18) = 6. With CT 1.1's plan you could try every number from 18 down. It works, but count the checks as the numbers grow:</P>,
      <WorkCount />,
      <KeyIdea>Two programs can both be right while one does far less work. Choosing the algorithm matters more than typing speed.</KeyIdea>,
    ],
  },
  {
    label: "Euclid's Idea", kicker: "300 BC", title: "Cut squares off a rectangle",
    blocks: [
      <P>Euclid's picture: a 48 × 18 floor. Cut the biggest square you can off one end, then do it again with what is left. When the leftover piece is itself a square, its side is the GCD:</P>,
      <Tiles />,
      <P>Cutting 18-squares off 48 again and again is just <code>48 % 18</code> in one go. So each round becomes: <strong>(a, b) → (b, a % b)</strong>. Step through it:</P>,
      <EuclidStepper />,
      <Note color={T.orange} icon="📜">Algorithm, lab-manual style. Step 1: Read a and b. Step 2: While b ≠ 0, repeat Steps 3 to 5. Step 3: r = a % b. Step 4: a = b. Step 5: b = r. Step 6: Print a as the GCD. Step 7: Stop.</Note>,
      <KeyIdea>The pattern: the same step on a smaller pair until b is 0. The loop always ends, because the remainder is always smaller than b.</KeyIdea>,
      <P>The same rule can be written a second way: as a method that calls itself. That is <strong>recursion</strong>. You will write methods yourself in Module 8; for now, read the two side by side. Lab Experiment 1 uses the recursive form, and its Build it up tab has you type it.</P>,
      <RecursiveGcd />,
      <KeyIdea title="Recursion">A recursive method needs a stopping case (here b == 0: return a) and a call on a smaller problem (gcd(b, a % b)). Without the stopping case it would call itself for ever.</KeyIdea>,
    ],
  },
  {
    label: "LCM", kicker: "LEAST COMMON MULTIPLE", title: "Get LCM for free from GCD",
    blocks: [
      <P>The LCM is the smallest number both divide into: LCM(4, 6) = 12. You could list multiples, or use one line once you have the GCD. Move the sliders; the green box is where both lists meet:</P>,
      <Lcm />,
      <Note color={T.blue} icon="ℹ️">Why <code>a / gcd * b</code> and not <code>a * b / gcd</code>? Same answer, but dividing first keeps the numbers small, so a big a * b cannot overflow an int (Lesson 4.1).</Note>,
      <KeyIdea>Abstraction at work: once GCD is solved, LCM is a reuse, not a new problem.</KeyIdea>,
    ],
  },
  {
    label: "Fractions", kicker: "LAB EXPERIMENT 1", title: "3.125 is really 25/8",
    blocks: [
      <P>Lab Experiment 1 turns a decimal into a fraction. Decompose it: count the digits after the point, put the number over 10, 100 or 1000, then divide top and bottom by their GCD. Pick a decimal:</P>,
      <Fraction />,
      <KeyIdea>Euclid's loop is the key step of Lab Experiment 1. In the lab you will also read the decimal safely and count its digits; the GCD part you already know.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Euclid in Java",
    blocks: [
      <P>Four programs. In the last one the algorithm comes as comments.</P>,
      E.gcd,
      E.trace,
      E.fixGcd,
      E.lcm,
      <KeyIdea>Next: loops inside loops. One loop for the rows, one for what goes in each row, and patterns appear.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Euclid's step turns (a, b) into ...", options: ["(a - 1, b)", "(b, a % b)", "(a % b, a)", "(a / b, b)"], answer: 1, explain: "The new pair is (b, a % b). Repeat until b is 0; then a is the GCD." },
  { q: "GCD(20, 8): which pairs does Euclid visit?", options: ["(20, 8) (8, 4) (4, 0)", "(20, 8) (12, 8) (4, 8)", "(20, 8) (8, 2) (2, 0)", "(20, 8) (4, 8) (4, 0)"], answer: 0, explain: "20 % 8 = 4, then 8 % 4 = 0. The loop stops with a = 4." },
  { q: "GCD(9, 6) = 3. What is LCM(9, 6)?", options: ["54", "3", "18", "15"], answer: 2, explain: "LCM = 9 / 3 * 6 = 18." },
  { q: "Why does the GCD program copy a and b into x and y first?", options: ["Java needs four variables", "The loop changes a and b, so the original numbers would be lost for printing", "It makes the loop faster", "To avoid division by zero"], answer: 1, explain: "After the loop, b is 0 and a is the GCD. To print the original pair you must keep a copy." },
];

export default function UnitCT1_2(props) {
  return (
    <LessonShell {...props} unitId="UnitCT1_2" crumb="THINKING I › LESSON CT 1.2" title="Euclid's Loop: GCD and LCM"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson CT 1.3: Patterns with Nested Loops", text: "A loop inside a loop draws triangles, number staircases and Floyd's triangle, row by row." }} />
  );
}
