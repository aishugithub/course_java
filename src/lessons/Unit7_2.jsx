import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const Box = ({ name, v, col = T.teal }) => (
  <div style={{ flex: "1 1 80px", border: `2px solid ${col}`, borderRadius: 10, padding: "6px 10px", background: tint(col, "0C") }}>
    <div style={{ fontFamily: MONO, fontSize: 11, color: col }}>{name}</div>
    <div style={{ fontFamily: CODE_FONT, fontSize: 18, fontWeight: 700 }}>{v}</div>
  </div>
);

// ── The walk: one loop, sum / max / min live ──
const MARKS = [72, 85, 90, 64, 98];
function Walk() {
  const [k, setK] = useState(0); // rounds finished
  const seen = MARKS.slice(0, k);
  const sum = seen.reduce((a, b) => a + b, 0);
  const max = k ? Math.max(...seen) : MARKS[0], min = k ? Math.min(...seen) : MARKS[0];
  const done = k >= MARKS.length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {MARKS.map((v, i) => (
          <div key={i} style={{ minWidth: 52, textAlign: "center" }}>
            <div style={{ fontFamily: MONO, fontSize: 11, color: i === k - 1 ? T.bronze : "transparent" }}>i ↓</div>
            <div style={{ border: `2px solid ${i === k - 1 ? T.amber : i < k ? T.green : T.border}`, background: i === k - 1 ? tint(T.amber, "22") : i < k ? tint(T.green, "0A") : T.card, borderRadius: 8, padding: "8px 6px", fontFamily: CODE_FONT, fontWeight: 700, fontSize: 16 }}>{v}</div>
            <div style={{ fontFamily: MONO, fontSize: 11, color: T.muted }}>[{i}]</div>
          </div>
        ))}
      </div>
      <pre style={{ fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "10px 0" }}>{`int sum = 0, max = marks[0], min = marks[0];
for (int i = 0; i < marks.length; i++) {
    sum += marks[i];
    if (marks[i] > max) max = marks[i];
    if (marks[i] < min) min = marks[i];
}`}</pre>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Box name="i" v={done ? `${k} (stop: ${k} < 5 is false)` : k ? k - 1 : "–"} col={T.navy} />
        <Box name="sum" v={sum} />
        <Box name="max" v={max} col={T.green} />
        <Box name="min" v={min} col={T.red} />
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <button onClick={() => setK(Math.min(MARKS.length, k + 1))} style={btnStyle(done ? T.muted : T.navy, "#fff", done)} disabled={done}>Next round ▶</button>
        <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
    </div>
  );
}

// ── Average: integer division trap ──
function Average() {
  const [cast, setCast] = useState(false);
  const sum = MARKS.reduce((a, b) => a + b, 0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
        <button onClick={() => setCast(false)} style={{ ...pill(!cast, T.red), fontFamily: CODE_FONT }}>sum / marks.length</button>
        <button onClick={() => setCast(true)} style={{ ...pill(cast, T.green), fontFamily: CODE_FONT }}>(double) sum / marks.length</button>
      </div>
      <div style={{ fontFamily: CODE_FONT, fontSize: 16, lineHeight: 1.9 }}>
        {cast ? <>(double) {sum} / 5 → {sum}.0 / 5 → <strong style={{ color: T.green }}>{sum / 5}</strong></> : <>{sum} / 5 → int / int → <strong style={{ color: T.red }}>{Math.trunc(sum / 5)}</strong></>}
      </div>
      <div style={{ fontSize: 13.5, color: cast ? T.green : T.red }}>{cast ? "The cast turns sum into a double first, so the division keeps the .8." : "Both sides are int, so Java throws away the .8 (Lesson 5.1). Storing it in a double afterwards is too late: you get 81.0."}</div>
    </div>
  );
}

// ── Why start max at marks[0]? ──
function StartValue() {
  const [data, setData] = useState("temps");
  const [zero, setZero] = useState(true);
  const sets = { temps: [-4, -9, -2, -7], marks: [72, 85, 90, 64] };
  const a = sets[data];
  const max = zero ? Math.max(0, ...a) : Math.max(...a);
  const ok = max === Math.max(...a);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        <button onClick={() => setData("temps")} style={pill(data === "temps", T.blue)}>Winter temperatures in Ladakh</button>
        <button onClick={() => setData("marks")} style={pill(data === "marks", T.blue)}>Exam marks</button>
      </div>
      <div style={{ fontFamily: CODE_FONT, fontSize: 15, marginBottom: 8 }}>{`{${a.join(", ")}}`}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setZero(true)} style={{ ...pill(zero, T.red), fontFamily: CODE_FONT }}>int max = 0;</button>
        <button onClick={() => setZero(false)} style={{ ...pill(!zero, T.green), fontFamily: CODE_FONT }}>int max = a[0];</button>
      </div>
      <div style={{ fontSize: 15, marginTop: 10, color: ok ? T.green : T.red }}>
        Largest found: <strong style={{ fontFamily: CODE_FONT }}>{max}</strong> {ok ? "✓" : `✗ (0 isn't even in the array! The real answer is ${Math.max(...a)}.)`}
      </div>
    </div>
  );
}

// ── for-each ──
function ForEach() {
  const [each, setEach] = useState(true);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
        <button onClick={() => setEach(false)} style={pill(!each, T.navy)}>Index loop</button>
        <button onClick={() => setEach(true)} style={pill(each, T.blue)}>for-each loop</button>
      </div>
      <CodeBlock code={each ? `for (int m : marks) {\n    sum += m;\n}\n// read it as: "for each int m in marks"` : `for (int i = 0; i < marks.length; i++) {\n    sum += marks[i];\n}`} />
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 6 }}>
        {each ? "No index, no .length, no chance of an off-by-one. But m is a COPY of each value: m = 0 would not change the array, and you can't tell which box you're on." : "You control i: use it when you need the position (topper's roll number) or want to change boxes (marks[i] += 5)."}
      </div>
    </div>
  );
}

// ── Exercises ──
const SUMAVG = `public class Main {
    public static void main(String[] args) {
        int[] marks = {72, 85, 90, 64, 98};
        int sum = 0;
        for (int i = 0; i < marks.length; i++) {
            sum += marks[i];
        }
        double avg = (double) sum / marks.length;
        System.out.println("Sum: " + sum);
        System.out.println("Average: " + avg);
    }
}`;

const PRED = `public class Main {
    public static void main(String[] args) {
        int[] a = {3, 8, 1};
        for (int x : a) {
            x = x * 10;
        }
        for (int i = 0; i < a.length; i++) {
            a[i] = a[i] + i;
        }
        for (int x : a) {
            System.out.print(x + " ");
        }
        System.out.println();
    }
}`;

export const EXERCISES = {
  sumAvg: {
    id: "sumAvg", kind: "type", title: "Sum and average",
    task: <><strong>The question:</strong> find the sum and the average of five marks kept in an array (the question-bank program). Once it runs, delete <code>(double)</code> and see what happens to the average.</>,
    show: SUMAVG, typeLines: [2, 5, 6, 8], solution: SUMAVG,
    hints: ["Loop condition: i < marks.length (not <=).", "double avg = (double) sum / marks.length;"],
    tests: [{ expect: "Sum: 409\nAverage: 81.8" }],
    requires: [{ re: /marks\.length/, msg: "Use marks.length, not 5." }, { re: /\(\s*double\s*\)/, msg: "Cast sum to double before dividing." }],
  },
  pred: {
    id: "pred", kind: "predict", title: "Predict: copy or box?",
    task: <><strong>The question:</strong> one loop multiplies each value by 10, the next adds its index to it, and the last prints the array. What does it print? Only one of the first two loops really changes the array.</>,
    code: PRED, solution: "3 9 3",
    hints: ["In a for-each, x is a copy. x = x * 10 changes the copy only.", "The index loop adds i: 3 + 0, 8 + 1, 1 + 2."],
  },
  fixMin: {
    id: "fixMin", kind: "fix", title: "Bug: the coldest day",
    task: <><strong>The question:</strong> find the lowest temperature of the week in an array. It should print <code>Coldest: 28</code>. First it crashes. Then it prints 0. Two bugs, two lines.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int[] temps = {31, 28, 35, 29, 33};
        int min = 0;
        for (int i = 0; i <= temps.length; i++) {
            if (temps[i] < min) {
                min = temps[i];
            }
        }
        System.out.println("Coldest: " + min);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int[] temps = {31, 28, 35, 29, 33};
        int min = temps[0];
        for (int i = 0; i < temps.length; i++) {
            if (temps[i] < min) {
                min = temps[i];
            }
        }
        System.out.println("Coldest: " + min);
    }
}`,
    hints: ["ArrayIndexOutOfBoundsException: Index 5. The last valid index is 4, so the test must be i < temps.length.", "No temperature is below 0, so min stays 0. Start min at a real value: temps[0]."],
    tests: [{ expect: "Coldest: 28" }],
    forbids: [{ re: /"Coldest: 28"/, msg: "Print min, not the typed number." }],
  },
  topOver: {
    id: "topOver", kind: "make", title: "Make: the best over",
    task: <><strong>The question:</strong> find the highest score in an array of runs per over, and the over in which it first came. Use <code>int[] runs = {"{"}45, 12, 78, 33, 78, 9{"}"};</code> (OK, it's a T20 batting party). Print <code>Highest: 78 in over 3</code> (overs count from 1, indexes from 0).</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int[] runs = {45, 12, 78, 33, 78, 9};
        int max = runs[0];
        int pos = 0;
        // loop, remember the value AND where it was
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int[] runs = {45, 12, 78, 33, 78, 9};
        int max = runs[0];
        int pos = 0;
        for (int i = 1; i < runs.length; i++) {
            if (runs[i] > max) {
                max = runs[i];
                pos = i;
            }
        }
        System.out.println("Highest: " + max + " in over " + (pos + 1));
    }
}`,
    hints: ["An index loop: for (int i = 1; i < runs.length; i++) — you need i.", "if (runs[i] > max) { max = runs[i]; pos = i; }", "Use > not >=, or the SECOND 78 (over 5) wins. Print pos + 1 in brackets."],
    tests: [{ expect: "Highest: 78 in over 3" }],
    requires: [{ re: /runs\.length/, msg: "Loop up to runs.length." }],
    forbids: [{ re: /"Highest: 78|in over 3"/, msg: "Print the variables, not typed numbers." }],
  },
  passCount: {
    id: "passCount", kind: "make", title: "Make: how many passed?",
    task: <><strong>The question:</strong> count how many students passed (40 or more) in an array of marks. With <code>int[] marks = {"{"}35, 82, 40, 19, 67, 90{"}"};</code>, use a <strong>for-each</strong> loop to count them. Print <code>Passed: 4 of 6</code>, with 6 coming from <code>marks.length</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int[] marks = {35, 82, 40, 19, 67, 90};
        int passed = 0;
        // for-each over marks
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int[] marks = {35, 82, 40, 19, 67, 90};
        int passed = 0;
        for (int m : marks) {
            if (m >= 40) {
                passed++;
            }
        }
        System.out.println("Passed: " + passed + " of " + marks.length);
    }
}`,
    hints: ["for (int m : marks) {", "if (m >= 40) passed++;", "\"Passed: \" + passed + \" of \" + marks.length"],
    tests: [{ expect: "Passed: 4 of 6" }],
    requires: [{ re: /for\s*\(\s*int\s+\w+\s*:\s*marks\s*\)/, msg: "Use a for-each loop: for (int m : marks)." }, { re: /marks\.length/, msg: "Take the 6 from marks.length." }],
    forbids: [{ re: /"Passed: 4/, msg: "Print the counter, not a typed number." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Walk", kicker: "ONE LOOP, EVERY BOX", title: "Sum, max and min in one pass",
    blocks: [
      <P>The index <code>i</code> walks from 0 to <code>length − 1</code>. Each round looks at one box and updates three answers at once:</P>,
      <Walk />,
      <KeyIdea>The array loop: <code>for (int i = 0; i &lt; a.length; i++)</code>. Start at 0, stop <strong>before</strong> length, and use <code>a[i]</code> inside.</KeyIdea>,
    ],
  },
  {
    label: "Average", kicker: "CASTING AGAIN", title: "409 / 5 is not 81",
    blocks: [
      <P>Average = sum ÷ count. Easy, except for the trap from Lessons 4.2 and 5.1:</P>,
      <Average />,
      <KeyIdea>Cast <strong>before</strong> you divide: <code>(double) sum / a.length</code>. Then the division itself is done in double.</KeyIdea>,
    ],
  },
  {
    label: "Largest", kicker: "GOTCHA", title: "Where should max start?",
    blocks: [
      <P>Many students start <code>max</code> at 0. It works for marks… try the temperatures:</P>,
      <StartValue />,
      <Note color={T.orange} icon="🔁">C vs Java: in C you pass the length around separately (<code>findMax(arr, n)</code>) because a C array doesn't know its own size. A Java array carries <code>.length</code> with it everywhere.</Note>,
      <KeyIdea>Start the best-so-far at a value that's <strong>really in the array</strong>: <code>max = a[0]</code>, then loop from index 1.</KeyIdea>,
    ],
  },
  {
    label: "for-each", kicker: "SHORTER LOOP", title: "for (int m : marks)",
    blocks: [
      <P>When you only need to <strong>read</strong> every value, Java has a shorter loop with no index at all:</P>,
      <ForEach />,
      <KeyIdea>for-each to <strong>read</strong> values; index loop when you need the <strong>position</strong> or want to <strong>change</strong> the boxes.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "The QB 1-D programs",
    blocks: [
      <P>Sum, average, largest and smallest: the question bank's array programs, plus two twists.</P>,
      E.sumAvg,
      E.pred,
      E.fixMin,
      E.topOver,
      E.passCount,
      <KeyIdea>Reading is done. Next: <strong>rearranging</strong> the boxes: search, reverse and sort, in Lesson 7.3.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which loop header visits every box of a exactly once?", options: ["for (int i = 1; i <= a.length; i++)", "for (int i = 0; i <= a.length; i++)", "for (int i = 0; i < a.length; i++)", "for (int i = 0; i < a.length - 1; i++)"], answer: 2, explain: "Indexes are 0 to length − 1: start at 0, stop before length." },
  { q: "int sum = 409; double avg = sum / 5; What is avg?", options: ["81.8", "81.0", "82.0", "Compile error"], answer: 1, explain: "sum / 5 is int / int = 81 first; then it's stored as 81.0. Cast before dividing." },
  { q: "Why start max at a[0] rather than 0?", options: ["0 is not allowed", "If every value is negative, 0 would wrongly win", "It runs faster", "a[0] is always the largest"], answer: 1, explain: "The starting value must be a real element, or a value that isn't in the array can win." },
  { q: "In for (int m : marks) { m = 0; } what happens to marks?", options: ["Every box becomes 0", "Nothing: m is a copy of each value", "Compile error", "Only the first box becomes 0"], answer: 1, explain: "The for-each variable gets a copy of each value. To change boxes, use marks[i] = 0 in an index loop." },
];

export default function Unit7_2(props) {
  return (
    <LessonShell {...props} unitId="Unit7_2" crumb="MODULE 7 › LESSON 7.2" title="Walking the Row: Sum, Average, Largest"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 7.3 — Search, Reverse, Sort", text: "Find a roll number, flip the row end to end, and watch the big numbers bubble to the top." }} />
  );
}
