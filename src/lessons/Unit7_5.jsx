import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const cell = (col) => ({
  width: 46, height: 40, display: "flex", alignItems: "center", justifyContent: "center",
  border: `2px solid ${col || T.border}`, background: col ? tint(col, "1C") : T.card, borderRadius: 8,
  fontFamily: CODE_FONT, fontWeight: 700, fontSize: 15, transition: "all .2s",
});
const Grid = ({ m, name, col = () => null, show = () => true }) => (
  <div>
    <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, marginBottom: 4 }}>{name}</div>
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {m.map((row, r) => (
        <div key={r} style={{ display: "flex", gap: 5 }}>
          {row.map((v, c) => <div key={c} style={cell(col(r, c))}>{show(r, c) ? v : ""}</div>)}
        </div>
      ))}
    </div>
  </div>
);

// ── Add / subtract, cell by cell ──
const A = [[3, 8, 1], [6, 2, 9]], B = [[5, 4, 7], [2, 6, 3]];
function AddSub() {
  const [op, setOp] = useState("+");
  const [k, setK] = useState(0);
  const n = 6, done = k >= n;
  const cur = Math.min(k, n - 1), r = Math.floor(cur / 3), c = cur % 3;
  const res = A.map((row, y) => row.map((v, x) => (op === "+" ? v + B[y][x] : v - B[y][x])));
  const hot = (y, x) => (!done && y === r && x === c ? T.amber : null);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        <button onClick={() => { setOp("+"); setK(0); }} style={pill(op === "+", T.green)}>Addition</button>
        <button onClick={() => { setOp("-"); setK(0); }} style={pill(op === "-", T.red)}>Subtraction</button>
      </div>
      <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
        <Grid m={A} name="a" col={hot} />
        <div style={{ fontSize: 26, fontWeight: 700, color: T.slate }}>{op}</div>
        <Grid m={B} name="b" col={hot} />
        <div style={{ fontSize: 26, fontWeight: 700, color: T.slate }}>=</div>
        <Grid m={res} name="sum" col={(y, x) => (hot(y, x) ? T.amber : y * 3 + x < k ? T.green : null)} show={(y, x) => y * 3 + x < k || (!done && y === r && x === c)} />
      </div>
      <div style={{ fontFamily: CODE_FONT, fontSize: 14, margin: "10px 0", minHeight: 22 }}>
        {done ? <span style={{ color: T.green }}>All 6 cells done: 2 rows × 3 columns, one line of arithmetic each.</span>
          : <>sum[{r}][{c}] = a[{r}][{c}] {op} b[{r}][{c}] = {A[r][c]} {op} {B[r][c]} = <strong>{res[r][c]}</strong></>}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setK(Math.min(n, k + 1))} style={btnStyle(done ? T.muted : T.navy, "#fff", done)} disabled={done}>Next cell ▶</button>
        <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
    </div>
  );
}

// ── Size check ──
function SizeCheck() {
  const [same, setSame] = useState(true);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
        <button onClick={() => setSame(true)} style={pill(same, T.green)}>2×3 + 2×3</button>
        <button onClick={() => setSame(false)} style={pill(!same, T.red)}>2×3 + 3×2</button>
      </div>
      <div style={{ fontSize: 14, color: same ? T.green : T.red, lineHeight: 1.6 }}>
        {same ? "Same rows, same columns: every cell has a partner. ✓"
          : <>No partner for a[0][2]: b's row 0 has only 2 boxes. Java stops with <code>ArrayIndexOutOfBoundsException: Index 2 out of bounds for length 2</code>. Check <code>a.length == b.length &amp;&amp; a[0].length == b[0].length</code> first.</>}
      </div>
    </div>
  );
}

// ── Diagonals ──
function Diagonals() {
  const [n, setN] = useState(3);
  const [which, setWhich] = useState("main");
  const m = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => ((r * 7 + c * 3) % 9) + 1));
  const onMain = (r, c) => r === c, onOther = (r, c) => r + c === n - 1;
  const test = which === "main" ? onMain : onOther;
  const picked = [];
  m.forEach((row, r) => row.forEach((v, c) => { if (test(r, c)) picked.push(v); }));
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 10 }}>
        <button onClick={() => setWhich("main")} style={pill(which === "main", T.blue)}>Main diagonal ↘</button>
        <button onClick={() => setWhich("other")} style={pill(which === "other", T.purple)}>Secondary diagonal ↙</button>
        <label style={{ fontSize: 14, color: T.slate, marginLeft: 8 }}>n = <strong>{n}</strong>
          <input type="range" min={2} max={6} value={n} onChange={(e) => setN(+e.target.value)} style={{ width: 120, marginLeft: 6, accentColor: T.blue, verticalAlign: "middle" }} />
        </label>
      </div>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {m.map((row, r) => (
            <div key={r} style={{ display: "flex", gap: 5 }}>
              {row.map((v, c) => (
                <div key={c} style={{ ...cell(test(r, c) ? (which === "main" ? T.blue : T.purple) : null), flexDirection: "column", height: 46 }}>
                  {v}<span style={{ fontSize: 9, fontFamily: MONO, color: T.muted, fontWeight: 400 }}>{r},{c}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ flex: "1 1 220px" }}>
          <div style={{ fontFamily: CODE_FONT, fontSize: 15, marginBottom: 6 }}>if ({which === "main" ? "r == c" : `r + c == n - 1`})</div>
          <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 6 }}>{which === "main" ? "Row number equals column number: (0,0), (1,1), (2,2)…" : `Row + column is always ${n - 1}: (0,${n - 1}), (1,${n - 2})… So the column is n - 1 - r.`}</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 15 }}>sum = {picked.join(" + ")} = <strong>{picked.reduce((a, b) => a + b, 0)}</strong></div>
          <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Only {n} of the {n * n} cells. One loop is enough: <code>m[i][i]</code> or <code>m[i][n - 1 - i]</code>.</div>
        </div>
      </div>
    </div>
  );
}

// ── Exercises ──
const ADD = `public class Main {
    public static void main(String[] args) {
        int[][] a = {{1, 2}, {3, 4}};
        int[][] b = {{5, 6}, {7, 8}};
        int[][] sum = new int[2][2];
        for (int r = 0; r < a.length; r++) {
            for (int c = 0; c < a[r].length; c++) {
                sum[r][c] = a[r][c] + b[r][c];
                System.out.print(sum[r][c] + " ");
            }
            System.out.println();
        }
    }
}`;

const PRED = `public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {2, 7, 1},
            {9, 4, 6},
            {3, 8, 5}
        };
        int n = m.length;
        for (int i = 0; i < n; i++) {
            System.out.println(m[i][i] + " " + m[i][n - 1 - i]);
        }
    }
}`;

export const EXERCISES = {
  add: {
    id: "add", kind: "type", title: "Matrix addition",
    task: <><strong>The question:</strong> add two 2 x 2 matrices cell by cell and print the result matrix (the question-bank program). Once it runs, change <code>+</code> to <code>-</code>: subtraction is the same program.</>,
    show: ADD, typeLines: [1, 5, 8], solution: ADD,
    hints: ["int[][] sum = new int[2][2]; makes the result grid.", "sum[r][c] = a[r][c] + b[r][c]; inside both loops."],
    tests: [{ expect: "6 8\n10 12" }],
    requires: [{ re: /a\s*\[\s*r\s*\]\s*\[\s*c\s*\]\s*\+\s*b\s*\[\s*r\s*\]\s*\[\s*c\s*\]/, msg: "Add matching cells: a[r][c] + b[r][c]." }],
  },
  sub: {
    id: "sub", kind: "make", title: "Make: matrix subtraction",
    task: <><strong>The question:</strong> subtract one matrix from another, cell by cell, and print the result. Subtract <code>b</code> from <code>a</code> (both 2 x 3). Make the result grid with <code>new int[a.length][a[0].length]</code>, fill it, and print it row by row. Expected: <code>8 6 4</code> then <code>2 0 -2</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int[][] a = {{9, 8, 7}, {6, 5, 4}};
        int[][] b = {{1, 2, 3}, {4, 5, 6}};
        // make diff, fill it, print it
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int[][] a = {{9, 8, 7}, {6, 5, 4}};
        int[][] b = {{1, 2, 3}, {4, 5, 6}};
        int[][] diff = new int[a.length][a[0].length];
        for (int r = 0; r < a.length; r++) {
            for (int c = 0; c < a[r].length; c++) {
                diff[r][c] = a[r][c] - b[r][c];
                System.out.print(diff[r][c] + " ");
            }
            System.out.println();
        }
    }
}`,
    hints: ["int[][] diff = new int[a.length][a[0].length];", "diff[r][c] = a[r][c] - b[r][c];", "print each cell with a space; println after each row."],
    tests: [{ expect: "8 6 4\n2 0 -2" }],
    requires: [{ re: /new\s+int\s*\[\s*a\.length\s*\]\s*\[\s*a\s*\[\s*0\s*\]\.length\s*\]/, msg: "Size the result with new int[a.length][a[0].length]." }, { re: /-\s*b\s*\[/, msg: "Subtract the matching cell of b." }],
    forbids: [{ re: /"8 6/, msg: "Let the loops print the result." }],
  },
  pred: {
    id: "pred", kind: "predict", title: "Predict: both diagonals at once",
    task: <><strong>The question:</strong> for each row of a 3 x 3 matrix, the program prints the cell on the main diagonal and the cell on the secondary diagonal. What are the three lines?</>,
    code: PRED, solution: "2 1\n4 4\n5 3",
    hints: ["i = 0: m[0][0] and m[0][2].", "i = 1: m[1][1] and m[1][1]: the centre sits on both diagonals."],
  },
  fixDiag: {
    id: "fixDiag", kind: "fix", title: "Bug: diagonal sums",
    task: <><strong>The question:</strong> add up the main diagonal and the secondary diagonal of a square matrix. It should print <code>Main: 11</code> and <code>Other: 8</code>. javac stops first; then the secondary sum is wrong.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {2, 7, 1},
            {9, 4, 6},
            {3, 8, 5}
        };
        int n = m.length;
        int main = 0, other = 0;
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                if (r = c) {
                    main += m[r][c];
                }
                if (r + c == n) {
                    other += m[r][c];
                }
            }
        }
        System.out.println("Main: " + main);
        System.out.println("Other: " + other);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {2, 7, 1},
            {9, 4, 6},
            {3, 8, 5}
        };
        int n = m.length;
        int main = 0, other = 0;
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                if (r == c) {
                    main += m[r][c];
                }
                if (r + c == n - 1) {
                    other += m[r][c];
                }
            }
        }
        System.out.println("Main: " + main);
        System.out.println("Other: " + other);
    }
}`,
    hints: ["incompatible types: int cannot be converted to boolean. = assigns; == compares (Lesson 5.3).", "With n = 3, the secondary cells are (0,2), (1,1), (2,0): r + c is 2, which is n - 1."],
    tests: [{ expect: "Main: 11\nOther: 8" }],
    forbids: [{ re: /"Main: 11"|"Other: 8"/, msg: "Let the loops add up the sums." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Add & Subtract", kicker: "CELL BY CELL", title: "Partners in the same seat",
    blocks: [
      <P>Two matrices of the same size add up cell by cell: the cell at row r, column c in one plus the cell at the same place in the other. The nested walk from Lesson 7.4 does it:</P>,
      <AddSub />,
      <SizeCheck />,
      <KeyIdea><code>sum[r][c] = a[r][c] + b[r][c];</code> inside the two loops. Subtraction changes only the <code>+</code>. Both grids must have the <strong>same rows and columns</strong>.</KeyIdea>,
    ],
  },
  {
    label: "Diagonals", kicker: "SQUARE MATRICES", title: "r == c and r + c == n − 1",
    blocks: [
      <P>A square matrix has two diagonals. Switch between them, change the size, and read the rule off the little (row, col) labels:</P>,
      <Diagonals />,
      <Note color={T.purple} icon="💡">Exam favourite: when n is odd, the centre cell is on <strong>both</strong> diagonals. If a question asks for the sum of both diagonals together, count it only once.</Note>,
      <KeyIdea>Main diagonal: <code>m[i][i]</code>. Secondary: <code>m[i][n - 1 - i]</code>. One loop of n rounds, no need to visit all n × n cells.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "The QB matrix programs",
    blocks: [
      <P>Addition, subtraction and the diagonal sums.</P>,
      E.add,
      E.sub,
      E.pred,
      E.fixDiag,
      <KeyIdea>You now have every array tool. The capstone uses them all at once: a class marks register in Lesson 7.6.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "When can two matrices be added?", options: ["Always", "When they have the same number of rows and columns", "Only when they are square", "When the first has more rows"], answer: 1, explain: "Every cell needs a partner at the same [r][c], so the shapes must match." },
  { q: "In a 4×4 matrix, which cell is NOT on the secondary diagonal?", options: ["m[0][3]", "m[1][2]", "m[2][2]", "m[3][0]"], answer: 2, explain: "Secondary cells have r + c == 3. For m[2][2], 2 + 2 = 4. It's on the main diagonal." },
  { q: "Which expression gives the main-diagonal cell of row i?", options: ["m[i][0]", "m[i][i]", "m[0][i]", "m[i][n - i]"], answer: 1, explain: "On the main diagonal the row and column numbers are equal." },
  { q: "if (r = c) in Java gives…", options: ["A compile error: int cannot be converted to boolean", "true when r equals c", "Always true", "A run-time exception"], answer: 0, explain: "= assigns an int; an if needs a boolean. In C this compiles and silently misbehaves; Java refuses it." },
];

export default function Unit7_5(props) {
  return (
    <LessonShell {...props} unitId="Unit7_5" crumb="MODULE 7 › LESSON 7.5" title="Matrix Programs: Add, Subtract, Diagonals"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 7.6 — Capstone: The Marks Register", text: "Four students, three subjects, one 2-D array: totals, averages, the topper and each subject's best score." }} />
  );
}
