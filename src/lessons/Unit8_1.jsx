import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto" };

// ── The Need: one rule written four times vs once ──
const NAMES = ["asha", "ravi", "kavya", "arjun"];
function Repeat() {
  const [method, setMethod] = useState(false);
  const [pass, setPass] = useState(40);
  const N = ({ v }) => <span style={{ background: tint(T.amber, "44"), borderRadius: 4, padding: "0 3px", fontWeight: 700 }}>{v}</span>;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        <button onClick={() => setMethod(false)} style={pill(!method, T.red)}>Copy-paste the rule</button>
        <button onClick={() => setMethod(true)} style={pill(method, T.green)}>Write a method once</button>
      </div>
      <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", fontSize: 14 }}>
        The college changes the pass mark to:
        {[40, 45, 50].map((v) => <button key={v} onClick={() => setPass(v)} style={pill(pass === v, T.amber)}>{v}</button>)}
      </div>
      <div style={pre}>
        {!method ? NAMES.map((n) => (
          <div key={n}>if ({n} &gt;= <N v={pass} />) System.out.println("{n}: PASS");</div>
        )) : (
          <>
            <div>String result(int m) {"{"}</div>
            <div>{"    "}if (m &gt;= <N v={pass} />) return "PASS";</div>
            <div>{"    "}return "FAIL";</div>
            <div>{"}"}</div>
            {NAMES.map((n) => <div key={n}>System.out.println("{n}: " + result({n}));</div>)}
          </>
        )}
      </div>
      <div style={{ fontSize: 14, color: method ? T.green : T.red }}>
        {method ? "1 place to edit. Every student gets the new rule at once." : `4 places to edit (60 for a whole class). Miss one and one student is graded on the old rule.`}
      </div>
    </div>
  );
}

// ── Anatomy of a method header ──
const PARTS = [
  ["public", T.purple, "Access: who may call it. public = anyone. (Lesson 8.4)"],
  ["double", T.blue, "Return type: what kind of value comes back. void = nothing comes back."],
  ["average", T.green, "Name: a verb in camelCase, saying what it does."],
  ["(int a, int b, int c)", T.teal, "Parameters: the inputs. Each has a type and a name, like local variables."],
  ["{ return (a + b + c) / 3.0; }", T.orange, "Body: the steps. return hands the answer back and ends the method."],
];
function Anatomy() {
  const [k, setK] = useState(null);
  const [call, setCall] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ fontFamily: CODE_FONT, fontSize: 16, display: "flex", gap: 6, flexWrap: "wrap" }}>
        {PARTS.map(([t, col], i) => (
          <span key={i} onClick={() => setK(i)} style={{ cursor: "pointer", padding: "4px 7px", borderRadius: 6, border: `2px solid ${k === i ? col : "transparent"}`, background: tint(col, k === i ? "22" : "10"), color: col, fontWeight: 700 }}>{t}</span>
        ))}
      </div>
      <div style={{ minHeight: 44, fontSize: 14.5, marginTop: 8, color: k === null ? T.muted : PARTS[k][1] }}>{k === null ? "Tap each part of the header." : PARTS[k][2]}</div>
      <button onClick={() => setCall(!call)} style={btnStyle(call ? T.card : T.navy, call ? T.navy : "#fff")}>{call ? "Hide the call" : "Now call it ▶"}</button>
      {call && (
        <div style={{ ...pre, fontSize: 14.5 }}>
          <div>double r = m.average(<span style={{ color: T.teal, fontWeight: 700 }}>70, 80, 90</span>);</div>
          <div style={{ color: T.muted, fontFamily: "inherit", fontSize: 13 }}>// a = 70, b = 80, c = 90  (arguments copied into parameters, in order)</div>
          <div style={{ color: T.muted, fontSize: 13 }}>// (70 + 80 + 90) / 3.0 = 80.0 comes back and is stored in r</div>
        </div>
      )}
    </div>
  );
}

// ── Trace: the call stack ──
const PROG = [
  "class Calc {",
  "    int square(int n) {",
  "        int r = n * n;",
  "        return r;",
  "    }",
  "}",
  "",
  "public class Main {",
  "    public static void main(String[] args) {",
  "        Calc c = new Calc();",
  "        int x = 4;",
  "        int y = c.square(x + 1);",
  "        System.out.println(y);",
  "    }",
  "}",
];
const STEPS = [
  { line: 8, frames: [["main", []]], say: "main starts. Its stack frame (its own box of local variables) is created." },
  { line: 9, frames: [["main", [["c", "→ Calc object"]]]], say: "new Calc() makes an object on the heap; c holds the arrow to it." },
  { line: 10, frames: [["main", [["c", "→ Calc"], ["x", 4]]]], say: "x = 4 goes into main's frame." },
  { line: 11, frames: [["main", [["c", "→ Calc"], ["x", 4]]], ["square", [["n", 5]]]], say: "The call: x + 1 = 5 is worked out first, then COPIED into the parameter n. A new frame for square sits on top." },
  { line: 2, frames: [["main", [["c", "→ Calc"], ["x", 4]]], ["square", [["n", 5], ["r", 25]]]], say: "r is a local of square. It lives only in square's frame." },
  { line: 3, frames: [["main", [["c", "→ Calc"], ["x", 4], ["y", 25]]]], say: "return r: the value 25 goes back to the caller and square's frame is thrown away. n and r are gone." },
  { line: 12, frames: [["main", [["c", "→ Calc"], ["x", 4], ["y", 25]]]], say: "println(y) prints 25.", out: "25" },
];
function Trace() {
  const [s, setS] = useState(0);
  const st = STEPS[s];
  return (
    <div style={{ margin: "6px 0 10px", display: "flex", gap: 12, flexWrap: "wrap" }}>
      <div style={{ flex: "1 1 280px" }}>
        <div style={{ ...pre, margin: 0 }}>
          {PROG.map((l, i) => (
            <div key={i} style={{ background: i === st.line ? tint(T.amber, "33") : "transparent", borderRadius: 4, whiteSpace: "pre", minHeight: 20 }}>{l}</div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <button onClick={() => setS(Math.max(0, s - 1))} style={btnStyle(T.card, T.navy)}>◀ Back</button>
          <button disabled={s === STEPS.length - 1} onClick={() => setS(s + 1)} style={btnStyle(s === STEPS.length - 1 ? T.muted : T.navy, "#fff", s === STEPS.length - 1)}>Step ▶</button>
          <span style={{ fontFamily: MONO, fontSize: 12, color: T.muted, alignSelf: "center" }}>{s + 1} / {STEPS.length}</span>
        </div>
      </div>
      <div style={{ flex: "1 1 220px" }}>
        <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2, marginBottom: 4 }}>THE STACK (top = running now)</div>
        <div style={{ display: "flex", flexDirection: "column-reverse", gap: 6 }}>
          {st.frames.map(([name, vars], i) => (
            <div key={name} style={{ border: `2px solid ${i === st.frames.length - 1 ? T.teal : T.border}`, borderRadius: 10, padding: "6px 10px", background: i === st.frames.length - 1 ? tint(T.teal, "10") : T.card }}>
              <div style={{ fontFamily: MONO, fontSize: 12, color: T.teal, fontWeight: 700 }}>{name}()</div>
              {vars.length === 0 && <div style={{ fontSize: 12.5, color: T.muted }}>(empty)</div>}
              {vars.map(([n, v]) => <div key={n} style={{ fontFamily: CODE_FONT, fontSize: 14 }}>{n} = <strong>{v}</strong></div>)}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 13.5, color: T.slate, marginTop: 8, lineHeight: 1.5 }}>{st.say}</div>
        {st.out && <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, borderRadius: 8, padding: "6px 10px", marginTop: 6 }}>{st.out}</div>}
      </div>
    </div>
  );
}

// ── Gotchas ──
const MAIN = (lines) => `public class Main {\n    public static void main(String[] args) {\n${lines.map((l) => "        " + l + "\n").join("")}    }\n}`;
const GOT = [
  { k: "Missing return", bad: `class Calc {\n    int square(int n) {\n        int r = n * n;\n    }\n}`, err: "error: missing return statement", good: `class Calc {\n    int square(int n) {\n        int r = n * n;\n        return r;\n    }\n}`, why: "The header promises an int. Every path through the body must return one." },
  { k: "Using a void result", bad: `class Greeter {\n    void greet() {\n        System.out.println("Hi");\n    }\n}\n\n${MAIN(["Greeter g = new Greeter();", "String s = g.greet();"])}`, err: "error: incompatible types: void cannot be converted to String", good: `class Greeter {\n    String greet() {\n        return "Hi";\n    }\n}\n\n${MAIN(["Greeter g = new Greeter();", "String s = g.greet();", "System.out.println(s);"])}`, why: "void means nothing comes back, so there is nothing to store. Return a value if the caller needs one." },
  { k: "Changing a parameter", bad: `class Box {\n    void addTen(int x) {\n        x = x + 10;\n    }\n}\n\n${MAIN(["Box b = new Box();", "int n = 5;", "b.addTen(n);   // n is still 5!", "System.out.println(n);"])}`, err: "No error. The program just doesn't do what you meant: it prints 5.", good: `class Box {\n    int addTen(int x) {\n        return x + 10;\n    }\n}\n\n${MAIN(["Box b = new Box();", "int n = 5;", "n = b.addTen(n);   // n is 15", "System.out.println(n);"])}`, why: "Java copies the argument's value into the parameter (pass by value). Changing the copy never changes the caller's variable. Return the new value instead." },
];
function Gotchas() {
  const [k, setK] = useState(0);
  const [fixed, setFixed] = useState(false);
  const g = GOT[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        {GOT.map((x, i) => <button key={x.k} onClick={() => { setK(i); setFixed(false); }} style={pill(k === i, T.blue)}>{x.k}</button>)}
      </div>
      <div style={{ ...pre, borderColor: fixed ? T.green : T.red, whiteSpace: "pre" }}>{fixed ? g.good : g.bad}</div>
      {!fixed && <div style={{ fontFamily: CODE_FONT, fontSize: 13, color: T.red, marginBottom: 6 }}>{g.err}</div>}
      <button onClick={() => setFixed(!fixed)} style={btnStyle(fixed ? T.card : T.green, fixed ? T.navy : "#fff")}>{fixed ? "Show the broken one" : "Fix it ✓"}</button>
      {fixed && <div style={{ fontSize: 14, color: T.green, marginTop: 8 }}>{g.why}</div>}
    </div>
  );
}

// ── Exercises ──
const CALC = `class Calc {
    int square(int n) {
        return n * n;
    }

    void greet(String name) {
        System.out.println("Hello, " + name);
    }
}

public class Main {
    public static void main(String[] args) {
        Calc c = new Calc();
        c.greet("Asha");
        int s = c.square(7);
        System.out.println("Square: " + s);
    }
}`;

const PRED = `class Box {
    void addTen(int x) {
        x = x + 10;
        System.out.println("inside: " + x);
    }
}

public class Main {
    public static void main(String[] args) {
        Box b = new Box();
        int n = 5;
        b.addTen(n);
        System.out.println("outside: " + n);
    }
}`;

export const EXERCISES = {
  calc: {
    id: "calc", kind: "type", title: "Two kinds of method",
    task: <><strong>The question:</strong> give a <code>Calc</code> class two methods: <code>greet</code> prints a greeting for a name, and <code>square</code> works out a number times itself and hands it back. One method <strong>returns</strong> a value, the other just <strong>does</strong> something (<code>void</code>).</>,
    show: CALC, typeLines: [2, 3, 6, 11, 15], solution: CALC,
    hints: ["int square(int n) {  then  return n * n;", "void greet(String name) {", "int s = c.square(7);  stores the returned value."],
    tests: [{ expect: "Hello, Asha\nSquare: 49" }],
    requires: [{ re: /return\s+n\s*\*\s*n/, msg: "square should return n * n." }],
  },
  pred: {
    id: "pred", kind: "predict", title: "Predict: inside and outside",
    task: <><strong>The question:</strong> <code>main</code> passes <code>n</code> to a method that adds 10 to its parameter <code>x</code>. What do the "inside" and "outside" lines print? Does <code>n</code> in main change too?</>,
    code: PRED, solution: "inside: 15\noutside: 5",
    hints: ["n's value 5 is COPIED into x.", "x becomes 15 inside the method; n in main is untouched."],
  },
  fixAvg: {
    id: "fixAvg", kind: "fix", title: "Bug: the average that never comes back",
    task: <><strong>The question:</strong> a <code>Marks</code> class has a method that works out the average of three marks for <code>main</code> to print. It should print <code>Average: 80.0</code>. The method works the answer out... and then keeps it.</>,
    starter: `class Marks {
    void average(int a, int b, int c) {
        double avg = (a + b + c) / 3.0;
    }
}

public class Main {
    public static void main(String[] args) {
        Marks m = new Marks();
        double r = m.average(70, 80, 90);
        System.out.println("Average: " + r);
    }
}`,
    solution: `class Marks {
    double average(int a, int b, int c) {
        double avg = (a + b + c) / 3.0;
        return avg;
    }
}

public class Main {
    public static void main(String[] args) {
        Marks m = new Marks();
        double r = m.average(70, 80, 90);
        System.out.println("Average: " + r);
    }
}`,
    hints: ["void cannot be converted to double: a void method gives nothing back.", "Change void to double in the header.", "Then add  return avg;  as the last line of the method."],
    tests: [{ expect: "Average: 80.0" }],
    requires: [{ re: /double\s+average\s*\(/, msg: "The method should return a double." }, { re: /return/, msg: "Hand the answer back with return." }],
  },
  grade: {
    id: "grade", kind: "make", title: "Make: a grading method",
    task: <><strong>The question:</strong> write a method that turns a mark into a grade letter. Give <code>Grader</code> a method <code>char grade(int marks)</code>: 90 or more → <code>'A'</code>, 75 or more → <code>'B'</code>, 50 or more → <code>'C'</code>, else <code>'F'</code>. main is written; it should print <code>95 A</code>, <code>80 B</code>, <code>40 F</code>.</>,
    starter: `class Grader {
    // char grade(int marks) { ... }
}

public class Main {
    public static void main(String[] args) {
        Grader g = new Grader();
        int[] marks = {95, 80, 40};
        for (int m : marks) {
            System.out.println(m + " " + g.grade(m));
        }
    }
}`,
    solution: `class Grader {
    char grade(int marks) {
        if (marks >= 90) {
            return 'A';
        } else if (marks >= 75) {
            return 'B';
        } else if (marks >= 50) {
            return 'C';
        }
        return 'F';
    }
}

public class Main {
    public static void main(String[] args) {
        Grader g = new Grader();
        int[] marks = {95, 80, 40};
        for (int m : marks) {
            System.out.println(m + " " + g.grade(m));
        }
    }
}`,
    hints: ["Header: char grade(int marks) {", "An else-if ladder (Lesson 6.1), with return 'A'; etc. in each branch.", "The last line must be return 'F'; so every path returns."],
    tests: [{ expect: "95 A\n80 B\n40 F" }],
    requires: [{ re: /char\s+grade\s*\(\s*int\s+\w+\s*\)/, msg: "Write the method char grade(int marks)." }],
  },
  rect: {
    id: "rect", kind: "make", title: "Make: area and perimeter",
    task: <><strong>The question:</strong> work out the area and the perimeter of a rectangle from its own length and width. Methods can use the object's own fields. Add <code>int area()</code> and <code>int perimeter()</code> to <code>Rectangle</code>, using <code>length</code> and <code>width</code>. Expected: <code>Area: 24</code> and <code>Perimeter: 20</code>.</>,
    starter: `class Rectangle {
    int length;
    int width;

    // int area() ...
    // int perimeter() ...
}

public class Main {
    public static void main(String[] args) {
        Rectangle r = new Rectangle();
        r.length = 6;
        r.width = 4;
        System.out.println("Area: " + r.area());
        System.out.println("Perimeter: " + r.perimeter());
    }
}`,
    solution: `class Rectangle {
    int length;
    int width;

    int area() {
        return length * width;
    }

    int perimeter() {
        return 2 * (length + width);
    }
}

public class Main {
    public static void main(String[] args) {
        Rectangle r = new Rectangle();
        r.length = 6;
        r.width = 4;
        System.out.println("Area: " + r.area());
        System.out.println("Perimeter: " + r.perimeter());
    }
}`,
    hints: ["No parameters needed: the method reads the fields of the object it was called on.", "int area() { return length * width; }", "int perimeter() { return 2 * (length + width); }"],
    tests: [{ expect: "Area: 24\nPerimeter: 20" }],
    requires: [{ re: /int\s+area\s*\(\s*\)/, msg: "Write int area()." }, { re: /int\s+perimeter\s*\(\s*\)/, msg: "Write int perimeter()." }],
    forbids: [{ re: /return\s+(24|20)\s*;/, msg: "Work it out from length and width, not typed numbers." }],
  },
  studentGrade: {
    id: "studentGrade", kind: "make", title: "Make: a Student who knows the grade",
    task: <><strong>The question:</strong> write a <code>Student</code> class with fields and methods: one method shows the student's details, another works out and returns the grade (the question-bank program). Give <code>Student</code> two methods. <code>void display()</code> prints <code>Asha, roll 12, marks 92</code> from the fields. <code>char getGrade()</code> returns <code>'A'</code> for 90 or more, <code>'B'</code> for 75 or more, <code>'C'</code> for 50 or more, else <code>'F'</code>. main is written; it should print <code>Asha, roll 12, marks 92</code>, <code>Grade: A</code>, <code>Ravi, roll 15, marks 64</code>, <code>Grade: C</code>.</>,
    starter: `class Student {
    String name;
    int rollNo;
    int marks;

    // void display() here
    // char getGrade() here
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        a.name = "Asha";
        a.rollNo = 12;
        a.marks = 92;
        Student b = new Student();
        b.name = "Ravi";
        b.rollNo = 15;
        b.marks = 64;
        a.display();
        System.out.println("Grade: " + a.getGrade());
        b.display();
        System.out.println("Grade: " + b.getGrade());
    }
}`,
    solution: `class Student {
    String name;
    int rollNo;
    int marks;

    void display() {
        System.out.println(name + ", roll " + rollNo + ", marks " + marks);
    }

    char getGrade() {
        if (marks >= 90) {
            return 'A';
        } else if (marks >= 75) {
            return 'B';
        } else if (marks >= 50) {
            return 'C';
        }
        return 'F';
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        a.name = "Asha";
        a.rollNo = 12;
        a.marks = 92;
        Student b = new Student();
        b.name = "Ravi";
        b.rollNo = 15;
        b.marks = 64;
        a.display();
        System.out.println("Grade: " + a.getGrade());
        b.display();
        System.out.println("Grade: " + b.getGrade());
    }
}`,
    hints: ["void display() {  then one println that joins name, \", roll \", rollNo, \", marks \" and marks.", "char getGrade() {  reads the field marks: no parameter needed.", "An else-if ladder with return 'A'; return 'B'; return 'C'; and a last return 'F';"],
    tests: [{ expect: "Asha, roll 12, marks 92\nGrade: A\nRavi, roll 15, marks 64\nGrade: C" }],
    requires: [{ re: /void\s+display\s*\(\s*\)/, msg: "Write the method void display()." }, { re: /char\s+getGrade\s*\(\s*\)/, msg: "Write the method char getGrade()." }],
    forbids: [{ re: /"(Asha|Ravi),/, msg: "display() should print the fields, not a typed name." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHY METHODS?", title: "One rule, written once",
    blocks: [
      <P>In Lesson 3.1 your <code>Student</code> could <code>introduce()</code> itself. That was a <strong>method</strong>. Now see why every program needs them: change the pass mark below.</P>,
      <Repeat />,
      <KeyIdea>A <strong>method</strong> is a named block of steps inside a class. Write the steps once, call them by name as often as you like.</KeyIdea>,
    ],
  },
  {
    label: "Anatomy", kicker: "THE HEADER", title: "Five parts of a method",
    blocks: [
      <P>A method is a little machine: values go in (parameters), work happens (body), one value comes out (return type).</P>,
      <Anatomy />,
      <Note color={T.orange} icon="🔁">C vs Java: in C, <code>float average(int a, int b, int c)</code> is a free-standing function. In Java every method lives <strong>inside a class</strong> and is usually called <strong>on an object</strong>: <code>m.average(…)</code>. The object brings its own data along.</Note>,
      <KeyIdea>Header = access + return type + name + (parameters). <code>void</code> means "does something, returns nothing".</KeyIdea>,
    ],
  },
  {
    label: "Trace It", kicker: "SEE IT RUN", title: "A call gets its own stack frame",
    blocks: [
      <P>Remember the stack and heap from Lesson 2.3? Every method call gets a fresh box on the stack for its parameters and locals. Step through:</P>,
      <Trace />,
      <KeyIdea>Call = copy arguments into a new frame, run the body, send back the return value, throw the frame away.</KeyIdea>,
    ],
  },
  {
    label: "Gotchas", kicker: "CLASSIC MISTAKES", title: "Three ways methods trip you up",
    blocks: [
      <P>Each one below is in almost every first-year lab. Read the broken code, guess the problem, then fix it.</P>,
      <Gotchas />,
      <KeyIdea>If the caller needs an answer, <strong>return</strong> it. Changing a parameter changes only the method's own copy.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Write your own methods",
    blocks: [
      <P>Returning methods, void methods, and methods that use the object's fields, including the question-bank Student.</P>,
      E.calc,
      E.pred,
      E.fixAvg,
      E.grade,
      E.studentGrade,
      E.rect,
      <KeyIdea>Parameters and locals vanish when the method ends, but fields stay with the object. Which variable lives where, and for how long? Lesson 8.2.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which header is right for a method that takes two ints and gives back their sum?", options: ["void sum(int a, int b)", "int sum(int a, int b)", "sum int(int a, int b)", "int sum(a, b)"], answer: 1, explain: "Return type first (int), then the name, then typed parameters." },
  { q: "A method header says double. Its body has no return line. What happens?", options: ["It returns 0.0", "Compile error: missing return statement", "It returns null", "It runs fine"], answer: 1, explain: "A non-void method must return a value on every path." },
  { q: "int n = 5; obj.change(n); where change does x = 99 on its parameter. What is n after?", options: ["99", "5", "0", "Compile error"], answer: 1, explain: "Java passes a copy of the value. The method changes its copy, not n." },
  { q: "What happens to a method's local variables when it returns?", options: ["They stay for the next call", "They move to the heap", "Its stack frame is removed, and they are gone", "They become fields"], answer: 2, explain: "Each call has its own stack frame. It disappears when the method returns." },
];

export default function Unit8_1(props) {
  return (
    <LessonShell {...props} unitId="Unit8_1" crumb="MODULE 8 › LESSON 8.1" title="Teach It to Do Things: Methods"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 8.2 — Where Variables Live: Scope and Lifetime", text: "Why can't main see a method's local? Why does name = name do nothing? Fields, locals and blocks, and how long each one lives." }} />
  );
}
