import { useState } from "react";
import LessonShell from "../kit/Lesson.jsx";
import { T, CODE_FONT } from "../kit/theme.js";
import { pill, say, Slider, Table } from "../kit/lessonBits.jsx";
import { p, idea, note, term, field, Cells, Compare } from "../kit/traceBits.jsx";

// ── Try it: one name, three containers ──
const START = ["Ravi", "Asha", "Ravi"];
function ThreeContainers() {
  const [log, setLog] = useState(START);
  const [name, setName] = useState("Meena");
  const uniq = [...new Set(log)];
  const last = log[log.length - 1], again = log.indexOf(last) !== log.length - 1;
  const add = () => { const x = name.trim(); if (x && log.length < 14) setLog([...log, x]); };
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        <input aria-label="A name" value={name} maxLength={12} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} style={{ ...field, width: 130 }} />
        <button onClick={add} style={{ ...pill(true, T.green), fontFamily: CODE_FONT }}>add(name)</button>
        {["Asha", "Ravi", "Zoya"].map((x) => <button key={x} onClick={() => setName(x)} style={pill(name === x, T.blue)}>{x}</button>)}
        <button onClick={() => setLog(START)} style={pill(false)}>Reset</button>
      </div>
      <Cells label="ArrayList: everything, in the order it came" items={log} hot={[log.length - 1]} />
      <Cells label="LinkedHashSet: each name once, in the order it came" items={uniq} hot={[uniq.indexOf(last)]} col={T.purple} />
      <Cells label="TreeSet: each name once, sorted" items={[...uniq].sort()} hot={[[...uniq].sort().indexOf(last)]} col={T.green} />
      <div style={term(again)}>{`set.add("${last}") gives ${!again}${again ? "   (an equal one was already in it)" : "   (it was new)"}`}</div>
      <div style={say}>A plain <code>HashSet</code> holds the same names as the LinkedHashSet, but in no order you can count on.</div>
    </div>
  );
}

// ── TreeSet neighbours ──
const SEATS = [10, 20, 30, 40];
function Neighbours() {
  const [x, setX] = useState(25);
  const f = (list) => (list.length ? list[0] : null);
  const down = [...SEATS].reverse();
  const R = [["lower", f(down.filter((s) => s < x)), "smaller than"], ["floor", f(down.filter((s) => s <= x)), "smaller than or equal to"], ["ceiling", f(SEATS.filter((s) => s >= x)), "larger than or equal to"], ["higher", f(SEATS.filter((s) => s > x)), "larger than"]];
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <Cells label="TreeSet<Integer> t" items={SEATS} col={T.green} />
      <Slider label="x" value={x} min={5} max={45} step={5} onChange={setX} />
      <Table head={["Call", "Answer", "In words"]} rows={R.map(([m, v, w]) => [`t.${m}(${x})`, String(v), `the nearest item ${w} ${x}${v === null ? ": there is none, so null" : ""}`])} />
    </div>
  );
}

const GATE = `import java.util.HashSet;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        String[] visits = {"Ravi", "Asha", "Ravi", "Meena", "Asha"};
        Set<String> seen = new HashSet<>();
        for (String v : visits) {
            if (!seen.add(v)) {
                System.out.println(v + " came again");
            }
        }
        System.out.println("Different people: " + seen.size());

        TreeSet<String> sorted = new TreeSet<>(seen);
        System.out.println(sorted);
        System.out.println("First in the list: " + sorted.first());
    }
}`;

const TRACE = `import java.util.List;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        TreeSet<Integer> t = new TreeSet<>(List.of(40, 10, 30));
        System.out.println(t.add(20) + " " + t.add(10));
        System.out.println(t);
        System.out.println(t.first() + " " + t.last());
        System.out.println(t.higher(20) + " " + t.lower(10));
        System.out.println(t.headSet(30));
    }
}`;

const ROLL_BUG = `import java.util.HashSet;
import java.util.Set;

class Student {
    int roll;
    String name;

    Student(int roll, String name) {
        this.roll = roll;
        this.name = name;
    }

    public boolean equals(Object other) {
        Student s = (Student) other;
        return roll == s.roll;
    }
}

public class Main {
    public static void main(String[] args) {
        Set<Student> present = new HashSet<>();
        present.add(new Student(7, "Asha"));
        present.add(new Student(12, "Ravi"));
        present.add(new Student(7, "Asha"));
        System.out.println("Present: " + present.size());
    }
}`;
const ROLL_OK = ROLL_BUG.replace(`        return roll == s.roll;
    }
`, `        return roll == s.roll;
    }

    public int hashCode() {
        return roll;
    }
`);

const CLUBS = `import java.util.Scanner;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    static Set<String> read(Scanner sc) {
        Set<String> names = new TreeSet<>();
        for (String s : sc.nextLine().split(" ")) {
            names.add(s);
        }
        return names;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Music: ");
        Set<String> music = read(sc);
        System.out.print("Chess: ");
        Set<String> chess = read(sc);

        Set<String> both = new TreeSet<>(music);
        both.retainAll(chess);
        Set<String> all = new TreeSet<>(music);
        all.addAll(chess);
        Set<String> onlyMusic = new TreeSet<>(music);
        onlyMusic.removeAll(chess);

        System.out.println("Both: " + both);
        System.out.println("All: " + all);
        System.out.println("Only music: " + onlyMusic);
    }
}`;
const CLUBS_START = CLUBS.replace(`        both.retainAll(chess);
`, `        // keep only the names that are in chess too
`).replace(`        all.addAll(chess);
`, `        // add everybody from chess
`).replace(`        onlyMusic.removeAll(chess);
`, `        // take out everybody who plays chess
`);

export const EXERCISES = {
  gate: {
    id: "gate", kind: "type", title: "Who came again?",
    task: <><strong>The question:</strong> the gate register has five entries, but some people came twice. Who came again, how many different people came, and what is the list in alphabetical order?</>,
    show: GATE, typeLines: [6, 8, 10, 16, 18], solution: GATE,
    tests: [{ expect: "Ravi came again\nAsha came again\nDifferent people: 3\n[Asha, Meena, Ravi]\nFirst in the list: Asha" }],
    requires: [{ re: /new\s+HashSet\s*</, msg: "Keep the names you have seen in a HashSet." }, { re: /new\s+TreeSet\s*</, msg: "Sort them with a TreeSet." }],
    hints: ["Set<String> seen = new HashSet<>();", "seen.add(v) gives false when v is already in the set:  if (!seen.add(v)) {", "new TreeSet<>(seen) takes all the names over and keeps them sorted."],
  },
  treeTrace: {
    id: "treeTrace", kind: "predict", title: "Predict: a set that sorts itself",
    task: <><strong>The question:</strong> a TreeSet starts with 40, 10 and 30. Two numbers are added, then it is asked for its ends and for some neighbours. What are the five lines?</>,
    code: TRACE, solution: "true false\n[10, 20, 30, 40]\n10 40\n30 null\n[10, 20]",
    hints: ["add gives true for a new item and false for one that is already there.", "higher(20) is the next larger item. Nothing is lower than 10, so the answer is null.", "headSet(30) holds everything smaller than 30."],
  },
  fixTwins: {
    id: "fixTwins", kind: "fix", title: "Bug: Asha is counted twice",
    task: <><strong>The question:</strong> how many different students are present? Two entries have roll number 7, so the answer is <code>Present: 2</code>. The program prints 3, although <code>equals</code> is right. A HashSet looks at <code>hashCode()</code> first. Add the missing method.</>,
    starter: ROLL_BUG, solution: ROLL_OK,
    tests: [{ expect: "Present: 2" }],
    requires: [{ re: /public\s+int\s+hashCode\s*\(\s*\)/, msg: "Write the method public int hashCode()." }, { re: /new\s+HashSet\s*</, msg: "Keep the HashSet." }],
    hints: ["Equal students must give the same number (Lesson 10.7).", "Two students are equal when their rolls are equal, so the roll itself is a good number.", "public int hashCode() { return roll; }"],
  },
  clubs: {
    id: "clubs", kind: "make", title: "Make: two clubs",
    task: <><strong>The question:</strong> who is in both clubs, who is in at least one, and who is only in the music club? The first line you type holds the music club, the second the chess club. When you run it, type <code>Asha Ravi Meena</code>, then <code>Ravi Kiran</code>. The three missing lines are the set operations from mathematics.</>,
    starter: CLUBS_START, solution: CLUBS,
    tests: [
      { inputs: ["Asha Ravi Meena", "Ravi Kiran"], expect: "Music: Asha Ravi Meena\nChess: Ravi Kiran\nBoth: [Ravi]\nAll: [Asha, Kiran, Meena, Ravi]\nOnly music: [Asha, Meena]" },
      { inputs: ["Nila Om", "Om Nila Zoya"], expect: "Music: Nila Om\nChess: Om Nila Zoya\nBoth: [Nila, Om]\nAll: [Nila, Om, Zoya]\nOnly music: []", hidden: true, why: "Here everybody in music also plays chess." },
    ],
    hints: ["retainAll keeps what the two sets share: the intersection.", "addAll joins them: the union.", "removeAll takes the second away from the first: the difference."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "EACH ONE ONCE", title: "How many different people came?",
    blocks: [
      p("A list writes down everything, duplicates included. Often you want each thing only once: the different words in a text, the roll numbers present, the emails you have already answered. A **set** does exactly that. Add some names twice:"),
      <ThreeContainers />,
      note("🪑", T.orange, "A set has **no index**. There is no `get(0)`. You ask it only one kind of question: is this in you? To see everything, use a for-each loop."),
      idea("A set never holds two equal items. `add` gives `true` if the item was new and `false` if it was there already."),
    ],
  },
  {
    label: "Hash or Tree", kicker: "FAST OR SORTED", title: "HashSet, LinkedHashSet, TreeSet",
    blocks: [
      p("All three sign the contract `Set`. They differ in the order in which they give the items back:"),
      <Table head={["Class", "Order", "Choose it when"]} rows={[
        ["HashSet", "none you can count on", "you only ask \"is it there?\" It is the fastest."],
        ["LinkedHashSet", "the order in which they came", "you want no duplicates but the same order"],
        ["TreeSet", "sorted, always", "you want them in order, or want neighbours"],
      ]} />,
      p("Because a TreeSet is sorted, it can answer questions about neighbours. Which free seat comes just after seat 25?"),
      <Neighbours />,
      idea("Is it there? HashSet. In which order? TreeSet."),
    ],
  },
  {
    label: "Equal to a Set", kicker: "THE HASHCODE TRAP", title: "When a HashSet can't see that two are equal",
    blocks: [
      p("Lesson 10.7 gave you the rule: if two objects are equal, their hash codes must be equal. Here is what happens when you forget it. A HashSet has many buckets, and `hashCode()` says which bucket to look in:"),
      <Compare options={[
        { label: "equals only", err: true, code: `present.add(new Student(7, "Asha"));   // hashCode 1829164700, bucket 10
present.add(new Student(7, "Asha"));   // hashCode 2018699554, bucket 0`, out: "size: 2", say: "The second Asha is looked for in another bucket. It is empty, so equals is never even asked. Now there are two." },
        { label: "equals and hashCode", code: `present.add(new Student(7, "Asha"));   // hashCode 7, bucket 7
present.add(new Student(7, "Asha"));   // hashCode 7, bucket 7`, out: "size: 1", say: "Same bucket. There equals finds the first Asha, and the second one is refused." },
      ]} />,
      note("🌳", T.purple, "A `TreeSet` doesn't use hashCode at all. It compares, so its items must be comparable (Lesson 14.6). Strings and numbers already are."),
      idea("Your own class in a HashSet needs **both**: `equals` and `hashCode`."),
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Gates, twins and clubs",
    blocks: [
      p("Catch the people who came twice, trace a TreeSet, cure a set that counts twins, and compare two clubs."),
      E.gate,
      E.treeTrace,
      E.fixTwins,
      E.clubs,
      idea("Next, Lesson 14.3: a set answers \"is it there?\" A map also tells you what belongs to it."),
    ],
  },
];

const quiz = [
  { q: "What does set.add(\"Ravi\") give when Ravi is already in the set?", options: ["An exception", "false", "true", "null"], answer: 1, explain: "The set stays as it was, and add tells you so with false." },
  { q: "You want the different words of a text in alphabetical order. Which one?", options: ["ArrayList", "HashSet", "LinkedHashSet", "TreeSet"], answer: 3, explain: "No duplicates and always sorted." },
  { q: "Two equal Student objects both get into a HashSet. What is most likely missing?", options: ["hashCode()", "toString()", "compareTo()", "a constructor"], answer: 0, explain: "Without it, equal students land in different buckets and never meet." },
  { q: "a is {1, 2, 3} and b is {2, 3, 4}. After a.retainAll(b); a is…", options: ["{1}", "{1, 2, 3, 4}", "{2, 3}", "{4}"], answer: 2, explain: "retainAll keeps only what both have: the intersection." },
];

export default function Unit14_2(props) {
  return (
    <LessonShell {...props} unitId="Unit14_2" crumb="MODULE 14 › LESSON 14.2" title="No Duplicates: HashSet and TreeSet"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 14.3: Look It Up by Name, HashMap and TreeMap", text: "Give it \"tea\", get 15. The container that every real program uses." }} />
  );
}
