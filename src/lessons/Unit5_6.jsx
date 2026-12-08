import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── The Mission ──
const NEEDS = [
  ["Cost of 2 dosas and 3 coffees", "*  and  +", "Lesson 5.1", T.blue],
  ["5% GST in whole rupees", "* then / (int division)", "Lessons 5.1, 5.5", T.blue],
  ["Is the bill at least ₹200, and are you a student?", ">=  and  &&", "Lesson 5.3", T.green],
  ["10% off if so, otherwise nothing", "? :", "Lesson 5.4", T.purple],
  ["Take the discount off the total", "-=", "Lesson 5.2", T.teal],
  ["Each friend's share, and the coins left over", "/  and  %", "Lesson 5.1", T.orange],
];

function Mission() {
  const [tick, setTick] = useState({});
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ border: `1.5px solid ${T.amber}`, background: tint(T.amber, "12"), borderRadius: 12, padding: "10px 14px", fontSize: 14.5, marginBottom: 10, color: T.slate, lineHeight: 1.6 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>THE MISSION</span><br />
        The college canteen wants a billing program. It adds up the order, adds 5% GST, gives students 10% off bills of ₹200 or more, and splits the payable amount fairly between friends, saying how many rupees are left over.
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        {NEEDS.map(([need, tool, where, col], i) => (
          <label key={i} style={{ display: "flex", alignItems: "center", gap: 10, border: `1px solid ${tick[i] ? T.green : T.border}`, borderRadius: 10, background: T.card, padding: "8px 12px", cursor: "pointer", flexWrap: "wrap" }}>
            <input type="checkbox" checked={!!tick[i]} onChange={() => setTick({ ...tick, [i]: !tick[i] })} style={{ accentColor: T.green, width: 17, height: 17 }} />
            <span style={{ flex: "1 1 220px", fontSize: 14.5 }}>{need}</span>
            {tick[i] ? <><span style={{ fontFamily: CODE_FONT, fontSize: 13.5, color: col, fontWeight: 700 }}>{tool}</span><span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>{where}</span></>
              : <span style={{ fontSize: 12.5, color: T.muted }}>which operator? tick to check</span>}
          </label>
        ))}
      </div>
    </div>
  );
}

// ── Build in steps ──
const V = [
  { t: "v1: the order", note: "Start with arithmetic only: multiply each price by its quantity, add them up.", code: `int dosa = 60;
int coffee = 25;
int subtotal = dosa * 2 + coffee * 3;
System.out.println("Subtotal: " + subtotal);` },
  { t: "v2: add GST", note: "Multiply before dividing, or int division eats the GST (5 / 100 is 0). Precedence does the rest.", code: `int dosa = 60;
int coffee = 25;
int subtotal = dosa * 2 + coffee * 3;
int gst = subtotal * 5 / 100;
int total = subtotal + gst;
System.out.println("Subtotal: " + subtotal);
System.out.println("GST: " + gst);
System.out.println("Total: " + total);` },
  { t: "v3: discount and split", note: "A boolean asks the question, the ternary picks the discount, -= takes it off, and / with % shares the bill.", code: `int dosa = 60;
int coffee = 25;
int friends = 3;
boolean student = true;

int subtotal = dosa * 2 + coffee * 3;
int gst = subtotal * 5 / 100;
int total = subtotal + gst;

boolean eligible = student && total >= 200;
int discount = eligible ? total / 10 : 0;
total -= discount;

System.out.println("Total: " + total);
System.out.println("Discount: " + discount);
System.out.println("Each pays: " + total / friends);
System.out.println("Left over: " + total % friends);` },
];

function Steps() {
  const [i, setI] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {V.map((v, k) => <button key={k} onClick={() => setI(k)} style={pill(i === k, T.blue)}>{v.t}</button>)}
      </div>
      <Note color={T.blue} icon="➕">{V[i].note}</Note>
      <div style={{ marginTop: 10 }}><CodeBlock title={`inside main (${V[i].t})`} code={V[i].code} /></div>
    </div>
  );
}

// ── Play it: live canteen bill ──
function Canteen() {
  const [dq, setDq] = useState(2);
  const [cq, setCq] = useState(3);
  const [fr, setFr] = useState(3);
  const [student, setStudent] = useState(true);
  const sub = 60 * dq + 25 * cq;
  const gst = Math.trunc((sub * 5) / 100);
  const tot = sub + gst;
  const elig = student && tot >= 200;
  const disc = elig ? Math.trunc(tot / 10) : 0;
  const pay = tot - disc;
  const sl = (label, v, set, lo, hi) => (
    <label style={{ fontSize: 13.5, color: T.slate }}>{label}: <strong style={{ color: T.navy }}>{v}</strong>
      <input type="range" min={lo} max={hi} value={v} onChange={(e) => set(+e.target.value)} style={{ display: "block", width: 200, accentColor: T.blue }} />
    </label>
  );
  return (
    <div style={{ margin: "6px 0 10px", display: "grid", gridTemplateColumns: "minmax(230px, 1fr) minmax(260px, 1fr)", gap: 16 }}>
      <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
        {sl("🥞 dosas (₹60)", dq, setDq, 0, 6)}
        {sl("☕ coffees (₹25)", cq, setCq, 0, 8)}
        {sl("👥 friends", fr, setFr, 1, 6)}
        <button onClick={() => setStudent(!student)} style={{ ...pill(student, T.green), width: "fit-content" }}>boolean student = {String(student)};</button>
      </div>
      <div>
        <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13.5, borderRadius: 10, padding: "12px 14px", whiteSpace: "pre", lineHeight: 1.7, overflowX: "auto" }}>
          {`Subtotal: ${sub}\nGST: ${gst}\n`}
          <span style={{ color: elig ? "#9BE3BC" : T.termText }}>{`Discount: ${disc}\n`}</span>
          {`Total: ${pay}\nEach pays: ${Math.trunc(pay / fr)}\nLeft over: ${pay % fr}`}
        </div>
        <div style={{ fontSize: 12.5, color: T.muted, marginTop: 8, lineHeight: 1.6 }}>
          eligible = student && {tot} &gt;= 200 → <strong style={{ color: elig ? T.green : T.red }}>{String(elig)}</strong>. Try: 1 dosa + 1 coffee (too small for a discount), then switch student off.
        </div>
      </div>
    </div>
  );
}

// ── Exercises ──
const V2 = `public class Main {
    public static void main(String[] args) {
        int dosa = 60;
        int coffee = 25;
        int subtotal = dosa * 2 + coffee * 3;
        int gst = subtotal * 5 / 100;
        int total = subtotal + gst;
        System.out.println("Subtotal: " + subtotal);
        System.out.println("GST: " + gst);
        System.out.println("Total: " + total);
    }
}`;

export const EXERCISES = {
  v2: {
    id: "v2", kind: "type", title: "Version 2: subtotal and GST",
    task: <>Type it and press ▶ Run. 2 dosas and 3 coffees come to 195; 5% of that, in whole rupees, is 9.</>,
    show: V2, typeLines: [2, 5, 6, 7], solution: V2,
    hints: ["subtotal = dosa * 2 + coffee * 3: the * are done before the +.", "gst = subtotal * 5 / 100: multiply first (975), then divide (9)."],
    tests: [{ expect: "Subtotal: 195\nGST: 9\nTotal: 204" }],
    requires: [{ re: /subtotal\s*\*\s*5\s*\/\s*100/, msg: "Work out GST as subtotal * 5 / 100." }],
  },
  fix3: {
    id: "fix3", kind: "fix", title: "Version 3: four bugs",
    task: <>With 2 dosas, 3 coffees, a student and 3 friends, the bill should print <code>Total: 184</code>, <code>Discount: 20</code>, <code>Each pays: 61</code>, <code>Left over: 1</code>. javac rejects two lines, and two more give wrong numbers.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int dosa = 60;
        int coffee = 25;
        int friends = 3;
        boolean student = true;

        int subtotal = dosa * 2 + coffee * 3;
        int gst = 5 / 100 * subtotal;
        int total = subtotal + gst;

        boolean eligible = student & total => 200;
        int discount = eligible ? total / 10 0;
        total -= discount;

        System.out.println("Total: " + total);
        System.out.println("Discount: " + discount);
        System.out.println("Each pays: " + total / friends);
        System.out.println("Left over: " + total / friends);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int dosa = 60;
        int coffee = 25;
        int friends = 3;
        boolean student = true;

        int subtotal = dosa * 2 + coffee * 3;
        int gst = subtotal * 5 / 100;
        int total = subtotal + gst;

        boolean eligible = student && total >= 200;
        int discount = eligible ? total / 10 : 0;
        total -= discount;

        System.out.println("Total: " + total);
        System.out.println("Discount: " + discount);
        System.out.println("Each pays: " + total / friends);
        System.out.println("Left over: " + total % friends);
    }
}`,
    hints: ["=> is not a Java operator: \"at least\" is >=. Use && for a boolean AND.", "The ternary is missing its colon: eligible ? total / 10 : 0", "5 / 100 is 0 in int division. Multiply first: subtotal * 5 / 100.", "Left over is a remainder: %."],
    tests: [{ expect: "Total: 184\nDiscount: 20\nEach pays: 61\nLeft over: 1" }],
    forbids: [{ re: /5\s*\/\s*100\s*\*/, msg: "5 / 100 is 0 with ints: multiply before you divide." }],
  },
  own: {
    id: "own", kind: "make", title: "Make: your own canteen",
    task: <>Write your own bill with <strong>three</strong> menu items (your prices and quantities), 5% GST, a student discount using a <code>boolean</code> with <code>&&</code> and a ternary <code>? :</code>, and a split between friends with <code>/</code> and <code>%</code>. Print at least the total, the discount, each share and the left over.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        // three items with prices, friends, student

        // subtotal, gst, total

        // eligible, discount, total -= discount

        // print total, discount, share, left over
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int idli = 30;
        int vada = 15;
        int tea = 12;
        int friends = 4;
        boolean student = true;

        int subtotal = idli * 4 + vada * 4 + tea * 4;
        int gst = subtotal * 5 / 100;
        int total = subtotal + gst;

        boolean eligible = student && total >= 200;
        int discount = eligible ? total / 10 : 0;
        total -= discount;

        System.out.println("Total: " + total);
        System.out.println("Discount: " + discount);
        System.out.println("Each pays: " + total / friends);
        System.out.println("Left over: " + total % friends);
    }
}`,
    hints: ["Copy the shape of v3: three prices, then subtotal = a * qa + b * qb + c * qc;", "boolean eligible = student && total >= 200;  int discount = eligible ? total / 10 : 0;", "Share: total / friends. Left over: total % friends."],
    requires: [
      { re: /boolean\s+\w+\s*=[^;]*&&/, msg: "Store the discount rule in a boolean that uses &&." },
      { re: /\?[^;]*:/, msg: "Pick the discount with a ternary: eligible ? … : 0" },
      { re: /\/\s*100/, msg: "Work out 5% GST with * 5 / 100." },
      { re: /-=/, msg: "Take the discount off with -=." },
      { re: /%\s*\w+/, msg: "Use % for the left-over rupees." },
      { re: /\w+\s*\*\s*\w+\s*\+\s*\w+\s*\*\s*\w+\s*\+\s*\w+\s*\*\s*\w+/, msg: "Add up three items in one line: a * qa + b * qb + c * qc" },
    ],
    tests: [{ check: (out) => {
      const l = out.replace(/\r/g, "").split("\n").map((s) => s.trim()).filter(Boolean);
      if (l.length < 4) return "Print at least four lines: total, discount, each share and left over.";
      if (!/\d/.test(out)) return "Print the numbers your program works out.";
      return null;
    } }],
    success: "Every operator type from Module 5, in one bill. Module 5 done!",
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "CAPSTONE", title: "The canteen bill",
    blocks: [
      <P>Everything from Module 5 in one program. Plan first: which operator does each part need? Think, then tick to check.</P>,
      <Mission />,
      <KeyIdea>Before you code, turn each sentence of the problem into one operator. "At least" is <code>&gt;=</code>, "and" is <code>&&</code>, "left over" is <code>%</code>.</KeyIdea>,
    ],
  },
  {
    label: "Build in Steps", kicker: "ONE IDEA AT A TIME", title: "Three versions",
    blocks: [
      <P>Each version adds one idea to the one before:</P>,
      <Steps />,
      <KeyIdea>v1 <strong>computes</strong>, v2 respects <strong>precedence</strong>, v3 <strong>asks a question</strong> and <strong>chooses</strong>.</KeyIdea>,
    ],
  },
  {
    label: "Play It", kicker: "THE FINISHED PROGRAM", title: "Run the canteen",
    blocks: [
      <P>The v3 program, live. Change the order and watch every line of output follow the operators:</P>,
      <Canteen />,
      <Note color={T.purple} icon="💡">The discount appears only when both sides of <code>&&</code> are true. Drop below ₹200 or switch <code>student</code> off and the ternary picks 0.</Note>,
      <KeyIdea>One program, every operator family: arithmetic, assignment, relational, logical, ternary. Precedence makes the GST line work without brackets.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Build it yourself",
    blocks: [
      <P>Three programs: type v2, fix v3, then make your own.</P>,
      E.v2,
      E.fix3,
      E.own,
      <Note color={T.blue} icon="🚀">Challenge upgrades: round each share <em>up</em> so nobody is short, with <code>(total + friends - 1) / friends</code>; or give 15% off instead when the bill is over ₹500, with a nested ternary.</Note>,
      <KeyIdea>Your program can compute and choose a value. Module 6 lets it choose whole blocks of code with <code>if</code> and <code>switch</code>, and repeat them with loops.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "subtotal = 195. What is subtotal * 5 / 100 in int arithmetic?", options: ["9.75", "9", "10", "0"], answer: 1, explain: "195 * 5 = 975, then 975 / 100 = 9 (the .75 is chopped)." },
  { q: "Why does 5 / 100 * subtotal give 0?", options: ["Precedence puts * first", "5 / 100 is int division, so it is 0 before the multiply", "GST cannot be an int", "subtotal is 0"], answer: 1, explain: "/ and * share a level and go left to right, so 5 / 100 runs first, and with ints it is 0." },
  { q: "student = true, total = 190. What is student && total >= 200?", options: ["true", "false", "190", "Compile error"], answer: 1, explain: ">= runs before &&: 190 >= 200 is false, and true && false is false." },
  { q: "total = 184, friends = 3. Each share and the left over are…", options: ["61 and 1", "61.33 and 0", "62 and 2", "61 and 0"], answer: 0, explain: "184 / 3 = 61 (whole rupees), 184 % 3 = 1 rupee left over." },
];

export default function Unit5_6(props) {
  return (
    <LessonShell {...props} unitId="Unit5_6" crumb="MODULE 5 › LESSON 5.6" title="Capstone: The Canteen Bill"
      sections={sections} quiz={quiz}
      next={{ title: "Module 5 Theory Corner", text: "\"List and explain the various types of operators with an example\": the exam answer, part by part." }} />
  );
}
