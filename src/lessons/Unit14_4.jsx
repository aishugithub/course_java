import { useState } from "react";
import LessonShell from "../kit/Lesson.jsx";
import { T, CODE_FONT } from "../kit/theme.js";
import { pill, pre, say, Table } from "../kit/lessonBits.jsx";
import { p, idea, note, term, field, Cells, StepTrace } from "../kit/traceBits.jsx";

// ── The same five arrivals, three rules ──
const PEOPLE = [["Ravi", 3], ["Asha", 1], ["Kiran", 5], ["Meena", 2]];
function WhoIsNext() {
  const [rule, setRule] = useState("queue");
  const [inn, setInn] = useState(PEOPLE);
  const [out, setOut] = useState([]);
  const order = rule === "queue" ? inn : rule === "stack" ? [...inn].reverse() : [...inn].sort((a, b) => a[1] - b[1]);
  const pick = (r) => { setRule(r); setInn(PEOPLE); setOut([]); };
  const next = () => { const n = order[0]; setInn(inn.filter((x) => x !== n)); setOut([...out, n[0]]); };
  const R = {
    queue: ["Queue: first in, first out", "q.offer(x)   q.poll()", "The ticket counter. Whoever came first is served first."],
    stack: ["Stack: last in, first out", "s.push(x)   s.pop()", "A pile of plates. You take the one that was put down last."],
    pq: ["PriorityQueue: smallest first", "p.offer(x)   p.poll()", "The emergency ward. The number is the urgency: 1 goes first, whenever they came."],
  };
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{Object.entries(R).map(([k, r]) => <button key={k} onClick={() => pick(k)} style={pill(rule === k, T.blue)}>{r[0]}</button>)}</div>
      <div style={pre}>{R[rule][1]}</div>
      <Cells label="waiting, in the order they came" items={inn.map(([n, u]) => (rule === "pq" ? `${n} (${u})` : n))} hot={order[0] ? [inn.indexOf(order[0])] : []} />
      <Cells label="served" items={out} col={T.green} />
      <div style={say}>{R[rule][2]}</div>
      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
        <button disabled={!inn.length} onClick={next} style={{ ...pill(!!inn.length, T.green), opacity: inn.length ? 1 : 0.5 }}>Next, please</button>
        <button onClick={() => pick(rule)} style={pill(false)}>Again</button>
      </div>
    </div>
  );
}

// ── The bracket checker, on your own text ──
const PAIRS = { ")": "(", "]": "[", "}": "{" };
function Brackets() {
  const [text, setText] = useState("{a[2]+(3*b)}");
  const st = []; let bad = null;
  for (const c of text) {
    if ("([{".includes(c)) st.push(c);
    else if (PAIRS[c]) { if (st[st.length - 1] === PAIRS[c]) st.pop(); else { bad = c; break; } }
  }
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        <input aria-label="Text with brackets" value={text} maxLength={40} onChange={(e) => setText(e.target.value)} style={{ ...field, width: 220 }} />
        {["(a+b", "(a+b]", "([)]", "{[()]}"].map((x) => <button key={x} onClick={() => setText(x)} style={{ ...pill(text === x, T.blue), fontFamily: CODE_FONT }}>{x}</button>)}
      </div>
      <Cells label="the stack at the end (top on the left)" items={[...st].reverse()} />
      <div style={term(!!bad || !!st.length)}>{bad ? `Not balanced: ${bad} does not close ${st.length ? "the bracket on top, " + st[st.length - 1] : "anything"}` : st.length ? "Not balanced: something is still open" : "Balanced"}</div>
    </div>
  );
}

const CLINIC = `import java.util.ArrayDeque;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        Queue<String> line = new ArrayDeque<>();
        line.offer("Ravi");
        line.offer("Asha");
        line.offer("Kiran");
        System.out.println("Next: " + line.peek());
        System.out.println("Waiting: " + line.size());

        while (!line.isEmpty()) {
            String patient = line.poll();
            System.out.println("Doctor sees " + patient);
        }
        System.out.println("After that: " + line.poll());
    }
}`;

const TRACE = `import java.util.ArrayDeque;
import java.util.Deque;
import java.util.PriorityQueue;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        Deque<Integer> d = new ArrayDeque<>();
        d.push(1);
        d.push(2);
        d.addLast(3);
        System.out.println(d);
        System.out.println(d.pop() + " " + d.pollLast());
        System.out.println(d);

        Queue<Integer> p = new PriorityQueue<>();
        p.offer(30);
        p.offer(10);
        p.offer(20);
        System.out.println(p.poll() + " " + p.poll() + " " + p.size());
    }
}`;

const UNDO_BUG = `import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<String> done = new ArrayDeque<>();
        done.addLast("type Hello");
        done.addLast("make it bold");
        done.addLast("delete a line");

        // Ctrl+Z, twice
        System.out.println("Undo: " + done.pollFirst());
        System.out.println("Undo: " + done.pollFirst());
        System.out.println("Still done: " + done);
    }
}`;

const BRACKETS = `import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    static boolean balanced(String text) {
        Deque<Character> open = new ArrayDeque<>();
        for (char c : text.toCharArray()) {
            if (c == '(' || c == '[') {
                open.push(c);
            } else if (c == ')' || c == ']') {
                if (open.isEmpty()) {
                    return false;
                }
                char top = open.pop();
                if (c == ')' && top != '(' || c == ']' && top != '[') {
                    return false;
                }
            }
        }
        return open.isEmpty();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Text: ");
        String text = sc.nextLine();
        System.out.println(balanced(text) ? "Balanced" : "Not balanced");
    }
}`;
const BRACKETS_START = BRACKETS.replace(`                if (open.isEmpty()) {
                    return false;
                }
                char top = open.pop();
                if (c == ')' && top != '(' || c == ']' && top != '[') {
                    return false;
                }
`, `                // take the last open bracket off: does it fit?
`).replace("        return open.isEmpty();", "        return true;   // is that enough?");

export const EXERCISES = {
  clinic: {
    id: "clinic", kind: "type", title: "The doctor's queue",
    task: <><strong>The question:</strong> Ravi, Asha and Kiran wait for the doctor, in this order. Who is next, how many are waiting, and in which order does the doctor see them? What does the queue say when nobody is left?</>,
    show: CLINIC, typeLines: [6, 7, 13, 14, 16], solution: CLINIC,
    tests: [{ expect: "Next: Ravi\nWaiting: 3\nDoctor sees Ravi\nDoctor sees Asha\nDoctor sees Kiran\nAfter that: null" }],
    requires: [{ re: /line\s*\.\s*poll\s*\(\s*\)/, msg: "Take each patient out with line.poll()." }],
    hints: ["Queue is the contract, ArrayDeque the worker: Queue<String> line = new ArrayDeque<>();", "line.offer(\"Ravi\");  joins at the back.", "while (!line.isEmpty()) {  and  String patient = line.poll();"],
  },
  dequeTrace: {
    id: "dequeTrace", kind: "predict", title: "Predict: both ends, and the urgent one",
    task: <><strong>The question:</strong> a deque is used at both ends, then a PriorityQueue receives 30, 10 and 20. What are the four lines?</>,
    code: TRACE, solution: "[2, 1, 3]\n2 3\n[1]\n10 20 1",
    hints: ["push adds at the FRONT, addLast at the back.", "pop takes the front one, pollLast the back one.", "A PriorityQueue always gives the smallest one first."],
  },
  fixUndo: {
    id: "fixUndo", kind: "fix", title: "Bug: undo takes back the wrong thing",
    task: <><strong>The question:</strong> pressing Ctrl+Z twice must take back the <strong>last</strong> two actions: first <code>delete a line</code>, then <code>make it bold</code>. Only <code>type Hello</code> stays. The program works like a queue and undoes the first action first. Make it work like a stack.</>,
    starter: UNDO_BUG, solution: UNDO_BUG.replaceAll("pollFirst()", "pollLast()"),
    tests: [{ expect: "Undo: delete a line\nUndo: make it bold\nStill done: [type Hello]" }],
    requires: [{ re: /\.\s*(pollLast|removeLast|pop)\s*\(/, msg: "Let the deque give you its last action." }],
    hints: ["The actions are added at the back, so the newest one is at the back.", "pollLast() takes out the one at the back."],
  },
  brackets: {
    id: "brackets", kind: "make", title: "Make: are the brackets balanced?",
    task: <><strong>The question:</strong> does every <code>(</code> and <code>[</code> have its partner, in the right order? Every compiler asks this, and so do many interviewers. An opening bracket goes on the stack. A closing one must fit the bracket on top. When you run it, type <code>(a[1]+b)</code> and it says Balanced; <code>(a[1)]</code> is Not balanced.</>,
    starter: BRACKETS_START, solution: BRACKETS,
    tests: [
      { inputs: ["(a[1]+b)"], expect: "Text: (a[1]+b)\nBalanced" },
      { inputs: ["(a[1)]"], expect: "Text: (a[1)]\nNot balanced" },
      { inputs: ["((a)"], expect: "Text: ((a)\nNot balanced", hidden: true, why: "One bracket is still open at the end. Is the stack empty?" },
      { inputs: ["a)"], expect: "Text: a)\nNot balanced", hidden: true, why: "A closing bracket with nothing open. Look before you pop." },
    ],
    requires: [{ re: /\.\s*(pop|poll|pollFirst|removeFirst)\s*\(/, msg: "Take the last open bracket off the stack." }],
    hints: ["If the stack is empty, there is nothing to close: return false;", "char top = open.pop();  Then ) needs a ( and ] needs a [.", "At the end nothing may be left open: return open.isEmpty();"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Who Is Next?", kicker: "THREE RULES", title: "The counter, the plates and the emergency ward",
    blocks: [
      p("Four people arrive: Ravi, Asha, Kiran, Meena. Who goes first? That depends on the rule. Try all three:"),
      <WhoIsNext />,
      p("You wrote a stack yourself in the lab, with an array and a `top`. Java has all three ready."),
      idea("Queue: first in, first out. Stack: last in, first out. PriorityQueue: the smallest (most urgent) first."),
    ],
  },
  {
    label: "Queue and Deque", kicker: "OFFER, PEEK, POLL", title: "A line with two ends",
    blocks: [
      p("`Queue` is an interface. `ArrayDeque` is the class you will usually use. A **deque** (say \"deck\") is a double-ended queue: you can add and take at both ends. So one class can be a queue **and** a stack."),
      <StepTrace code={`Deque<String> d = new ArrayDeque<>();
d.offer("A");
d.offer("B");
d.push("Z");
d.peek()
d.poll()
d.pollLast()`} steps={[
        { line: 1, boxes: [{ items: [], ends: ["front", "back"] }], say: "An empty deque." },
        { line: 2, boxes: [{ items: ["A"], hot: [0], ends: ["front", "back"] }], say: "`offer` joins at the **back**, as in a queue." },
        { line: 3, boxes: [{ items: ["A", "B"], hot: [1], ends: ["front", "back"] }], say: "B stands behind A." },
        { line: 4, boxes: [{ items: ["Z", "A", "B"], hot: [0], ends: ["front", "back"] }], say: "`push` puts it at the **front**, as on a stack." },
        { line: 5, boxes: [{ items: ["Z", "A", "B"], hot: [0], ends: ["front", "back"] }], out: "Z", say: "`peek` only looks. Nothing leaves." },
        { line: 6, boxes: [{ items: ["A", "B"], ends: ["front", "back"] }], out: "Z", say: "`poll` takes out the one in front. `pop` does the same." },
        { line: 7, boxes: [{ items: ["A"], ends: ["front", "back"] }], out: "B", say: "`pollLast` takes from the other end." },
      ]} />,
      <Table head={["If it is empty", "What you get"]} rows={[["poll(), peek()", "null, politely"], ["remove(), pop()", "NoSuchElementException"]]} />,
      idea("As a queue: `offer` and `poll`. As a stack: `push` and `pop`. To look only: `peek`."),
    ],
  },
  {
    label: "Balanced?", kicker: "A STACK AT WORK", title: "How a compiler checks your brackets",
    blocks: [
      p("Why does the compiler know at once that a bracket is missing? It uses a stack. Each opening bracket goes on top. Each closing one must fit the one on top, which then comes off. At the end the stack must be empty. Type your own:"),
      <Brackets />,
      note("🌐", T.orange, "Stacks are everywhere: Undo, the Back button of your browser, and the call stack that remembers which method called which (Lesson 8.1)."),
      idea("Whatever was opened last must be closed first. That is a stack."),
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Clinic, undo and brackets",
    blocks: [
      p("Run a clinic, trace both ends, cure an undo button, and write the bracket checker."),
      E.clinic,
      E.dequeTrace,
      E.fixUndo,
      E.brackets,
      idea("Next, Lesson 14.5: what happens if you remove something while you are walking through it?"),
    ],
  },
];

const quiz = [
  { q: "A printer prints the documents in the order they were sent. That is a…", options: ["Stack", "Queue", "Set", "PriorityQueue"], answer: 1, explain: "First in, first out." },
  { q: "The queue q is empty. What does q.poll() do?", options: ["Throws an exception", "Waits for an item", "Gives null", "Gives 0"], answer: 2, explain: "poll and peek are polite. remove() would throw NoSuchElementException." },
  { q: "A PriorityQueue<Integer> receives 7, 2, 5. Which one does poll() give first?", options: ["2", "7", "5", "Any of them"], answer: 0, explain: "The smallest one, whatever the order of arrival." },
  { q: "Which pair makes a Deque work as a stack?", options: ["offer and poll", "addLast and pollFirst", "add and get", "push and pop"], answer: 3, explain: "Both work at the front, so the last one in is the first one out." },
];

export default function Unit14_4(props) {
  return (
    <LessonShell {...props} unitId="Unit14_4" crumb="MODULE 14 › LESSON 14.4" title="Waiting in Line: Queue, Deque and PriorityQueue"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 14.5: Walk Safely, Iterator", text: "Remove one mark inside a for-each loop, and Java stops the program. Here is the safe way." }} />
  );
}
