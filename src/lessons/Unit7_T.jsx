import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import ExamAnswers from "../kit/ExamAnswer.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "6px 12px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── Flashcards ──
const CARDS = [
  ["Array", T.blue, "A fixed-size collection of values of the same type, stored under one name and reached by an index.", "A row of numbered lockers", "int[] marks = new int[5];"],
  ["Index", T.teal, "The position number of an element. Starts at 0; the last is length − 1.", "Locker number", "marks[0] is the first element"],
  ["length", T.teal, "A field holding the number of elements. Fixed once the array is created.", "How many lockers in the row", "marks.length"],
  ["Two-dimensional array", T.purple, "An array of arrays: elements arranged in rows and columns, reached by two indexes.", "A classroom seating chart", "int[][] m = new int[3][4];"],
  ["Jagged array", T.purple, "A 2-D array whose rows have different lengths.", "A theatre with shorter front rows", "int[][] j = new int[3][];"],
  ["ArrayIndexOutOfBoundsException", T.red, "Run-time error thrown when an index is below 0 or ≥ length.", "Asking for locker 6 in a row of 5", "marks[5] when length is 5"],
];

function Flashcards() {
  const [flip, setFlip] = useState({});
  return (
    <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", margin: "6px 0 10px" }}>
      {CARDS.map(([term, col, def, ex, code], i) => (
        <div key={term} onClick={() => setFlip({ ...flip, [i]: !flip[i] })} style={{ cursor: "pointer", minHeight: 150, border: `2px solid ${col}`, borderRadius: 14, padding: "12px 14px", background: flip[i] ? tint(col, "0C") : T.card }}>
          {!flip[i] ? (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 6 }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: col, textAlign: "center", wordBreak: "break-word" }}>{term}</div>
              <div style={{ fontSize: 12, color: T.muted }}>Say the definition aloud, then tap</div>
            </div>
          ) : (
            <div style={{ fontSize: 13.5, color: T.slate, lineHeight: 1.55 }}>
              <div style={{ fontWeight: 700, color: col, marginBottom: 3, wordBreak: "break-word" }}>{term}</div>
              {def}
              <div style={{ marginTop: 6 }}>🌍 {ex}</div>
              <div style={{ marginTop: 6, fontFamily: CODE_FONT, fontSize: 12.5, color: T.navy, background: T.codeBg, borderRadius: 6, padding: "3px 7px" }}>{code}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Differences ──
const DIFFS = {
  dim: { a: "1-D array", b: "2-D array", rows: [
    ["One index: a[i]", "a"], ["Two indexes: m[r][c]", "b"], ["Elements in a single row", "a"],
    ["Elements in rows and columns", "b"], ["Walked with one loop", "a"], ["Walked with nested loops", "b"],
    ["int[] a = {1, 2, 3};", "a"], ["int[][] m = {{1, 2}, {3, 4}};", "b"],
  ] },
  lang: { a: "C array", b: "Java array", rows: [
    ["No bounds check: a wrong index reads garbage", "a"], ["Every index checked: ArrayIndexOutOfBoundsException", "b"],
    ["Doesn't know its own length; pass n separately", "a"], ["Carries .length with it", "b"],
    ["Local array boxes start with garbage", "a"], ["Boxes start with default values (0, false, null)", "b"],
    ["int a[5];", "a"], ["int[] a = new int[5];", "b"],
  ] },
  vv: { a: "Ordinary variable", b: "Array", rows: [
    ["Holds one value", "a"], ["Holds many values of one type", "b"], ["A primitive variable stores the value itself", "a"],
    ["The variable stores a reference to boxes on the heap", "b"], ["Can't be walked with a loop", "a"], ["Index can be a loop variable", "b"],
  ] },
  loop: { a: "for loop", b: "for-each loop", rows: [
    ["Has an index i", "a"], ["No index", "b"], ["Can change elements: a[i] = 0", "a"],
    ["Loop variable is a copy: can't change elements", "b"], ["Can visit part of the array or go backwards", "a"], ["Always visits every element, first to last", "b"],
  ] },
};

function DiffTable() {
  const [k, setK] = useState("dim");
  const [pick, setPick] = useState({});
  const d = DIFFS[k];
  const placed = (side) => d.rows.filter(([t, a]) => pick[k + t] === side && a === side).map(([t]) => t);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {Object.entries(DIFFS).map(([key, v]) => <button key={key} onClick={() => setK(key)} style={pill(k === key)}>{v.a} vs {v.b}</button>)}
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        {d.rows.map(([t, a]) => {
          const p = pick[k + t];
          if (p === a) return null;
          return (
            <div key={t} style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${p ? T.red : T.border}`, borderRadius: 10, padding: "6px 10px", background: T.card }}>
              <span style={{ flex: "1 1 240px", fontSize: 14 }}>{t}</span>
              <button onClick={() => setPick({ ...pick, [k + t]: "a" })} style={pill(false, T.purple)}>← {d.a}</button>
              <button onClick={() => setPick({ ...pick, [k + t]: "b" })} style={pill(false, T.teal)}>{d.b} →</button>
              {p && <span style={{ fontSize: 12.5, color: T.red }}>Not that one</span>}
            </div>
          );
        })}
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12, fontSize: 14 }}>
        <thead><tr>{[d.a, d.b].map((h, i) => <th key={h} style={{ textAlign: "left", padding: "8px 10px", background: tint(i ? T.teal : T.purple, "14"), color: i ? T.teal : T.purple, border: `1px solid ${T.border}` }}>{h}</th>)}</tr></thead>
        <tbody>
          {Array.from({ length: d.rows.length / 2 }).map((_, r) => (
            <tr key={r}>{["a", "b"].map((s) => <td key={s} style={{ padding: "7px 10px", border: `1px solid ${T.border}`, color: T.slate, background: T.card, height: 22 }}>{placed(s)[r] || ""}</td>)}</tr>
          ))}
        </tbody>
      </table>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Sort every statement; the exam-ready table fills itself in.</div>
    </div>
  );
}

// ── Long answer ──
export const ANSWERS = [
  {
    id: "arrays", tab: "Arrays and their types", source: "QUESTION BANK · SYLLABUS UNIT I", marks: "5 or 12 marks",
    q: "Describe arrays and their types.",
    three: "An array is a fixed-size collection of elements of the same data type, stored under one name and reached by an index that starts at 0. Types: one-dimensional, two-dimensional and multidimensional (including jagged) arrays.",
    parts: [
      { h: "Definition",
        core: ["An **array** is a **fixed-size** collection of elements of the **same data type**, stored under **one name**. Each element is reached by an **index** from `0` to `length - 1`. In Java an array is an object."],
        more: ["Why we need arrays: to store the marks of 60 students we would need 60 variables (`m1`, `m2`, ...). With an array, one name holds them all and one loop processes them.",
          "Real-life example: a row of numbered lockers. All lockers are the same size, they share one row name, and you reach each by its number.",
          { pre: "int[] marks = {72, 85, 90, 64, 98};\n\nindex:    0    1    2    3    4\n       +----+----+----+----+----+\nmarks: | 72 | 85 | 90 | 64 | 98 |\n       +----+----+----+----+----+\n                          marks.length = 5", title: "Draw the memory picture" }] },
      { h: "Declaration, creation and initialisation",
        core: [{ code: "int[] a;                 // declare\na = new int[5];          // create: 5 elements, all 0\nint[] b = {10, 20, 30};  // declare + initialise\nb[0] = 15;               // change an element\nint n = b.length;        // number of elements" }],
        more: ["When created with `new`, elements get **default values**: `0` for numbers, `false` for boolean, `null` for objects.",
          { code: "int[] a = new int[3];\nString[] s = new String[2];\nSystem.out.println(a[0] + \" \" + s[0] + \" \" + a.length);", out: "0 null 3" },
          "`length` is a field, not a method: `a.length`, not `a.length()`."] },
      { h: "Type 1: one-dimensional array",
        core: ["Elements in a **single row**, reached with **one index**. Used for lists: marks, prices, roll numbers.",
          { code: "int[] marks = {72, 85, 90, 64, 98};\nint sum = 0;\nfor (int i = 0; i < marks.length; i++) {\n    sum += marks[i];\n}\nSystem.out.println(\"Sum = \" + sum);\nSystem.out.println(\"Average = \" + (double) sum / marks.length);", out: "Sum = 409\nAverage = 81.8" }],
        more: ["Question bank use: largest and smallest element.",
          { code: "int[] a = {45, 12, 78, 34, 9};\nint max = a[0], min = a[0];\nfor (int x : a) {\n    if (x > max) max = x;\n    if (x < min) min = x;\n}\nSystem.out.println(\"Largest = \" + max + \", Smallest = \" + min);", out: "Largest = 78, Smallest = 9" },
          "Start `max` and `min` at `a[0]`, not at 0: with all-negative numbers 0 would give a wrong answer."] },
      { h: "Type 2: two-dimensional array",
        core: ["An **array of arrays**, arranged in **rows and columns**, reached with **two indexes** `m[row][col]`. `m.length` is the number of rows, `m[0].length` the number of columns. Used for matrices and tables.",
          { code: "int[][] a = {{1, 2}, {3, 4}};\nint[][] b = {{5, 6}, {7, 8}};\nfor (int r = 0; r < a.length; r++) {\n    for (int c = 0; c < a[r].length; c++) {\n        System.out.print((a[r][c] + b[r][c]) + \" \");\n    }\n    System.out.println();\n}", out: "6 8\n10 12" }],
        more: [{ pre: "int[][] m = new int[2][3];\n\n          col 0   col 1   col 2\n row 0  [ m[0][0] m[0][1] m[0][2] ]\n row 1  [ m[1][0] m[1][1] m[1][2] ]", title: "Rows and columns" },
          "Question bank use: sum of the diagonal elements, where the row and column index are equal.",
          { code: "int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\nint sum = 0;\nfor (int i = 0; i < m.length; i++) {\n    sum += m[i][i];\n}\nSystem.out.println(\"Diagonal sum = \" + sum);", out: "Diagonal sum = 15" }] },
      { h: "Type 3: multidimensional and jagged arrays",
        core: ["A **multidimensional** array has more than two dimensions: `int[][][] cube = new int[2][3][4];`. A **jagged** array is a 2-D array whose rows have **different lengths**."],
        more: [{ code: "int[][] j = new int[3][];\nj[0] = new int[2];\nj[1] = new int[4];\nj[2] = new int[3];\nfor (int r = 0; r < j.length; r++) {\n    System.out.println(\"Row \" + r + \" has \" + j[r].length + \" elements\");\n}", out: "Row 0 has 2 elements\nRow 1 has 4 elements\nRow 2 has 3 elements" },
          "Real-life example of a jagged array: the number of students in each section of a class differs, so each row has its own length."] },
      { h: "Advantages and limitations",
        core: ["Advantages: fast access by index, one loop handles any size, bounds checked at run time, `length` built in. Limitations: the **size is fixed** once created, and all elements must be the **same type**."],
        more: ["Using an index outside `0` to `length - 1` stops the program with `ArrayIndexOutOfBoundsException` instead of reading wrong memory as in C.",
          { table: [["Point", "1-D array", "2-D array"], ["Shape", "One row", "Rows and columns"], ["Indexes", "One: `a[i]`", "Two: `m[r][c]`"], ["Declaration", "`int[] a = new int[5];`", "`int[][] m = new int[2][3];`"], ["Loop", "One `for` loop", "Nested `for` loops"], ["Example use", "Marks of a class", "Matrix, timetable"]] }] },
      { h: "Conclusion",
        core: ["Arrays store many values of one type under a single name. Use a 1-D array for a list, a 2-D array for a table or matrix, and a jagged array when rows differ in length."] },
    ],
    check: { short: "definition, declaration and creation, the three types each with syntax and a program with output, advantages and limitations.", full: "why arrays are needed, the memory and rows-columns diagrams, default values, largest/smallest and diagonal-sum programs, jagged program, the 1-D vs 2-D table." },
  },
];

// ── QB program finder ──
const QB = [
  ["Largest and smallest element", "max = a[0], min = a[0]; loop from 1", "Lesson 7.2"],
  ["Sum and average", "sum loop; (double) sum / a.length", "Lesson 7.2"],
  ["Reverse an array", "swap a[i] and a[j] with temp while i < j", "Lesson 7.3"],
  ["Linear search", "pos = -1; break on match; check pos after", "Lesson 7.3"],
  ["Bubble sort", "n − 1 passes; swap if a[j] > a[j + 1]", "Lesson 7.3"],
  ["Matrix addition", "c[r][c] = a[r][c] + b[r][c] in nested loops", "Lesson 7.5"],
  ["Matrix subtraction", "same loops, − instead of +", "Lesson 7.5"],
  ["Diagonal sum", "m[i][i]; secondary m[i][n − 1 − i]", "Lesson 7.5"],
];
function Finder() {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ display: "grid", gap: 6, gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", margin: "6px 0 10px" }}>
      {QB.map(([q, how, where], i) => (
        <div key={q} onClick={() => setOpen(open === i ? null : i)} style={{ cursor: "pointer", border: `1.5px solid ${open === i ? T.green : T.border}`, borderRadius: 10, padding: "8px 12px", background: open === i ? tint(T.green, "08") : T.card }}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>{q}</div>
          {open === i ? <div style={{ fontSize: 13, marginTop: 4 }}><span style={{ fontFamily: CODE_FONT, color: T.green }}>{how}</span><br /><span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>{where}</span></div>
            : <div style={{ fontSize: 12, color: T.muted }}>Name the key idea, then tap</div>}
        </div>
      ))}
    </div>
  );
}

// How the Theory Corner PDF (src/shell/theoryPdf.js) prints the interactive blocks.
Flashcards.print = () => ({ cards: CARDS });
DiffTable.print = () => ({ diffs: DIFFS });
Finder.print = () => ({ programs: QB });

const sections = [
  {
    label: "Flashcards", kicker: "DEFINITIONS", title: "Six terms, one line each",
    blocks: [
      <P>Every array answer is built from these words. Say each definition aloud before you flip the card.</P>,
      <Flashcards />,
      <KeyIdea>Same type, one name, index from 0, fixed length.</KeyIdea>,
    ],
  },
  {
    label: "Differences", kicker: "DIFFERENTIATE", title: "Four pairs examiners love",
    blocks: [
      <P>Sort the statements; the answer table builds itself.</P>,
      <DiffTable />,
      <KeyIdea>Write differences as a two-column table, each row comparing the <em>same</em> aspect, with an example row at the end.</KeyIdea>,
    ],
  },
  {
    label: "Long Answer", kicker: "LONG ANSWER", title: "Arrays and their types",
    blocks: [
      <P>The question bank's arrays question (syllabus Unit I). Write your answer on paper first, then compare. <strong>Key points only</strong> is the short, to-the-point answer; <strong>Full answer</strong> adds memory diagrams and the question bank array programs with output.</P>,
      <ExamAnswers answers={ANSWERS} />,
      <Note color={T.purple} icon="💡">Memory trick: <strong>"Same, Single, Zero, Fixed"</strong>: same type, single name, index from zero, fixed size. Then the types: one row (1-D), rows and columns (2-D), uneven rows (jagged).</Note>,
      <KeyIdea>Definition + declare/create + 1-D, 2-D, jagged with examples + a program with output = a complete answer.</KeyIdea>,
    ],
  },
  {
    label: "QB Programs", kicker: "PROGRAM QUESTIONS", title: "Eight programs, one key idea each",
    blocks: [
      <P>Every array program in the question bank and course plan. Before tapping, say the one idea that cracks it:</P>,
      <Finder />,
      <KeyIdea>In the exam, write the key idea as a comment above your code. If the program has a small slip, the examiner can still see you knew the method.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which statement about Java arrays is FALSE?", options: ["All elements have the same type", "The first index is 0", "The size can grow after creation", "length gives the number of elements"], answer: 2, explain: "An array's size is fixed once it's created. (Java's ArrayList can grow, but it is a class, not an array.)" },
  { q: "int[][] m = new int[3][]; is an example of…", options: ["A compile error", "The start of a jagged array", "A 1-D array", "A 3×3 matrix"], answer: 1, explain: "The rows are created later, each with its own length." },
  { q: "What does a Java array variable actually hold?", options: ["All the elements", "A reference to the elements on the heap", "Only the first element", "The length"], answer: 1, explain: "Arrays are objects. The variable holds a reference, which is why b = a makes two names for one array." },
  { q: "Accessing a[a.length] throws…", options: ["NullPointerException", "ArithmeticException", "ArrayIndexOutOfBoundsException", "Nothing, it returns 0"], answer: 2, explain: "The last valid index is a.length − 1." },
];

export default function Unit7_T(props) {
  return (
    <LessonShell {...props} unitId="Unit7_T" crumb="MODULE 7 › THEORY CORNER" title="Theory Corner: Arrays"
      sections={sections} quiz={quiz}
      next={{ title: "Module 7 complete! That covers syllabus Unit I", text: "History, objects, data, operators, decisions, loops and arrays: every topic of syllabus Unit I is done. Next, Module 8: methods, constructors and access, the start of syllabus Unit II." }} />
  );
}
