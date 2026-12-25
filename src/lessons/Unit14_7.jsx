import { useState } from "react";
import LessonShell from "../kit/Lesson.jsx";
import { T, CODE_FONT } from "../kit/theme.js";
import { pill, say, row } from "../kit/lessonBits.jsx";
import { p, idea, note, term, Cells, StepTrace, SortIt } from "../kit/traceBits.jsx";

// ── A list and the tools of Collections ──
const FIRST = [40, 10, 30, 10, 20];
function ToolBench() {
  const [list, setList] = useState(FIRST);
  const [msg, setMsg] = useState("Press a tool.");
  const sorted = list.every((x, i) => !i || list[i - 1] <= x);
  const search = (x) => {
    let lo = 0, hi = list.length - 1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (list[m] < x) lo = m + 1; else if (list[m] > x) hi = m - 1; else return m; }
    return -(lo + 1);
  };
  const change = (code, f) => { setList(f([...list])); setMsg(code); };
  const ask = (code, v) => setMsg(`${code}  gives  ${v}`);
  const b = (t, on, col) => <button key={t} onClick={on} style={{ ...pill(false, col), fontFamily: CODE_FONT }}>{t}</button>;
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <Cells label={`list ${sorted ? "(sorted)" : "(not sorted)"}`} items={list} col={sorted ? T.green : T.blue} />
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0" }}>
        {b("sort", () => change("Collections.sort(list);", (l) => l.sort((x, y) => x - y)), T.green)}
        {b("reverse", () => change("Collections.reverse(list);", (l) => l.reverse()), T.green)}
        {b("swap 0, 4", () => change("Collections.swap(list, 0, 4);", (l) => { [l[0], l[4]] = [l[4], l[0]]; return l; }), T.green)}
        {b("shuffle", () => change("Collections.shuffle(list);", (l) => l.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1])), T.green)}
        {b("max", () => ask("Collections.max(list)", Math.max(...list)), T.purple)}
        {b("min", () => ask("Collections.min(list)", Math.min(...list)), T.purple)}
        {b("frequency of 10", () => ask("Collections.frequency(list, 10)", list.filter((x) => x === 10).length), T.purple)}
        {b("binarySearch 40", () => ask("Collections.binarySearch(list, 40)", `${search(40)}${sorted ? "" : search(40) < 0 ? "   WRONG: 40 is in it, but the list is not sorted" : "   (only by luck: the list is not sorted)"}`), T.red)}
        <button onClick={() => { setList(FIRST); setMsg("Press a tool."); }} style={pill(false)}>Reset</button>
      </div>
      <div style={term(false)}>{msg}</div>
    </div>
  );
}

// ── Which container? Answer two or three questions ──
const TREE = {
  start: { q: "What do you need?", a: [["Look things up by a key", "map"], ["Each thing only once", "set"], ["To know who is next", "next"], ["Just a row of things", "list"]] },
  map: { q: "In which order should the keys come out?", a: [["I don't care", "HashMap"], ["Sorted", "TreeMap"], ["As they were put in", "LinkedHashMap"]] },
  set: { q: "In which order should the items come out?", a: [["I don't care", "HashSet"], ["Sorted", "TreeSet"], ["As they came", "LinkedHashSet"]] },
  next: { q: "Who goes first?", a: [["Who came first, or who came last", "ArrayDeque"], ["The most urgent", "PriorityQueue"]] },
  list: { q: "Does the size change?", a: [["Yes", "ArrayList"], ["Never", "List.of(...) or an array"]] },
};
function Chooser() {
  const [at, setAt] = useState("start");
  const [path, setPath] = useState([]);
  const node = TREE[at];
  return (
    <div style={{ border: `1.5px solid ${T.border}`, borderRadius: 12, padding: 14, background: T.card, margin: "6px 0 12px" }}>
      {path.length > 0 && <div style={{ ...say, marginTop: 0 }}>{path.join(" → ")}</div>}
      {node ? <>
        <div style={{ fontWeight: 700, margin: "4px 0 8px", color: T.text }}>{node.q}</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{node.a.map(([t, to]) => <button key={t} onClick={() => { setPath([...path, t]); setAt(to); }} style={pill(false, T.blue)}>{t}</button>)}</div>
      </> : <div style={{ fontFamily: CODE_FONT, fontSize: 20, fontWeight: 700, color: T.green, margin: "6px 0" }}>{at}</div>}
      {path.length > 0 && <button onClick={() => { setAt("start"); setPath([]); }} style={{ ...pill(false), marginTop: 10 }}>Start again</button>}
    </div>
  );
}

const TOOLS = `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> marks = new ArrayList<>();
        Collections.addAll(marks, 64, 91, 78, 64, 35);
        System.out.println("Highest: " + Collections.max(marks));
        System.out.println("Lowest: " + Collections.min(marks));
        System.out.println("How many 64s: " + Collections.frequency(marks, 64));

        Collections.sort(marks);
        System.out.println(marks);
        System.out.println("91 is at index " + Collections.binarySearch(marks, 91));
        Collections.reverse(marks);
        System.out.println(marks);
        Collections.swap(marks, 0, 4);
        System.out.println(marks);
    }
}`;

const TRACE = `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> a = new ArrayList<>(List.of("cat", "ant", "dog", "bee"));
        List<String> b = a;
        List<String> c = new ArrayList<>(a);
        Collections.sort(a);
        System.out.println(b);
        System.out.println(c);
        Collections.sort(a, Collections.reverseOrder());
        System.out.println(a.get(0) + " " + Collections.max(a));
        Collections.swap(c, 0, 3);
        System.out.println(c);
    }
}`;

const SEARCH_BUG = `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> booked = new ArrayList<>(List.of(50, 10, 40, 20, 30));
        boolean found = Collections.binarySearch(booked, 50) >= 0;
        System.out.println("Seat 50 booked: " + found);
    }
}`;

const VOTE = `import java.util.Collections;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Votes: ");
        String[] votes = sc.nextLine().split(" ");
        Map<String, Integer> count = new TreeMap<>();
        for (String v : votes) {
            count.put(v, count.getOrDefault(v, 0) + 1);
        }
        int most = Collections.max(count.values());
        for (String name : count.keySet()) {
            if (count.get(name) == most) {
                System.out.println("Winner: " + name + " with " + most);
            }
        }
    }
}`;
const VOTE_START = VOTE.replace(`        for (String v : votes) {
            count.put(v, count.getOrDefault(v, 0) + 1);
        }
        int most = Collections.max(count.values());
        for (String name : count.keySet()) {
            if (count.get(name) == most) {
                System.out.println("Winner: " + name + " with " + most);
            }
        }
`, `        // 1. count the votes of each name
        // 2. find the highest count
        // 3. print every name that has it
`);

export const EXERCISES = {
  tools: {
    id: "tools", kind: "type", title: "Six tools on one list",
    task: <><strong>The question:</strong> from the marks 64, 91, 78, 64 and 35, find the highest, the lowest and how often 64 comes. Then sort them, find 91, turn the list round and swap its two ends. Not a single loop is needed.</>,
    show: TOOLS, typeLines: [8, 9, 11, 13, 16, 20], solution: TOOLS,
    tests: [{ expect: "Highest: 91\nLowest: 35\nHow many 64s: 2\n[35, 64, 64, 78, 91]\n91 is at index 4\n[91, 78, 64, 64, 35]\n[35, 78, 64, 64, 91]" }],
    forbids: [{ re: /\b(for|while)\b/, msg: "No loops here: let Collections do the work." }],
    hints: ["Collections.addAll(marks, 64, 91, 78, 64, 35);  adds them all in one line.", "Collections.frequency(marks, 64)  counts how often 64 is in the list.", "The list always goes into the round brackets: Collections.sort(marks);"],
  },
  copyTrace: {
    id: "copyTrace", kind: "predict", title: "Predict: who else was sorted?",
    task: <><strong>The question:</strong> <code>b = a</code> gives the same list a second name. <code>new ArrayList&lt;&gt;(a)</code> makes a copy. Then a is sorted. What are the four lines?</>,
    code: TRACE, solution: "[ant, bee, cat, dog]\n[cat, ant, dog, bee]\ndog dog\n[bee, ant, dog, cat]",
    hints: ["a and b are two names for one list. Sort it, and both see it.", "c was copied before the sorting and keeps the old order.", "max doesn't care about the order of the list: the largest String is dog."],
  },
  fixSearch: {
    id: "fixSearch", kind: "fix", title: "Bug: seat 50 is booked, isn't it?",
    task: <><strong>The question:</strong> is seat 50 booked? It is in the list, so the answer must be true. The program says false, because <code>binarySearch</code> looks in the middle and throws half of the list away. That works only in a sorted list.</>,
    starter: SEARCH_BUG, solution: SEARCH_BUG.replace("        boolean found", "        Collections.sort(booked);\n        boolean found"),
    tests: [{ expect: "Seat 50 booked: true" }],
    requires: [{ re: /binarySearch\s*\(/, msg: "Keep binarySearch, and give it what it needs." }],
    hints: ["Put the list in order before you search it.", "Collections.sort(booked);"],
  },
  vote: {
    id: "vote", kind: "make", title: "Make: count the votes",
    task: <><strong>The question:</strong> who is the class representative? Each word of the line is a vote. Print the name with the most votes and how many there were. If several have the most, print them all in alphabetical order. When you run it, type <code>Asha Ravi Asha Meena Ravi Asha</code>.</>,
    starter: VOTE_START, solution: VOTE,
    tests: [
      { inputs: ["Asha Ravi Asha Meena Ravi Asha"], expect: "Votes: Asha Ravi Asha Meena Ravi Asha\nWinner: Asha with 3" },
      { inputs: ["Om Jo Om Jo Zoya"], expect: "Votes: Om Jo Om Jo Zoya\nWinner: Jo with 2\nWinner: Om with 2", hidden: true, why: "Two names have 2 votes each. Both are winners." },
    ],
    hints: ["Counting is one line in a loop: count.put(v, count.getOrDefault(v, 0) + 1);", "The highest count: int most = Collections.max(count.values());", "Go through count.keySet() and print each name whose count equals most."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Tool Class", kicker: "COLLECTIONS, WITH AN S", title: "Ready tools for every list",
    blocks: [
      p("You wrote a bubble sort in the lab and searched for the largest mark with a loop. That was good practice. In daily work you use the class `Collections`. All its methods are static, like those of `Math`:"),
      <ToolBench />,
      note("🔤", T.orange, "`Collection` without an s is the interface above List, Set and Queue. `Collections` with an s is the class with the tools. Interviewers love this question."),
      idea("sort, reverse, shuffle and swap **change** the list. max, min, frequency and binarySearch only **answer**."),
    ],
  },
  {
    label: "Two Traps", kicker: "SORT FIRST, COPY FIRST", title: "What can still go wrong",
    blocks: [
      p("**Trap 1: binarySearch in a list that isn't sorted.** It doesn't warn you. It may give a wrong answer. Watch it look for 50 in this list:"),
      <StepTrace code={`list = [50, 10, 40, 20, 30]
Collections.binarySearch(list, 50)`} steps={[
        { line: 1, boxes: [{ items: [50, 10, 40, 20, 30] }], say: "50 is clearly there, at index 0." },
        { line: 2, boxes: [{ items: [50, 10, 40, 20, 30], hot: [2] }], say: "It looks in the middle: 40. We want 50, which is larger, so it throws the left half away. And 50 was in it." },
        { line: 2, boxes: [{ items: ["-", "-", "-", 20, 30], hot: [3] }], say: "The middle of the rest: 20. Too small, go right." },
        { line: 2, boxes: [{ items: ["-", "-", "-", "-", 30], hot: [4] }], out: "-6", err: true, say: "30 is too small as well. Nothing is left. A negative answer means \"not found\"." },
      ]} />,
      p("**Trap 2: sorting somebody else's list.** `Collections.sort(list)` changes the list itself. If another part of the program needs the old order, sort a copy: `new ArrayList<>(list)`."),
      idea("Sort before `binarySearch`. Copy before you sort a list that isn't yours."),
    ],
  },
  {
    label: "Which One?", kicker: "THE CHOICE", title: "Pick the right container",
    blocks: [
      p("This is what the whole module leads to. Answer two questions and you have your container:"),
      <Chooser />,
      p("Now without help. Which container would you take?"),
      <SortIt groups={{ list: "ArrayList", set: "HashSet", tree: "TreeSet", map: "HashMap", q: "ArrayDeque", pq: "PriorityQueue" }} items={[
        ["The marks of a class in the order they were typed; duplicates allowed", "list", "A plain row."],
        ["Roll number → student, as fast as possible", "map", "A key and its value."],
        ["Has this email address been used before?", "set", "Only: is it there?"],
        ["The Undo button of an editor", "q", "Used as a stack: push and pop."],
        ["All different words of a book, printed from A to Z", "tree", "No duplicates, always sorted."],
        ["Patients in an emergency ward", "pq", "The most urgent first."],
        ["Songs waiting to be played, one after the other", "q", "Used as a queue: offer and poll."],
        ["How often does each letter come?", "map", "Letter → count."],
      ]} />,
      idea("Not sure? Take `ArrayList` for a row and `HashMap` for look-up. They are right most of the time."),
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Tools, copies and votes",
    blocks: [
      p("Six tools on one list, a list with two names, a search that fails, and an election."),
      E.tools,
      E.copyTrace,
      E.fixSearch,
      E.vote,
      idea("Next, the capstone: a registration desk for the college fest that needs five containers at once."),
    ],
  },
];

const quiz = [
  { q: "What is the difference between Collection and Collections?", options: ["None", "Collection is older", "Collections holds more items", "Collection is an interface, Collections a class with static tools"], answer: 3, explain: "List, Set and Queue extend Collection. Collections has sort, max, reverse and more." },
  { q: "What must be true before you call Collections.binarySearch(list, x)?", options: ["The list is sorted", "x is in the list", "The list has no duplicates", "The list is a LinkedList"], answer: 0, explain: "It throws half of the list away at each step. That is only right in a sorted list." },
  { q: "You store the capital of each country and look it up by country. Which one?", options: ["TreeSet", "ArrayDeque", "HashMap", "PriorityQueue"], answer: 2, explain: "Country → capital: a key with a value." },
  { q: "List<Integer> b = a; Collections.sort(a); What about b?", options: ["b keeps the old order", "b is sorted too", "b is empty", "A compile error"], answer: 1, explain: "a and b are two names for the same list. For a real copy: new ArrayList<>(a)." },
];

export default function Unit14_7(props) {
  return (
    <LessonShell {...props} unitId="Unit14_7" crumb="MODULE 14 › LESSON 14.7" title="The Collections Class, and Which Container to Choose"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 14.8: Capstone, The Fest Registration Desk", text: "Events, seats, a waiting list and a rank list: the whole module in one program." }} />
  );
}
