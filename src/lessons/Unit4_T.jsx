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
  ["Data type", T.blue, "Tells the compiler what kind of value a variable holds and how much memory it needs.", "Marks are numbers, a name is text", "int marks; String name;"],
  ["Primitive type", T.blue, "One of the 8 built-in types that store a simple value directly: byte, short, int, long, float, double, char, boolean.", "A locker with the value inside", "int age = 18;"],
  ["Non-primitive type", T.teal, "A type that refers to an object: String, arrays, classes, interfaces. Not predefined as raw values.", "A token that says where your bag is", "String s = \"Asha\";"],
  ["Type casting", T.orange, "Converting a value from one data type to another: widening (automatic) or narrowing (explicit).", "Pouring between cups of different sizes", "int q = (int) 9.78;"],
  ["Variable", T.teal, "A named memory location whose value can change while the program runs.", "A labelled box: score goes 10 → 25 → 30", "int score = 10;"],
  ["Constant", T.purple, "A variable declared final: its value cannot change once set. Named in UPPER_CASE.", "Maximum marks for an exam", "final int MAX_MARKS = 100;"],
];

function Flashcards() {
  const [flip, setFlip] = useState({});
  return (
    <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", margin: "6px 0 10px" }}>
      {CARDS.map(([term, col, def, ex, code], i) => (
        <div key={term} onClick={() => setFlip({ ...flip, [i]: !flip[i] })} style={{ cursor: "pointer", minHeight: 150, border: `2px solid ${col}`, borderRadius: 14, padding: "12px 14px", background: flip[i] ? tint(col, "0C") : T.card, transition: "background .2s" }}>
          {!flip[i] ? (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 6 }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: col }}>{term}</div>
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

// ── Differences: sort statements into the right column ──
const DIFFS = {
  pn: { a: "Primitive", b: "Non-primitive", rows: [
    ["Predefined by Java (8 types)", "a"], ["Created by the programmer (except String)", "b"], ["Stores the value itself", "a"],
    ["Stores a reference to an object", "b"], ["Name starts lower case: int, char", "a"], ["Name starts upper case: String, Student", "b"],
    ["Has a fixed size, e.g. int is 4 bytes", "a"], ["Can be null", "b"],
  ] },
  wn: { a: "Widening", b: "Narrowing", rows: [
    ["Smaller type → larger type", "a"], ["Larger type → smaller type", "b"], ["Automatic (implicit)", "a"],
    ["Needs a cast (explicit)", "b"], ["No data is lost", "a"], ["Data may be lost: 9.78 → 9", "b"],
  ] },
  li: { a: "Local", b: "Instance", rows: [
    ["Declared inside a method", "a"], ["Declared in a class, outside methods", "b"], ["No default value: must be initialised", "a"],
    ["Default value: 0, 0.0, false or null", "b"], ["Lives only while the method runs (stack)", "a"], ["Lives as long as its object (heap)", "b"],
  ] },
  is: { a: "Instance", b: "Static", rows: [
    ["One copy per object", "a"], ["One copy shared by all objects", "b"], ["Declared without static", "a"],
    ["Declared with the static keyword", "b"], ["Accessed through an object: s1.name", "a"], ["Can be accessed through the class: Student.college", "b"],
  ] },
};

function DiffTable() {
  const [k, setK] = useState("pn");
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

// ── Long answers ──
const SRC = "QUESTION BANK · SYLLABUS UNIT I";

const TYPES_PROGRAM = `public class Main {
    public static void main(String[] args) {
        byte age = 19;
        short roll = 1042;
        int marks = 87;
        long mobile = 9876543210L;
        float temp = 36.6f;
        double price = 99.99;
        char grade = 'A';
        boolean passed = true;
        String name = "Asha";
        System.out.println(name + " " + age + " " + roll);
        System.out.println(marks + " " + mobile);
        System.out.println(temp + " " + price);
        System.out.println(grade + " " + passed);
    }
}`;

const VARS_PROGRAM = `class Student {
    String name;                       // instance
    int age;                           // instance
    static String college = "ABC";     // static

    void showDetails() {
        int marks = 90;                // local
        System.out.println(name + " " + age + " " + college + " " + marks);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.name = "Asha";
        s1.age = 19;
        Student s2 = new Student();
        s2.name = "Ravi";
        s2.age = 20;
        s1.showDetails();
        s2.showDetails();
        Student.college = "XYZ";       // one change, seen by every object
        s1.showDetails();
    }
}`;

export const ANSWERS = [
  {
    id: "types", tab: "Data types", source: SRC, marks: "5 or 14 marks",
    q: "List and explain the data types with an example.",
    three: "A data type tells what kind of value a variable holds and how much memory it uses. Java has 8 primitive types (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`) and non-primitive types (`String`, arrays, classes, interfaces).",
    parts: [
      { h: "Definition",
        core: ["A **data type** specifies the kind of value a variable can hold and the amount of memory it needs. Java is **statically typed**: every variable's type is declared before it is used, and the compiler checks it."],
        more: ["Real-life example: a water bottle, a lunch box and a pencil box each hold one kind of thing, in a fixed size. A data type is the box a value goes into.",
          "Java fixes the size of every type on every machine (an `int` is always 4 bytes), which supports platform independence."] },
      { h: "Classification",
        core: [{ pre: "                     Data types\n                   /            \\\n            Primitive          Non-primitive\n           /    |    \\         (String, arrays,\n     Numeric   char   boolean   classes, interfaces)\n     /      \\\n Integer   Floating-point\n byte       float\n short      double\n int\n long", title: "Draw this tree" }] },
      { h: "Integer types",
        core: ["Whole numbers without a decimal point: **byte** (1 byte), **short** (2 bytes), **int** (4 bytes, the default), **long** (8 bytes; the literal needs an `L`).",
          { code: "int marks = 87;\nlong mobile = 9876543210L;" }],
        more: ["Choose the smallest type that is safe: `byte` for age, `int` for marks or salary, `long` for mobile numbers and populations.",
          "Common mistake: `long mobile = 9876543210;` without `L` is a compile error (\"integer number too large\"), because a plain number is treated as an `int`."] },
      { h: "Floating-point types",
        core: ["Numbers with a decimal point: **float** (4 bytes, about 7 digits, the literal needs `f`) and **double** (8 bytes, about 15 digits, the default for decimals).",
          { code: "float temp = 36.6f;\ndouble price = 99.99;" }],
        more: ["Common mistake: `float f = 3.5;` is a compile error (\"possible lossy conversion from double to float\"), because `3.5` is a `double` literal.",
          "Use `double` for most calculations (averages, percentages); `float` only when memory matters."] },
      { h: "char and boolean",
        core: ["**char** (2 bytes) holds one Unicode character in single quotes. **boolean** holds only `true` or `false`.",
          { code: "char grade = 'A';\nboolean passed = true;" }],
        more: ["`char` is 2 bytes (not 1 as in C) because Java uses **Unicode**, so it can store letters of every language. `'A'` (char, single quotes) is different from `\"A\"` (String, double quotes).",
          "`boolean` is used for conditions: `if (passed)`. It cannot be converted to or from a number, unlike C where 0 means false."] },
      { h: "Non-primitive (reference) types",
        core: ["They refer to **objects** and are created by the programmer or the library: `String`, arrays, classes, interfaces. Their names start with a capital letter and they can be `null`.",
          { code: "String name = \"Asha\";\nint[] marks = {80, 75, 92};" }],
        more: [{ table: [["Primitive", "Non-primitive"], ["Predefined by Java (8 types)", "Created by the programmer (except String)"], ["Holds the value itself", "Holds a reference to an object"], ["Always has a value", "Can be `null`"], ["Starts with a lowercase letter (`int`)", "Starts with a capital letter (`String`)"], ["Fixed size", "Size depends on the object"]] }] },
      { h: "Size and range table",
        core: [{ table: [["Type", "Size", "Range / values", "Default", "Example"], ["byte", "1 byte", "-128 to 127", "0", "`byte age = 19;`"], ["short", "2 bytes", "-32,768 to 32,767", "0", "`short roll = 1042;`"], ["int", "4 bytes", "about -2.1 to 2.1 billion", "0", "`int marks = 87;`"], ["long", "8 bytes", "about -9.2 to 9.2 x 10^18", "0L", "`long mobile = 9876543210L;`"], ["float", "4 bytes", "about 7 decimal digits", "0.0f", "`float temp = 36.6f;`"], ["double", "8 bytes", "about 15 decimal digits", "0.0", "`double price = 99.99;`"], ["char", "2 bytes", "one Unicode character", "'\\u0000'", "`char grade = 'A';`"], ["boolean", "not fixed", "true or false", "false", "`boolean passed = true;`"]] }] },
      { h: "Example program with output", full: true,
        core: [{ code: TYPES_PROGRAM, out: "Asha 19 1042\n87 9876543210\n36.6 99.99\nA true" }] },
      { h: "Type conversion (a bonus point)", full: true,
        core: ["**Widening** (small to large type) happens automatically; **narrowing** (large to small) needs a cast and may lose data.",
          { code: "int i = 100;\ndouble d = i;           // widening: automatic\ndouble x = 9.78;\nint y = (int) x;        // narrowing: cast, decimal part dropped\nSystem.out.println(d);\nSystem.out.println(y);", out: "100.0\n9" }] },
      { h: "Conclusion",
        core: ["Java has 8 primitive types for simple values and non-primitive types for objects. Because every size is fixed, the same program gives the same results on every platform."] },
    ],
    check: { short: "definition, classification tree, each primitive with size and an example, non-primitive types, the size table.", full: "real-life box idea, common literal mistakes (L, f), primitive vs non-primitive table, a program with output, type conversion." },
  },
  {
    id: "vars", tab: "Types of variables", source: SRC, marks: "5 or 14 marks",
    q: "Explain the types of variables in Java.",
    three: "A variable is a named memory location whose value can change. Java has three types: local (inside a method), instance (inside a class, one copy per object) and static (with `static`, one copy shared by all objects).",
    parts: [
      { h: "Definition",
        core: ["A **variable** is a named memory location that stores a value which can change while the program runs.",
          { code: "dataType variableName = value;\nint marks = 90;" }],
        more: ["Real-life example: a labelled jar in the kitchen. The label is the name, the jar's size is the data type, and the contents can change.",
          "Naming rules: start with a letter, `_` or `$`; no spaces; not a keyword (`int class = 5;` is an error); case-sensitive (`marks` and `Marks` are different). Convention: camelCase, such as `totalMarks`."] },
      { h: "Local variable",
        core: ["Declared **inside a method, constructor or block**. Exists only while that method runs and is stored on the **stack**. It has **no default value**: it must be given a value before use.",
          { code: "void showDetails() {\n    int marks = 90;   // local\n}" }],
        more: ["Common mistake: `int x; System.out.println(x);` gives the compile error \"variable x might not have been initialized\".",
          "A local variable cannot be used outside its method, and it is created again (fresh) on every call."] },
      { h: "Instance variable",
        core: ["Declared **inside a class but outside every method**, without `static`. **Each object gets its own copy**, created with `new` and stored in the **heap**. It gets a **default value** (0, 0.0, false, null).",
          { code: "class Student {\n    String name;   // instance\n    int age;       // instance\n}" }],
        more: ["Real-life example: every student has their own name and age; changing Asha's age does not change Ravi's.",
          { code: "class Box {\n    int count;\n    double price;\n    boolean open;\n    String label;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Box b = new Box();\n        System.out.println(b.count + \" \" + b.price + \" \" + b.open + \" \" + b.label);\n    }\n}", out: "0 0.0 false null" }] },
      { h: "Static (class) variable",
        core: ["Declared in a class with the **`static`** keyword. **Only one copy exists**, shared by all objects; it is created when the class is loaded. It is accessed with the class name.",
          { code: "class Student {\n    static String college = \"ABC\";   // static\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student.college = \"XYZ\";   // by class name\n    }\n}" }],
        more: ["Real-life example: every student of a college shares the same college name; if it changes, it changes for everyone.",
          "Static variables are used for values common to all objects (college name, interest rate) and for counters (`static int count;` increased in the constructor counts the objects created)."] },
      { h: "Example program with output",
        core: ["Label every variable in your example with a comment."],
        more: [{ code: VARS_PROGRAM, out: "Asha 19 ABC 90\nRavi 20 ABC 90\nAsha 19 XYZ 90" },
          "`name` and `age` differ for each object (instance), `college` changed once and every object sees the new value (static), and `marks` exists only inside `showDetails()` (local)."] },
      { h: "Comparison table",
        core: [{ table: [["Point", "Local", "Instance", "Static"], ["Where declared", "Inside a method or block", "In the class, outside methods", "In the class, with `static`"], ["Memory", "Stack", "Heap (inside the object)", "Method area (class memory)"], ["Created", "When the method is called", "When an object is created", "When the class is loaded"], ["Lifetime", "Until the method ends", "As long as the object lives", "Until the program ends"], ["Default value", "None (must initialise)", "Yes (0, 0.0, false, null)", "Yes (0, 0.0, false, null)"], ["Copies", "One per method call", "One per object", "One for the whole class"], ["Accessed by", "Its name, inside the method", "`objectName.variable`", "`ClassName.variable`"]] }] },
      { h: "Conclusion",
        core: ["Local variables hold temporary values inside a method, instance variables hold each object's own data, and static variables hold data shared by every object of the class."] },
    ],
    check: { short: "definition and syntax, the three types each with where declared, memory, default value and an example, the comparison table.", full: "naming rules, the uninitialised-local error, the default-values program, real-life examples, the Student program with output." },
  },
];

// How the Theory Corner PDF (src/shell/theoryPdf.js) prints the interactive blocks.
Flashcards.print = () => ({ cards: CARDS });
DiffTable.print = () => ({ diffs: DIFFS });

const sections = [
  {
    label: "Flashcards", kicker: "DEFINITIONS", title: "Six terms, one line each",
    blocks: [
      <P>Every Module 4 answer is built from these definitions. Say each one aloud before you flip the card.</P>,
      <Flashcards />,
      <KeyIdea>A good definition has three parts: <strong>what it is</strong>, a <strong>real-world example</strong>, and a <strong>line of Java</strong>.</KeyIdea>,
    ],
  },
  {
    label: "Differences", kicker: "DIFFERENTIATE", title: "The \"differentiate\" questions",
    blocks: [
      <P>Four pairs examiners love. Sort the statements; the answer table builds itself.</P>,
      <DiffTable />,
      <KeyIdea>Write differences as a two-column table, each row comparing the <em>same</em> aspect (where declared, memory, default value…).</KeyIdea>,
    ],
  },
  {
    label: "Data Types", kicker: "LONG ANSWER", title: "List and explain the data types",
    blocks: [
      <P>The question bank's data-types question (syllabus Unit I). Write your answer on paper first, then compare. <strong>Key points only</strong> is the short, to-the-point answer; <strong>Full answer</strong> adds tables, a program with output and type conversion.</P>,
      <ExamAnswers answers={[ANSWERS[0]]} />,
      <Note color={T.purple} icon="💡">Memory trick for sizes: <strong>1-2-4-8</strong> for byte, short, int, long; float and double copy int and long (4 and 8); char is 2 because of Unicode.</Note>,
      <KeyIdea>Classification tree + one example per type + the table = a complete answer.</KeyIdea>,
    ],
  },
  {
    label: "Variables", kicker: "LONG ANSWER", title: "Types of variables",
    blocks: [
      <P>The question bank's "Types of variables" (syllabus Unit I), with the Student example from Lesson 4.4. Choose <strong>Key points only</strong> or <strong>Full answer</strong>:</P>,
      <ExamAnswers answers={[ANSWERS[1]]} />,
      <KeyIdea>Three kinds, each with: where declared, memory area, lifetime, default value, number of copies. Label every variable in your example with a comment.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What is the size of a char in Java?", options: ["1 byte", "2 bytes", "4 bytes", "Depends on the machine"], answer: 1, explain: "Java's char is 2 bytes so it can hold Unicode characters, unlike C's 1-byte char." },
  { q: "Which is a non-primitive data type?", options: ["boolean", "double", "String", "char"], answer: 2, explain: "String is a class; its values are objects (references). The other three are primitives." },
  { q: "Which variable has NO default value?", options: ["Instance variable", "Static variable", "Local variable", "All have defaults"], answer: 2, explain: "Local variables must be initialised before use. Instance and static variables start at 0, 0.0, false or null." },
  { q: "double d = 7.9; int i = (int) d; This is an example of…", options: ["Widening, implicit", "Narrowing, explicit", "Widening, explicit", "Narrowing, implicit"], answer: 1, explain: "double → int is larger → smaller (narrowing), and it needs a written cast (explicit). i becomes 7." },
];

export default function Unit4_T(props) {
  return (
    <LessonShell {...props} unitId="Unit4_T" crumb="MODULE 4 › THEORY CORNER" title="Theory Corner: Data Types and Variables"
      sections={sections} quiz={quiz}
      next={{ title: "Module 4 complete! Next: Module 5 — Operators", text: "Your boxes hold the right values. Next: every operator that works on them, and the order Java applies them in." }} />
  );
}
