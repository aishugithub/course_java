import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };

// ── The Need: C makes you invent names ──
const NEED = {
  c: {
    label: "C: a new name each time", col: T.orange,
    code: `#include <stdio.h>

int add_int(int a, int b) { return a + b; }
double add_double(double a, double b) { return a + b; }
int add_three(int a, int b, int c) { return a + b + c; }

int main() {
    printf("%d\\n", add_int(2, 3));
    printf("%.1f\\n", add_double(2.5, 1.5));
    printf("%d\\n", add_three(1, 2, 3));
    return 0;
}
// C's own library: abs(), labs(), fabs()`,
    say: "C allows only one function per name. Three kinds of 'add' means three names to remember, and calling the wrong one silently truncates.",
  },
  java: {
    label: "Java: one name, many versions", col: T.green,
    code: `public class Main {
    static int add(int a, int b) { return a + b; }
    static double add(double a, double b) { return a + b; }
    static int add(int a, int b, int c) { return a + b + c; }

    public static void main(String[] args) {
        System.out.println(add(2, 3));
        System.out.println(add(2.5, 1.5));
        System.out.println(add(1, 2, 3));
    }
}
// Java's own library: Math.abs() for int, long, float, double`,
    say: "One name. Java looks at the arguments and picks the matching version. That is method overloading.",
  },
};
function Need() {
  const [k, setK] = useState("c");
  const n = NEED[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {Object.entries(NEED).map(([key, v]) => <button key={key} onClick={() => setK(key)} style={pill(k === key, v.col)}>{v.label}</button>)}
      </div>
      <div style={{ ...pre, borderLeft: `4px solid ${n.col}` }}>{n.code}</div>
      <div style={{ fontSize: 14, color: n.col }}>{n.say}</div>
    </div>
  );
}

// ── The Rule: legal overload or clash? ──
const PAIRS = [
  { a: "void print(int x)", b: "void print(String x)", ok: true, why: "Different parameter TYPE. Legal." },
  { a: "int sum(int a, int b)", b: "int sum(int a, int b, int c)", ok: true, why: "Different NUMBER of parameters. Legal." },
  { a: "void pay(int amt, String to)", b: "void pay(String to, int amt)", ok: true, why: "Different ORDER of types. Legal (but confusing, so use it rarely)." },
  { a: "int half(int n)", b: "double half(int n)", ok: false, why: "Only the return type differs. Java can't tell half(7) apart: 'Duplicate method half(int)'." },
  { a: "int area(int side)", b: "int area(int s)", ok: false, why: "Only the parameter NAME differs. To Java both are area(int): a clash." },
  { a: "static void show(int x)", b: "void show(int x)", ok: false, why: "static vs not is not part of the signature. Still a duplicate show(int)." },
];
function Rule() {
  const [pick, setPick] = useState({});
  const score = PAIRS.filter((p, i) => pick[i] !== undefined && pick[i] === p.ok).length;
  return (
    <div style={{ margin: "6px 0 10px", display: "grid", gap: 8 }}>
      {PAIRS.map((p, i) => {
        const done = pick[i] !== undefined;
        const right = done && pick[i] === p.ok;
        return (
          <div key={i} style={{ border: `1.5px solid ${!done ? T.border : right ? T.green : T.red}`, borderRadius: 10, padding: "8px 12px", background: T.card }}>
            <div style={{ fontFamily: CODE_FONT, fontSize: 13.5 }}>{p.a}</div>
            <div style={{ fontFamily: CODE_FONT, fontSize: 13.5 }}>{p.b}</div>
            {!done ? (
              <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                <button onClick={() => setPick({ ...pick, [i]: true })} style={pill(false, T.green)}>Legal overload</button>
                <button onClick={() => setPick({ ...pick, [i]: false })} style={pill(false, T.red)}>Compile error</button>
              </div>
            ) : <div style={{ fontSize: 13.5, marginTop: 6, color: right ? T.green : T.red }}>{right ? "✓ " : "✗ "}{p.why}</div>}
          </div>
        );
      })}
      <div style={{ fontSize: 14, color: T.slate }}>Score: <strong>{score} / {PAIRS.length}</strong></div>
    </div>
  );
}

// ── Pick the version: the compiler matches arguments ──
const SIGS = ["add(int a, int b)", "add(double a, double b)", "add(int a, int b, int c)"];
const CALLS = [
  { call: "add(2, 3)", hit: 0, out: "5", say: "Two ints: an exact match for add(int, int)." },
  { call: "add(2.5, 1.5)", hit: 1, out: "4.0", say: "Two doubles: an exact match for add(double, double)." },
  { call: "add(1, 2, 3)", hit: 2, out: "6", say: "Three arguments: only one version takes three." },
  { call: "add(2, 1.5)", hit: 1, out: "3.5", say: "No add(int, double). Java widens 2 to 2.0 (Lesson 4.2) and uses add(double, double)." },
  { call: "add(\"2\", \"3\")", hit: -1, out: "", say: "No version takes Strings, and a String can't widen to a number: compile error, before the program ever runs." },
];
function Picker() {
  const [k, setK] = useState(0);
  const c = CALLS[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {CALLS.map((x, i) => <button key={x.call} onClick={() => setK(i)} style={{ ...pill(k === i, T.blue), fontFamily: CODE_FONT }}>{x.call}</button>)}
      </div>
      <div style={{ display: "grid", gap: 6, margin: "10px 0" }}>
        {SIGS.map((s, i) => (
          <div key={s} style={{ fontFamily: CODE_FONT, fontSize: 14, padding: "7px 12px", borderRadius: 8, border: `2px solid ${c.hit === i ? T.green : T.border}`, background: c.hit === i ? tint(T.green, "12") : T.card, color: c.hit === -1 ? T.muted : T.text }}>
            static {i === 1 ? "double" : "int   "} {s} {c.hit === i && <span style={{ color: T.green, fontFamily: MONO, fontSize: 11 }}> ◀ chosen</span>}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ background: T.termBg, color: c.hit === -1 ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "6px 12px", minWidth: 80 }}>{c.hit === -1 ? "compile error" : c.out}</div>
        <div style={{ fontSize: 14, color: T.slate, flex: "1 1 260px" }}>{c.say}</div>
      </div>
    </div>
  );
}

// ── Exercises ──
const AREA = `public class Main {
    static int area(int side) {
        return side * side;
    }

    static int area(int length, int width) {
        return length * width;
    }

    public static void main(String[] args) {
        System.out.println(area(5));
        System.out.println(area(4, 6));
    }
}`;

const SHOW = `public class Main {
    static void show(int x) {
        System.out.println("int " + x);
    }

    static void show(double x) {
        System.out.println("double " + x);
    }

    static void show(String x) {
        System.out.println("String " + x);
    }

    public static void main(String[] args) {
        show(7);
        show(7.5);
        show("7");
    }
}`;

export const EXERCISES = {
  areaTyped: {
    id: "areaTyped", kind: "type", title: "Two areas, one name",
    task: <><strong>The question:</strong> work out the area of a square (one number) and of a rectangle (two numbers) with two methods that share one name, <code>area</code>. Type the class header and both <code>area</code> versions.</>,
    show: AREA, typeLines: [1, 2, 6, 7], solution: AREA,
    hints: ["public class Main {", "static int area(int side) {", "static int area(int length, int width) {", "return length * width;"],
    tests: [{ expect: "25\n24" }],
    requires: [{ re: /static\s+int\s+area\s*\(\s*int\s+\w+\s*\)/, msg: "Keep the one-parameter version: static int area(int side)" }, { re: /static\s+int\s+area\s*\(\s*int\s+\w+\s*,\s*int\s+\w+\s*\)/, msg: "Add the two-parameter version: static int area(int length, int width)" }],
  },
  show: {
    id: "show", kind: "predict", title: "Predict: which show() runs?",
    task: <><strong>The question:</strong> there are three versions of <code>show</code>: for an <code>int</code>, a <code>double</code> and a <code>String</code>. <code>main</code> calls <code>show</code> three times. Trace the three calls: which version runs each time, and what does it print?</>,
    code: SHOW, solution: "int 7\ndouble 7.5\nString 7",
    hints: ["Look only at the type of each argument: 7, 7.5 and \"7\".", "7 is an int, 7.5 is a double, \"7\" (in quotes) is a String."],
  },
  fixHalf: {
    id: "fixHalf", kind: "fix", title: "Bug: two halves that clash",
    task: <><strong>The question:</strong> halve a whole number and halve a decimal number with two methods both called <code>half</code>. It should print <code>3</code> then <code>3.5</code>. The two <code>half</code> methods differ only in return type. Change one so they are a real overload.</>,
    starter: `public class Main {
    static int half(int n) {
        return n / 2;
    }

    static double half(int n) {
        return n / 2.0;
    }

    public static void main(String[] args) {
        System.out.println(half(7));
        System.out.println(half(7.0));
    }
}`,
    solution: `public class Main {
    static int half(int n) {
        return n / 2;
    }

    static double half(double n) {
        return n / 2;
    }

    public static void main(String[] args) {
        System.out.println(half(7));
        System.out.println(half(7.0));
    }
}`,
    hints: ["'Duplicate method half(int)': the return type is not part of the signature.", "Make the second one take a double: static double half(double n)"],
    tests: [{ expect: "3\n3.5" }],
    requires: [{ re: /double\s+half\s*\(\s*double\s+\w+\s*\)/, msg: "The second version should take a double: static double half(double n)" }],
  },
  max3: {
    id: "max3", kind: "make", title: "Make: biggest of three",
    task: <><strong>The question:</strong> find the largest of two numbers and the largest of three numbers with methods that share one name, <code>max</code>. <code>max(int a, int b)</code> already works. Add an overload <code>max(int a, int b, int c)</code>. Expected: <code>9</code> then <code>11</code>. Bonus: let the new one call the old one.</>,
    starter: `public class Main {
    static int max(int a, int b) {
        if (a > b) {
            return a;
        }
        return b;
    }

    // add max(int a, int b, int c) here

    public static void main(String[] args) {
        System.out.println(max(3, 9));
        System.out.println(max(4, 11, 7));
    }
}`,
    solution: `public class Main {
    static int max(int a, int b) {
        if (a > b) {
            return a;
        }
        return b;
    }

    static int max(int a, int b, int c) {
        return max(max(a, b), c);
    }

    public static void main(String[] args) {
        System.out.println(max(3, 9));
        System.out.println(max(4, 11, 7));
    }
}`,
    hints: ["static int max(int a, int b, int c) {", "The bigger of a and b is max(a, b). Compare that with c: return max(max(a, b), c);"],
    tests: [{ expect: "9\n11" }],
    requires: [{ re: /static\s+int\s+max\s*\(\s*int\s+\w+\s*,\s*int\s+\w+\s*,\s*int\s+\w+\s*\)/, msg: "Write the three-parameter version: static int max(int a, int b, int c)" }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY OVERLOAD?", title: "Three adds, three names?",
    blocks: [
      <P>You learned in Semester 1 that every C function needs its own name. Adding ints, adding doubles and adding three numbers means three names. Compare:</P>,
      <Need />,
      <Note color={T.purple} icon="📞">Like the word "call": call a friend, call a taxi, call a meeting. One word; what you mean depends on what follows it.</Note>,
      <KeyIdea><strong>Method overloading</strong>: several methods in one class with the same name but different parameter lists.</KeyIdea>,
    ],
  },
  {
    label: "The Rule", kicker: "SIGNATURE", title: "What makes two versions different?",
    blocks: [
      <P>Java tells methods apart by their <strong>signature</strong>: the name plus the parameter types, in order. Decide for each pair:</P>,
      <Rule />,
      <KeyIdea>Change the number, type or order of parameters. Changing only the return type or the parameter names is a clash.</KeyIdea>,
    ],
  },
  {
    label: "Pick One", kicker: "COMPILE TIME", title: "How Java chooses a version",
    blocks: [
      <P>Click a call. The compiler compares the arguments with every version and picks the best match, before the program runs:</P>,
      <Picker />,
      <Note color={T.blue} icon="⏱️">The choice is fixed when you compile. That's why overloading is called <strong>compile-time polymorphism</strong> (or static polymorphism). Lesson 10.3 shows the runtime kind.</Note>,
      <KeyIdea>Exact match first. If none, Java widens (int → double). If still nothing fits, it's a compile error.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Overload it yourself",
    blocks: [
      <P>Type two <code>area</code> versions, predict a three-way <code>show</code>, fix a clash, then add a <code>max</code> for three numbers.</P>,
      E.areaTyped,
      E.show,
      E.fixHalf,
      E.max3,
      <KeyIdea>Constructors can be overloaded too. Lesson 10.2: three ways to create a Student, and the tricky calls that make Java say "ambiguous".</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which pair is a legal overload?", options: ["int f(int a) and double f(int a)", "int f(int a) and int f(int b)", "int f(int a) and int f(double a)", "void f() and static void f()"], answer: 2, explain: "Only the parameter list counts. int vs double parameter is a real difference." },
  { q: "Overloading is decided…", options: ["At compile time", "At run time", "By the JVM's garbage collector", "By the return type"], answer: 0, explain: "The compiler matches arguments to a version, so it's compile-time (static) polymorphism." },
  { q: "add(int, int) and add(double, double) exist. Which runs for add(3, 1.5)?", options: ["add(int, int)", "add(double, double)", "Compile error", "Both"], answer: 1, explain: "3 widens to 3.0, so add(double, double) matches." },
  { q: "Why doesn't C have abs() for every type under one name?", options: ["C has no ints", "C does not allow two functions with the same name", "C has no return types", "It does"], answer: 1, explain: "C function names must be unique, hence abs, labs and fabs." },
];

export default function Unit10_1(props) {
  return (
    <LessonShell {...props} unitId="Unit10_1" crumb="MODULE 10 › LESSON 10.1" title="One Name, Many Jobs: Overloading"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 10.2 — Overloaded Constructors", text: "new Student(), new Student(\"Asha\"), new Student(\"Ravi\", 15): three ways in, and this(...) to avoid repeating yourself." }} />
  );
}
