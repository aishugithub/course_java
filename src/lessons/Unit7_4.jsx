import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const cellStyle = (col, big) => ({
  width: big ? 54 : 46, height: big ? 46 : 40, display: "flex", alignItems: "center", justifyContent: "center",
  border: `2px solid ${col || T.border}`, background: col ? tint(col, "1C") : T.card, borderRadius: 8,
  fontFamily: CODE_FONT, fontWeight: 700, fontSize: 15, transition: "all .2s",
});

// ── Seating chart: click a seat ──
const SEATS = [["Anu", "Ravi", "Meera", "Kabir"], ["Zoya", "Dev", "Isha", "Arjun"], ["Neel", "Tara", "Om", "Riya"]];
function Seating() {
  const [sel, setSel] = useState([1, 2]);
  const [r, c] = sel;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "inline-block", padding: "4px 16px", background: T.deep, borderRadius: 6, fontFamily: MONO, fontSize: 11, color: T.bronze, marginBottom: 8, marginLeft: 46 }}>BOARD</div>
      <div style={{ display: "grid", gridTemplateColumns: `40px repeat(4, minmax(56px, 80px))`, gap: 6, alignItems: "center" }}>
        <div />
        {[0, 1, 2, 3].map((x) => <div key={x} style={{ fontFamily: MONO, fontSize: 11, textAlign: "center", color: x === c ? T.blue : T.muted }}>col {x}</div>)}
        {SEATS.map((row, y) => [
          <div key={"r" + y} style={{ fontFamily: MONO, fontSize: 11, color: y === r ? T.teal : T.muted }}>row {y}</div>,
          ...row.map((n, x) => {
            const on = y === r && x === c, line = y === r || x === c;
            return (
              <div key={n} onClick={() => setSel([y, x])} style={{ cursor: "pointer", textAlign: "center", padding: "8px 4px", borderRadius: 8, fontSize: 13.5, fontWeight: on ? 700 : 500,
                border: `2px solid ${on ? T.amber : line ? tint(T.blue, "55") : T.border}`, background: on ? tint(T.amber, "28") : line ? tint(T.blue, "08") : T.card }}>{n}</div>
            );
          }),
        ])}
      </div>
      <div style={{ fontFamily: CODE_FONT, fontSize: 17, marginTop: 10 }}>seat[<span style={{ color: T.teal }}>{r}</span>][<span style={{ color: T.blue }}>{c}</span>] → "{SEATS[r][c]}"</div>
      <div style={{ fontSize: 13.5, color: T.slate }}>Row first, then column. Row {r} is the {["first", "second", "third"][r]} bench from the board; column {c} is seat {c + 1} from the left.</div>
    </div>
  );
}

// ── Array of arrays in memory ──
function Memory() {
  const [jag, setJag] = useState(false);
  const rows = jag ? [[1, 2], [3, 4, 5, 6], [7]] : [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
        <button onClick={() => setJag(false)} style={{ ...pill(!jag, T.blue), fontFamily: CODE_FONT }}>int[][] m = new int[3][3];</button>
        <button onClick={() => setJag(true)} style={{ ...pill(jag, T.purple), fontFamily: CODE_FONT }}>jagged: rows of 2, 4, 1</button>
      </div>
      <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ border: `2px solid ${T.teal}`, borderRadius: 8, padding: "6px 10px", fontFamily: CODE_FONT, fontWeight: 700 }}>m ──→</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {rows.map((row, y) => (
            <div key={y} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ ...cellStyle(T.teal), width: 70, fontSize: 12.5 }}>m[{y}] ─→</div>
              {row.map((v, x) => <div key={x} style={cellStyle(jag ? T.purple : T.blue)}>{v}</div>)}
              <span style={{ fontFamily: MONO, fontSize: 11, color: T.muted }}>m[{y}].length = {row.length}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 8 }}>
        <code>m.length</code> = {rows.length} (how many rows). {jag ? <>Each row is its own array, so rows can have different lengths. Made with <code>new int[3][]</code>, then <code>m[0] = new int[2];</code> and so on.</> : <>Each <code>m[r]</code> is a whole 1-D array; <code>m[0].length</code> = 3 (columns).</>}
      </div>
    </div>
  );
}

// ── Nested walk: the clock ──
const G = [[1, 2, 3], [4, 5, 6]];
function Walk() {
  const [k, setK] = useState(0);
  const total = G.length * G[0].length;
  const done = k >= total;
  const r = Math.floor(Math.min(k, total - 1) / 3), c = Math.min(k, total - 1) % 3;
  const printed = [];
  for (let s = 0; s < k; s++) { const y = Math.floor(s / 3), x = s % 3; printed[y] = (printed[y] || "") + G[y][x] + " "; }
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div className="fh-two">
        <div>
          <pre style={{ fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: 0 }}>{`for (int r = 0; r < m.length; r++) {        // hour hand
    for (int c = 0; c < m[r].length; c++) { // minute hand
        System.out.print(m[r][c] + " ");
    }
    System.out.println();                   // new line per row
}`}</pre>
          <div style={{ display: "flex", gap: 8, marginTop: 10, alignItems: "center", flexWrap: "wrap" }}>
            <button onClick={() => setK(Math.min(total, k + 1))} style={btnStyle(done ? T.muted : T.navy, "#fff", done)} disabled={done}>Next step ▶</button>
            <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>Reset</button>
            <span style={{ fontFamily: CODE_FONT, fontSize: 14 }}>{done ? "done" : <>r = <strong style={{ color: T.teal }}>{r}</strong>, c = <strong style={{ color: T.blue }}>{c}</strong></>}</span>
          </div>
        </div>
        <div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {G.map((row, y) => (
              <div key={y} style={{ display: "flex", gap: 6 }}>
                {row.map((v, x) => {
                  const s = y * 3 + x;
                  return <div key={x} style={cellStyle(!done && s === k ? T.amber : s < k ? T.green : null, true)}>{v}</div>;
                })}
              </div>
            ))}
          </div>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze, marginTop: 10 }}>OUTPUT</div>
          <pre style={{ fontFamily: CODE_FONT, fontSize: 14, background: T.termBg, color: T.termText, borderRadius: 8, padding: "8px 12px", minHeight: 48, margin: 0 }}>{printed.join("\n")}</pre>
        </div>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 6 }}>Like a clock: the minute hand (c) does a full round for every single tick of the hour hand (r).</div>
    </div>
  );
}

// ── Labelled break: stop the whole search ──
const SG = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
function runSearch(labelled) {
  const visited = [], found = [];
  outer: for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      visited.push(`${r}${c}`);
      if (SG[r][c] > 4) {
        found.push(`${r}${c}`);
        if (labelled) break outer;
        break;
      }
    }
  }
  return { visited, found };
}
function StopSearch() {
  const [lab, setLab] = useState(false);
  const [k, setK] = useState(99);
  const { visited, found } = runSearch(lab);
  const shown = visited.slice(0, k);
  const out = found.filter((f) => shown.includes(f)).map((f) => `${f[0]},${f[1]}`);
  const done = k >= visited.length;
  const pick = (v) => { setLab(v); setK(0); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
        <button onClick={() => pick(false)} style={{ ...pill(!lab, T.red), fontFamily: CODE_FONT }}>break;</button>
        <button onClick={() => pick(true)} style={{ ...pill(lab, T.green), fontFamily: CODE_FONT }}>break search;</button>
      </div>
      <div className="fh-two">
        <div>
          <pre style={{ fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: 0 }}>{`${lab ? "search:\n" : ""}for (int r = 0; r < m.length; r++) {
    for (int c = 0; c < m[r].length; c++) {
        if (m[r][c] > 4) {
            System.out.println(r + "," + c);
            ${lab ? "break search;   // leave BOTH loops" : "break;          // leaves the inner loop only"}
        }
    }
}`}</pre>
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <button onClick={() => setK(Math.min(visited.length, k + 1))} style={btnStyle(done ? T.muted : T.navy, "#fff", done)} disabled={done}>Next cell ▶</button>
            <button onClick={() => setK(visited.length)} style={btnStyle(T.card, T.navy)}>Run to the end</button>
          </div>
        </div>
        <div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {SG.map((row, y) => (
              <div key={y} style={{ display: "flex", gap: 6 }}>
                {row.map((v, x) => {
                  const id = `${y}${x}`, seen = shown.includes(id), hit = seen && found.includes(id);
                  return <div key={x} style={cellStyle(hit ? T.amber : seen ? T.green : null, true)}>{v}</div>;
                })}
              </div>
            ))}
          </div>
          <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.bronze, marginTop: 10 }}>OUTPUT</div>
          <pre style={{ fontFamily: CODE_FONT, fontSize: 14, background: T.termBg, color: T.termText, borderRadius: 8, padding: "8px 12px", minHeight: 48, margin: 0 }}>{out.join("\n")}</pre>
        </div>
      </div>
      <div style={{ fontSize: 13.5, color: done && !lab ? T.red : T.slate, marginTop: 6 }}>
        {!done ? "Green: cells checked so far. Amber: a cell bigger than 4." : lab
          ? "break search; jumped out of both loops at once: one answer, and row 2 is never even looked at."
          : "Two answers! break left only the inner loop, so the outer loop went on to row 2 and found 7 as well."}
      </div>
    </div>
  );
}

// ── Exercises ──
const FIND = `public class Main {
    public static void main(String[] args) {
        int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        int target = 5;

        search:
        for (int r = 0; r < m.length; r++) {
            for (int c = 0; c < m[r].length; c++) {
                if (m[r][c] == target) {
                    System.out.println(r + "," + c);
                    break search;
                }
            }
        }
    }
}`;

const GRID =`public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        for (int r = 0; r < m.length; r++) {
            for (int c = 0; c < m[r].length; c++) {
                System.out.print(m[r][c] + " ");
            }
            System.out.println();
        }
    }
}`;

const PRED = `public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {10, 20, 30},
            {40, 50, 60}
        };
        System.out.println(m.length);
        System.out.println(m[0].length);
        System.out.println(m[1][2]);
        m[0][1] = m[1][0] + 1;
        System.out.println(m[0][1]);
    }
}`;

export const EXERCISES = {
  grid: {
    id: "grid", kind: "type", title: "Print a matrix",
    task: <><strong>The question:</strong> print a 3 x 3 matrix row by row, with nested loops. Once it runs, add a row <code>{"{"}10, 11, 12{"}"}</code>: the loops adjust by themselves because they use <code>m.length</code>.</>,
    show: GRID, typeLines: [3, 8, 9, 10, 12], solution: GRID,
    hints: ["Each row is {…} inside the outer {…}, separated by commas.", "print (no ln) inside the inner loop; println after it."],
    tests: [{ expect: "1 2 3\n4 5 6\n7 8 9" }],
    requires: [{ re: /int\s*\[\]\s*\[\]\s*m/, msg: "Declare m as int[][]." }, { re: /m\.length/, msg: "Loop rows up to m.length." }],
  },
  pred: {
    id: "pred", kind: "predict", title: "Predict: rows, columns, cells",
    task: <><strong>The question:</strong> for a 2 x 3 grid, what are the number of rows, the number of columns, one cell, and a cell after it is changed? Four lines. Row first, then column, and count from 0.</>,
    code: PRED, solution: "2\n3\n60\n41",
    hints: ["m.length counts rows; m[0].length counts the boxes in row 0.", "m[1][2] is row 1 (second row), column 2 (third box).", "m[1][0] is 40."],
  },
  fixRows: {
    id: "fixRows", kind: "fix", title: "Bug: row totals",
    task: <><strong>The question:</strong> add up each row of a matrix and print the row totals. It should print <code>Row 1: 10</code> and <code>Row 2: 26</code>. It crashes first; after that, row 2's total is too big.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3, 4},
            {5, 6, 7, 8}
        };
        int sum = 0;
        for (int r = 0; r < m[0].length; r++) {
            for (int c = 0; c < m[r].length; c++) {
                sum += m[r][c];
            }
            System.out.println("Row " + (r + 1) + ": " + sum);
        }
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3, 4},
            {5, 6, 7, 8}
        };
        for (int r = 0; r < m.length; r++) {
            int sum = 0;
            for (int c = 0; c < m[r].length; c++) {
                sum += m[r][c];
            }
            System.out.println("Row " + (r + 1) + ": " + sum);
        }
    }
}`,
    hints: ["Index 2 out of bounds for length 2: there are only 2 rows. The row loop needs m.length, not m[0].length (that's 4 columns).", "Row 2 prints 36 = 10 + 26: sum never went back to 0. Move int sum = 0; inside the row loop."],
    tests: [{ expect: "Row 1: 10\nRow 2: 26" }],
    forbids: [{ re: /"Row 1: 10"|26/, msg: "Let the loops add up the totals." }],
  },
  maxCell: {
    id: "maxCell", kind: "make", title: "Make: the hottest cell",
    task: <><strong>The question:</strong> find the largest value in a 2D array, and the row and column where it is. Daily sales grid (3 shops x 3 days): <code>{"{"}{"{"}12, 45, 7{"}"}, {"{"}33, 9, 61{"}"}, {"{"}28, 50, 14{"}"}{"}"}</code>. Print <code>Largest: 61 at row 2, column 3</code> (counting from 1 for people).</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int[][] s = {
            {12, 45, 7},
            {33, 9, 61},
            {28, 50, 14}
        };
        int max = s[0][0];
        int row = 0, col = 0;
        // nested loops
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int[][] s = {
            {12, 45, 7},
            {33, 9, 61},
            {28, 50, 14}
        };
        int max = s[0][0];
        int row = 0, col = 0;
        for (int r = 0; r < s.length; r++) {
            for (int c = 0; c < s[r].length; c++) {
                if (s[r][c] > max) {
                    max = s[r][c];
                    row = r;
                    col = c;
                }
            }
        }
        System.out.println("Largest: " + max + " at row " + (row + 1) + ", column " + (col + 1));
    }
}`,
    hints: ["Same as Lesson 7.2's best over, with two indexes instead of one.", "if (s[r][c] > max) { max = s[r][c]; row = r; col = c; }", "Print row + 1 and col + 1, each in brackets."],
    tests: [{ expect: "Largest: 61 at row 2, column 3" }],
    requires: [{ re: /s\.length/, msg: "Loop rows up to s.length." }, { re: /s\s*\[\s*r\s*\]\s*\.length/, msg: "Loop columns up to s[r].length." }],
    forbids: [{ re: /"Largest: 61|row 2|column 3"/, msg: "Print the variables, not typed numbers." }],
  },
  findValue: {
    id: "findValue", kind: "type", title: "Find it, then stop",
    task: <><strong>The question:</strong> find where the number <code>5</code> is in a 3 x 3 grid and print its row and column (counting from 0), then stop searching at once. Once it runs, set <code>target</code> to <code>9</code>, then to <code>10</code>: what prints when the number isn't there?</>,
    show: FIND, typeLines: [6, 7, 11, 16], solution: FIND,
    hints: ["The label is a name and a colon on the line just before the outer for: search:", "break search; (the label's name, no colon) leaves both loops."],
    tests: [{ expect: "1,1" }],
    requires: [{ re: /search\s*:\s*for\b/, msg: "Put the label search: right before the outer for loop." }, { re: /break\s+search\s*;/, msg: "Leave both loops with break search;" }],
  },
  fixSeat: {
    id: "fixSeat", kind: "fix", title: "Bug: two first seats?",
    task: <><strong>The question:</strong> in a small cinema hall (<code>1</code> = booked, <code>0</code> = free), find the FIRST free seat, going row by row, and print it counting from 1. It should print only <code>First free seat: row 2, seat 2</code>, but it prints two "first" seats. Make the search stop at the first one with a labelled break.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int[][] hall = {
            {1, 1, 1},
            {1, 0, 1},
            {0, 1, 0}
        };
        for (int r = 0; r < hall.length; r++) {
            for (int c = 0; c < hall[r].length; c++) {
                if (hall[r][c] == 0) {
                    System.out.println("First free seat: row " + (r + 1) + ", seat " + (c + 1));
                    break;
                }
            }
        }
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int[][] hall = {
            {1, 1, 1},
            {1, 0, 1},
            {0, 1, 0}
        };
        seats:
        for (int r = 0; r < hall.length; r++) {
            for (int c = 0; c < hall[r].length; c++) {
                if (hall[r][c] == 0) {
                    System.out.println("First free seat: row " + (r + 1) + ", seat " + (c + 1));
                    break seats;
                }
            }
        }
    }
}`,
    hints: ["The plain break leaves only the inner (seat) loop; the row loop goes on to row 3.", "Give the outer loop a name: a line like  seats:  just before it.", "Change break; to break seats;"],
    tests: [{ expect: "First free seat: row 2, seat 2" }],
    requires: [{ re: /\b[A-Za-z_]\w*\s*:\s*for\b/, msg: "Put a label (a name and a colon) right before the outer for loop." }, { re: /break\s+[A-Za-z_]\w*\s*;/, msg: "Use break with the label's name." }],
    forbids: [{ re: /row 2, seat 2/, msg: "Let the loops find the seat; don't type the answer." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Rows & Columns", kicker: "THE NEED", title: "A seating chart in one variable",
    blocks: [
      <P>A 1-D array is one bench. A classroom has several benches: rows <em>and</em> columns. Two indexes find any seat. Click around:</P>,
      <Seating />,
      <KeyIdea>A 2-D array is a grid: <code>m[row][col]</code>. <strong>Row first, column second</strong>, both counted from 0.</KeyIdea>,
    ],
  },
  {
    label: "Array of Arrays", kicker: "IN MEMORY", title: "Each row is its own array",
    blocks: [
      <P>Java doesn't really have a grid. It has an <strong>array whose boxes hold arrows to other arrays</strong>, one per row:</P>,
      <Memory />,
      <Note color={T.orange} icon="🔁">C vs Java: a C 2-D array is one solid block of memory, every row the same length, and C won't stop you reading <code>m[0][5]</code> in a 3-column grid (you just get row 1's data). Java's rows are separate arrays, can differ in length (jagged), and every index is checked.</Note>,
      <KeyIdea><code>m.length</code> = number of rows; <code>m[r].length</code> = boxes in row r. Use <code>m[r].length</code> in the inner loop and jagged arrays work too.</KeyIdea>,
    ],
  },
  {
    label: "Nested Walk", kicker: "TWO LOOPS", title: "Row by row, cell by cell",
    blocks: [
      <P>From Lesson 6.3's loops: put one loop inside another. Step through and watch the output build line by line:</P>,
      <Walk />,
      <KeyIdea>Outer loop = rows, inner loop = columns. <code>print</code> inside the inner loop, <code>println</code> after it ends each row.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Grids in code",
    blocks: [
      <P>Four programs, all with the same two loops.</P>,
      E.grid,
      E.pred,
      E.fixRows,
      E.maxCell,
    ],
  },
  {
    label: "Stop the Search", kicker: "LABELLED BREAK", title: "Found it: leave both loops",
    blocks: [
      <P>Lesson 6.5 showed that <code>break</code> leaves the loop it is in. In a nested walk that is only the <strong>inner</strong> loop: the outer loop carries on with the next row. Find the first cell bigger than 4, both ways:</P>,
      <StopSearch />,
      <P>A <strong>label</strong> is a name with a colon, written just before a loop. <code>break label;</code> leaves that loop, however deep inside it you are. <code>continue label;</code> skips straight to the next round of that loop.</P>,
      <CodeBlock title="break and continue with a label" code={`search:                              // the label names the OUTER loop
for (int r = 0; r < m.length; r++) {
    for (int c = 0; c < m[r].length; c++) {
        if (m[r][c] == target) {
            System.out.println(r + "," + c);
            break search;                // leave BOTH loops: the search is over
        }
    }
}

rows:
for (int r = 0; r < m.length; r++) {
    for (int c = 0; c < m[r].length; c++) {
        if (m[r][c] < 0) {
            continue rows;               // skip the rest of THIS row, go to the next row
        }
        System.out.print(m[r][c] + " ");
    }
}`} />,
      <Note color={T.orange} icon="🔁">C vs Java: C needs a <code>goto</code> or a flag variable to get out of two loops. Java has no <code>goto</code>; a labelled <code>break</code> does the job, and it can only jump OUT of a loop, never into the middle of code.</Note>,
      E.findValue,
      E.fixSeat,
      <KeyIdea>Plain <code>break</code> leaves one loop. <code>break label;</code> leaves the loop with that label, and every loop inside it. Two grids of the same size can be added cell by cell: matrix addition, subtraction and the diagonals are next, in Lesson 7.5.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "int[][] m = new int[3][4]; How many rows and columns?", options: ["3 rows, 4 columns", "4 rows, 3 columns", "12 rows", "3 rows, 3 columns"], answer: 0, explain: "The first size is rows, the second is columns: 3 × 4 = 12 boxes." },
  { q: "For the same m, what is m[0].length?", options: ["3", "4", "12", "0"], answer: 1, explain: "m[0] is row 0, a 1-D array of 4 boxes." },
  { q: "Which is the last valid cell of new int[3][4]?", options: ["m[3][4]", "m[2][3]", "m[4][3]", "m[3][3]"], answer: 1, explain: "Rows 0–2, columns 0–3." },
  { q: "Inside two nested loops, the inner loop runs break; when it finds a match. What happens next?", options: ["Both loops stop", "Only the inner loop stops; the outer loop goes on to its next round", "The program ends", "The inner loop starts again from 0"], answer: 1, explain: "A plain break leaves only the loop it is in. To leave both, label the outer loop (search:) and write break search;" },
  { q: "What makes a jagged array possible in Java?", options: ["Each row is a separate array, so each can have its own length", "The JVM pads short rows", "Only String arrays can be jagged", "It isn't possible"], answer: 0, explain: "A 2-D array is an array of row arrays; each row can be created with a different size." },
];

export default function Unit7_4(props) {
  return (
    <LessonShell {...props} unitId="Unit7_4" crumb="MODULE 7 › LESSON 7.4" title="Rows and Columns: 2-D Arrays"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 7.5 — Matrix Programs", text: "Add and subtract two matrices cell by cell, then walk the two diagonals: the QB's 2-D programs." }} />
  );
}
