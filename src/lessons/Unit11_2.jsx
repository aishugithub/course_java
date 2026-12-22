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

// ── The Need: one parent only ──
function OneParent() {
  const [way, setWay] = useState("thread");
  const t = way === "thread";
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setWay("thread")} style={pill(t, T.red)}>extends Device, Thread</button>
        <button onClick={() => setWay("run")} style={pill(!t, T.green)}>extends Device implements Runnable</button>
      </div>
      <div style={pre}>{t ? `class Alarm extends Device, Thread {     // an alarm IS a Device...
    public void run() { ring(); }
}` : `class Alarm extends Device implements Runnable {
    public void run() { ring(); }
}

Thread t = new Thread(new Alarm());      // a Thread runs the job
t.start();`}</div>
      <div style={term(t)}>{t ? "error: Syntax error on token \",\": a class extends only ONE class" : "Compiles. Alarm keeps its parent Device and still has a job a thread can run."}</div>
      <div style={{ fontSize: 14, color: T.slate, marginTop: 6 }}>{t ? "Java has single inheritance (Lesson 9.3). A class that already extends something cannot extend Thread too." : "Runnable is an interface (Lesson 9.5) with one method, run(). A class can implement it whatever it extends."}</div>
    </div>
  );
}

// ── Job vs worker: one Runnable, many threads ──
function JobWorkers() {
  const [n, setN] = useState(2);
  const names = ["Counter A", "Counter B", "Counter C"].slice(0, n);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontSize: 13.5, color: T.slate }}>Threads given the same job:</span>
        {[1, 2, 3].map((k) => <button key={k} onClick={() => setN(k)} style={pill(n === k, T.blue)}>{k}</button>)}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginTop: 10 }}>
        <div style={{ border: `2px solid ${T.purple}`, borderRadius: 10, padding: "8px 12px", background: tint(T.purple, "0C"), fontFamily: CODE_FONT, fontSize: 13 }}>📋 SellTickets job<br /><span style={{ fontSize: 11.5, color: T.purple }}>implements Runnable</span></div>
        <div style={{ color: T.muted }}>given to ▶</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {names.map((x) => <div key={x} style={{ border: `2px solid ${T.blue}`, borderRadius: 10, padding: "8px 12px", fontFamily: CODE_FONT, fontSize: 13, background: T.card }}>👷 {x}</div>)}
        </div>
      </div>
      <div style={pre}>{`SellTickets job = new SellTickets();
${names.map((x, i) => `Thread t${i + 1} = new Thread(job, "${x}");`).join("\n")}
${names.map((x, i) => `t${i + 1}.start();`).join(" ")}`}</div>
      <div style={{ fontSize: 14, color: T.slate }}>One job object, {n} worker{n > 1 ? "s" : ""}. All of them run the same run() on the same object, so they share its fields. That's useful (one pile of tickets) and dangerous (Lesson 11.4).</div>
    </div>
  );
}

// ── join and sleep on a timeline ──
function JoinTimeline() {
  const [join, setJoin] = useState(false);
  const out = join
    ? ["Worker: packing 1", "Worker: packing 2", "Worker: packing 3", "main: all 3 boxes packed"]
    : ["main: all 0 boxes packed", "Worker: packing 1", "Worker: packing 2", "Worker: packing 3"];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setJoin(false)} style={pill(!join, T.red)}>no join()</button>
        <button onClick={() => setJoin(true)} style={pill(join, T.green)}>w.join()</button>
      </div>
      <div style={pre}>{`w.start();${join ? "\nw.join();                     // main waits here" : ""}
System.out.println("main: all " + job.packed + " boxes packed");`}</div>
      <div style={{ display: "grid", gap: 4 }}>
        {[["main", T.navy, join ? [[0, 8, "waits"], [80, 100, "prints"]] : [[0, 15, "prints"]]], ["Worker", T.green, [[5, 80, "packs, sleep(200) between boxes"]]]].map(([who, col, bars]) => (
          <div key={who} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 60, fontFamily: CODE_FONT, fontSize: 12 }}>{who}</div>
            <div style={{ position: "relative", flex: 1, height: 22, background: T.deep, borderRadius: 6 }}>
              {bars.map(([a, b, l]) => <div key={l} style={{ position: "absolute", left: `${a}%`, width: `${b - a}%`, top: 0, bottom: 0, background: tint(l === "waits" ? T.muted : col, "40"), border: `1.5px solid ${l === "waits" ? T.muted : col}`, borderRadius: 6, fontSize: 11, padding: "2px 6px", overflow: "hidden", whiteSpace: "nowrap" }}>{l}</div>)}
            </div>
          </div>
        ))}
      </div>
      <div style={{ ...term(false), marginTop: 8 }}>{out.join("\n")}</div>
      <div style={{ fontSize: 14, color: join ? T.green : T.red, marginTop: 6 }}>{join ? "join() holds main until the worker's run() has returned, so the count is complete." : "main goes on at once and reads the count before the worker has packed anything."}</div>
    </div>
  );
}

// ── Exercises ──
const TIMER = `class Countdown implements Runnable {
    public void run() {
        for (int i = 3; i >= 1; i--) {
            System.out.println(Thread.currentThread().getName() + ": " + i);
            try {
                Thread.sleep(100);
            } catch (InterruptedException e) {
                System.out.println("Interrupted");
            }
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Countdown job = new Countdown();
        Thread t = new Thread(job, "Rocket");
        t.start();
        t.join();
        System.out.println("Lift off!");
    }
}`;

const SUM_BUG = `class Adder implements Runnable {
    int sum = 0;

    public void run() {
        for (int i = 1; i <= 100; i++) {
            sum = sum + i;
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Adder job = new Adder();
        Thread t = new Thread(job, "Adder");
        t.start();
        System.out.println("Sum of 1 to 100 = " + job.sum);
    }
}`;
const SUM_FIX = SUM_BUG.replace("        t.start();\n", "        t.start();\n        t.join();\n");

const TWO = `class Greeting implements Runnable {
    public void run() {
        String me = Thread.currentThread().getName();
        for (int i = 1; i <= 3; i++) {
            System.out.println(me + " says hello " + i);
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Greeting job = new Greeting();
        Thread a = new Thread(job, "Asha");
        Thread b = new Thread(job, "Ravi");
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("Both said hello");
    }
}`;

const lines = (out) => out.replace(/\r/g, "").split("\n").map((x) => x.trimEnd()).filter(Boolean);
const twoCheck = (out) => {
  const l = lines(out);
  for (const who of ["Asha", "Ravi"]) {
    const mine = l.filter((x) => x.startsWith(who + " "));
    if (mine.length !== 3 || mine.some((x, i) => x !== `${who} says hello ${i + 1}`)) return `${who} should say hello 1, 2, 3, in that order. Is the thread named "${who}" and started?`;
  }
  if (l[l.length - 1] !== "Both said hello") return "The last line should be Both said hello: join() both threads before it.";
  if (l.length !== 7) return `Expected 7 lines, got ${l.length}.`;
  return null;
};

export const EXERCISES = {
  timer: {
    id: "timer", kind: "type", title: "A countdown job",
    task: <><strong>The question:</strong> count down 3, 2, 1 on a thread named Rocket, pausing a tenth of a second between numbers, and print <code>Lift off!</code> only once the countdown has finished.</>,
    show: TIMER, typeLines: [1, 6, 15, 17, 19], solution: TIMER,
    tests: [{ expect: "Rocket: 3\nRocket: 2\nRocket: 1\nLift off!" }],
    requires: [{ re: /implements\s+Runnable\b/, msg: "Countdown implements Runnable." }, { re: /Thread\s*\.\s*sleep\s*\(/, msg: "Pause with Thread.sleep(100);" }],
    hints: ["Line 15 is the main method line: public static void main(String[] args) throws InterruptedException {", "class Countdown implements Runnable {  and  Thread.sleep(100);", "Thread t = new Thread(job, \"Rocket\");  then  t.join();"],
  },
  fixSum: {
    id: "fixSum", kind: "fix", title: "Bug: the sum is 0",
    task: <><strong>The question:</strong> a thread adds up 1 to 100, and main must print <code>Sum of 1 to 100 = 5050</code>. It prints 0: main reads the sum before the thread has done its work. Make main wait.</>,
    starter: SUM_BUG, solution: SUM_FIX,
    tests: [{ expect: "Sum of 1 to 100 = 5050" }],
    requires: [{ re: /\bt\s*\.\s*join\s*\(\s*\)/, msg: "Wait for the thread with t.join(); before printing." }],
    hints: ["Which call makes main wait for a thread?", "t.join(); right after t.start();"],
  },
  twoHello: {
    id: "twoHello", kind: "type", title: "One job, two threads",
    task: <><strong>The question:</strong> give one Greeting job to two threads, Asha and Ravi, so each says hello three times, and print <code>Both said hello</code> after both have finished. Their lines may come in either order, or mixed.</>,
    show: TWO, typeLines: [3, 13, 14, 16, 18], solution: TWO,
    expectNote: { sample: "Asha says hello 1\nAsha says hello 2\nAsha says hello 3\nRavi says hello 1\nRavi says hello 2\nRavi says hello 3\nBoth said hello", note: "Asha's and Ravi's lines may change places or mix. Each keeps 1, 2, 3 in order, and the last line is always last." },
    tests: [{ label: "Both threads", check: twoCheck }],
    requires: [{ re: /new\s+Thread\s*\(\s*job\s*,\s*"Ravi"\s*\)/, msg: "Give the same job to Ravi's thread: new Thread(job, \"Ravi\")." }],
    hints: ["String me = Thread.currentThread().getName();", "Thread a = new Thread(job, \"Asha\");  and  Thread b = new Thread(job, \"Ravi\");", "b.start();  and  b.join();"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "WAY 2", title: "When your class already has a parent",
    blocks: [
      <P>Lesson 11.1's way needs <code>extends Thread</code>. But an Alarm is a Device first. Try giving it two parents:</P>,
      <OneParent />,
      <KeyIdea>Runnable separates the <em>job</em> (run()) from the <em>worker</em> (the Thread). implement Runnable, then pass the job to <code>new Thread(job)</code>.</KeyIdea>,
    ],
  },
  {
    label: "Job & Workers", kicker: "ONE JOB, MANY THREADS", title: "new Thread(job, \"name\")",
    blocks: [
      <P>A Runnable is not a thread. It is a job card. Hand the same card to as many threads as you like:</P>,
      <JobWorkers />,
      <div style={{ ...pre, whiteSpace: "pre-wrap" }}>{`new Thread(job)            // name chosen by Java: Thread-0, Thread-1, ...
new Thread(job, "Asha")    // your own name`}</div>,
      <Note color={T.blue} icon="📊">Extend Thread or implement Runnable? Prefer <strong>Runnable</strong>: your class stays free to extend another class, and one job can be shared by many threads. Extend Thread only for a quick thread that needs nothing else.</Note>,
      <KeyIdea>Every thread made from the same Runnable object runs the same run() on the same fields.</KeyIdea>,
    ],
  },
  {
    label: "join & sleep", kicker: "WAIT AND PAUSE", title: "join() waits, sleep() pauses",
    blocks: [
      <P><code>t.join()</code> makes the <em>calling</em> thread wait for t to finish. <code>Thread.sleep(200)</code> pauses the <em>current</em> thread for 200 milliseconds and lets others run. Switch join on and off:</P>,
      <JoinTimeline />,
      <Note color={T.red} icon="⚠️">Both may throw <code>InterruptedException</code> (a checked exception, Lesson 10.5). main can say <code>throws InterruptedException</code>, but <code>run()</code> cannot add a throws clause (it overrides Runnable's run(), which throws nothing), so inside run() use <code>try {"{"} Thread.sleep(100); {"}"} catch (InterruptedException e) {"{"} ... {"}"}</code>.</Note>,
      <KeyIdea>Start the threads first, then join() them. sleep() is for pauses, never for waiting on another thread: only join() is sure.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Jobs, workers and waiting",
    blocks: [
      <P>Type a countdown job, make main wait for a sum, and share one job between two threads.</P>,
      E.timer,
      E.fixSum,
      E.twoHello,
      <KeyIdea>Lab Experiment 5's second thread is exactly this: a class that implements Runnable, given to <code>new Thread(...)</code>.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Why is implementing Runnable often better than extending Thread?", options: ["Runnable threads are faster", "The class can still extend another class", "Runnable needs no run() method", "Thread is deprecated"], answer: 1, explain: "Java allows one parent class; an interface leaves that slot free." },
  { q: "Countdown implements Runnable. How do you run it on a new thread?", options: ["new Countdown().start()", "new Thread(new Countdown()).start()", "new Countdown().run()", "Thread.run(new Countdown())"], answer: 1, explain: "A Runnable has no start(): give it to a Thread and start the Thread." },
  { q: "Inside run(), Thread.sleep(100) needs…", options: ["throws InterruptedException on run()", "a try/catch for InterruptedException", "nothing", "a synchronized block"], answer: 1, explain: "run() overrides a method with no throws clause, so it must catch the checked exception." },
  { q: "main calls t.start() and then prints a field t's job fills in. To be sure the field is complete, main must first call…", options: ["t.sleep()", "t.run()", "t.join()", "Thread.yield()"], answer: 2, explain: "join() waits until the thread has finished its run()." },
];

export default function Unit11_2(props) {
  return (
    <LessonShell {...props} unitId="Unit11_2" crumb="MODULE 11 › LESSON 11.2" title="Runnable, join() and sleep()"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 11.3 — A Thread's Life Cycle", text: "NEW, RUNNABLE, BLOCKED, WAITING, TERMINATED: follow one thread from birth to end, and ask it where it is." }} />
  );
}
