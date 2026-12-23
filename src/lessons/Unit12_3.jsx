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

// ── The memory picture: b = a, shallow, deep ──
const MODES = {
  ref: { name: "b = a", col: T.red, code: "Student b = a;", why: "No copy at all: a second name for the same object. Every change shows through both names." },
  shallow: { name: "shallow copy", col: T.orange, code: "Student b = a.shallowClone();", why: "A new Student, but the arrow to the Address was copied, not the Address. Both students share one home." },
  deep: { name: "deep copy", col: T.green, code: "Student b = a.deepClone();", why: "A new Student with a new Address of its own. Nothing is shared." },
};
const Arrow = ({ d, col }) => <path d={d} fill="none" stroke={col} strokeWidth="2" markerEnd="url(#fh-ar123)" />;
function Obj({ x, y, col, title, rows }) {
  return (
    <g>
      <rect x={x} y={y} width="132" height={24 + rows.length * 19} rx="8" fill={T.card} stroke={col} strokeWidth="2" />
      <text x={x + 9} y={y + 17} fontSize="12" fontWeight="700" fill={col}>{title}</text>
      {rows.map((r, i) => <text key={i} x={x + 9} y={y + 36 + i * 19} fontSize="12.5" fontFamily={CODE_FONT} fill={r.hot ? T.red : T.text}>{r.t}</text>)}
    </g>
  );
}
function CopyLab({ modes = ["ref", "shallow", "deep"], first = "ref" }) {
  const [m, setM] = useState(first);
  const [name, setName] = useState(false);
  const [city, setCity] = useState(false);
  const pick = (k) => { setM(k); setName(false); setCity(false); };
  const mode = MODES[m];
  const aName = m === "ref" && name ? "Ravi" : "Asha", bName = name ? "Ravi" : "Asha";
  const aCity = m !== "deep" && city ? "Chennai" : "Trichy", bCity = city ? "Chennai" : "Trichy";
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{modes.map((k) => <button key={k} onClick={() => pick(k)} style={pill(m === k, MODES[k].col)}>{MODES[k].name}</button>)}</div>
      <div style={pre}>{`${mode.code}${name ? "\nb.name = \"Ravi\";" : ""}${city ? "\nb.home.city = \"Chennai\";" : ""}`}</div>
      <svg viewBox="0 0 470 200" style={{ width: "100%", maxWidth: 620, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10 }} role="img" aria-label={`Memory picture of ${mode.name}`}>
        <defs><marker id="fh-ar123" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill={T.slate} /></marker></defs>
        <text x="22" y="52" fontSize="17" fontWeight="700" fontFamily={CODE_FONT} fill={T.navy}>a</text>
        <text x="22" y="152" fontSize="17" fontWeight="700" fontFamily={CODE_FONT} fill={T.navy}>b</text>
        <Arrow d="M40,46 L96,46" col={T.slate} />
        <Obj x={100} y={16} col={T.blue} title="Student" rows={[{ t: `name = "${aName}"`, hot: aName !== "Asha" }, { t: "home = •" }]} />
        <Arrow d="M232,66 L306,46" col={T.slate} />
        <Obj x={310} y={16} col={T.teal} title="Address" rows={[{ t: `city = "${aCity}"`, hot: aCity !== "Trichy" }]} />
        {m === "ref" ? <Arrow d="M40,146 L96,72" col={T.red} /> : (
          <>
            <Arrow d="M40,146 L96,146" col={T.slate} />
            <Obj x={100} y={116} col={T.blue} title="Student (copy)" rows={[{ t: `name = "${bName}"`, hot: bName !== "Asha" }, { t: "home = •" }]} />
            {m === "shallow" ? <Arrow d="M232,164 L330,64" col={T.orange} /> : (
              <><Arrow d="M232,164 L306,146" col={T.green} /><Obj x={310} y={116} col={T.teal} title="Address (copy)" rows={[{ t: `city = "${bCity}"`, hot: bCity !== "Trichy" }]} /></>
            )}
          </>
        )}
      </svg>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
        <button onClick={() => setName(true)} style={btnStyle(T.navy, "#fff")}>b.name = "Ravi"</button>
        <button onClick={() => setCity(true)} style={btnStyle(T.navy, "#fff")}>b.home.city = "Chennai"</button>
        <button onClick={() => pick(m)} style={btnStyle(T.deep, T.navy)}>Undo</button>
      </div>
      <div style={{ ...term(aName !== "Asha" || aCity !== "Trichy"), marginTop: 8 }}>{`a: ${aName}, ${aCity}\nb: ${bName}, ${bCity}`}</div>
      <div style={{ fontSize: 14, color: mode.col, marginTop: 6 }}>{mode.why}</div>
    </div>
  );
}

// ── The clone recipe ──
const RECIPE = [
  { k: "implements Cloneable", d: "Your permission slip. Cloneable has no methods: it only tells Java that copying this class is allowed. Without it, super.clone() throws CloneNotSupportedException." },
  { k: "super.clone()", d: "Object's clone() makes a new object and copies every field as it is: numbers as numbers, arrows as arrows. No constructor runs." },
  { k: "(Student)", d: "clone() is declared to return Object, so cast the result back to your class (Lesson 10.7)." },
  { k: "throws CloneNotSupportedException", d: "A checked exception (Lesson 10.5). Declare it or catch it." },
];
function Recipe() {
  const [k, setK] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={pre}>{`class Student implements Cloneable {
    String name;
    Address home;

    Student shallowClone() throws CloneNotSupportedException {
        return (Student) super.clone();
    }
}`}</div>
      <div style={kicker}>CLICK EACH PART</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0" }}>{RECIPE.map((x, j) => <button key={x.k} onClick={() => setK(j)} style={{ ...pill(k === j, T.blue), fontFamily: CODE_FONT, fontSize: 12.5 }}>{x.k}</button>)}</div>
      <div style={{ fontSize: 14, color: T.slate, minHeight: 40 }}>{RECIPE[k].d}</div>
    </div>
  );
}

// ── Which fields need their own copy? ──
const FIELDS = [
  ["int age", false, "A number: super.clone() has already copied the value."],
  ["String name", false, "A String can never change, so sharing it does no harm."],
  ["int[] marks", true, "An array is an object. Shared, a new mark in the copy lands in the original too: marks.clone()."],
  ["Address home", true, "An object with fields that can change: home.clone()."],
  ["ArrayList<String> songs", true, "The list can change: new ArrayList<>(songs) makes a new one with the same items."],
];
function NeedsCopy() {
  const [ans, setAns] = useState({});
  return (
    <div style={{ display: "grid", gap: 6, margin: "6px 0 10px" }}>
      {FIELDS.map(([f, need, why]) => {
        const a = ans[f];
        return (
          <div key={f} style={{ border: `1.5px solid ${a === undefined ? T.border : a === need ? T.green : T.red}`, borderRadius: 10, padding: "8px 12px", background: T.card }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontFamily: CODE_FONT, fontSize: 13.5, flex: "1 1 180px" }}>{f}</span>
              <button onClick={() => setAns({ ...ans, [f]: false })} style={pill(a === false, T.blue)}>already fine</button>
              <button onClick={() => setAns({ ...ans, [f]: true })} style={pill(a === true, T.green)}>needs its own copy</button>
            </div>
            {a !== undefined && <div style={{ fontSize: 13.5, color: a === need ? T.green : T.red, marginTop: 4 }}>{a === need ? "Yes. " : "Look again. "}{why}</div>}
          </div>
        );
      })}
    </div>
  );
}

// ── Exercises ──
const MARKS = `import java.util.Arrays;

class Student implements Cloneable {
    String name;
    int[] marks;

    Student(String name, int[] marks) {
        this.name = name;
        this.marks = marks;
    }

    Student shallowClone() throws CloneNotSupportedException {
        return (Student) super.clone();
    }

    Student deepClone() throws CloneNotSupportedException {
        Student copy = (Student) super.clone();
        copy.marks = marks.clone();
        return copy;
    }

    public String toString() {
        return name + " " + Arrays.toString(marks);
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Student asha = new Student("Asha", new int[] {91, 84});
        Student shallow = asha.shallowClone();
        Student deep = asha.deepClone();
        asha.marks[0] = 50;
        System.out.println("Original: " + asha);
        System.out.println("Shallow: " + shallow);
        System.out.println("Deep: " + deep);
    }
}`;

const TRACE = `class Address implements Cloneable {
    String city;

    Address(String city) {
        this.city = city;
    }

    Address copy() throws CloneNotSupportedException {
        return (Address) super.clone();
    }
}

class Student implements Cloneable {
    String name;
    Address home;

    Student(String name, Address home) {
        this.name = name;
        this.home = home;
    }

    Student copy() throws CloneNotSupportedException {
        return (Student) super.clone();
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Student a = new Student("Asha", new Address("Trichy"));
        Student b = a.copy();
        b.name = "Ravi";
        b.home.city = "Chennai";
        System.out.println(a.name + " " + a.home.city);
        b.home = a.home.copy();
        b.home.city = "Madurai";
        System.out.println(a.name + " " + a.home.city);
        System.out.println(a == b);
    }
}`;

const ORDER_BUG = `class Address implements Cloneable {
    String city;

    Address(String city) {
        this.city = city;
    }

    Address copy() throws CloneNotSupportedException {
        return (Address) super.clone();
    }
}

class Order implements Cloneable {
    String item;
    Address to;

    Order(String item, Address to) {
        this.item = item;
        this.to = to;
    }

    Order orderAgain() throws CloneNotSupportedException {
        Order again = (Order) super.clone();
        return again;
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Order first = new Order("Saree", new Address("Trichy"));
        Order gift = first.orderAgain();
        gift.to.city = "Delhi";
        System.out.println("First order goes to " + first.to.city);
        System.out.println("Gift goes to " + gift.to.city);
    }
}`;
const ORDER_FIX = ORDER_BUG.replace(`        return again;`, `        again.to = to.copy();
        return again;`);

const SONGS = `import java.util.ArrayList;

class Playlist implements Cloneable {
    String name;
    ArrayList<String> songs = new ArrayList<>();

    Playlist(String name) {
        this.name = name;
    }

    Playlist deepClone() throws CloneNotSupportedException {
        Playlist copy = (Playlist) super.clone();
        copy.songs = new ArrayList<>(songs);
        return copy;
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Playlist mine = new Playlist("Mine");
        mine.songs.add("Vaseegara");
        mine.songs.add("Munbe Vaa");

        Playlist yours = mine.deepClone();
        yours.name = "Yours";
        yours.songs.add("Naan Pogiren");

        System.out.println(mine.name + " " + mine.songs.size());
        System.out.println(yours.name + " " + yours.songs.size());
    }
}`;
const SONGS_START = SONGS.replace(`class Playlist implements Cloneable {`, `class Playlist {`).replace(`        Playlist copy = (Playlist) super.clone();
        copy.songs = new ArrayList<>(songs);
        return copy;`, `        // make a deep copy: a new Playlist with its own list of songs
        return this;`);

export const EXERCISES = {
  marksClone: {
    id: "marksClone", kind: "type", title: "One mark changes: who notices?",
    task: <><strong>The question:</strong> Asha's record is copied twice, once shallow and once deep. Then her first mark is corrected from 91 to 50. Which copy still shows 91?</>,
    show: MARKS, typeLines: [3, 13, 18, 32, 34], solution: MARKS,
    tests: [{ expect: "Original: Asha [50, 84]\nShallow: Asha [50, 84]\nDeep: Asha [91, 84]" }],
    requires: [{ re: /implements\s+Cloneable\b/, msg: "Student implements Cloneable." }, { re: /marks\s*\.\s*clone\s*\(\s*\)/, msg: "The deep copy needs its own array: marks.clone()." }],
    hints: ["class Student implements Cloneable {  and  return (Student) super.clone();", "copy.marks = marks.clone();", "Line 32 changes the original's mark: asha.marks[0] = 50;  and line 34 prints the shallow copy."],
  },
  traceCopy: {
    id: "traceCopy", kind: "predict", title: "Predict: whose city is it?",
    task: <><strong>The question:</strong> b is a shallow copy of a. Later b gets an Address of its own. What are the three lines?</>,
    code: TRACE, solution: "Asha Chennai\nAsha Chennai\nfalse",
    hints: ["Draw the arrows: after a.copy(), a.home and b.home point to the same Address.", "After b.home = a.home.copy(), a change to b's city no longer reaches a."],
  },
  fixOrder: {
    id: "fixOrder", kind: "fix", title: "Bug: the saree went to Delhi",
    task: <><strong>The question:</strong> a customer orders the same saree again as a gift to Delhi. The first order must still go to Trichy, but now both go to Delhi. Repair <code>orderAgain()</code> so that the copy has its own address.</>,
    starter: ORDER_BUG, solution: ORDER_FIX,
    tests: [{ expect: "First order goes to Trichy\nGift goes to Delhi" }],
    requires: [{ re: /to\s*\.\s*copy\s*\(\s*\)|new\s+Address\s*\(\s*(this\s*\.\s*)?to\s*\.\s*city\s*\)/, msg: "Give the new order its own Address: a copy of to." }, { re: /gift\s*\.\s*to\s*\.\s*city\s*=/, msg: "Leave main as it is: repair orderAgain()." }],
    hints: ["super.clone() copied the arrow to the Address, not the Address.", "One line before return again;", "again.to = to.copy();"],
  },
  playlist: {
    id: "playlist", kind: "make", title: "Your friend's playlist",
    task: <><strong>The question:</strong> a friend wants a copy of your playlist, to add songs of their own. Your list must stay at 2 songs while theirs grows to 3. Make Playlist cloneable and write <code>deepClone()</code>.</>,
    starter: SONGS_START, solution: SONGS,
    tests: [{ expect: "Mine 2\nYours 3" }],
    requires: [{ re: /implements\s+Cloneable\b/, msg: "Playlist must implement Cloneable." }, { re: /super\s*\.\s*clone\s*\(\s*\)/, msg: "Start the copy with super.clone()." }],
    hints: ["class Playlist implements Cloneable {", "Playlist copy = (Playlist) super.clone();  then give copy its own list, then return copy;", "copy.songs = new ArrayList<>(songs);"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Three Copies", kicker: "SHARED OR SEPARATE?", title: "= is not a copy",
    blocks: [
      <P>You want a copy of a student to try out some changes. There are three things you could write, and only one is a fully separate copy. Change b and watch a:</P>,
      <CopyLab />,
      <KeyIdea>Shallow copy: new outer object, shared inner objects. Deep copy: new outer object and new inner objects.</KeyIdea>,
    ],
  },
  {
    label: "Shallow", kicker: "SUPER.CLONE()", title: "Java makes the shallow copy for you",
    blocks: [
      <P>Every class inherits <code>clone()</code> from Object (Lesson 10.7), but it is protected and locked. Four small parts unlock it:</P>,
      <Recipe />,
      <Note color={T.blue} icon="📌">Arrays are cloneable already: <code>int[] b = a.clone();</code> gives a new array with the same numbers.</Note>,
      <KeyIdea>implements Cloneable + super.clone() = a shallow copy. If all the fields are numbers and Strings, that is all you need.</KeyIdea>,
    ],
  },
  {
    label: "Deep", kicker: "ONE MORE LINE EACH", title: "Clone what is inside, too",
    blocks: [
      <P>A deep copy begins as a shallow one. Then every field that points to a changeable object gets a copy of its own:</P>,
      <div style={pre}>{`Student deepClone() throws CloneNotSupportedException {
    Student copy = (Student) super.clone();   // shallow so far
    copy.home = (Address) home.clone();       // now its own Address
    return copy;
}`}</div>,
      <P>Which fields need that extra line? Decide for each:</P>,
      <NeedsCopy />,
      <Note color={T.purple} icon="🧭">There are other ways to copy: a copy constructor, <code>new Student(asha)</code> (Lesson 8.3), or saving the object and reading it back (Lesson 12.5). The question is always the same: what is shared afterwards?</Note>,
      <KeyIdea>Deep copy = super.clone() + one line for each array, list or object that can change.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Copy, change, compare",
    blocks: [
      <P>In each program, draw the arrows first. Then the output is no surprise.</P>,
      E.marksClone,
      E.traceCopy,
      E.fixOrder,
      E.playlist,
      <KeyIdea>Lab Experiment 8 is this lesson with an Employee and an Address: change the original, and see which copy follows.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Student b = a; then b.name = \"Ravi\"; What is a.name?", options: ["Unchanged", "null", "\"Ravi\": a and b are the same object", "A compile error"], answer: 2, explain: "= copies the reference. There is still only one Student." },
  { q: "What does super.clone() copy for a field that points to another object?", options: ["The reference, so both share that object", "The whole inner object", "Nothing: it becomes null", "Only its int fields"], answer: 0, explain: "It copies each field as it is. For an object field, that is the reference: a shallow copy." },
  { q: "A class calls super.clone() but does not implement Cloneable. What happens?", options: ["A shallow copy is made", "A deep copy is made", "It returns null", "CloneNotSupportedException"], answer: 3, explain: "Cloneable is the permission. Without it, Object's clone() refuses." },
  { q: "A Student has int age, String name and int[] marks. Which needs its own line in deepClone()?", options: ["age", "marks", "name", "All three"], answer: 1, explain: "An array is a changeable object. The int is copied by value, and a String never changes." },
];

export default function Unit12_3(props) {
  return (
    <LessonShell {...props} unitId="Unit12_3" crumb="MODULE 12 › LESSON 12.3" title="Copy That! Shallow and Deep Cloning"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 12.4 — Reflection", text: "Java looks in the mirror: ask any object for its class, its fields and its methods, while the program runs." }} />
  );
}
