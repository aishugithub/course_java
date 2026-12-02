import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "6px 12px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── Flashcards ──
const CARDS = [
  ["Operator", T.blue, "A symbol that performs an operation on one or more values and produces a result.", "The + key on a calculator", "a + b"],
  ["Operand", T.blue, "A value or variable that an operator works on.", "In 3 + 4, the 3 and the 4", "marks * 2"],
  ["Unary / binary / ternary", T.teal, "Operators that take one, two or three operands.", "-x, a + b, c ? a : b", "++i;  a * b;  x > 0 ? x : -x"],
  ["Precedence", T.purple, "The priority that decides which operator in an expression is evaluated first.", "BODMAS: × before +", "2 + 3 * 4 → 14"],
  ["Associativity", T.purple, "The direction (left to right or right to left) in which operators of the same precedence are evaluated.", "100 / 10 / 5 is (100 / 10) / 5", "a = b = c = 7  (right to left)"],
  ["Short-circuit", T.green, "&& and || skip the right-hand operand when the left one already decides the result.", "No need to check the second lock if the first is already shut", "n != 0 && 10 / n > 2"],
];

function Flashcards() {
  const [flip, setFlip] = useState({});
  return (
    <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", margin: "6px 0 10px" }}>
      {CARDS.map(([term, col, def, ex, code], i) => (
        <div key={term} onClick={() => setFlip({ ...flip, [i]: !flip[i] })} style={{ cursor: "pointer", minHeight: 150, border: `2px solid ${col}`, borderRadius: 14, padding: "12px 14px", background: flip[i] ? tint(col, "0C") : T.card }}>
          {!flip[i] ? (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 6 }}>
              <div style={{ fontSize: 19, fontWeight: 700, color: col, textAlign: "center" }}>{term}</div>
              <div style={{ fontSize: 12, color: T.muted }}>Say the definition aloud, then tap</div>
            </div>
          ) : (
            <div style={{ fontSize: 13.5, color: T.slate, lineHeight: 1.55 }}>
              <div style={{ fontWeight: 700, color: col, marginBottom: 3 }}>{term}</div>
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
  eq: { a: "=", b: "==", rows: [
    ["Assignment operator", "a"], ["Relational (equality) operator", "b"], ["Stores the right side into the variable", "a"],
    ["Compares two values", "b"], ["x = 5 gives x the value 5", "a"], ["x == 5 gives true or false", "b"],
  ] },
  and: { a: "&", b: "&&", rows: [
    ["Bitwise AND (also works on booleans)", "a"], ["Logical AND, booleans only", "b"], ["Always evaluates both sides", "a"],
    ["Skips the right side if the left is false", "b"], ["12 & 10 gives 8", "a"], ["n != 0 && 10 / n > 2 is safe when n is 0", "b"],
  ] },
  inc: { a: "++a (pre)", b: "a++ (post)", rows: [
    ["Increments first, then uses the value", "a"], ["Uses the value first, then increments", "b"], ["a = 5; b = ++a; gives b = 6", "a"],
    ["a = 5; b = a++; gives b = 5", "b"],
  ] },
  sh: { a: ">>", b: ">>>", rows: [
    ["Signed right shift", "a"], ["Unsigned right shift", "b"], ["Fills from the left with the sign bit", "a"],
    ["Fills from the left with zeros", "b"], ["-16 >> 2 gives -4", "a"], ["-16 >>> 2 gives a large positive number", "b"],
  ] },
  div: { a: "/", b: "%", rows: [
    ["Gives the quotient", "a"], ["Gives the remainder", "b"], ["17 / 5 gives 3", "a"], ["17 % 5 gives 2", "b"],
  ] },
};

function DiffTable() {
  const [k, setK] = useState("eq");
  const [pick, setPick] = useState({});
  const d = DIFFS[k];
  const placed = (side) => d.rows.filter(([t, a]) => pick[k + t] === side && a === side).map(([t]) => t);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {Object.entries(DIFFS).map(([key, v]) => <button key={key} onClick={() => setK(key)} style={{ ...pill(k === key), fontFamily: CODE_FONT }}>{v.a} vs {v.b}</button>)}
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        {d.rows.map(([t, a]) => {
          const p = pick[k + t];
          if (p === a) return null;
          return (
            <div key={t} style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${p ? T.red : T.border}`, borderRadius: 10, padding: "6px 10px", background: T.card }}>
              <span style={{ flex: "1 1 240px", fontSize: 14 }}>{t}</span>
              <button onClick={() => setPick({ ...pick, [k + t]: "a" })} style={{ ...pill(false, T.purple), fontFamily: CODE_FONT }}>← {d.a}</button>
              <button onClick={() => setPick({ ...pick, [k + t]: "b" })} style={{ ...pill(false, T.teal), fontFamily: CODE_FONT }}>{d.b} →</button>
              {p && <span style={{ fontSize: 12.5, color: T.red }}>Not that one</span>}
            </div>
          );
        })}
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12, fontSize: 14 }}>
        <thead><tr>{[d.a, d.b].map((h, i) => <th key={h} style={{ textAlign: "left", padding: "8px 10px", fontFamily: CODE_FONT, background: tint(i ? T.teal : T.purple, "14"), color: i ? T.teal : T.purple, border: `1px solid ${T.border}` }}>{h}</th>)}</tr></thead>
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
const PARTS = [
  ["Definition", "An operator is a symbol that performs an operation on operands (values or variables) and produces a result. Example: in a + b, + is the operator; a and b are operands. By the number of operands, operators are unary (-x), binary (a + b) or ternary (c ? a : b)."],
  ["1. Arithmetic", "+ - * / % for calculations. / on two ints gives the quotient; % gives the remainder. Example: 17 / 5 = 3, 17 % 5 = 2. + also joins Strings: \"Total: \" + 5."],
  ["2. Unary", "Work on one operand: +x, -x, ++x / x++ (increment), --x / x-- (decrement), ! (logical NOT). Pre (++a) changes first then uses; post (a++) uses first then changes. Example: a = 5; b = a++; gives b = 5, a = 6."],
  ["3. Assignment", "= stores a value; compound forms += -= *= /= %= (and &= |= ^= <<= >>= >>>=) combine an operation with assignment. Example: x += 3 means x = x + 3."],
  ["4. Relational", "== != < > <= >= compare two values and give a boolean. Example: age >= 18 gives true for 19. (instanceof checks an object's type.)"],
  ["5. Logical", "&& (AND), || (OR), ! (NOT) combine booleans. && and || short-circuit. Example: marks >= 90 && attendance >= 75."],
  ["6. Bitwise", "& | ^ ~ work on each bit. Example: 12 & 10 = 8, 12 | 10 = 14, 12 ^ 10 = 6, ~7 = -8."],
  ["7. Shift", "<< (left: × 2ⁿ), >> (signed right: ÷ 2ⁿ), >>> (unsigned right, fills zeros). Example: 5 << 2 = 20, -16 >> 2 = -4."],
  ["8. Ternary", "condition ? value1 : value2. Example: String r = marks >= 40 ? \"Pass\" : \"Fail\";"],
  ["Program + precedence", "Write one short program using several types with their outputs, and end with the precedence order: unary → * / % → + - → shift → relational → equality → bitwise → logical → ternary → assignment."],
];

function LongAnswer() {
  const [open, setOpen] = useState({});
  const [tick, setTick] = useState({});
  const n = PARTS.filter((_, i) => tick[i]).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ border: `1.5px solid ${T.amber}`, background: tint(T.amber, "12"), borderRadius: 12, padding: "10px 14px", fontSize: 15, marginBottom: 10 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>QUESTION BANK</span><br />
        <strong>List and explain the various types of operators with an example.</strong>
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 8 }}>Write your answer on paper first. Then open each part, compare, and tick it if yours had it.</div>
      {PARTS.map(([h, txt], i) => (
        <div key={h} style={{ border: `1px solid ${tick[i] ? T.green : T.border}`, borderRadius: 10, background: T.card, marginBottom: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px" }}>
            <input type="checkbox" checked={!!tick[i]} onChange={() => setTick({ ...tick, [i]: !tick[i] })} style={{ accentColor: T.green, width: 17, height: 17 }} />
            <span onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ flex: 1, cursor: "pointer", fontWeight: 700, fontSize: 14.5 }}>{h}</span>
            <span onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ cursor: "pointer", color: T.muted }}>{open[i] ? "▲" : "▼ model"}</span>
          </div>
          {open[i] && <div style={{ padding: "0 12px 10px 37px", fontSize: 14, color: T.slate, lineHeight: 1.65 }}>{txt}</div>}
        </div>
      ))}
      <div style={{ fontSize: 14, marginTop: 8, color: n === PARTS.length ? T.green : T.slate }}>Your answer covered <strong>{n} / {PARTS.length}</strong> parts.{n === PARTS.length && " Full marks shape ✓"}</div>
    </div>
  );
}

const PROGRAM = `public class Operators {
    public static void main(String[] args) {
        int a = 12, b = 5;
        System.out.println(a + b);           // 17  arithmetic
        System.out.println(a % b);           // 2
        a += 3;                              // assignment: a = 15
        System.out.println(a++);             // 15  unary (post)
        System.out.println(a > b);           // true  relational
        System.out.println(a > 10 && b > 10); // false logical
        System.out.println(a & b);           // 0   bitwise (16 & 5)
        System.out.println(b << 2);          // 20  shift
        System.out.println(a > b ? a : b);   // 16  ternary
    }
}`;

const sections = [
  {
    label: "Flashcards", kicker: "DEFINITIONS", title: "Six terms, one line each",
    blocks: [
      <P>Every operators answer is built from these words. Say each definition aloud before you flip the card.</P>,
      <Flashcards />,
      <KeyIdea>A good definition: <strong>what it is</strong>, a <strong>real-world picture</strong>, and a <strong>line of Java</strong>.</KeyIdea>,
    ],
  },
  {
    label: "Differences", kicker: "DIFFERENTIATE", title: "Five pairs examiners love",
    blocks: [
      <P>Sort the statements; the answer table builds itself.</P>,
      <DiffTable />,
      <KeyIdea>Write differences as a two-column table, each row comparing the <em>same</em> aspect, with an example row at the end.</KeyIdea>,
    ],
  },
  {
    label: "Long Answer", kicker: "LONG ANSWER", title: "Types of operators",
    blocks: [
      <P>The question bank's operators question (syllabus Unit I). A full answer has a definition, eight types with one example each, and a program:</P>,
      <LongAnswer />,
      <CodeBlock title="The example program to write (every type, with outputs)" code={PROGRAM} />,
      <Note color={T.purple} icon="💡">Memory trick for the eight types: <strong>"All Unhappy Ants Rarely Leave Big Shiny Towers"</strong>: Arithmetic, Unary, Assignment, Relational, Logical, Bitwise, Shift, Ternary.</Note>,
      <KeyIdea>Definition + eight types (one example each) + a program with outputs + the precedence order = a complete answer.</KeyIdea>,
    ],
  },
  {
    label: "Precedence", kicker: "SHORT ANSWER", title: "Precedence and associativity",
    blocks: [
      <P>Asked as a short question, or as "evaluate this expression". Learn the table, then show your steps:</P>,
      <CodeBlock title="Precedence table (highest first)" code={`1  postfix         x++ x--                 L to R\n2  unary           ++x --x + - ! ~ (cast)   R to L\n3  multiplicative  * / %                    L to R\n4  additive        + -                      L to R\n5  shift           << >> >>>                L to R\n6  relational      < > <= >= instanceof     L to R\n7  equality        == !=                    L to R\n8  bitwise AND     &                        L to R\n9  bitwise XOR     ^                        L to R\n10 bitwise OR      |                        L to R\n11 logical AND     &&                       L to R\n12 logical OR      ||                       L to R\n13 ternary         ? :                      R to L\n14 assignment      = += -= *= /= %= ...     R to L`} />,
      <CodeBlock title="Worked example: evaluate 10 + 20 * 3 / 4 - 5" code={`10 + 20 * 3 / 4 - 5\n= 10 + 60 / 4 - 5     (* first: same level as /, left to right)\n= 10 + 15 - 5         (/ next)\n= 25 - 5              (+ and -, left to right)\n= 20`} />,
      <KeyIdea>Precedence picks the operator; associativity breaks ties. One reduction per line.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which of these is the ternary operator?", options: ["&&", "? :", ">>>", "instanceof"], answer: 1, explain: "? : is Java's only operator with three operands: condition ? value1 : value2." },
  { q: "Which operator gives the remainder of a division?", options: ["/", "%", "\\", "mod"], answer: 1, explain: "% is the modulus (remainder) operator: 17 % 5 = 2." },
  { q: "Which is a unary operator?", options: ["*", "==", "!", "&&"], answer: 2, explain: "! works on a single boolean. The others need two operands." },
  { q: "Evaluate: 8 + 4 / 2 * 3 - 1", options: ["17", "13", "5", "35"], answer: 1, explain: "4 / 2 = 2, 2 * 3 = 6, then 8 + 6 - 1 = 13." },
];

export default function Unit5_T(props) {
  return (
    <LessonShell {...props} unitId="Unit5_T" crumb="MODULE 5 › THEORY CORNER" title="Theory Corner: Operators"
      sections={sections} quiz={quiz}
      next={{ title: "Module 5 complete! Next: Module 6 — Decisions & Loops", text: "Your booleans are ready. Next they drive if, switch and loops: grade calculators, leap years, factorials and palindromes." }} />
  );
}
