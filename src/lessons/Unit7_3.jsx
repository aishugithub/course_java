import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const Row = ({ a, mark = {}, labels = {} }) => (
  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
    {a.map((v, i) => {
      const col = mark[i];
      return (
        <div key={i} style={{ minWidth: 50, textAlign: "center" }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, height: 15 }}>{labels[i] || ""}</div>
          <div style={{ border: `2px solid ${col || T.border}`, background: col ? tint(col, "18") : T.card, borderRadius: 8, padding: "8px 6px", fontFamily: CODE_FONT, fontWeight: 700, fontSize: 16, transition: "all .25s" }}>{v}</div>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.muted }}>[{i}]</div>
        </div>
      );
    })}
  </div>
);

// ── Linear search with break ──
const ROLLS = [101, 105, 112, 118, 123, 130];
function Search() {
  const [key, setKey] = useState(118);
  const [k, setK] = useState(0);
  const idx = ROLLS.indexOf(key);
  const stop = idx >= 0 ? idx + 1 : ROLLS.length;
  const done = k >= stop;
  const mark = {};
  for (let i = 0; i < k; i++) mark[i] = i === idx ? T.green : T.red;
  const pick = (v) => { setKey(v); setK(0); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 10 }}>
        <span style={{ fontSize: 14, color: T.slate }}>Look for roll number:</span>
        {[101, 118, 130, 115].map((v) => <button key={v} onClick={() => pick(v)} style={{ ...pill(key === v, T.blue), fontFamily: CODE_FONT }}>{v}</button>)}
      </div>
      <Row a={ROLLS} mark={mark} labels={k && !done ? { [k - 1]: "i" } : {}} />
      <div style={{ fontFamily: CODE_FONT, fontSize: 14, margin: "10px 0", minHeight: 22, color: done ? (idx >= 0 ? T.green : T.red) : T.slate }}>
        {k === 0 ? "pos = -1;  (-1 means \"not found yet\")"
          : !done ? `rolls[${k - 1}] == ${key}?  ${ROLLS[k - 1]} ≠ ${key}, keep going`
          : idx >= 0 ? `rolls[${idx}] == ${key}!  pos = ${idx}; break;  →  found after ${k} checks, ${ROLLS.length - k} boxes never looked at`
          : `Loop ended, pos is still -1  →  ${key} not found (all ${ROLLS.length} boxes checked)`}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setK(Math.min(stop, k + 1))} style={btnStyle(done ? T.muted : T.navy, "#fff", done)} disabled={done}>Check next box ▶</button>
        <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
    </div>
  );
}

// ── Reverse: two ends meet in the middle ──
const START = [10, 20, 30, 40, 50, 60];
function Reverse() {
  const [k, setK] = useState(0);
  const a = [...START];
  for (let s = 0; s < k; s++) { const t = a[s]; a[s] = a[a.length - 1 - s]; a[a.length - 1 - s] = t; }
  const half = Math.floor(START.length / 2);
  const done = k >= half;
  const i = k, j = START.length - 1 - k;
  const mark = {};
  for (let s = 0; s < k; s++) { mark[s] = T.green; mark[START.length - 1 - s] = T.green; }
  if (!done) { mark[i] = T.amber; mark[j] = T.amber; }
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <Row a={a} mark={mark} labels={done ? {} : { [i]: "i", [j]: "j" }} />
      <div style={{ fontFamily: CODE_FONT, fontSize: 14, margin: "10px 0", minHeight: 22 }}>
        {done ? <span style={{ color: T.green }}>i ({i}) is not &lt; j ({j}): stop. {half} swaps reversed {START.length} boxes.</span>
          : <>temp = a[{i}]; a[{i}] = a[{j}]; a[{j}] = temp;  → swap {a[i]} and {a[j]}</>}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setK(Math.min(half, k + 1))} style={btnStyle(done ? T.muted : T.navy, "#fff", done)} disabled={done}>Swap ▶</button>
        <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
    </div>
  );
}

// ── Swap without temp: the classic bug ──
function Swap() {
  const [temp, setTemp] = useState(false);
  const steps = temp
    ? [["temp = a;", 7, 3, 7], ["a = b;", 3, 3, 7], ["b = temp;", 3, 7, 7]]
    : [["a = b;", 3, 3, null], ["b = a;", 3, 3, null]];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
        <button onClick={() => setTemp(false)} style={pill(!temp, T.red)}>Swap directly</button>
        <button onClick={() => setTemp(true)} style={pill(temp, T.green)}>Swap with temp</button>
      </div>
      <div style={{ fontFamily: CODE_FONT, fontSize: 14 }}>start: a = 7, b = 3</div>
      {steps.map(([l, a, b, t]) => (
        <div key={l} style={{ fontFamily: CODE_FONT, fontSize: 14, marginTop: 4 }}>{l.padEnd(11, " ")} → a = {a}, b = {b}{t !== null ? `, temp = ${t}` : ""}</div>
      ))}
      <div style={{ fontSize: 13.5, marginTop: 6, color: temp ? T.green : T.red }}>{temp ? "Swapped: 3 and 7. temp held the 7 safe while a was overwritten." : "Both are 3! a = b destroyed the 7 before b could get it."}</div>
    </div>
  );
}

// ── Bubble sort, one comparison at a time ──
const UNSORTED = [64, 34, 25, 12, 90];
function bubbleSteps(src) {
  const a = [...src], out = [];
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      const sw = a[j] > a[j + 1];
      out.push({ a: [...a], i, j, sw });
      if (sw) { const t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
    }
  }
  out.push({ a: [...a], done: true });
  return out;
}
const BSTEPS = bubbleSteps(UNSORTED);
function Bubble() {
  const [k, setK] = useState(0);
  const s = BSTEPS[k];
  const mark = {};
  const settled = s.done ? s.a.length : s.i;
  for (let x = 0; x < settled; x++) mark[s.a.length - 1 - x] = T.green;
  if (!s.done) { mark[s.j] = s.sw ? T.red : T.blue; mark[s.j + 1] = s.sw ? T.red : T.blue; }
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <Row a={s.a} mark={mark} labels={s.done ? {} : { [s.j]: "j", [s.j + 1]: "j+1" }} />
      <div style={{ fontFamily: CODE_FONT, fontSize: 14, margin: "10px 0", minHeight: 22 }}>
        {s.done ? <span style={{ color: T.green }}>Sorted in {BSTEPS.length - 1} comparisons.</span>
          : <>Pass {s.i + 1}: is {s.a[s.j]} &gt; {s.a[s.j + 1]}? <strong style={{ color: s.sw ? T.red : T.blue }}>{s.sw ? "yes → swap" : "no → leave"}</strong></>}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button onClick={() => setK(Math.max(0, k - 1))} style={btnStyle(T.card, T.navy)}>◀</button>
        <button onClick={() => setK(Math.min(BSTEPS.length - 1, k + 1))} style={btnStyle(s.done ? T.muted : T.navy, "#fff", s.done)} disabled={s.done}>Compare ▶</button>
        <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>Reset</button>
        <span style={{ alignSelf: "center", fontSize: 13, color: T.muted }}>Green boxes have bubbled into their final place.</span>
      </div>
      <pre style={{ fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", marginTop: 10 }}>{`for (int i = 0; i < n - 1; i++) {          // passes
    for (int j = 0; j < n - 1 - i; j++) {  // the last i are already settled
        if (a[j] > a[j + 1]) {
            int temp = a[j];
            a[j] = a[j + 1];
            a[j + 1] = temp;
        }
    }
}`}</pre>
    </div>
  );
}

// ── Exercises ──
const REV = `public class Main {
    public static void main(String[] args) {
        int[] a = {10, 20, 30, 40, 50};
        int i = 0, j = a.length - 1;
        while (i < j) {
            int temp = a[i];
            a[i] = a[j];
            a[j] = temp;
            i++;
            j--;
        }
        for (int x : a) {
            System.out.print(x + " ");
        }
        System.out.println();
    }
}`;

const PRED = `public class Main {
    public static void main(String[] args) {
        int[] a = {4, 9};
        a[0] = a[1];
        a[1] = a[0];
        System.out.println(a[0] + " " + a[1]);
        int[] b = {5, 1, 3};
        for (int j = 0; j < b.length - 1; j++) {
            if (b[j] > b[j + 1]) {
                int t = b[j];
                b[j] = b[j + 1];
                b[j + 1] = t;
            }
        }
        System.out.println(b[0] + " " + b[1] + " " + b[2]);
    }
}`;

export const EXERCISES = {
  search: {
    id: "search", kind: "make", title: "Make: find a roll number",
    task: <><strong>The question:</strong> search an array of roll numbers for one roll number and say where it is (linear search). With <code>int[] rolls = {"{"}101, 105, 112, 118, 123{"}"};</code> and <code>int key = 112;</code>, search with a loop and <code>break</code> (Lesson 6.5). Print <code>112 found at position 3</code> (positions count from 1), or <code>112 not found</code> if it isn't there.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int[] rolls = {101, 105, 112, 118, 123};
        int key = 112;
        int pos = -1;
        // search, then print
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int[] rolls = {101, 105, 112, 118, 123};
        int key = 112;
        int pos = -1;
        for (int i = 0; i < rolls.length; i++) {
            if (rolls[i] == key) {
                pos = i;
                break;
            }
        }
        if (pos == -1) {
            System.out.println(key + " not found");
        } else {
            System.out.println(key + " found at position " + (pos + 1));
        }
    }
}`,
    hints: ["for (int i = 0; i < rolls.length; i++) { if (rolls[i] == key) { pos = i; break; } }", "After the loop: if (pos == -1) → not found.", "Print key, and pos + 1 in brackets."],
    tests: [{ expect: "112 found at position 3" }],
    requires: [{ re: /\bbreak\s*;/, msg: "Stop searching with break once found." }, { re: /not found/, msg: "Also handle the \"not found\" case." }],
    forbids: [{ re: /"112|position 3"/, msg: "Print the variables, not typed numbers." }],
  },
  rev: {
    id: "rev", kind: "type", title: "Reverse in place",
    task: <><strong>The question:</strong> reverse an array in place, so that the array itself is turned round, not just printed backwards (the question-bank program), then print it.</>,
    show: REV, typeLines: [6, 7, 8, 12, 13], solution: REV,
    hints: ["i starts at 0, j at a.length - 1; loop while (i < j).", "Three-line swap with temp, then i++ and j--."],
    tests: [{ expect: "50 40 30 20 10" }],
    requires: [{ re: /temp/, msg: "Swap with a temp variable." }],
  },
  pred: {
    id: "pred", kind: "predict", title: "Predict: a bad swap and one pass",
    task: <><strong>The question:</strong> the program first tries to swap two values without a <code>temp</code>, then does ONE pass of bubble sort (not the whole sort). What do the two lines print?</>,
    code: PRED, solution: "9 9\n1 3 5",
    hints: ["a[0] = a[1] makes both 9; the 4 is gone.", "One pass: 5 > 1 swap → 1 5 3; 5 > 3 swap → 1 3 5."],
  },
  fixSort: {
    id: "fixSort", kind: "fix", title: "Bug: bubble sort",
    task: <><strong>The question:</strong> sort five numbers into ascending order with bubble sort and print them. It should print <code>12 25 34 64 90</code>. It crashes first, then gives wrong numbers. Fix the inner loop's limit and the swap.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int[] a = {64, 34, 25, 12, 90};
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i; j++) {
                if (a[j] > a[j + 1]) {
                    a[j] = a[j + 1];
                    a[j + 1] = a[j];
                }
            }
        }
        for (int x : a) {
            System.out.print(x + " ");
        }
        System.out.println();
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int[] a = {64, 34, 25, 12, 90};
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int temp = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = temp;
                }
            }
        }
        for (int x : a) {
            System.out.print(x + " ");
        }
        System.out.println();
    }
}`,
    hints: ["Index 5 out of bounds: when j = n - 1, a[j + 1] is past the end. The inner test must be j < n - 1 - i.", "The swap loses a value (like the predict exercise). Use int temp = a[j]; a[j] = a[j + 1]; a[j + 1] = temp;"],
    tests: [{ expect: "12 25 34 64 90" }],
    forbids: [{ re: /"12 25/, msg: "Let the sort do the work." }],
  },
  arraysSort: {
    id: "arraysSort", kind: "make", title: "Make: the one-line sort",
    task: <><strong>The question:</strong> sort an array with Java's library instead of your own loops, and print it in one line. Add <code>import java.util.Arrays;</code> above the class, call <code>Arrays.sort(a);</code> on <code>{"{"}64, 34, 25, 12, 90{"}"}</code>, and print it with <code>System.out.println(Arrays.toString(a));</code>. Expected: <code>[12, 25, 34, 64, 90]</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int[] a = {64, 34, 25, 12, 90};
        // sort with the library, then print
    }
}`,
    solution: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {64, 34, 25, 12, 90};
        Arrays.sort(a);
        System.out.println(Arrays.toString(a));
    }
}`,
    hints: ["The import goes on the very first line, above public class Main.", "Arrays.sort(a); changes a itself (no = needed).", "Arrays.toString(a) builds \"[12, 25, …]\" for you."],
    tests: [{ expect: "[12, 25, 34, 64, 90]" }],
    requires: [{ re: /Arrays\.sort\s*\(\s*a\s*\)/, msg: "Call Arrays.sort(a)." }, { re: /Arrays\.toString\s*\(\s*a\s*\)/, msg: "Print with Arrays.toString(a)." }],
    forbids: [{ re: /"\[12/, msg: "Let Arrays.toString build the text." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Search", kicker: "LINEAR SEARCH", title: "Is 118 in the list?",
    blocks: [
      <P>Look at each box in turn until you find the key, then <code>break</code>. If the loop ends without finding it, the answer is "not found". Try a number that's there and one that isn't:</P>,
      <Search />,
      <KeyIdea>Linear search: a <strong>flag</strong> (<code>pos = -1</code>), a loop, <code>break</code> on a match, and a check of the flag <strong>after</strong> the loop. Same shape as the prime check in Lesson 6.5.</KeyIdea>,
    ],
  },
  {
    label: "Reverse", kicker: "TWO ENDS", title: "Flip the row end to end",
    blocks: [
      <P>Printing from the back only <em>looks</em> reversed. To really reverse the array, swap the two ends and walk inwards until they meet:</P>,
      <Reverse />,
      <P>Every swap needs a third box. Why?</P>,
      <Swap />,
      <KeyIdea>Reverse = swap <code>a[i]</code> and <code>a[j]</code>, then <code>i++</code>, <code>j--</code>, while <code>i &lt; j</code>. Only <strong>half</strong> the length in swaps.</KeyIdea>,
    ],
  },
  {
    label: "Sort", kicker: "BUBBLE SORT", title: "Big numbers bubble up",
    blocks: [
      <P>Compare neighbours; if the left one is bigger, swap. One pass pushes the biggest to the end. Repeat. Step through every comparison:</P>,
      <Bubble />,
      <Note color={T.orange} icon="🔁">C vs Java: C's library sort, <code>qsort</code>, needs you to write a compare function with <code>void*</code> pointers. Java's <code>Arrays.sort(a)</code> is one line, and <code>Arrays.toString(a)</code> prints the whole array. Write bubble sort once to understand sorting; use the library in real programs.</Note>,
      <KeyIdea>Bubble sort: <strong>n − 1 passes</strong>, each comparing <code>a[j]</code> with <code>a[j + 1]</code>, with <code>j &lt; n − 1 − i</code> so <code>j + 1</code> never runs off the end.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Search, reverse, sort",
    blocks: [
      <P>Five programs; the swap appears in three of them.</P>,
      E.search,
      E.rev,
      E.pred,
      E.fixSort,
      E.arraysSort,
      <KeyIdea>One row of boxes is a list. A marks sheet has rows <em>and</em> columns: that's a 2-D array, in Lesson 7.4.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "In a linear search, why set pos = -1 before the loop?", options: ["Java requires it", "-1 can never be a valid index, so it means \"not found\"", "To make the loop run backwards", "To avoid a compile error"], answer: 1, explain: "Valid indexes are 0 and up. If pos is still -1 after the loop, nothing matched." },
  { q: "a = 7, b = 3. After a = b; b = a; what are a and b?", options: ["3 and 7", "7 and 3", "3 and 3", "7 and 7"], answer: 2, explain: "a = b overwrites the 7 before it's copied. Swaps need a temp." },
  { q: "Reversing an array of 6 elements in place takes how many swaps?", options: ["6", "5", "3", "12"], answer: 2, explain: "Each swap fixes two boxes (one at each end), so 6 / 2 = 3." },
  { q: "After the first pass of bubble sort (ascending), what is certain?", options: ["The smallest is at index 0", "The largest is at the last index", "The array is sorted", "Nothing"], answer: 1, explain: "The largest value gets carried right at every comparison, so it ends the pass in the last box." },
];

export default function Unit7_3(props) {
  return (
    <LessonShell {...props} unitId="Unit7_3" crumb="MODULE 7 › LESSON 7.3" title="Search, Reverse, Sort"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 7.4 — Rows and Columns: 2-D Arrays", text: "A classroom seating chart in one variable: m[row][col], an array of arrays, and the nested loop that walks it." }} />
  );
}
