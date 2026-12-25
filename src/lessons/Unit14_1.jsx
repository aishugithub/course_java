import { useState } from "react";
import LessonShell from "../kit/Lesson.jsx";
import { T, CODE_FONT } from "../kit/theme.js";
import { pill, say, row, Slider, Table } from "../kit/lessonBits.jsx";
import { p, idea, note, StepTrace, Compare, Beyond } from "../kit/traceBits.jsx";

// ── Which one has to work? n people, one more at the front ──
function FrontOrMiddle() {
  const [n, setN] = useState(8);
  const [job, setJob] = useState("front");
  const J = {
    front: { t: "add at the front", a: `${n} items move one place right`, l: "2 links change", win: "l" },
    get: { t: `get(${Math.floor(n / 2)})`, a: "1 look: it calculates the place", l: `${Math.floor(n / 2) + 1} looks: it walks from an end`, win: "a" },
    end: { t: "add at the end", a: "1 step (now and then a bigger array)", l: "2 links change", win: "both" },
  }[job];
  const box = (win) => ({ flex: "1 1 240px", border: `2px solid ${win ? T.green : T.border}`, borderRadius: 10, padding: 10, background: T.card });
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{[["front", "add(0, x)"], ["get", "get(middle)"], ["end", "add(x)"]].map(([k, t]) => <button key={k} onClick={() => setJob(k)} style={{ ...pill(job === k, T.blue), fontFamily: CODE_FONT }}>{t}</button>)}</div>
      <div style={{ margin: "10px 0" }}><Slider label="items" value={n} min={2} max={1000} onChange={setN} /></div>
      <div style={row}>
        <div style={box(J.win !== "l")}><strong>ArrayList</strong><div style={say}>One row of boxes, side by side.</div><div style={{ fontFamily: CODE_FONT, fontSize: 14, marginTop: 6 }}>{J.a}</div></div>
        <div style={box(J.win !== "a")}><strong>LinkedList</strong><div style={say}>Each item knows only its neighbours.</div><div style={{ fontFamily: CODE_FONT, fontSize: 14, marginTop: 6 }}>{J.l}</div></div>
      </div>
      <div style={say}>Job: {J.t}, with {n} items in the list. Move the slider and watch which number grows.</div>
    </div>
  );
}

const PLAY = `import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;

public class Main {
    static void show(List<String> songs) {
        System.out.println(songs.size() + " songs: " + songs);
    }

    public static void main(String[] args) {
        List<String> morning = new ArrayList<>();
        morning.add("Sunrise");
        morning.add("Rain");

        List<String> party = new LinkedList<>();
        party.add("Drums");
        party.addAll(morning);
        party.add(1, "Dance");

        show(morning);
        show(party);
        party.removeAll(morning);
        show(party);
    }
}`;

const TRACE = `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> a = new ArrayList<>(List.of(5, 8, 5, 2));
        System.out.println(a.indexOf(5) + " " + a.lastIndexOf(5));
        System.out.println(a.subList(1, 3));
        a.addAll(List.of(8, 9));
        System.out.println(a.size());
        a.removeAll(List.of(5, 8));
        System.out.println(a);
        System.out.println(a.equals(List.of(2, 9)));
    }
}`;

const FIXED_BUG = `import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> menu = List.of("Dosa", "Idli", "Vada");
        menu.add("Pongal");
        System.out.println("Today: " + menu);
    }
}`;
const FIXED_OK = `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> menu = new ArrayList<>(List.of("Dosa", "Idli", "Vada"));
        menu.add("Pongal");
        System.out.println("Today: " + menu);
    }
}`;

const TRAIN = `import java.util.LinkedList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedList<String> train = new LinkedList<>();
        System.out.print("How many coaches? ");
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.print("Coach: ");
            String where = sc.next();
            String coach = sc.next();
            if (where.equals("front")) {
                train.addFirst(coach);
            } else {
                train.addLast(coach);
            }
        }
        System.out.println("Train: " + train);
        System.out.println("First: " + train.getFirst());
        System.out.println("Last: " + train.getLast());
    }
}`;
const TRAIN_START = TRAIN.replace(`            if (where.equals("front")) {
                train.addFirst(coach);
            } else {
                train.addLast(coach);
            }
`, `            // join the coach at the front or at the back
`).replace(`        System.out.println("First: " + train.getFirst());
        System.out.println("Last: " + train.getLast());
`, `        // print the first and the last coach
`);

export const EXERCISES = {
  playlist: {
    id: "playlist", kind: "type", title: "One method, two kinds of list",
    task: <><strong>The question:</strong> make a morning playlist and a party playlist, put all the morning songs into the party, slip Dance in at index 1, and show both. One is an ArrayList, the other a LinkedList, but a single <code>show</code> method must print both.</>,
    show: PLAY, typeLines: [5, 6, 11, 15, 17], solution: PLAY,
    tests: [{ expect: "2 songs: [Sunrise, Rain]\n4 songs: [Drums, Dance, Sunrise, Rain]\n2 songs: [Drums, Dance]" }],
    requires: [{ re: /new\s+LinkedList\s*</, msg: "The party list is a LinkedList." }],
    hints: ["The parameter of show is the interface: static void show(List<String> songs) {", "List<String> party = new LinkedList<>();   List on the left, the real class on the right.", "party.addAll(morning);  copies every song of morning to the end of party."],
  },
  listTrace: {
    id: "listTrace", kind: "predict", title: "Predict: the bigger methods",
    task: <><strong>The question:</strong> a list starts as 5, 8, 5, 2. It is searched from both ends, cut, joined with another list and cleaned. What are the five lines?</>,
    code: TRACE, solution: "0 2\n[8, 5]\n6\n[2, 9]\ntrue",
    hints: ["subList(1, 3) takes index 1 and 2. Index 3 is not included, as in substring.", "removeAll removes EVERY 5 and EVERY 8, not only the first.", "Two lists are equal when they hold equal items in the same order."],
  },
  fixMenu: {
    id: "fixMenu", kind: "fix", title: "Bug: the menu that can't grow",
    task: <><strong>The question:</strong> print today's menu of four dishes: Dosa, Idli, Vada and Pongal. <code>List.of(...)</code> is a quick way to make a list, but that list is locked for ever, so <code>add</code> throws UnsupportedOperationException. Put the three dishes into an ArrayList and add to that.</>,
    starter: FIXED_BUG, solution: FIXED_OK,
    tests: [{ expect: "Today: [Dosa, Idli, Vada, Pongal]" }],
    requires: [{ re: /new\s+ArrayList\s*</, msg: "Make an ArrayList that starts with the three dishes." }, { re: /menu\s*\.\s*add\s*\(/, msg: "Keep the line menu.add(\"Pongal\");" }],
    hints: ["An ArrayList can start as a copy of any other list: new ArrayList<>( ... )", "List<String> menu = new ArrayList<>(List.of(\"Dosa\", \"Idli\", \"Vada\"));  and don't forget the import."],
  },
  train: {
    id: "train", kind: "make", title: "Make: join the coaches",
    task: <><strong>The question:</strong> coaches join a train at the front or at the back. What does the finished train look like? The program reads how many coaches there are, then a line such as <code>front Engine</code> or <code>back S1</code> for each. When you run it, type <code>3</code>, then <code>back S1</code>, <code>front Engine</code> and <code>back S2</code>.</>,
    starter: TRAIN_START, solution: TRAIN,
    tests: [
      { inputs: ["3", "back S1", "front Engine", "back S2"], expect: "How many coaches? 3\nCoach: back S1\nCoach: front Engine\nCoach: back S2\nTrain: [Engine, S1, S2]\nFirst: Engine\nLast: S2" },
      { inputs: ["4", "front A1", "front Power", "front Engine", "back Guard"], expect: "How many coaches? 4\nCoach: front A1\nCoach: front Power\nCoach: front Engine\nCoach: back Guard\nTrain: [Engine, Power, A1, Guard]\nFirst: Engine\nLast: Guard", hidden: true, why: "Several coaches at the front: each new one goes before the others." },
    ],
    hints: ["if (where.equals(\"front\")) {  Compare text with equals, not ==.", "train.addFirst(coach);  and  train.addLast(coach);", "train.getFirst()  and  train.getLast()  read the two ends."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Two Shapes", kicker: "THE SAME LIST, BUILT TWO WAYS", title: "A row of chairs, or people holding hands",
    blocks: [
      <Beyond n={14} />,
      p("You know `ArrayList` from Lesson TK.5: a row that grows. Its boxes stand side by side, like fixed chairs in a hall. If someone must sit at the very front, everybody moves one chair."),
      p("A `LinkedList` is built differently. Each item holds the hand of the one before and the one after. To put someone in front, only two people change hands. But to find number 500 you must walk along the line."),
      <FrontOrMiddle />,
      note("🏁", T.orange, "In real programs `ArrayList` is nearly always the faster choice, because computers love boxes that stand side by side. Choose `LinkedList` when the work is mostly at the **two ends**."),
      idea("ArrayList: quick to reach any index, slow to insert at the front. LinkedList: quick at both ends, slow to reach the middle."),
    ],
  },
  {
    label: "List, the Contract", kicker: "INTERFACE ON THE LEFT", title: "Ask for a List, not for an ArrayList",
    blocks: [
      p("Both classes sign the same contract, the interface `List` (interfaces: Lesson 9.5). So both have `add`, `get`, `set`, `remove`, `size` and the rest. Experienced Java programmers write the interface on the left:"),
      <Compare options={[
        { label: "asks for an ArrayList", code: `static void show(ArrayList<String> songs) { ... }

List<String> party = new LinkedList<>();
show(party);`, out: "error: a List<String> is not an ArrayList<String>", err: true, say: "The method only loops over the songs, yet it refuses a perfectly good list." },
        { label: "asks for a List", code: `static void show(List<String> songs) { ... }

show(new ArrayList<>());
show(new LinkedList<>());
show(List.of("Rain", "Drums"));`, out: "all three are accepted", say: "The method asks only for what it needs. Tomorrow you can change the class in one place, and nothing else breaks." },
      ]} />,
      note("🔗", T.purple, "`LinkedList` has extra methods for its ends: `addFirst`, `addLast`, `getFirst`, `getLast`, `removeFirst`, `removeLast`. To use them, the variable must be declared as `LinkedList`."),
      idea("`List<String> names = new ArrayList<>();` The contract on the left, the worker on the right."),
    ],
  },
  {
    label: "Bigger Methods", kicker: "WHOLE LISTS AT ONCE", title: "Add, remove and compare whole lists",
    blocks: [
      p("In TK.5 you worked with one item at a time. A list can also work with another whole list:"),
      <Table head={["Method", "What it does"]} rows={[
        ["a.addAll(b)", "adds every item of b to the end of a"],
        ["a.removeAll(b)", "removes from a every item that is also in b"],
        ["a.retainAll(b)", "keeps in a only the items that are also in b"],
        ["a.subList(1, 3)", "the part from index 1 up to, not including, 3"],
        ["a.lastIndexOf(x)", "the last place where x stands, or -1"],
        ["a.isEmpty()", "true when nothing is in it"],
        ["List.of(5, 8, 2)", "a ready list in one line, locked for ever"],
      ]} />,
      <StepTrace code={`List<Integer> a = new ArrayList<>(List.of(4, 7));
List<Integer> b = List.of(7, 9);
a.addAll(b);
a.removeAll(List.of(7));
b.add(1);`} steps={[
        { line: 1, boxes: [{ label: "a", items: [4, 7] }], say: "`new ArrayList<>(...)` copies the locked list into one that can change." },
        { line: 2, boxes: [{ label: "a", items: [4, 7] }, { label: "b (locked)", items: [7, 9], col: T.purple }], say: "b is made with `List.of`: nobody can add to it or remove from it." },
        { line: 3, boxes: [{ label: "a", items: [4, 7, 7, 9], hot: [2, 3] }, { label: "b (locked)", items: [7, 9], col: T.purple }], say: "Everything in b is added to the end of a. A list doesn't mind having 7 twice." },
        { line: 4, boxes: [{ label: "a", items: [4, 9] }, { label: "b (locked)", items: [7, 9], col: T.purple }], say: "`removeAll` takes out **every** 7." },
        { line: 5, boxes: [{ label: "a", items: [4, 9] }, { label: "b (locked)", items: [7, 9], col: T.purple }], out: "Exception in thread \"main\" java.lang.UnsupportedOperationException", err: true, say: "b is locked. The compiler allows this line, but the list refuses it when the program runs." },
      ]} />,
      idea("Need a list that changes? `new ArrayList<>(List.of(...))`. `List.of(...)` alone is for lists that never change."),
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Playlists, menus and a train",
    blocks: [
      p("Send two kinds of list to one method, predict the bigger methods, unlock a menu, and join a train at both ends."),
      E.playlist,
      E.listTrace,
      E.fixMenu,
      E.train,
      idea("Next, Lesson 14.2: a container that refuses to hold the same thing twice."),
    ],
  },
];

const quiz = [
  { q: "Why write List<String> on the left and new ArrayList<>() on the right?", options: ["It uses less memory", "ArrayList can't stand on the left", "Later you can change the class without touching the rest of the code", "It makes get() faster"], answer: 2, explain: "Your code depends only on the contract, so any class that keeps it will do." },
  { q: "Which job is slow for a LinkedList with 10000 items?", options: ["get(5000)", "addFirst(x)", "removeLast()", "getFirst()"], answer: 0, explain: "It has to walk along the links to reach the middle." },
  { q: "a is [3, 1, 3]. After a.removeAll(List.of(3)); a is…", options: ["[1, 3]", "[3, 1]", "[]", "[1]"], answer: 3, explain: "removeAll removes every item that is equal to 3." },
  { q: "List<String> x = List.of(\"A\"); x.add(\"B\"); What happens?", options: ["x is [A, B]", "UnsupportedOperationException when it runs", "A compile error", "Nothing is added and nothing is said"], answer: 1, explain: "List.of makes a list that can never be changed." },
];

export default function Unit14_1(props) {
  return (
    <LessonShell {...props} unitId="Unit14_1" crumb="MODULE 14 › LESSON 14.1" title="Two Lists, One Contract: ArrayList and LinkedList"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 14.2: No Duplicates, HashSet and TreeSet", text: "Ravi came through the gate twice. How many different people came?" }} />
  );
}
