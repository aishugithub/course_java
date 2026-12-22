import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });

// ── Deadlock: the pen and the book ──
const STUCK = [
  { asha: ["pen"], ravi: [], say: "Asha picks up the pen (locks pen)." },
  { asha: ["pen"], ravi: ["book"], say: "Ravi picks up the book (locks book)." },
  { asha: ["pen"], ravi: ["book"], wantA: "book", say: "Asha wants the book: Ravi has it. Asha waits (BLOCKED)." },
  { asha: ["pen"], ravi: ["book"], wantA: "book", wantR: "pen", say: "Ravi wants the pen: Asha has it. Ravi waits (BLOCKED). Each waits for the other, for ever: DEADLOCK." },
];
const ORDERED = [
  { asha: ["pen"], ravi: [], say: "Asha picks up the pen first." },
  { asha: ["pen"], ravi: [], wantR: "pen", say: "Ravi also starts with the pen: Asha has it, so Ravi waits, holding nothing." },
  { asha: ["pen", "book"], ravi: [], wantR: "pen", say: "Asha takes the book too and does her homework." },
  { asha: [], ravi: ["pen", "book"], say: "Asha puts both down. Ravi gets the pen, then the book. Nobody is stuck." },
];
function Deadlock() {
  const [fix, setFix] = useState(false);
  const [k, setK] = useState(0);
  const steps = fix ? ORDERED : STUCK;
  const s = steps[k - 1] || { asha: [], ravi: [] };
  const done = k >= steps.length;
  const Person = ({ who, has, want, col }) => (
    <div style={{ flex: "1 1 180px", border: `2px solid ${want ? T.red : col}`, borderRadius: 12, padding: 10, background: tint(want ? T.red : col, "0A") }}>
      <div style={{ fontWeight: 700, color: col }}>{who}</div>
      <div style={{ fontSize: 13.5 }}>holds: {has.length ? has.map((x) => (x === "pen" ? "🖊️ pen" : "📕 book")).join(", ") : "nothing"}</div>
      {want && <div style={{ fontSize: 13.5, color: T.red }}>waiting for the {want} ⏳</div>}
    </div>
  );
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => { setFix(false); setK(0); }} style={pill(!fix, T.red)}>Asha: pen then book · Ravi: book then pen</button>
        <button onClick={() => { setFix(true); setK(0); }} style={pill(fix, T.green)}>both: pen then book</button>
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
        <Person who="Asha (thread 1)" has={s.asha} want={s.wantA} col={T.blue} />
        <Person who="Ravi (thread 2)" has={s.ravi} want={s.wantR} col={T.purple} />
      </div>
      <div style={{ fontSize: 14, color: done && !fix ? T.red : T.slate, margin: "8px 0" }}>{k ? `Step ${k}: ${s.say}` : "Each needs the pen AND the book to do the homework. Press Next."}</div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>↺</button>
        <button disabled={done} onClick={() => setK(k + 1)} style={btnStyle(done ? T.muted : T.navy, "#fff", done)}>Next ▶</button>
      </div>
    </div>
  );
}

// ── ReentrantLock: hold count ──
function HoldCount() {
  const [n, setN] = useState(0);
  const [log, setLog] = useState([]);
  const add = (x) => setLog((l) => [...l, x].slice(-6));
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => { setN(n + 1); add(`lock()      hold count ${n + 1}`); }} style={pill(false, T.green)}>lock.lock()</button>
        <button onClick={() => { if (n) { setN(n - 1); add(`unlock()    hold count ${n - 1}`); } else add("unlock()    IllegalMonitorStateException: you don't hold it"); }} style={pill(false, T.orange)}>lock.unlock()</button>
        <button onClick={() => add(`isLocked(): ${n > 0}`)} style={pill(false, T.blue)}>lock.isLocked()</button>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
        <div style={{ fontSize: 34 }}>{n ? "🔒" : "🔓"}</div>
        <div style={{ fontSize: 14, color: T.slate }}>{n ? `Held by main, ${n} time${n > 1 ? "s" : ""}. Other threads must wait until every lock() has its unlock().` : "Free: the next thread that calls lock() gets it."}</div>
      </div>
      <div style={{ ...term(false), marginTop: 8, minHeight: 22 }}>{log.join("\n") || " "}</div>
    </div>
  );
}

// ── synchronized vs ReentrantLock ──
const ROWS = [
  ["Written as", "a keyword: synchronized", "an object: new ReentrantLock()"],
  ["Lock and unlock", "automatic, at { and }", "you call lock() and unlock()"],
  ["Forgetting to unlock", "impossible", "the lock stays held: always unlock() in finally"],
  ["Try without waiting", "no: a thread waits as long as it takes", "tryLock(): true or false at once"],
  ["Wait at most some time", "no", "tryLock(1, TimeUnit.SECONDS)"],
  ["Fair (first come, first served)", "no", "new ReentrantLock(true)"],
  ["Reentrant (same thread again)", "yes", "yes: getHoldCount() counts"],
];
function Compare() {
  const [k, setK] = useState(null);
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5, margin: "6px 0 10px" }}>
      <thead><tr>{["", "synchronized", "ReentrantLock"].map((h) => <th key={h} style={{ textAlign: "left", padding: "6px 8px", border: `1px solid ${T.border}`, background: T.deep }}>{h}</th>)}</tr></thead>
      <tbody>{ROWS.map((r, i) => (
        <tr key={r[0]} onClick={() => setK(i)} style={{ cursor: "pointer", background: k === i ? tint(T.amber, "20") : T.card }}>
          {r.map((c, j) => <td key={j} style={{ padding: "6px 8px", border: `1px solid ${T.border}`, fontWeight: j ? 400 : 700 }}>{c}</td>)}
        </tr>
      ))}</tbody>
    </table>
  );
}

// ── Exercises ──
const LOCKED = `import java.util.concurrent.locks.ReentrantLock;

class Counter {
    private int count = 0;
    private final ReentrantLock lock = new ReentrantLock();

    void increment() {
        lock.lock();
        try {
            int temp = count;
            Thread.yield();
            count = temp + 1;
        } finally {
            lock.unlock();
        }
    }

    int get() {
        return count;
    }
}

class Adder implements Runnable {
    Counter c;

    Adder(Counter c) {
        this.c = c;
    }

    public void run() {
        for (int i = 0; i < 1000; i++) {
            c.increment();
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Counter c = new Counter();
        Thread a = new Thread(new Adder(c));
        Thread b = new Thread(new Adder(c));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("Count: " + c.get());
    }
}`;

const DEAD_BUG = `class Item {
    String name;

    Item(String name) {
        this.name = name;
    }
}

class Friend implements Runnable {
    String name;
    Item first;
    Item second;

    Friend(String name, Item first, Item second) {
        this.name = name;
        this.first = first;
        this.second = second;
    }

    public void run() {
        synchronized (first) {
            System.out.println(name + " picks up the " + first.name);
            try {
                Thread.sleep(50);
            } catch (InterruptedException e) {
                System.out.println("Interrupted");
            }
            synchronized (second) {
                System.out.println(name + " has both and does the homework");
            }
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Item pen = new Item("pen");
        Item book = new Item("book");
        Thread asha = new Thread(new Friend("Asha", pen, book));
        Thread ravi = new Thread(new Friend("Ravi", book, pen));
        asha.start();
        ravi.start();
        asha.join();
        ravi.join();
        System.out.println("Homework done");
    }
}`;
const DEAD_FIX = DEAD_BUG.replace(`new Friend("Ravi", book, pen)`, `new Friend("Ravi", pen, book)`);
const outLines = (out) => out.replace(/\r/g, "").split("\n").map((x) => x.trimEnd()).filter(Boolean);
const deadCheck = (out) => {
  const l = outLines(out);
  for (const who of ["Asha", "Ravi"]) {
    const mine = l.filter((x) => x.startsWith(who + " "));
    if (mine.length !== 2 || mine[0] !== `${who} picks up the pen` || mine[1] !== `${who} has both and does the homework`) return `${who} should print "${who} picks up the pen", then "${who} has both and does the homework". Do both friends pick up the pen first?`;
  }
  if (l[l.length - 1] !== "Homework done") return "The last line should be Homework done.";
  return l.length === 5 ? null : `Expected 5 lines, got ${l.length}.`;
};

const TRY = `import java.util.concurrent.locks.ReentrantLock;

class Visitor implements Runnable {
    public void run() {
        if (Main.printer.tryLock()) {
            System.out.println("Visitor: printing");
            Main.printer.unlock();
        } else {
            System.out.println("Visitor: printer busy, will come back");
        }
    }
}

public class Main {
    static ReentrantLock printer = new ReentrantLock();

    public static void main(String[] args) throws InterruptedException {
        printer.lock();
        printer.lock();
        System.out.println("Hold count: " + printer.getHoldCount());
        Thread v1 = new Thread(new Visitor());
        v1.start();
        v1.join();
        printer.unlock();
        System.out.println("Hold count: " + printer.getHoldCount());
        printer.unlock();
        Thread v2 = new Thread(new Visitor());
        v2.start();
        v2.join();
    }
}`;

export const EXERCISES = {
  locked: {
    id: "locked", kind: "type", title: "A counter with a ReentrantLock",
    task: <><strong>The question:</strong> two threads each add 1 a thousand times to one counter; protect the read and the write with a ReentrantLock (unlocked in finally, whatever happens) so the count is exactly 2000.</>,
    show: LOCKED, typeLines: [5, 8, 14, 37, 46], solution: LOCKED,
    tests: [{ expect: "Count: 2000" }],
    requires: [{ re: /lock\s*\.\s*lock\s*\(\s*\)/, msg: "Take the lock: lock.lock();" }, { re: /finally\s*\{\s*lock\s*\.\s*unlock\s*\(\s*\)/, msg: "Give it back in finally: finally { lock.unlock(); }" }],
    forbids: [{ re: /synchronized/, msg: "Use the ReentrantLock here, not synchronized." }],
    hints: ["private final ReentrantLock lock = new ReentrantLock();", "lock.lock();  then, in finally,  lock.unlock();", "Line 37 is the class line: public class Main {  and line 46 prints: System.out.println(\"Count: \" + c.get());"],
  },
  fixDeadlock: {
    id: "fixDeadlock", kind: "fix", title: "Bug: the homework never gets done",
    task: <><strong>The question:</strong> Asha and Ravi each need the pen and the book; the program must end with <code>Homework done</code>. Run it: it hangs until it is stopped for running too long. Asha locks pen then book, Ravi book then pen: a deadlock. Change one line so both lock in the same order.</>,
    starter: DEAD_BUG, solution: DEAD_FIX,
    expectNote: { sample: "Asha picks up the pen\nAsha has both and does the homework\nRavi picks up the pen\nRavi has both and does the homework\nHomework done", note: "Ravi may go first. Each friend's two lines stay in order, and Homework done is last." },
    tests: [{ label: "No deadlock", check: deadCheck }],
    hints: ["Look at the order of the Items given to each Friend.", "Ravi too: new Friend(\"Ravi\", pen, book)"],
  },
  traceTry: {
    id: "traceTry", kind: "predict", title: "Predict: hold counts and tryLock()",
    task: <><strong>The question:</strong> main locks the printer twice (a ReentrantLock lets the same thread do that), then a visitor thread tries the printer with <code>tryLock()</code>, which never waits. main unlocks once, prints the count, unlocks again, and a second visitor tries. What are the four lines?</>,
    code: TRY, solution: "Hold count: 2\nVisitor: printer busy, will come back\nHold count: 1\nVisitor: printing",
    hints: ["Two lock() calls by main: hold count 2. While main holds it, tryLock() from another thread returns false at once.", "After the second unlock() the lock is free, so the second visitor's tryLock() is true."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Deadlock", kicker: "STUCK FOR EVER", title: "Two friends, one pen, one book",
    blocks: [
      <P>Locks stop races, but two threads that each hold one lock and wait for the other's are stuck for good. That is a <strong>deadlock</strong>. Step through it, then try the fix:</P>,
      <Deadlock />,
      <Note color={T.red} icon="🔗">A deadlock needs four things at once: locks only one thread can hold; a thread <em>holds</em> one lock while it <em>waits</em> for another; nobody can take a lock away; and a <em>circle</em> of waiting (Asha waits for Ravi, Ravi for Asha). Break any one and it cannot happen. The easiest to break: the circle, by always taking locks in the same order.</Note>,
      <KeyIdea>Deadlock = a circle of threads each holding a lock the next one wants. Cure: every thread takes the locks in one agreed order (or uses tryLock and gives up).</KeyIdea>,
    ],
  },
  {
    label: "ReentrantLock", kicker: "A LOCK YOU HOLD IN YOUR HAND", title: "lock(), unlock(), and why finally",
    blocks: [
      <P><code>java.util.concurrent.locks.ReentrantLock</code> is a lock as an object. You call <code>lock()</code> before the critical section and <code>unlock()</code> after. "Reentrant": the thread that holds it can lock it again, and must unlock as many times. Click:</P>,
      <HoldCount />,
      <div style={pre}>{`lock.lock();
try {
    // critical section
} finally {
    lock.unlock();      // runs even if the try throws (Lesson 10.4)
}`}</div>,
      <KeyIdea>Always pair lock() with unlock() in a finally block. A lock that is never unlocked blocks every other thread for ever.</KeyIdea>,
    ],
  },
  {
    label: "vs synchronized", kicker: "WHICH ONE?", title: "synchronized or ReentrantLock",
    blocks: [
      <P>Both give one-thread-at-a-time. ReentrantLock adds choices synchronized doesn't have. Click a row to mark it as you read:</P>,
      <Compare />,
      <div style={pre}>{`if (lock.tryLock()) {          // got it? never waits
    try { print(); } finally { lock.unlock(); }
} else {
    System.out.println("Printer busy, will come back");
}`}</div>,
      <KeyIdea>Use synchronized for simple cases (it can't be forgotten). Use ReentrantLock when you need tryLock(), a time limit or fairness, and unlock it in finally.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Locks you control",
    blocks: [
      <P>Type a counter guarded by a ReentrantLock, break a deadlock by ordering the locks, and predict what tryLock() says.</P>,
      E.locked,
      E.fixDeadlock,
      E.traceTry,
      <KeyIdea>The syllabus pairs these two: synchronized and ReentrantLock do the same job; know how each is written and when to choose which.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What is a deadlock?", options: ["A thread that has ended", "Threads each holding a lock and waiting for one another for ever", "A race on a counter", "A thread with priority 1"], answer: 1, explain: "A circle of waiting: nobody can go on." },
  { q: "The simplest way to prevent a deadlock between two locks?", options: ["Raise the priorities", "Every thread takes the locks in the same order", "Use more threads", "Call run() instead of start()"], answer: 1, explain: "A fixed order breaks the circle of waiting." },
  { q: "Where should lock.unlock() go?", options: ["At the end of the method", "In a finally block", "Before lock()", "In main"], answer: 1, explain: "finally runs even when the critical section throws." },
  { q: "lock.tryLock() when another thread holds the lock…", options: ["Waits until it is free", "Returns false at once", "Throws an exception", "Takes the lock away"], answer: 1, explain: "tryLock never waits (without a time limit)." },
];

export default function Unit11_5(props) {
  return (
    <LessonShell {...props} unitId="Unit11_5" crumb="MODULE 11 › LESSON 11.5" title="Deadlock and ReentrantLock"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 11.6 — Classes Inside Classes", text: "A Runnable that lives inside the class whose data it changes: static nested, inner and anonymous classes." }} />
  );
}
