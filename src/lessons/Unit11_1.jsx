import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });
const kicker = { fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 };

// ── The Need: one counter vs two ──
const JOBS = [
  { name: "Print 300 hall tickets", secs: 6, col: T.blue },
  { name: "Answer a student at the window", secs: 1, col: T.green },
];
function Canteen() {
  const [two, setTwo] = useState(false);
  const total = two ? Math.max(...JOBS.map((j) => j.secs)) : JOBS.reduce((s, j) => s + j.secs, 0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setTwo(false)} style={pill(!two, T.orange)}>one thread (main only)</button>
        <button onClick={() => setTwo(true)} style={pill(two, T.green)}>two threads</button>
      </div>
      <div style={{ marginTop: 10, display: "grid", gap: 6 }}>
        {JOBS.map((j, i) => {
          const start = two ? 0 : JOBS.slice(0, i).reduce((s, x) => s + x.secs, 0);
          return (
            <div key={j.name}>
              <div style={{ fontSize: 13, color: T.slate }}>{two ? `Thread ${i + 1}: ` : "main: "}{j.name}</div>
              <div style={{ position: "relative", height: 22, background: T.deep, borderRadius: 6 }}>
                <div style={{ position: "absolute", left: `${(start / 7) * 100}%`, width: `${(j.secs / 7) * 100}%`, top: 0, bottom: 0, background: tint(j.col, "55"), border: `1.5px solid ${j.col}`, borderRadius: 6, transition: "left .4s" }} />
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ fontFamily: MONO, fontSize: 11, color: T.muted, marginTop: 4 }}>0 s {"·".repeat(3)} 7 s</div>
      <div style={{ fontSize: 14, color: two ? T.green : T.red, marginTop: 6 }}>
        {two ? `Both done in ${total} s. The student at the window is answered at once, while the printing goes on.` : `Done in ${total} s, and the student at the window waits 6 s for an answer: main is busy printing.`}
      </div>
    </div>
  );
}

// ── Process vs thread, and C vs Java ──
function Kitchen() {
  const [c, setC] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 260px", border: `2px solid ${T.teal}`, borderRadius: 12, padding: 10, background: tint(T.teal, "08") }}>
          <div style={{ fontWeight: 700, color: T.teal }}>Process = the kitchen</div>
          <div style={{ fontSize: 13.5, color: T.slate }}>A running program, with its own memory (the fridge, the shelves). Two programs are two kitchens: they share nothing.</div>
          <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
            {["main", "Thread-A", "Thread-B"].map((t) => <span key={t} style={{ fontFamily: CODE_FONT, fontSize: 12, border: `1.5px solid ${T.blue}`, borderRadius: 6, padding: "2px 8px", background: T.card }}>👩‍🍳 {t}</span>)}
          </div>
          <div style={{ fontSize: 13.5, color: T.slate, marginTop: 6 }}><strong>Threads = the cooks.</strong> Each has its own steps (its own call stack); all share the same fridge (the heap, the objects).</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
        <button onClick={() => setC(true)} style={pill(c, T.orange)}>threads in C</button>
        <button onClick={() => setC(false)} style={pill(!c, T.blue)}>threads in Java</button>
      </div>
      <div style={pre}>{c ? `#include <pthread.h>      /* a library, and Windows has its own */

void *work(void *arg) { printf("hello\\n"); return NULL; }

pthread_t t;
pthread_create(&t, NULL, work, NULL);
pthread_join(t, NULL);` : `class Worker extends Thread {      // threads are part of Java itself
    public void run() { System.out.println("hello"); }
}

Worker t = new Worker();
t.start();
t.join();`}</div>
      <div style={{ fontSize: 14, color: T.slate }}>{c ? "C has no threads of its own: you call an operating-system library, and the code changes from Linux to Windows." : "Java had threads from version 1.0 (\"multithreaded\" was one of its buzzwords, Lesson 1.5). The same program runs on every JVM."}</div>
    </div>
  );
}

// ── start() vs run(): two call stacks ──
function StartVsRun() {
  const [how, setHow] = useState("start");
  const st = how === "start";
  const Stack = ({ name, frames, col }) => (
    <div style={{ flex: "1 1 160px", border: `2px solid ${col}`, borderRadius: 10, padding: 8, background: tint(col, "08") }}>
      <div style={{ fontFamily: MONO, fontSize: 11, color: col, letterSpacing: 1 }}>{name}'S STACK</div>
      <div style={{ display: "flex", flexDirection: "column-reverse", gap: 4, marginTop: 6 }}>
        {frames.map((f) => <div key={f} style={{ fontFamily: CODE_FONT, fontSize: 12.5, background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, padding: "3px 8px" }}>{f}</div>)}
      </div>
    </div>
  );
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setHow("start")} style={pill(st, T.green)}>p.start()</button>
        <button onClick={() => setHow("run")} style={pill(!st, T.red)}>p.run()</button>
      </div>
      <div style={pre}>{`class Printer extends Thread {
    public void run() {
        System.out.println("run() on " + Thread.currentThread().getName());
    }
}

Printer p = new Printer();
p.setName("Printer");
p.${st ? "start" : "run"}();`}</div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Stack name="MAIN" col={T.navy} frames={st ? ["main()"] : ["main()", "run()"]} />
        {st && <Stack name="PRINTER" col={T.green} frames={["run()"]} />}
      </div>
      <div style={{ ...term(false), marginTop: 8 }}>{st ? "run() on Printer" : "run() on main"}</div>
      <div style={{ fontSize: 14, color: st ? T.green : T.red, marginTop: 6 }}>
        {st ? "start() asks the JVM for a new thread with its own stack. The new thread calls run(). main goes straight on to its next line." : "run() is just a method. main calls it, waits for it to return, and no second thread is ever made."}
      </div>
    </div>
  );
}

// ── Anatomy: three things to write ──
const PARTS = [
  { k: "extends Thread", d: "Your class is a Thread: it inherits start(), join(), getName(), setName() and the rest (Lesson 9.1)." },
  { k: "public void run()", d: "The thread's work. Override run() (Lesson 10.3): the new thread runs this method and ends when it returns." },
  { k: "start()", d: "Makes the new thread and has it call run(). Call it once per thread object: a second start() throws IllegalThreadStateException." },
  { k: "join()", d: "main waits here until that thread has finished. It may throw InterruptedException, so main says throws InterruptedException." },
];
function Anatomy() {
  const [k, setK] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={kicker}>CLICK EACH PART</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0" }}>
        {PARTS.map((x, j) => <button key={x.k} onClick={() => setK(j)} style={pill(k === j, T.blue)}>{x.k}</button>)}
      </div>
      <div style={{ fontSize: 14, color: T.slate, minHeight: 40 }}>{PARTS[k].d}</div>
    </div>
  );
}

// ── Exercises ──
const BELL = `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Bell b = new Bell();
        b.setName("Bell");
        System.out.println("Class starts");
        b.start();
        b.join();
        System.out.println("Class ends");
    }
}

class Bell extends Thread {
    public void run() {
        for (int i = 1; i <= 3; i++) {
            System.out.println("Ring " + i + " from " + Thread.currentThread().getName());
        }
    }
}`;

const RUN_BUG = `class Download extends Thread {
    public void run() {
        System.out.println("Downloading on " + Thread.currentThread().getName());
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Download d = new Download();
        d.setName("Downloader");
        d.run();
        d.join();
        System.out.println("Done on " + Thread.currentThread().getName());
    }
}`;
const RUN_FIX = RUN_BUG.replace("d.run();", "d.start();");

const TRACE = `class Greeter extends Thread {
    public void run() {
        System.out.println("Hello from " + getName());
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Greeter g = new Greeter();
        g.setName("G1");
        System.out.println("A");
        g.run();
        System.out.println("B");
        g.start();
        g.join();
        System.out.println("C " + g.isAlive());
    }
}`;

export const EXERCISES = {
  bell: {
    id: "bell", kind: "type", title: "The bell thread",
    task: <><strong>The question:</strong> make a Bell thread that rings three times, each ring saying it came from the thread named Bell, while main says when class starts and, only after the bell has finished, when class ends.</>,
    show: BELL, typeLines: [1, 6, 7, 12, 13], solution: BELL,
    tests: [{ expect: "Class starts\nRing 1 from Bell\nRing 2 from Bell\nRing 3 from Bell\nClass ends" }],
    requires: [{ re: /extends\s+Thread\b/, msg: "Bell extends Thread." }, { re: /\bb\s*\.\s*start\s*\(\s*\)/, msg: "Start the thread with b.start()." }],
    forbids: [{ re: /\bb\s*\.\s*run\s*\(\s*\)/, msg: "b.run() runs on main: call b.start()." }],
    hints: ["Line 1 is the class line: public class Main {", "class Bell extends Thread {  then  public void run() {", "b.start();  then  b.join();"],
  },
  fixRun: {
    id: "fixRun", kind: "fix", title: "Bug: the download runs on main",
    task: <><strong>The question:</strong> the download should happen on its own thread, so the program must print <code>Downloading on Downloader</code>, then <code>Done on main</code>. It prints <code>Downloading on main</code>: no new thread was made. Find the one word to change.</>,
    starter: RUN_BUG, solution: RUN_FIX,
    tests: [{ expect: "Downloading on Downloader\nDone on main" }],
    forbids: [{ re: /\bd\s*\.\s*run\s*\(\s*\)/, msg: "d.run() is an ordinary call on main." }],
    hints: ["Which call makes a new thread: run() or start()?", "d.start(); then d.join(); as before."],
  },
  traceRun: {
    id: "traceRun", kind: "predict", title: "Predict: run() first, then start()",
    task: <><strong>The question:</strong> the same Greeter is first called with <code>run()</code>, then started with <code>start()</code> and joined. getName() is the thread object's name (G1) either way. What are the four lines?</>,
    code: TRACE, solution: "A\nHello from G1\nB\nHello from G1\nC false",
    hints: ["g.run() is a plain method call: it prints at once, before B.", "After join() the thread has finished, so isAlive() is false."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "ONE THING AT A TIME?", title: "main can do only one thing at a time",
    blocks: [
      <P>Every program you have written runs on one path: main, line after line. While main prints 300 hall tickets, nothing else can happen, not even answering a student at the window. Compare one path with two:</P>,
      <Canteen />,
      <P>A <strong>thread</strong> is one path of execution inside a running program. main is a thread; you can start more, and they run at the same time.</P>,
      <Kitchen />,
      <KeyIdea>A process is a running program with its own memory. Threads are paths inside one process: each has its own stack, all share the same objects. More threads = more things at once.</KeyIdea>,
    ],
  },
  {
    label: "Thread class", kicker: "WAY 1", title: "extends Thread, run(), start()",
    blocks: [
      <P>The first way to make a thread: a class that <code>extends Thread</code> and overrides <code>run()</code>. Then make an object and call <code>start()</code>.</P>,
      <Anatomy />,
      <Note color={T.blue} icon="🏷️">Give your threads names with <code>setName("Bell")</code> (or the constructor <code>super("Bell")</code>). <code>Thread.currentThread()</code> is the thread running the current line, and its <code>getName()</code> tells you which path you are on. main's thread is called <code>main</code>.</Note>,
      <KeyIdea>extends Thread → override run() → start(). run() is the work; start() is what makes it a new thread.</KeyIdea>,
    ],
  },
  {
    label: "start vs run", kicker: "THE CLASSIC MISTAKE", title: "start() makes a thread, run() does not",
    blocks: [
      <P>Calling <code>run()</code> compiles and prints the same text, so the mistake hides. The thread's name gives it away. Switch between the two calls:</P>,
      <StartVsRun />,
      <Note color={T.red} icon="⚠️">A thread object can be started only once. A second <code>start()</code> on the same object throws <code>IllegalThreadStateException</code>. To do the job again, make a new thread object.</Note>,
      <KeyIdea>Never call run() yourself. Call start(): the JVM makes a new thread with its own stack, and that thread calls run().</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Your first threads",
    blocks: [
      <P>Type a thread, catch a run() that should be start(), and trace a program that does both.</P>,
      E.bell,
      E.fixRun,
      E.traceRun,
      <KeyIdea>Lab Experiment 5 begins exactly here: a class that extends Thread and prints 1 to 100 from its own run().</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "What is a thread?", options: ["A separate program with its own memory", "One path of execution inside a running program", "A kind of loop", "A class that cannot be extended"], answer: 1, explain: "Threads are paths inside one process; they share its objects." },
  { q: "Which call makes a new thread?", options: ["t.run()", "t.start()", "new Thread()", "t.join()"], answer: 1, explain: "new Thread() only makes the object; start() makes the thread, which then calls run()." },
  { q: "Printer p extends Thread. main calls p.run(). Which thread runs run()?", options: ["A new thread named Printer", "main", "No thread: it is an error", "Both"], answer: 1, explain: "run() is an ordinary method call, so it runs on main." },
  { q: "What does t.join() do?", options: ["Starts t", "Joins two threads into one", "Makes the calling thread wait until t has finished", "Stops t at once"], answer: 2, explain: "join() waits for the thread to end." },
];

export default function Unit11_1(props) {
  return (
    <LessonShell {...props} unitId="Unit11_1" crumb="MODULE 11 › LESSON 11.1" title="Two Things at Once: Threads and the Thread Class"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 11.2 — Runnable, join() and sleep()", text: "The job without the worker: implement Runnable, share one job between threads, and make them wait and pause." }} />
  );
}
