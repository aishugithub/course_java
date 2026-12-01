import { useState } from "react";

const C = {
  bg: "#F1EEE6", surface: "#FBF9F4", card: "#FFFFFF",
  accent: "#2B5FB3", accentGlow: "#16294A",
  green: "#1F7A4D", yellow: "#9A6B00", purple: "#6B4FA8",
  red: "#B0322F", orange: "#B0651F", teal: "#0E7C86",
  text: "#16294A", muted: "#40506A", border: "#D6CCB8",
};

const p = { color: C.muted, fontSize: 13, marginBottom: 16, lineHeight: 1.7 };
const pre = { fontFamily: "monospace", fontSize: 12.5, color: C.text, margin: 0, whiteSpace: "pre-wrap" };
const box = (col) => ({ background: C.card, border: `1.5px solid ${col}55`, borderRadius: 10, padding: 14 });
const btn = (col, solid) => ({
  padding: "7px 14px", borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: "pointer",
  background: solid ? col : col + "18", border: `1px solid ${col}`, color: solid ? "#fff" : col,
});

function KeyInsight({ color = C.purple, children }) {
  return (
    <div style={{ marginTop: 18, background: color + "18", border: `1px solid ${color}44`, borderRadius: 8, padding: "12px 16px", fontSize: 13, color: C.muted, lineHeight: 1.7 }}>
      🔑 {children}
    </div>
  );
}

// ── Section 1: Same bug, two languages (array bounds) ──
// Memory layout: marks[0..4] then the variable that happens to sit next to it.
function BoundsWidget() {
  const [idx, setIdx] = useState(2);
  const [ran, setRan] = useState(false);
  const marks = [78, 85, 91, 66, 72];
  const ok = idx >= 0 && idx < 5;
  const cMem = [...marks, 0];
  if (ran) cMem[idx] = 100;

  return (
    <div>
      <p style={p}>
        You know this bug from C: an array of 5 marks, and an index that goes one too far. Pick an index,
        store <code>100</code> there, and run the same line in both languages.
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
        <span style={{ fontFamily: "monospace", fontSize: 13 }}>marks[<strong style={{ color: ok ? C.green : C.red }}>{idx}</strong>] = 100;</span>
        <input type="range" min={0} max={5} value={idx} onChange={(e) => { setIdx(+e.target.value); setRan(false); }} style={{ flex: 1, minWidth: 140 }} />
        <button style={btn(C.accentGlow, true)} onClick={() => setRan(true)}>▶ Run both</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
        <div style={box(C.orange)}>
          <div style={{ color: C.orange, fontWeight: 700, fontSize: 11, marginBottom: 8 }}>⚙️ C</div>
          <pre style={pre}>{`int marks[5] = {78,85,91,66,72};\nint isAdmin = 0;\nmarks[${idx}] = 100;`}</pre>
          <div style={{ display: "flex", gap: 4, margin: "12px 0 6px" }}>
            {cMem.map((v, i) => (
              <div key={i} style={{ flex: 1, textAlign: "center", borderRadius: 6, padding: "6px 0", fontFamily: "monospace", fontSize: 12,
                border: `1.5px solid ${ran && i === idx ? (i === 5 ? C.red : C.teal) : i === 5 ? C.yellow : C.border}`,
                background: ran && i === 5 && idx === 5 ? C.red + "22" : C.card }}>
                <div style={{ fontSize: 9, color: C.muted }}>{i < 5 ? `[${i}]` : "isAdmin"}</div>{v}
              </div>
            ))}
          </div>
          {ran && (ok
            ? <div style={{ fontSize: 12, color: C.green }}>✓ Stored in marks[{idx}].</div>
            : <div style={{ fontSize: 12, color: C.red, lineHeight: 1.6 }}>No error at all. C wrote into the next box in memory — <strong>isAdmin is now 100</strong>, so the program thinks you're an admin. It keeps running, quietly wrong.</div>)}
        </div>

        <div style={box(C.green)}>
          <div style={{ color: C.green, fontWeight: 700, fontSize: 11, marginBottom: 8 }}>☕ JAVA</div>
          <pre style={pre}>{`int[] marks = {78,85,91,66,72};\nint isAdmin = 0;\nmarks[${idx}] = 100;`}</pre>
          <div style={{ display: "flex", gap: 4, margin: "12px 0 6px" }}>
            {marks.map((v, i) => (
              <div key={i} style={{ flex: 1, textAlign: "center", borderRadius: 6, padding: "6px 0", fontFamily: "monospace", fontSize: 12,
                border: `1.5px solid ${ran && i === idx && ok ? C.teal : C.border}`, background: C.card }}>
                <div style={{ fontSize: 9, color: C.muted }}>[{i}]</div>{ran && i === idx && ok ? 100 : v}
              </div>
            ))}
            <div style={{ width: 8, borderLeft: `3px solid ${C.green}` }} title="the array knows its length" />
          </div>
          {ran && (ok
            ? <div style={{ fontSize: 12, color: C.green }}>✓ Stored in marks[{idx}].</div>
            : <div style={{ fontSize: 12, color: C.red, lineHeight: 1.6, fontFamily: "monospace" }}>Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5<br /><span style={{ display: "block", marginTop: 6, fontFamily: "'Space Grotesk', system-ui, sans-serif", color: C.green }}>The program stops at the bad line and names the problem. isAdmin is untouched.</span></div>)}
        </div>
      </div>

      <KeyInsight color={C.green}>
        <strong style={{ color: C.green }}>Every Java array knows its own length,</strong> and every index is
        checked. A C bug that silently corrupts memory becomes a Java error message with the exact line number.
      </KeyInsight>
    </div>
  );
}

// ── Section 2: Bug lab — when does each bug get caught? ──
const BUGS = [
  {
    n: "Uninitialised variable",
    c: "int total;\nprintf(\"%d\", total);",
    cOut: "Prints garbage, e.g. 32764 — whatever was in that memory.",
    j: "int total;\nSystem.out.println(total);",
    jOut: "error: variable total might not have been initialized",
    when: "compile",
  },
  {
    n: "Using a pointer to nothing",
    c: "int *p = NULL;\n*p = 5;",
    cOut: "Segmentation fault (core dumped). No line number, no explanation.",
    j: "int[] a = null;\na[0] = 5;",
    jOut: "Exception in thread \"main\" java.lang.NullPointerException … at Main.main(Main.java:4)",
    when: "run",
  },
  {
    n: "Pointer arithmetic",
    c: "int *p = &marks[0];\np = p + 7;   /* wanders off */\n*p = 0;",
    cOut: "Compiles and runs. Zeroes some random memory — maybe another variable.",
    j: "int[] a = marks;\na = a + 7;",
    jOut: "error: bad operand types for binary operator '+'",
    when: "compile",
  },
  {
    n: "Forgetting to free memory",
    c: "for (int i = 0; i < 1000000; i++)\n    malloc(1000);",
    cOut: "Memory leak: the program grows until the machine runs out of RAM.",
    j: "for (int i = 0; i < 1000000; i++)\n    new int[250];",
    jOut: "Runs fine. The garbage collector frees each unused array for you.",
    when: "never",
  },
];
const WHEN = {
  compile: { t: "Caught by javac before the program runs", c: C.green },
  run: { t: "Caught at run time, with the exact line", c: C.yellow },
  never: { t: "Not a bug in Java at all", c: C.teal },
};

function BugLab() {
  const [k, setK] = useState(0);
  const [guess, setGuess] = useState({});
  const b = BUGS[k];
  const g = guess[k];
  return (
    <div>
      <p style={p}>
        Four classic C bugs. For each one, <strong style={{ color: C.text }}>guess what Java does</strong>, then see the real result.
      </p>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
        {BUGS.map((x, i) => (
          <button key={i} style={btn(guess[i] ? (guess[i] === x.when ? C.green : C.red) : C.accent, k === i)} onClick={() => setK(i)}>
            {i + 1}. {x.n}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
        <div style={box(C.orange)}>
          <div style={{ color: C.orange, fontWeight: 700, fontSize: 11, marginBottom: 8 }}>⚙️ C</div>
          <pre style={pre}>{b.c}</pre>
          <div style={{ fontSize: 12, color: C.red, marginTop: 10, lineHeight: 1.6 }}>💥 {b.cOut}</div>
        </div>
        <div style={box(g ? WHEN[b.when].c : C.border)}>
          <div style={{ color: C.green, fontWeight: 700, fontSize: 11, marginBottom: 8 }}>☕ JAVA</div>
          <pre style={pre}>{b.j}</pre>
          {!g ? (
            <div style={{ marginTop: 10 }}>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>What happens in Java?</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {Object.entries(WHEN).map(([w, v]) => (
                  <button key={w} style={{ ...btn(v.c), textAlign: "left" }} onClick={() => setGuess({ ...guess, [k]: w })}>{v.t}</button>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ marginTop: 10, fontSize: 12, lineHeight: 1.6 }}>
              <div style={{ fontFamily: "monospace", color: b.when === "never" ? C.teal : C.red }}>{b.jOut}</div>
              <div style={{ marginTop: 6, color: g === b.when ? C.green : C.red, fontWeight: 700 }}>
                {g === b.when ? "✓ Right: " : "✗ Actually: "}{WHEN[b.when].t}.
              </div>
            </div>
          )}
        </div>
      </div>

      <KeyInsight>
        <strong style={{ color: C.purple }}>Java moves bugs earlier.</strong> What C discovers as a mystery crash
        (or never), Java catches at compile time or stops with a named error. The 1995 white paper called this <em>robust</em>.
      </KeyInsight>
    </div>
  );
}

// ── Section 3: Garbage collector ──
function GcWidget() {
  const [objs, setObjs] = useState([]);
  const [ref, setRef] = useState(null);
  const [freed, setFreed] = useState(0);
  const [sweep, setSweep] = useState(false);
  const names = ["Asha", "Ravi", "Meena", "Karthik", "Divya", "Arjun", "Priya", "Sanjay"];

  const make = () => {
    const id = objs.length + freed;
    const o = { id, name: names[id % names.length] };
    setObjs([...objs, o]);
    setRef(id);
  };
  const gc = () => {
    setSweep(true);
    const keep = objs.filter((o) => o.id === ref);
    const gone = objs.length - keep.length;
    setTimeout(() => {
      setObjs(keep);
      setFreed((f) => f + gone);
      setSweep(false);
    }, 900);
  };
  const garbage = objs.filter((o) => o.id !== ref).length;

  return (
    <div>
      <p style={p}>
        In C you <code>malloc</code> memory and must remember to <code>free</code> it. In Java you just say
        <code> new</code> — and a <strong style={{ color: C.text }}>garbage collector</strong> cleans up objects nobody points to any more.
        Click <em>new Student()</em> a few times. The variable <code>s</code> only points to the newest one.
      </p>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
        <button style={btn(C.accent, true)} disabled={sweep} onClick={make}>s = new Student("{names[(objs.length + freed) % names.length]}");</button>
        <button style={btn(C.teal, garbage > 0)} disabled={garbage === 0 || sweep} onClick={gc}>🧹 Run garbage collector</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "90px 1fr", gap: 12 }}>
        <div style={box(C.teal)}>
          <div style={{ fontSize: 10, color: C.teal, letterSpacing: 1 }}>STACK</div>
          <div style={{ marginTop: 8, fontFamily: "monospace", fontSize: 13 }}>s →</div>
          <div style={{ fontSize: 11, color: C.muted }}>{ref === null ? "null" : `#${ref}`}</div>
        </div>
        <div style={{ ...box(C.teal), minHeight: 110 }}>
          <div style={{ fontSize: 10, color: C.teal, letterSpacing: 1, marginBottom: 8 }}>HEAP — where objects live</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {objs.length === 0 && <span style={{ fontSize: 12, color: C.muted }}>Empty. Make a Student.</span>}
            {objs.map((o) => {
              const live = o.id === ref;
              return (
                <div key={o.id} style={{ border: `1.5px solid ${live ? C.green : C.border}`, borderRadius: 8, padding: "6px 10px", fontSize: 12,
                  background: live ? C.green + "14" : C.bg, color: live ? C.text : C.muted, opacity: sweep && !live ? 0.2 : 1, transition: "opacity .8s" }}>
                  <div style={{ fontSize: 9, fontFamily: "monospace" }}>#{o.id} Student</div>
                  {o.name} {live ? "← s" : "(unreachable)"}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>
        Unreachable objects: <strong style={{ color: garbage ? C.yellow : C.green }}>{garbage}</strong> · Freed so far: <strong style={{ color: C.teal }}>{freed}</strong>
        <span style={{ marginLeft: 8 }}>In C, each of these would be a leak until you call <code>free</code> — and calling it twice crashes.</span>
      </div>

      <KeyInsight color={C.teal}>
        <strong style={{ color: C.teal }}>Java manages memory for you.</strong> No <code>free</code>, no dangling
        pointers, no double-free. The JVM finds objects nothing refers to and reclaims them. You'll watch this happen inside the JVM in Unit 2.3.
      </KeyInsight>
    </div>
  );
}

// ── Section 4: Buzzword cards ──
const BUZZ = [
  { w: "Simple", d: "C++ minus the hard parts: no pointer arithmetic, no header files, no #define macros, no operator overloading." },
  { w: "Object-oriented", d: "Everything lives inside a class. (C has structs and functions; Java bundles data and behaviour together.)" },
  { w: "Robust", d: "Strong type checks, array bounds checks, no raw pointers — the bugs you just met are caught early." },
  { w: "Secure", d: "Bytecode is verified before it runs, so a downloaded program can't forge pointers into your memory." },
  { w: "Architecture-neutral", d: "javac produces bytecode for the JVM, not for a specific chip. (Unit 1.1's four-builds problem: solved.)" },
  { w: "Portable", d: "An int is always 32 bits, on every machine. In C its size depends on the compiler and CPU." },
  { w: "Interpreted & high-performance", d: "The JVM interprets bytecode, then compiles hot code to machine code as it runs (the JIT — Unit 2.3)." },
  { w: "Multithreaded", d: "Threads are built into the language, not bolted on. You'll write them later in the course." },
];

function BuzzCards() {
  const [open, setOpen] = useState([]);
  return (
    <div>
      <p style={p}>
        In 1995 Sun's white paper described Java with a famous list of buzzwords. You've now <em>seen</em> most of
        them. <strong style={{ color: C.text }}>Flip each card</strong> to check the meaning.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 10 }}>
        {BUZZ.map((b, i) => {
          const on = open.includes(i);
          return (
            <button key={i} onClick={() => setOpen(on ? open.filter((x) => x !== i) : [...open, i])} style={{
              ...box(on ? C.purple : C.accent), borderColor: on ? C.purple : C.accent + "55", minHeight: 120, cursor: "pointer",
              textAlign: on ? "left" : "center", fontFamily: "inherit", color: C.text,
              display: "flex", flexDirection: "column", justifyContent: on ? "flex-start" : "center",
            }}>
              <div style={{ fontWeight: 700, fontSize: on ? 12 : 15, color: on ? C.purple : C.accent }}>{b.w}</div>
              {on && <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.6, marginTop: 6 }}>{b.d}</div>}
            </button>
          );
        })}
      </div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 10 }}>Flipped: {open.length} / {BUZZ.length}</div>
      <KeyInsight>
        <strong style={{ color: C.purple }}>Each buzzword answers a 1990 pain.</strong> Many builds → architecture-neutral.
        Pointer crashes → robust and secure. Hard C++ → simple. That's why Java was different.
      </KeyInsight>
    </div>
  );
}

// ── Quiz ──
function Quiz({ onComplete }) {
  const questions = [
    {
      q: "int[] marks = new int[5];\nmarks[5] = 100;\n\nWhat does Java do?",
      options: ["Writes into the next variable in memory", "Stops with ArrayIndexOutOfBoundsException", "Grows the array to 6", "Ignores the line"],
      answer: 1,
      explain: "Valid indexes are 0–4. Java checks every index and throws ArrayIndexOutOfBoundsException — C would silently overwrite a neighbour.",
    },
    {
      q: "Who frees the memory of objects you no longer use in Java?",
      options: ["You, with free()", "The garbage collector in the JVM", "The operating system, only when the program ends", "Nobody — Java programs always leak"],
      answer: 1,
      explain: "The garbage collector finds objects nothing refers to and reclaims them. There is no free() in Java.",
    },
    {
      q: "int total;\nSystem.out.println(total);\n\nWhen is this bug caught in Java?",
      options: ["Never — it prints garbage", "At run time", "At compile time: \"variable total might not have been initialized\"", "Only on Windows"],
      answer: 2,
      explain: "javac refuses to compile code that reads a local variable before giving it a value. C would print whatever was in memory.",
    },
    {
      q: "Which buzzword means \"javac's output isn't tied to one chip\"?",
      options: ["Multithreaded", "Architecture-neutral", "Object-oriented", "Simple"],
      answer: 1,
      explain: "Bytecode targets the JVM, not an x86 or ARM CPU — the fix for Unit 1.1's \"one build per machine\" problem.",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const choose = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === questions[current].answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (current < questions.length - 1) { setCurrent((c) => c + 1); setSelected(null); }
    else { setDone(true); onComplete && onComplete(); }
  };

  if (done) {
    return (
      <div style={{ textAlign: "center", padding: 20 }}>
        <div style={{ fontSize: 52 }}>{score >= 3 ? "🎉" : "👍"}</div>
        <div style={{ fontSize: 24, fontWeight: 700, color: C.text, marginTop: 10 }}>You scored {score} / {questions.length}</div>
        <div style={{ color: C.muted, marginTop: 8, marginBottom: 20 }}>
          {score === 4 ? "Perfect! You can explain why Java is safer than C." :
            score >= 2 ? "Good. Replay the Bug Lab — when each bug is caught is the key idea." :
              "Revisit \"Same Bug, Two Languages\" and the Bug Lab, then try again."}
        </div>
        <div style={{ padding: 20, borderRadius: 12, background: `linear-gradient(135deg, ${C.accent}22, ${C.purple}22)`, border: `1px solid ${C.accent}55` }}>
          <div style={{ color: C.accent, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>🎓 Unit 1.5 Complete!</div>
          <div style={{ color: C.muted, fontSize: 13, lineHeight: 1.7 }}>
            You've seen bounds checks, compile-time checks and the garbage collector turn C's silent bugs into clear Java errors.<br /><br />
            <strong style={{ color: C.accent }}>Next up: Unit 1.6 — Capstone: Hello from 1995.</strong> Enough history: type, compile and
            run your first real Java program.
          </div>
        </div>
      </div>
    );
  }

  const q = questions[current];
  return (
    <div>
      <div style={{ color: C.muted, fontSize: 12, marginBottom: 8 }}>Question {current + 1} of {questions.length}</div>
      <div style={{ color: C.text, fontWeight: 600, fontSize: 15, marginBottom: 16, whiteSpace: "pre-wrap", fontFamily: q.q.includes(";") ? "monospace" : "inherit" }}>{q.q}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {q.options.map((opt, i) => {
          let bg = C.card, border = C.border, col = C.text;
          if (selected !== null) {
            if (i === q.answer) { bg = C.green + "22"; border = C.green; col = C.green; }
            else if (i === selected) { bg = C.red + "22"; border = C.red; col = C.red; }
          }
          return (
            <button key={i} onClick={() => choose(i)} style={{
              textAlign: "left", padding: "10px 14px", borderRadius: 8,
              background: bg, border: `1.5px solid ${border}`, color: col,
              cursor: selected !== null ? "default" : "pointer", fontSize: 13, transition: "all 0.25s",
            }}>
              {i === q.answer && selected !== null ? "✓ " : i === selected && selected !== q.answer ? "✗ " : ""}{opt}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <div style={{ marginTop: 12, padding: "10px 14px", borderRadius: 8, background: C.purple + "18", border: `1px solid ${C.purple}44`, color: C.muted, fontSize: 13 }}>
          💡 {q.explain}
        </div>
      )}
      {selected !== null && (
        <button onClick={next} style={{ marginTop: 14, padding: "10px 24px", borderRadius: 8, background: C.accentGlow, border: "none", color: "#fff", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>
          {current < questions.length - 1 ? "Next Question →" : "See Results"}
        </button>
      )}
    </div>
  );
}

// ── Main ──
export default function Unit1_5({ student, onUnitComplete }) {
  const sections = [
    { id: "bounds", label: "Same Bug, Two Languages" },
    { id: "lab", label: "Bug Lab" },
    { id: "gc", label: "Who Frees Memory?" },
    { id: "buzz", label: "The 1995 Buzzwords" },
    { id: "quiz", label: "Quiz & Wrap-up" },
  ];

  const [activeSection, setActiveSection] = useState(0);
  const [completed, setCompleted] = useState([]);

  const markComplete = (idx) => { if (!completed.includes(idx)) setCompleted((prev) => [...prev, idx]); };
  const goNext = () => { markComplete(activeSection); setActiveSection((s) => Math.min(sections.length - 1, s + 1)); };

  const h3 = { color: C.text, marginBottom: 6, marginTop: 0 };
  const content = [
    <div><h3 style={h3}>Same Bug, Two Languages</h3><BoundsWidget /></div>,
    <div><h3 style={h3}>Bug Lab: When Is It Caught?</h3><BugLab /></div>,
    <div><h3 style={h3}>Who Frees the Memory?</h3><GcWidget /></div>,
    <div><h3 style={h3}>The 1995 Buzzwords</h3><BuzzCards /></div>,
    <div>
      <h3 style={h3}>Quick Quiz</h3>
      <p style={{ color: C.muted, fontSize: 13, marginBottom: 20 }}>4 questions on what made Java different.</p>
      <Quiz onComplete={() => { markComplete(4); onUnitComplete && onUnitComplete(); }} />
    </div>,
  ];

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Space Grotesk', system-ui, sans-serif", color: C.text, paddingBottom: 40 }}>
      <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "14px 24px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: C.accentGlow, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>☕</div>
        <div>
          <div style={{ fontSize: 12, color: C.muted, letterSpacing: 1 }}>MODULE 1 › UNIT 1.5</div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>Why Java Was Different</div>
        </div>
        <div style={{ marginLeft: "auto", fontSize: 12, color: C.muted }}>{completed.length} / {sections.length} done</div>
      </div>

      <div style={{ height: 3, background: C.border }}>
        <div style={{ height: "100%", width: `${(completed.length / sections.length) * 100}%`, background: C.green, transition: "width 0.4s ease" }} />
      </div>

      <div style={{ maxWidth: 780, margin: "0 auto", padding: "24px 16px" }}>
        <div style={{ display: "flex", gap: 4, marginBottom: 24, background: C.surface, borderRadius: 10, padding: 4, border: `1px solid ${C.border}`, flexWrap: "wrap" }}>
          {sections.map((s, i) => (
            <button key={i} onClick={() => setActiveSection(i)} style={{
              flex: 1, minWidth: 80, padding: "8px 6px", borderRadius: 7,
              background: activeSection === i ? C.accentGlow : "transparent",
              border: "none", color: activeSection === i ? "#fff" : C.muted,
              cursor: "pointer", fontSize: 11, fontWeight: activeSection === i ? 600 : 400,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 4, transition: "all 0.2s",
            }}>
              {completed.includes(i) && <span style={{ color: C.green }}>✓</span>}
              {s.label}
            </button>
          ))}
        </div>

        <div style={{ background: C.surface, borderRadius: 12, padding: "24px 20px", border: `1px solid ${C.border}`, minHeight: 300 }}>
          {content[activeSection]}
        </div>

        {activeSection < sections.length - 1 && (
          <button onClick={goNext} style={{ marginTop: 16, width: "100%", padding: 12, borderRadius: 8, background: C.accentGlow, border: "none", color: "#fff", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
            Mark Complete &amp; Continue →
          </button>
        )}
      </div>
    </div>
  );
}
