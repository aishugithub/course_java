import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });

// ── The life-cycle machine ──
// "READY" and "RUNNING" are both Thread.State.RUNNABLE in Java.
const STATES = {
  NEW: { col: T.muted, java: "NEW", d: "The Thread object exists; start() not called yet." },
  READY: { col: T.blue, java: "RUNNABLE", d: "Started and waiting for the scheduler to give it the CPU." },
  RUNNING: { col: T.green, java: "RUNNABLE", d: "Running its run() method on the CPU right now." },
  BLOCKED: { col: T.red, java: "BLOCKED", d: "Wants a lock (a synchronized method) that another thread holds." },
  WAITING: { col: T.orange, java: "WAITING", d: "Waiting with no time limit: for another thread to end (join), or for notify()." },
  TIMED: { col: T.yellow, java: "TIMED_WAITING", d: "Waiting for a set time: sleep(ms) or join(ms)." },
  TERMINATED: { col: T.navy, java: "TERMINATED", d: "run() has returned (or thrown). The thread is dead and cannot be started again." },
};
const EVENTS = [
  { from: "NEW", to: "READY", e: "t.start()" },
  { from: "READY", to: "RUNNING", e: "scheduler picks it" },
  { from: "RUNNING", to: "READY", e: "time slice ends / Thread.yield()" },
  { from: "RUNNING", to: "TIMED", e: "Thread.sleep(500)" },
  { from: "TIMED", to: "READY", e: "500 ms are up" },
  { from: "RUNNING", to: "WAITING", e: "other.join()" },
  { from: "WAITING", to: "READY", e: "the other thread ends" },
  { from: "RUNNING", to: "BLOCKED", e: "calls a synchronized method someone else is in" },
  { from: "BLOCKED", to: "READY", e: "the lock is free" },
  { from: "RUNNING", to: "TERMINATED", e: "run() returns" },
];
const LAYOUT = [["NEW", "READY", "RUNNING", "TERMINATED"], ["", "BLOCKED", "WAITING", "TIMED"]];

function LifeCycle() {
  const [st, setSt] = useState("NEW");
  const [log, setLog] = useState(["NEW"]);
  const go = (ev) => { setSt(ev.to); setLog((l) => [...l, ev.to].slice(-9)); };
  const reset = () => { setSt("NEW"); setLog(["NEW"]); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 8 }}>
        {LAYOUT.flat().map((k, i) => k ? (
          <div key={k} style={{ border: `2px solid ${STATES[k].col}`, borderRadius: 10, padding: "8px 6px", textAlign: "center", background: st === k ? tint(STATES[k].col, "30") : T.card, transform: st === k ? "scale(1.04)" : "none", transition: "all .25s" }}>
            <div style={{ fontWeight: 700, fontSize: 13.5, color: STATES[k].col }}>{st === k ? "🧵 " : ""}{k === "TIMED" ? "TIMED WAITING" : k}</div>
            <div style={{ fontFamily: MONO, fontSize: 9.5, color: T.muted }}>getState(): {STATES[k].java}</div>
          </div>
        ) : <div key={i} />)}
      </div>
      <div style={{ fontSize: 14, color: T.slate, margin: "10px 0 6px" }}><strong>{st}:</strong> {STATES[st].d}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {EVENTS.filter((ev) => ev.from === st).map((ev) => <button key={ev.e} onClick={() => go(ev)} style={pill(false, STATES[ev.to].col)}>{ev.e} ▶</button>)}
        {st === "TERMINATED" && <button onClick={() => setLog((l) => [...l, "start() again: IllegalThreadStateException"])} style={pill(false, T.red)}>t.start() again ▶</button>}
        <button onClick={reset} style={btnStyle(T.card, T.navy)}>↺ new thread</button>
      </div>
      <div style={{ ...term(false), marginTop: 8 }}>{log.join("  ▶  ")}</div>
    </div>
  );
}

// ── sleep vs join vs blocked: who wakes the thread? ──
const WAITS = [
  { k: "sleep", code: "Thread.sleep(500);", state: "TIMED_WAITING", wake: "The clock: after 500 ms it is ready again, whatever other threads do.", life: "The milk boils: you wait exactly 5 minutes." },
  { k: "join", code: "other.join();", state: "WAITING", wake: "The other thread finishing its run().", life: "You wait at the gate until your friend comes out, however long it takes." },
  { k: "lock", code: "account.deposit(100);   // synchronized, someone else inside", state: "BLOCKED", wake: "The thread inside leaving the synchronized method.", life: "One ATM cabin, someone inside: you wait at the door (Lesson 11.4)." },
];
function WhoWakes() {
  const [k, setK] = useState(0);
  const w = WAITS[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {WAITS.map((x, j) => <button key={x.k} onClick={() => setK(j)} style={pill(k === j, T.orange)}>{x.k}</button>)}
      </div>
      <div style={pre}>{w.code}</div>
      <div style={{ fontSize: 14, color: T.slate }}>State: <code>{w.state}</code>. Woken by: {w.wake}<br />🌍 {w.life}</div>
    </div>
  );
}

// ── Exercises ──
const NAP = `class Nap implements Runnable {
    public void run() {
        try {
            Thread.sleep(200);
        } catch (InterruptedException e) {
            System.out.println("Woken early");
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(new Nap(), "Napper");
        System.out.println("Made: " + t.getState());
        t.start();
        System.out.println("Started, alive: " + t.isAlive());
        t.join();
        System.out.println("After join: " + t.getState());
        System.out.println("Alive now: " + t.isAlive());
    }
}`;

const TWICE_BUG = `class Bell extends Thread {
    public void run() {
        System.out.println("Ring");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Bell b = new Bell();
        b.start();
        b.join();
        b.start();
        b.join();
        System.out.println("Two rings done");
    }
}`;
const TWICE_FIX = TWICE_BUG.replace("        b.start();\n        b.join();\n        System.out", "        b = new Bell();\n        b.start();\n        b.join();\n        System.out");

const PRIO = `class Job implements Runnable {
    public void run() {
        System.out.println("working");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(new Job(), "W");
        System.out.println(t.getName() + " " + t.getPriority() + " " + t.getState());
        t.setPriority(Thread.MAX_PRIORITY);
        t.start();
        t.join();
        System.out.println(t.getPriority() + " " + t.getState() + " " + t.isAlive());
    }
}`;

export const EXERCISES = {
  nap: {
    id: "nap", kind: "type", title: "Ask a thread where it is",
    task: <><strong>The question:</strong> follow a thread that naps for 0.2 seconds through its life: print its state when it is just made, whether it is alive once started, its state after main has waited for it, and whether it is still alive.</>,
    show: NAP, typeLines: [4, 14, 15, 18], solution: NAP,
    tests: [{ expect: "Made: NEW\nStarted, alive: true\nAfter join: TERMINATED\nAlive now: false" }],
    requires: [{ re: /getState\s*\(\s*\)/, msg: "Print the state with t.getState()." }],
    hints: ["Thread.sleep(200);  inside the try.", "Line 14 prints the state: System.out.println(\"Made: \" + t.getState());", "t.start();  and line 18: System.out.println(\"After join: \" + t.getState());"],
  },
  fixTwice: {
    id: "fixTwice", kind: "fix", title: "Bug: the bell won't ring twice",
    task: <><strong>The question:</strong> the bell must ring twice and then print <code>Two rings done</code>. The second <code>start()</code> stops the program with IllegalThreadStateException: a TERMINATED thread can never be started again. Ring the second time with a new Bell object.</>,
    starter: TWICE_BUG, solution: TWICE_FIX,
    tests: [{ expect: "Ring\nRing\nTwo rings done" }],
    hints: ["After the first join(), b is TERMINATED. Make a new thread object.", "b = new Bell(); before the second b.start();"],
  },
  tracePrio: {
    id: "tracePrio", kind: "predict", title: "Predict: name, priority, state",
    task: <><strong>The question:</strong> a thread named W is made, its priority raised to the highest, started and joined. Every thread starts with the normal priority 5; <code>Thread.MAX_PRIORITY</code> is 10. What are the three lines?</>,
    code: PRIO, solution: "W 5 NEW\nworking\n10 TERMINATED false",
    hints: ["Before start(): priority 5 (NORM_PRIORITY), state NEW.", "After join(): the priority stays 10; the thread is TERMINATED and not alive."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WHERE IS MY THREAD?", title: "Started is not the same as running",
    blocks: [
      <P>You called <code>start()</code>. Is the thread running now? Maybe, maybe not: there are more threads than CPU cores, so the <strong>scheduler</strong> lets them take turns. Between birth and death a thread moves through a few states. Drive one through its life:</P>,
      <LifeCycle />,
      <KeyIdea>NEW → (start) → RUNNABLE ⇄ BLOCKED / WAITING / TIMED_WAITING → TERMINATED. Java's RUNNABLE covers both "ready" and "running": only the scheduler knows which.</KeyIdea>,
    ],
  },
  {
    label: "Waiting", kicker: "THREE WAYS TO WAIT", title: "sleep, join and a lock",
    blocks: [
      <P>A thread that is not running is waiting for something. What it waits for decides its state, and who wakes it:</P>,
      <WhoWakes />,
      <Note color={T.blue} icon="🎚️">Priority (1 to 10, normal 5) is only a <em>hint</em> to the scheduler: <code>setPriority(Thread.MAX_PRIORITY)</code> does not promise the thread goes first. Never build a program on priorities; use join() and locks.</Note>,
      <KeyIdea>sleep → TIMED_WAITING (the clock wakes it). join → WAITING (the other thread's end wakes it). A busy lock → BLOCKED (the lock's release wakes it).</KeyIdea>,
    ],
  },
  {
    label: "getState()", kicker: "ASK IT", title: "getState() and isAlive()",
    blocks: [
      <P>A thread can tell you where it is: <code>t.getState()</code> returns a <code>Thread.State</code> (NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED), and <code>t.isAlive()</code> is true from start() until run() ends.</P>,
      <div style={pre}>{`Thread t = new Thread(job);
t.getState();   // NEW            isAlive(): false
t.start();
t.isAlive();    // true
t.join();
t.getState();   // TERMINATED     isAlive(): false`}</div>,
      <Note color={T.red} icon="⚠️">A state is a snapshot: by the time you print it, the thread may have moved on. That's why the program below prints the state only when it is sure: before start(), and after join().</Note>,
      <KeyIdea>NEW and TERMINATED are the two states you can be certain of. A TERMINATED thread is finished for good: start() again throws IllegalThreadStateException.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Follow a thread's life",
    blocks: [
      <P>Ask a thread its state, ring a bell twice without restarting a dead thread, and predict a priority.</P>,
      E.nap,
      E.fixTwice,
      E.tracePrio,
      <KeyIdea>The exam diagram of the life cycle is the machine in the first tab: draw the boxes, label every arrow with the call that causes it.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "State of a thread just after new Thread(job)?", options: ["RUNNABLE", "NEW", "WAITING", "TERMINATED"], answer: 1, explain: "start() has not been called yet." },
  { q: "A thread calls Thread.sleep(1000). Its state is…", options: ["BLOCKED", "WAITING", "TIMED_WAITING", "TERMINATED"], answer: 2, explain: "A wait with a time limit is TIMED_WAITING." },
  { q: "A thread wants a synchronized method another thread is inside. Its state is…", options: ["BLOCKED", "WAITING", "NEW", "RUNNABLE"], answer: 0, explain: "Waiting for a lock is BLOCKED." },
  { q: "What happens on start() of a TERMINATED thread?", options: ["It runs again", "Nothing", "IllegalThreadStateException", "It becomes NEW"], answer: 2, explain: "A thread can be started only once; make a new Thread object." },
];

export default function Unit11_3(props) {
  return (
    <LessonShell {...props} unitId="Unit11_3" crumb="MODULE 11 › LESSON 11.3" title="A Thread's Life Cycle"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 11.4 — The Race: synchronized", text: "Two threads, one counter, 2000 additions, and the answer is 1497. Find the lost updates, then lock them out." }} />
  );
}
