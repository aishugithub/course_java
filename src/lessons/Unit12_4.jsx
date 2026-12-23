import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });
const kicker = { fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 };

// ── The Mirror: ask a class about itself ──
const CLASSES = {
  Student: { code: `class Student extends Person {
    private String name;
    private int marks;
    public void show() { ... }
    public int addMarks(int extra) { ... }
}`, sup: "Person", fields: "name\nmarks", methods: "show\naddMarks" },
  Bell: { code: `class Bell extends Thread {
    int rings = 3;
    public void run() { ... }
}`, sup: "Thread", fields: "rings", methods: "run" },
  Point: { code: `class Point {
    int x;
    int y;
}`, sup: "Object", fields: "x\ny", methods: "(none written in this class)" },
};
const ASKS = [
  ["c.getSimpleName()", (k) => k],
  ["c.getSuperclass().getSimpleName()", (k) => CLASSES[k].sup],
  ["c.getDeclaredFields()", (k) => CLASSES[k].fields],
  ["c.getDeclaredMethods()", (k) => CLASSES[k].methods],
];
function Mirror() {
  const [c, setC] = useState("Student");
  const [q, setQ] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{Object.keys(CLASSES).map((k) => <button key={k} onClick={() => setC(k)} style={pill(c === k, T.teal)}>{k}</button>)}</div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 280px" }}><div style={{ ...kicker, marginTop: 8 }}>THE CLASS</div><div style={pre}>{CLASSES[c].code}</div></div>
        <div style={{ flex: "1 1 240px" }}>
          <div style={{ ...kicker, marginTop: 8 }}>{`Class<?> c = ${c}.class;`}</div>
          <div style={{ display: "grid", gap: 6, margin: "8px 0" }}>{ASKS.map(([a], i) => <button key={a} onClick={() => setQ(i)} style={{ ...pill(q === i, T.blue), fontFamily: CODE_FONT, fontSize: 12.5, textAlign: "left" }}>{a}</button>)}</div>
          <div style={term(false)}>{ASKS[q][1](c)}</div>
        </div>
      </div>
    </div>
  );
}

// ── Three ways to get the Class object ──
const WAYS = [
  { k: "Student.class", when: "You know the class while you are writing the program." },
  { k: "s.getClass()", when: "You have an object, and want to know what it really is. An Animal variable holding a Dog answers Dog." },
  { k: "Class.forName(\"Student\")", when: "The name arrives as text while the program runs: from a file, from the user. A wrong name throws ClassNotFoundException." },
];
function ThreeWays() {
  const [k, setK] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{WAYS.map((w, i) => <button key={w.k} onClick={() => setK(i)} style={{ ...pill(k === i, T.blue), fontFamily: CODE_FONT, fontSize: 12.5 }}>{w.k}</button>)}</div>
      <div style={pre}>{`Class<?> c = ${WAYS[k].k};`}</div>
      <div style={{ fontSize: 14, color: T.slate }}>{WAYS[k].when}</div>
    </div>
  );
}

// ── Use what you found: make, call, open ──
const USE = {
  make: { name: "Make an object", code: `Class<?> c = Class.forName("Student");
Object s = c.getDeclaredConstructor().newInstance();`, plain: "Student s = new Student();", why: "getDeclaredConstructor() finds the constructor with no parameters; newInstance() runs it." },
  call: { name: "Call a method", code: `Method m = c.getMethod("addMarks", int.class);
Object answer = m.invoke(s, 5);`, plain: "int answer = s.addMarks(5);", why: "Give the method's name and its parameter types. invoke(object, values) then calls it." },
  open: { name: "Read a private field", code: `Field f = c.getDeclaredField("marks");
f.setAccessible(true);
Object value = f.get(s);`, plain: "s.marks     // compile error: marks is private", why: "Without setAccessible(true) you get IllegalAccessException: private still counts. This line opens the lock on purpose." },
};
function UseIt() {
  const [k, setK] = useState("make");
  const u = USE[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{Object.entries(USE).map(([id, x]) => <button key={id} onClick={() => setK(id)} style={pill(k === id, T.purple)}>{x.name}</button>)}</div>
      <div style={{ ...kicker, marginTop: 8 }}>WITH REFLECTION</div><div style={pre}>{u.code}</div>
      <div style={kicker}>THE ORDINARY WAY</div><div style={{ ...pre, background: T.card }}>{u.plain}</div>
      <div style={{ fontSize: 14, color: T.slate }}>{u.why}</div>
    </div>
  );
}

// ── Who needs this? ──
const WHO = [
  ["🧪 JUnit", "Finds every method marked @Test in your class and calls it. It was written long before your class existed."],
  ["🌱 Spring", "Reads your classes and makes the objects a web application needs."],
  ["💾 Serialization", "Saves an object's fields, private ones too, without knowing the class beforehand (Lesson 12.5)."],
  ["🛠️ Debuggers", "Show you the fields of any object while the program is stopped."],
];
function Who() {
  const [open, setOpen] = useState({});
  return (
    <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", margin: "6px 0 10px" }}>
      {WHO.map(([n, d], i) => (
        <div key={n} onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ cursor: "pointer", border: `1.5px solid ${open[i] ? T.purple : T.border}`, borderRadius: 12, padding: "10px 12px", background: open[i] ? tint(T.purple, "0A") : T.card }}>
          <div style={{ fontWeight: 700 }}>{n}</div>
          <div style={{ fontSize: 13.5, color: open[i] ? T.slate : T.muted }}>{open[i] ? d : "What would it ask your class? Tap to check."}</div>
        </div>
      ))}
    </div>
  );
}

// ── Exercises ──
const XRAY = `import java.lang.reflect.Field;
import java.lang.reflect.Method;

class Student {
    private String name = "Asha";
    private int marks = 91;

    public void show() {
        System.out.println(name + " has " + marks);
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Student s = new Student();
        Class<?> c = s.getClass();
        System.out.println("Class: " + c.getSimpleName());
        System.out.println("Parent: " + c.getSuperclass().getSimpleName());
        for (Field f : c.getDeclaredFields()) {
            System.out.println("Field: " + f.getType().getSimpleName() + " " + f.getName());
        }
        Method m = c.getMethod("show");
        m.invoke(s);
    }
}`;

const TRACE = `class Animal {
    void speak() {
        System.out.println("...");
    }
}

class Dog extends Animal {
    void speak() {
        System.out.println("Bow");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        System.out.println(a.getClass().getSimpleName());
        System.out.println(a.getClass().getSuperclass().getSimpleName());
        System.out.println(a.getClass() == Animal.class);
        System.out.println(a.getClass() == Dog.class);
        System.out.println(Dog.class.getDeclaredMethods().length);
    }
}`;

const PIN_BUG = `import java.lang.reflect.Field;

class Locker {
    private int pin = 4321;
}

public class Main {
    public static void main(String[] args) throws Exception {
        Locker locker = new Locker();
        Field f = locker.getClass().getDeclaredField("pin");
        System.out.println("Found the field " + f.getName());
        System.out.println("Its value is " + f.get(locker));
    }
}`;
const PIN_FIX = PIN_BUG.replace(`        System.out.println("Its value`, `        f.setAccessible(true);
        System.out.println("Its value`);

const REMOTE = `import java.lang.reflect.Method;
import java.util.Scanner;

class Remote {
    public void play() {
        System.out.println("Playing the song");
    }

    public void stop() {
        System.out.println("Stopped");
    }

    public void next() {
        System.out.println("Next song");
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        Remote r = new Remote();
        System.out.print("Button: ");
        String button = sc.nextLine();
        try {
            Method m = r.getClass().getMethod(button);
            m.invoke(r);
        } catch (NoSuchMethodException e) {
            System.out.println("No button called " + button);
        }
    }
}`;
const REMOTE_START = REMOTE.replace(`            Method m = r.getClass().getMethod(button);
            m.invoke(r);
        } catch`, `            // find the method whose name is in button, and call it on r
            throw new NoSuchMethodException();
        } catch`);

export const EXERCISES = {
  xray: {
    id: "xray", kind: "type", title: "X-ray a Student",
    task: <><strong>The question:</strong> show the inside of any object without looking at its source code: the name of its class, its parent, the type and name of every field, and then call its method <code>show</code> by name.</>,
    show: XRAY, typeLines: [16, 17, 19, 22, 24], solution: XRAY,
    tests: [{ expect: "Class: Student\nParent: Object\nField: String name\nField: int marks\nAsha has 91" }],
    requires: [{ re: /getDeclaredFields\s*\(\s*\)/, msg: "Ask the class for its fields: c.getDeclaredFields()." }, { re: /getMethod\s*\(\s*"show"\s*\)/, msg: "Find the method by its name: c.getMethod(\"show\")." }],
    hints: ["Class<?> c = s.getClass();  then  System.out.println(\"Class: \" + c.getSimpleName());", "for (Field f : c.getDeclaredFields()) {", "Method m = c.getMethod(\"show\");  and line 24 is a closing }"],
  },
  traceClass: {
    id: "traceClass", kind: "predict", title: "Predict: what are you really?",
    task: <><strong>The question:</strong> the variable says Animal, the object is a Dog. What does the object's Class say? Give all five lines.</>,
    code: TRACE, solution: "Dog\nAnimal\nfalse\ntrue\n1",
    hints: ["getClass() looks at the object, not at the variable's type.", "getDeclaredMethods() counts only the methods written in Dog itself."],
  },
  fixPin: {
    id: "fixPin", kind: "fix", title: "Bug: the field is found but stays shut",
    task: <><strong>The question:</strong> a test program must read the locker's private pin and print <code>Its value is 4321</code>. It finds the field, then stops with IllegalAccessException. Add the one line that opens a private field.</>,
    starter: PIN_BUG, solution: PIN_FIX,
    tests: [{ expect: "Found the field pin\nIts value is 4321" }],
    requires: [{ re: /private\s+int\s+pin/, msg: "Leave pin private: open it with reflection." }, { re: /setAccessible\s*\(\s*true\s*\)/, msg: "Open the field with setAccessible(true)." }],
    hints: ["The field must be opened before get() is called.", "f.setAccessible(true);"],
  },
  remote: {
    id: "remote", kind: "make", title: "A remote with any buttons",
    task: <><strong>The question:</strong> the user types the name of a button (<code>play</code>, <code>stop</code> or <code>next</code>). Call the Remote method with that name, with no if and no switch, so that a new button needs no change in main. For a wrong name print <code>No button called ...</code></>,
    starter: REMOTE_START, solution: REMOTE,
    tests: [{ inputs: ["play"], expect: "Button: play\nPlaying the song" }, { hidden: true, inputs: ["next"], expect: "Button: next\nNext song", why: "Use the name the user typed." }, { hidden: true, inputs: ["dance"], expect: "Button: dance\nNo button called dance" }],
    requires: [{ re: /\.\s*invoke\s*\(/, msg: "Call the method with invoke." }],
    forbids: [{ re: /\bswitch\b|"(play|stop|next)"/, msg: "No if or switch on the names: let getMethod find the method." }],
    hints: ["Replace the comment and the throw line with two lines.", "Method m = r.getClass().getMethod(button);", "m.invoke(r);"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mirror", kicker: "JAVA LOOKS AT ITSELF", title: "Every class has a Class",
    blocks: [
      <P>When the JVM loads a class, it also makes one object that describes it: an object of the class called <code>Class</code>. Ask that object, and you learn the name, parent, fields and methods, while the program is running. This is <strong>reflection</strong>. Look at three classes in the mirror:</P>,
      <Mirror />,
      <P>There are three ways to reach the Class object:</P>,
      <ThreeWays />,
      <Note color={T.blue} icon="❓"><code>Class&lt;?&gt;</code> means "the Class of some type, I don't say which". The <code>&lt; &gt;</code> part is explained in Lesson 12.6.</Note>,
      <KeyIdea>Reflection = a running program examining its own classes. It starts from a Class object.</KeyIdea>,
    ],
  },
  {
    label: "Use It", kicker: "MAKE · CALL · OPEN", title: "From looking to doing",
    blocks: [
      <P>The package <code>java.lang.reflect</code> has a class for each part: <code>Field</code>, <code>Method</code>, <code>Constructor</code>. With them you can use a class whose name you only get while the program runs:</P>,
      <UseIt />,
      <KeyIdea>getDeclaredField, getMethod and getDeclaredConstructor find the part. get, invoke and newInstance use it.</KeyIdea>,
    ],
  },
  {
    label: "Who Needs It", kicker: "TOOLS THAT READ YOUR CODE", title: "For tools, not for everyday code",
    blocks: [
      <P>You know your own classes, so in your own programs you write <code>s.show()</code>. Reflection is for programs that must work with classes nobody had written yet:</P>,
      <Who />,
      <Note color={T.red} icon="⚠️">It has a price. A wrong method name is found by the compiler in <code>s.shwo()</code>, but only at run time in <code>getMethod("shwo")</code>. Calls are slower. And opening private fields breaks encapsulation (Lesson 8.4).</Note>,
      <KeyIdea>Use reflection when the class is not known until run time. Otherwise, a plain call is safer, faster and easier to read.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Look inside, then press a button",
    blocks: [
      <P>X-ray an object, open a private field, and build a remote control that works by name.</P>,
      E.xray,
      E.traceClass,
      E.fixPin,
      E.remote,
      <Note color={T.teal} icon="📋">Java does not promise the order in which <code>getDeclaredFields()</code> lists the fields. Usually it is the order in which you wrote them, as here.</Note>,
      <KeyIdea>The remote never names a button. Add a method to Remote and it works at once: that is what frameworks do with your classes.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What is reflection in Java?", options: ["Copying an object", "Examining and using classes while the program runs", "Overriding a method", "Compiling a class twice"], answer: 1, explain: "A program can ask a class for its fields, methods and constructors at run time." },
  { q: "Animal a = new Dog(); What does a.getClass().getSimpleName() give?", options: ["\"Animal\"", "\"Object\"", "\"a\"", "\"Dog\""], answer: 3, explain: "getClass() describes the real object, not the variable's type." },
  { q: "f.get(obj) on a private field throws IllegalAccessException. What must come first?", options: ["f.setAccessible(true)", "f.setPublic()", "new Field()", "obj.open()"], answer: 0, explain: "setAccessible(true) opens the private member for this Field object." },
  { q: "Which is a disadvantage of reflection?", options: ["It works only on public classes", "It needs a Scanner", "Mistakes in names show up only at run time", "It cannot call methods"], answer: 2, explain: "The compiler can't check a method name that is only a String." },
];

export default function Unit12_4(props) {
  return (
    <LessonShell {...props} unitId="Unit12_4" crumb="MODULE 12 › LESSON 12.4" title="Java in the Mirror: Reflection"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 12.5 — Serialization", text: "Freeze a whole object into a file with one call, and bring it back to life in another program." }} />
  );
}
