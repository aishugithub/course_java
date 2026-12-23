import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });
const kicker = { fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 };

// ── Append or overwrite ──
const NAMES = ["Ravi", "Meena", "Kavin", "Divya"];
function Append() {
  const [app, setApp] = useState(false);
  const [file, setFile] = useState(["Asha"]);
  const [n, setN] = useState(0);
  const name = NAMES[n % NAMES.length];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setApp(false)} style={pill(!app, T.red)}>new FileWriter("visitors.txt")</button>
        <button onClick={() => setApp(true)} style={pill(app, T.green)}>new FileWriter("visitors.txt", true)</button>
      </div>
      <div style={{ ...pre, background: T.card, borderColor: T.green, minHeight: 60 }}><div style={kicker}>VISITORS.TXT</div>{file.join("\n")}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => { setFile(app ? [...file, name] : [name]); setN(n + 1); }} style={btnStyle(T.navy, "#fff")}>Open, write "{name}", close</button>
        <button onClick={() => { setFile(["Asha"]); setN(0); }} style={btnStyle(T.deep, T.navy)}>Start again</button>
      </div>
      <div style={{ fontSize: 14, color: app ? T.green : T.red, marginTop: 6 }}>{app ? "true = append: the new line goes after what is already there." : "Without true, every opening wipes the file first. Only the last visitor is ever left."}</div>
    </div>
  );
}

// ── A File object answers questions ──
const ASK = [
  ["f.exists()", "true", "Is there a file or folder with this name?"],
  ["f.length()", "26", "Its size in bytes (a long)."],
  ["f.getName()", "marks.txt", "The name, without the folders before it."],
  ["f.isDirectory()", "false", "Is it a folder?"],
  ["f.createNewFile()", "false", "Makes an empty file. false here: it is there already."],
  ["f.delete()", "true", "Deletes it. true = done. There is no recycle bin."],
];
function AskFile() {
  const [k, setK] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={pre}>{"File f = new File(\"marks.txt\");"}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{ASK.map(([m], i) => <button key={m} onClick={() => setK(i)} style={{ ...pill(k === i, T.blue), fontFamily: CODE_FONT, fontSize: 12.5 }}>{m}</button>)}</div>
      <div style={{ ...term(false), marginTop: 8 }}>{ASK[k][1]}</div>
      <div style={{ fontSize: 14, color: T.slate, marginTop: 6 }}>{ASK[k][2]}</div>
    </div>
  );
}

// ── One line becomes data ──
const RECORDS = ["Asha,91", "Ravi,78", "Meena,86"];
function SplitLine() {
  const [r, setR] = useState(0);
  const [k, setK] = useState(0);
  const [name, mark] = RECORDS[r].split(",");
  const steps = [
    { c: "String line = in.readLine();", v: `line = "${RECORDS[r]}"`, w: "One line of the file, as one String." },
    { c: "String[] part = line.split(\",\");", v: `part[0] = "${name}"\npart[1] = "${mark}"`, w: "split cuts the String wherever there is a comma." },
    { c: "int mark = Integer.parseInt(part[1]);", v: `mark = ${mark}`, w: "Everything in a text file is text. parseInt makes it a number you can add." },
  ];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{RECORDS.map((x, i) => <button key={x} onClick={() => { setR(i); setK(0); }} style={pill(r === i, T.teal)}>{x}</button>)}</div>
      <div style={pre}>{steps.map((s, i) => <div key={s.c} style={i === k ? { background: tint(T.amber, "44"), margin: "0 -12px", padding: "0 12px" } : { opacity: i < k ? 1 : 0.45 }}>{s.c}</div>)}</div>
      <div style={{ ...pre, background: tint(T.teal, "0A"), borderColor: T.teal }}>{steps[k].v}</div>
      <div style={{ fontSize: 14, color: T.slate, marginBottom: 6 }}>{steps[k].w}</div>
      <button onClick={() => setK((k + 1) % 3)} style={btnStyle(T.navy, "#fff")}>{k < 2 ? "Next line ▶" : "Again ↺"}</button>
    </div>
  );
}

// ── Characters or bytes ──
function CharsOrBytes() {
  const [b, setB] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setB(false)} style={pill(!b, T.blue)}>character streams: text</button>
        <button onClick={() => setB(true)} style={pill(b, T.purple)}>byte streams: anything</button>
      </div>
      <div style={pre}>{b ? `try (FileInputStream in = new FileInputStream("photo.jpg");
     FileOutputStream out = new FileOutputStream("copy.jpg")) {
    int b;
    while ((b = in.read()) != -1) {    // one byte: 0 to 255
        out.write(b);
    }
}` : `try (BufferedReader in = new BufferedReader(new FileReader("marks.txt"))) {
    String line;
    while ((line = in.readLine()) != null) {    // one line of text
        System.out.println(line);
    }
}`}</div>
      <div style={{ fontSize: 14, color: T.slate }}>{b ? "FileInputStream and FileOutputStream carry raw bytes: photos, songs, and saved objects (Lesson 12.5). read() gives -1 at the end of the file." : "FileReader, FileWriter, BufferedReader and PrintWriter carry characters. readLine() gives null at the end of the file."}</div>
    </div>
  );
}

// ── Exercises ──
const MAKE_MARKS = `import java.io.FileWriter;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        try (FileWriter w = new FileWriter("marks.txt")) {
            w.write("Asha,91\\nRavi,78\\nMeena,86\\n");
        }
    }
}`;

const REPORT = `import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        int total = 0;
        int count = 0;
        int best = -1;
        String topper = "";
        try (BufferedReader in = new BufferedReader(new FileReader("marks.txt"))) {
            String line;
            while ((line = in.readLine()) != null) {
                String[] part = line.split(",");
                int mark = Integer.parseInt(part[1]);
                total = total + mark;
                count++;
                if (mark > best) {
                    best = mark;
                    topper = part[0];
                }
            }
        }
        System.out.println("Students: " + count);
        System.out.println("Average: " + (double) total / count);
        System.out.println("Topper: " + topper);
    }
}`;

const VISIT_BUG = `import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    static void visit(String name) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("visitors.txt"))) {
            out.println(name);
        }
    }

    public static void main(String[] args) throws IOException {
        new File("visitors.txt").delete();
        visit("Asha");
        visit("Ravi");
        visit("Meena");
        try (Scanner in = new Scanner(new File("visitors.txt"))) {
            while (in.hasNextLine()) {
                System.out.println(in.nextLine());
            }
        }
    }
}`;
const VISIT_FIX = VISIT_BUG.replace("new FileWriter(\"visitors.txt\")", "new FileWriter(\"visitors.txt\", true)");

const FILE_TRACE = `import java.io.File;
import java.io.FileWriter;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        File f = new File("temp.txt");
        f.delete();
        System.out.println(f.exists());
        try (FileWriter w = new FileWriter(f)) {
            w.write("Hello");
        }
        System.out.println(f.exists() + " " + f.length());
        try (FileWriter w = new FileWriter(f, true)) {
            w.write("!!");
        }
        System.out.println(f.length());
        System.out.println(f.delete());
        System.out.println(f.delete());
    }
}`;

const MAKE_NOTES = `import java.io.FileWriter;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        try (FileWriter w = new FileWriter("notes.txt")) {
            w.write("Files keep data\\nClose every file\\nAppend adds to the end\\n");
        }
    }
}`;
const COUNT = `import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        int lines = 0;
        int words = 0;
        try (BufferedReader in = new BufferedReader(new FileReader("notes.txt"))) {
            String line;
            while ((line = in.readLine()) != null) {
                lines++;
                words = words + line.split(" ").length;
            }
        }
        System.out.println("Lines: " + lines);
        System.out.println("Words: " + words);
    }
}`;
const COUNT_START = `import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        int lines = 0;
        int words = 0;
        // open notes.txt, read it line by line, and count

        System.out.println("Lines: " + lines);
        System.out.println("Words: " + words);
    }
}`;

export const EXERCISES = {
  report: {
    id: "report", kind: "type", title: "From file to report",
    task: <><strong>The question:</strong> the file <code>marks.txt</code> holds one student per line, as <code>name,mark</code>: Asha 91, Ravi 78 and Meena 86. Read it and report how many students there are, their average mark and the topper. (The file is put in place for you before each run.)</>,
    show: REPORT, typeLines: [6, 11, 13, 14, 15], solution: REPORT, setup: { code: MAKE_MARKS },
    tests: [{ expect: "Students: 3\nAverage: 85.0\nTopper: Asha" }, {
      hidden: true, label: "Another file", why: "Read the marks from the file.",
      setup: { code: MAKE_MARKS.replace("Asha,91\\nRavi,78\\nMeena,86\\n", "Kavin,40\\nDivya,75\\n") }, expect: "Students: 2\nAverage: 57.5\nTopper: Divya",
    }],
    hints: ["Line 6 is the main method line: public static void main(String[] args) throws IOException {", "try (BufferedReader in = new BufferedReader(new FileReader(\"marks.txt\"))) {  then  while ((line = in.readLine()) != null) {", "String[] part = line.split(\",\");  then  int mark = Integer.parseInt(part[1]);"],
  },
  fixAppend: {
    id: "fixAppend", kind: "fix", title: "Bug: only the last visitor is there",
    task: <><strong>The question:</strong> three visitors sign the register, so it must show Asha, Ravi and Meena, one per line. It shows only Meena. Change the line in <code>visit()</code> that opens the file.</>,
    starter: VISIT_BUG, solution: VISIT_FIX,
    tests: [{ expect: "Asha\nRavi\nMeena" }],
    requires: [{ re: /new\s+FileWriter\s*\([^()]*,\s*true\s*\)/, msg: "Open the file in append mode: new FileWriter(name, true)." }],
    hints: ["Each call of visit() opens the file again. What happens to the old text?", "new FileWriter(\"visitors.txt\", true)"],
  },
  traceFile: {
    id: "traceFile", kind: "predict", title: "Predict: a file's short life",
    task: <><strong>The question:</strong> a file is made, made longer, and deleted twice. One plain letter or sign is one byte. What are the five lines?</>,
    code: FILE_TRACE, solution: "false\ntrue 5\n7\ntrue\nfalse",
    hints: ["Hello is 5 characters, and write() adds no new line.", "The second delete() finds nothing to delete, so it gives false."],
  },
  countNotes: {
    id: "countNotes", kind: "make", title: "Count lines and words",
    task: <><strong>The question:</strong> how many lines and how many words are in <code>notes.txt</code>? Words are separated by one space. (The file is put in place for you before each run. It holds three short lines.)</>,
    starter: COUNT_START, solution: COUNT, setup: { code: MAKE_NOTES },
    tests: [{ expect: "Lines: 3\nWords: 11" }, {
      hidden: true, label: "Another file", why: "Count what is in the file.",
      setup: { code: MAKE_NOTES.replace("Files keep data\\nClose every file\\nAppend adds to the end\\n", "one two\\nthree\\n") }, expect: "Lines: 2\nWords: 3",
    }],
    requires: [{ re: /FileReader|Scanner/, msg: "Read notes.txt with a BufferedReader or a Scanner." }],
    hints: ["The reading loop is the same as in the marks report.", "line.split(\" \").length is the number of words in one line."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Append", kicker: "ADD, DON'T WIPE", title: "One small true keeps the old lines",
    blocks: [
      <P>A visitors' register must grow. The FileWriter of the last lesson starts with an empty page each time. Write a few names both ways:</P>,
      <Append />,
      <Note color={T.orange} icon="↔️">Same idea as C: <code>fopen("visitors.txt", "w")</code> wipes, <code>fopen("visitors.txt", "a")</code> appends.</Note>,
      <KeyIdea>new FileWriter(name) starts afresh; new FileWriter(name, true) adds at the end.</KeyIdea>,
    ],
  },
  {
    label: "Ask the File", kicker: "THE FILE CLASS", title: "A File object is a name, not the contents",
    blocks: [
      <P><code>new File("marks.txt")</code> neither makes nor opens a file. It holds the name, and answers questions about whatever has that name:</P>,
      <AskFile />,
      <P>So a careful program checks <code>f.exists()</code> before it reads.</P>,
      <KeyIdea>File = the label on the box: exists, length, delete, rename. A reader or a writer opens the box.</KeyIdea>,
    ],
  },
  {
    label: "Records", kicker: "TEXT → DATA", title: "Read a line, split it, convert it",
    blocks: [
      <P>Real files hold records: one line per student, with commas between the values (a CSV file, which Excel opens too). Three lines of Java turn one record into data:</P>,
      <SplitLine />,
      <P>The reader here is <code>BufferedReader</code>. Its <code>readLine()</code> gives the next line, or <code>null</code> when there is none. Compare it with the reader for files that are not text:</P>,
      <CharsOrBytes />,
      <KeyIdea>Text file: readLine() until null. Any other file: read() until -1. Values in a text file are Strings until you convert them.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Files that do a job",
    blocks: [
      <P>A report from a file, a register that forgets, a trace, and a word counter of your own.</P>,
      E.report,
      E.fixAppend,
      E.traceFile,
      E.countNotes,
      <KeyIdea>Open, loop to the end, take each line apart, use the values: most file programs are these four steps.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which line opens log.txt so that new text goes after the old text?", options: ["new FileWriter(\"log.txt\")", "new File(\"log.txt\", true)", "new FileWriter(\"log.txt\", true)", "new FileReader(\"log.txt\")"], answer: 2, explain: "The second argument true means append." },
  { q: "What does new File(\"a.txt\") do on the disk?", options: ["Nothing: it only holds the name", "Creates a.txt", "Opens a.txt", "Empties a.txt"], answer: 0, explain: "A File object is a name. createNewFile() or a FileWriter makes the file." },
  { q: "What does BufferedReader's readLine() give at the end of the file?", options: ["An empty String", "-1", "false", "null"], answer: 3, explain: "null means no more lines. -1 is what read() gives." },
  { q: "You must copy a photo. Which pair fits?", options: ["FileReader and FileWriter", "FileInputStream and FileOutputStream", "Scanner and PrintWriter", "BufferedReader and PrintWriter"], answer: 1, explain: "A photo is not text: use byte streams, which copy every byte unchanged." },
];

export default function Unit12_2(props) {
  return (
    <LessonShell {...props} unitId="Unit12_2" crumb="MODULE 12 › LESSON 12.2" title="Files at Work: Append, Ask, Read Records"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 12.3 — Shallow and Deep Cloning", text: "You copied a student, changed the copy, and the original changed too. Find out why, and make a copy that is really separate." }} />
  );
}
