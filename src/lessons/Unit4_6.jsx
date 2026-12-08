import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── The Mission: what each part needs, and where you learned it ──
const NEEDS = [
  ["Name, roll number, section, three marks", "String, int, char", "Lesson 4.1", T.blue],
  ["An average with decimals", "(double) cast", "Lesson 4.2", T.orange],
  ["A running total", "a local variable", "Lesson 4.3", T.teal],
  ["One college name for every student", "static variable", "Lesson 4.4", T.purple],
  ["Maximum marks that nobody can change", "static final constant", "Lesson 4.5", T.purple],
  ["Pass or fail", "boolean", "Lesson 4.1", T.green],
];

function Mission() {
  const [tick, setTick] = useState({});
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ border: `1.5px solid ${T.amber}`, background: tint(T.amber, "12"), borderRadius: 12, padding: "10px 14px", fontSize: 14.5, marginBottom: 10, color: T.slate, lineHeight: 1.6 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>THE MISSION</span><br />
        The exam cell wants a <strong>Student class</strong> that prints a report card: name, roll number, section, total, average, percentage and pass/fail, for every student, with the college name on each card.
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        {NEEDS.map(([need, tool, where, col], i) => (
          <label key={i} style={{ display: "flex", alignItems: "center", gap: 10, border: `1px solid ${tick[i] ? T.green : T.border}`, borderRadius: 10, background: T.card, padding: "8px 12px", cursor: "pointer", flexWrap: "wrap" }}>
            <input type="checkbox" checked={!!tick[i]} onChange={() => setTick({ ...tick, [i]: !tick[i] })} style={{ accentColor: T.green, width: 17, height: 17 }} />
            <span style={{ flex: "1 1 220px", fontSize: 14.5 }}>{need}</span>
            {tick[i] ? <><span style={{ fontFamily: CODE_FONT, fontSize: 13.5, color: col, fontWeight: 700 }}>{tool}</span><span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>{where}</span></>
              : <span style={{ fontSize: 12.5, color: T.muted }}>which tool? tick to check</span>}
          </label>
        ))}
      </div>
    </div>
  );
}

// ── Build in steps ──
const V = [
  { t: "v1: the fields", note: "Start with what a student HAS. Each value in the smallest sensible box: int for marks, char for the section letter.", code: `class Student {
    String name;
    int rollNo;
    char section;
    int m1;
    int m2;
    int m3;
}` },
  { t: "v2: a report method", note: "Add what a student DOES. total and average are local: they're worked out fresh each time the report prints. The cast keeps the average's decimals.", code: `class Student {
    String name;
    int rollNo;
    char section;
    int m1;
    int m2;
    int m3;

    void printReport() {
        int total = m1 + m2 + m3;
        double average = (double) total / 3;
        System.out.println("Name: " + name);
        System.out.println("Total: " + total);
        System.out.println("Average: " + average);
    }
}` },
  { t: "v3: shared and locked", note: "college is the same for everyone: static. MAX_MARKS must never change: static final. Percentage and pass/fail use both.", code: `class Student {
    static final int MAX_MARKS = 100;
    static String college = "ABC";

    String name;
    int rollNo;
    char section;
    int m1;
    int m2;
    int m3;

    void printReport() {
        int total = m1 + m2 + m3;
        double average = (double) total / 3;
        double percent = total * 100.0 / (3 * MAX_MARKS);
        boolean passed = average >= 40;

        System.out.println(college + " report");
        System.out.println("Name: " + name);
        System.out.println("Roll: " + rollNo + " Section: " + section);
        System.out.println("Total: " + total);
        System.out.println("Average: " + average);
        System.out.println("Percent: " + percent);
        System.out.println("Passed: " + passed);
    }
}` },
];

function Steps() {
  const [i, setI] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {V.map((v, k) => <button key={k} onClick={() => setI(k)} style={pill(i === k, T.blue)}>{v.t}</button>)}
      </div>
      <Note color={T.blue} icon="➕">{V[i].note}</Note>
      <div style={{ marginTop: 10 }}><CodeBlock title={`Student.java (${V[i].t})`} code={V[i].code} /></div>
    </div>
  );
}

// ── Play it: a live report card ──
function ReportCard() {
  const [name, setName] = useState("Asha");
  const [roll, setRoll] = useState(21);
  const [sec, setSec] = useState("B");
  const [m, setM] = useState([80, 90, 85]);
  const [college, setCollege] = useState("ABC");
  const total = m[0] + m[1] + m[2];
  const avg = total / 3;
  const pct = (total * 100) / 300;
  const jd = (x) => (Number.isInteger(x) ? x + ".0" : String(x));
  const passed = avg >= 40;
  const inp = { padding: "6px 9px", fontFamily: CODE_FONT, fontSize: 14, border: `1.5px solid ${T.border}`, borderRadius: 8, background: T.codeBg, color: T.text };
  return (
    <div style={{ margin: "6px 0 10px", display: "grid", gridTemplateColumns: "minmax(250px, 1fr) minmax(260px, 1fr)", gap: 16 }}>
      <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
        <label style={{ fontSize: 13, color: T.slate }}>name (String) <input value={name} onChange={(e) => setName(e.target.value.slice(0, 14))} style={{ ...inp, display: "block", width: 160 }} /></label>
        <div style={{ display: "flex", gap: 12 }}>
          <label style={{ fontSize: 13, color: T.slate }}>rollNo (int) <input type="number" value={roll} onChange={(e) => setRoll(Math.max(1, Math.min(999, +e.target.value || 1)))} style={{ ...inp, display: "block", width: 80 }} /></label>
          <label style={{ fontSize: 13, color: T.slate }}>section (char)
            <div style={{ display: "flex", gap: 4, marginTop: 3 }}>{["A", "B", "C"].map((s) => <button key={s} onClick={() => setSec(s)} style={{ ...pill(sec === s, T.teal), padding: "4px 10px", fontFamily: CODE_FONT }}>'{s}'</button>)}</div>
          </label>
        </div>
        {["m1", "m2", "m3"].map((k, i) => (
          <label key={k} style={{ fontSize: 13, color: T.slate }}>{k} (int): <strong style={{ color: T.navy }}>{m[i]}</strong>
            <input type="range" min={0} max={100} value={m[i]} onChange={(e) => { const n = [...m]; n[i] = +e.target.value; setM(n); }} style={{ display: "block", width: 220, accentColor: T.blue }} />
          </label>
        ))}
        <button onClick={() => setCollege(college === "ABC" ? "XYZ" : "ABC")} style={{ ...pill(false, T.purple), fontFamily: CODE_FONT, width: "fit-content" }}>Student.college = "{college === "ABC" ? "XYZ" : "ABC"}";</button>
      </div>
      <div>
        <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13.5, borderRadius: 10, padding: "12px 14px", whiteSpace: "pre", lineHeight: 1.7, overflowX: "auto" }}>
          {`${college} report\nName: ${name}\nRoll: ${roll} Section: ${sec}\nTotal: ${total}\nAverage: ${jd(avg)}\nPercent: ${jd(pct)}\n`}
          <span style={{ color: passed ? "#9BE3BC" : T.termErr }}>Passed: {String(passed)}</span>
        </div>
        <div style={{ fontSize: 12.5, color: T.muted, marginTop: 8, lineHeight: 1.6 }}>
          This is exactly what the v3 program prints. Try: marks that total 100 (average 33.333…: below 40), all 100s, and a total that divides by 3 exactly.
        </div>
      </div>
    </div>
  );
}

// ── Exercises ──
const V1 = `class Student {
    String name;
    int rollNo;
    char section;
    int m1;
    int m2;
    int m3;

    void printReport() {
        int total = m1 + m2 + m3;
        System.out.println("Name: " + name);
        System.out.println("Roll: " + rollNo);
        System.out.println("Section: " + section);
        System.out.println("Total: " + total);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.name = "Asha";
        s.rollNo = 21;
        s.section = 'B';
        s.m1 = 80;
        s.m2 = 90;
        s.m3 = 85;
        s.printReport();
    }
}`;

export const EXERCISES = {
  v1: {
    id: "v1", kind: "type", title: "Version 1: fields and a total",
    task: <>Type it and press ▶ Run. The fields hold the data; the method works out the total in a local variable.</>,
    show: V1, typeLines: [10, 19, 20, 27], solution: V1,
    hints: ["Six fields: String name; int rollNo; char section; int m1; int m2; int m3;", "Inside printReport(): int total = m1 + m2 + m3;", "In main, the section is a char: s.section = 'B';"],
    tests: [{ expect: "Name: Asha\nRoll: 21\nSection: B\nTotal: 255" }],
    requires: [{ re: /char\s+section/, msg: "section is a char." }, { re: /void\s+printReport\s*\(\s*\)\s*\{[^}]*int\s+total\s*=/, msg: "Work out total in a local variable inside printReport()." }],
  },
  fix2: {
    id: "fix2", kind: "fix", title: "Version 2: three bugs",
    task: <>Ravi's marks are 80, 91, 76. The report should print <code>ABC report</code>, <code>Total: 247</code>, <code>Average: 82.33333333333333</code> and <code>Percent: 82.33333333333333</code>. javac stops on two lines, and one more line gives a wrong average. Fix all three.</>,
    starter: `class Student {
    static final int MAX_MARKS = 100;
    static String college = "ABC";
    int m1;
    int m2;
    int m3;

    void printReport() {
        int total = m1 + m2 + m3;
        double average = total / 3;
        MAX_MARKS = 300;
        double percent = total * 100.0 / MAX_MARKS;
        System.out.println(college + " report");
        System.out.println("Total: " + total);
        System.out.println("Average: " + average);
        System.out.println("Percent: " + percent);
    }
}

public class Main {
    public static void main(String[] args) {
        Student r = new Student();
        r.m1 = 80;
        r.m2 = 91;
        r.m3 = "76";
        r.printReport();
    }
}`,
    solution: `class Student {
    static final int MAX_MARKS = 100;
    static String college = "ABC";
    int m1;
    int m2;
    int m3;

    void printReport() {
        int total = m1 + m2 + m3;
        double average = (double) total / 3;
        double percent = total * 100.0 / (3 * MAX_MARKS);
        System.out.println(college + " report");
        System.out.println("Total: " + total);
        System.out.println("Average: " + average);
        System.out.println("Percent: " + percent);
    }
}

public class Main {
    public static void main(String[] args) {
        Student r = new Student();
        r.m1 = 80;
        r.m2 = 91;
        r.m3 = 76;
        r.printReport();
    }
}`,
    hints: ["m3 is an int: 76, not \"76\".", "MAX_MARKS is final. Don't change it: divide by (3 * MAX_MARKS) instead.", "total / 3 divides two ints. Cast first: (double) total / 3"],
    tests: [{ expect: "ABC report\nTotal: 247\nAverage: 82.33333333333333\nPercent: 82.33333333333333" }],
    requires: [{ re: /static\s+final\s+int\s+MAX_MARKS\s*=\s*100/, msg: "Keep static final int MAX_MARKS = 100;" }],
    forbids: [{ re: /MAX_MARKS\s*=\s*300/, msg: "MAX_MARKS is a constant. Use 3 * MAX_MARKS in the formula instead of changing it." }],
  },
  full: {
    id: "full", kind: "make", title: "Version 3: the full report, two students",
    task: <>Write the complete <code>Student</code> class yourself (use v3 above as your guide, but type it, don't look at every line). It needs a <code>static final</code> maximum, a <code>static</code> college, instance fields for name, roll number, section and three marks, and a <code>printReport()</code> that prints total, average (with decimals), percentage and a <code>boolean</code> pass/fail. In <code>main</code>, make <strong>two students</strong> with different marks and print both reports.</>,
    starter: `class Student {
    // static final maximum, static college

    // instance fields

    void printReport() {
        // total, average, percent, passed
    }
}

public class Main {
    public static void main(String[] args) {
        // two students
    }
}`,
    solution: `class Student {
    static final int MAX_MARKS = 100;
    static String college = "ABC";

    String name;
    int rollNo;
    char section;
    int m1;
    int m2;
    int m3;

    void printReport() {
        int total = m1 + m2 + m3;
        double average = (double) total / 3;
        double percent = total * 100.0 / (3 * MAX_MARKS);
        boolean passed = average >= 40;

        System.out.println(college + " report");
        System.out.println("Name: " + name);
        System.out.println("Roll: " + rollNo + " Section: " + section);
        System.out.println("Total: " + total);
        System.out.println("Average: " + average);
        System.out.println("Percent: " + percent);
        System.out.println("Passed: " + passed);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        a.name = "Asha";
        a.rollNo = 21;
        a.section = 'B';
        a.m1 = 80;
        a.m2 = 90;
        a.m3 = 85;

        Student b = new Student();
        b.name = "Ravi";
        b.rollNo = 22;
        b.section = 'B';
        b.m1 = 30;
        b.m2 = 35;
        b.m3 = 41;

        a.printReport();
        b.printReport();
    }
}`,
    hints: ["Top of the class: static final int MAX_MARKS = 100; and static String college = \"ABC\";", "average needs the cast: (double) total / 3. passed: boolean passed = average >= 40;", "In main: two objects with new Student(), set every field, then call printReport() on both."],
    requires: [
      { re: /static\s+final\s+int\s+[A-Z_]+\s*=/, msg: "Add a static final constant for the maximum marks, like static final int MAX_MARKS = 100;" },
      { re: /static\s+String\s+\w+/, msg: "Add a static String for the college." },
      { re: /char\s+\w+\s*;/, msg: "Store the section as a char field." },
      { re: /\(\s*double\s*\)|\d\.\d/, msg: "Keep the average's decimals: cast with (double) or divide by a decimal like 3.0." },
      { re: /boolean\s+\w+\s*=/, msg: "Store pass/fail in a boolean variable." },
      { re: /new\s+Student\s*\(\s*\)[\s\S]*new\s+Student\s*\(\s*\)/, msg: "Make two Student objects." },
    ],
    tests: [{
      check: (out) => {
        if (/null/.test(out)) return "Something printed null: set every String field of both students.";
        if (!/true|false/.test(out)) return "Print the pass/fail boolean too.";
        const l = out.replace(/\r/g, "").split("\n").map((s) => s.trim()).filter(Boolean);
        if (l.length < 8) return "Print a full report (total, average, percent, passed and more) for both students.";
        const half = Math.floor(l.length / 2);
        if (l.slice(0, half).join("|") === l.slice(half).join("|")) return "Both reports are identical. Give the two students different marks.";
        return null;
      },
    }],
    success: "Every kind of box in Module 4, working together in one class. Module 4 done!",
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "CAPSTONE", title: "A report card for every student",
    blocks: [
      <P>Everything from Module 4 in one program. First, plan it: for each part of the report, which tool do you need? Think, then tick to check.</P>,
      <Mission />,
      <KeyIdea>Before writing code, list what the program must remember and which box each value needs. That list <em>is</em> your class.</KeyIdea>,
    ],
  },
  {
    label: "Build in Steps", kicker: "ONE IDEA AT A TIME", title: "Three versions",
    blocks: [
      <P>Real programmers don't write the final version first. Each version below adds one idea to the one before:</P>,
      <Steps />,
      <KeyIdea>v1: what it <strong>has</strong>. v2: what it <strong>does</strong>. v3: what is <strong>shared</strong> and what is <strong>locked</strong>.</KeyIdea>,
    ],
  },
  {
    label: "Play It", kicker: "THE FINISHED PROGRAM", title: "Run the report",
    blocks: [
      <P>The v3 program, live. Change the fields of this one object, and rename the college through the static variable:</P>,
      <ReportCard />,
      <Note color={T.purple} icon="💡">Watch the average: it shows decimals only because of the <code>(double)</code> cast. Without it, 100 ÷ 3 would print 33.0, not 33.333….</Note>,
      <KeyIdea>Changing <code>m1</code> changes only this student. Changing <code>college</code> would change every student's card. That is instance vs static.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Build it yourself",
    blocks: [
      <P>Three programs, the same three steps.</P>,
      E.v1,
      E.fix2,
      E.full,
      <Note color={T.blue} icon="🚀">Challenge upgrades: add a <code>char grade</code> worked out from the average (you'll need if/else from Module 6), or a <code>static int count</code> that counts how many reports were printed.</Note>,
      <KeyIdea>The values are typed into the program for now. Module 5's operators and Module 6's decisions will let the report work out grades and read marks from the keyboard.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "In the Student class, why is college static but name is not?", options: ["static fields are faster", "college is the same for every student; each student has their own name", "Strings must be static", "name changes more often"], answer: 1, explain: "One shared value → static. One value per object → instance variable." },
  { q: "total and average are declared inside printReport(). They are…", options: ["instance variables", "static variables", "local variables", "constants"], answer: 2, explain: "Declared inside a method = local. They are worked out fresh on every call and vanish afterwards." },
  { q: "Marks are 50, 50, 51. What does (double) total / 3 give?", options: ["50.0", "50.333333333333336", "50.33", "51.0"], answer: 1, explain: "151 / 3 with a double gives 50.333…, printed with as many digits as a double holds. Without the cast it would be 50.0." },
  { q: "Which line would javac reject in this class?", options: ["boolean passed = average >= 40;", "char section = 'B';", "MAX_MARKS = 50;", "double percent = total * 100.0 / 300;"], answer: 2, explain: "MAX_MARKS is final: it got its value once and can never be reassigned." },
];

export default function Unit4_6(props) {
  return (
    <LessonShell {...props} unitId="Unit4_6" crumb="MODULE 4 › LESSON 4.6" title="Capstone: Student Report"
      sections={sections} quiz={quiz}
      next={{ title: "Module 4 Theory Corner", text: "\"List and explain the data types\" and \"Types of variables\": the exam answers, built from what you just did." }} />
  );
}
