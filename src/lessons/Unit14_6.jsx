import { useState } from "react";
import LessonShell from "../kit/Lesson.jsx";
import { T } from "../kit/theme.js";
import { pill, pre, say, Table } from "../kit/lessonBits.jsx";
import { p, idea, note, Cells, Compare, SortIt } from "../kit/traceBits.jsx";

// ── One class, many orders ──
const CLASS = [{ n: "Ravi", r: 12, m: 64 }, { n: "Asha", r: 31, m: 91 }, { n: "Meena", r: 7, m: 64 }, { n: "Kiran", r: 20, m: 78 }];
const ORDERS = {
  roll: { t: "by roll", f: (a, b) => a.r - b.r, c: "return Integer.compare(a.roll, b.roll);" },
  name: { t: "by name", f: (a, b) => (a.n < b.n ? -1 : 1), c: "return a.name.compareTo(b.name);" },
  up: { t: "marks, lowest first", f: (a, b) => a.m - b.m, c: "return Integer.compare(a.marks, b.marks);" },
  down: { t: "marks, highest first", f: (a, b) => b.m - a.m, c: "return Integer.compare(b.marks, a.marks);   // a and b swapped" },
  tie: { t: "marks, then name", f: (a, b) => b.m - a.m || (a.n < b.n ? -1 : 1), c: "if (a.marks != b.marks) {\n    return Integer.compare(b.marks, a.marks);\n}\nreturn a.name.compareTo(b.name);" },
};
function Orders() {
  const [k, setK] = useState("roll");
  const list = [...CLASS].sort(ORDERS[k].f);
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{Object.entries(ORDERS).map(([x, o]) => <button key={x} onClick={() => setK(x)} style={pill(k === x, T.blue)}>{o.t}</button>)}</div>
      <div style={pre}>{ORDERS[k].c}</div>
      <Cells items={list.map((s) => `${s.r} ${s.n} ${s.m}`)} col={T.green} />
      <div style={say}>{k === "up" || k === "down" ? "Ravi and Meena both have 64. For this rule they are equal, so they stay in the order they had before." : k === "tie" ? "Ravi and Meena have the same marks, so the second rule decides: Meena comes before Ravi." : "Each student is shown as roll, name, marks."}</div>
    </div>
  );
}

const RANK = `import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

class Student implements Comparable<Student> {
    int roll;
    String name;
    int marks;

    Student(int roll, String name, int marks) {
        this.roll = roll;
        this.name = name;
        this.marks = marks;
    }

    public int compareTo(Student other) {
        return Integer.compare(roll, other.roll);
    }

    public String toString() {
        return name + " " + marks;
    }
}

class ByMarks implements Comparator<Student> {
    public int compare(Student a, Student b) {
        return Integer.compare(b.marks, a.marks);
    }
}

public class Main {
    public static void main(String[] args) {
        List<Student> list = new ArrayList<>();
        list.add(new Student(12, "Ravi", 64));
        list.add(new Student(31, "Asha", 91));
        list.add(new Student(7, "Meena", 78));

        Collections.sort(list);
        System.out.println("By roll: " + list);
        list.sort(new ByMarks());
        System.out.println("By marks: " + list);
        System.out.println("Topper: " + list.get(0));
    }
}`;

const TRACE = `import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

class ByLength implements Comparator<String> {
    public int compare(String a, String b) {
        return Integer.compare(a.length(), b.length());
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(Integer.compare(3, 8) + " " + Integer.compare(8, 8));
        List<String> w = new ArrayList<>(List.of("mango", "fig", "banana", "kiwi", "apple"));
        w.sort(null);
        System.out.println(w);
        w.sort(new ByLength());
        System.out.println(w);
        w.sort(new ByLength().reversed());
        System.out.println(w);
    }
}`;

const LOST_BUG = `import java.util.Comparator;
import java.util.TreeSet;

class Runner {
    String name;
    int seconds;

    Runner(String name, int seconds) {
        this.name = name;
        this.seconds = seconds;
    }

    public String toString() {
        return name + " " + seconds;
    }
}

class ByTime implements Comparator<Runner> {
    public int compare(Runner a, Runner b) {
        return Integer.compare(a.seconds, b.seconds);
    }
}

public class Main {
    public static void main(String[] args) {
        TreeSet<Runner> race = new TreeSet<>(new ByTime());
        race.add(new Runner("Ravi", 14));
        race.add(new Runner("Meena", 12));
        race.add(new Runner("Asha", 14));
        System.out.println("Finished: " + race.size());
        System.out.println(race);
    }
}`;
const LOST_OK = LOST_BUG.replace(`        return Integer.compare(a.seconds, b.seconds);
`, `        if (a.seconds != b.seconds) {
            return Integer.compare(a.seconds, b.seconds);
        }
        return a.name.compareTo(b.name);
`);

const BOARD = `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Scanner;

class Team implements Comparable<Team> {
    String name;
    int points;
    int runs;

    Team(String name, int points, int runs) {
        this.name = name;
        this.points = points;
        this.runs = runs;
    }

    public int compareTo(Team other) {
        if (points != other.points) {
            return Integer.compare(other.points, points);
        }
        if (runs != other.runs) {
            return Integer.compare(other.runs, runs);
        }
        return name.compareTo(other.name);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<Team> table = new ArrayList<>();
        System.out.print("How many teams? ");
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.print("Team: ");
            table.add(new Team(sc.next(), sc.nextInt(), sc.nextInt()));
        }
        Collections.sort(table);
        int place = 1;
        for (Team t : table) {
            System.out.println(place + ". " + t.name + " " + t.points + " " + t.runs);
            place++;
        }
    }
}`;
const BOARD_START = BOARD.replace(`        if (points != other.points) {
            return Integer.compare(other.points, points);
        }
        if (runs != other.runs) {
            return Integer.compare(other.runs, runs);
        }
        return name.compareTo(other.name);
`, `        return 0;   // points, then runs, then name
`);

export const EXERCISES = {
  rank: {
    id: "rank", kind: "type", title: "By roll, and by marks",
    task: <><strong>The question:</strong> print the class in roll number order for the register, then with the highest marks first for the notice board. Roll number is the natural order, so the class Student knows it itself. The order by marks is an extra class.</>,
    show: RANK, typeLines: [6, 17, 18, 26, 28, 41], solution: RANK,
    tests: [{ expect: "By roll: [Meena 78, Ravi 64, Asha 91]\nBy marks: [Asha 91, Meena 78, Ravi 64]\nTopper: Asha 91" }],
    requires: [{ re: /implements\s+Comparable\s*<\s*Student\s*>/, msg: "Student has a natural order: implements Comparable<Student>." }, { re: /implements\s+Comparator\s*<\s*Student\s*>/, msg: "ByMarks is an extra order: implements Comparator<Student>." }],
    hints: ["compareTo has ONE parameter, because it compares this object with another: public int compareTo(Student other) {", "Lowest first: Integer.compare(roll, other.roll). Highest first: swap them, as in Integer.compare(b.marks, a.marks).", "list.sort(new ByMarks());  hands the extra order to the list."],
  },
  orderTrace: {
    id: "orderTrace", kind: "predict", title: "Predict: words in three orders",
    task: <><strong>The question:</strong> five fruits are sorted by the alphabet, then by length, then by length turned round. Fruits of the same length stay in the order they had. What are the four lines?</>,
    code: TRACE, solution: "-1 0\n[apple, banana, fig, kiwi, mango]\n[fig, kiwi, apple, mango, banana]\n[banana, apple, mango, kiwi, fig]",
    hints: ["Integer.compare gives -1, 0 or 1: smaller, equal, larger.", "sort(null) means the natural order. For Strings that is the alphabet.", "apple and mango both have 5 letters. apple stood first, so it stays first, both times."],
  },
  fixRace: {
    id: "fixRace", kind: "fix", title: "Bug: the runner who vanished",
    task: <><strong>The question:</strong> three runners finished, so all three must be in the result, the fastest first. Asha and Ravi both needed 14 seconds. For the TreeSet, 0 means "the same item", so it throws one of them away. When the time is equal, let the name decide.</>,
    starter: LOST_BUG, solution: LOST_OK,
    tests: [{ expect: "Finished: 3\n[Meena 12, Asha 14, Ravi 14]" }],
    requires: [{ re: /TreeSet\s*</, msg: "Keep the TreeSet and repair the order." }],
    hints: ["The comparator may give 0 only if the two really are the same runner.", "First compare the seconds. If they differ, that is the answer.", "Otherwise: return a.name.compareTo(b.name);"],
  },
  board: {
    id: "board", kind: "make", title: "Make: the points table",
    task: <><strong>The question:</strong> put the cricket teams in the right order. More points come first. With equal points, more runs come first. If those are equal too, the alphabet decides. When you run it, type <code>3</code>, then <code>Lions 6 410</code>, <code>Tigers 8 390</code> and <code>Eagles 6 455</code>.</>,
    starter: BOARD_START, solution: BOARD,
    tests: [
      { inputs: ["3", "Lions 6 410", "Tigers 8 390", "Eagles 6 455"], expect: "How many teams? 3\nTeam: Lions 6 410\nTeam: Tigers 8 390\nTeam: Eagles 6 455\n1. Tigers 8 390\n2. Eagles 6 455\n3. Lions 6 410" },
      { inputs: ["3", "Zebras 4 300", "Bears 4 300", "Wolves 2 900"], expect: "How many teams? 3\nTeam: Zebras 4 300\nTeam: Bears 4 300\nTeam: Wolves 2 900\n1. Bears 4 300\n2. Zebras 4 300\n3. Wolves 2 900", hidden: true, why: "Equal points and equal runs: then the name decides." },
    ],
    hints: ["if (points != other.points) {  the points alone decide.", "More points first, so the other one stands on the left: Integer.compare(other.points, points)", "The same again for runs, and at the end: return name.compareTo(other.name);"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Question", kicker: "WHICH ONE IS SMALLER?", title: "Java can't guess your order",
    blocks: [
      p("Sort five numbers: easy. Sort five names: easy, the alphabet. Now sort five **students**. By name? By roll number? By marks? Java can't know, and it says so: a list of Students in `Collections.sort` doesn't even compile."),
      p("You must answer one small question: **of these two, which one comes first?** With that answer Java can sort a million. The answer is an int:"),
      <Table head={["Answer", "Meaning"]} rows={[["less than 0", "the first one comes first"], ["0", "they are equal for this order"], ["more than 0", "the second one comes first"]]} />,
      <Orders />,
      note("➖", T.red, "You will see `return a.marks - b.marks;` in old code. It works for marks, but with very large and very negative numbers the subtraction overflows and gives the wrong sign (Lesson 4.1). `Integer.compare(a, b)` is always right."),
      idea("Lowest first: `Integer.compare(a.x, b.x)`. Highest first: swap a and b."),
    ],
  },
  {
    label: "Two Interfaces", kicker: "INSIDE OR OUTSIDE", title: "Comparable: I know my order. Comparator: I judge others.",
    blocks: [
      p("There are two places for this answer. The names look alike, so look carefully:"),
      <Compare options={[
        { label: "Comparable", code: `class Student implements Comparable<Student> {
    public int compareTo(Student other) {
        return Integer.compare(roll, other.roll);
    }
}

Collections.sort(list);`, say: "**Inside** the class. One parameter: I compare **myself** with another. A class can have only one such natural order." },
        { label: "Comparator", code: `class ByMarks implements Comparator<Student> {
    public int compare(Student a, Student b) {
        return Integer.compare(b.marks, a.marks);
    }
}

list.sort(new ByMarks());`, say: "**Outside**, in a class of its own. Two parameters: a judge who compares two others. Make as many judges as you like, even for classes you didn't write." },
      ]} />,
      <SortIt groups={{ c: "Comparable", t: "Comparator" }} items={[
        ["Has the method `compareTo(other)`", "c", "One parameter."],
        ["Has the method `compare(a, b)`", "t", "Two parameters."],
        ["The natural order, only one for each class", "c", "Such as the alphabet for Strings."],
        ["Sort by name today, by marks tomorrow", "t", "One comparator for each order."],
        ["`Collections.sort(list)` with nothing else", "c", "It asks the objects themselves."],
        ["You can't change the class, but you need an order", "t", "The judge stands outside."],
      ]} />,
      idea("Comparable = one natural order, inside the class. Comparator = any number of extra orders, outside."),
    ],
  },
  {
    label: "Ties", kicker: "WHEN THE ANSWER IS 0", title: "Equal marks, and the student who vanished",
    blocks: [
      p("What if two students have the same marks? A **list** keeps both, in the order they had before. We say the sort is **stable**. A **TreeSet** is stricter:"),
      <Compare options={[
        { label: "list.sort(byTime)", code: `Ravi 14, Meena 12, Asha 14`, out: "[Meena 12, Ravi 14, Asha 14]", say: "All three are there. Ravi stood before Asha, and he still does." },
        { label: "new TreeSet<>(byTime)", err: true, code: `Ravi 14, Meena 12, Asha 14`, out: "[Meena 12, Ravi 14]", say: "Asha is gone. The comparator said 0, a TreeSet understands \"the same item\", and a set never holds the same item twice." },
        { label: "time, then name", code: `if (a.seconds != b.seconds) {
    return Integer.compare(a.seconds, b.seconds);
}
return a.name.compareTo(b.name);`, out: "[Meena 12, Asha 14, Ravi 14]", say: "A second rule for ties. Now 0 means that they really are the same." },
      ]} />,
      p("The same is true for the keys of a `TreeMap`: they are the same key when the comparison gives 0."),
      idea("Always decide what happens in a tie. Ranks, merit lists and points tables all need a second rule."),
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Registers, races and points tables",
    blocks: [
      p("Give a class two orders, sort words in your head, bring back a runner, and build a points table."),
      E.rank,
      E.orderTrace,
      E.fixRace,
      E.board,
      idea("Next, Lesson 14.7: a class full of ready tools for all of this, and how to choose the right container."),
    ],
  },
];

const quiz = [
  { q: "a.compareTo(b) gives -5. What does that mean?", options: ["a and b are equal", "a comes before b", "b comes before a", "There was an error"], answer: 1, explain: "Any negative number means: this one comes first. Its size doesn't matter." },
  { q: "You need the same students sorted by name, by marks and by roll. What do you write?", options: ["Three compareTo methods in Student", "Three Student classes", "It can't be done", "Comparators, one for each extra order"], answer: 3, explain: "A class can have only one compareTo, but there may be any number of comparators." },
  { q: "Which line puts the highest marks first?", options: ["Integer.compare(b.marks, a.marks)", "Integer.compare(a.marks, b.marks)", "a.marks > b.marks", "a.marks == b.marks"], answer: 0, explain: "With a and b swapped, the order is turned round." },
  { q: "Two different runners have the same time. A TreeSet ordered only by time keeps…", options: ["both", "neither", "only one", "both, but unsorted"], answer: 2, explain: "Comparison 0 means the same item for a TreeSet. Add a second rule." },
];

export default function Unit14_6(props) {
  return (
    <LessonShell {...props} unitId="Unit14_6" crumb="MODULE 14 › LESSON 14.6" title="Who Comes First? Comparable and Comparator"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 14.7: The Collections Class, and Which Container to Choose", text: "Sort, reverse, count and search with ready tools. Then ten situations, and your choice." }} />
  );
}
