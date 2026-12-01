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

// ── Section 1: Put the story in order ──
const EVENTS = [
  { y: 1996, t: "JDK 1.0 is released", d: "January 1996: the first official Java Development Kit. Anyone can download javac and the JVM for free." },
  { y: 1999, t: "Java moves to the server (J2EE)", d: "Applets fade, but banks and big companies start running their back-office systems on Java. This is where most Java lives today." },
  { y: 2006, t: "Sun starts open-sourcing Java (OpenJDK)", d: "Announced in November 2006: Java's source code is published under a free licence. Anyone can read it, build it, improve it." },
  { y: 2008, t: "Android phones arrive", d: "Android apps were written in Java (today also Kotlin). Billions of phones made Java the first language of mobile apps." },
  { y: 2010, t: "Oracle buys Sun", d: "January 2010: Oracle completes its purchase of Sun Microsystems and becomes Java's steward." },
  { y: 2011, t: "Minecraft 1.0 (Java Edition)", d: "One of the best-selling games ever was first built in Java — and the original edition still runs on a JVM." },
];
const SHUFFLED = [3, 0, 5, 1, 4, 2];

function OrderWidget() {
  const [order, setOrder] = useState([]);
  const [wrong, setWrong] = useState(null);
  const done = order.length === EVENTS.length;

  const pick = (i) => {
    if (order.includes(i)) return;
    const expected = EVENTS.findIndex((_, k) => !order.includes(k));
    if (i === expected) { setOrder([...order, i]); setWrong(null); }
    else setWrong(i);
  };

  return (
    <div>
      <p style={p}>
        Unit 1.3 ended in 1995 with a launch on stage. What happened next was an explosion.
        <strong style={{ color: C.text }}> Click the events in the order they happened</strong> — earliest first.
        A wrong click shakes the card; no penalty.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 8, marginBottom: 14 }}>
        {SHUFFLED.map((i) => {
          const placed = order.includes(i);
          const col = placed ? C.green : wrong === i ? C.red : C.accent;
          return (
            <button key={i} onClick={() => pick(i)} disabled={placed} style={{
              ...box(col), borderColor: col, textAlign: "left", cursor: placed ? "default" : "pointer",
              opacity: placed ? 0.45 : 1, fontSize: 13, color: C.text, fontFamily: "inherit",
              animation: wrong === i ? "fhShake .3s" : "none",
            }}>
              {EVENTS[i].t}
            </button>
          );
        })}
      </div>
      <style>{`@keyframes fhShake { 25% { transform: translateX(-5px) } 75% { transform: translateX(5px) } }`}</style>
      {wrong !== null && <div style={{ fontSize: 12, color: C.red, marginBottom: 10 }}>Not yet — something else happened before "{EVENTS[wrong].t}".</div>}

      <div style={{ ...box(C.teal), position: "relative" }}>
        <div style={{ fontSize: 10, color: C.teal, letterSpacing: 1, marginBottom: 8 }}>YOUR TIMELINE</div>
        {order.length === 0 && <div style={{ fontSize: 12, color: C.muted }}>Empty. Click the earliest event above.</div>}
        {order.map((i) => (
          <div key={i} style={{ display: "flex", gap: 12, padding: "6px 0", borderTop: `1px dashed ${C.border}` }}>
            <div style={{ fontFamily: "monospace", fontWeight: 700, color: C.teal, width: 44 }}>{EVENTS[i].y}</div>
            <div style={{ fontSize: 12.5, lineHeight: 1.6 }}><strong>{EVENTS[i].t}.</strong> <span style={{ color: C.muted }}>{EVENTS[i].d}</span></div>
          </div>
        ))}
        {done && <button style={{ ...btn(C.muted), marginTop: 8 }} onClick={() => { setOrder([]); setWrong(null); }}>↺ Try again</button>}
      </div>

      <KeyInsight color={C.green}>
        <strong style={{ color: C.green }}>Java outlived the thing it was launched for.</strong> Applets died,
        but "write once, run anywhere" turned out to be exactly what servers, phones and games needed.
      </KeyInsight>
    </div>
  );
}

// ── Section 2: Where is Java hiding? ──
const SPOTS = [
  { e: "🏦", n: "Your bank's account system", java: true, why: "Banks run huge back-office systems on the JVM: reliable, portable across their servers, and full of safety checks." },
  { e: "📱", n: "An Android app", java: true, why: "Android apps are written in Java or Kotlin. (They run on Android's own runtime, not a desktop JVM — but the code is Java.)" },
  { e: "💳", n: "The chip on your SIM / debit card", java: true, why: "Many smart cards run Java Card — a tiny Java for chips. Billions of SIM cards carry it." },
  { e: "⛏️", n: "Minecraft: Java Edition", java: true, why: "The name says it. Mods are written in Java too." },
  { e: "🛒", n: "A big shopping site's servers", java: true, why: "Order, payment and stock systems on large e-commerce sites are very often Java (frameworks like Spring)." },
  { e: "🖱️", n: "The buttons inside a web page", java: false, why: "That's JavaScript — remember Unit 1.3: Java ≠ JavaScript." },
  { e: "🐧", n: "The Windows / Linux kernel", java: false, why: "Operating-system kernels are written in C (with some C++ and assembly). Java runs ON the OS, not as it." },
  { e: "📊", n: "Hadoop / Kafka big-data tools", java: true, why: "Hadoop is written in Java and Kafka runs on the JVM. Data teams at many companies use them every day." },
];

function HidingWidget() {
  const [guess, setGuess] = useState({});
  const right = Object.entries(guess).filter(([i, v]) => SPOTS[i].java === v).length;
  return (
    <div>
      <p style={p}>
        You've probably used Java today without seeing it. <strong style={{ color: C.text }}>For each thing, guess:
        is Java running inside it?</strong>
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
        {SPOTS.map((s, i) => {
          const g = guess[i];
          const col = g === undefined ? C.border : g === s.java ? C.green : C.red;
          return (
            <div key={i} style={{ ...box(col), borderColor: col }}>
              <div style={{ fontSize: 26 }}>{s.e}</div>
              <div style={{ fontWeight: 700, fontSize: 13, margin: "4px 0 8px" }}>{s.n}</div>
              {g === undefined ? (
                <div style={{ display: "flex", gap: 6 }}>
                  <button style={btn(C.green)} onClick={() => setGuess({ ...guess, [i]: true })}>☕ Java</button>
                  <button style={btn(C.muted)} onClick={() => setGuess({ ...guess, [i]: false })}>Not Java</button>
                </div>
              ) : (
                <div style={{ fontSize: 12, lineHeight: 1.6, color: C.muted }}>
                  <strong style={{ color: col }}>{g === s.java ? "✓ Right." : "✗ Not quite."} {s.java ? "Java inside." : "Not Java."}</strong> {s.why}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 10 }}>Correct: <strong style={{ color: C.green }}>{right}</strong> / {SPOTS.length}</div>

      <KeyInsight>
        <strong style={{ color: C.purple }}>Java mostly hides on servers and inside devices.</strong> You rarely
        see a "Java" window — but your payment, your order and your phone's apps often pass through Java code.
      </KeyInsight>
    </div>
  );
}

// ── Section 3: Who owns Java? ──
const ERAS = [
  { y: "1995", who: "Sun Microsystems", open: 0, txt: "Sun created Java and controlled it alone. Free to download, but the source code was Sun's." },
  { y: "1998", who: "Sun + the Java Community Process", open: 25, txt: "The JCP lets other companies propose and vote on new Java features. Still Sun's code." },
  { y: "2007", who: "OpenJDK (open source)", open: 70, txt: "Sun releases Java's source under the GPL licence. OpenJDK becomes the home of Java's code." },
  { y: "2010", who: "Oracle (steward) + OpenJDK", open: 80, txt: "Oracle buys Sun and leads Java. Development stays in the open OpenJDK project." },
  { y: "Today", who: "OpenJDK + many free builds", open: 100, txt: "Oracle, Eclipse Temurin, Amazon Corretto, Microsoft, Red Hat and others all ship free JDKs built from the same OpenJDK code. Pick any one." },
];

function OwnerWidget() {
  const [k, setK] = useState(0);
  const e = ERAS[k];
  return (
    <div>
      <p style={p}>
        In 1995 one company held Java. Today it belongs, in practice, to everyone. <strong style={{ color: C.text }}>Drag the slider through time.</strong>
      </p>
      <input type="range" min={0} max={ERAS.length - 1} value={k} onChange={(ev) => setK(+ev.target.value)} style={{ width: "100%" }} />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.muted, fontFamily: "monospace", marginBottom: 12 }}>
        {ERAS.map((x) => <span key={x.y}>{x.y}</span>)}
      </div>
      <div style={{ ...box(C.accent) }}>
        <div style={{ fontSize: 10, color: C.accent, letterSpacing: 1 }}>{e.y} · WHO STEERS JAVA</div>
        <div style={{ fontSize: 18, fontWeight: 700, margin: "4px 0 8px" }}>{e.who}</div>
        <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.7, marginBottom: 12 }}>{e.txt}</div>
        <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>How open is it?</div>
        <div style={{ height: 14, background: C.bg, borderRadius: 7, border: `1px solid ${C.border}` }}>
          <div style={{ width: `${e.open}%`, height: "100%", background: C.green, borderRadius: 7, transition: "width .4s" }} />
        </div>
      </div>
      <KeyInsight color={C.green}>
        <strong style={{ color: C.green }}>The JDK you install is free and open source.</strong> "OpenJDK" is the
        shared code; Temurin, Corretto and Oracle's builds are different packagings of it. You'll meet the JDK properly in Unit 2.4.
      </KeyInsight>
    </div>
  );
}

// ── Section 4: Java and your career ──
const WORDS = [
  { w: "Java", j: true, m: "This whole course" },
  { w: "OOP", j: true, m: "Modules on classes, objects, inheritance" },
  { w: "Exception handling", j: true, m: "The exceptions module" },
  { w: "Collections", j: true, m: "The collections module (ArrayList, HashMap)" },
  { w: "Multithreading", j: true, m: "The threads module" },
  { w: "JDBC", j: true, m: "Java's way to talk to databases" },
  { w: "Spring Boot", j: true, m: "A Java framework — built on everything above" },
  { w: "Photoshop", j: false },
  { w: "CSS", j: false },
  { w: "AutoCAD", j: false },
];

function CareerWidget() {
  const [hit, setHit] = useState([]);
  const javaWords = WORDS.filter((x) => x.j).length;
  const found = hit.filter((i) => WORDS[i].j).length;
  return (
    <div>
      <p style={p}>
        Java is one of the most-hired skills in Indian IT. Here is a typical fresher job post.
        <strong style={{ color: C.text }}> Click every skill that belongs to the Java world.</strong>
      </p>
      <div style={{ ...box(C.border), fontSize: 13, lineHeight: 2, marginBottom: 12 }}>
        <div style={{ fontWeight: 700 }}>Graduate Engineer Trainee — Software</div>
        <div style={{ color: C.muted, fontSize: 12, marginBottom: 6 }}>B.Tech / B.E. (any branch) · Bengaluru · Chennai · Pune</div>
        Required skills:{" "}
        {WORDS.map((x, i) => {
          const on = hit.includes(i);
          const col = !on ? C.accent : x.j ? C.green : C.red;
          return (
            <button key={i} onClick={() => setHit(on ? hit.filter((y) => y !== i) : [...hit, i])} style={{ ...btn(col, on), margin: "0 4px 4px 0", padding: "3px 10px" }}>
              {x.w}{on ? (x.j ? " ✓" : " ✗") : ""}
            </button>
          );
        })}
      </div>
      <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>Java skills found: <strong style={{ color: C.green }}>{found}</strong> / {javaWords}</div>
      {hit.length > 0 && (
        <div style={{ ...box(C.teal) }}>
          <div style={{ fontSize: 10, color: C.teal, letterSpacing: 1, marginBottom: 6 }}>WHERE THIS COURSE TEACHES IT</div>
          {hit.map((i) => (
            <div key={i} style={{ fontSize: 12.5, padding: "3px 0", color: WORDS[i].j ? C.text : C.red }}>
              {WORDS[i].j ? `☕ ${WORDS[i].w} → ${WORDS[i].m}` : `✗ ${WORDS[i].w} isn't Java — it's a design or web skill.`}
            </div>
          ))}
        </div>
      )}
      <KeyInsight>
        <strong style={{ color: C.purple }}>Frameworks are built on the basics.</strong> Spring Boot is just Java
        classes, objects and exceptions underneath. Get your foothold on the basics in this course and the
        frameworks become learnable.
      </KeyInsight>
    </div>
  );
}

// ── Quiz ──
function Quiz({ onComplete }) {
  const questions = [
    {
      q: "Which came first?",
      options: ["Android phones running Java apps", "JDK 1.0 released", "Oracle buys Sun", "Minecraft 1.0"],
      answer: 1,
      explain: "JDK 1.0 shipped in January 1996. Android came in 2008, Oracle bought Sun in 2010, Minecraft 1.0 arrived in 2011.",
    },
    {
      q: "Where does most Java code run today?",
      options: ["Applets inside web pages", "Servers and back-end systems (banks, shops), plus Android apps", "Operating-system kernels", "Only in Minecraft"],
      answer: 1,
      explain: "Applets are gone. Java's big home is the server side — banking, e-commerce, big data — plus Android apps.",
    },
    {
      q: "What is OpenJDK?",
      options: ["A paid version of Java", "The open-source code of Java, from which free JDKs (Oracle, Temurin, Corretto…) are built", "A Java IDE", "Another name for JavaScript"],
      answer: 1,
      explain: "Sun open-sourced Java in 2006–07. OpenJDK is the shared code base; many vendors ship free builds of it.",
    },
    {
      q: "A job post asks for Spring Boot. What does that build on?",
      options: ["CSS and HTML", "Core Java: classes, objects, exceptions, collections", "C pointers", "Nothing — it's a separate language"],
      answer: 1,
      explain: "Spring Boot is a Java framework. Its code is ordinary Java classes and objects — the things this course teaches.",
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
          {score === 4 ? "Perfect! You know where Java went after 1995." :
            score >= 2 ? "Good. Replay the timeline once more — the order tells the story." :
              "Revisit \"Where Is Java Hiding?\" and the timeline, then try again."}
        </div>
        <div style={{ padding: 20, borderRadius: 12, background: `linear-gradient(135deg, ${C.accent}22, ${C.purple}22)`, border: `1px solid ${C.accent}55` }}>
          <div style={{ color: C.accent, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>🎓 Unit 1.4 Complete!</div>
          <div style={{ color: C.muted, fontSize: 13, lineHeight: 1.7 }}>
            You've followed Java from JDK 1.0 to banks, phones, smart cards and games — and seen why it's still hired for.<br /><br />
            <strong style={{ color: C.accent }}>Next up: Unit 1.5 — Why Java Was Different.</strong> Run the same bug in C and
            in Java and watch one crash while the other explains itself.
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
export default function Unit1_4({ student, onUnitComplete }) {
  const sections = [
    { id: "order", label: "1996 → Today" },
    { id: "hiding", label: "Where Is Java Hiding?" },
    { id: "owner", label: "Who Owns Java?" },
    { id: "career", label: "Java and Your Career" },
    { id: "quiz", label: "Quiz & Wrap-up" },
  ];

  const [activeSection, setActiveSection] = useState(0);
  const [completed, setCompleted] = useState([]);

  const markComplete = (idx) => { if (!completed.includes(idx)) setCompleted((prev) => [...prev, idx]); };
  const goNext = () => { markComplete(activeSection); setActiveSection((s) => Math.min(sections.length - 1, s + 1)); };

  const h3 = { color: C.text, marginBottom: 6, marginTop: 0 };
  const content = [
    <div><h3 style={h3}>The Java Big Bang: 1996 → Today</h3><OrderWidget /></div>,
    <div><h3 style={h3}>Where Is Java Hiding?</h3><HidingWidget /></div>,
    <div><h3 style={h3}>Who Owns Java?</h3><OwnerWidget /></div>,
    <div><h3 style={h3}>Java and Your Career</h3><CareerWidget /></div>,
    <div>
      <h3 style={h3}>Quick Quiz</h3>
      <p style={{ color: C.muted, fontSize: 13, marginBottom: 20 }}>4 questions on Java after 1995.</p>
      <Quiz onComplete={() => { markComplete(4); onUnitComplete && onUnitComplete(); }} />
    </div>,
  ];

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Space Grotesk', system-ui, sans-serif", color: C.text, paddingBottom: 40 }}>
      <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "14px 24px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: C.accentGlow, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>☕</div>
        <div>
          <div style={{ fontSize: 12, color: C.muted, letterSpacing: 1 }}>MODULE 1 › UNIT 1.4</div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>The Java Big Bang</div>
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
