import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── The Mission ──
const NEEDS = [
  ["Adult, student and child tickets each know their own price", "overriding price() in child classes", "Lesson 10.3"],
  ["One booking method works for any kind of ticket", "a parent-type parameter: book(Ticket t)", "Lesson 10.3"],
  ["book(t) for one ticket, book(t, 3) for a group, without repeating code", "method overloading, one calling the other", "Lesson 10.1"],
  ["Booking more seats than are left must be refused, loudly", "a custom SoldOutException + throw", "Lesson 10.5"],
  ["The counter must not crash: tell the customer and carry on", "try-catch", "Lesson 10.4"],
  ["The day's takings print whether or not a booking failed", "finally", "Lesson 10.4"],
];
function Mission() {
  const [t, setT] = useState({});
  const n = Object.values(t).filter(Boolean).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      {NEEDS.map(([need, tool, where], i) => (
        <div key={i} onClick={() => setT({ ...t, [i]: !t[i] })} style={{ cursor: "pointer", display: "flex", gap: 10, alignItems: "flex-start", border: `1.5px solid ${t[i] ? T.green : T.border}`, borderRadius: 10, padding: "8px 12px", marginBottom: 6, background: t[i] ? tint(T.green, "08") : T.card }}>
          <span style={{ fontSize: 17, color: t[i] ? T.green : T.muted }}>{t[i] ? "☑" : "☐"}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14.5 }}>{need}</div>
            {t[i] ? <div style={{ fontSize: 13, color: T.green, marginTop: 2 }}>Tool: <strong>{tool}</strong> <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>{where}</span></div>
              : <div style={{ fontSize: 12, color: T.muted }}>Which tool? Think, then tap.</div>}
          </div>
        </div>
      ))}
      <div style={{ fontSize: 14, color: n === NEEDS.length ? T.green : T.slate }}>{n} / {NEEDS.length} tools named{n === NEEDS.length && ". You have everything. Let's build."}</div>
    </div>
  );
}

// ── Build in steps ──
const V = [
  {
    name: "v1 · Tickets price themselves", why: "A parent Ticket and two children that override price() and kind().",
    code: `class Ticket {
    int price() { return 200; }
    String kind() { return "Adult"; }
}

class StudentTicket extends Ticket {
    @Override int price() { return 120; }
    @Override String kind() { return "Student"; }
}

class ChildTicket extends Ticket {
    @Override int price() { return 80; }
    @Override String kind() { return "Child"; }
}`,
  },
  {
    name: "v2 · Overloaded book()", why: "book(t, count) does the work; book(t) is a one-ticket shortcut that calls it.",
    code: `class Counter {
    int seats = 5;
    int earned = 0;

    void book(Ticket t) {
        book(t, 1);
    }

    void book(Ticket t, int count) {
        seats = seats - count;
        earned = earned + t.price() * count;   // the object picks its price
        System.out.println(count + " " + t.kind() + ": " + t.price() * count);
    }
}`,
  },
  {
    name: "v3 · Sold out!", why: "Without a check, seats goes negative. A custom checked exception refuses the booking; main catches it, and finally prints the takings.",
    code: `class SoldOutException extends Exception {
    SoldOutException(String msg) { super(msg); }
}

void book(Ticket t, int count) throws SoldOutException {
    if (count > seats) {
        throw new SoldOutException("Only " + seats + " seats left");
    }
    ...
}

try {
    c.book(new ChildTicket(), 3);
} catch (SoldOutException e) {
    System.out.println("Sorry: " + e.getMessage());
} finally {
    System.out.println("Earned: " + c.earned);
}`,
  },
];
function Steps() {
  const [k, setK] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        {V.map((v, i) => <button key={v.name} onClick={() => setK(i)} style={pill(k === i, T.blue)}>{v.name}</button>)}
      </div>
      <div style={{ fontSize: 14, color: T.green, marginBottom: 4 }}>{k > 0 && "Added: "}{V[k].why}</div>
      <CodeBlock code={V[k].code} />
    </div>
  );
}

// ── Play It: the counter ──
const KIND = {
  Ticket: { kind: "Adult", price: 200, col: T.navy },
  StudentTicket: { kind: "Student", price: 120, col: T.blue },
  ChildTicket: { kind: "Child", price: 80, col: T.teal },
};
function Counter() {
  const [hall, setHall] = useState(5);
  const [seats, setSeats] = useState(5);
  const [earned, setEarned] = useState(0);
  const [type, setType] = useState("Ticket");
  const [count, setCount] = useState(1);
  const [log, setLog] = useState([]);
  const [trace, setTrace] = useState(null);
  const k = KIND[type];
  const call = count === 1 ? `c.book(new ${type}())` : `c.book(new ${type}(), ${count})`;
  const book = () => {
    const steps = [];
    if (count === 1) steps.push("book(Ticket t) runs, and calls book(t, 1)");
    else steps.push("book(Ticket t, int count) runs directly");
    if (count > seats) {
      steps.push(`${count} > ${seats}: throw new SoldOutException`);
      steps.push("caught in main; seats and earned unchanged");
      setLog([...log, { t: `Sorry: Only ${seats} seats left`, err: true }]);
    } else {
      steps.push(`t.price() on a ${type} object: ${type === "Ticket" ? "Ticket's own" : type + "'s override"}, ${k.price}`);
      setSeats(seats - count);
      setEarned(earned + k.price * count);
      setLog([...log, { t: `${count} ${k.kind}: ${k.price * count}` }]);
    }
    setTrace(steps);
  };
  const reset = (h = hall) => { setHall(h); setSeats(h); setEarned(0); setLog([]); setTrace(null); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 8, fontSize: 14 }}>
        <span>Hall size:</span>
        {[5, 8, 12].map((h) => <button key={h} onClick={() => reset(h)} style={pill(hall === h, T.purple)}>{h} seats</button>)}
      </div>
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", margin: "6px 0 10px" }}>
        {Array.from({ length: hall }).map((_, i) => (
          <div key={i} style={{ width: 26, height: 22, borderRadius: "6px 6px 3px 3px", background: i < hall - seats ? T.amber : tint(T.green, "25"), border: `1.5px solid ${i < hall - seats ? T.bronze : T.green}` }} />
        ))}
        <span style={{ fontSize: 13, color: T.muted, marginLeft: 6, alignSelf: "center" }}>{seats} left</span>
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {Object.keys(KIND).map((t) => <button key={t} onClick={() => setType(t)} style={pill(type === t, KIND[t].col)}>{KIND[t].kind} ({KIND[t].price})</button>)}
        <span style={{ width: 8 }} />
        {[1, 2, 3, 4].map((n) => <button key={n} onClick={() => setCount(n)} style={pill(count === n, T.bronze)}>× {n}</button>)}
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", margin: "10px 0" }}>
        <code style={{ fontFamily: CODE_FONT, fontSize: 14, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 8, padding: "6px 10px" }}>{call};</code>
        <button onClick={book} style={btnStyle(T.navy, "#fff")}>Book ▶</button>
        <button onClick={() => reset()} style={btnStyle(T.card, T.navy)}>New show</button>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", minWidth: 230, minHeight: 60, flex: "1 1 230px" }}>
          {log.length ? log.map((l, i) => <div key={i} style={{ color: l.err ? T.termErr : T.termText }}>{l.t}</div>) : <span style={{ opacity: 0.5 }}>(no bookings yet)</span>}
          <div style={{ color: T.termIn, marginTop: 4 }}>Earned: {earned}</div>
        </div>
        {trace && (
          <div style={{ flex: "1 1 240px", fontSize: 13.5, color: T.slate }}>
            <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, marginBottom: 4 }}>WHAT JAVA DID</div>
            {trace.map((s, i) => <div key={i}>{i + 1}. {s}</div>)}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Exercises ──
const COUNTER = `class SoldOutException extends Exception {
    SoldOutException(String msg) {
        super(msg);
    }
}

class Ticket {
    int price() {
        return 200;
    }

    String kind() {
        return "Adult";
    }
}

class StudentTicket extends Ticket {
    @Override
    int price() {
        return 120;
    }

    @Override
    String kind() {
        return "Student";
    }
}

class ChildTicket extends Ticket {
    @Override
    int price() {
        return 80;
    }

    @Override
    String kind() {
        return "Child";
    }
}

class Counter {
    int seats = 5;
    int earned = 0;

    void book(Ticket t) throws SoldOutException {
        book(t, 1);
    }

    void book(Ticket t, int count) throws SoldOutException {
        if (count > seats) {
            throw new SoldOutException("Only " + seats + " seats left");
        }
        seats = seats - count;
        earned = earned + t.price() * count;
        System.out.println(count + " " + t.kind() + ": " + t.price() * count);
    }
}

public class Main {
    public static void main(String[] args) {
        Counter c = new Counter();
        try {
            c.book(new Ticket(), 2);
            c.book(new StudentTicket());
            c.book(new ChildTicket(), 3);
        } catch (SoldOutException e) {
            System.out.println("Sorry: " + e.getMessage());
        } finally {
            System.out.println("Earned: " + c.earned);
        }
    }
}`;

const SENIOR_START = `class Ticket {
    int price() {
        return 200;
    }

    String kind() {
        return "Adult";
    }
}

// write class SeniorTicket here

public class Main {
    public static void main(String[] args) {
        Ticket[] queue = { new Ticket(), new SeniorTicket(), new Ticket() };
        int total = 0;
        for (Ticket t : queue) {
            System.out.println(t.kind() + " " + t.price());
            total = total + t.price();
        }
        System.out.println("Total: " + total);
    }
}`;

export const EXERCISES = {
  counterTyped: {
    id: "counterTyped", kind: "type", title: "The Ticket Counter",
    task: <><strong>The question:</strong> run a ticket counter with 5 seats: book adult, student and child tickets at their own prices, refuse a booking when there are not enough seats left, and print what was earned. Most of the counter is written. Type the five lines that make it work: an override, the overload that calls its twin, the <code>throw</code>, <code>main</code>'s header and the <code>catch</code>.</>,
    show: COUNTER, typeLines: [19, 46, 51, 60, 66], solution: COUNTER,
    hints: ["int price() {   (StudentTicket's override)", "book(t, 1);", "throw new SoldOutException(\"Only \" + seats + \" seats left\");", "public static void main(String[] args) {", "} catch (SoldOutException e) {"],
    tests: [{ expect: "2 Adult: 400\n1 Student: 120\nSorry: Only 2 seats left\nEarned: 520" }],
    requires: [{ re: /book\s*\(\s*t\s*,\s*1\s*\)/, msg: "book(Ticket t) should call the other version: book(t, 1);" }, { re: /throw\s+new\s+SoldOutException/, msg: "Refuse the booking with throw new SoldOutException(...)" }],
  },
  senior: {
    id: "senior", kind: "make", title: "Make: a senior citizen ticket",
    task: <><strong>The question:</strong> add a senior citizen ticket to the counter: it costs 100 and says <code>Senior</code>, and the counter must work with it without any change. Write <code>class SeniorTicket</code> that extends <code>Ticket</code> and overrides both methods: price <code>100</code>, kind <code>Senior</code>. Don't touch <code>main</code>. Expected: <code>Adult 200</code>, <code>Senior 100</code>, <code>Adult 200</code>, <code>Total: 500</code>.</>,
    starter: SENIOR_START,
    solution: SENIOR_START.replace("// write class SeniorTicket here", `class SeniorTicket extends Ticket {
    @Override
    int price() {
        return 100;
    }

    @Override
    String kind() {
        return "Senior";
    }
}`),
    hints: ["class SeniorTicket extends Ticket {", "@Override int price() { return 100; }", "@Override String kind() { return \"Senior\"; }"],
    tests: [{ expect: "Adult 200\nSenior 100\nAdult 200\nTotal: 500" }],
    requires: [{ re: /class\s+SeniorTicket\s+extends\s+Ticket/, msg: "Start with class SeniorTicket extends Ticket {" }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "THE BRIEF", title: "A cinema ticket counter",
    blocks: [
      <P>A small cinema hall sells adult (200), student (120) and child (80) tickets, one at a time or in groups. When the hall is full it must say so politely and keep selling to others. Name the tool for each need:</P>,
      <Mission />,
      <KeyIdea>Every line of this program uses something from Module 10. Nothing new: just putting it together.</KeyIdea>,
    ],
  },
  {
    label: "Build in Steps", kicker: "THREE VERSIONS", title: "One idea at a time",
    blocks: [
      <P>Each version adds exactly one idea. Read them in order:</P>,
      <Steps />,
      <Note color={T.purple} icon="🧩">Notice that <code>book()</code> never asks "is this a student ticket?". It calls <code>t.price()</code> and lets the object answer. That's polymorphism doing the work an if-else ladder would have done.</Note>,
      <KeyIdea>Overriding for "each kind does it its own way", overloading for "same job, different inputs", exceptions for "this must not happen quietly".</KeyIdea>,
    ],
  },
  {
    label: "Play It", kicker: "TRY TO BREAK IT", title: "Run the counter",
    blocks: [
      <P>Pick a ticket type and how many, then book. Try to overbook the hall. Watch which <code>book()</code> runs and whose <code>price()</code> answers:</P>,
      <Counter />,
      <KeyIdea>A failed booking changes nothing: the throw happens before seats or earned are touched. Check first, then change.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "THE FULL PROGRAM", title: "Type it, then extend it",
    blocks: [
      <P>Type the key lines of the whole counter, then add a new ticket type without changing a single line of <code>main</code>'s loop.</P>,
      E.counterTyped,
      E.senior,
      <Note color={T.amber} icon="🚀">Challenge upgrades (on paper or in your own editor): a <code>book(Ticket[] group)</code> overload for a mixed family; an <code>InvalidCountException</code> for 0 or negative counts; a <code>SeniorTicket</code> that is cheaper only before 6 pm.</Note>,
      <KeyIdea>A new ticket type was one new class. The counter and the loop didn't change. That is what polymorphism buys you.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "c.book(new ChildTicket()) is called. Which book() runs first?", options: ["book(Ticket t, int count)", "book(Ticket t)", "Both at once", "A compile error: no book(ChildTicket)"], answer: 1, explain: "One argument matches book(Ticket t) (a ChildTicket IS-A Ticket); it then calls book(t, 1)." },
  { q: "Inside book, t.price() is called on a StudentTicket object. It returns…", options: ["200", "120", "80", "0"], answer: 1, explain: "Dynamic dispatch: the object's own override runs." },
  { q: "Why must book() declare throws SoldOutException?", options: ["All methods must", "SoldOutException extends Exception, so it's checked", "Because it's overloaded", "It doesn't need to"], answer: 1, explain: "Checked exceptions must be caught or declared." },
  { q: "5 seats; bookings: 2 adults, 1 student, 3 children. What does finally print?", options: ["Earned: 760", "Earned: 520", "Earned: 0", "Nothing"], answer: 1, explain: "400 + 120 = 520. The child booking threw before earned changed, and finally always runs." },
];

export default function Unit10_6(props) {
  return (
    <LessonShell {...props} unitId="Unit10_6" crumb="MODULE 10 › LESSON 10.6" title="Capstone: The Ticket Counter"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 10.7 — The Object Class: Every Class's Parent", text: "Where Student@1b6d3586 comes from, and how toString, equals and hashCode make your objects print and compare properly." }} />
  );
}
