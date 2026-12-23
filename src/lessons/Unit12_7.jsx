import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const box = (col) => ({ flex: "1 1 200px", border: `2px solid ${col}`, borderRadius: 12, padding: 10, background: tint(col, "08"), minHeight: 110 });
const mono = { fontFamily: CODE_FONT, fontSize: 13, whiteSpace: "pre-wrap", marginTop: 6 };

// ── The Mission ──
const NEEDS = [
  ["The whole class list is still there tomorrow", "writeObject(list), readObject()", "12.5"],
  ["The same Store saves students today, books next month", "class Store<T extends Serializable>", "12.6"],
  ["Correct a mark, but keep the old record to compare", "deepClone() with its own marks array", "12.3"],
  ["A report the office can open in Notepad", "PrintWriter, println", "12.1"],
  ["Read the report line by line to check it", "BufferedReader, readLine() until null", "12.2"],
  ["Say what kind of thing was loaded", "getClass().getSimpleName()", "12.4"],
];
function Mission() {
  const [done, setDone] = useState({});
  return (
    <div style={{ display: "grid", gap: 6, margin: "6px 0 10px" }}>
      {NEEDS.map(([need, tool, where], i) => (
        <div key={need} onClick={() => setDone({ ...done, [i]: !done[i] })} style={{ cursor: "pointer", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${done[i] ? T.green : T.border}`, borderRadius: 10, padding: "8px 12px", background: done[i] ? tint(T.green, "0A") : T.card }}>
          <span style={{ fontSize: 18 }}>{done[i] ? "✅" : "⬜"}</span>
          <span style={{ flex: "1 1 220px", fontSize: 14 }}>{need}</span>
          {done[i] && <span style={{ fontFamily: CODE_FONT, fontSize: 12.5, color: T.green }}>{tool}</span>}
          <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>{where}</span>
        </div>
      ))}
      <div style={{ fontSize: 13, color: T.muted }}>Name the tool for each need, then tap to check.</div>
    </div>
  );
}

// ── Build in steps ──
const STEPS = [
  { t: "v1: text only", col: T.orange, code: `out.println(s.name + "," + s.marks[0] + "," + s.marks[1]);`, why: "Easy to open in Notepad. But every field needs its own code, both to write and to read." },
  { t: "v2: save the objects", col: T.blue, code: `out.writeObject(list);
ArrayList<Student> list = (ArrayList<Student>) in.readObject();`, why: "One line each way. But the save and load code is tied to Student. For Books you would copy it all." },
  { t: "v3: a Store for any type", col: T.green, code: `Store<Student> store = new Store<>("register.dat");
store.save(list);
ArrayList<Student> again = store.load();`, why: "The file code lives in one class, and works for any Serializable type. main reads like a story." },
];
function Steps() {
  const [k, setK] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{STEPS.map((x, j) => <button key={x.t} onClick={() => setK(j)} style={pill(k === j, x.col)}>{x.t}</button>)}</div>
      <div style={pre}>{STEPS[k].code}</div>
      <div style={{ fontSize: 14, color: T.slate }}>{STEPS[k].why}</div>
    </div>
  );
}

// ── Play It: a register you can close ──
const START = [["Asha", 91, 84], ["Ravi", 78, 69]];
const show = (l) => l.map(([n, a, b]) => `${n}: ${a + b}`).join("\n");
function Register() {
  const [mem, setMem] = useState(START);
  const [file, setFile] = useState(null);
  const [on, setOn] = useState(true);
  const [msg, setMsg] = useState("The register is open. Correct a mark, save, close, open.");
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button disabled={!on} onClick={() => { setMem(mem.map(([n, a, b]) => (n === "Ravi" ? [n, a, b + 6] : [n, a, b]))); setMsg("Ravi's second mark is 6 higher, in memory only."); }} style={btnStyle(T.blue, "#fff", !on)}>Ravi +6</button>
        <button disabled={!on} onClick={() => { setMem([...mem, ["Meena", 80, 86]]); setMsg("Meena has joined, in memory only."); }} style={btnStyle(T.blue, "#fff", !on || mem.length > 2)}>Add Meena</button>
        <button disabled={!on} onClick={() => { setFile(mem); setMsg("store.save(list): the file now matches the memory."); }} style={btnStyle(T.green, "#fff", !on)}>save</button>
        <button onClick={() => { if (on) { setOn(false); setMsg("Program closed. What was not saved is lost."); } else { setOn(true); setMem(file || START); setMsg(file ? "store.load(): back to what was last saved." : "Nothing was ever saved, so main starts with its first two students."); } }} style={btnStyle(T.navy, "#fff")}>{on ? "Close the program" : "Open it again"}</button>
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
        <div style={{ ...box(T.blue), opacity: on ? 1 : 0.45 }}><div style={{ fontWeight: 700, color: T.blue }}>list (memory)</div><div style={mono}>{on ? show(mem) : "(closed)"}</div></div>
        <div style={box(T.green)}><div style={{ fontWeight: 700, color: T.green }}>register.dat (disk)</div><div style={mono}>{file ? show(file) : "(no file yet)"}</div></div>
      </div>
      <div style={{ fontSize: 14, color: T.slate, marginTop: 6 }}>{msg}</div>
    </div>
  );
}

// ── Exercises ──
const REG = `import java.io.*;
import java.util.ArrayList;

class Student implements Serializable, Cloneable {
    private static final long serialVersionUID = 1L;
    String name;
    int[] marks;

    Student(String name, int[] marks) {
        this.name = name;
        this.marks = marks;
    }

    Student deepClone() throws CloneNotSupportedException {
        Student copy = (Student) super.clone();
        copy.marks = marks.clone();
        return copy;
    }

    public String toString() {
        int total = 0;
        for (int m : marks) {
            total = total + m;
        }
        return name + ": " + total;
    }
}

class Store<T extends Serializable> {
    private String fileName;

    Store(String fileName) {
        this.fileName = fileName;
    }

    void save(ArrayList<T> items) throws IOException {
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(fileName))) {
            out.writeObject(items);
        }
    }

    @SuppressWarnings("unchecked")
    ArrayList<T> load() throws IOException, ClassNotFoundException {
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream(fileName))) {
            return (ArrayList<T>) in.readObject();
        }
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        ArrayList<Student> list = new ArrayList<>();
        list.add(new Student("Asha", new int[] {91, 84}));
        list.add(new Student("Ravi", new int[] {78, 69}));
        Store<Student> store = new Store<>("register.dat");
        store.save(list);

        ArrayList<Student> again = store.load();
        Student ravi = again.get(1);
        System.out.println("Loaded " + again.size() + " of class " + ravi.getClass().getSimpleName());

        Student before = ravi.deepClone();
        ravi.marks[1] = 75;
        System.out.println("Before " + before);
        System.out.println("After " + ravi);
        store.save(again);

        try (PrintWriter out = new PrintWriter(new FileWriter("report.txt"))) {
            for (Student s : store.load()) {
                out.println(s);
            }
        }
        try (BufferedReader in = new BufferedReader(new FileReader("report.txt"))) {
            String line;
            while ((line = in.readLine()) != null) {
                System.out.println("Report: " + line);
            }
        }
    }
}`;

const REG2 = REG.replace(`                out.println(s);
            }
        }
`, `                out.println(s);
            }
        }
        try (PrintWriter out = new PrintWriter(new FileWriter("report.txt", true))) {
            out.println("Students: " + again.size());
        }
`);

export const EXERCISES = {
  register: {
    id: "register", kind: "type", title: "The register that remembers",
    task: <><strong>The question:</strong> save a class list in a file, load it, correct Ravi's second mark from 69 to 75 while keeping a copy of the old record, save again, and write a report that anyone can read. Ravi's total must be 147 before and 153 after.</>,
    show: REG, typeLines: [4, 16, 29, 38, 45, 62, 65], solution: REG,
    tests: [{ expect: "Loaded 2 of class Student\nBefore Ravi: 147\nAfter Ravi: 153\nReport: Asha: 175\nReport: Ravi: 153" }],
    requires: [{ re: /class\s+Store\s*<\s*T\s+extends\s+Serializable\s*>/, msg: "Store is generic: class Store<T extends Serializable>." }, { re: /marks\s*\.\s*clone\s*\(\s*\)/, msg: "The old record needs its own marks: marks.clone()." }],
    timeoutMs: 8000,
    hints: ["class Student implements Serializable, Cloneable {  and  copy.marks = marks.clone();", "class Store<T extends Serializable> {  then  out.writeObject(items);  and  return (ArrayList<T>) in.readObject();", "Student before = ravi.deepClone();  and line 65 prints After and ravi."],
  },
  footer: {
    id: "footer", kind: "modify", title: "A last line for the report",
    task: <><strong>The question:</strong> the office wants the number of students as the last line of <code>report.txt</code>: <code>Students: 2</code>. Don't touch the loop that writes the report. After it, open the file a second time and add the line at the end.</>,
    starter: REG, solution: REG2,
    tests: [{ expect: "Loaded 2 of class Student\nBefore Ravi: 147\nAfter Ravi: 153\nReport: Asha: 175\nReport: Ravi: 153\nReport: Students: 2" }],
    requires: [{ re: /new\s+FileWriter\s*\(\s*"report\.txt"\s*,\s*true\s*\)/, msg: "Open report.txt again in append mode: new FileWriter(\"report.txt\", true)." }],
    timeoutMs: 8000,
    hints: ["The new lines go between the block that writes the report and the block that reads it.", "try (PrintWriter out = new PrintWriter(new FileWriter(\"report.txt\", true))) {", "out.println(\"Students: \" + again.size());"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "CAPSTONE", title: "A class register that is still there tomorrow",
    blocks: [
      <P>Your class teacher closes the laptop at five. Tomorrow the register must open with every student in it, a mark must be corrected without losing the old one, and the office wants a plain report. Here is what the program needs, and where you learned it:</P>,
      <Mission />,
      <KeyIdea>Object files are for programs, text files are for people. Good programs often write both.</KeyIdea>,
    ],
  },
  {
    label: "Build in Steps", kicker: "ONE IDEA AT A TIME", title: "Text, objects, then a Store for anything",
    blocks: [
      <P>Three versions of "save the list". Each removes a weakness of the one before:</P>,
      <Steps />,
      <KeyIdea>Store&lt;T extends Serializable&gt; accepts only types that can be saved. A wrong type is stopped by the compiler, not by a crash.</KeyIdea>,
    ],
  },
  {
    label: "Play It", kicker: "SAVE BEFORE YOU CLOSE", title: "The register on your screen",
    blocks: [
      <P>Change something, then close the program with and without saving:</P>,
      <Register />,
      <KeyIdea>The file is a photo of the memory at the moment you saved, no later.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "THE FULL PROGRAM", title: "Save, load, correct, report",
    blocks: [
      <P>Module 12 in one program. Type the key lines, then add a last line to the report.</P>,
      E.register,
      E.footer,
      <Note color={T.purple} icon="🚀">Upgrades to try on your own: make a <code>Book</code> class and a <code>Store&lt;Book&gt;</code>; check <code>new File("register.dat").exists()</code> and load the old list instead of starting again; let the user type new students.</Note>,
      <KeyIdea>Lab Experiments 6 and 8 are the two halves of this program: an object into a file and back, and a copy that is really separate.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Why is Ravi's old record made with deepClone() and not with = ?", options: ["= is slower", "With = the old record would change together with the new one", "= does not work with arrays", "deepClone() saves the file"], answer: 1, explain: "With = there is one object with two names. The old total would be lost." },
  { q: "Why does Store say <T extends Serializable>?", options: ["So that only types that can be saved are accepted", "To make it faster", "Because ArrayList needs it", "To allow int"], answer: 0, explain: "The bound lets the compiler refuse a Store of something that writeObject could not save." },
  { q: "The program writes both register.dat and report.txt. Why both?", options: ["Java needs two files", "One is a backup of the other", ".dat files are deleted when the program ends", "The program reads objects back from one; people read the other"], answer: 3, explain: "Objects for the program, plain text for people." },
  { q: "A student is added after the last save(). The program ends. What does load() give tomorrow?", options: ["The new list", "An exception", "The list without that student", "An empty list"], answer: 2, explain: "The file holds the list as it was at the last save." },
];

export default function Unit12_7(props) {
  return (
    <LessonShell {...props} unitId="Unit12_7" crumb="MODULE 12 › LESSON 12.7" title="Capstone: The Register That Remembers"
      sections={sections} quiz={quiz}
      next={{ title: "Theory Corner — Files, Cloning, Reflection, Serialization and Generics", text: "All of syllabus Unit IV as exam answers, part by part." }} />
  );
}
