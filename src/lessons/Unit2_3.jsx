import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

// ── The JVM pipeline, stage by stage ──
const STAGES = [
  { n: "Class Loader", ic: "📥", c: T.blue, d: "Finds Main.class (on disk, in a .jar, even over the network) and loads it into memory. It also loads every class Main uses — System, String… — only when first needed.", tamper: "Main.class loaded (it was modified by someone after javac…)" },
  { n: "Bytecode Verifier", ic: "🛡️", c: T.purple, d: "Checks the bytecode is safe BEFORE it runs: no jumping into the middle of an instruction, no treating a number as a memory address, no stack overflows built in. This is why a downloaded applet couldn't take over your PC (Lesson 1.5).", tamper: "❌ java.lang.VerifyError: Bad type on operand stack — the JVM refuses to run it. Nothing ran." },
  { n: "Interpreter", ic: "🐢", c: T.orange, d: "Reads bytecode one instruction at a time and does what it says. Starts instantly, but slowish — like reading a recipe line by line every time.", tamper: null },
  { n: "JIT Compiler", ic: "🚀", c: T.green, d: "Watches which methods run MANY times ('hot' code) and compiles them to real machine code for THIS chip. From then on they run at native speed. Just-In-Time: compiled only when worth it.", tamper: null },
  { n: "Garbage Collector", ic: "🧹", c: T.teal, d: "Finds objects nothing points to any more and frees their memory automatically. In C you call free() yourself — forget it and memory leaks; do it twice and the program crashes.", tamper: null },
];

function Pipeline() {
  const [s, setS] = useState(0);
  const [tamper, setTamper] = useState(false);
  const stop = tamper ? 1 : 99;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ fontFamily: CODE_FONT, fontSize: 13, padding: "8px 10px", border: `1.5px dashed ${tamper ? T.red : T.borderStrong}`, borderRadius: 8, color: tamper ? T.red : T.text }}>
          Main.class{tamper && " ☠"}
        </div>
        {STAGES.map((x, i) => {
          const reached = i <= s && i <= stop;
          const blocked = tamper && i > 1 && i <= s;
          return (
            <button key={i} onClick={() => setS(i)} style={{ flex: "1 1 120px", cursor: "pointer", fontFamily: "inherit", textAlign: "left", borderRadius: 10, padding: "8px 10px", fontSize: 13,
              border: `1.5px solid ${reached ? x.c : T.border}`, background: reached ? tint(x.c, "12") : T.surface, opacity: blocked ? 0.35 : 1, color: T.text }}>
              <div style={{ fontSize: 18 }}>{x.ic}</div><strong>{x.n}</strong>
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: 10, border: `1.5px solid ${STAGES[Math.min(s, stop)].c}`, borderRadius: 10, background: T.card, padding: "12px 14px", fontSize: 14.5, color: T.slate, lineHeight: 1.65 }}>
        <strong style={{ color: T.text }}>{STAGES[Math.min(s, stop)].n}:</strong>{" "}
        {tamper && s >= 1 ? <span style={{ color: T.red }}>{STAGES[1].tamper}</span> : tamper && s === 0 ? STAGES[0].tamper : STAGES[s].d}
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap", alignItems: "center" }}>
        <button onClick={() => setS(Math.min(s + 1, 4))} disabled={s === 4} style={{ padding: "8px 16px", borderRadius: 8, border: "none", background: s === 4 ? T.borderStrong : T.navy, color: "#fff", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Next stage →</button>
        <button onClick={() => setS(0)} style={{ padding: "8px 12px", borderRadius: 8, border: `1px solid ${T.border}`, background: "transparent", color: T.slate, cursor: "pointer", fontFamily: "inherit" }}>↺</button>
        <label style={{ fontSize: 13.5, color: T.red, cursor: "pointer" }}>
          <input type="checkbox" checked={tamper} onChange={(e) => { setTamper(e.target.checked); setS(0); }} /> Hack the .class file first ☠
        </label>
      </div>
    </div>
  );
}

// ── JIT warm-up: calls vs speed ──
function JitSlider() {
  const [calls, setCalls] = useState(1);
  const THRESH = 10000;
  const hot = calls >= THRESH;
  const warm = Math.min(calls / THRESH, 1);
  const interp = 120, native = 8;
  const timeNow = hot ? native : interp;
  const totalMs = calls < THRESH ? calls * interp / 1000 : (THRESH * interp + (calls - THRESH) * native) / 1000;
  const totalNoJit = calls * interp / 1000;
  const bar = (v, max, c, label) => (
    <div style={{ marginBottom: 8 }}>
      <div style={{ fontSize: 12.5, color: T.slate, marginBottom: 3 }}>{label}</div>
      <div style={{ height: 18, background: T.deep, borderRadius: 6, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${Math.max(2, (v / max) * 100)}%`, background: c, transition: "width .3s" }} />
      </div>
    </div>
  );
  const marks = [1, 100, 1000, 5000, 9999, 10000, 50000, 200000];
  const idx = marks.findIndex((m) => m >= calls);
  return (
    <div style={{ margin: "6px 0 10px", maxWidth: 760 }}>
      <div style={{ fontSize: 14, color: T.text, marginBottom: 4 }}>
        <code>addMarks()</code> has been called <strong style={{ fontFamily: CODE_FONT, fontSize: 17 }}>{calls.toLocaleString("en-IN")}</strong> times
      </div>
      <input type="range" min={0} max={marks.length - 1} value={idx === -1 ? marks.length - 1 : idx} onChange={(e) => setCalls(marks[+e.target.value])} style={{ width: "100%", accentColor: hot ? T.green : T.orange }} />
      <div style={{ display: "flex", gap: 8, margin: "10px 0", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 220px", borderRadius: 10, padding: "10px 12px", border: `1.5px solid ${hot ? T.green : T.orange}`, background: tint(hot ? T.green : T.orange, "10") }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: hot ? T.green : T.orange }}>{hot ? "🚀 JIT-COMPILED (HOT)" : "🐢 INTERPRETED"}</div>
          <div style={{ fontSize: 14, marginTop: 4 }}>One call now takes ≈ <strong>{timeNow} ns</strong></div>
          {!hot && <div style={{ fontSize: 12.5, color: T.muted, marginTop: 4 }}>JIT is watching… {Math.round(warm * 100)}% of the way to "hot"</div>}
        </div>
      </div>
      {bar(totalNoJit, Math.max(totalNoJit, 0.001), T.orange, `Interpreter only: ${totalNoJit.toFixed(2)} µs total`)}
      {bar(totalMs, Math.max(totalNoJit, 0.001), T.green, `With JIT: ${totalMs.toFixed(2)} µs total`)}
      <div style={{ fontSize: 12.5, color: T.muted }}>Illustrative numbers. Real JVMs compile in tiers, with thresholds from a few hundred to ~10,000 calls.</div>
    </div>
  );
}

// ── Stack & heap: step through the ticket loop ──
const TRACE = [
  { line: 2, i: null, s: null, heap: [], out: [], d: "main starts: the JVM pushes a frame for main onto the STACK." },
  { line: 3, i: 1, s: null, heap: [], out: [], d: "i = 1 lives in main's frame on the stack." },
  { line: 4, i: 1, s: 0, heap: [{ t: "Ticket 1", live: true }], out: [], d: "new String(…) builds an object on the HEAP. s holds an ARROW (reference) to it — not the text itself." },
  { line: 5, i: 1, s: 0, heap: [{ t: "Ticket 1", live: true }], out: ["Ticket 1"], d: "println follows the arrow and prints the object." },
  { line: 4, i: 2, s: 1, heap: [{ t: "Ticket 1", live: false }, { t: "Ticket 2", live: true }], out: ["Ticket 1"], d: "Next turn: a NEW object. s now points to Ticket 2. Nothing points to Ticket 1 any more — it's garbage." },
  { line: 5, i: 2, s: 1, heap: [{ t: "Ticket 1", live: false }, { t: "Ticket 2", live: true }], out: ["Ticket 1", "Ticket 2"], d: "Prints Ticket 2." },
  { line: 4, i: 3, s: 2, heap: [{ t: "Ticket 1", live: false }, { t: "Ticket 2", live: false }, { t: "Ticket 3", live: true }], out: ["Ticket 1", "Ticket 2"], d: "Ticket 3 created; Ticket 2 is now unreachable too." },
  { line: 5, i: 3, s: 2, heap: [{ t: "Ticket 1", live: false }, { t: "Ticket 2", live: false }, { t: "Ticket 3", live: true }], out: ["Ticket 1", "Ticket 2", "Ticket 3"], d: "Prints Ticket 3. Try the 🧹 button now!" },
];
const LOOP = `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            String s = new String("Ticket " + i);
            System.out.println(s);
        }
    }
}`;

function StackHeap() {
  const [k, setK] = useState(0);
  const [swept, setSwept] = useState(false);
  const st = TRACE[k];
  const heap = st.heap.map((h, i) => ({ ...h, i })).filter((h) => !(swept && !h.live));
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 10 }}>
        <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, background: T.codeBg, padding: "8px 0" }}>
          {LOOP.split("\n").map((l, i) => (
            <div key={i} style={{ fontFamily: CODE_FONT, fontSize: 12.5, whiteSpace: "pre", padding: "1px 10px", background: st.line === i + 1 ? tint(T.amber, "30") : "transparent" }}>{l}</div>
          ))}
        </div>
        <div style={{ border: `1.5px solid ${T.teal}`, borderRadius: 10, padding: 10, background: tint(T.teal, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.teal, marginBottom: 6 }}>STACK — main's frame</div>
          {[["args", "→ String[0]"], ["i", st.i ?? "—"], ["s", st.s === null ? "—" : `→ #${st.s + 1}`]].map(([n, v]) => (
            <div key={n} style={{ display: "flex", justifyContent: "space-between", fontFamily: CODE_FONT, fontSize: 13.5, padding: "5px 8px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, marginBottom: 4 }}>
              <span>{n}</span><strong style={{ color: n === "s" && st.s !== null ? T.blue : T.text }}>{v}</strong>
            </div>
          ))}
        </div>
        <div style={{ border: `1.5px solid ${T.purple}`, borderRadius: 10, padding: 10, background: tint(T.purple, "08") }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.purple, marginBottom: 6 }}>HEAP — objects</div>
          {heap.length === 0 && <div style={{ fontSize: 12.5, color: T.muted }}>(empty)</div>}
          {heap.map((h) => (
            <div key={h.i} style={{ fontFamily: CODE_FONT, fontSize: 13, padding: "5px 8px", borderRadius: 6, marginBottom: 4,
              border: `1.5px ${h.live ? "solid" : "dashed"} ${h.live ? T.blue : T.borderStrong}`, background: h.live ? T.card : T.deep, color: h.live ? T.text : T.muted }}>
              #{h.i + 1} "{h.t}" {h.live ? <span style={{ color: T.blue }}>← s</span> : <span>(unreachable)</span>}
            </div>
          ))}
          <div style={{ fontFamily: MONO, fontSize: 11, color: T.muted, marginTop: 8 }}>OUTPUT</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 12.5, whiteSpace: "pre" }}>{st.out.join("\n") || " "}</div>
        </div>
      </div>
      <div style={{ marginTop: 10, fontSize: 14.5, color: T.slate, lineHeight: 1.6, minHeight: 44 }}>{st.d}</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button onClick={() => { setK(Math.max(0, k - 1)); setSwept(false); }} style={{ padding: "8px 14px", borderRadius: 8, border: `1px solid ${T.border}`, background: T.card, cursor: "pointer", fontFamily: "inherit" }}>← Back</button>
        <button onClick={() => { setK(Math.min(TRACE.length - 1, k + 1)); setSwept(false); }} style={{ padding: "8px 14px", borderRadius: 8, border: "none", background: T.navy, color: "#fff", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Step →</button>
        <button onClick={() => setSwept(true)} disabled={!st.heap.some((h) => !h.live)} style={{ padding: "8px 14px", borderRadius: 8, border: `1.5px solid ${T.teal}`, background: tint(T.teal, "12"), color: T.teal, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>🧹 Run garbage collector</button>
      </div>
      {swept && <div style={{ marginTop: 8, fontSize: 13.5, color: T.teal }}>Swept! The unreachable objects' memory is free again. You wrote no free() — the JVM did it.</div>}
    </div>
  );
}

// ── Exercises ──
const LOOP_OUT = "Ticket 1\nTicket 2\nTicket 3";
export const EXERCISES = {
  tickets: {
    id: "tickets", kind: "type", title: "Make objects, let them go",
    task: <>Type the program you just traced. You'll learn loops properly in Module 6 — for now, just watch three objects get made and printed.</>,
    show: LOOP, typeLines: [1, 4], solution: LOOP,
    hints: ["for (int i = 1; i <= 3; i++) {  — note the two semicolons inside the brackets.", "new String(\"Ticket \" + i) — space after Ticket, inside the quotes.", "Three } at the end: loop, main, class."],
    tests: [{ expect: LOOP_OUT }],
    requires: [{ re: /new\s+String/, msg: "Keep the new String(…) — that's the object being created." }],
  },
  tenTickets: {
    id: "tenTickets", kind: "modify", title: "Ten tickets",
    task: <>Change one number so the program makes and prints <strong>10</strong> tickets (Ticket 1 … Ticket 10). Ten objects, all collected later by the GC.</>,
    starter: LOOP,
    solution: LOOP.replace("i <= 3", "i <= 10"),
    hints: ["Which number says when to stop?", "i <= 3 → i <= 10"],
    tests: [{ expect: Array.from({ length: 10 }, (_, i) => `Ticket ${i + 1}`).join("\n") }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Machine Inside", kicker: "STAGE BY STAGE", title: "What happens after java Main",
    blocks: [
      <P>The JVM is a program pretending to be a computer. Your Main.class goes through five stages. Step through — then hack the file and run it again.</P>,
      <Pipeline />,
      <KeyIdea>Load → verify → run (interpret, then JIT the hot parts) → clean up. The verifier is Java's bouncer; the JIT is its turbocharger; the GC is its cleaner.</KeyIdea>,
    ],
  },
  {
    label: "JIT Warm-up", kicker: "WHY JAVA IS FAST", title: "Slow start, fast finish",
    blocks: [
      <P>"Java is slow because it's interpreted" — true in 1996, not today. Drag the slider: how many times has the method run?</P>,
      <JitSlider />,
      <Note color={T.orange} icon="⚙️"><strong>C comparison:</strong> C is compiled to machine code before it ships — fast from the first call, but locked to one chip. Java's JIT compiles on the user's machine, so it can tune for the exact CPU it finds there.</Note>,
      <KeyIdea>The JIT compiles only "hot" code, at run-time, for the chip it's actually running on. That's why long-running Java servers run close to C speed.</KeyIdea>,
    ],
  },
  {
    label: "Stack & Heap", kicker: "YOUR FIRST MEMORY PICTURE", title: "Variables on the stack, objects on the heap",
    blocks: [
      <P>You'll see this picture all course long. The <strong>stack</strong> holds each method's local variables; the <strong>heap</strong> holds objects; a variable like <code>s</code> holds an <em>arrow</em> to its object. Step through:</P>,
      <StackHeap />,
      E.tickets,
      E.tenTickets,
      <Note color={T.blue} icon="ℹ️">We wrote <code>new String(…)</code> so you can see the object being built. In everyday Java you just write <code>String s = "Ticket " + i;</code> and Java makes the String object for you.</Note>,
      <KeyIdea>Objects you stop pointing at don't vanish on their own — the garbage collector reclaims them. No malloc, no free, no dangling pointers, no double-free.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Which JVM part checks that bytecode is safe BEFORE it runs?", options: ["Garbage collector", "Bytecode verifier", "JIT compiler", "javac"], answer: 1, explain: "The verifier rejects malformed or malicious bytecode (VerifyError) — a big part of Java's security story." },
  { q: "What does the JIT compiler do?", options: ["Compiles .java to .class", "Compiles frequently used bytecode to native machine code at run-time", "Deletes unused objects", "Checks file names"], answer: 1, explain: "Just-In-Time: hot methods get compiled to the real CPU's instructions while the program runs." },
  { q: "In String s = new String(\"Hi\");  where is the \"Hi\" object?", options: ["On the stack, inside s", "On the heap; s holds a reference (arrow) to it", "In the .class file only", "In the CPU register"], answer: 1, explain: "Objects live on the heap. The local variable s, on the stack, holds a reference to it." },
  { q: "An object has no references pointing to it any more. What happens?", options: ["The program crashes", "You must call free()", "The garbage collector can reclaim its memory", "It stays forever"], answer: 2, explain: "Unreachable objects are garbage; the GC frees them automatically. C makes you call free() yourself." },
];

export default function Unit2_3(props) {
  return (
    <LessonShell {...props} unitId="Unit2_3" crumb="MODULE 2 › LESSON 2.3" title="Inside the JVM"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 2.4 — JDK vs JRE vs JVM", text: "Three acronyms every viva asks about. Three boxes, one inside the other — drag every tool into the right one." }} />
  );
}
