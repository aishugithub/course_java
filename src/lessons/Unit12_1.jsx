import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const kicker = { fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 };
const box = (col) => ({ flex: "1 1 200px", border: `2px solid ${col}`, borderRadius: 12, padding: 10, background: tint(col, "08"), minHeight: 96 });
const mono = { fontFamily: CODE_FONT, fontSize: 13, whiteSpace: "pre-wrap", marginTop: 6 };

// ── The Need: memory goes, the file stays ──
function PowerCut() {
  const [mem, setMem] = useState([]);
  const [file, setFile] = useState([]);
  const [on, setOn] = useState(true);
  const [msg, setMsg] = useState("The program is running. Add a mark or two.");
  const add = () => { const m = [91, 78, 85, 66, 94][mem.length % 5]; setMem([...mem, m]); setMsg(`marks.add(${m}): it is in memory only.`); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button disabled={!on} onClick={add} style={btnStyle(on ? T.blue : T.borderStrong, "#fff")}>Add a mark</button>
        <button disabled={!on} onClick={() => { setFile(mem); setMsg("Written to marks.txt on the disk."); }} style={btnStyle(on ? T.green : T.borderStrong, "#fff")}>Save to file</button>
        <button onClick={() => { if (on) { setMem([]); setOn(false); setMsg("The program has ended. Its memory is gone; the disk is untouched."); } else { setOn(true); setMem(file); setMsg(file.length ? "Started again: it read the marks back from marks.txt." : "Started again: there is no file to read. Every mark is lost."); } }} style={btnStyle(T.navy, "#fff")}>{on ? "End the program" : "Start it again"}</button>
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
        <div style={{ ...box(on ? T.blue : T.borderStrong), opacity: on ? 1 : 0.5 }}>
          <div style={{ fontWeight: 700, color: T.blue }}>Memory (RAM)</div>
          <div style={mono}>{on ? `marks = [${mem.join(", ")}]` : "(empty)"}</div>
        </div>
        <div style={box(T.green)}>
          <div style={{ fontWeight: 700, color: T.green }}>Disk: marks.txt</div>
          <div style={mono}>{file.length ? file.join("\n") : "(no file yet)"}</div>
        </div>
      </div>
      <div style={{ fontSize: 14, color: T.slate, marginTop: 6 }}>{msg}</div>
    </div>
  );
}

// ── Writing, step by step: the buffer and close() ──
const W_LINES = [
  "PrintWriter out = new PrintWriter(new FileWriter(\"diary.txt\"));",
  "out.println(\"Monday: learnt files\");",
  "out.println(\"Tuesday: bus was late\");",
  "out.close();",
];
const W_WHY = [
  "The file diary.txt is made, empty. If it was there before, its old text is thrown away.",
  "The line goes into a waiting area in memory, the buffer. The disk is slow, so Java collects text first.",
  "The buffer grows. diary.txt is still empty!",
  "close() writes what is waiting to the disk and lets go of the file. Without it, your lines can be lost.",
];
function WriteSteps() {
  const [k, setK] = useState(0);
  const text = ["Monday: learnt files", "Tuesday: bus was late"];
  const buf = k === 1 ? text.slice(0, 1) : k === 2 ? text : [];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={pre}>{W_LINES.map((l, i) => <div key={l} style={i === k ? { background: tint(T.amber, "44"), margin: "0 -12px", padding: "0 12px" } : { opacity: i < k ? 1 : 0.45 }}>{l}</div>)}</div>
      <div style={{ display: "flex", gap: 6 }}>
        <button onClick={() => setK(Math.max(0, k - 1))} style={btnStyle(T.deep, T.navy)}>◀ Back</button>
        <button onClick={() => setK(Math.min(3, k + 1))} style={btnStyle(T.navy, "#fff")}>Next line ▶</button>
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
        <div style={box(T.orange)}><div style={{ fontWeight: 700, color: T.orange }}>Buffer (in memory)</div><div style={mono}>{buf.join("\n") || "(empty)"}</div></div>
        <div style={box(T.green)}><div style={{ fontWeight: 700, color: T.green }}>diary.txt (on the disk)</div><div style={mono}>{k === 3 ? text.join("\n") : "(empty)"}</div></div>
      </div>
      <div style={{ fontSize: 14, color: T.slate, marginTop: 6 }}>{W_WHY[k]}</div>
    </div>
  );
}

// ── Three ways to close ──
const CLOSE = {
  c: { name: "C", code: `FILE *fp = fopen("diary.txt", "w");
if (fp == NULL) { return 1; }      /* easy to forget */
fprintf(fp, "Monday: learnt files\\n");
fclose(fp);                        /* easy to forget */`, why: "In C you check for NULL yourself and close the file yourself. Forget either and nothing warns you." },
  j: { name: "Java, close() by hand", code: `PrintWriter out = new PrintWriter(new FileWriter("diary.txt"));
out.println("Monday: learnt files");
out.close();`, why: "Works, unless a line before close() throws an exception. Then close() is skipped." },
  t: { name: "Java, try-with-resources", code: `try (PrintWriter out = new PrintWriter(new FileWriter("diary.txt"))) {
    out.println("Monday: learnt files");
}   // closed here, by Java, whatever happens`, why: "Open the file in the ( ) after try. Java closes it at the }, even after an exception. Use this one." },
};
function Closing() {
  const [k, setK] = useState("t");
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{Object.entries(CLOSE).map(([id, v]) => <button key={id} onClick={() => setK(id)} style={pill(k === id, id === "c" ? T.orange : id === "t" ? T.green : T.blue)}>{v.name}</button>)}</div>
      <div style={pre}>{CLOSE[k].code}</div>
      <div style={{ fontSize: 14, color: T.slate }}>{CLOSE[k].why}</div>
    </div>
  );
}

// ── Reading: the loop with a bookmark ──
const FILE_LINES = ["Monday: learnt files", "Tuesday: bus was late", "Wednesday: lab"];
function ReadLoop() {
  const [n, setN] = useState(0);
  const [ask, setAsk] = useState(true);
  const end = n === FILE_LINES.length;
  const step = () => { if (ask) { if (!end) setAsk(false); } else { setN(n + 1); setAsk(true); } };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={pre}>
        <div style={ask ? { background: tint(T.amber, "44"), margin: "0 -12px", padding: "0 12px" } : undefined}>{"while (in.hasNextLine()) {"}</div>
        <div style={!ask ? { background: tint(T.amber, "44"), margin: "0 -12px", padding: "0 12px" } : undefined}>{"    String line = in.nextLine();"}</div>
        <div>{"    System.out.println(line);"}</div><div>{"}"}</div>
      </div>
      <div style={{ ...box(T.green), flex: "none" }}>
        <div style={kicker}>DIARY.TXT</div>
        {FILE_LINES.map((l, i) => <div key={l} style={{ fontFamily: CODE_FONT, fontSize: 13, color: i < n ? T.muted : T.text }}>{i === n ? "🔖 " : "   "}{l}</div>)}
        <div style={{ fontFamily: CODE_FONT, fontSize: 13 }}>{end ? "🔖 (end of the file)" : ""}</div>
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
        <button onClick={step} disabled={end} style={btnStyle(end ? T.borderStrong : T.navy, "#fff")}>Next step ▶</button>
        <button onClick={() => { setN(0); setAsk(true); }} style={btnStyle(T.deep, T.navy)}>Start again</button>
      </div>
      <div style={{ fontSize: 14, color: T.slate, marginTop: 6 }}>{end ? "hasNextLine() is false: no line is left, so the loop ends." : ask ? "hasNextLine() looks ahead: is there another line? Yes, true. The bookmark does not move." : `nextLine() hands over "${FILE_LINES[n]}" and moves the bookmark to the next line.`}</div>
    </div>
  );
}

// ── Exercises ──
const DIARY = `import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("diary.txt"))) {
            out.println("Monday: learnt files");
            out.println("Tuesday: bus was late");
        }
        System.out.println("Saved in diary.txt");

        try (Scanner in = new Scanner(new File("diary.txt"))) {
            while (in.hasNextLine()) {
                String line = in.nextLine();
                System.out.println("Read: " + line);
            }
        }
    }
}`;

const LOST = `import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        PrintWriter out = new PrintWriter(new FileWriter("fees.txt"));
        out.println("Asha paid 5000");
        out.println("Ravi paid 4500");

        int count = 0;
        Scanner in = new Scanner(new File("fees.txt"));
        while (in.hasNextLine()) {
            in.nextLine();
            count++;
        }
        in.close();
        System.out.println("Payments in the file: " + count);
    }
}`;
const LOST_FIX = LOST.replace(`        out.println("Ravi paid 4500");
`, `        out.println("Ravi paid 4500");
        out.close();
`);

const TWICE = `import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    static void save(String text) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("note.txt"))) {
            out.println(text);
        }
    }

    static void show(String name) throws IOException {
        try (Scanner in = new Scanner(new File(name))) {
            while (in.hasNextLine()) {
                System.out.println(in.nextLine());
            }
        } catch (FileNotFoundException e) {
            System.out.println("No file " + name);
        }
    }

    public static void main(String[] args) throws IOException {
        save("Buy milk");
        save("Buy rice");
        show("note.txt");
        show("nope.txt");
        System.out.println("End");
    }
}`;

const LIST = `import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);
        try (PrintWriter out = new PrintWriter(new FileWriter("list.txt"))) {
            for (int i = 1; i <= 3; i++) {
                System.out.print("Item: ");
                out.println(sc.nextLine());
            }
        }
        try (Scanner in = new Scanner(new File("list.txt"))) {
            int n = 1;
            while (in.hasNextLine()) {
                System.out.println(n + ". " + in.nextLine());
                n++;
            }
        }
    }
}`;
const LIST_START = `import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);
        // 1. open list.txt for writing; ask "Item: " three times and write each answer to the file

        // 2. open list.txt for reading; print every line with its number: 1. pen

    }
}`;

export const EXERCISES = {
  diary: {
    id: "diary", kind: "type", title: "A diary that stays",
    task: <><strong>The question:</strong> save two diary lines in a file called <code>diary.txt</code>, then open that file again and show every line it holds.</>,
    show: DIARY, typeLines: [7, 9, 10, 15, 16], solution: DIARY,
    tests: [{ expect: "Saved in diary.txt\nRead: Monday: learnt files\nRead: Tuesday: bus was late" }],
    requires: [{ re: /new\s+FileWriter\s*\(\s*"diary\.txt"\s*\)/, msg: "Write to diary.txt with new FileWriter(\"diary.txt\")." }, { re: /new\s+File\s*\(\s*"diary\.txt"\s*\)/, msg: "Read diary.txt back with new File(\"diary.txt\")." }],
    hints: ["Line 7 is the class line: public class Main {", "try (PrintWriter out = new PrintWriter(new FileWriter(\"diary.txt\"))) {", "try (Scanner in = new Scanner(new File(\"diary.txt\"))) {  then  while (in.hasNextLine()) {"],
  },
  fixClose: {
    id: "fixClose", kind: "fix", title: "Bug: the file is empty",
    task: <><strong>The question:</strong> two payments are written to <code>fees.txt</code>, so counting its lines must give 2. The program prints 0, and Java reports no error. What was never done to the file after writing?</>,
    starter: LOST, solution: LOST_FIX,
    tests: [{ expect: "Payments in the file: 2" }],
    requires: [{ re: /new\s+FileWriter\s*\(/, msg: "Keep writing the payments to the file." }, { re: /count\s*\+\+|count\s*\+=\s*1|count\s*=\s*count\s*\+\s*1/, msg: "Count the lines that are really in the file." }],
    hints: ["The two lines are still waiting in the buffer when the counting begins.", "Add out.close(); after the second println (or use try-with-resources)."],
  },
  traceTwice: {
    id: "traceTwice", kind: "predict", title: "Predict: saved twice",
    task: <><strong>The question:</strong> <code>save()</code> opens the same file twice, and <code>show()</code> is asked for a file that does not exist. What does the program print, line by line?</>,
    code: TWICE, solution: "Buy rice\nNo file nope.txt\nEnd",
    hints: ["new FileWriter(\"note.txt\") starts with an empty file every time.", "A missing file throws FileNotFoundException; it is caught, so the program goes on."],
  },
  shopping: {
    id: "shopping", kind: "make", title: "The shopping list",
    task: <><strong>The question:</strong> ask the user for three things to buy (prompt <code>Item: </code>), keep them in <code>list.txt</code>, then read the file and print the list with numbers.</>,
    starter: LIST_START, solution: LIST,
    tests: [{ inputs: ["pen", "blue ink", "ruler"], expect: "Item: pen\nItem: blue ink\nItem: ruler\n1. pen\n2. blue ink\n3. ruler" }, { hidden: true, inputs: ["rice", "dal", "salt"], expect: "Item: rice\nItem: dal\nItem: salt\n1. rice\n2. dal\n3. salt", why: "Save what the user types." }],
    requires: [{ re: /new\s+FileWriter\s*\(/, msg: "Write the items to a file with FileWriter." }, { re: /new\s+File(Reader)?\s*\(/, msg: "Read the list back from the file." }],
    hints: ["try (PrintWriter out = new PrintWriter(new FileWriter(\"list.txt\"))) { ... } with a for loop inside.", "In the loop: System.out.print(\"Item: \");  then  out.println(sc.nextLine());", "Reading: a counter n starts at 1 and grows by 1 for each line."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "MEMORY FORGETS", title: "When the program ends, its variables are gone",
    blocks: [
      <P>Every variable, array and object you have made so far lived in memory. When the program ended, all of it vanished. A marks register that forgets every mark at five o'clock is not much use. Try it:</P>,
      <PowerCut />,
      <P>A <strong>file</strong> is data kept on the disk under a name. It is still there tomorrow, and another program can read it.</P>,
      <KeyIdea>Memory lasts as long as the program. A file lasts until somebody deletes it.</KeyIdea>,
    ],
  },
  {
    label: "Write", kicker: "PROGRAM → FILE", title: "FileWriter opens the file, PrintWriter does the println",
    blocks: [
      <P>You already know <code>System.out.println</code>. A <code>PrintWriter</code> has the same <code>println</code>, but its text goes to a file. <code>FileWriter</code> opens the file; <code>PrintWriter</code> is wrapped round it. Step through, and watch when the text really reaches the disk:</P>,
      <WriteSteps />,
      <P>So closing matters. Three ways to do it:</P>,
      <Closing />,
      <Note color={T.red} icon="⚠️"><code>new FileWriter("diary.txt")</code> empties a file that is already there. The next lesson shows how to add to the end instead.</Note>,
      <KeyIdea>Open the file inside <code>try ( ... )</code>: Java closes it for you, and closing is what makes sure your text is on the disk.</KeyIdea>,
    ],
  },
  {
    label: "Read", kicker: "FILE → PROGRAM", title: "The Scanner you know, pointed at a file",
    blocks: [
      <P><code>new Scanner(System.in)</code> reads the keyboard. <code>new Scanner(new File("diary.txt"))</code> reads the file, with the same methods. You don't know how many lines there are, so ask before each one:</P>,
      <ReadLoop />,
      <Note color={T.orange} icon="🚧">The outside world can fail: the file may be missing, or the disk full. So file code throws <strong>checked</strong> exceptions (Lesson 10.5): <code>IOException</code>, and its child <code>FileNotFoundException</code>. Java won't compile until you catch them or write <code>throws IOException</code>.</Note>,
      <KeyIdea>while (in.hasNextLine()) then in.nextLine(): look first, then read. Every file-reading loop has this shape.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Your first files",
    blocks: [
      <P>The files you make here live in your browser, in place of a disk. They are still there when you run the program again.</P>,
      E.diary,
      E.fixClose,
      E.traceTwice,
      E.shopping,
      <KeyIdea>Write, close, open, read. Lab Experiment 6 has the same four steps, with a whole Student object in place of a line of text.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Why does a program save data in a file?", options: ["Files are faster than memory", "Data in memory is lost when the program ends", "Java cannot store text in memory", "To make the program shorter"], answer: 1, explain: "Memory belongs to the running program; the file stays on the disk." },
  { q: "marks.txt already holds 50 lines. What does new FileWriter(\"marks.txt\") do to it?", options: ["Adds to the end", "Throws an exception", "Nothing until close()", "Empties it"], answer: 3, explain: "Opened this way, the file starts empty. Appending needs a second argument, true." },
  { q: "You wrote two lines with PrintWriter, but the file is empty. The likely reason?", options: ["The writer was never closed", "println does not work with files", "The file name was too long", "A Scanner was used"], answer: 0, explain: "The text was still in the buffer. close() sends it to the disk." },
  { q: "What does try (Scanner in = ...) { ... } do that a plain try does not?", options: ["Catches every exception", "Reads the file twice", "Closes the Scanner at the end, even after an exception", "Makes reading faster"], answer: 2, explain: "That is try-with-resources: what is opened in ( ) is closed automatically." },
];

export default function Unit12_1(props) {
  return (
    <LessonShell {...props} unitId="Unit12_1" crumb="MODULE 12 › LESSON 12.1" title="Memory That Stays: Writing and Reading Files"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 12.2 — Files at Work", text: "Add to the end of a file, ask a file about itself, and turn lines like Asha,91 into a report." }} />
  );
}
