import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── The Need: marks stored as text vs as a number ──
function TextVsNumber() {
  const [bonus, setBonus] = useState(5);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <label style={{ fontSize: 14, color: T.slate }}>
        Grace marks from the teacher: <strong style={{ color: T.navy }}>{bonus}</strong>
        <input type="range" min={1} max={10} value={bonus} onChange={(e) => setBonus(+e.target.value)} style={{ display: "block", width: 220, accentColor: T.blue }} />
      </label>
      <div className="fh-two" style={{ marginTop: 10 }}>
        <div style={{ border: `1.5px solid ${T.red}`, borderRadius: 12, background: tint(T.red, "08"), padding: "12px 14px" }}>
          <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.2, color: T.red, fontWeight: 700 }}>MARKS AS TEXT (String)</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13.5, margin: "8px 0", lineHeight: 1.7 }}>
            String marks = <span style={{ color: T.str }}>"85"</span>;<br />marks + {bonus}
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: T.red, fontFamily: CODE_FONT }}>"85{bonus}"</div>
          <div style={{ fontSize: 13, color: T.slate }}>Text just gets glued on. Asha now has 85{bonus} marks out of 100.</div>
        </div>
        <div style={{ border: `1.5px solid ${T.green}`, borderRadius: 12, background: tint(T.green, "08"), padding: "12px 14px" }}>
          <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.2, color: T.green, fontWeight: 700 }}>MARKS AS A NUMBER (int)</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13.5, margin: "8px 0", lineHeight: 1.7 }}>
            int marks = <span style={{ color: T.num }}>85</span>;<br />marks + {bonus}
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: T.green, fontFamily: CODE_FONT }}>{85 + bonus}</div>
          <div style={{ fontSize: 13, color: T.slate }}>A number box does real arithmetic.</div>
        </div>
      </div>
    </div>
  );
}

// ── The eight primitive types ──
const TYPES = [
  { t: "byte", b: 1, kind: "whole", range: "-128 to 127", ex: "byte day = 25;", use: "a day of the month", c: "C has no byte; people used char for tiny numbers." },
  { t: "short", b: 2, kind: "whole", range: "-32,768 to 32,767", ex: "short rollNo = 1042;", use: "a roll number", c: "Same idea as C's short." },
  { t: "int", b: 4, kind: "whole", range: "about -2.1 billion to 2.1 billion", ex: "int marks = 87;", use: "marks, counts, ages (the default choice)", c: "C's int was 2 bytes on old PCs and 4 on newer ones. Java's int is 4 bytes on EVERY machine." },
  { t: "long", b: 8, kind: "whole", range: "about -9.2 × 10¹⁸ to 9.2 × 10¹⁸", ex: "long mobile = 9876543210L;", use: "a phone number, India's population", c: "C's long is 4 bytes on some systems, 8 on others. Java: always 8." },
  { t: "float", b: 4, kind: "decimal", range: "about 7 significant digits", ex: "float temp = 36.6f;", use: "a body temperature", c: "Same as C's float." },
  { t: "double", b: 8, kind: "decimal", range: "about 15 significant digits", ex: "double price = 99.99;", use: "prices, averages (the default choice)", c: "Same as C's double." },
  { t: "char", b: 2, kind: "letter", range: "one Unicode character: 'A', 'அ', 'ह'", ex: "char grade = 'A';", use: "a grade or a section letter", c: "C's char is 1 byte (ASCII). Java's is 2 bytes, so Tamil and Hindi letters fit." },
  { t: "boolean", b: 0, kind: "truth", range: "only true or false", ex: "boolean passed = true;", use: "pass/fail, on/off", c: "C uses 0 and 1. In Java, boolean is NOT a number: if (1) is an error." },
];
const KIND_COL = { whole: T.blue, decimal: T.purple, letter: T.teal, truth: T.green };

function TypeExplorer() {
  const [i, setI] = useState(2);
  const x = TYPES[i];
  const col = KIND_COL[x.kind];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
        {TYPES.map((y, k) => <button key={y.t} onClick={() => setI(k)} style={{ ...pill(i === k, KIND_COL[y.kind]), fontFamily: CODE_FONT }}>{y.t}</button>)}
      </div>
      <div style={{ border: `1.5px solid ${col}`, borderRadius: 12, background: tint(col, "08"), padding: "14px 16px" }}>
        <div style={{ display: "flex", gap: 4, alignItems: "center", flexWrap: "wrap", marginBottom: 10 }}>
          {x.b === 0
            ? <div style={{ fontSize: 13.5, color: T.slate }}>Size: not fixed by the Java rules (true/false needs only 1 bit; the JVM decides how to store it).</div>
            : Array.from({ length: x.b }).map((_, k) => (
              <div key={k} style={{ width: 54, height: 34, borderRadius: 6, background: col, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontSize: 11 }}>8 bits</div>
            ))}
          {x.b > 0 && <span style={{ marginLeft: 8, fontWeight: 700, color: col }}>{x.b} byte{x.b > 1 ? "s" : ""}</span>}
        </div>
        <div style={{ display: "grid", gap: 5, fontSize: 14.5, color: T.slate }}>
          <div><strong>Holds:</strong> {x.range}</div>
          <div><strong>Good for:</strong> {x.use}</div>
          <div style={{ fontFamily: CODE_FONT, color: T.navy, background: T.codeBg, borderRadius: 6, padding: "4px 8px", width: "fit-content" }}>{x.ex}</div>
          <div style={{ color: T.orange, fontSize: 13.5 }}>C vs Java: {x.c}</div>
        </div>
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Four for whole numbers, two for decimals, one for a letter, one for true/false.</div>
    </div>
  );
}

// ── Pick the right box ──
const VALUES = [
  ["Your age: 18", "int", "A small whole number. byte would also fit, but int is the normal choice."],
  ["A canteen dosa price: ₹45.50", "double", "It has a decimal part. double is the default for decimals."],
  ["Section letter: B", "char", "One character, in single quotes: 'B'."],
  ["Did the student pass? yes", "boolean", "Only two answers: true or false."],
  ["Mobile number: 9876543210", "long", "Bigger than about 2.1 billion, so int overflows. long it is."],
  ["Your name: Asha", "String", "Many characters = text. String is not one of the eight primitives (see below)."],
];
const CHOICES = ["int", "long", "double", "char", "boolean", "String"];

function PickTheBox() {
  const [pick, setPick] = useState({});
  const right = VALUES.filter((v, i) => pick[i] === v[1]).length;
  return (
    <div style={{ margin: "6px 0 10px", display: "grid", gap: 8 }}>
      {VALUES.map(([txt, ans, why], i) => {
        const p = pick[i];
        const col = p ? (p === ans ? T.green : T.red) : T.border;
        return (
          <div key={i} style={{ border: `1.5px solid ${col}`, borderRadius: 10, background: T.card, padding: "9px 12px" }}>
            <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ flex: "1 1 220px", fontSize: 14.5 }}>{txt}</span>
              {CHOICES.map((k) => <button key={k} onClick={() => setPick({ ...pick, [i]: k })} style={{ ...pill(p === k, T.blue), padding: "4px 10px", fontSize: 12.5, fontFamily: CODE_FONT }}>{k}</button>)}
            </div>
            {p && <div style={{ fontSize: 13, color: p === ans ? T.green : T.red, marginTop: 5 }}>{p === ans ? "✓ " : `✗ Best fit: ${ans}. `}{why}</div>}
          </div>
        );
      })}
      <div style={{ fontSize: 13, color: T.muted }}>{right} / {VALUES.length} right</div>
    </div>
  );
}

// ── Overflow: the int odometer ──
const MAX = 2147483647;
function Odometer() {
  const [v, setV] = useState(MAX - 3);
  const add = () => setV(v === MAX ? -MAX - 1 : v + 1);
  const wrapped = v < 0;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ border: `2px solid ${wrapped ? T.red : T.teal}`, borderRadius: 12, padding: "10px 16px", background: tint(wrapped ? T.red : T.teal, "0A"), minWidth: 250 }}>
          <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: 1.2, color: wrapped ? T.red : T.teal }}>int views</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 26, fontWeight: 700, color: wrapped ? T.red : T.navy }}>{v.toLocaleString("en-IN")}</div>
        </div>
        <button onClick={add} style={{ ...pill(true, T.blue), fontFamily: CODE_FONT, padding: "9px 16px" }}>views = views + 1;</button>
        <button onClick={() => setV(MAX - 3)} style={pill(false)}>↺ Reset</button>
      </div>
      <div style={{ fontSize: 13.5, marginTop: 8, color: wrapped ? T.red : T.slate }}>
        {wrapped ? "It went past the top and wrapped round to the most negative int. No error, no warning: just a wrong number." : "A video's view counter, 3 views below the biggest int. Keep pressing."}
      </div>
    </div>
  );
}

// ── Exercises ──
const PROFILE = `public class Main {
    public static void main(String[] args) {
        int age = 18;
        long mobile = 9876543210L;
        double cgpa = 8.75;
        char section = 'B';
        boolean hosteller = true;

        System.out.println("Age: " + age);
        System.out.println("Mobile: " + mobile);
        System.out.println("CGPA: " + cgpa);
        System.out.println("Section: " + section);
        System.out.println("Hosteller: " + hosteller);
    }
}`;

const PREDICT = `public class Main {
    public static void main(String[] args) {
        String a = "85";
        int b = 85;
        System.out.println(a + 5);
        System.out.println(b + 5);
        char c = 'A';
        String d = "A";
        System.out.println(c);
        System.out.println(d);
    }
}`;

export const EXERCISES = {
  profile: {
    id: "profile", kind: "type", title: "A student profile in five types",
    task: <>Type this program and press ▶ Run. Five different boxes, five different types. Watch the <code>L</code> on the mobile number.</>,
    show: PROFILE, typeLines: [1, 4, 5, 6], solution: PROFILE,
    hints: ["Each line: type, name, =, value, ;", "The mobile number needs an L at the end: 9876543210L", "char uses single quotes: 'B'. boolean is just true, no quotes."],
    tests: [{ expect: "Age: 18\nMobile: 9876543210\nCGPA: 8.75\nSection: B\nHosteller: true" }],
    requires: [{ re: /long\s+mobile/, msg: "Keep mobile as a long." }, { re: /char\s+section\s*=\s*'B'/, msg: "section is a char: char section = 'B';" }],
  },
  predict: {
    id: "predict", kind: "predict", title: "Predict: text or number?",
    task: <>Four lines print. Which ones do arithmetic, and which just glue text? Type exactly what Java prints.</>,
    code: PREDICT, solution: "855\n90\nA\nA",
    hints: ["a is a String, so + glues: \"85\" + 5 is \"855\".", "b is an int, so 85 + 5 is real arithmetic.", "A char and a one-letter String print the same way."],
  },
  fixTypes: {
    id: "fixTypes", kind: "fix", title: "Bug: three wrong boxes",
    task: <>It should print three lines: <code>Mobile: 9123456780</code>, <code>Temp: 36.6</code>, <code>Grade: A</code>. javac rejects three lines. Fix each one without changing the values or the types.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        long mobile = 9123456780;
        float temp = 36.6;
        char grade = "A";

        System.out.println("Mobile: " + mobile);
        System.out.println("Temp: " + temp);
        System.out.println("Grade: " + grade);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        long mobile = 9123456780L;
        float temp = 36.6f;
        char grade = 'A';

        System.out.println("Mobile: " + mobile);
        System.out.println("Temp: " + temp);
        System.out.println("Grade: " + grade);
    }
}`,
    hints: ["A whole number written in code is an int unless you add L. 9123456780 is too big for int.", "A decimal written in code is a double unless you add f. A float box needs 36.6f.", "Double quotes make a String. A char needs single quotes: 'A'."],
    tests: [{ expect: "Mobile: 9123456780\nTemp: 36.6\nGrade: A" }],
    requires: [{ re: /long\s+mobile/, msg: "Keep mobile a long (add L to the number instead)." }, { re: /float\s+temp/, msg: "Keep temp a float (add f to the number instead)." }, { re: /char\s+grade/, msg: "Keep grade a char." }],
  },
  myCard: {
    id: "myCard", kind: "make", title: "Your own data card",
    task: <>Pick something you own or like: your phone, a cricket player, your bike. Store at least <strong>four facts</strong> about it in variables of <strong>four different primitive types</strong> (for example <code>int</code>, <code>double</code>, <code>char</code>, <code>boolean</code>) and print each one on its own line.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        // four variables of four different types

        // print each one
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int storageGb = 128;
        double price = 15999.00;
        char rating = 'A';
        boolean has5G = true;

        System.out.println("Storage: " + storageGb);
        System.out.println("Price: " + price);
        System.out.println("Rating: " + rating);
        System.out.println("5G: " + has5G);
    }
}`,
    hints: ["Choose from byte, short, int, long, float, double, char, boolean.", "Example: double price = 15999.00;", "Print with System.out.println(\"Price: \" + price);"],
    validate: (code) => {
      const used = new Set((code.match(/\b(byte|short|int|long|float|double|char|boolean)\s+\w+\s*=/g) || []).map((s) => s.split(/\s/)[0]));
      return used.size >= 4 ? null : `You used ${used.size} different primitive type${used.size === 1 ? "" : "s"}. Use at least four (e.g. int, double, char, boolean).`;
    },
    tests: [{
      check: (out) => {
        const l = out.replace(/\r/g, "").split("\n").map((s) => s.trim()).filter(Boolean);
        return l.length >= 4 ? null : "Print each of your four facts on its own line.";
      },
    }],
    success: "Four facts, four boxes, each the right size.",
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY TYPES?", title: "\"85\" is not 85",
    blocks: [
      <P>In Module 3 every field was a <code>String</code>. That works for names, but watch what happens when a teacher adds grace marks to marks stored as text:</P>,
      <TextVsNumber />,
      <KeyIdea>A <strong>data type</strong> tells Java what kind of value a box holds and how much memory it needs. Numbers need number boxes so Java can do arithmetic on them.</KeyIdea>,
    ],
  },
  {
    label: "The Eight Boxes", kicker: "PRIMITIVE TYPES", title: "Eight built-in boxes",
    blocks: [
      <P>Java has exactly eight <strong>primitive</strong> types: simple boxes built into the language. Click each one to see its size in memory and what fits inside.</P>,
      <TypeExplorer />,
      <Note color={T.orange} icon="🔧">In C, the size of <code>int</code> and <code>long</code> depended on the machine and the compiler. Java fixed every size in the rules, so a program gives the same answer on every machine. That is Write Once, Run Anywhere (Lesson 1.3) at the level of single numbers.</Note>,
      <P>Now choose the best box for each value:</P>,
      <PickTheBox />,
      <KeyIdea>Defaults to remember: <code>int</code> for whole numbers, <code>double</code> for decimals. Reach for <code>long</code> only when a number is bigger than about 2.1 billion.</KeyIdea>,
    ],
  },
  {
    label: "Beyond the Box", kicker: "LIMITS AND LITERALS", title: "What happens at the edge",
    blocks: [
      <P>Every box has a size, so every box has a biggest value. An <code>int</code> stops at 2,147,483,647. What happens when one more view comes in?</P>,
      <Odometer />,
      <Note color={T.orange} icon="🔧">In C, going past the top of a signed int is "undefined behaviour": anything can happen. Java defines it exactly: it always wraps round, on every machine. Predictable, but still wrong. Pick a box big enough.</Note>,
      <P>Numbers you type straight into code are called <strong>literals</strong>, and they have types too:</P>,
      <div className="fh-two">
        <CodeBlock title="Literal rules" code={`87          // int (whole numbers)\n9876543210L // long: needs L\n99.99       // double (decimals)\n36.6f       // float: needs f\n'A'         // char: single quotes\n"A"         // String: double quotes\ntrue        // boolean`} />
        <CodeBlock title="Non-primitive types" code={`String name = "Asha";      // text\nint[] marks = {80, 75, 92}; // array (Module 7)\nStudent s = new Student();  // your own class\n\n// These are objects, not boxes of\n// raw bits. Their names start with\n// a capital letter.`} />
      </div>,
      <KeyIdea>Eight <strong>primitive</strong> types hold one simple value directly. Everything else (<code>String</code>, arrays, your own classes) is <strong>non-primitive</strong>: a reference to an object, like the arrows in Lesson 3.1.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Boxes of every type",
    blocks: [
      <P>Now in real Java. Watch the suffixes and the quotes: that is where most first programs go wrong.</P>,
      E.profile,
      E.predict,
      E.fixTypes,
      <P>Your turn, from a blank page:</P>,
      E.myCard,
      <KeyIdea>Choosing a type is choosing a box. Next lesson: what happens when you pour a value from one box into a different-sized one.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "How many primitive data types does Java have?", options: ["4", "6", "8", "Depends on the machine"], answer: 2, explain: "byte, short, int, long, float, double, char, boolean: eight, with the same sizes on every machine." },
  { q: "Which type should store a 10-digit mobile number like 9876543210?", options: ["int", "long", "short", "char"], answer: 1, explain: "int stops at about 2.1 billion (10 digits, but only up to 2147483647). A mobile number needs long, written with an L: 9876543210L." },
  { q: "Which line compiles?", options: ["float f = 3.14;", "char c = \"A\";", "boolean ok = 1;", "double d = 3.14;"], answer: 3, explain: "3.14 is a double literal, so it fits a double box. float needs 3.14f, char needs 'A', and boolean only takes true or false." },
  { q: "Which of these is NOT a primitive type?", options: ["char", "boolean", "String", "byte"], answer: 2, explain: "String is a class: its values are objects. Its capital S is the clue; all eight primitives are lower case." },
];

export default function Unit4_1(props) {
  return (
    <LessonShell {...props} unitId="Unit4_1" crumb="MODULE 4 › LESSON 4.1" title="Eight Boxes: Primitive Types"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 4.2 — Pouring Between Boxes", text: "Pour a small cup into a big one: safe. Pour a big one into a small one: it spills. That is type casting." }} />
  );
}
