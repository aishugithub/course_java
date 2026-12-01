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

// ── Section 1: Ship to four machines ──
// Real encodings of "add 1 to a register" on each CPU.
const MACHINES = [
  { id: "pc",  name: "IBM PC",          cpu: "Intel x86",      os: "MS-DOS",  bytes: "40",          asm: "inc  ax" },
  { id: "mac", name: "Apple Macintosh", cpu: "Motorola 68000", os: "Mac OS",  bytes: "52 40",       asm: "addq.w #1,d0" },
  { id: "sun", name: "Sun SPARCstation",cpu: "SPARC",          os: "SunOS",   bytes: "90 02 20 01", asm: "add  %o0,1,%o0" },
  { id: "vax", name: "DEC VAX",         cpu: "VAX",            os: "VMS",     bytes: "D6 50",       asm: "incl r0" },
];

function ShipWidget() {
  const [built, setBuilt] = useState([]);
  const [carry, setCarry] = useState(null);

  return (
    <div>
      <p style={p}>
        Before USB-C, every phone brand needed its own charger. Software in 1990 was the same:
        every <em>machine</em> needed its own build. You've written <code>score.c</code> for a cricket
        score app. <strong style={{ color: C.text }}>Compile it on each machine</strong>, then carry one
        machine's program to the others and try to run it.
      </p>

      <div style={{ ...box(C.orange), marginBottom: 14 }}>
        <div style={{ color: C.orange, fontWeight: 700, fontSize: 11, marginBottom: 6 }}>⚙️ score.c — ONE SOURCE FILE</div>
        <pre style={pre}>{`runs = runs + 1;   /* a single line of your C program */`}</pre>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
        {MACHINES.map((m) => {
          const isBuilt = built.includes(m.id);
          const runResult = carry && (carry === m.id ? "ok" : "bad");
          const border = runResult === "ok" ? C.green : runResult === "bad" ? C.red : isBuilt ? C.teal : C.border;
          return (
            <div key={m.id} style={{ ...box(border), borderColor: border, transition: "all .25s" }}>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{m.name}</div>
              <div style={{ color: C.muted, fontSize: 11, marginBottom: 10 }}>{m.cpu} · {m.os}</div>
              {!isBuilt ? (
                <button style={btn(C.accent)} onClick={() => setBuilt((b) => [...b, m.id])}>Compile here</button>
              ) : (
                <div>
                  <div style={{ fontSize: 10, color: C.teal, letterSpacing: 1 }}>MACHINE CODE</div>
                  <div style={{ fontFamily: "monospace", fontSize: 14, color: C.teal, margin: "2px 0" }}>{m.bytes}</div>
                  <div style={{ fontFamily: "monospace", fontSize: 11, color: C.muted }}>{m.asm}</div>
                  <button style={{ ...btn(C.yellow, carry === m.id), marginTop: 8, fontSize: 11 }} onClick={() => setCarry(carry === m.id ? null : m.id)}>
                    {carry === m.id ? "Carrying this 💾" : "Carry on floppy 💾"}
                  </button>
                </div>
              )}
              {runResult && (
                <div style={{ marginTop: 10, fontSize: 11.5, lineHeight: 1.5, color: runResult === "ok" ? C.green : C.red }}>
                  {runResult === "ok"
                    ? "✓ Runs. This CPU speaks these bytes."
                    : `✗ Won't run. ${MACHINES.find((x) => x.id === carry).bytes} means nothing to this ${m.cpu} CPU.`}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 12, fontSize: 12, color: C.muted }}>
        Builds so far: <strong style={{ color: built.length === 4 ? C.orange : C.text }}>{built.length} / 4</strong>
        {built.length === 4 && " — one line of C, four completely different sets of bytes."}
        {built.length > 0 && !carry && " Now click “Carry on floppy” on one machine."}
      </div>

      <KeyInsight color={C.orange}>
        <strong style={{ color: C.orange }}>A C compiler translates for ONE kind of CPU.</strong> Same
        source, different machine code. To reach four machines you need four builds — and you need
        to own (or borrow) all four machines.
      </KeyInsight>
    </div>
  );
}

// ── Section 2: Same code, different answer ──
const as16 = (v) => ((v + 32768) % 65536 + 65536) % 65536 - 32768;
const rupee = (v) => "₹" + v.toLocaleString("en-IN");

function SizeWidget() {
  const [fee, setFee] = useState(45000);
  const r16 = as16(fee), ok = r16 === fee;
  return (
    <div>
      <p style={p}>
        It gets worse. Even when the code <em>does</em> compile everywhere, C lets each compiler decide
        how big an <code>int</code> is. Turbo C on a 1990 PC used <strong style={{ color: C.text }}>16 bits</strong>;
        Unix workstations used <strong style={{ color: C.text }}>32 bits</strong>. Drag the college fee and watch.
      </p>

      <label style={{ color: C.muted, fontSize: 12 }}>fee = <strong style={{ color: C.accent }}>{rupee(fee)}</strong></label>
      <input type="range" min={0} max={100000} step={500} value={fee} onChange={(e) => setFee(+e.target.value)}
        style={{ width: "100%", accentColor: C.accent, marginBottom: 14 }} />

      <div style={{ ...box(C.border), marginBottom: 12 }}>
        <pre style={pre}>{`int fee = ${fee};\nprintf("Fee: %d\\n", fee);`}</pre>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={box(ok ? C.green : C.red)}>
          <div style={{ color: C.yellow, fontWeight: 700, fontSize: 11 }}>IBM PC · TURBO C · int = 16 bits</div>
          <div style={{ color: C.muted, fontSize: 11, marginBottom: 8 }}>range −32,768 … 32,767</div>
          <div style={{ fontFamily: "monospace", fontSize: 16, color: ok ? C.green : C.red }}>Fee: {r16}</div>
          {!ok && <div style={{ fontSize: 11.5, color: C.red, marginTop: 6 }}>✗ Overflowed and wrapped around. No error, no warning.</div>}
        </div>
        <div style={box(C.green)}>
          <div style={{ color: C.yellow, fontWeight: 700, fontSize: 11 }}>SUN · UNIX cc · int = 32 bits</div>
          <div style={{ color: C.muted, fontSize: 11, marginBottom: 8 }}>range −2,147,483,648 … 2,147,483,647</div>
          <div style={{ fontFamily: "monospace", fontSize: 16, color: C.green }}>Fee: {fee}</div>
        </div>
      </div>

      <div style={{ marginTop: 10, fontSize: 12, color: ok ? C.muted : C.red }}>
        {ok ? "Both agree… for now. Push the fee past ₹32,767." : `Same program, same input, two different answers. A student on the PC is told the fee is ${r16}.`}
      </div>

      <KeyInsight>
        <strong style={{ color: C.purple }}>"It works on my machine" was a real 1990 problem.</strong> In C the
        size of <code>int</code> belongs to the compiler, not the language. Keep this in mind — Java will
        make one very firm promise about it in Unit 1.5.
      </KeyInsight>
    </div>
  );
}

// ── Section 3: The stray write — step-through ──
// struct Student { char name[8]; int marks; } — 12 bytes, laid out in order.
const NAME = "Subramaniam";
const hex = (ch) => ch === null ? "??" : ch === "\0" ? "00" : ch.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0");
function makeSteps() {
  const steps = [];
  const mem = Array(12).fill(null);
  const push = (line, narr, extra = {}) => steps.push({ line, mem: [...mem], narr, out: [], hit: -1, ...extra });
  push(1, "The struct gets 12 bytes: 8 for name (bytes 0–7) and 4 for marks (bytes 8–11). Nothing is set yet — just leftover garbage (??).");
  mem[8] = "#5F"; mem[9] = "#00"; mem[10] = "#00"; mem[11] = "#00";
  push(2, "marks = 95. Memory holds numbers in binary, not as the digits '9' '5'. 95 in hex is 0x0000005F, and the machine stores the lowest byte first, so bytes 8–11 read 5F 00 00 00. Together, those four bytes mean 95.");
  for (let i = 0; i < 8; i++) mem[i] = NAME[i];
  push(3, "strcpy starts copying \"Subramaniam\" one byte at a time. The first 8 letters “Subraman” fill name exactly. name is now full.");
  const tail = ["i", "a", "m", "\0"];
  tail.forEach((ch, k) => {
    mem[8 + k] = ch;
    push(3, k === 0
      ? "Letter 9, 'i', has nowhere to go… so C writes it into byte 8 anyway. That byte belongs to marks! C never checks the size of name."
      : k === 3 ? "strcpy writes the final '\\0' terminator into byte 11. It has stomped on all four bytes of marks."
      : `'${ch}' goes into byte ${8 + k}. Still marks' territory. No error, no warning.`, { hit: 8 + k });
  });
  push(4, "Printing the name works perfectly — “Subramaniam”. Nothing looks wrong…", { out: ["Name: Subramaniam"] });
  push(5, "…until we print marks. The bytes 69 61 6D 00 are read lowest byte first as one number, 0x006D6169 = 7168361. The student's 95 is gone, and nobody wrote a single line touching marks.",
    { out: ["Name: Subramaniam", "Marks: 7168361"] });
  return steps;
}
const STEPS = makeSteps();
const CODE = [
  "struct Student { char name[8]; int marks; } s;",
  "s.marks = 95;",
  "strcpy(s.name, \"Subramaniam\");  /* 11 letters + '\\0' */",
  "printf(\"Name: %s\\n\", s.name);",
  "printf(\"Marks: %d\\n\", s.marks);",
];

function OverflowTrace() {
  const [i, setI] = useState(0);
  const [javaView, setJavaView] = useState(false);
  const s = STEPS[i];
  return (
    <div>
      <p style={p}>
        You know this from your C course: arrays have no guard rails. Step through a record-keeping
        program and watch one long name quietly <strong style={{ color: C.text }}>rewrite a student's marks</strong>.
      </p>

      <div style={{ ...box(C.orange), marginBottom: 12 }}>
        {CODE.map((ln, k) => (
          <div key={k} style={{
            fontFamily: "monospace", fontSize: 12, padding: "3px 8px", borderRadius: 4,
            background: s.line === k + 1 ? C.accent + "22" : "transparent",
            borderLeft: `3px solid ${s.line === k + 1 ? C.accent : "transparent"}`,
            color: s.line === k + 1 ? C.text : C.muted,
          }}>{s.line === k + 1 ? "▶ " : "  "}{ln}</div>
        ))}
      </div>

      <div style={{ ...box(C.teal), marginBottom: 12 }}>
        <div style={{ fontSize: 10, color: C.teal, letterSpacing: 1, marginBottom: 8 }}>MEMORY — struct Student s (12 bytes)</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 3 }}>
          {s.mem.map((ch, k) => {
            const isMarks = k >= 8;
            const hit = k === s.hit;
            const col = hit ? C.red : isMarks ? C.yellow : C.teal;
            return (
              <div key={k} style={{ textAlign: "center" }}>
                <div style={{
                  border: `1.5px solid ${col}`, borderRadius: 4, padding: "6px 0", background: hit ? C.red + "33" : "transparent",
                  fontFamily: "monospace", fontSize: 13, color: ch === null ? C.border : C.text, transition: "all .3s",
                }}>{ch === null ? "??" : ch.startsWith("#") ? ch.slice(1) : ch === "\0" ? "\\0" : ch}</div>
                <div style={{ fontFamily: "monospace", fontSize: 9, color: C.muted, marginTop: 2 }}>{ch !== null && ch.startsWith("#") ? "int byte" : hex(ch)}</div>
                <div style={{ fontSize: 9, color: C.border }}>{k}</div>
              </div>
            );
          })}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "8fr 4fr", gap: 3, marginTop: 4, fontSize: 10, textAlign: "center" }}>
          <div style={{ color: C.teal, borderTop: `1px solid ${C.teal}` }}>name[8]</div>
          <div style={{ color: C.yellow, borderTop: `1px solid ${C.yellow}` }}>
            marks{s.mem[8] === "#5F" ? " = 95" : s.mem[11] === "\0" ? " = 7168361" : ""}
          </div>
        </div>
      </div>

      <div style={{ ...box(C.green), minHeight: 52, marginBottom: 10 }}>
        <div style={{ fontSize: 10, color: C.green, letterSpacing: 1, marginBottom: 4 }}>OUTPUT</div>
        {s.out.map((o, k) => <div key={k} style={{ fontFamily: "monospace", fontSize: 13, color: o.includes("7168361") ? C.red : C.green }}>{o}</div>)}
      </div>

      <div style={{ fontSize: 13, color: C.text, lineHeight: 1.6, minHeight: 44, marginBottom: 10 }}>{s.narr}</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button style={btn(C.accentGlow, true)} disabled={i === STEPS.length - 1} onClick={() => setI(i + 1)}>Step ▶ ({i + 1} / {STEPS.length})</button>
        <button style={btn(C.muted)} onClick={() => { setI(0); setJavaView(false); }}>↺ Reset</button>
        {i === STEPS.length - 1 && <button style={btn(C.green)} onClick={() => setJavaView(!javaView)}>{javaView ? "◀ Back to C" : "☕ What would Java do?"}</button>}
      </div>

      {javaView && (
        <div style={{ ...box(C.green), marginTop: 12 }}>
          <div style={{ color: C.green, fontWeight: 700, fontSize: 11, marginBottom: 6 }}>☕ THE SAME MISTAKE IN JAVA</div>
          <pre style={{ ...pre, color: C.red }}>{`Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException:
    Index 8 out of bounds for length 8`}</pre>
          <div style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>Java stops at the 9th letter and tells you exactly where. The marks stay 95. How it does this: Unit 1.5.</div>
        </div>
      )}

      <KeyInsight color={C.red}>
        <strong style={{ color: C.red }}>C trusts you completely.</strong> Writing past the end of an array
        isn't an error — it silently overwrites whatever lives next door. In 1990 this caused crashes,
        corrupted data and security holes that took days to track down.
      </KeyInsight>
    </div>
  );
}

// ── Section 4: Count the cost of every bug fix ──
function CostWidget() {
  const [n, setN] = useState(4);
  const [bugs, setBugs] = useState(0);
  return (
    <div>
      <p style={p}>
        Your cricket app is a hit and must reach more machines. Pick how many machines you support,
        then press <strong style={{ color: C.text }}>"A customer found a bug!"</strong> a few times. Every fix
        must be rebuilt and re-tested on every machine.
      </p>

      <label style={{ color: C.muted, fontSize: 12 }}>machines supported = <strong style={{ color: C.accent }}>{n}</strong></label>
      <input type="range" min={1} max={8} value={n} onChange={(e) => setN(+e.target.value)} style={{ width: "100%", accentColor: C.accent, marginBottom: 12 }} />

      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        <button style={btn(C.red, true)} onClick={() => setBugs((b) => b + 1)}>🐞 A customer found a bug!</button>
        <button style={btn(C.muted)} onClick={() => setBugs(0)}>↺ Reset</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={box(C.red)}>
          <div style={{ color: C.red, fontWeight: 700, fontSize: 11, marginBottom: 8 }}>❌ 1990: ONE BUILD PER MACHINE</div>
          <div style={{ fontSize: 12, color: C.muted }}>Builds &amp; test runs</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: C.red }}>{n * (bugs + 1)}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 3, marginTop: 8 }}>
            {Array.from({ length: Math.min(n * (bugs + 1), 64) }).map((_, k) => (
              <span key={k} style={{ width: 12, height: 12, borderRadius: 3, background: C.red + "99" }} />
            ))}
          </div>
          <div style={{ fontSize: 11, color: C.muted, marginTop: 8 }}>Plus {n} compilers to buy and {n} machines on your desk.</div>
        </div>
        <div style={box(C.green)}>
          <div style={{ color: C.green, fontWeight: 700, fontSize: 11, marginBottom: 8 }}>✨ THE DREAM: ONE BUILD, ANY MACHINE</div>
          <div style={{ fontSize: 12, color: C.muted }}>Builds &amp; test runs</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: C.green }}>{bugs + 1}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 3, marginTop: 8 }}>
            {Array.from({ length: bugs + 1 }).map((_, k) => (
              <span key={k} style={{ width: 12, height: 12, borderRadius: 3, background: C.green + "99" }} />
            ))}
          </div>
          <div style={{ fontSize: 11, color: C.muted, marginTop: 8 }}>Did anything like this exist in 1990? Not yet…</div>
        </div>
      </div>

      <KeyInsight color={C.green}>
        <strong style={{ color: C.green }}>Cost grew with every machine.</strong> Supporting <em>n</em> machines
        meant <em>n</em> times the building and testing, forever. A group at Sun Microsystems was about to
        hit this wall head-on — with TV set-top boxes.
      </KeyInsight>
    </div>
  );
}

// ── Quiz ──
function Quiz({ onComplete }) {
  const questions = [
    {
      q: "In 1990 you compile a C program on an IBM PC and copy the program file to a Macintosh. What happens when you run it?",
      options: ["It runs, a bit slower", "It won't run — its machine code is for an Intel CPU, not a Motorola 68000", "The Mac recompiles it automatically", "It runs but prints garbage"],
      answer: 1,
      explain: "A C compiler outputs machine code for one CPU family. The Mac's 68000 can't understand x86 bytes — you need a separate build.",
    },
    {
      q: "Turbo C (16-bit int):\nint fee = 40000;\nprintf(\"%d\", fee);\n\nWhat is printed?",
      options: ["40000", "An error: number too large", "-25536", "32767"],
      answer: 2,
      explain: "16-bit int tops out at 32,767. 40000 wraps around to 40000 − 65536 = −25536 — silently, with no error.",
    },
    {
      q: "In the struct trace, marks changed from 95 to 7168361. No line assigned to marks. Why?",
      options: ["printf has a bug", "strcpy wrote past the end of name[8] into the bytes of marks — C doesn't check array bounds", "The compiler reordered the lines", "95 is too large for an int"],
      answer: 1,
      explain: "\"Subramaniam\" needs 12 bytes; name has 8. C kept writing into the next 4 bytes — which belonged to marks.",
    },
    {
      q: "Your company supports 5 machines. A bug is fixed. How many builds and test runs does the fix need in the 1990 world?",
      options: ["1", "5", "2", "None — it's only one line"],
      answer: 1,
      explain: "One build and one round of testing per machine: 5. This multiplying cost is exactly what made people dream of \"write once, run anywhere\".",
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
          {score === 4 ? "Perfect! You can feel the pain of 1990 programmers now." :
            score >= 2 ? "Good. Replay \"The Stray Write\" once more — that memory picture comes back in Unit 1.5." :
              "Revisit \"One Code, Many Machines\" and \"Same Code, Different Answer\", then try again."}
        </div>
        <div style={{ padding: 20, borderRadius: 12, background: `linear-gradient(135deg, ${C.accentGlow}22, ${C.purple}22)`, border: `1px solid ${C.accent}55` }}>
          <div style={{ color: C.accent, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>🎓 Unit 1.1 Complete!</div>
          <div style={{ color: C.muted, fontSize: 13, lineHeight: 1.7 }}>
            You've seen the three headaches of the C/C++ era: one build per machine, an <code>int</code> whose
            size changes with the compiler, and memory with no guard rails.<br /><br />
            <strong style={{ color: C.accent }}>Next up: Unit 1.2 — The Green Project.</strong> 1991. A secret
            team at Sun, a handheld TV remote, and a new language called Oak.
          </div>
        </div>
      </div>
    );
  }

  const q = questions[current];
  return (
    <div>
      <div style={{ color: C.muted, fontSize: 12, marginBottom: 8 }}>Question {current + 1} of {questions.length}</div>
      <div style={{ color: C.text, fontWeight: 600, fontSize: 15, marginBottom: 16, whiteSpace: "pre-wrap", fontFamily: q.q.includes("\n") ? "monospace" : "inherit" }}>{q.q}</div>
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
export default function Unit1_1({ student, onUnitComplete }) {
  const sections = [
    { id: "ship", label: "One Code, Many Machines" },
    { id: "int", label: "Same Code, Different Answer" },
    { id: "ptr", label: "The Stray Write" },
    { id: "cost", label: "Count the Cost" },
    { id: "quiz", label: "Quiz & Wrap-up" },
  ];

  const [activeSection, setActiveSection] = useState(0);
  const [completed, setCompleted] = useState([]);

  const markComplete = (idx) => { if (!completed.includes(idx)) setCompleted((prev) => [...prev, idx]); };
  const goNext = () => { markComplete(activeSection); setActiveSection((s) => Math.min(sections.length - 1, s + 1)); };

  const h3 = { color: C.text, marginBottom: 6, marginTop: 0 };
  const content = [
    <div><h3 style={h3}>One Program, Four Machines</h3><ShipWidget /></div>,
    <div><h3 style={h3}>Same Code, Different Answer</h3><SizeWidget /></div>,
    <div><h3 style={h3}>The Stray Write</h3><OverflowTrace /></div>,
    <div><h3 style={h3}>Count the Cost</h3><CostWidget /></div>,
    <div>
      <h3 style={h3}>Quick Quiz</h3>
      <p style={{ color: C.muted, fontSize: 13, marginBottom: 20 }}>4 questions on the world before Java.</p>
      <Quiz onComplete={() => { markComplete(4); onUnitComplete && onUnitComplete(); }} />
    </div>,
  ];

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Space Grotesk', system-ui, sans-serif", color: C.text, paddingBottom: 40 }}>
      <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "14px 24px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: C.accentGlow, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>☕</div>
        <div>
          <div style={{ fontSize: 12, color: C.muted, letterSpacing: 1 }}>MODULE 1 › UNIT 1.1</div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>The World Before Java</div>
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
