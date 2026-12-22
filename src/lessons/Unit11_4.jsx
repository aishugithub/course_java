import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });

// ── The race, step by step ──
// Each step: who acts, what it does, then the values after it.
const RACE = [
  { who: "A", act: "reads count into temp", a: 5, b: null, c: 5 },
  { who: "B", act: "reads count into temp", a: 5, b: 5, c: 5 },
  { who: "B", act: "writes temp + 1", a: 5, b: 5, c: 6 },
  { who: "A", act: "writes temp + 1", a: 5, b: 5, c: 6 },
];
const SAFE = [
  { who: "A", act: "takes the lock, reads count", a: 5, b: null, c: 5, lock: "A" },
  { who: "B", act: "wants the lock: BLOCKED", a: 5, b: null, c: 5, lock: "A", wait: true },
  { who: "A", act: "writes temp + 1, gives the lock back", a: 5, b: null, c: 6, lock: null },
  { who: "B", act: "takes the lock, reads count", a: 5, b: 6, c: 6, lock: "B" },
  { who: "B", act: "writes temp + 1, gives the lock back", a: 5, b: 6, c: 7, lock: null },
];
function RaceStepper() {
  const [safe, setSafe] = useState(false);
  const [k, setK] = useState(0);
  const steps = safe ? SAFE : RACE;
  const s = steps[Math.min(k, steps.length) - 1];
  const done = k >= steps.length;
  const Box = ({ label, v, col }) => (
    <div style={{ border: `2px solid ${col}`, borderRadius: 10, padding: "6px 12px", minWidth: 96, textAlign: "center", background: tint(col, "0C") }}>
      <div style={{ fontFamily: MONO, fontSize: 10.5, color: col }}>{label}</div>
      <div style={{ fontFamily: CODE_FONT, fontSize: 20, fontWeight: 700 }}>{v ?? "-"}</div>
    </div>
  );
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => { setSafe(false); setK(0); }} style={pill(!safe, T.red)}>no lock</button>
        <button onClick={() => { setSafe(true); setK(0); }} style={pill(safe, T.green)}>synchronized</button>
      </div>
      <div style={pre}>{`${safe ? "synchronized " : ""}void increment() {
    int temp = count;     // 1. read
    count = temp + 1;     // 2. add and write back
}`}</div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <Box label="A's temp" v={s?.a} col={T.blue} />
        <Box label="count (shared)" v={s ? s.c : 5} col={T.teal} />
        <Box label="B's temp" v={s?.b} col={T.purple} />
        {safe && <div style={{ fontSize: 13.5, color: T.slate }}>🔒 lock: <strong>{s?.lock || "free"}</strong></div>}
      </div>
      <div style={{ fontSize: 14, color: s?.wait ? T.red : T.slate, margin: "8px 0" }}>{s ? `Step ${k}: thread ${s.who} ${s.act}.` : "count starts at 5. Threads A and B each add 1. Press Next."}</div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setK(0)} style={btnStyle(T.card, T.navy)}>↺</button>
        <button disabled={done} onClick={() => setK(k + 1)} style={btnStyle(done ? T.muted : T.navy, "#fff", done)}>Next ▶</button>
      </div>
      {done && <div style={{ fontSize: 14, marginTop: 8, color: safe ? T.green : T.red }}>{safe ? "Two increments, count is 7. B could not read until A had written." : "Two increments, but count is 6: B's update was overwritten. A lost update."}</div>}
    </div>
  );
}

// ── count++ is three instructions ──
function Bytecode() {
  const [show, setShow] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <button onClick={() => setShow(!show)} style={pill(show, T.orange)}>{show ? "hide" : "show"} the bytecode of count++</button>
      {show && <div style={pre}>{`count++;              // one line of Java ...

aload_0               // ... is several bytecode instructions (Lesson 2.2)
getfield count        // 1. READ count
iconst_1
iadd                  // 2. ADD 1
putfield count        // 3. WRITE it back`}</div>}
      <div style={{ fontSize: 14, color: T.slate }}>The scheduler may switch threads between any two instructions. A switch between the READ and the WRITE is all it takes.</div>
    </div>
  );
}

// ── Method or block? ──
function MethodOrBlock() {
  const [blk, setBlk] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setBlk(false)} style={pill(!blk, T.blue)}>synchronized method</button>
        <button onClick={() => setBlk(true)} style={pill(blk, T.purple)}>synchronized block</button>
      </div>
      <div style={pre}>{blk ? `void book(String name) {
    System.out.println(name + " is at the counter");   // anyone, any time
    synchronized (this) {                              // one thread at a time
        if (seatsLeft > 0) {
            seatsLeft = seatsLeft - 1;
        }
    }
}` : `synchronized void book(String name) {                 // the whole method is locked
    System.out.println(name + " is at the counter");
    if (seatsLeft > 0) {
        seatsLeft = seatsLeft - 1;
    }
}`}</div>
      <div style={{ fontSize: 14, color: T.slate }}>{blk ? "Only the lines that touch the shared seats are locked; the greeting runs freely. synchronized (x) names the object whose lock is used: this, or any shared object." : "The thread takes this object's lock when the method starts and gives it back when it returns, even if it throws."}</div>
    </div>
  );
}

// ── Exercises ──
const BANK = `class Account {
    int balance = 0;

    synchronized void deposit(int amount) {
        int old = balance;
        Thread.yield();
        balance = old + amount;
    }
}

class Depositor implements Runnable {
    Account acc;

    Depositor(Account acc) {
        this.acc = acc;
    }

    public void run() {
        for (int i = 0; i < 100; i++) {
            acc.deposit(10);
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Account acc = new Account();
        Thread dad = new Thread(new Depositor(acc), "Dad");
        Thread mom = new Thread(new Depositor(acc), "Mom");
        dad.start();
        mom.start();
        dad.join();
        mom.join();
        System.out.println("Balance: " + acc.balance);
    }
}`;

const HALL_BUG = `class Hall {
    int seatsLeft = 100;
    int sold = 0;

    void book() {
        if (seatsLeft > 0) {
            int left = seatsLeft;
            Thread.yield();
            seatsLeft = left - 1;
            sold = sold + 1;
        }
    }
}

class Window implements Runnable {
    Hall hall;

    Window(Hall hall) {
        this.hall = hall;
    }

    public void run() {
        for (int i = 0; i < 80; i++) {
            hall.book();
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Hall hall = new Hall();
        Thread w1 = new Thread(new Window(hall), "Window 1");
        Thread w2 = new Thread(new Window(hall), "Window 2");
        w1.start();
        w2.start();
        w1.join();
        w2.join();
        System.out.println("Tickets sold: " + hall.sold);
        System.out.println("Seats left: " + hall.seatsLeft);
    }
}`;
const HALL_FIX = HALL_BUG.replace(`    void book() {
        if (seatsLeft > 0) {
            int left = seatsLeft;
            Thread.yield();
            seatsLeft = left - 1;
            sold = sold + 1;
        }
    }`, `    void book() {
        synchronized (this) {
            if (seatsLeft > 0) {
                int left = seatsLeft;
                Thread.yield();
                seatsLeft = left - 1;
                sold = sold + 1;
            }
        }
    }`);

export const EXERCISES = {
  bank: {
    id: "bank", kind: "type", title: "Two depositors, one account",
    task: <><strong>The question:</strong> Dad and Mom each deposit 10 rupees a hundred times, at the same time, into the same account. No deposit may be lost: the balance must be exactly 2000.</>,
    show: BANK, typeLines: [4, 9, 20, 29, 33], solution: BANK,
    tests: [{ expect: "Balance: 2000" }],
    requires: [{ re: /synchronized\s+void\s+deposit/, msg: "Mark deposit synchronized." }],
    hints: ["synchronized void deposit(int amount) {", "Line 9 is the closing } of class Account.", "acc.deposit(10);  then  Thread mom = new Thread(new Depositor(acc), \"Mom\");  and  mom.join();"],
  },
  fixHall: {
    id: "fixHall", kind: "fix", title: "Bug: more tickets than seats",
    task: <><strong>The question:</strong> two booking windows sell from one hall of 100 seats, 80 tries each. The hall must end with <code>Tickets sold: 100</code> and <code>Seats left: 0</code>. Run it: it sells more tickets than there are seats, because the windows overwrite each other's seat count. Put the body of book() in a synchronized block.</>,
    starter: HALL_BUG, solution: HALL_FIX,
    tests: [{ expect: "Tickets sold: 100\nSeats left: 0" }],
    requires: [{ re: /synchronized/, msg: "Lock the seat check and update: synchronized (this) { ... }." }],
    hints: ["The check (seatsLeft > 0) and the update must happen with no other window in between.", "Inside book(): synchronized (this) { ...the whole if... }"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Race", kicker: "LOST UPDATES", title: "Two threads, one counter",
    blocks: [
      <P>Two threads each add 1 to the same counter. You'd expect the counter to grow by 2. Step through what can happen when the scheduler switches threads at the wrong moment:</P>,
      <RaceStepper />,
      <P>This is a <strong>race condition</strong>: the result depends on who runs when. The lines that read and change shared data are the <strong>critical section</strong>.</P>,
      <KeyIdea>Threads share objects. When two of them read-then-write the same field, one can overwrite the other's work, and the bug appears only sometimes.</KeyIdea>,
    ],
  },
  {
    label: "count++", kicker: "LOWER LEVEL", title: "Why count++ is not safe",
    blocks: [
      <P>It looks like one step. To the JVM it is three:</P>,
      <Bytecode />,
      <Note color={T.orange} icon="🧪">On a multi-core computer, a plain <code>count++</code> from two threads loses updates on its own. In this browser threads take turns only when one sleeps, yields or waits, so the programs here write the three steps out and put <code>Thread.yield()</code> between the read and the write. That opens the same gap every time, so you can see the race on every run.</Note>,
      <KeyIdea>Any read-change-write of shared data from more than one thread needs protection, even when it is a single line.</KeyIdea>,
    ],
  },
  {
    label: "synchronized", kicker: "ONE AT A TIME", title: "synchronized methods and blocks",
    blocks: [
      <P>Every object has one <strong>lock</strong> (a monitor). <code>synchronized</code> code runs only while holding it, so a second thread that arrives is BLOCKED (Lesson 11.3) until the first leaves. 🌍 One ATM cabin, one person inside: the queue waits at the door.</P>,
      <MethodOrBlock />,
      <Note color={T.purple} icon="🔒">The lock belongs to the <em>object</em>: two threads booking in two different Hall objects never wait for each other. A <code>static synchronized</code> method locks the class itself, shared by all objects.</Note>,
      <KeyIdea>synchronized method = lock the whole method on this. synchronized (obj) {"{ }"} = lock just the critical section on obj. Keep locked code short.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Lock the shared data",
    blocks: [
      <P>Type a safe bank account, then stop a booking hall from selling seats it doesn't have.</P>,
      E.bank,
      E.fixHall,
      <KeyIdea>Lab Experiment 7 is this lesson: the same counter with and without synchronized, 20000 expected.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What is a race condition?", options: ["Two threads with the same priority", "A result that depends on the order in which threads happen to run", "A thread that runs too fast", "A deadlock"], answer: 1, explain: "Shared data plus unlucky timing gives a different result from run to run." },
  { q: "Why can count++ lose updates with two threads?", options: ["++ is slow", "It is read, add and write: another thread can run in between", "int cannot be shared", "It throws an exception"], answer: 1, explain: "A switch between the read and the write overwrites the other thread's update." },
  { q: "Thread A is inside a synchronized method of object x. Thread B calls another synchronized method of x. B…", options: ["Runs at once", "Waits (BLOCKED) until A leaves", "Throws an exception", "Stops A"], answer: 1, explain: "Both methods need x's lock, and A holds it." },
  { q: "Which locks only a part of a method?", options: ["synchronized void m()", "static synchronized void m()", "synchronized (this) { ... }", "volatile"], answer: 2, explain: "A synchronized block locks just its own lines." },
];

export default function Unit11_4(props) {
  return (
    <LessonShell {...props} unitId="Unit11_4" crumb="MODULE 11 › LESSON 11.4" title="The Race: synchronized"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 11.5 — Deadlock and ReentrantLock", text: "Two friends, one pen, one book, and nobody lets go. Then a lock you can try, time and unlock yourself." }} />
  );
}
