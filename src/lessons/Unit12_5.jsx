import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const kicker = { fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 };
const box = (col) => ({ flex: "1 1 190px", border: `2px solid ${col}`, borderRadius: 12, padding: 10, background: tint(col, "08"), minHeight: 96 });
const mono = { fontFamily: CODE_FONT, fontSize: 13, whiteSpace: "pre-wrap", marginTop: 6 };

// ── The Need: field by field, or the whole object ──
function ByHand() {
  const [ser, setSer] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setSer(false)} style={pill(!ser, T.orange)}>as text, field by field</button>
        <button onClick={() => setSer(true)} style={pill(ser, T.green)}>the whole object</button>
      </div>
      <div style={pre}>{ser ? `out.writeObject(s);                      // save

Student s = (Student) in.readObject();   // read back` : `out.println(s.roll + "," + s.name + "," + s.cgpa);    // save

String[] part = in.readLine().split(",");             // read back
Student s = new Student(Integer.parseInt(part[0]),
                        part[1],
                        Double.parseDouble(part[2]));`}</div>
      <div style={{ fontSize: 14, color: ser ? T.green : T.red }}>{ser ? "One call each way. It works the same for 3 fields or 30, and for the objects inside the object." : "A line of code for every field, twice. Add a field and you must change both sides. And what if a name has a comma in it?"}</div>
    </div>
  );
}

// ── Freeze and thaw, with transient and static ──
const FIELDS = [
  { type: "String", name: "name", val: "\"Asha\"", zero: "null" },
  { type: "int", name: "level", val: "7", zero: "0" },
  { type: "String", name: "password", val: "\"tiger\"", zero: "null" },
];
function Freeze() {
  const [tr, setTr] = useState({ password: true });
  const [k, setK] = useState(0);
  const saved = FIELDS.filter((f) => !tr[f.name]);
  const steps = ["The object is in memory.", "writeObject(p): the class name and every field that is not transient go into the file as bytes.", "The program ends. The object is gone; the file stays.", "readObject(): a new object with the saved values. A transient field was never saved, so it comes back as 0, false or null."];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={kicker}>TAP A FIELD TO MAKE IT TRANSIENT OR NOT</div>
      <div style={{ ...pre, whiteSpace: "normal" }}>
        <div>class Player implements Serializable {"{"}</div>
        {FIELDS.map((f) => <div key={f.name} onClick={() => { setTr({ ...tr, [f.name]: !tr[f.name] }); setK(0); }} style={{ cursor: "pointer", paddingLeft: 28, background: tr[f.name] ? tint(T.amber, "33") : undefined }}>{tr[f.name] && <strong style={{ color: T.kw }}>transient </strong>}{f.type} {f.name} = {f.val};</div>)}
        <div>{"}"}</div>
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <div style={{ ...box(T.blue), opacity: k >= 2 ? 0.4 : 1 }}><div style={{ fontWeight: 700, color: T.blue }}>Object p</div><div style={mono}>{k >= 2 ? "(gone)" : FIELDS.map((f) => `${f.name} = ${f.val}`).join("\n")}</div></div>
        <div style={box(T.green)}><div style={{ fontWeight: 700, color: T.green }}>game.dat</div><div style={mono}>{k >= 1 ? ["Player", ...saved.map((f) => `${f.name} = ${f.val}`)].join("\n") : "(no file yet)"}</div></div>
        <div style={box(T.purple)}><div style={{ fontWeight: 700, color: T.purple }}>Object q, read back</div><div style={mono}>{k >= 3 ? FIELDS.map((f) => `${f.name} = ${tr[f.name] ? f.zero : f.val}`).join("\n") : "(not yet)"}</div></div>
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
        <button onClick={() => setK((k + 1) % 4)} style={btnStyle(T.navy, "#fff")}>{["writeObject(p) ▶", "End the program ▶", "readObject() ▶", "Again ↺"][k]}</button>
      </div>
      <div style={{ fontSize: 14, color: T.slate, marginTop: 6 }}>{steps[k]}</div>
    </div>
  );
}

// ── The rules, as questions ──
const RULES = [
  { k: "Another object inside?", d: "It is saved too, and everything inside it. So its class must be Serializable as well, or writeObject throws NotSerializableException and names the class." },
  { k: "static fields?", d: "Not saved. A static field belongs to the class, not to any object." },
  { k: "Does the constructor run?", d: "No. readObject() builds the object straight from the bytes, without calling Student's constructor." },
  { k: "What if I change the class?", d: "Every Serializable class has a version number, serialVersionUID. If the number in the file and in the class differ, Java throws InvalidClassException. Write it yourself (1L) and it stays the same until you decide to change it." },
  { k: "Many objects?", d: "Put them in an ArrayList and save the list: one writeObject, one readObject. ArrayList and String are Serializable already." },
];
function Rules() {
  const [k, setK] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{RULES.map((r, i) => <button key={r.k} onClick={() => setK(i)} style={pill(k === i, T.blue)}>{r.k}</button>)}</div>
      <div style={{ ...pre, whiteSpace: "normal", fontFamily: "inherit", fontSize: 14.5, minHeight: 60, color: T.slate }}>{RULES[k].d}</div>
    </div>
  );
}

// ── Exercises ──
const GAME = `import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

class Player implements Serializable {
    private static final long serialVersionUID = 1L;
    String name;
    int level;
    transient String password;

    Player(String name, int level, String password) {
        this.name = name;
        this.level = level;
        this.password = password;
    }

    void show() {
        System.out.println(name + ", level " + level + ", password " + password);
    }
}

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Player p = new Player("Asha", 7, "tiger");
        p.show();

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("game.dat"))) {
            out.writeObject(p);
        }
        System.out.println("Game saved");

        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("game.dat"))) {
            Player q = (Player) in.readObject();
            q.show();
        }
    }
}`;

const TRACE = `import java.io.*;

class Ticket implements Serializable {
    static int sold = 0;
    int seat;
    transient int price;

    Ticket(int seat, int price) {
        this.seat = seat;
        this.price = price;
        sold++;
        System.out.println("Ticket made");
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Ticket t = new Ticket(12, 150);
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("ticket.dat"))) {
            out.writeObject(t);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("ticket.dat"))) {
            Ticket u = (Ticket) in.readObject();
            System.out.println(u.seat + " " + u.price);
            System.out.println(t == u);
            System.out.println(Ticket.sold);
        }
    }
}`;

const PET_BUG = `import java.io.*;

class Collar {
    String colour;

    Collar(String colour) {
        this.colour = colour;
    }
}

class Pet implements Serializable {
    String name;
    Collar collar;

    Pet(String name, Collar collar) {
        this.name = name;
        this.collar = collar;
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Pet p = new Pet("Mani", new Collar("red"));
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("pet.dat"))) {
            out.writeObject(p);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("pet.dat"))) {
            Pet q = (Pet) in.readObject();
            System.out.println(q.name + " wears a " + q.collar.colour + " collar");
        }
    }
}`;
const PET_FIX = PET_BUG.replace("class Collar {", "class Collar implements Serializable {");

const ROSTER = `import java.io.*;
import java.util.ArrayList;

class Student implements Serializable {
    String name;
    int mark;

    Student(String name, int mark) {
        this.name = name;
        this.mark = mark;
    }
}

public class Main {
    static void save(ArrayList<Student> list) throws IOException {
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("class.dat"))) {
            out.writeObject(list);
        }
    }

    @SuppressWarnings("unchecked")
    static ArrayList<Student> load() throws IOException, ClassNotFoundException {
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("class.dat"))) {
            return (ArrayList<Student>) in.readObject();
        }
    }

    public static void main(String[] args) throws Exception {
        ArrayList<Student> list = new ArrayList<>();
        list.add(new Student("Asha", 91));
        list.add(new Student("Ravi", 78));
        list.add(new Student("Meena", 86));
        save(list);
        list = null;

        list = load();
        for (Student s : list) {
            System.out.println(s.name + " " + s.mark);
        }
    }
}`;
const ROSTER_START = ROSTER.replace(`        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("class.dat"))) {
            out.writeObject(list);
        }`, `        // write the whole list to class.dat`)
  .replace(`        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("class.dat"))) {
            return (ArrayList<Student>) in.readObject();
        }`, `        // read the list back from class.dat and return it
        return new ArrayList<>();`);

export const EXERCISES = {
  saveGame: {
    id: "saveGame", kind: "type", title: "Save the game",
    task: <><strong>The question:</strong> save a player's whole object in <code>game.dat</code> and read it back as a new object. The name and level must survive; the password must not be in the file, so it comes back as null.</>,
    show: GAME, typeLines: [8, 12, 25, 31, 36], solution: GAME,
    tests: [{ expect: "Asha, level 7, password tiger\nGame saved\nAsha, level 7, password null" }],
    requires: [{ re: /implements\s+Serializable\b/, msg: "Player implements Serializable." }, { re: /transient\s+String\s+password/, msg: "Mark the password transient." }],
    hints: ["class Player implements Serializable {  and  transient String password;", "Line 25 is the class line: public class Main {", "out.writeObject(p);  and  Player q = (Player) in.readObject();"],
  },
  traceTicket: {
    id: "traceTicket", kind: "predict", title: "Predict: a ticket comes back",
    task: <><strong>The question:</strong> a ticket is made, saved and read back. One field is static, one is transient. What does the program print, line by line?</>,
    code: TRACE, solution: "Ticket made\n12 0\nfalse\n1",
    hints: ["readObject() does not run the constructor, so Ticket made appears once.", "price is transient; u is a new object; sold belongs to the class."],
  },
  fixPet: {
    id: "fixPet", kind: "fix", title: "Bug: the collar can't be saved",
    task: <><strong>The question:</strong> save a pet together with its collar, and print <code>Mani wears a red collar</code> from the object read back. The program stops with NotSerializableException. Which class did Java complain about?</>,
    starter: PET_BUG, solution: PET_FIX,
    tests: [{ expect: "Mani wears a red collar" }],
    forbids: [{ re: /transient/, msg: "The collar must be saved, so don't make it transient." }],
    hints: ["Pet is Serializable, but it has another object inside.", "class Collar implements Serializable {"],
  },
  roster: {
    id: "roster", kind: "make", title: "Save the whole class",
    task: <><strong>The question:</strong> save a list of three students in <code>class.dat</code>, forget it, then load it again and print every student. Write <code>save()</code> and <code>load()</code>; main is ready.</>,
    starter: ROSTER_START, solution: ROSTER,
    tests: [{ expect: "Asha 91\nRavi 78\nMeena 86" }],
    requires: [{ re: /writeObject\s*\(/, msg: "Save with writeObject." }, { re: /readObject\s*\(/, msg: "Load with readObject." }],
    hints: ["An ArrayList is one object: a single writeObject(list) saves all the students in it.", "In save(): try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(\"class.dat\"))) { out.writeObject(list); }", "In load(): return (ArrayList<Student>) in.readObject();"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "OBJECT → FILE", title: "Save an object, not its pieces",
    blocks: [
      <P>With the text files of Lesson 12.2 you can save a student: write each field, split each line, convert, rebuild. Compare that with what Java offers:</P>,
      <ByHand />,
      <P>Turning an object into a row of bytes is called <strong>serialization</strong>. Building the object again from those bytes is <strong>deserialization</strong>.</P>,
      <KeyIdea>writeObject freezes a whole object into bytes; readObject brings it back.</KeyIdea>,
    ],
  },
  {
    label: "Freeze It", kicker: "SERIALIZABLE · TRANSIENT", title: "What is saved, and what is left out",
    blocks: [
      <P>First, the class must agree: <code>implements Serializable</code>. Like Cloneable, it has no methods; it is only a permission. Then mark with <code>transient</code> any field that must not go into the file. Tap the fields, then follow the object:</P>,
      <Freeze />,
      <Note color={T.red} icon="🔐">A serialized file is not secret. Open game.dat in Notepad and you can read the name in it. That is why a password is transient.</Note>,
      <KeyIdea>implements Serializable = may be saved. transient = leave this field out; it comes back as 0, false or null.</KeyIdea>,
    ],
  },
  {
    label: "The Rules", kicker: "FIVE QUESTIONS", title: "What about ...?",
    blocks: [
      <P>Five questions everyone asks once. Examiners ask them too:</P>,
      <Rules />,
      <P>The streams are wrapped one round the other, as with PrintWriter: <code>FileOutputStream</code> carries bytes to the file, and <code>ObjectOutputStream</code> turns an object into bytes.</P>,
      <Note color={T.orange} icon="⚠️">Read objects only from files you trust. Reading bytes that a stranger prepared can make a program run code it never meant to.</Note>,
      <KeyIdea>readObject() returns Object, so cast it. It may throw ClassNotFoundException: the reading program must have the class too.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Save the game, save the class",
    blocks: [
      <P>Two of these programs write <code>import java.io.*;</code>. The star means every class of that package, which saves five import lines.</P>,
      E.saveGame,
      E.traceTicket,
      E.fixPet,
      E.roster,
      <KeyIdea>Lab Experiment 6 is the first program cut in two: WriteStudent saves the object, and ReadStudent, another program, reads it.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What is serialization?", options: ["Putting objects in order", "Giving each object a serial number", "Turning an object into bytes that can be saved or sent", "Running threads one after another"], answer: 2, explain: "Deserialization does the reverse: bytes back into an object." },
  { q: "A field is transient int marks = 90; What is marks after the object is read back?", options: ["0", "90", "-1", "The program does not compile"], answer: 0, explain: "transient fields are not saved. They get the default value: 0 for an int." },
  { q: "writeObject throws NotSerializableException: Address. What is the cure?", options: ["Delete the file first", "Catch the exception and go on", "Call readObject first", "Make Address implement Serializable"], answer: 3, explain: "Every object inside the saved object must be Serializable too (or the field transient)." },
  { q: "Which number does Java compare to see whether the file fits the class?", options: ["hashCode", "serialVersionUID", "The file's length", "The object's address"], answer: 1, explain: "Different serialVersionUID values give InvalidClassException." },
];

export default function Unit12_5(props) {
  return (
    <LessonShell {...props} unitId="Unit12_5" crumb="MODULE 12 › LESSON 12.5" title="Freeze an Object: Serialization"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 12.6 — Generics", text: "What do the < > in ArrayList<String> really do? Write a class of your own that works for any type, safely." }} />
  );
}
