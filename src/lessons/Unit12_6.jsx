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

// ── Before and after ──
function BeforeAfter() {
  const [g, setG] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setG(false)} style={pill(!g, T.red)}>before 2004: no type</button>
        <button onClick={() => setG(true)} style={pill(g, T.green)}>with generics</button>
      </div>
      <div style={pre}>{g ? `ArrayList<String> names = new ArrayList<>();
names.add("Asha");
names.add(42);                      // the compiler stops you HERE
String s = names.get(0);            // no cast needed` : `ArrayList names = new ArrayList();   // a list of anything
names.add("Asha");
names.add(42);                      // nobody complains
String s = (String) names.get(1);   // crashes HERE, perhaps weeks later`}</div>
      <div style={term(true)}>{g ? "error: 42 is an int, and this list takes only String" : "Exception in thread \"main\" java.lang.ClassCastException"}</div>
      <div style={{ fontSize: 14, color: g ? T.green : T.red, marginTop: 6 }}>{g ? "The mistake is found while you type, at the line that made it. The user never sees it." : "The program compiles, runs, and fails far from the real mistake: the line that added 42."}</div>
    </div>
  );
}

// ── The Box machine: T is filled in ──
const TYPES = {
  T: { put: "?", ok: null },
  String: { put: "\"pen\"", bad: "42" },
  Integer: { put: "42", bad: "\"pen\"" },
  Student: { put: "new Student(\"Asha\")", bad: "\"Asha\"" },
};
function BoxMachine() {
  const [t, setT] = useState("T");
  const Ty = <strong style={{ color: t === "T" ? T.purple : T.green, background: tint(t === "T" ? T.purple : T.green, "18"), borderRadius: 4, padding: "0 3px" }}>{t}</strong>;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{Object.keys(TYPES).map((k) => <button key={k} onClick={() => setT(k)} style={{ ...pill(t === k, k === "T" ? T.purple : T.green), fontFamily: CODE_FONT }}>{k === "T" ? "class Box<T>" : `Box<${k}>`}</button>)}</div>
      <div style={pre}>
        <div>class Box{t === "T" ? "<T>" : ""} {"{"}</div>
        <div>{"    private "}{Ty}{" item;"}</div>
        <div>{"    void put("}{Ty}{" item) { this.item = item; }"}</div>
        <div>{"    "}{Ty}{" get() { return item; }"}</div>
        <div>{"}"}</div>
      </div>
      {t === "T" ? <div style={{ fontSize: 14, color: T.purple }}>T is a blank to be filled in: a <strong>type parameter</strong>. The class is written once. Choose a type to see how the compiler reads it.</div> : (
        <>
          <div style={pre}>{`Box<${t}> b = new Box<>();
b.put(${TYPES[t].put});    // fine
b.put(${TYPES[t].bad});    // compile error
${t} x = b.get();    // no cast`}</div>
          <div style={{ fontSize: 14, color: T.green }}>Every T is now {t}. Same class, but this box takes nothing else.</div>
        </>
      )}
    </div>
  );
}

// ── Bounded types ──
const TRY = [
  { a: "Integer[] {4, 9, 2}", ok: true, r: "9", why: "Integer implements Comparable<Integer>, so compareTo exists." },
  { a: "String[] {\"pen\", \"ink\"}", ok: true, r: "pen", why: "String implements Comparable<String>: later in the dictionary is larger." },
  { a: "Student[] {asha, ravi}", ok: false, r: "compile error: Student is not Comparable", why: "Which student is larger? Java can't know until Student implements Comparable<Student>." },
];
function Bounded() {
  const [b, setB] = useState(true);
  const [k, setK] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setB(false)} style={{ ...pill(!b, T.red), fontFamily: CODE_FONT }}>{"<T>"}</button>
        <button onClick={() => setB(true)} style={{ ...pill(b, T.green), fontFamily: CODE_FONT }}>{"<T extends Comparable<T>>"}</button>
      </div>
      <div style={pre}>{`static ${b ? "<T extends Comparable<T>>" : "<T>"} T largest(T[] items) {
    T best = items[0];
    for (T x : items) {
        if (x.compareTo(best) > 0) {${b ? "" : "      // compile error: T has no compareTo"}
            best = x;
        }
    }
    return best;
}`}</div>
      {b ? (
        <>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{TRY.map((x, i) => <button key={x.a} onClick={() => setK(i)} style={{ ...pill(k === i, T.blue), fontFamily: CODE_FONT, fontSize: 12.5 }}>{x.a}</button>)}</div>
          <div style={{ ...term(!TRY[k].ok), marginTop: 8 }}>{TRY[k].r}</div>
          <div style={{ fontSize: 14, color: T.slate, marginTop: 6 }}>{TRY[k].why}</div>
        </>
      ) : <div style={{ fontSize: 14, color: T.red }}>T could be any class at all, and not every class can be compared. So the compiler refuses compareTo.</div>}
    </div>
  );
}

// ── Exercises ──
const PAIR = `class Pair<K, V> {
    private K key;
    private V value;

    Pair(K key, V value) {
        this.key = key;
        this.value = value;
    }

    K getKey() {
        return key;
    }

    V getValue() {
        return value;
    }
}

public class Main {
    static <T> void printAll(T[] items) {
        for (T x : items) {
            System.out.print(x + " ");
        }
        System.out.println();
    }

    public static void main(String[] args) {
        Pair<String, Integer> mark = new Pair<>("Asha", 91);
        Pair<Integer, String> seat = new Pair<>(12, "Window");
        int more = mark.getValue() + 5;
        System.out.println(mark.getKey() + " gets " + more);
        System.out.println(seat.getKey() + " is " + seat.getValue().toUpperCase());
        printAll(new String[] {"pen", "ink"});
        printAll(new Integer[] {4, 9, 2});
    }
}`;

const RAW_BUG = `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList prices = new ArrayList();
        prices.add(120);
        prices.add("80");
        prices.add(50);

        int total = 0;
        for (Object p : prices) {
            total = total + (Integer) p;
        }
        System.out.println("Total: " + total);
    }
}`;
const RAW_FIX = `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> prices = new ArrayList<>();
        prices.add(120);
        prices.add(80);
        prices.add(50);

        int total = 0;
        for (int p : prices) {
            total = total + p;
        }
        System.out.println("Total: " + total);
    }
}`;

const BOX = `class Box<T> {
    private T item;

    void put(T item) {
        this.item = item;
    }

    T get() {
        return item;
    }
}

public class Main {
    public static void main(String[] args) {
        Box<String> name = new Box<>();
        name.put("Asha");
        System.out.println(name.get().length());

        Box<Integer> mark = new Box<>();
        mark.put(91);
        System.out.println(mark.get() + 4);
    }
}`;
const BOX_START = BOX.replace("class Box<T> {", "class Box {").replace("private T item;", "private String item;").replace("void put(T item)", "void put(String item)").replace("    T get()", "    String get()");

const LARGEST = `public class Main {
    static <T extends Comparable<T>> T largest(T[] items) {
        T best = items[0];
        for (T x : items) {
            if (x.compareTo(best) > 0) {
                best = x;
            }
        }
        return best;
    }

    public static void main(String[] args) {
        Integer[] marks = {78, 91, 86};
        String[] names = {"Ravi", "Asha", "Meena"};
        Double[] heights = {1.52, 1.7, 1.61};
        System.out.println(largest(marks));
        System.out.println(largest(names));
        System.out.println(largest(heights));
    }
}`;
const LARGEST_START = LARGEST.replace(`    static <T extends Comparable<T>> T largest(T[] items) {
        T best = items[0];
        for (T x : items) {
            if (x.compareTo(best) > 0) {
                best = x;
            }
        }
        return best;
    }`, `    // write the generic method largest here
`);

export const EXERCISES = {
  pair: {
    id: "pair", kind: "type", title: "A pair of anything",
    task: <><strong>The question:</strong> keep two values of any two types together in one class, such as a name with a mark, or a seat number with a place. Then print an array of any type with one single method.</>,
    show: PAIR, typeLines: [1, 5, 14, 20, 27, 28], solution: PAIR,
    tests: [{ expect: "Asha gets 96\n12 is WINDOW\npen ink\n4 9 2" }],
    requires: [{ re: /class\s+Pair\s*<\s*K\s*,\s*V\s*>/, msg: "Pair has two type parameters: class Pair<K, V>." }],
    hints: ["class Pair<K, V> {  and  Pair(K key, V value) {  and  V getValue() {", "static <T> void printAll(T[] items) {   the <T> stands before the return type.", "Line 27 is the main method line, and line 28 is:  Pair<String, Integer> mark = new Pair<>(\"Asha\", 91);"],
  },
  fixRaw: {
    id: "fixRaw", kind: "fix", title: "Bug: one price is a text",
    task: <><strong>The question:</strong> add up three prices: 120, 80 and 50, total 250. The program compiles, then crashes with ClassCastException. Make the list an <code>ArrayList&lt;Integer&gt;</code>, let the compiler show you the wrong line, and correct it.</>,
    starter: RAW_BUG, solution: RAW_FIX,
    tests: [{ expect: "Total: 250" }],
    requires: [{ re: /ArrayList\s*<\s*Integer\s*>/, msg: "Give the list a type: ArrayList<Integer>." }],
    hints: ["ArrayList<Integer> prices = new ArrayList<>();  Now press Run and read the error.", "\"80\" is a String. The price is the number 80."],
  },
  boxAny: {
    id: "boxAny", kind: "modify", title: "From a String box to a box for any type",
    task: <><strong>The question:</strong> this Box holds only a String, but main needs a box for a name and a box for a mark. Turn Box into a generic class, without writing a second class. It must print 4, then 95.</>,
    starter: BOX_START, solution: BOX,
    tests: [{ expect: "4\n95" }],
    requires: [{ re: /class\s+Box\s*<\s*[A-Z]\w*\s*>/, msg: "Give Box a type parameter: class Box<T>." }],
    forbids: [{ re: /\bObject\b/, msg: "Use the type parameter T, not Object." }],
    hints: ["class Box<T> {", "Inside Box, every String becomes T: the field, the parameter of put, and the return type of get."],
  },
  largest: {
    id: "largest", kind: "make", title: "The largest of anything",
    task: <><strong>The question:</strong> write one method <code>largest</code> that finds the largest item in an array of whole numbers, of names, or of decimals. main already calls it for all three.</>,
    starter: LARGEST_START, solution: LARGEST,
    tests: [{ expect: "91\nRavi\n1.7" }],
    requires: [{ re: /<\s*T\s+extends\s+Comparable\b/, msg: "Items must be comparable: <T extends Comparable<T>>." }, { re: /\.\s*compareTo\s*\(/, msg: "Compare two items with compareTo." }],
    hints: ["static <T extends Comparable<T>> T largest(T[] items) {", "Start with T best = items[0]; then look at every item.", "x.compareTo(best) > 0 means x is larger than best."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "BEFORE AND AFTER", title: "Why ArrayList has < >",
    blocks: [
      <P>You have written <code>ArrayList&lt;String&gt;</code> since the Toolkit. Until 2004 Java had only <code>ArrayList</code>, a list of Objects. See what could go wrong:</P>,
      <BeforeAfter />,
      <P><strong>Generics</strong> let a class or a method take a <em>type</em> as a parameter, in the way a method takes a value.</P>,
      <KeyIdea>Generics move a mistake from run time to compile time, and make the casts disappear.</KeyIdea>,
    ],
  },
  {
    label: "Your Own Box", kicker: "CLASS BOX<T>", title: "Write the class once, choose the type later",
    blocks: [
      <P>A box for a String, a box for an Integer, a box for a Student: three classes with the same code? Write one class with a blank in it:</P>,
      <BoxMachine />,
      <Note color={T.blue} icon="🔤">By habit the names are single capital letters: T for type, E for element, K and V for key and value. A class can have two: <code>{"class Pair<K, V>"}</code>.</Note>,
      <Note color={T.orange} icon="📦">Only classes fit into <code>&lt; &gt;</code>. For numbers use the wrapper class: <code>Box&lt;Integer&gt;</code>, never <code>Box&lt;int&gt;</code> (Lesson TK.1).</Note>,
      <KeyIdea>class Box&lt;T&gt;: T stands for a type. Box&lt;String&gt; fills it in, and the compiler checks every use.</KeyIdea>,
    ],
  },
  {
    label: "Generic Methods", kicker: "<T> BEFORE THE RETURN TYPE", title: "One method for every type, with a condition",
    blocks: [
      <P>A single method can be generic too. Put <code>&lt;T&gt;</code> before its return type. You don't say the type when you call it; Java works it out from the argument.</P>,
      <div style={pre}>{`static <T> void printAll(T[] items) { ... }

printAll(new String[] {"pen", "ink"});    // T is String
printAll(new Integer[] {4, 9, 2});        // T is Integer`}</div>,
      <P>Sometimes not every type will do. To find the largest item, the items must be comparable. A <strong>bounded type</strong> says so:</P>,
      <Bounded />,
      <Note color={T.teal} icon="❔">When you don't care about the type, write a <code>?</code>. <code>ArrayList&lt;?&gt;</code> is a list of something; <code>ArrayList&lt;? extends Number&gt;</code> is a list of Integers, or Doubles, or any other Number.</Note>,
      <KeyIdea>&lt;T&gt; = any class. &lt;T extends Comparable&lt;T&gt;&gt; = any class whose objects can be compared.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "One class, any type",
    blocks: [
      <P>A pair, a list that let in the wrong thing, a box to open up, and a method that finds the largest of anything.</P>,
      E.pair,
      E.fixRaw,
      E.boxAny,
      E.largest,
      <KeyIdea>If you are about to copy a class only to change a type in it, make it generic instead.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What is the main benefit of generics?", options: ["Programs use less memory", "Type mistakes are caught by the compiler", "Loops run faster", "Classes can have two parents"], answer: 1, explain: "The compiler checks the types, so there are no surprise ClassCastExceptions and no casts." },
  { q: "Which line compiles?", options: ["Box<int> b = new Box<>();", "Box b<String> = new Box();", "<String>Box b = new Box<>();", "Box<Integer> b = new Box<>();"], answer: 3, explain: "The type goes after the class name, and it must be a class: Integer, not int." },
  { q: "Where does <T> stand in a generic method?", options: ["Before the return type", "After the method's name", "Inside the ( )", "After the {"], answer: 0, explain: "static <T> void printAll(T[] items)" },
  { q: "What does <T extends Comparable<T>> demand?", options: ["T is a number", "T has a subclass", "T's objects can be compared with compareTo", "T is Serializable"], answer: 2, explain: "It is a bounded type: only classes that implement Comparable are allowed." },
];

export default function Unit12_6(props) {
  return (
    <LessonShell {...props} unitId="Unit12_6" crumb="MODULE 12 › LESSON 12.6" title="One Class, Any Type: Generics"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 12.7 — Capstone: The Register That Remembers", text: "Files, cloning, reflection, serialization and generics in one program: a class register that is still there tomorrow." }} />
  );
}
