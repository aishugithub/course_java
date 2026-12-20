import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

const NAMES = ["Anu", "Ravi", "Meera", "Kabir"];
const SUBJ = ["Java", "Maths", "Physics"];
const MARKS = [[78, 90, 87], [95, 74, 59], [91, 88, 94], [45, 62, 70]];

// ── The mission checklist ──
const TOOLS = [
  ["String[] names, subjects", "an array of Strings, not just ints", "Lesson 7.1"],
  ["int[][] marks", "one row per student, one column per subject", "Lesson 7.4"],
  ["Row total and average", "sum along a row, cast before dividing", "Lesson 7.2"],
  ["Topper", "largest total, and remember WHO", "Lesson 7.2"],
  ["Best in each subject", "walk DOWN a column: loops swapped", "New today"],
  ["Pass or fail", "every subject ≥ 40: a flag + break", "Lessons 6.5, 7.3"],
];
function Mission() {
  const [got, setGot] = useState({});
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ border: `1.5px solid ${T.amber}`, background: tint(T.amber, "12"), borderRadius: 12, padding: "10px 14px", fontSize: 14.5, marginBottom: 10, lineHeight: 1.6 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>THE SPEC</span><br />
        The class teacher has a marks sheet: 4 students × 3 subjects. She wants each student's <strong>total and average</strong>, the <strong>topper</strong>, the <strong>best score in each subject</strong> and who got it, and <strong>pass / fail</strong> (pass = 40 or more in every subject).
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 6 }}>Tick each tool you already have:</div>
      {TOOLS.map(([t, how, where], i) => (
        <label key={t} style={{ display: "flex", gap: 10, alignItems: "center", padding: "7px 10px", border: `1px solid ${got[i] ? T.green : T.border}`, borderRadius: 9, marginBottom: 5, background: got[i] ? tint(T.green, "08") : T.card, cursor: "pointer" }}>
          <input type="checkbox" checked={!!got[i]} onChange={() => setGot({ ...got, [i]: !got[i] })} style={{ accentColor: T.green, width: 17, height: 17 }} />
          <span style={{ fontFamily: CODE_FONT, fontSize: 13.5, flex: "0 0 210px" }}>{t}</span>
          <span style={{ fontSize: 13.5, color: T.slate, flex: 1 }}>{how}</span>
          <span style={{ fontFamily: MONO, fontSize: 11, color: where === "New today" ? T.amber : T.bronze }}>{where}</span>
        </label>
      ))}
    </div>
  );
}

// ── Build in steps ──
const VERSIONS = [
  { t: "v1: totals", why: "Row by row: the outer loop picks a student, the inner loop adds that student's subjects. Reset total for each student.", code: `for (int s = 0; s < marks.length; s++) {
    int total = 0;
    for (int j = 0; j < marks[s].length; j++) {
        total += marks[s][j];
    }
    double avg = (double) total / marks[s].length;
    System.out.println(names[s] + ": " + total + " (" + avg + ")");
}` },
  { t: "v2: + topper", why: "Keep two things from the loop: the best total so far and the index of who scored it. names[best] turns the index back into a name.", code: `int best = 0, bestTotal = -1;
for (int s = 0; s < marks.length; s++) {
    int total = 0;
    for (int j = 0; j < marks[s].length; j++) total += marks[s][j];
    if (total > bestTotal) {
        bestTotal = total;
        best = s;
    }
}
System.out.println("Topper: " + names[best] + " with " + bestTotal);` },
  { t: "v3: + subject best", why: "Swap the loops: the OUTER loop picks a subject (column), the inner loop walks down the students. Same max-with-position idea.", code: `for (int j = 0; j < subjects.length; j++) {
    int who = 0;
    for (int s = 1; s < marks.length; s++) {
        if (marks[s][j] > marks[who][j]) who = s;
    }
    System.out.println(subjects[j] + ": " + marks[who][j] + " by " + names[who]);
}` },
];
function Steps() {
  const [v, setV] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
        {VERSIONS.map((x, i) => <button key={x.t} onClick={() => setV(i)} style={pill(v === i, T.blue)}>{x.t}</button>)}
      </div>
      <CodeBlock code={VERSIONS[v].code} />
      <Note color={T.purple} icon="💡">{VERSIONS[v].why}</Note>
    </div>
  );
}

// ── Play it: an editable register ──
function Register() {
  const [m, setM] = useState(MARKS.map((r) => [...r]));
  const set = (s, j, val) => { const n = m.map((r) => [...r]); n[s][j] = Math.max(0, Math.min(100, Math.trunc(+val) || 0)); setM(n); };
  const totals = m.map((r) => r.reduce((a, b) => a + b, 0));
  const top = totals.indexOf(Math.max(...totals));
  const best = SUBJ.map((_, j) => { let w = 0; for (let s = 1; s < m.length; s++) if (m[s][j] > m[w][j]) w = s; return w; });
  const th = { padding: "6px 8px", background: T.deep, border: `1px solid ${T.border}`, fontSize: 12.5, textAlign: "left" };
  const td = { padding: "4px 8px", border: `1px solid ${T.border}`, fontFamily: CODE_FONT, fontSize: 14 };
  return (
    <div style={{ margin: "6px 0 10px", overflowX: "auto" }}>
      <table style={{ borderCollapse: "collapse", minWidth: 520 }}>
        <thead><tr>{["names[s]", ...SUBJ.map((x, j) => `${x} [${j}]`), "Total", "Average", "Result"].map((h) => <th key={h} style={th}>{h}</th>)}</tr></thead>
        <tbody>
          {m.map((row, s) => {
            const pass = row.every((x) => x >= 40);
            return (
              <tr key={s} style={{ background: s === top ? tint(T.amber, "1C") : T.card }}>
                <td style={{ ...td, fontWeight: 700 }}>{s === top ? "👑 " : ""}{NAMES[s]}</td>
                {row.map((v, j) => (
                  <td key={j} style={{ ...td, background: best[j] === s ? tint(T.green, "1C") : "transparent" }}>
                    <input type="number" value={v} onChange={(e) => set(s, j, e.target.value)} style={{ width: 54, padding: "3px 5px", fontFamily: CODE_FONT, fontSize: 14, border: `1.5px solid ${v < 40 ? T.red : T.border}`, borderRadius: 6, background: T.codeBg, color: T.text }} />
                  </td>
                ))}
                <td style={{ ...td, fontWeight: 700 }}>{totals[s]}</td>
                <td style={td}>{(totals[s] / row.length).toFixed(2)}</td>
                <td style={{ ...td, color: pass ? T.green : T.red, fontWeight: 700 }}>{pass ? "PASS" : "FAIL"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 8 }}>
        Change any mark. 👑 = topper (largest total). Green cell = best in that subject. A mark below 40 turns the result to FAIL.
        Try giving Kabir 100 in every subject, or Meera 39 in Physics.
      </div>
    </div>
  );
}

// ── Exercises ──
const HEAD = `        String[] names = {"Anu", "Ravi", "Meera", "Kabir"};
        String[] subjects = {"Java", "Maths", "Physics"};
        int[][] marks = {
            {78, 90, 87},
            {95, 74, 59},
            {91, 88, 94},
            {45, 62, 70}
        };`;
const wrap = (body) => `public class Main {
    public static void main(String[] args) {
${HEAD}
${body}
    }
}`;
const NO_TYPED = [{ re: /"(Anu|Ravi|Meera|Kabir|Java|Maths|Physics):? ?\d/, msg: "Read every number from the arrays, don't type it into a String." }];

export const EXERCISES = {
  totals: {
    id: "totals", kind: "make", title: "Step 1: totals and averages",
    task: <><strong>The question:</strong> from a table of marks (one row per student, one column per subject), work out each student's total and average. For each student print <code>Anu: 255 (85.0)</code>: name, total, and average in brackets. Four lines.</>,
    starter: wrap("        // one line per student"),
    solution: wrap(`        for (int s = 0; s < marks.length; s++) {
            int total = 0;
            for (int j = 0; j < marks[s].length; j++) {
                total += marks[s][j];
            }
            double avg = (double) total / marks[s].length;
            System.out.println(names[s] + ": " + total + " (" + avg + ")");
        }`),
    hints: ["Outer loop over students: s < marks.length. Inner loop over subjects: j < marks[s].length.", "int total = 0; goes INSIDE the outer loop, so each student starts from 0.", "double avg = (double) total / marks[s].length;"],
    tests: [{ expect: "Anu: 255 (85.0)\nRavi: 228 (76.0)\nMeera: 273 (91.0)\nKabir: 177 (59.0)" }],
    requires: [{ re: /names\s*\[\s*\w+\s*\]/, msg: "Print the name from names[s]." }, { re: /\(\s*double\s*\)/, msg: "Cast to double before dividing." }],
    forbids: NO_TYPED,
  },
  topper: {
    id: "topper", kind: "make", title: "Step 2: the topper",
    task: <><strong>The question:</strong> find the student with the largest total in the marks table. Print <code>Topper: Meera with 273</code>.</>,
    starter: wrap(`        int best = 0, bestTotal = -1;
        // find the largest total and remember who`),
    solution: wrap(`        int best = 0, bestTotal = -1;
        for (int s = 0; s < marks.length; s++) {
            int total = 0;
            for (int j = 0; j < marks[s].length; j++) {
                total += marks[s][j];
            }
            if (total > bestTotal) {
                bestTotal = total;
                best = s;
            }
        }
        System.out.println("Topper: " + names[best] + " with " + bestTotal);`),
    hints: ["Work out each student's total exactly as in step 1.", "if (total > bestTotal) { bestTotal = total; best = s; }", "names[best] gives the name."],
    tests: [{ expect: "Topper: Meera with 273" }],
    requires: [{ re: /names\s*\[\s*best\s*\]/, msg: "Print names[best]." }],
    forbids: [{ re: /"Topper: Meera|273/, msg: "Let the loop find the topper." }],
  },
  subjBest: {
    id: "subjBest", kind: "make", title: "Step 3: best in each subject",
    task: <><strong>The question:</strong> find the best mark in each subject and who scored it. Walk <strong>down</strong> each column. For each subject print <code>Java: 95 by Ravi</code>, then Maths, then Physics.</>,
    starter: wrap("        // outer loop: subjects; inner loop: students"),
    solution: wrap(`        for (int j = 0; j < subjects.length; j++) {
            int who = 0;
            for (int s = 1; s < marks.length; s++) {
                if (marks[s][j] > marks[who][j]) {
                    who = s;
                }
            }
            System.out.println(subjects[j] + ": " + marks[who][j] + " by " + names[who]);
        }`),
    hints: ["Outer: for (int j = 0; j < subjects.length; j++). Inner: for (int s = 1; s < marks.length; s++).", "int who = 0; before the inner loop, then if (marks[s][j] > marks[who][j]) who = s;", "subjects[j] + \": \" + marks[who][j] + \" by \" + names[who]"],
    tests: [{ expect: "Java: 95 by Ravi\nMaths: 90 by Anu\nPhysics: 94 by Meera" }],
    requires: [{ re: /subjects\.length/, msg: "Loop over subjects.length in the outer loop." }],
    forbids: [...NO_TYPED, { re: /"\s*by (Ravi|Anu|Meera)/, msg: "Print the name from names[...]." }],
  },
  fixAvg: {
    id: "fixAvg", kind: "fix", title: "Bug: subject averages",
    task: <><strong>The question:</strong> find the class average of each subject (an average down each column). It should print <code>Java average: 77.25</code>, <code>Maths average: 78.5</code>, <code>Physics average: 77.5</code>. It crashes, and after that the decimals vanish.</>,
    starter: wrap(`        for (int j = 0; j < marks.length; j++) {
            int sum = 0;
            for (int s = 0; s < marks.length; s++) {
                sum += marks[s][j];
            }
            double avg = sum / marks.length;
            System.out.println(subjects[j] + " average: " + avg);
        }`),
    solution: wrap(`        for (int j = 0; j < subjects.length; j++) {
            int sum = 0;
            for (int s = 0; s < marks.length; s++) {
                sum += marks[s][j];
            }
            double avg = (double) sum / marks.length;
            System.out.println(subjects[j] + " average: " + avg);
        }`),
    hints: ["Index 3 out of bounds for length 3: marks.length is 4 students, but there are only 3 subjects. The outer loop needs subjects.length (or marks[0].length).", "sum / marks.length is int / int, so 309 / 4 = 77. Cast first: (double) sum / marks.length."],
    tests: [{ expect: "Java average: 77.25\nMaths average: 78.5\nPhysics average: 77.5" }],
    forbids: [{ re: /77\.25|78\.5/, msg: "Let the program compute the averages." }],
  },
  passFail: {
    id: "passFail", kind: "make", title: "Challenge: pass or fail",
    task: <><strong>The question:</strong> decide for each student whether they passed: a student fails if <strong>any</strong> subject is below 40. Change Kabir's Java mark to <code>35</code> in the array. Then, for each student, print <code>Anu: PASS</code> or <code>Kabir: FAIL</code>. Use a <code>boolean</code> flag and <code>break</code>.</>,
    starter: wrap("        // set marks[3][0] = 35; then a flag per student"),
    solution: wrap(`        marks[3][0] = 35;
        for (int s = 0; s < marks.length; s++) {
            boolean pass = true;
            for (int j = 0; j < marks[s].length; j++) {
                if (marks[s][j] < 40) {
                    pass = false;
                    break;
                }
            }
            System.out.println(names[s] + ": " + (pass ? "PASS" : "FAIL"));
        }`),
    hints: ["marks[3][0] = 35; (Kabir is row 3, Java is column 0) — or edit the array line.", "boolean pass = true; at the start of each student; inside the inner loop, if (marks[s][j] < 40) { pass = false; break; }", "Print with the ternary from Lesson 5.4: (pass ? \"PASS\" : \"FAIL\")."],
    tests: [{ expect: "Anu: PASS\nRavi: PASS\nMeera: PASS\nKabir: FAIL" }],
    requires: [{ re: /boolean\s+\w+/, msg: "Use a boolean flag." }, { re: /\bbreak\s*;/, msg: "break out once a failing mark is found." }, { re: /<\s*40/, msg: "Fail means a mark below 40." }],
    forbids: [{ re: /"(Anu|Ravi|Meera|Kabir): (PASS|FAIL)"/, msg: "Print names[s] and the result, not typed lines." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "CAPSTONE", title: "The class marks register",
    blocks: [
      <P>Everything from Module 7 in one real program. First, the spec and the tools you'll need:</P>,
      <Mission />,
      <KeyIdea>Two parallel arrays share an index: <code>names[s]</code> and <code>marks[s]</code> are the same student. That's how a number turns back into a name.</KeyIdea>,
    ],
  },
  {
    label: "Build in Steps", kicker: "ONE IDEA AT A TIME", title: "Three versions",
    blocks: [
      <P>Don't write it all at once. Each version adds one idea to the last:</P>,
      <Steps />,
      <KeyIdea>Row-wise (per student): outer loop = rows. Column-wise (per subject): outer loop = columns. Same grid, loops swapped.</KeyIdea>,
    ],
  },
  {
    label: "Play It", kicker: "THE FINISHED PROGRAM", title: "Your register, live",
    blocks: [
      <P>This is what your program computes. Edit the marks and watch every answer update:</P>,
      <Register />,
      <KeyIdea>A program built on <code>.length</code> works for any class size: add a fifth student row and a fifth name, and nothing else changes.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "BUILD IT", title: "Write the register",
    blocks: [
      <P>Same data in every exercise. Build it step by step, then take the challenge.</P>,
      E.totals,
      E.topper,
      E.subjBest,
      E.fixAvg,
      E.passFail,
      <KeyIdea>You can store, walk, search, sort and summarise a whole class. Next: the Module 7 Theory Corner, with the exam answer "Describe arrays and their types".</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "names[2] and marks[2] refer to…", options: ["Different students", "The same student: the arrays share the index", "The third subject", "Nothing, it's a compile error"], answer: 1, explain: "Parallel arrays: index 2 is Meera in names and Meera's row in marks." },
  { q: "To find each SUBJECT's highest mark, the outer loop should run over…", options: ["Students (rows)", "Subjects (columns)", "Both at once", "It doesn't matter"], answer: 1, explain: "One answer per subject means one outer round per column; the inner loop walks down the students." },
  { q: "Why is int total = 0; inside the outer loop?", options: ["So each student's total starts from 0", "Java requires it", "To make it faster", "So it can be printed"], answer: 0, explain: "Outside, totals would pile up from student to student (the Lesson 7.4 row-totals bug)." },
  { q: "The marks sheet gets a 5th student. What must change in a program built on .length?", options: ["Every loop", "Only the arrays: add a name and a row", "The averages formula", "Nothing works any more"], answer: 1, explain: "Loops using marks.length and marks[s].length adjust themselves." },
];

export default function Unit7_6(props) {
  return (
    <LessonShell {...props} unitId="Unit7_6" crumb="MODULE 7 › LESSON 7.6" title="Capstone: The Marks Register"
      sections={sections} quiz={quiz}
      next={{ title: "Module 7 Theory Corner", text: "\"Describe arrays and their types\", 1-D vs 2-D, C arrays vs Java arrays: the exam answers, part by part." }} />
  );
}
