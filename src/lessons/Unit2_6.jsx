import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

// ── Mission checklist: each tool → the unit that taught it ──
const CHECK = [
  ["Class + main skeleton; file name = class name", "Unit 2.1"],
  ["javac → Main.class → java Main; compile-time vs run-time errors", "Unit 2.2"],
  ["Loader → verifier → interpreter + JIT → GC", "Unit 2.3"],
  ["You need the JDK to write it; any JVM runs it", "Unit 2.4"],
  ["Same bytecode keeps running on newer JVMs", "Unit 2.5"],
];

function Mission() {
  const [ticked, setTicked] = useState([]);
  return (
    <div style={{ display: "grid", gap: 6, maxWidth: 720, margin: "6px 0 18px" }}>
      {CHECK.map(([t, u], i) => {
        const on = ticked.includes(i);
        return (
          <button key={i} onClick={() => setTicked(on ? ticked.filter((x) => x !== i) : [...ticked, i])} style={{
            display: "flex", alignItems: "center", gap: 10, textAlign: "left", cursor: "pointer", fontFamily: "inherit",
            padding: "9px 12px", borderRadius: 10, border: `1.5px solid ${on ? T.green : T.border}`, background: on ? tint(T.green, "10") : T.card, color: T.text, fontSize: 14,
          }}>
            <span style={{ width: 18, color: T.green, fontWeight: 700 }}>{on ? "✓" : "○"}</span>
            <span style={{ flex: 1 }}>{t}</span>
            <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>{u}</span>
          </button>
        );
      })}
      <div style={{ fontSize: 13, color: T.muted }}>Tick what you could explain to a friend ({ticked.length}/{CHECK.length}).</div>
    </div>
  );
}

// ── Play It: your Main.class travels to four machines ──
const DEST = [
  { n: "Lab PC", os: "Windows 11 · x86-64", jvm: "JVM for Windows x86-64" },
  { n: "Your phone", os: "Android · ARM64", jvm: "ART (Android's runtime) — after a conversion step" },
  { n: "Cloud server", os: "Linux · x86-64", jvm: "JVM for Linux x86-64" },
  { n: "Friend's MacBook", os: "macOS · ARM64", jvm: "JVM for macOS ARM64" },
];

function Travel() {
  const [sent, setSent] = useState([]);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
        <div style={{ fontFamily: CODE_FONT, padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${T.blue}`, background: tint(T.blue, "10") }}>📦 Main.class (compiled once)</div>
        <span style={{ fontSize: 13, color: T.muted }}>Click a machine to send it there →</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 8 }}>
        {DEST.map((d, i) => {
          const on = sent.includes(i);
          return (
            <button key={i} onClick={() => setSent(on ? sent : [...sent, i])} style={{ textAlign: "left", cursor: "pointer", fontFamily: "inherit", borderRadius: 10, padding: "10px 12px",
              border: `1.5px solid ${on ? T.green : T.border}`, background: on ? tint(T.green, "0E") : T.card, color: T.text }}>
              <div style={{ fontWeight: 700 }}>{on ? "✅" : "💻"} {d.n}</div>
              <div style={{ fontFamily: MONO, fontSize: 11, color: T.muted }}>{d.os}</div>
              {on && <div style={{ fontSize: 13, color: T.slate, marginTop: 6, lineHeight: 1.5 }}>Runs on: {d.jvm}.<br /><span style={{ fontFamily: CODE_FONT, color: T.green }}>Same output, no recompiling.</span></div>}
            </button>
          );
        })}
      </div>
      {sent.length === 4 && <div style={{ marginTop: 8, fontSize: 14, color: T.green, fontWeight: 700 }}>One compile, four machines. That's Module 2 in one picture.</div>}
    </div>
  );
}

// ── Exercises ──
const ID = `public class Main {
    public static void main(String[] args) {
        System.out.println("=============================");
        System.out.println("   SRI VENKATESWARA COLLEGE");
        System.out.println("=============================");
        System.out.println("Name   : Priya Raman");
        System.out.println("Roll No: 24CSE107");
        System.out.println("Branch : B.Tech CSE");
        System.out.println("Valid  : 2024 - 2028");
        System.out.println("=============================");
    }
}`;
const ID_OUT = "=============================\n   SRI VENKATESWARA COLLEGE\n=============================\nName   : Priya Raman\nRoll No: 24CSE107\nBranch : B.Tech CSE\nValid  : 2024 - 2028\n=============================";

export const EXERCISES = {
  idCard: {
    id: "idCard", kind: "type", title: "Step 1 · Type the ID card",
    task: <>Type this college ID card exactly — spacing included — and run it.</>,
    show: ID, starter: "", solution: ID,
    hints: ["8 println lines inside main.", "The colons line up because of the spaces before them: \"Name   :\" has three spaces."],
    tests: [{ expect: ID_OUT }],
  },
  myId: {
    id: "myId", kind: "modify", title: "Step 2 · Make it yours",
    task: <>Change the card to <strong>your</strong> name, roll number, branch and college. Keep the layout: 8 lines, borders of <code>=</code> on lines 1, 3 and 8, and the four labels <code>Name</code>, <code>Roll No</code>, <code>Branch</code>, <code>Valid</code>.</>,
    starter: ID,
    solution: ID.replace("Priya Raman", "Arjun K").replace("24CSE107", "24ECE042").replace("B.Tech CSE", "B.Tech ECE"),
    hints: ["Only change the text inside the quotes.", "Keep the label part (\"Name   : \") and change what comes after it."],
    tests: [{
      check: (out) => {
        const l = out.replace(/\r/g, "").split("\n").filter((s) => s.trim() !== "");
        if (l.length !== 8) return `Keep 8 lines (you have ${l.length}).`;
        if (![0, 2, 7].every((i) => /^=+$/.test(l[i].trim()))) return "Lines 1, 3 and 8 should be = borders.";
        for (const [i, lab] of [[3, "Name"], [4, "Roll No"], [5, "Branch"], [6, "Valid"]]) if (!l[i].startsWith(lab)) return `Line ${i + 1} should start with "${lab}".`;
        if (l[3].includes("Priya Raman") && l[4].includes("24CSE107")) return "Now put YOUR name and roll number in.";
        return null;
      },
    }],
  },
  bug1: {
    id: "bug1", kind: "fix", title: "Bug 1 · Wrong class name",
    task: <>The editor saves this as <strong>Main.java</strong>. Fix the program so it compiles and prints <code>Roll No: 24CSE107</code>.</>,
    starter: `public class IdCard {
    public static void main(String[] args) {
        System.out.println("Roll No: 24CSE107");
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Roll No: 24CSE107");
    }
}`,
    hints: ["Unit 2.1: file name = public class name.", "public class Main"],
    tests: [{ expect: "Roll No: 24CSE107" }],
    requires: [{ re: /public\s+class\s+Main\b/, msg: "The file is Main.java, so the class must be called Main." }],
  },
  bug2: {
    id: "bug2", kind: "fix", title: "Bug 2 · Single quotes",
    task: <>A habit from C (where 'A' is one character). Fix it so it prints <code>Branch : B.Tech CSE</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        System.out.println('Branch : B.Tech CSE');
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Branch : B.Tech CSE");
    }
}`,
    hints: ["Text (a String) uses double quotes in Java.", "'…' is only for a single character, like 'A'."],
    tests: [{ expect: "Branch : B.Tech CSE" }],
  },
  bug3: {
    id: "bug3", kind: "fix", title: "Bug 3 · It runs, but it's wrong",
    task: <>This one compiles and runs — no error at all! But the course is 4 years: after <code>Years  :</code> it should print <code>4</code>, calculated by Java.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        System.out.println("Valid  : 2024 - 2028");
        System.out.println("Years  :");
        System.out.println(2028 + 2024);
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Valid  : 2024 - 2028");
        System.out.println("Years  :");
        System.out.println(2028 - 2024);
    }
}`,
    hints: ["Run it: 4052 years? Which operator gives the gap between two years?", "2028 - 2024"],
    tests: [{ expect: "Valid  : 2024 - 2028\nYears  :\n4" }],
    requires: [{ re: /2028\s*-\s*2024/, msg: "Keep it calculated by Java: println(2028 - 2024)." }],
  },
  timetable: {
    id: "timetable", kind: "make", title: "Make · Your timetable",
    task: <>Print <strong>your own</strong> timetable for one day (or a whole week). Requirements: a title line containing a day name (e.g. <code>MONDAY</code>), and <strong>at least 4 periods</strong>, each on its own line containing a time like <code>9:00</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        // your timetable
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("===== MONDAY =====");
        System.out.println("9:00  - Java (OOP)");
        System.out.println("10:00 - Maths II");
        System.out.println("11:15 - Physics Lab");
        System.out.println("2:00  - English");
        System.out.println("==================");
    }
}`,
    hints: ["Plan on paper first: title, periods, a closing border.", "Each period: System.out.println(\"9:00  - Java\");"],
    tests: [{
      check: (out) => {
        const t = out.replace(/\r/g, "");
        if (!/(MON|TUE|WED|THU|FRI|SAT|SUN)/i.test(t)) return "Add a title line with a day name, like MONDAY.";
        const periods = t.split("\n").filter((s) => /\b\d{1,2}[:.]\d{2}\b/.test(s)).length;
        if (periods < 4) return `Found ${periods} line(s) with a time like 9:00 — you need at least 4 periods.`;
        return null;
      },
    }],
    success: "Your timetable, compiled once — it would print the same on any machine with a JVM. Module 2 complete!",
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "CAPSTONE · MODULE 2", title: "Your machine, any machine",
    blocks: [
      <P>Five units on how Java runs. Now you'll write println-only programs and know exactly what happens to each one after ▶ Run. Check your toolkit:</P>,
      <Mission />,
      <KeyIdea>Every program in this unit goes: you type → javac checks and makes bytecode → a JVM loads, verifies, runs it.</KeyIdea>,
    ],
  },
  {
    label: "Build in Steps", kicker: "TYPE, THEN MAKE IT YOURS", title: "A college ID card",
    blocks: [
      E.idCard,
      E.myId,
      <KeyIdea>Layout is just text: spaces inside the quotes line things up. One println per line of the card.</KeyIdea>,
    ],
  },
  {
    label: "Fix 3 Bugs", kicker: "THREE KINDS OF WRONG", title: "Compile-time, compile-time, … and silent",
    blocks: [
      E.bug1,
      E.bug2,
      E.bug3,
      <Note color={T.purple} icon="🧠">Bugs 1 and 2: javac refused (compile-time). Bug 3: no error at all — just a wrong answer. Neither javac nor the JVM can know what you <em>meant</em>. Testing catches those.</Note>,
    ],
  },
  {
    label: "Make It", kicker: "YOUR OWN PROGRAM", title: "Your timetable",
    blocks: [
      E.timetable,
      <P>Where could your Main.class run? Send it:</P>,
      <Travel />,
      <KeyIdea>Write once, run anywhere — not a slogan any more; you can explain every step of it.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "You saved public class Timetable { … } as Main.java. What happens on javac Main.java?", options: ["It compiles", "Compile-time error: class Timetable is public, should be declared in a file named Timetable.java", "Run-time error", "It prints nothing"], answer: 1, explain: "File name = public class name, checked by javac." },
  { q: "System.out.println(2028 + 2024); was meant to print 4. What kind of bug is it?", options: ["Compile-time error", "Run-time exception", "A logic bug: no error, wrong answer", "A JVM bug"], answer: 2, explain: "The code is valid and runs fine — it just calculates the wrong thing. Only testing reveals it." },
  { q: "Your friend has a Mac with an ARM chip. What do you send for them to run your program?", options: ["Main.java — they must recompile", "Main.class — their JVM runs it", "An .exe file", "Nothing works on ARM"], answer: 1, explain: "The bytecode is the same everywhere; their JVM handles the ARM chip." },
  { q: "Put in order: (a) JVM verifies bytecode (b) javac Main.java (c) JIT compiles hot code (d) class loader loads Main", options: ["b, d, a, c", "d, b, a, c", "b, a, d, c", "a, b, c, d"], answer: 0, explain: "Compile (javac) → load → verify → run, with the JIT kicking in for hot code." },
];

export default function Unit2_6(props) {
  return (
    <LessonShell {...props} unitId="Unit2_6" crumb="MODULE 2 › UNIT 2.6" title="Capstone: Your Machine, Any Machine"
      sections={sections} quiz={quiz}
      next={{ title: "Module 2 complete! Next: The Crucible (optional) and Module 3 — Thinking in Objects", text: "You know how Java runs. Next, you learn how Java thinks: classes, objects and the four pillars of OOP." }} />
  );
}
