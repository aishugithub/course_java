import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });
const show = (l) => `[${l.join(", ")}]`;

// ── The Need: the sixth student ──
const NAMES = ["Asha", "Ravi", "Meena", "Kiran", "Divya", "Arjun", "Nila"];
function SixthStudent() {
  const [n, setN] = useState(4);
  const over = n > 5;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button disabled={n >= NAMES.length} onClick={() => setN(n + 1)} style={btnStyle(n >= NAMES.length ? T.muted : T.amber, T.navy, n >= NAMES.length)}>+ a new student joins</button>
        <button onClick={() => setN(4)} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
      <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", marginTop: 12 }}>
        <div style={{ border: `2px solid ${over ? T.red : T.border}`, borderRadius: 10, padding: 10 }}>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13 }}>String[] names = new String[5];</div>
          <div style={{ display: "flex", gap: 3, margin: "8px 0" }}>
            {Array.from({ length: 5 }, (_, j) => <div key={j} style={{ flex: 1, minWidth: 0, textAlign: "center", fontFamily: CODE_FONT, fontSize: 12, border: `1.5px solid ${T.teal}`, borderRadius: 4, padding: "4px 0", background: j < n ? tint(T.teal, "18") : T.card }}>{j < n ? NAMES[j] : "null"}</div>)}
          </div>
          {over && <div style={term(true)}>{`names[5] = "${NAMES[5]}";\nArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5`}</div>}
        </div>
        <div style={{ border: `2px solid ${T.green}`, borderRadius: 10, padding: 10 }}>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13 }}>ArrayList&lt;String&gt; names = new ArrayList&lt;&gt;();</div>
          <div style={{ display: "flex", gap: 3, flexWrap: "wrap", margin: "8px 0" }}>
            {NAMES.slice(0, n).map((x) => <div key={x} style={{ padding: "4px 8px", fontFamily: CODE_FONT, fontSize: 12, border: `1.5px solid ${T.green}`, borderRadius: 4, background: tint(T.green, "14") }}>{x}</div>)}
          </div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13, color: T.green }}>names.size() is {n}</div>
        </div>
      </div>
      <div style={{ fontSize: 14, color: over ? T.red : T.slate, marginTop: 8 }}>
        {over ? "The array was made for 5, and that's final (Lesson 7.1). The ArrayList just grew: inside, it makes a bigger array and copies the names across, so you never have to." : "Add students past 5."}
      </div>
    </div>
  );
}

// ── The methods, on a live list ──
const START = [45, 12, 78];
function Playground() {
  const [list, setList] = useState(START);
  const [log, setLog] = useState([]);
  const [v, setV] = useState(30);
  const [i, setI] = useState(1);
  const run = (code, f) => {
    const r = f([...list]);
    if (r.err) setLog([...log.slice(-4), { code, out: r.err, err: true }]);
    else { if (r.list) setList(r.list); setLog([...log.slice(-4), { code, out: r.out ?? show(r.list || list) }]); }
  };
  const bad = (j, n) => (j < 0 || j >= n ? { err: `IndexOutOfBoundsException: Index ${j} out of bounds for length ${n}` } : null);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 3, flexWrap: "wrap", margin: "4px 0 10px" }}>
        {list.map((x, j) => (
          <div key={j} style={{ textAlign: "center", border: `2px solid ${T.blue}`, borderRadius: 6, padding: "4px 10px", background: tint(T.blue, "0C") }}>
            <div style={{ fontFamily: CODE_FONT, fontWeight: 700 }}>{x}</div><div style={{ fontSize: 10.5, color: T.muted }}>{j}</div>
          </div>
        ))}
        {list.length === 0 && <span style={{ color: T.muted, fontFamily: CODE_FONT }}>[] (empty)</span>}
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", fontSize: 14, marginBottom: 8 }}>
        <label>value v <input type="number" value={v} onChange={(e) => setV(Number(e.target.value))} style={{ width: 70 }} /></label>
        <label>index i <input type="number" value={i} onChange={(e) => setI(Number(e.target.value))} style={{ width: 60 }} /></label>
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => run(`list.add(${v});`, (l) => ({ list: [...l, v] }))} style={pill(false, T.green)}>add(v)</button>
        <button onClick={() => run(`list.add(${i}, ${v});`, (l) => (i < 0 || i > l.length ? bad(i, l.length) : { list: [...l.slice(0, i), v, ...l.slice(i)] }))} style={pill(false, T.green)}>add(i, v)</button>
        <button onClick={() => run(`list.get(${i})`, (l) => bad(i, l.length) || { out: String(l[i]) })} style={pill(false, T.blue)}>get(i)</button>
        <button onClick={() => run(`list.set(${i}, ${v});`, (l) => bad(i, l.length) || { list: l.map((x, j) => (j === i ? v : x)) })} style={pill(false, T.blue)}>set(i, v)</button>
        <button onClick={() => run(`list.remove(${i});`, (l) => bad(i, l.length) || { list: l.filter((_, j) => j !== i) })} style={pill(false, T.red)}>remove(i)</button>
        <button onClick={() => run("list.size()", (l) => ({ out: String(l.length) }))} style={pill(false, T.purple)}>size()</button>
        <button onClick={() => run(`list.contains(${v})`, (l) => ({ out: String(l.includes(v)) }))} style={pill(false, T.purple)}>contains(v)</button>
        <button onClick={() => run(`list.indexOf(${v})`, (l) => ({ out: String(l.indexOf(v)) }))} style={pill(false, T.purple)}>indexOf(v)</button>
        <button onClick={() => { setList(START); setLog([]); }} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
      <div style={{ ...term(false), marginTop: 10, minHeight: 40 }}>
        {log.length === 0 ? <span style={{ color: T.muted }}>Press a method. Try get(5), add(1, v), remove(0).</span> : log.map((x, j) => <div key={j}><span style={{ color: T.termIn }}>{x.code}</span>{"  →  "}<span style={{ color: x.err ? T.termErr : T.termText }}>{x.out}</span></div>)}
      </div>
    </div>
  );
}

// ── Integer inside, and the remove(1) trap ──
function RemoveTrap() {
  const [mode, setMode] = useState("index");
  const before = [10, 1, 20];
  const after = mode === "index" ? [10, 20] : [10, 20];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={pre}>{`ArrayList<Integer> list = new ArrayList<>();   // Integer, not int (Lesson TK.1)
list.add(10);    // autoboxed into an Integer
list.add(1);
list.add(20);
int first = list.get(0);   // unboxed back into an int`}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
        <button onClick={() => setMode("index")} style={pill(mode === "index", T.blue)}>list.remove(1);</button>
        <button onClick={() => setMode("value")} style={pill(mode === "value", T.purple)}>list.remove(Integer.valueOf(1));</button>
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", margin: "10px 0", fontFamily: CODE_FONT }}>
        <span>{show(before)}</span><span style={{ color: T.muted }}>→</span><strong>{show(after)}</strong>
      </div>
      <div style={{ fontSize: 14, color: T.slate }}>
        {mode === "index" ? "An int argument means an INDEX: remove the element at index 1. Here that happens to be the value 1, so it looks right..." : "An Integer argument means a VALUE: remove the first element equal to 1. Same result here, but start with [10, 20, 1] and try both in your head: remove(1) takes away 20."}
      </div>
    </div>
  );
}

// ── Array or ArrayList? sort the statements ──
const SORT = [
  ["Its size is fixed when it is made", "a"], ["It grows and shrinks", "l"],
  ["marks.length", "a"], ["marks.size()", "l"],
  ["marks[2]", "a"], ["marks.get(2)", "l"],
  ["Can hold int directly", "a"], ["Holds objects only, so Integer", "l"],
  ["Prints as [I@1b6d3586 with println", "a"], ["Prints as [45, 12, 78] with println", "l"],
];
function Sort() {
  const [pick, setPick] = useState({});
  return (
    <div style={{ margin: "6px 0 10px", display: "grid", gap: 6 }}>
      {SORT.map(([t, a]) => {
        const p = pick[t];
        const ok = p === a;
        return (
          <div key={t} style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${!p ? T.border : ok ? T.green : T.red}`, borderRadius: 10, padding: "6px 10px", background: ok ? tint(T.green, "08") : T.card }}>
            <span style={{ flex: "1 1 240px", fontSize: 14, fontFamily: /\(|\[/.test(t) && !/ /.test(t) ? CODE_FONT : "inherit" }}>{t}</span>
            {ok ? <span style={{ fontSize: 13, color: T.green, fontWeight: 700 }}>✓ {a === "a" ? "Array" : "ArrayList"}</span> : <>
              <button onClick={() => setPick({ ...pick, [t]: "a" })} style={pill(false, T.teal)}>Array</button>
              <button onClick={() => setPick({ ...pick, [t]: "l" })} style={pill(false, T.blue)}>ArrayList</button>
              {p && <span style={{ fontSize: 12.5, color: T.red }}>Not that one</span>}
            </>}
          </div>
        );
      })}
    </div>
  );
}

// ── Exercises ──
const LIST_CODE = `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();
        names.add("Asha");
        names.add("Ravi");
        names.add("Meena");
        System.out.println(names + " size " + names.size());
        names.add(1, "Kiran");
        names.set(0, "Asha R");
        names.remove("Ravi");
        System.out.println(names);
        for (String n : names) {
            System.out.println("Hello, " + n);
        }
        System.out.println("Has Meena? " + names.contains("Meena"));
    }
}`;

const LIST_PREDICT = `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> list = new ArrayList<>();
        list.add(10);
        list.add(20);
        list.add(30);
        list.remove(1);
        System.out.println(list);
        list.remove(Integer.valueOf(10));
        System.out.println(list);
        list.add(0, 5);
        System.out.println(list.get(0) + list.get(1));
        System.out.println(list.size());
        System.out.println(list.indexOf(30));
    }
}`;

const TOTAL_BUG = `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> marks = new ArrayList<>();
        marks.add(78);
        marks.add(91);
        marks.add(64);
        int total = 0;
        for (int i = 0; i < marks.length; i++) {
            total = total + marks[i];
        }
        System.out.println("Total: " + total);
    }
}`;

const PASS_START = `import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("How many marks? ");
        int n = sc.nextInt();
        System.out.print("Marks: ");
        ArrayList<Integer> marks = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            marks.add(sc.nextInt());
        }
        // remove every mark below 40 (walk from the end!)
        System.out.println("Passed: " + marks);
        System.out.println("Count: " + marks.size());
    }
}`;

export const EXERCISES = {
  listTyped: {
    id: "listTyped", kind: "type", title: "A class list that grows",
    task: <><strong>The question:</strong> keep a class list in an ArrayList: add three names, print the list and its size, slip a name in at index 1, rename the first, remove Ravi, greet everyone with a for-each loop and check whether Meena is there.</>,
    show: LIST_CODE, typeLines: [3, 5, 6, 10, 14], solution: LIST_CODE,
    hints: ["Line 3 is the class line: public class Main {", "ArrayList<String> names = new ArrayList<>();  then  names.add(\"Asha\");", "names.add(1, \"Kiran\");  inserts at index 1;  for (String n : names) {  visits each name."],
    tests: [{ expect: "[Asha, Ravi, Meena] size 3\n[Asha R, Kiran, Meena]\nHello, Asha R\nHello, Kiran\nHello, Meena\nHas Meena? true" }],
    requires: [{ re: /ArrayList\s*<\s*String\s*>/, msg: "The list is an ArrayList<String>." }],
  },
  listPredict: {
    id: "listPredict", kind: "predict", title: "Predict: remove by index or by value?",
    task: <><strong>The question:</strong> a list of 10, 20, 30 loses one element by index and one by value, gains 5 at the front, and is asked for a sum, its size and where 30 is. What are the five lines?</>,
    code: LIST_PREDICT, solution: "[10, 30]\n[30]\n35\n2\n1",
    hints: ["remove(1) removes INDEX 1 (the 20). remove(Integer.valueOf(10)) removes the VALUE 10.", "add(0, 5) gives [5, 30]: 5 + 30 = 35 (both unboxed to int), size 2, and 30 is at index 1."],
  },
  fixTotal: {
    id: "fixTotal", kind: "fix", title: "Bug: array habits on a list",
    task: <><strong>The question:</strong> add up three marks kept in an ArrayList and print <code>Total: 233</code>. The loop was written for an array, so it doesn't compile. Use the ArrayList way to ask for the size and to read element i.</>,
    starter: TOTAL_BUG,
    solution: TOTAL_BUG.replace("marks.length", "marks.size()").replace("marks[i]", "marks.get(i)"),
    hints: ["An ArrayList has no .length: ask marks.size().", "No [i] either: marks.get(i)."],
    tests: [{ expect: "Total: 233" }],
    requires: [{ re: /marks\s*\.\s*size\s*\(\s*\)/, msg: "Use marks.size()." }, { re: /marks\s*\.\s*get\s*\(/, msg: "Read element i with marks.get(i)." }],
  },
  passMake: {
    id: "passMake", kind: "make", title: "Make: keep only the passes",
    task: <><strong>The question:</strong> read n marks into an ArrayList, then remove every mark below 40 so only the passes stay. Walk from the last index down to 0: when you remove an element, the ones after it move one place left, so walking forward would skip one. When you run it, type <code>5</code>, then <code>35 80 20 55 39</code>: <code>Passed: [80, 55]</code>.</>,
    starter: PASS_START,
    solution: PASS_START.replace("        // remove every mark below 40 (walk from the end!)", `        for (int i = marks.size() - 1; i >= 0; i--) {
            if (marks.get(i) < 40) {
                marks.remove(i);
            }
        }`),
    hints: ["for (int i = marks.size() - 1; i >= 0; i--) {", "if (marks.get(i) < 40) {  then  marks.remove(i);  (an int i: remove by index)"],
    tests: [
      { inputs: ["5", "35 80 20 55 39"], expect: "How many marks? 5\nMarks: 35 80 20 55 39\nPassed: [80, 55]\nCount: 2" },
      { inputs: ["4", "10 20 30 90"], expect: "How many marks? 4\nMarks: 10 20 30 90\nPassed: [90]\nCount: 1", hidden: true, why: "Three fails in a row: walking forward skips the one after each removal. Walk from the end." },
    ],
    requires: [{ re: /\.remove\s*\(/, msg: "Remove the low marks with marks.remove(i)." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY ARRAYLIST?", title: "The sixth student",
    blocks: [
      <P>An array's size is fixed the moment it is made. But students join, orders arrive, numbers are typed until the user says stop. Add students to both:</P>,
      <SixthStudent />,
      <Note color={T.orange} icon="🧵">In C you would <code>malloc</code> a bigger block, copy everything across with a loop, and <code>free</code> the old one yourself, every time. <code>java.util.ArrayList</code> does that for you.</Note>,
      <KeyIdea>An <strong>ArrayList</strong> is a list that grows and shrinks. You never say how big it will be.</KeyIdea>,
    ],
  },
  {
    label: "Methods", kicker: "TRY THEM", title: "add, get, set, remove, size",
    blocks: [
      <P>Everything you did with <code>[ ]</code> on an array, a list does with a method. Pick a value and an index, then press the methods. Watch the indexes move:</P>,
      <Playground />,
      <KeyIdea><code>add(v)</code> at the end, <code>add(i, v)</code> in between, <code>get(i)</code> reads, <code>set(i, v)</code> changes, <code>remove(i)</code> takes out, <code>size()</code> counts. Indexes start at 0, as in arrays.</KeyIdea>,
    ],
  },
  {
    label: "Integer Inside", kicker: "WRAPPERS AGAIN", title: "ArrayList<Integer>, and the remove(1) trap",
    blocks: [
      <P>The word in the angle brackets says what the list holds. It must be a class, so a list of whole numbers is <code>ArrayList&lt;Integer&gt;</code> (Lesson TK.1), and Java boxes and unboxes as you add and get. One trap, because remove has two versions (overloading, Lesson 10.1):</P>,
      <RemoveTrap />,
      <Note color={T.blue} icon="🔤">The <code>&lt;Integer&gt;</code> part is called a <strong>generic</strong> type. The full story of generics comes with syllabus Unit IV; for now read it as "a list of Integers".</Note>,
      <KeyIdea>On an <code>ArrayList&lt;Integer&gt;</code>, <code>remove(1)</code> removes index 1; <code>remove(Integer.valueOf(1))</code> removes the value 1.</KeyIdea>,
    ],
  },
  {
    label: "Array vs List", kicker: "COMPARE", title: "Which one is it?",
    blocks: [
      <P>Arrays are still the right tool when the size is known (a 3 × 3 matrix, 7 days of the week). Sort each statement:</P>,
      <Sort />,
      <P>Walking a list looks like walking an array, with <code>size()</code> and <code>get(i)</code>, or with the for-each loop of Lesson 7.2: <code>for (int m : marks)</code>.</P>,
      <KeyIdea>Array: fixed size, <code>a.length</code>, <code>a[i]</code>, primitives allowed. ArrayList: grows, <code>list.size()</code>, <code>list.get(i)</code>, objects only.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Lists that grow and shrink",
    blocks: [
      <P>Type a class list, predict remove by index and by value, fix array habits, and make a list that keeps only the passes.</P>,
      E.listTyped,
      E.listPredict,
      E.fixTotal,
      E.passMake,
      <KeyIdea>Next, Lesson TK.6, the capstone: read a shopping list as text, price it exactly and add up the bill with every tool of this module.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "list is [4, 8, 15]. After list.add(1, 6); it is…", options: ["[6, 4, 8, 15]", "[4, 6, 8, 15]", "[4, 8, 15, 6]", "[4, 6, 15]"], answer: 1, explain: "add(i, v) inserts at index 1 and moves the rest one place right." },
  { q: "How many elements does an ArrayList called list have?", options: ["list.length", "list.length()", "list.size()", "list.count"], answer: 2, explain: "Arrays have .length, Strings have length(), lists have size()." },
  { q: "Why is it ArrayList<Integer> and not ArrayList<int>?", options: ["Integer is faster", "A list can hold objects only", "int is too small", "Both are fine"], answer: 1, explain: "Collections hold references; Integer wraps an int in an object." },
  { q: "list is [7, 3, 9]. list.remove(0); then list.get(0) is…", options: ["7", "3", "9", "IndexOutOfBoundsException"], answer: 1, explain: "Removing index 0 shifts 3 and 9 one place left, so 3 is now at index 0." },
];

export default function UnitTK_5(props) {
  return (
    <LessonShell {...props} unitId="UnitTK_5" crumb="TOOLKIT › LESSON TK.5" title="A Row That Grows: ArrayList"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson TK.6 — Capstone: The Stationery Shop Bill", text: "Text in, exact money out: every tool of the Toolkit in one program." }} />
  );
}
