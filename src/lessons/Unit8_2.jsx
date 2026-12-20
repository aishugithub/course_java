import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto" };

// ── Scope map ──
const SRC = [
  "class Report {",
  "    int marks = 70;",
  "",
  "    void print(int bonus) {",
  "        int total = marks + bonus;",
  "        for (int i = 1; i <= 2; i++) {",
  "            String msg = \"Copy \" + i;",
  "            System.out.println(msg + \": \" + total);",
  "        }",
  "        System.out.println(total);",
  "    }",
  "",
  "    void reset() {",
  "        marks = 0;",
  "    }",
  "}",
];
const VARS = [
  ["marks", "field", T.purple, 1, 14, "Declared in the class, outside any method: every method of the class can use it."],
  ["bonus", "parameter", T.blue, 3, 10, "A parameter is visible in its whole method, and nowhere else."],
  ["total", "local", T.teal, 4, 10, "A local is visible from its declaration to the } that closes its block."],
  ["i", "loop variable", T.orange, 5, 8, "Declared in the for header: it exists only inside that loop."],
  ["msg", "block variable", T.red, 6, 8, "Declared inside the loop body: born and gone again every round."],
];
const ASK = [
  ["Can line 10 (the last println) use msg?", false, "No. msg's block closed at line 9. Using it gives 'cannot find symbol'."],
  ["Can reset() use marks?", true, "Yes. marks is a field: the whole class can see it."],
  ["Can reset() use total?", false, "No. total belongs to print(). reset() has never heard of it."],
];
function ScopeMap() {
  const [v, setV] = useState(0);
  const [ans, setAns] = useState({});
  const [, , col, from, to, say] = VARS[v];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 6 }}>
        {VARS.map(([n, kind, c], i) => <button key={n} onClick={() => setV(i)} style={{ ...pill(v === i, c), fontFamily: CODE_FONT }}>{n} <span style={{ fontFamily: "inherit", fontSize: 11, opacity: 0.8 }}>({kind})</span></button>)}
      </div>
      <div style={{ ...pre }}>
        {SRC.map((l, i) => (
          <div key={i} style={{ display: "flex", whiteSpace: "pre", background: i >= from && i <= to ? tint(col, "1C") : "transparent", borderLeft: `4px solid ${i >= from && i <= to ? col : "transparent"}`, minHeight: 20 }}>
            <span style={{ width: 26, color: T.muted, textAlign: "right", paddingRight: 8 }}>{i + 1}</span>{l}
          </div>
        ))}
      </div>
      <div style={{ fontSize: 14, color: col, marginBottom: 10 }}>{say}</div>
      {ASK.map(([q, yes, why], i) => (
        <div key={i} style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", marginBottom: 6, fontSize: 14 }}>
          <span style={{ flex: "1 1 260px" }}>{q}</span>
          <button onClick={() => setAns({ ...ans, [i]: true })} style={pill(ans[i] === true, ans[i] === true ? (yes ? T.green : T.red) : T.navy)}>Yes</button>
          <button onClick={() => setAns({ ...ans, [i]: false })} style={pill(ans[i] === false, ans[i] === false ? (!yes ? T.green : T.red) : T.navy)}>No</button>
          {ans[i] !== undefined && <div style={{ flexBasis: "100%", fontSize: 13, color: ans[i] === yes ? T.green : T.red }}>{ans[i] === yes ? "✓ " : "✗ "}{why}</div>}
        </div>
      ))}
    </div>
  );
}

// ── Lifetime step-through ──
const LIFE = [
  { code: "main starts", stack: [["main", []]], heap: null, say: "main's frame is made on the stack." },
  { code: "Report r = new Report();", stack: [["main", [["r", "→ #1"]]]], heap: "live", say: "The object is born on the heap with marks = 70. r holds an arrow to it." },
  { code: "r.print(5);", stack: [["main", [["r", "→ #1"]]], ["print", [["bonus", 5]]]], heap: "live", say: "A new frame for print(): the parameter bonus is born." },
  { code: "int total = marks + bonus;", stack: [["main", [["r", "→ #1"]]], ["print", [["bonus", 5], ["total", 75]]]], heap: "live", say: "total is born. It reads marks from the object." },
  { code: "String msg = \"Copy \" + i;   // i = 1", stack: [["main", [["r", "→ #1"]]], ["print", [["bonus", 5], ["total", 75], ["i", 1], ["msg", "\"Copy 1\""]]]], heap: "live", say: "i is born with the loop; msg is born inside the body." },
  { code: "String msg = \"Copy \" + i;   // i = 2", stack: [["main", [["r", "→ #1"]]], ["print", [["bonus", 5], ["total", 75], ["i", 2], ["msg", "\"Copy 2\""]]]], heap: "live", say: "The first msg died at the end of round 1. This is a brand-new msg." },
  { code: "loop ends", stack: [["main", [["r", "→ #1"]]], ["print", [["bonus", 5], ["total", 75]]]], heap: "live", say: "i and msg are gone: their blocks closed." },
  { code: "print() returns", stack: [["main", [["r", "→ #1"]]]], heap: "live", say: "print's whole frame is gone: bonus and total died. The object (and marks) lives on." },
  { code: "r = null;", stack: [["main", [["r", "null"]]]], heap: "garbage", say: "No arrow points at the object any more. The garbage collector will reclaim it (Lesson 2.3)." },
];
function Lifetime() {
  const [s, setS] = useState(0);
  const st = LIFE[s];
  const last = s === LIFE.length - 1;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ fontFamily: CODE_FONT, fontSize: 15, background: tint(T.amber, "22"), borderRadius: 8, padding: "6px 10px", marginBottom: 8 }}>{st.code}</div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 220px" }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2, marginBottom: 4 }}>STACK</div>
          <div style={{ display: "flex", flexDirection: "column-reverse", gap: 6 }}>
            {st.stack.map(([f, vars]) => (
              <div key={f} style={{ border: `2px solid ${T.teal}`, borderRadius: 10, padding: "6px 10px", background: tint(T.teal, "0C") }}>
                <div style={{ fontFamily: MONO, fontSize: 12, color: T.teal, fontWeight: 700 }}>{f}()</div>
                {vars.length === 0 && <div style={{ fontSize: 12.5, color: T.muted }}>(empty)</div>}
                {vars.map(([n, v]) => <div key={n} style={{ fontFamily: CODE_FONT, fontSize: 14 }}>{n} = <strong>{v}</strong></div>)}
              </div>
            ))}
          </div>
        </div>
        <div style={{ flex: "1 1 200px" }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2, marginBottom: 4 }}>HEAP</div>
          {st.heap ? (
            <div style={{ border: `2px ${st.heap === "garbage" ? "dashed" : "solid"} ${st.heap === "garbage" ? T.muted : T.purple}`, borderRadius: 10, padding: "6px 10px", opacity: st.heap === "garbage" ? 0.5 : 1, background: tint(T.purple, "0C") }}>
              <div style={{ fontFamily: MONO, fontSize: 12, color: T.purple, fontWeight: 700 }}>#1 Report</div>
              <div style={{ fontFamily: CODE_FONT, fontSize: 14 }}>marks = <strong>70</strong></div>
              {st.heap === "garbage" && <div style={{ fontSize: 12.5, color: T.red }}>unreachable: garbage</div>}
            </div>
          ) : <div style={{ fontSize: 12.5, color: T.muted }}>(empty)</div>}
        </div>
      </div>
      <div style={{ fontSize: 14, color: T.slate, margin: "8px 0" }}>{st.say}</div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setS(Math.max(0, s - 1))} style={btnStyle(T.card, T.navy)}>◀ Back</button>
        <button disabled={last} onClick={() => setS(s + 1)} style={btnStyle(last ? T.muted : T.navy, "#fff", last)}>Step ▶</button>
        <span style={{ fontFamily: MONO, fontSize: 12, color: T.muted, alignSelf: "center" }}>{s + 1} / {LIFE.length}</span>
      </div>
    </div>
  );
}

// ── Shadowing and this ──
function Shadow() {
  const [fixed, setFixed] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
        <button onClick={() => setFixed(false)} style={{ ...pill(!fixed, T.red), fontFamily: CODE_FONT }}>name = name;</button>
        <button onClick={() => setFixed(true)} style={{ ...pill(fixed, T.green), fontFamily: CODE_FONT }}>this.name = name;</button>
      </div>
      <div style={{ ...pre, whiteSpace: "pre" }}>{`class Student {
    String name;                  // field

    void setName(String name) {   // parameter, same name!
        ${fixed ? "this.name = name;" : "name = name;     "}
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.setName("Asha");
        System.out.println(s.name);
    }
}`}</div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", fontFamily: CODE_FONT, fontSize: 14 }}>
        <div style={{ border: `2px solid ${T.blue}`, borderRadius: 10, padding: "6px 10px" }}>parameter name<br /><strong>"Asha"</strong></div>
        <div style={{ fontSize: 22, color: fixed ? T.green : T.red }}>{fixed ? "→" : "↺"}</div>
        <div style={{ border: `2px solid ${T.purple}`, borderRadius: 10, padding: "6px 10px" }}>field this.name<br /><strong>{fixed ? "\"Asha\"" : "null"}</strong></div>
      </div>
      <div style={{ fontSize: 14, marginTop: 8, color: fixed ? T.green : T.red }}>
        {fixed ? "Prints Asha. this.name means \"the field of this object\"; plain name is the parameter." : "Prints null. Inside the method the parameter hides (shadows) the field, so name = name copies the parameter onto itself. The field is never touched."}
      </div>
    </div>
  );
}

// ── Exercises ──
const COUNTER = `class Counter {
    int count = 0;

    void tick() {
        int step = 1;
        count = count + step;
    }
}

public class Main {
    public static void main(String[] args) {
        Counter c = new Counter();
        for (int i = 0; i < 3; i++) {
            c.tick();
        }
        System.out.println("Count: " + c.count);
    }
}`;

const VISITS = `class Visits {
    int field = 0;

    void visit() {
        int local = 0;
        local++;
        field++;
        System.out.println(local + " " + field);
    }
}

public class Main {
    public static void main(String[] args) {
        Visits v = new Visits();
        v.visit();
        v.visit();
        v.visit();
    }
}`;

const SHADOW = `class Student {
    String name = "Unknown";

    void rename(String name) {
        name = name;
    }

    void rename2(String name) {
        this.name = name;
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.rename("Asha");
        System.out.println(s.name);
        s.rename2("Ravi");
        System.out.println(s.name);
    }
}`;

export const EXERCISES = {
  counter: {
    id: "counter", kind: "type", title: "A field that remembers",
    task: <><strong>The question:</strong> count how many times <code>tick()</code> is called on a <code>Counter</code>. <code>count</code> is a field: it lives as long as the object. <code>step</code> is a local: born and gone on every call.</>,
    show: COUNTER, typeLines: [2, 5, 6, 11], solution: COUNTER,
    hints: ["Line 2 is the field: int count = 0;", "Line 5 is the local: int step = 1;", "Line 11: public static void main(String[] args) {"],
    tests: [{ expect: "Count: 3" }],
  },
  visits: {
    id: "visits", kind: "predict", title: "Predict: local vs field",
    task: <><strong>The question:</strong> <code>visit()</code> adds 1 to a local variable and to a field, then prints both. It is called three times. What are the three lines? Each line prints the local, then the field.</>,
    code: VISITS, solution: "1 1\n1 2\n1 3",
    hints: ["local is created fresh (0) on every call, then becomes 1.", "field belongs to the object, so it keeps counting: 1, 2, 3."],
  },
  shadow: {
    id: "shadow", kind: "predict", title: "Predict: name = name",
    task: <><strong>The question:</strong> two methods try to change a student's name: <code>rename</code> writes <code>name = name</code>, <code>rename2</code> writes <code>this.name = name</code>. What does each <code>println</code> show?</>,
    code: SHADOW, solution: "Unknown\nRavi",
    hints: ["In rename, name = name copies the parameter to itself.", "rename2 uses this.name, the field."],
  },
  fixBest: {
    id: "fixBest", kind: "fix", title: "Bug: best is out of sight",
    task: <><strong>The question:</strong> find the best mark in an array and print it after the loop. It should print <code>Best: 78</code>. One line is in the wrong place, which causes both the compile error and (once that's fixed) a wrong answer.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int[] marks = {45, 78, 62};
        for (int i = 0; i < marks.length; i++) {
            int best = 0;
            if (marks[i] > best) {
                best = marks[i];
            }
        }
        System.out.println("Best: " + best);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int[] marks = {45, 78, 62};
        int best = 0;
        for (int i = 0; i < marks.length; i++) {
            if (marks[i] > best) {
                best = marks[i];
            }
        }
        System.out.println("Best: " + best);
    }
}`,
    hints: ["'best cannot be resolved': best was declared inside the loop body, so it dies at the loop's }.", "Declared inside, it would also be reset to 0 every round.", "Move int best = 0; to just above the for line."],
    tests: [{ expect: "Best: 78" }],
    requires: [{ re: /int\s+best\s*=\s*0\s*;\s*for\s*\(/, msg: "Declare best just before the loop." }],
    forbids: [{ re: /"Best: 78"/, msg: "Print best, not a typed number." }],
  },
  phone: {
    id: "phone", kind: "make", title: "Make: this to the rescue",
    task: <><strong>The question:</strong> a method <code>set</code> stores a phone's brand and price in the object's fields. The parameters have the same names as the fields. Fill in <code>set</code> so that it prints <code>Phone: Nokia 1999</code>.</>,
    starter: `class Phone {
    String brand;
    int price;

    void set(String brand, int price) {
        // copy both parameters into the fields
    }

    void show() {
        System.out.println("Phone: " + brand + " " + price);
    }
}

public class Main {
    public static void main(String[] args) {
        Phone p = new Phone();
        p.set("Nokia", 1999);
        p.show();
    }
}`,
    solution: `class Phone {
    String brand;
    int price;

    void set(String brand, int price) {
        this.brand = brand;
        this.price = price;
    }

    void show() {
        System.out.println("Phone: " + brand + " " + price);
    }
}

public class Main {
    public static void main(String[] args) {
        Phone p = new Phone();
        p.set("Nokia", 1999);
        p.show();
    }
}`,
    hints: ["The starter prints null 0: the fields were never set.", "this.brand = brand;", "this.price = price;"],
    tests: [{ expect: "Phone: Nokia 1999" }],
    requires: [{ re: /this\.brand\s*=\s*brand/, msg: "Use this.brand = brand;" }, { re: /this\.price\s*=\s*price/, msg: "Use this.price = price;" }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Scope Map", kicker: "WHO CAN SEE WHAT", title: "Scope: where a variable can be used",
    blocks: [
      <P>A variable's <strong>scope</strong> is the part of the code that can use it. Rule of thumb: from its declaration to the <code>{"}"}</code> that closes its block. Pick a variable:</P>,
      <ScopeMap />,
      <Note color={T.purple} icon="🏠">Analogy: the field is the family TV in the living room: every room (method) can use it. A local is the phone in your bedroom: it stays in that room.</Note>,
      <KeyIdea>Fields: the whole class. Parameters: their method. Locals: declaration to the end of their block.</KeyIdea>,
    ],
  },
  {
    label: "Lifetime", kicker: "BORN AND GONE", title: "Lifetime: how long a variable exists",
    blocks: [
      <P>Scope is <em>where</em>; <strong>lifetime</strong> is <em>when</em>. Locals live on the stack only while their method runs. Objects (and their fields) live on the heap as long as something points to them.</P>,
      <Lifetime />,
      <Note color={T.orange} icon="🔁">C vs Java: in C, returning the address of a local array from a function leaves a dangling pointer to memory that's already gone. In Java you can't point at a local. Objects live on the heap, so returning one is always safe.</Note>,
      <KeyIdea>Local: lives for one call. Field: lives as long as its object. Object: lives while some reference points to it.</KeyIdea>,
    ],
  },
  {
    label: "this", kicker: "GOTCHA", title: "When a parameter hides a field",
    blocks: [
      <P>Programmers love giving the parameter the same name as the field. Then which <code>name</code> is which?</P>,
      <Shadow />,
      <KeyIdea><code>this</code> means "the object this method was called on". <code>this.name</code> is always the field. You'll use it in every constructor in Lesson 8.3.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Scope and lifetime in code",
    blocks: [
      <P>Fields that remember, locals that forget, and <code>this</code>.</P>,
      E.counter,
      E.visits,
      E.shadow,
      E.fixBest,
      E.phone,
      <KeyIdea>Setting fields one by one after <code>new</code> is risky: forget one and it stays null. Lesson 8.3: constructors fill the object the moment it's born.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "A variable declared inside a for loop's body can be used…", options: ["Anywhere in the method", "Anywhere in the class", "Only inside that loop body", "Only in main"], answer: 2, explain: "Its scope ends at the } that closes the block it was declared in." },
  { q: "How long does a local variable of a method live?", options: ["Until the program ends", "Only while that call of the method runs", "As long as the object exists", "Until the garbage collector runs"], answer: 1, explain: "Locals live in the method's stack frame, which is removed when the method returns." },
  { q: "Inside void set(int age), what does age = age; do?", options: ["Sets the field", "Copies the parameter onto itself: the field is unchanged", "Compile error", "Sets both"], answer: 1, explain: "The parameter shadows the field. Write this.age = age; to reach the field." },
  { q: "When can the garbage collector reclaim an object?", options: ["When its method returns", "When no reference points to it any more", "Never, in Java", "When main starts"], answer: 1, explain: "An object lives while something refers to it. Unreachable objects are garbage." },
];

export default function Unit8_2(props) {
  return (
    <LessonShell {...props} unitId="Unit8_2" crumb="MODULE 8 › LESSON 8.2" title="Where Variables Live: Scope and Lifetime"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 8.3 — Born Ready: Constructors", text: "new Student(\"Asha\", 19): the object arrives filled in. Default, parameterised and copy constructors, and the void that breaks them." }} />
  );
}
