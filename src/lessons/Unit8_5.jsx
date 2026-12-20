import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };

// ── Shared counter on the class ──
const NAMES = ["Asha", "Ravi", "Kavya", "Arjun", "Meena"];
function Shared() {
  const [made, setMade] = useState([]);
  const [said, setSaid] = useState("");
  const add = () => made.length < NAMES.length && setMade([...made, NAMES[made.length]]);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ border: `2px solid ${T.amber}`, borderRadius: 12, padding: "8px 14px", background: tint(T.amber, "14"), display: "inline-block", marginBottom: 10 }}>
        <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>CLASS Student (one copy, shared)</div>
        <div style={{ fontFamily: CODE_FONT, fontSize: 16 }}>static int count = <strong>{made.length}</strong></div>
        <div style={{ fontFamily: CODE_FONT, fontSize: 13, color: T.slate }}>static int getCount()</div>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", minHeight: 62 }}>
        {made.map((n) => (
          <div key={n} style={{ border: `2px solid ${T.purple}`, borderRadius: 10, padding: "6px 10px", background: tint(T.purple, "0C") }}>
            <div style={{ fontFamily: MONO, fontSize: 11, color: T.purple }}>object</div>
            <div style={{ fontFamily: CODE_FONT, fontSize: 14 }}>name = "{n}"</div>
          </div>
        ))}
        {made.length === 0 && <div style={{ fontSize: 13, color: T.muted, alignSelf: "center" }}>No objects yet. The class (and count) exists anyway.</div>}
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
        <button onClick={add} style={{ ...btnStyle(), fontFamily: CODE_FONT }}>new Student("{NAMES[made.length] || "…"}")</button>
        <button onClick={() => setSaid(`Student.getCount() → ${made.length}`)} style={{ ...btnStyle(T.amber, T.navy), fontFamily: CODE_FONT }}>Student.getCount()</button>
        <button onClick={() => { setMade([]); setSaid(""); }} style={btnStyle(T.card, T.navy)}>Reset</button>
      </div>
      {said && <div style={{ fontFamily: CODE_FONT, fontSize: 15, marginTop: 8, color: T.green }}>{said}</div>}
    </div>
  );
}

// ── Static vs instance: what can each one use? ──
const CAN = [
  ["static method", "static field (count)", true, "Both belong to the class."],
  ["static method", "instance field (name)", false, "Whose name? A static method runs with no object, so there is no this."],
  ["instance method", "static field (count)", true, "Every object can see the shared class data."],
  ["instance method", "instance field (name)", true, "Its own object's field, through this."],
];
function CanUse() {
  const [a, setA] = useState({});
  const [err, setErr] = useState(true);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      {CAN.map(([who, what, yes, why], i) => (
        <div key={i} style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", marginBottom: 6, fontSize: 14 }}>
          <span style={{ flex: "1 1 280px" }}>Can a <strong>{who}</strong> use an <strong>{what}</strong>?</span>
          <button onClick={() => setA({ ...a, [i]: true })} style={pill(a[i] === true, a[i] === true ? (yes ? T.green : T.red) : T.navy)}>Yes</button>
          <button onClick={() => setA({ ...a, [i]: false })} style={pill(a[i] === false, a[i] === false ? (!yes ? T.green : T.red) : T.navy)}>No</button>
          {a[i] !== undefined && <div style={{ flexBasis: "100%", fontSize: 13, color: a[i] === yes ? T.green : T.red }}>{a[i] === yes ? "✓ " : "✗ "}{why}</div>}
        </div>
      ))}
      <div style={{ display: "flex", gap: 6, margin: "10px 0 4px" }}>
        <button onClick={() => setErr(true)} style={{ ...pill(err, T.red), fontFamily: CODE_FONT }}>int square(int n)</button>
        <button onClick={() => setErr(false)} style={{ ...pill(!err, T.green), fontFamily: CODE_FONT }}>static int square(int n)</button>
      </div>
      <div style={pre}>{`public class Main {
    ${err ? "int square(int n) {       " : "static int square(int n) {"}
        return n * n;
    }
    public static void main(String[] args) {
        System.out.println(square(9));
    }
}`}</div>
      <div style={{ fontSize: 14, color: err ? T.red : T.green, fontFamily: err ? CODE_FONT : "inherit" }}>{err ? "error: non-static method square(int) cannot be referenced from a static context" : "Prints 81. main is static (the JVM calls it before any object exists), so anything it calls directly must be static too."}</div>
    </div>
  );
}

// ── Factory methods ──
const ORDERS = [
  ["Margherita", `new Pizza("Margherita", 10, false, false)`, `Pizza.margherita()`],
  ["Farmhouse", `new Pizza("Farmhouse", 12, true, false)`, `Pizza.farmhouse()`],
  ["Cheese burst", `new Pizza("Margherita", 12, false, true)`, `Pizza.cheeseBurst()`],
];
function Factory() {
  const [fac, setFac] = useState(false);
  const [made, setMade] = useState([]);
  const order = (i) => setMade([...made, `#${101 + made.length} ${ORDERS[i][0]}`].slice(-6));
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
        <button onClick={() => setFac(false)} style={pill(!fac, T.red)}>Call the constructor</button>
        <button onClick={() => setFac(true)} style={pill(fac, T.green)}>Call a factory method</button>
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        {ORDERS.map(([n, c, f], i) => (
          <div key={n} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <button onClick={() => order(i)} style={{ ...btnStyle(T.card, T.navy), minWidth: 120 }}>{n}</button>
            <code style={{ fontFamily: CODE_FONT, fontSize: 14, color: fac ? T.green : T.red }}>{fac ? f : c}</code>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 14, color: fac ? T.green : T.red, margin: "8px 0" }}>
        {fac ? "The name says exactly what you get. The size and flags are decided once, inside the class." : "What do false, true mean? Which order are they in? Every caller must remember, and one swapped flag is a wrong pizza."}
      </div>
      <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>OBJECTS MADE (the factory also numbers them)</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 4, minHeight: 30 }}>
        {made.map((m, i) => <span key={i} style={{ fontFamily: CODE_FONT, fontSize: 13, border: `1.5px solid ${T.purple}`, borderRadius: 8, padding: "3px 8px" }}>{m}</span>)}
      </div>
      <CodeBlock title="Inside the class" code={`class Pizza {
    private static int nextNo = 101;
    private int no;
    private String name;
    private int size;

    private Pizza(String name, int size) {   // private: outsiders can't call new
        this.no = nextNo++;
        this.name = name;
        this.size = size;
    }

    static Pizza margherita() {              // factory method
        return new Pizza("Margherita", 10);
    }
}`} />
    </div>
  );
}

// ── Exercises ──
const UTIL = `class MathUtil {
    static int cube(int n) {
        return n * n * n;
    }

    static boolean isEven(int n) {
        return n % 2 == 0;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(MathUtil.cube(3));
        System.out.println(MathUtil.isEven(7));
    }
}`;

const COUNT = `class Student {
    static int count = 0;
    String name;

    Student(String name) {
        this.name = name;
        count++;
    }

    static int getCount() {
        return count;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(Student.getCount());
        Student a = new Student("Asha");
        Student b = new Student("Ravi");
        System.out.println(Student.getCount());
        System.out.println(a.name + " " + b.name);
    }
}`;

export const EXERCISES = {
  util: {
    id: "util", kind: "type", title: "A utility class",
    task: <><strong>The question:</strong> write a small toolbox class with a method that cubes a number and one that says whether a number is even, and use them without making any object. Static methods are called on the <strong>class name</strong>.</>,
    show: UTIL, typeLines: [2, 6, 11, 13], solution: UTIL,
    hints: ["static int cube(int n) {", "static boolean isEven(int n) {", "Line 11: public class Main {", "System.out.println(MathUtil.cube(3));"],
    tests: [{ expect: "27\nfalse" }],
    requires: [{ re: /static\s+int\s+cube/, msg: "cube must be static." }, { re: /MathUtil\.cube\s*\(/, msg: "Call it on the class: MathUtil.cube(3)." }],
  },
  count: {
    id: "count", kind: "predict", title: "Predict: one counter for all",
    task: <><strong>The question:</strong> a static counter goes up by 1 each time a <code>Student</code> is created. What does it show before any student exists, and after two? <code>count</code> is static: one copy for the whole class.</>,
    code: COUNT, solution: "0\n2\nAsha Ravi",
    hints: ["Before any new, count is 0, and getCount() works anyway: it's static.", "Each constructor call adds 1 to the ONE shared count."],
  },
  fixStatic: {
    id: "fixStatic", kind: "fix", title: "Bug: static context",
    task: <><strong>The question:</strong> square a number with a method called straight from <code>main</code>. It should print <code>Square: 81</code> without creating any object. One word is missing.</>,
    starter: `public class Main {
    int square(int n) {
        return n * n;
    }

    public static void main(String[] args) {
        System.out.println("Square: " + square(9));
    }
}`,
    solution: `public class Main {
    static int square(int n) {
        return n * n;
    }

    public static void main(String[] args) {
        System.out.println("Square: " + square(9));
    }
}`,
    hints: ["'Cannot make a static reference to the non-static method': main is static, so it has no object to call square on.", "Make square static too."],
    tests: [{ expect: "Square: 81" }],
    requires: [{ re: /static\s+int\s+square/, msg: "Make square static." }],
    forbids: [{ re: /new\s+Main/, msg: "Solve it without creating a Main object." }],
  },
  pizza: {
    id: "pizza", kind: "make", title: "Make: a second factory method",
    task: <><strong>The question:</strong> make pizzas only through named factory methods, never with <code>new</code> from outside. The constructor is <code>private</code>. Add <code>static Pizza farmhouse()</code> that makes a <code>"Farmhouse"</code> of size <code>12</code>. Expected: <code>Margherita 10</code> then <code>Farmhouse 12</code>.</>,
    starter: `class Pizza {
    private String name;
    private int size;

    private Pizza(String name, int size) {
        this.name = name;
        this.size = size;
    }

    static Pizza margherita() {
        return new Pizza("Margherita", 10);
    }

    // static Pizza farmhouse() ...

    void show() {
        System.out.println(name + " " + size);
    }
}

public class Main {
    public static void main(String[] args) {
        Pizza a = Pizza.margherita();
        Pizza b = Pizza.farmhouse();
        a.show();
        b.show();
    }
}`,
    solution: `class Pizza {
    private String name;
    private int size;

    private Pizza(String name, int size) {
        this.name = name;
        this.size = size;
    }

    static Pizza margherita() {
        return new Pizza("Margherita", 10);
    }

    static Pizza farmhouse() {
        return new Pizza("Farmhouse", 12);
    }

    void show() {
        System.out.println(name + " " + size);
    }
}

public class Main {
    public static void main(String[] args) {
        Pizza a = Pizza.margherita();
        Pizza b = Pizza.farmhouse();
        a.show();
        b.show();
    }
}`,
    hints: ["Copy the shape of margherita().", "static Pizza farmhouse() { return new Pizza(\"Farmhouse\", 12); }"],
    tests: [{ expect: "Margherita 10\nFarmhouse 12" }],
    requires: [{ re: /static\s+Pizza\s+farmhouse\s*\(\s*\)/, msg: "Write static Pizza farmhouse()." }, { re: /private\s+Pizza\s*\(/, msg: "Keep the constructor private." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "No Object", kicker: "STATIC = BELONGS TO THE CLASS", title: "One copy, shared by every object",
    blocks: [
      <P>In Lesson 4.4 you met <code>static</code> variables. A <strong>static method</strong> also belongs to the class, not to any one object, so you call it on the class name. Make some students and ask the class:</P>,
      <Shared />,
      <Note color={T.purple} icon="🧮">You've used static methods all along: <code>Math.sqrt(16)</code>, <code>Math.max(a, b)</code>, <code>Integer.parseInt("42")</code>, <code>Arrays.sort(a)</code> (Lesson 7.3). Nobody writes <code>new Math()</code>.</Note>,
      <KeyIdea>Static method: <code>ClassName.method()</code>, no object needed. Instance method: <code>object.method()</code>, works on that object's data.</KeyIdea>,
    ],
  },
  {
    label: "Static vs Instance", kicker: "GOTCHA", title: "A static method has no this",
    blocks: [
      <P>A static method can run before any object exists. So what can it reach? Answer each, then see the error every student meets once.</P>,
      <CanUse />,
      <KeyIdea>Static methods can use only static things directly. Use static for tools that need no object's data: counters, conversions, maths.</KeyIdea>,
    ],
  },
  {
    label: "Factory", kicker: "FACTORY METHODS", title: "A static method that builds objects",
    blocks: [
      <P>A <strong>factory method</strong> is a static method that creates and returns an object. Order some pizzas both ways:</P>,
      <Factory />,
      <Note color={T.blue} icon="☕">Real Java is full of them: <code>Integer.valueOf("42")</code>, <code>LocalDate.of(2026, 12, 8)</code>, <code>List.of(1, 2, 3)</code>.</Note>,
      <KeyIdea>Why a factory? It has a <strong>name</strong> that says what you get, it can <strong>check or number</strong> objects, and with a <code>private</code> constructor it's the <strong>only way in</strong>.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Static and factory methods",
    blocks: [
      <P>A utility class, a shared counter, the static-context error, and a factory.</P>,
      E.util,
      E.count,
      E.fixStatic,
      E.pizza,
      <KeyIdea>You now have every tool of a well-built class. Lesson 8.6 puts them all into one: a bank account system.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "How do you call a static method total() of class Bill?", options: ["new total()", "Bill.total()", "this.total()", "static.total()"], answer: 1, explain: "Static methods belong to the class: ClassName.method()." },
  { q: "A static method tries to print the instance field name. What happens?", options: ["Prints null", "Compile error: no object, so no name", "Prints the last object's name", "Run-time error"], answer: 1, explain: "A static method has no this, so it can't reach instance fields directly." },
  { q: "Why is main static?", options: ["To make it faster", "So the JVM can call it before any object exists", "Because it's public", "So it can return a value"], answer: 1, explain: "When the program starts there are no objects yet; the JVM calls Main.main(args) on the class." },
  { q: "Which is a factory method?", options: ["Pizza(String n) { name = n; }", "static Pizza margherita() { return new Pizza(\"Margherita\", 10); }", "void show() { System.out.println(name); }", "private int size;"], answer: 1, explain: "A static method that creates and returns an object of the class." },
];

export default function Unit8_5(props) {
  return (
    <LessonShell {...props} unitId="Unit8_5" crumb="MODULE 8 › LESSON 8.5" title="No Object Needed: Static and Factory Methods"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 8.6 — Capstone: The Bank", text: "Private balances, a constructor, deposit and withdraw that say no, account numbers from a static counter, and a factory to open accounts." }} />
  );
}
