import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });

// ── The Mission ──
const NEEDS = [
  ["Three windows selling at the same time", "threads, start()", "11.1"],
  ["One job (serve my queue) given to each window", "Runnable, new Thread(job, name)", "11.2"],
  ["Report only after every window has closed", "join()", "11.2"],
  ["Never sell a seat twice, never more than 50", "a lock around the seat check", "11.4, 11.5"],
  ["The lock always given back", "lock() ... finally unlock()", "11.5"],
  ["Each window's job works on its own hall", "inner class Window, hall.new Window(...)", "11.6"],
];
function Mission() {
  const [done, setDone] = useState({});
  return (
    <div style={{ display: "grid", gap: 6, margin: "6px 0 10px" }}>
      {NEEDS.map(([need, tool, where], i) => (
        <div key={need} onClick={() => setDone({ ...done, [i]: !done[i] })} style={{ cursor: "pointer", display: "flex", gap: 10, alignItems: "center", border: `1.5px solid ${done[i] ? T.green : T.border}`, borderRadius: 10, padding: "8px 12px", background: done[i] ? tint(T.green, "0A") : T.card }}>
          <span style={{ fontSize: 18 }}>{done[i] ? "✅" : "⬜"}</span>
          <span style={{ flex: 1, fontSize: 14 }}>{need}</span>
          {done[i] && <span style={{ fontFamily: CODE_FONT, fontSize: 12.5, color: T.green }}>{tool}</span>}
          <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>{where}</span>
        </div>
      ))}
      <div style={{ fontSize: 13, color: T.muted }}>Name the tool for each need, then tap to check.</div>
    </div>
  );
}

// ── Build in steps ──
const STEPS = [
  { t: "v1: one window, no threads", why: "Works, but customers at windows 2 and 3 wait for window 1's whole queue.", code: `for (int i = 0; i < 60; i++) {
    hall.book();
}`, out: "Sold: 50\nRefused: 10" },
  { t: "v2: three window threads, no lock", why: "Fast, and wrong: windows read the same seat count and overwrite each other. The hall sells seats it doesn't have.", code: `Thread w1 = new Thread(hall.new Window(20), "Window 1");
Thread w2 = new Thread(hall.new Window(20), "Window 2");
Thread w3 = new Thread(hall.new Window(20), "Window 3");
w1.start(); w2.start(); w3.start();
w1.join();  w2.join();  w3.join();`, out: "Sold: 58\nRefused: 2   (50 seats!)" },
  { t: "v3: three threads, book() locked", why: "The check (seats left?) and the update happen with no other window in between: exactly 50 sold.", code: `void book() {
    lock.lock();
    try {
        if (seatsLeft > 0) { ... sell ... } else { refused++; }
    } finally {
        lock.unlock();
    }
}`, out: "Sold: 50\nRefused: 10" },
];
function Steps() {
  const [k, setK] = useState(0);
  const s = STEPS[k];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {STEPS.map((x, j) => <button key={x.t} onClick={() => setK(j)} style={pill(k === j, j === 1 ? T.red : T.blue)}>{x.t}</button>)}
      </div>
      <div style={pre}>{s.code}</div>
      <div style={term(k === 1)}>{s.out}</div>
      <div style={{ fontSize: 14, color: T.slate, marginTop: 6 }}>{s.why}</div>
    </div>
  );
}

// ── Play It: a simulated rush ──
function simulate(locked, windows, seats) {
  const w = windows.map((n, i) => ({ name: `Window ${i + 1}`, left: n, sold: 0, refused: 0, temp: null }));
  let seatsLeft = seats;
  for (let guard = 0; guard < 10000 && w.some((x) => x.left > 0 || x.temp !== null); guard++) {
    const busy = w.filter((x) => x.left > 0 || x.temp !== null);
    const x = busy[Math.floor(Math.random() * busy.length)];
    if (x.temp !== null) { seatsLeft = x.temp - 1; x.sold++; x.temp = null; continue; }
    x.left--;
    if (seatsLeft > 0) {
      if (locked) { seatsLeft--; x.sold++; } else x.temp = seatsLeft;
    } else x.refused++;
  }
  return { w, seatsLeft };
}
function Rush() {
  const [locked, setLocked] = useState(false);
  const [n, setN] = useState(3);
  const [res, setRes] = useState(null);
  const sold = res ? res.w.reduce((s, x) => s + x.sold, 0) : 0;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        <button onClick={() => { setLocked(false); setRes(null); }} style={pill(!locked, T.red)}>no lock</button>
        <button onClick={() => { setLocked(true); setRes(null); }} style={pill(locked, T.green)}>lock in book()</button>
        <span style={{ fontSize: 13.5, color: T.slate, marginLeft: 8 }}>windows:</span>
        {[2, 3, 4].map((k) => <button key={k} onClick={() => { setN(k); setRes(null); }} style={pill(n === k, T.blue)}>{k}</button>)}
        <button onClick={() => setRes(simulate(locked, Array(n).fill(20), 50))} style={btnStyle(T.navy, "#fff")}>▶ Open the booking</button>
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>50 seats, 20 customers at each window.</div>
      {res && (
        <>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
            {res.w.map((x) => (
              <div key={x.name} style={{ border: `1.5px solid ${T.blue}`, borderRadius: 10, padding: "6px 10px", fontSize: 13, background: T.card }}>
                <strong>{x.name}</strong><br />sold {x.sold} · refused {x.refused}
              </div>
            ))}
          </div>
          <div style={{ ...term(sold > 50), marginTop: 8 }}>{`Booking closed\nSold: ${sold}\nRefused: ${res.w.reduce((s, x) => s + x.refused, 0)}\nSeats left: ${res.seatsLeft}`}</div>
          <div style={{ fontSize: 14, color: sold > 50 ? T.red : T.green, marginTop: 6 }}>{sold > 50 ? `${sold - 50} customers hold tickets for seats that don't exist. Press again: the number changes every time.` : "Exactly 50 sold, however the windows take turns. Which window sold how many still changes from run to run."}</div>
        </>
      )}
    </div>
  );
}

// ── Exercises ──
const RUSH = `import java.util.concurrent.locks.ReentrantLock;

class Hall {
    private int seatsLeft;
    private int sold = 0;
    private int refused = 0;
    private final ReentrantLock lock = new ReentrantLock();

    Hall(int seats) {
        seatsLeft = seats;
    }

    void book() {
        lock.lock();
        try {
            if (seatsLeft > 0) {
                int left = seatsLeft;
                Thread.yield();
                seatsLeft = left - 1;
                sold++;
            } else {
                refused++;
            }
        } finally {
            lock.unlock();
        }
    }

    void report() {
        System.out.println("Sold: " + sold);
        System.out.println("Refused: " + refused);
        System.out.println("Seats left: " + seatsLeft);
    }

    class Window implements Runnable {
        int customers;

        Window(int customers) {
            this.customers = customers;
        }

        public void run() {
            for (int i = 0; i < customers; i++) {
                book();
            }
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Hall hall = new Hall(50);
        Thread w1 = new Thread(hall.new Window(20), "Window 1");
        Thread w2 = new Thread(hall.new Window(20), "Window 2");
        Thread w3 = new Thread(hall.new Window(20), "Window 3");
        w1.start();
        w2.start();
        w3.start();
        w1.join();
        w2.join();
        w3.join();
        System.out.println("Booking closed");
        hall.report();
    }
}`;

const RUSH4 = RUSH.replace(`        Thread w3 = new Thread(hall.new Window(20), "Window 3");
        w1.start();
        w2.start();
        w3.start();
        w1.join();
        w2.join();
        w3.join();`, `        Thread w3 = new Thread(hall.new Window(20), "Window 3");
        Thread w4 = new Thread(hall.new Window(30), "Window 4");
        w1.start();
        w2.start();
        w3.start();
        w4.start();
        w1.join();
        w2.join();
        w3.join();
        w4.join();`);

export const EXERCISES = {
  rush: {
    id: "rush", kind: "type", title: "The Ticket Rush",
    task: <><strong>The question:</strong> three booking windows (threads), 20 customers each, sell from one hall of 50 seats at the same time. No seat may be sold twice: the report must say 50 sold, 10 refused, 0 left, every run, and it must come only after all windows have closed.</>,
    show: RUSH, typeLines: [14, 25, 35, 53, 61, 62], solution: RUSH,
    tests: [{ expect: "Booking closed\nSold: 50\nRefused: 10\nSeats left: 0" }],
    requires: [{ re: /finally\s*\{\s*lock\s*\.\s*unlock\s*\(\s*\)/, msg: "Give the lock back in finally." }, { re: /hall\s*\.\s*new\s+Window\s*\(/, msg: "Make each Window from the hall: hall.new Window(20)." }],
    timeoutMs: 8000,
    hints: ["lock.lock();  at the top of book(), and  lock.unlock();  in finally.", "class Window implements Runnable {  and  Thread w1 = new Thread(hall.new Window(20), \"Window 1\");", "w3.join();  then line 62: System.out.println(\"Booking closed\");"],
  },
  rush4: {
    id: "rush4", kind: "modify", title: "Open a fourth window",
    task: <><strong>The question:</strong> the queue is long: open a fourth window, named Window 4, with 30 customers. The hall still has 50 seats, so the report must say <code>Sold: 50</code>, <code>Refused: 40</code>, <code>Seats left: 0</code>, after all four windows have closed.</>,
    starter: RUSH, solution: RUSH4,
    tests: [{ expect: "Booking closed\nSold: 50\nRefused: 40\nSeats left: 0" }],
    requires: [{ re: /new\s+Window\s*\(\s*30\s*\)/, msg: "Window 4 has 30 customers: hall.new Window(30)." }, { re: /w4\s*\.\s*join\s*\(\s*\)/, msg: "Wait for the fourth window too: w4.join();" }],
    timeoutMs: 8000,
    hints: ["Three lines to add: make w4, start it, join it.", "Thread w4 = new Thread(hall.new Window(30), \"Window 4\");"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "CAPSTONE", title: "Fifty seats, three windows, one rush",
    blocks: [
      <P>A new film opens. The hall has 50 seats. Three booking windows open at the same moment, with 20 customers at each. Your program sells the tickets: fast (all windows at once) and right (never seat 51). Here's what it needs and where you learned it:</P>,
      <Mission />,
      <KeyIdea>Threads give speed; locks give correctness; join gives a report you can trust.</KeyIdea>,
    ],
  },
  {
    label: "Build in Steps", kicker: "ONE IDEA AT A TIME", title: "One window, three windows, three locked windows",
    blocks: [
      <P>Three versions, each adding one idea. Look at v2's output closely:</P>,
      <Steps />,
      <KeyIdea>The bug in v2 is not in any single line: every line is right on its own. It is in the timing between threads, which is why races are found by thinking, not by reading.</KeyIdea>,
    ],
  },
  {
    label: "Play It", kicker: "OPEN THE BOOKING", title: "Run the rush",
    blocks: [
      <P>A simulation of the same program: each press shuffles the order in which windows take turns. Run it a few times without the lock, then with it, and with more windows:</P>,
      <Rush />,
      <Note color={T.blue} icon="📊">With the lock, the totals never change, but how many each window sold does. That's normal: the scheduler decides who serves the next customer. A thread program must be right in every order.</Note>,
      <KeyIdea>Test a thread program more than once. A race that hides in one run shows up in the next.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "THE FULL PROGRAM", title: "Sell every seat once",
    blocks: [
      <P>Type the full booking system, then open a fourth window. Module 11 in one program: Runnable, inner class, threads, join, ReentrantLock.</P>,
      E.rush,
      E.rush4,
      <Note color={T.purple} icon="🚀">Upgrades to try on your own: give book() a window name and print who sold the last seat; use <code>lock.tryLock()</code> so a window that finds the lock busy serves a waiting snack queue instead; replace the ReentrantLock with a <code>synchronized</code> book() and check the totals are the same.</Note>,
      <KeyIdea>Lab Experiments 5 and 7 are smaller versions of this: threads that count, and a counter that must not lose updates.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Without the lock, the hall sold 58 tickets for 50 seats. Why?", options: ["Too many customers", "Windows read the same seatsLeft and overwrote each other's update", "join() was missing", "The threads had low priority"], answer: 1, explain: "A race on the shared seat count: lost updates." },
  { q: "Why does main call join() on every window before report()?", options: ["To start them", "So the report is printed only after every window has finished", "To lock the hall", "It is optional"], answer: 1, explain: "Without join, main could print while windows are still selling." },
  { q: "Why is unlock() in finally?", options: ["It is faster", "So the lock is given back even if book() throws", "finally runs first", "Java requires it"], answer: 1, explain: "A lock that is never returned blocks every other window for ever." },
  { q: "With the lock, run twice: what can change between runs?", options: ["The total sold", "How many each window sold", "Seats left", "Nothing at all"], answer: 1, explain: "Totals are fixed; the order of turns is the scheduler's." },
];

export default function Unit11_7(props) {
  return (
    <LessonShell {...props} unitId="Unit11_7" crumb="MODULE 11 › LESSON 11.7" title="Capstone: The Ticket Rush"
      sections={sections} quiz={quiz}
      next={{ title: "Theory Corner — Threads and Synchronization", text: "The thread life cycle, two ways to make a thread, synchronization and ReentrantLock: exam answers, part by part." }} />
  );
}
