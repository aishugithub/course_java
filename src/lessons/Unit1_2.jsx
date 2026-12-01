import { useState } from "react";

const C = {
  bg: "#F1EEE6", surface: "#FBF9F4", card: "#FFFFFF",
  accent: "#2B5FB3", accentGlow: "#16294A",
  green: "#1F7A4D", yellow: "#9A6B00", purple: "#6B4FA8",
  red: "#B0322F", orange: "#B0651F", teal: "#0E7C86",
  text: "#16294A", muted: "#40506A", border: "#D6CCB8",
};

const p = { color: C.muted, fontSize: 13, marginBottom: 16, lineHeight: 1.7 };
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

// ── Section 1: The chip lottery ──
const CHIPS = ["Motorola 68000", "Intel 8051", "MIPS R3000", "ARM2", "Zilog Z80"];

function ChipLottery() {
  const [year, setYear] = useState(0);
  const [apps, setApps] = useState(3);
  const chipsSoFar = CHIPS.slice(0, year + 1);
  const cWork = chipsSoFar.length * apps;
  const oakWork = chipsSoFar.length;

  return (
    <div>
      <p style={p}>
        1991. Sun's engineers bet that the next big thing would be <em>smart everyday devices</em>:
        TV set-top boxes, remotes, home controllers. But device makers switch to whichever chip is
        cheapest that year. Pick how many programs your box runs, then press <strong style={{ color: C.text }}>Next year →</strong>.
      </p>

      <label style={{ color: C.muted, fontSize: 12 }}>programs on the box (TV guide, remote, games…) = <strong style={{ color: C.accent }}>{apps}</strong></label>
      <input type="range" min={1} max={10} value={apps} onChange={(e) => setApps(+e.target.value)} style={{ width: "100%", accentColor: C.accent, marginBottom: 12 }} />

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
        <div style={{ ...box(C.teal), padding: "8px 14px" }}>
          <span style={{ fontSize: 11, color: C.muted }}>{1991 + year} · this year's chip: </span>
          <strong style={{ color: C.teal, fontFamily: "monospace" }}>{CHIPS[year]}</strong>
        </div>
        <button style={btn(C.accentGlow, true)} disabled={year === CHIPS.length - 1} onClick={() => setYear((y) => y + 1)}>Next year →</button>
        <button style={btn(C.muted)} onClick={() => setYear(0)}>↺ Reset</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={box(C.orange)}>
          <div style={{ color: C.orange, fontWeight: 700, fontSize: 11, marginBottom: 8 }}>⚙️ THE C / C++ WAY</div>
          <div style={{ fontSize: 12, color: C.muted }}>Every program rebuilt + retested for every chip</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: C.orange }}>{cWork}</div>
          {chipsSoFar.map((c) => (
            <div key={c} style={{ fontSize: 11, color: C.muted, fontFamily: "monospace" }}>{c}: {apps} rebuild{apps > 1 ? "s" : ""}</div>
          ))}
        </div>
        <div style={box(C.green)}>
          <div style={{ color: C.green, fontWeight: 700, fontSize: 11, marginBottom: 8 }}>🌳 THE GREEN TEAM'S IDEA</div>
          <div style={{ fontSize: 12, color: C.muted }}>Programs compiled ONCE; one small interpreter per chip</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: C.green }}>{oakWork}</div>
          {chipsSoFar.map((c) => (
            <div key={c} style={{ fontSize: 11, color: C.muted, fontFamily: "monospace" }}>{c}: 1 interpreter</div>
          ))}
        </div>
      </div>

      <KeyInsight color={C.green}>
        <strong style={{ color: C.green }}>Don't port the programs — port one small interpreter.</strong> Compile
        every program for an <em>imaginary</em> machine, then teach each real chip to run that imaginary
        machine. Adding more programs costs nothing extra. You'll meet this imaginary machine by name in Module 2: the JVM.
      </KeyInsight>
    </div>
  );
}

// ── Section 2: Fix C++ or start fresh? (match the headache to the decision) ──
const HEADACHES = [
  { id: "build", text: "One build per machine", from: "1.1 · One Code, Many Machines" },
  { id: "int",   text: "int is 16 bits here, 32 bits there", from: "1.1 · Same Code, Different Answer" },
  { id: "ptr",   text: "A stray write silently overwrites marks", from: "1.1 · The Stray Write" },
];
const DECISIONS = [
  { id: "build", text: "Compile to code for an imaginary machine; run it with a small interpreter on each real chip" },
  { id: "decoy", text: "Make programs run faster than C", why: "Not a goal — early Oak was actually slower than C. Safety and portability came first." },
  { id: "ptr",   text: "No pointer arithmetic; every array index checked; memory freed automatically" },
  { id: "int",   text: "Fixed sizes for every type: int is 32 bits on every machine, always" },
];

function MatchWidget() {
  const [pick, setPick] = useState(null);
  const [done, setDone] = useState([]);
  const [msg, setMsg] = useState(null);

  const tryMatch = (d) => {
    if (!pick || done.includes(d.id)) return;
    if (d.id === pick) { setDone((x) => [...x, d.id]); setMsg({ ok: true, t: "✓ Matched!" }); setPick(null); }
    else setMsg({ ok: false, t: d.why || "✗ That decision fixes a different headache. Try again." });
  };

  return (
    <div>
      <p style={p}>
        James Gosling first tried to build the device software in C++. He kept hitting the same walls
        you saw in Unit 1.1, so he started a new language. <strong style={{ color: C.text }}>Click a headache, then click the design decision that cures it.</strong>
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ color: C.orange, fontSize: 11, fontWeight: 700 }}>⚙️ C/C++ HEADACHE</div>
          {HEADACHES.map((h) => {
            const ok = done.includes(h.id), on = pick === h.id;
            return (
              <button key={h.id} disabled={ok} onClick={() => { setPick(h.id); setMsg(null); }} style={{
                ...box(ok ? C.green : on ? C.accent : C.orange), textAlign: "left", cursor: ok ? "default" : "pointer",
                color: C.text, fontSize: 13, borderColor: ok ? C.green : on ? C.accent : C.orange + "55",
              }}>
                {ok ? "✓ " : ""}{h.text}
                <div style={{ fontSize: 10, color: C.muted, marginTop: 4 }}>from Unit {h.from}</div>
              </button>
            );
          })}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ color: C.green, fontSize: 11, fontWeight: 700 }}>🌳 OAK DESIGN DECISION</div>
          {DECISIONS.map((d) => {
            const ok = done.includes(d.id);
            return (
              <button key={d.id} onClick={() => tryMatch(d)} style={{
                ...box(ok ? C.green : C.border), textAlign: "left", color: ok ? C.green : C.text, fontSize: 12.5,
                cursor: pick && !ok ? "pointer" : "default", opacity: pick || ok ? 1 : 0.7,
              }}>{ok ? "✓ " : ""}{d.text}</button>
            );
          })}
        </div>
      </div>

      <div style={{ minHeight: 24, marginTop: 10, fontSize: 12.5, color: msg ? (msg.ok ? C.green : C.red) : C.muted }}>
        {done.length === 3 ? "All three cured. Notice: none of them is about speed." : msg ? msg.t : pick ? "Now click the decision on the right." : "Start with any headache on the left."}
      </div>

      <KeyInsight>
        <strong style={{ color: C.purple }}>Oak wasn't "C++ with new syntax".</strong> It kept C's familiar
        look — braces, semicolons, <code>int</code>, <code>if</code>, <code>for</code> — but removed the parts that
        made programs crash or behave differently on each machine. Gosling named it <strong style={{ color: C.text }}>Oak</strong>,
        after the oak tree outside his office window.
      </KeyInsight>
    </div>
  );
}

// ── Section 3: The Green timeline ──
const EVENTS = [
  { y: "Dec 1990", t: "\"I'm leaving\"", d: "Sun engineer Patrick Naughton is about to quit for another company. CEO Scott McNealy asks him to write down what's wrong at Sun and how he'd fix it. His frank letter leads to a small, secret project." },
  { y: "1991", t: "The Green team", d: "James Gosling, Mike Sheridan and Patrick Naughton lead a small team moved to a separate office on Sand Hill Road, Menlo Park — cut off from the rest of Sun so they can think freely. Mission: the software for the coming wave of smart devices." },
  { y: "1991", t: "Oak is born", d: "Frustrated with C++, Gosling designs a new language for the devices: small, safe, and chip-independent. He names it Oak, after a tree outside his window." },
  { y: "Sept 1992", t: "The *7 demo", d: "The team demos *7 (\"Star Seven\"), a handheld controller with a small touchscreen for TVs and home devices. On screen, a cartoon helper waves at you: Duke, who later became Java's mascot. Everything on it runs in Oak." },
  { y: "Late 1992", t: "FirstPerson, Inc.", d: "Sun turns the team into a company, FirstPerson, to sell the technology to cable-TV and electronics firms." },
  { y: "1993", t: "The deals fall through", d: "FirstPerson bids to build interactive TV set-top boxes for Time Warner — and loses the contract to Silicon Graphics. Other deals collapse too. The interactive-TV market simply isn't ready." },
  { y: "Early 1994", t: "Dead end?", d: "Brilliant language, working demo, no customers. The team has to decide what to do with Oak…" },
];

function Timeline() {
  const [sel, setSel] = useState(0);
  const [seen, setSeen] = useState([0]);
  const open = (i) => { setSel(i); setSeen((s) => (s.includes(i) ? s : [...s, i])); };
  const e = EVENTS[sel];
  return (
    <div>
      <p style={p}>
        A secret team, a tree, a cartoon mascot and a failed business. <strong style={{ color: C.text }}>Click every point</strong> on the timeline.
      </p>

      <div style={{ position: "relative", display: "flex", justifyContent: "space-between", margin: "10px 6px 4px" }}>
        <div style={{ position: "absolute", top: 9, left: 0, right: 0, height: 2, background: C.border }} />
        {EVENTS.map((ev, i) => (
          <button key={i} onClick={() => open(i)} title={ev.t} style={{
            position: "relative", width: 20, height: 20, borderRadius: "50%", cursor: "pointer", padding: 0,
            background: sel === i ? C.accent : seen.includes(i) ? C.green : C.card,
            border: `2px solid ${sel === i ? C.accent : seen.includes(i) ? C.green : C.muted}`,
          }} />
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, color: C.muted, marginBottom: 14 }}>
        {EVENTS.map((ev, i) => <span key={i} style={{ width: 20, textAlign: "center", whiteSpace: "nowrap", color: sel === i ? C.accent : C.muted }}>{ev.y.replace(/^\w+ /, "")}</span>)}
      </div>

      <div style={{ ...box(C.accent), minHeight: 120 }}>
        <div style={{ fontSize: 11, color: C.accent, letterSpacing: 1 }}>{e.y.toUpperCase()}</div>
        <div style={{ fontSize: 17, fontWeight: 700, margin: "4px 0 8px" }}>{e.t}</div>
        <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.7 }}>{e.d}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
        <button style={btn(C.muted)} disabled={sel === 0} onClick={() => open(sel - 1)}>◀ Earlier</button>
        <span style={{ fontSize: 12, color: C.muted, alignSelf: "center" }}>{seen.length} / {EVENTS.length} explored</span>
        <button style={btn(C.accent)} disabled={sel === EVENTS.length - 1} onClick={() => open(sel + 1)}>Later ▶</button>
      </div>

      <KeyInsight color={C.yellow}>
        <strong style={{ color: C.yellow }}>The technology worked; the market wasn't there.</strong> By 1994 Oak
        could run the same program on any chip, safely — and nobody was buying set-top boxes.
      </KeyInsight>
    </div>
  );
}

// ── Section 4: What would you do? ──
const CHOICES = [
  { t: "Keep pitching TV set-top boxes", real: false, r: "They already had — for two years. The Time Warner bid was lost, and interactive TV wouldn't take off for many more years. Oak would most likely have died with it." },
  { t: "Sell Oak as a C++ replacement for desktop PCs", real: false, r: "A tough sell in 1994: desktop software was locked into C/C++ and Windows. Why switch languages for apps that only need one machine?" },
  { t: "Shut the project down", real: false, r: "Many good projects end exactly this way. If Sun had done this, you'd be learning a different language this semester." },
  { t: "Aim Oak at the new World Wide Web", real: true, r: "This is what they did. The Web connected every kind of computer — PCs, Macs, Unix machines — exactly the \"many different chips\" problem Oak was built to solve." },
];

function PivotChoice() {
  const [tried, setTried] = useState([]);
  const [cur, setCur] = useState(null);
  return (
    <div>
      <p style={p}>
        You lead the Green team in early 1994. Oak works, the demo works, the business doesn't.
        Meanwhile, a new web browser called <strong style={{ color: C.text }}>Mosaic</strong> is spreading fast across
        universities. <strong style={{ color: C.text }}>What would you do?</strong> Try every option.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {CHOICES.map((c, i) => {
          const on = cur === i, was = tried.includes(i);
          const col = on ? (c.real ? C.green : C.yellow) : was ? C.muted : C.border;
          return (
            <button key={i} onClick={() => { setCur(i); setTried((t) => (t.includes(i) ? t : [...t, i])); }} style={{
              ...box(col), borderColor: col, textAlign: "left", color: C.text, fontSize: 13, cursor: "pointer",
            }}>
              {was ? (c.real ? "🌐 " : "· ") : "○ "}{c.t}
            </button>
          );
        })}
      </div>

      {cur !== null && (
        <div style={{ ...box(CHOICES[cur].real ? C.green : C.yellow), marginTop: 12, fontSize: 13, color: C.muted, lineHeight: 1.7 }}>
          <strong style={{ color: CHOICES[cur].real ? C.green : C.yellow }}>{CHOICES[cur].real ? "✓ The real history" : "Likely outcome"}:</strong> {CHOICES[cur].r}
        </div>
      )}
      <div style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>{tried.length} / {CHOICES.length} options explored</div>

      <KeyInsight color={C.green}>
        <strong style={{ color: C.green }}>A failed product, a perfect fit.</strong> Everything that made Oak
        right for many cheap chips also made it right for a network of many different computers. How
        that pivot played out is Unit 1.3.
      </KeyInsight>
    </div>
  );
}

// ── Quiz ──
function Quiz({ onComplete }) {
  const questions = [
    {
      q: "Why did the Green team need one program to run on many different chips?",
      options: ["Sun wanted to sell more SPARC workstations", "Device makers kept switching to whichever chip was cheapest", "C compilers didn't exist for small devices", "Programs ran faster that way"],
      answer: 1,
      explain: "Consumer devices are built as cheaply as possible, so the chip inside changes often. Rebuilding every program for every chip (Unit 1.1) was too costly.",
    },
    {
      q: "Java's first name was Oak. Where did that name come from?",
      options: ["Object-Aware Kernel", "An oak tree outside James Gosling's office window", "The town where Sun was founded", "Oracle"],
      answer: 1,
      explain: "Gosling named the language after the oak tree he could see from his office. It was renamed Java before its public release (Unit 1.3).",
    },
    {
      q: "What was *7 (\"Star Seven\")?",
      options: ["The seventh version of C++", "A handheld touchscreen controller for TVs and home devices, demoed in 1992", "Sun's first web browser", "A set-top box sold by Time Warner"],
      answer: 1,
      explain: "*7 was the Green team's 1992 demo device, running Oak — and it introduced Duke, who became Java's mascot.",
    },
    {
      q: "Which Oak design decision cures the \"stray write\" bug from Unit 1.1?",
      options: ["Making programs run faster than C", "Fixed 32-bit int", "No pointer arithmetic and every array index checked", "One interpreter per chip"],
      answer: 2,
      explain: "If every array access is checked and you can't do arithmetic on pointers, a long name can never spill into the marks next door.",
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
          {score === 4 ? "Perfect! You know Java's secret origin story." :
            score >= 2 ? "Good. Replay \"Fix C++ or Start Fresh?\" — those three decisions come back in Unit 1.5." :
              "Revisit the timeline and the matching game, then try again."}
        </div>
        <div style={{ padding: 20, borderRadius: 12, background: `linear-gradient(135deg, ${C.accentGlow}22, ${C.purple}22)`, border: `1px solid ${C.accent}55` }}>
          <div style={{ color: C.accent, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>🎓 Unit 1.2 Complete!</div>
          <div style={{ color: C.muted, fontSize: 13, lineHeight: 1.7 }}>
            You know why Oak was invented, which C problems it set out to cure, and why its first
            market failed.<br /><br />
            <strong style={{ color: C.accent }}>Next up: Unit 1.3 — The Web Changes Everything.</strong> A browser
            that runs programs, a new name over coffee, and a stage in May 1995.
          </div>
        </div>
      </div>
    );
  }

  const q = questions[current];
  return (
    <div>
      <div style={{ color: C.muted, fontSize: 12, marginBottom: 8 }}>Question {current + 1} of {questions.length}</div>
      <div style={{ color: C.text, fontWeight: 600, fontSize: 15, marginBottom: 16, whiteSpace: "pre-wrap" }}>{q.q}</div>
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
export default function Unit1_2({ student, onUnitComplete }) {
  const sections = [
    { id: "chips", label: "The Chip Lottery" },
    { id: "match", label: "Fix C++ or Start Fresh?" },
    { id: "time", label: "The Green Timeline" },
    { id: "pivot", label: "What Would You Do?" },
    { id: "quiz", label: "Quiz & Wrap-up" },
  ];

  const [activeSection, setActiveSection] = useState(0);
  const [completed, setCompleted] = useState([]);

  const markComplete = (idx) => { if (!completed.includes(idx)) setCompleted((prev) => [...prev, idx]); };
  const goNext = () => { markComplete(activeSection); setActiveSection((s) => Math.min(sections.length - 1, s + 1)); };

  const h3 = { color: C.text, marginBottom: 6, marginTop: 0 };
  const content = [
    <div><h3 style={h3}>The Chip Lottery</h3><ChipLottery /></div>,
    <div><h3 style={h3}>Fix C++ or Start Fresh?</h3><MatchWidget /></div>,
    <div><h3 style={h3}>The Green Timeline (1990–1994)</h3><Timeline /></div>,
    <div><h3 style={h3}>What Would You Do?</h3><PivotChoice /></div>,
    <div>
      <h3 style={h3}>Quick Quiz</h3>
      <p style={{ color: C.muted, fontSize: 13, marginBottom: 20 }}>4 questions on the Green Project.</p>
      <Quiz onComplete={() => { markComplete(4); onUnitComplete && onUnitComplete(); }} />
    </div>,
  ];

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Space Grotesk', system-ui, sans-serif", color: C.text, paddingBottom: 40 }}>
      <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "14px 24px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: C.accentGlow, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>☕</div>
        <div>
          <div style={{ fontSize: 12, color: C.muted, letterSpacing: 1 }}>MODULE 1 › UNIT 1.2</div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>The Green Project</div>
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
