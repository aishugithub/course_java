import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

// ── Mission checklist: each tool → the lesson that gave it to you ──
const CHECK = [
  ["Why a program must be rebuilt for every C machine", "Lesson 1.1"],
  ["Oak: one small interpreter (VM) per platform", "Lesson 1.2"],
  ["javac → Hello.class → any JVM (Write Once, Run Anywhere)", "Lesson 1.3"],
  ["The JDK is free: OpenJDK builds", "Lesson 1.4"],
  ["javac catches mistakes before the program runs", "Lesson 1.5"],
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
      <div style={{ fontSize: 13, color: T.muted }}>Tick what you remember ({ticked.length}/{CHECK.length}). Anything unticked? That lesson is one click away on the dashboard.</div>
    </div>
  );
}

// ── Click-the-parts preview of Hello World (Lesson 2.1 goes deeper) ──
const PARTS = [
  { k: "class", txt: "public class Main {", d: "Every Java program lives inside a class. Main is its name — the file is Main.java.", c: T.blue },
  { k: "main", txt: "    public static void main(String[] args) {", d: "Where the program starts — like int main() in C. Copy it exactly for now; Lesson 2.1 explains every word.", c: T.purple },
  { k: "print", txt: "        System.out.println(\"Hello from 1995!\");", d: "Prints the text and moves to a new line. C's printf(\"...\\n\") does the same job.", c: T.green },
  { k: "semi", txt: "        System.out.println(\"Write once, run anywhere.\");", d: "Every statement ends with ; — Java's full stop. Forget it and javac complains.", c: T.orange },
  { k: "close1", txt: "    }", d: "Closes main. Every { needs its }.", c: T.teal },
  { k: "close2", txt: "}", d: "Closes the class.", c: T.teal },
];

function Parts() {
  const [k, setK] = useState(null);
  const cur = PARTS.find((x) => x.k === k);
  return (
    <div className="fh-two" style={{ margin: "6px 0 18px" }}>
      <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, background: T.codeBg, padding: "10px 0" }}>
        {PARTS.map((x) => (
          <div key={x.k} onClick={() => setK(x.k)} style={{
            fontFamily: CODE_FONT, fontSize: 14, whiteSpace: "pre", padding: "2px 14px", cursor: "pointer",
            background: k === x.k ? tint(x.c, "18") : "transparent", borderLeft: `3px solid ${k === x.k ? x.c : "transparent"}`, color: T.text,
          }}>{x.txt}</div>
        ))}
      </div>
      <div style={{ border: `1.5px solid ${cur ? cur.c : T.border}`, borderRadius: 10, background: T.card, padding: "12px 14px", fontSize: 14.5, color: T.slate, lineHeight: 1.65 }}>
        {cur ? cur.d : "👈 Click any line of the program to see what it does."}
      </div>
    </div>
  );
}

const HELLO = `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from 1995!");
        System.out.println("Write once, run anywhere.");
    }
}`;
const HELLO_OUT = "Hello from 1995!\nWrite once, run anywhere.";
const printCalls = (code) => (code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").match(/System\.out\.print(ln|f)?\s*\(/g) || []).length;

export const EXERCISES = {
  hello: {
    id: "hello", kind: "type", title: "Hello from 1995",
    task: <>Type the program in the dashed box into the editor — every brace and semicolon — then press ▶ Run. The first run downloads Java into your browser (about 30 s, once).</>,
    show: HELLO,
    typeLines: [1, 3],
    solution: HELLO,
    hints: ["Start with  public class Main {  and end with  }", "Each println line ends with a semicolon ;", "Capital S in System and String; lowercase out and println."],
    tests: [{ expect: HELLO_OUT }],
    requires: [{ re: /System\.out\.println/, msg: "Use System.out.println to print each line." }],
  },
  oneLine: {
    id: "oneLine", kind: "modify", title: "Squeeze it onto one line",
    task: <>Change the program so it prints <strong>one line</strong>: <code>Hello from 1995! Write once, run anywhere.</code> — using <strong>a single</strong> <code>System.out.println</code>.</>,
    starter: HELLO,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from 1995! Write once, run anywhere.");
    }
}`,
    hints: ["Delete the second println line.", "Put all the text inside ONE pair of quotes, with a space after the !"],
    tests: [{ expect: "Hello from 1995! Write once, run anywhere." }],
    validate: (code) => (printCalls(code) === 1 ? null : `Use exactly one print statement (you have ${printCalls(code)}).`),
  },
  fixSemi: {
    id: "fixSemi", kind: "fix", title: "Bug 1: the missing full stop",
    task: <>Run it. Read what javac says, fix it, run again. It should print <code>Java says hi</code>.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        System.out.println("Java says hi")
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Java says hi");
    }
}`,
    hints: ["Look at the end of the println line.", "Every statement ends with ;"],
    tests: [{ expect: "Java says hi" }],
  },
  fixString: {
    id: "fixString", kind: "fix", title: "Bug 2: a capital matters",
    task: <>This one won't compile either. Java is <strong>case-sensitive</strong>. Fix it so it prints <code>Case matters</code>.</>,
    starter: `public class Main {
    public static void main(string[] args) {
        System.out.println("Case matters");
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Case matters");
    }
}`,
    hints: ["Look at the main line.", "Class names start with a capital: String, not string."],
    tests: [{ expect: "Case matters" }],
  },
  fixPrintf: {
    id: "fixPrintf", kind: "fix", title: "Bug 3: a C habit",
    task: <>Someone came straight from C. Make it print <code>Goodbye, C!</code> the Java way.</>,
    starter: `public class Main {
    public static void main(String[] args) {
        printf("Goodbye, C!\\n");
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Goodbye, C!");
    }
}`,
    hints: ["In Java, printing belongs to System.out.", "System.out.println adds the new line for you — no \\n needed."],
    tests: [{ expect: "Goodbye, C!" }],
  },
  banner: {
    id: "banner", kind: "make", title: "Your name banner",
    task: <>Print a banner about <strong>you</strong>, at least 4 lines: a top border made only of <code>*</code> (3 or more), your name on one line, your branch or college on another, and a bottom border of <code>*</code> (3 or more; it doesn't need to match the top).</>,
    starter: `public class Main {
    public static void main(String[] args) {
        // your banner here
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("*****");
        System.out.println("Hello! I am Priya");
        System.out.println("B.Tech CSE, 1st year");
        System.out.println("*****");
    }
}`,
    hints: ["One System.out.println per line of the banner.", "Keep borders short, like ***** — no need to count a long row of stars."],
    tests: [{
      check: (out) => {
        const l = out.replace(/\r/g, "").split("\n").map((s) => s.trimEnd()).filter((s) => s !== "");
        if (l.length < 4) return `Your banner has ${l.length} line${l.length === 1 ? "" : "s"}; it needs at least 4.`;
        if (!/^\*{3,}$/.test(l[0].trim())) return "The first line should be only * characters, 3 or more.";
        if (!/^\*{3,}$/.test(l[l.length - 1].trim())) return "The last line should be only * characters, 3 or more.";
        if (l.slice(1, -1).every((s) => /^\*+$/.test(s))) return "Put your name and your branch/college between the borders.";
        return null;
      },
    }],
    success: "That's your first original Java program. Welcome aboard!",
  },
};

const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "CAPSTONE · MODULE 1", title: "Hello from 1995",
    blocks: [
      <P>Five lessons of history. Now you do what millions did after 23 May 1995: write a Java program, compile it with javac, and run it on a JVM — the one inside <em>your browser</em>.</P>,
      <Mission />,
      <P>Here is the whole program. <strong>Click each line</strong> to see what it does.</P>,
      <Parts />,
      E.hello,
      <KeyIdea>Java code always lives in a class, starts at main, and every statement ends with ;. That's the skeleton of every program in this course.</KeyIdea>,
    ],
  },
  {
    label: "Tweak It", kicker: "ONE CHANGE", title: "Two lines into one",
    blocks: [
      <P>In C you'd write <code>printf("Hello\n");</code> and choose where lines break with <code>\n</code>. In Java, <code>println</code> ends the line for you: <strong>one println = one line</strong>.</P>,
      <div className="fh-two" style={{ marginBottom: 16 }}>
        <CodeBlock title="C" code={`printf("Hello from 1995!\\n");\nprintf("Write once, run anywhere.\\n");`} />
        <CodeBlock title="Java" code={`System.out.println("Hello from 1995!");\nSystem.out.println("Write once, run anywhere.");`} />
      </div>,
      E.oneLine,
      <KeyIdea>The output's shape comes from your print statements: count the printlns and you know how many lines appear.</KeyIdea>,
    ],
  },
  {
    label: "Fix It", kicker: "THREE BUGS", title: "javac is on your side",
    blocks: [
      <P>Lesson 1.5 promised that Java catches mistakes <em>before</em> the program runs. Prove it: each program below fails to compile. Run it, read the coach's card, fix it.</P>,
      E.fixSemi,
      E.fixString,
      E.fixPrintf,
      <Note color={T.green} icon="✅">All three were compile-time errors: javac refused to make a .class file, so nothing broken ever ran. In C, some mistakes slip through and crash later.</Note>,
      <Note color={T.blue} icon="ℹ️">The Java compiler on this site runs inside your browser, and the coach's card explains its messages in plain words. In the lab, javac words its messages a little differently (for a missing semicolon: <code>error: ';' expected</code>), but it points at the same line.</Note>,
    ],
  },
  {
    label: "Make It", kicker: "YOUR OWN PROGRAM", title: "A banner with your name",
    blocks: [
      <P>No program to copy this time. Plan it first: how many lines? Then one <code>println</code> per line.</P>,
      E.banner,
      <KeyIdea>You just wrote a program that is yours, compiled once, and could run on any machine with a JVM. That's the 1995 promise, in your hands.</KeyIdea>,
    ],
  },
];

const quiz = [
  {
    q: "What does this print?",
    code: `System.out.println("Java");\nSystem.out.println("rocks");`,
    options: ["Java rocks (one line)", "Java, then rocks on the next line", "Javarocks", "Nothing — it needs printf"],
    answer: 1,
    explain: "Each println prints its text and ends the line, so two printlns make two lines.",
  },
  {
    q: "javac says: error: ';' expected. What's the fix?",
    options: ["Add a semicolon at the end of the statement", "Rename the class", "Add #include <stdio.h>", "Restart the computer"],
    answer: 0,
    explain: "Every Java statement ends with ; — the error names the exact line.",
  },
  {
    q: "Which main line is correct?",
    options: ["public static void main(string[] args)", "public static void main(String[] args)", "int main(void)", "Public Static Void Main(String[] args)"],
    answer: 1,
    explain: "Java is case-sensitive: String with a capital S, everything else lowercase.",
  },
  {
    q: "Your program compiled once into Main.class. Where can it run?",
    options: ["Only on the computer that compiled it", "On any machine with a JVM — Windows, Mac, Linux…", "Only inside a browser", "Only after recompiling for each CPU"],
    answer: 1,
    explain: "Write Once, Run Anywhere: the bytecode is portable; each machine just needs its JVM. Module 2 shows exactly how.",
  },
];

export default function Unit1_6(props) {
  return (
    <LessonShell
      {...props}
      unitId="Unit1_6"
      crumb="MODULE 1 › LESSON 1.6"
      title="Capstone: Hello from 1995"
      sections={sections}
      quiz={quiz}
      next={{ title: "Theory Corner: Features of Java", text: "The question-bank answer on Java's features and a short note on its history. Then Module 2." }}
    />
  );
}
