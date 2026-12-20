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
const OPS_PROGRAM = `public class Operators {
    public static void main(String[] args) {
        int a = 12, b = 5;
        System.out.println(a + b);            // arithmetic
        System.out.println(a % b);
        a += 3;                               // assignment: a = 15
        System.out.println(a++);              // unary (post): prints 15, a = 16
        System.out.println(a > b);            // relational
        System.out.println(a > 10 && b > 10); // logical
        System.out.println(a & b);            // bitwise: 16 & 5
        System.out.println(b << 2);           // shift
        System.out.println(a > b ? a : b);    // ternary
    }
}`;

export const ANSWERS = [
  {
    id: "operators", tab: "Types of operators", source: "QUESTION BANK · SYLLABUS UNIT I", marks: "5 or 14 marks",
    q: "List and explain the various types of operators with an example.",
    three: "An operator is a symbol that performs an operation on operands. Java's operators are arithmetic, unary, assignment, relational, logical, bitwise, shift and ternary (`?:`).",
    parts: [
      { h: "Definition",
        core: ["An **operator** is a symbol that performs an operation on one or more **operands** (values or variables) and produces a result. In `a + b`, `+` is the operator and `a`, `b` are operands."],
        more: ["By the number of operands, operators are **unary** (one operand: `-x`, `i++`), **binary** (two: `a + b`) or **ternary** (three: `c ? a : b`).",
          { table: [["Type", "Operators"], ["Arithmetic", "`+  -  *  /  %`"], ["Unary", "`+  -  ++  --  !`"], ["Assignment", "`=  +=  -=  *=  /=  %=`"], ["Relational", "`==  !=  <  >  <=  >=`"], ["Logical", "`&&  ||  !`"], ["Bitwise", "`&  |  ^  ~`"], ["Shift", "`<<  >>  >>>`"], ["Ternary", "`? :`"]] }] },
      { h: "Arithmetic operators",
        core: ["`+` `-` `*` `/` `%` perform calculations. `/` on two integers gives the **quotient** (decimal part dropped); `%` gives the **remainder**.",
          { code: "int a = 17, b = 5;\nSystem.out.println(a + b);\nSystem.out.println(a - b);\nSystem.out.println(a * b);\nSystem.out.println(a / b);\nSystem.out.println(a % b);\nSystem.out.println(17.0 / 5);", out: "22\n12\n85\n3\n2\n3.4" }],
        more: ["If either operand is a `double`, the result is a `double` (17.0 / 5 = 3.4). `+` also joins Strings: `\"Total: \" + 5` gives `Total: 5`.",
          "Uses: `n % 2 == 0` tests for even numbers; `n % 10` gives the last digit; `n / 10` removes it."] },
      { h: "Unary operators",
        core: ["Work on **one operand**: `+x`, `-x`, `++` (increment), `--` (decrement), `!` (logical NOT). **Pre-increment** `++a` changes first, then uses the value; **post-increment** `a++` uses the value first, then changes it.",
          { code: "int a = 5;\nint b = a++;\nSystem.out.println(a + \" \" + b);\nint c = ++a;\nSystem.out.println(a + \" \" + c);\nboolean ok = true;\nSystem.out.println(!ok);", out: "6 5\n7 7\nfalse" }],
        more: ["How it runs: `b = a++` copies 5 into `b`, then `a` becomes 6. `c = ++a` first makes `a` 7, then copies 7 into `c`."] },
      { h: "Assignment operators",
        core: ["`=` stores a value in a variable. **Compound** forms `+=` `-=` `*=` `/=` `%=` combine an operation with assignment: `x += 5` means `x = x + 5`.",
          { code: "int x = 10;\nx += 5;\nSystem.out.println(x);\nx *= 2;\nSystem.out.println(x);\nx %= 7;\nSystem.out.println(x);", out: "15\n30\n2" }],
        more: ["Compound operators also cast automatically: `byte b = 10; b += 5;` compiles, but `b = b + 5;` does not, because `b + 5` is an `int`."] },
      { h: "Relational operators",
        core: ["`==` `!=` `<` `>` `<=` `>=` **compare** two values and give a `boolean` (`true` or `false`). Used in conditions of `if` and loops.",
          { code: "int age = 19;\nSystem.out.println(age >= 18);\nSystem.out.println(age == 20);\nSystem.out.println(age != 20);", out: "true\nfalse\ntrue" }],
        more: ["Common mistake: `=` assigns, `==` compares. `if (age = 18)` is a compile error in Java.",
          "`instanceof` is also relational: `s instanceof Student` checks an object's type."] },
      { h: "Logical operators",
        core: ["`&&` (AND: true only if both are true), `||` (OR: true if at least one is true), `!` (NOT: reverses) **combine conditions**.",
          { code: "int marks = 92, attendance = 70;\nSystem.out.println(marks >= 90 && attendance >= 75);\nSystem.out.println(marks >= 90 || attendance >= 75);\nSystem.out.println(!(marks >= 90));", out: "false\ntrue\nfalse" }],
        more: [{ table: [["A", "B", "A && B", "A || B", "!A"], ["true", "true", "true", "true", "false"], ["true", "false", "false", "true", "false"], ["false", "true", "false", "true", "true"], ["false", "false", "false", "false", "true"]] },
          "**Short-circuit:** `&&` does not check the right side if the left is false, and `||` does not if the left is true. This prevents errors:",
          { code: "int n = 0;\nif (n != 0 && 10 / n > 1) {\n    System.out.println(\"big\");\n}\nSystem.out.println(\"safe\");", out: "safe" }] },
      { h: "Bitwise operators",
        core: ["`&` (AND), `|` (OR), `^` (XOR), `~` (NOT) work on the **individual bits** of integers.",
          { code: "int a = 12, b = 10;\nSystem.out.println(a & b);\nSystem.out.println(a | b);\nSystem.out.println(a ^ b);\nSystem.out.println(~a);", out: "8\n14\n6\n-13" }],
        more: [{ pre: "  12 = 1100          12 = 1100          12 = 1100\n& 10 = 1010        | 10 = 1010        ^ 10 = 1010\n       1000 = 8           1110 = 14          0110 = 6", title: "Show the working in binary" },
          "`~x` is always `-(x + 1)`, so `~12` is `-13`. XOR gives 1 where the bits differ."] },
      { h: "Shift operators",
        core: ["`<<` (left shift: multiplies by 2 for each place), `>>` (signed right shift: divides by 2, keeps the sign), `>>>` (unsigned right shift: fills with zeros).",
          { code: "System.out.println(5 << 2);\nSystem.out.println(20 >> 2);\nSystem.out.println(-16 >> 2);\nSystem.out.println(-16 >>> 28);", out: "20\n5\n-4\n15" }],
        more: ["Working: `5 << 2` = 5 x 2 x 2 = 20 (0101 becomes 10100). `-16 >> 2` keeps the sign: -4. `>>>` puts zeros at the left, so a negative number becomes a large positive one."] },
      { h: "Ternary (conditional) operator",
        core: ["The only operator with three operands: `condition ? value1 : value2`. If the condition is true the result is `value1`, else `value2`. A one-line `if-else`.",
          { code: "int marks = 35;\nString result = (marks >= 40) ? \"Pass\" : \"Fail\";\nSystem.out.println(result);\nint a = 8, b = 13;\nSystem.out.println(\"Max = \" + (a > b ? a : b));", out: "Fail\nMax = 13" }] },
      { h: "Precedence", full: true,
        core: ["When an expression has several operators, **precedence** decides which runs first and **associativity** decides the order for equal precedence (see the Precedence tab).",
          "Order (highest first): unary, then `* / %`, then `+ -`, then shift, relational, equality, bitwise, logical, ternary, and assignment last.",
          { code: "System.out.println(10 + 20 * 3 / 4 - 5);", out: "20" }] },
      { h: "Example program with output", full: true,
        core: [{ code: OPS_PROGRAM, out: "17\n2\n15\ntrue\nfalse\n0\n20\n16" }] },
      { h: "Conclusion",
        core: ["Operators are the building blocks of every expression. Java groups them into eight types; knowing precedence lets us predict the value of any expression."] },
    ],
    check: { short: "definition, all eight types each with its symbols and one example with output, the summary table.", full: "unary/binary/ternary, pre vs post working, the truth table, short-circuit, binary working for bitwise and shift, precedence, one program using every type." },
  },
];

// How the Theory Corner PDF (src/shell/theoryPdf.js) prints the interactive blocks.
Flashcards.print = () => ({ cards: CARDS });
DiffTable.print = () => ({ diffs: DIFFS });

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
      <P>The question bank's operators question (syllabus Unit I). Write your answer on paper first, then compare. <strong>Key points only</strong> is the short, to-the-point answer; <strong>Full answer</strong> adds truth tables, binary working, precedence and a program using every type.</P>,
      <ExamAnswers answers={ANSWERS} />,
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
