import { useState, useEffect } from "react";
import LessonShell from "../kit/Lesson.jsx";

const C = {
  bg: "#F1EEE6", surface: "#FBF9F4", card: "#FFFFFF",
  accent: "#2B5FB3", accentGlow: "#16294A",
  green: "#1F7A4D", yellow: "#9A6B00", purple: "#6B4FA8",
  red: "#B0322F", orange: "#B0651F", teal: "#0E7C86",
  text: "#16294A", muted: "#40506A", border: "#D6CCB8",
};

const p = { color: C.muted, fontSize: 15.5, marginBottom: 16, lineHeight: 1.75, maxWidth: "78ch" };
const pre = { fontFamily: "monospace", fontSize: 14, color: C.text, margin: 0, whiteSpace: "pre-wrap" };
const box = (col) => ({ background: C.card, border: `1.5px solid ${col}55`, borderRadius: 10, padding: 14 });
const btn = (col, solid) => ({
  padding: "7px 14px", borderRadius: 7, fontSize: 13.5, fontWeight: 600, cursor: "pointer",
  background: solid ? col : col + "18", border: `1px solid ${col}`, color: solid ? "#fff" : col,
});

function KeyInsight({ color = C.purple, children }) {
  return (
    <div style={{ marginTop: 18, background: color + "18", border: `1px solid ${color}44`, borderRadius: 8, padding: "12px 16px", fontSize: 14.5, color: C.muted, lineHeight: 1.7 }}>
      🔑 {children}
    </div>
  );
}

// ── Section 1: Static page vs applet ──
function WebToggle() {
  const [mode, setMode] = useState("static");
  const [marks, setMarks] = useState(410);
  const [submitted, setSubmitted] = useState(null);
  const [waiting, setWaiting] = useState(false);
  const [waits, setWaits] = useState(0);

  useEffect(() => {
    if (!waiting) return;
    const t = setTimeout(() => { setWaiting(false); setSubmitted(marks); }, 2200);
    return () => clearTimeout(t);
  }, [waiting, marks]);

  const pct = (m) => ((m / 500) * 100).toFixed(1);
  const page = { background: "#F4F1EA", color: "#222", borderRadius: 6, padding: 14, fontFamily: "Times New Roman, serif", minHeight: 150 };

  return (
    <div>
      <p style={p}>
        By 1994 the Mosaic browser had put the Web on thousands of desks. But a web page was just a
        <em> document</em>: text and pictures. Any calculation meant sending a form to a server and waiting
        for a whole new page. <strong style={{ color: C.text }}>Try the 1994 page, then switch to the Java page.</strong>
      </p>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button style={btn(C.orange, mode === "static")} onClick={() => setMode("static")}>📄 1994 static page</button>
        <button style={btn(C.green, mode === "applet")} onClick={() => setMode("applet")}>☕ 1995 page with a Java applet</button>
      </div>

      <div style={{ ...box(mode === "static" ? C.orange : C.green), padding: 10 }}>
        <div style={{ fontSize: 11.5, color: C.muted, fontFamily: "monospace", marginBottom: 6 }}>http://www.college.edu/results.html</div>
        {mode === "static" ? (
          <div style={page}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>Percentage Calculator</div>
            <div style={{ margin: "8px 0" }}>Total marks (out of 500): <input type="number" value={marks} onChange={(e) => setMarks(+e.target.value || 0)} style={{ width: 70 }} />{" "}
              <button disabled={waiting} onClick={() => { setWaiting(true); setSubmitted(null); setWaits((w) => w + 1); }}>Submit</button></div>
            {waiting && <div style={{ color: "#555" }}>⏳ Contacting server over a 28.8k modem… loading new page…</div>}
            {submitted !== null && !waiting && <div>A new page arrived: <b>{pct(submitted)}%</b>. Changed one mark? Submit and wait again.</div>}
          </div>
        ) : (
          <div style={page}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>Percentage Calculator <span style={{ fontSize: 12.5, color: "#a05a00" }}>☕ applet</span></div>
            <input type="range" min={0} max={500} value={marks} onChange={(e) => setMarks(+e.target.value)} style={{ width: "100%" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div>Marks <b>{marks}</b> / 500 → <b style={{ fontSize: 20 }}>{pct(marks)}%</b></div>
              <div style={{ flex: 1, height: 14, background: "#ddd", borderRadius: 7 }}>
                <div style={{ width: `${pct(marks)}%`, height: "100%", background: marks >= 200 ? "#2a8a4a" : "#b0322f", borderRadius: 7 }} />
              </div>
            </div>
            <div style={{ fontSize: 13.5, color: "#555", marginTop: 6 }}>No server trip. The program came down with the page and runs on <i>your</i> machine.</div>
          </div>
        )}
      </div>
      {mode === "static" && waits > 0 && <div style={{ fontSize: 13.5, color: C.orange, marginTop: 8 }}>Server round trips so far: {waits}</div>}

      <KeyInsight color={C.green}>
        <strong style={{ color: C.green }}>An applet was a small Java program inside a web page.</strong> The
        browser downloaded it and ran it on the visitor's computer. But the visitors used Windows PCs,
        Macs and Unix machines — the "many different chips" problem from Lesson 1.2. Oak had been built for exactly that.
      </KeyInsight>
    </div>
  );
}

// ── Section 2: Oak needs a new name ──
const NAMES = [
  { n: "Oak", note: "Taken. Another company, Oak Technology, already owned the trademark. The name had to change before launch." },
  { n: "Silk", note: "On the shortlist. Smooth, but it didn't win." },
  { n: "DNA", note: "On the shortlist. Too scientific?" },
  { n: "Ruby", note: "On the shortlist. (A different language took this name in 1995.)" },
  { n: "WRL", note: "\"WebRunner Language\", after the team's browser. Hard to say out loud." },
  { n: "Java", note: "The winner! Java is an island in Indonesia famous for its coffee — and \"java\" is American slang for coffee. The team liked that it sounded lively." },
];

function NameWidget() {
  const [picked, setPicked] = useState(null);
  const [bytes, setBytes] = useState(false);
  return (
    <div>
      <p style={p}>
        The team rebuilt their browser in Oak — first called <strong style={{ color: C.text }}>WebRunner</strong>,
        later <strong style={{ color: C.text }}>HotJava</strong> — the first browser that could run applets. But "Oak" couldn't be
        the language's public name. <strong style={{ color: C.text }}>Click the names they considered.</strong>
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
        {NAMES.map((x, i) => (
          <button key={x.n} onClick={() => setPicked(i)} style={{
            ...btn(x.n === "Java" ? C.green : x.n === "Oak" ? C.red : C.accent, picked === i),
            fontSize: 16, padding: "10px 18px", textDecoration: x.n === "Oak" ? "line-through" : "none",
          }}>{x.n}</button>
        ))}
      </div>

      <div style={{ ...box(picked === null ? C.border : NAMES[picked].n === "Java" ? C.green : C.accent), minHeight: 60, fontSize: 14.5, color: C.muted, lineHeight: 1.7 }}>
        {picked === null ? "Pick a name…" : <><strong style={{ color: C.text }}>{NAMES[picked].n}: </strong>{NAMES[picked].note}</>}
      </div>

      {picked !== null && NAMES[picked].n === "Java" && (
        <div style={{ marginTop: 12 }}>
          <button style={btn(C.yellow)} onClick={() => setBytes(!bytes)}>{bytes ? "Hide" : "☕ Coffee is hidden inside every Java program — show me"}</button>
          {bytes && (
            <div style={{ ...box(C.teal), marginTop: 10 }}>
              <div style={{ fontSize: 11.5, color: C.teal, letterSpacing: 1, marginBottom: 6 }}>FIRST 4 BYTES OF EVERY COMPILED JAVA FILE (.class)</div>
              <div style={{ display: "flex", gap: 8 }}>
                {["CA", "FE", "BA", "BE"].map((b) => (
                  <span key={b} style={{ fontFamily: "monospace", fontSize: 22, color: C.teal, border: `1.5px solid ${C.teal}`, borderRadius: 6, padding: "4px 10px" }}>{b}</span>
                ))}
              </div>
              <div style={{ fontSize: 13.5, color: C.muted, marginTop: 8 }}>Read it as one word: <strong style={{ color: C.yellow }}>CAFE BABE</strong>. The JVM checks these bytes to confirm a file really is Java bytecode. You'll open a .class file yourself in Module 2.</div>
            </div>
          )}
        </div>
      )}

      <KeyInsight>
        <strong style={{ color: C.purple }}>Oak → Java, for a legal reason.</strong> Same language, new name.
        The coffee cup logo is just branding — "Java" doesn't stand for anything technical.
      </KeyInsight>
    </div>
  );
}

// ── Section 3: Write Once, Run Anywhere ──
const OSES = [
  { id: "win", name: "Windows PC" },
  { id: "mac", name: "Apple Macintosh" },
  { id: "sun", name: "Sun Solaris" },
  { id: "lin", name: "Linux PC" },
];

function WoraWidget() {
  const [sent, setSent] = useState(false);
  const [noJvm, setNoJvm] = useState([]);
  const toggle = (id) => setNoJvm((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]));
  return (
    <div>
      <p style={p}>
        <strong style={{ color: C.text }}>23 May 1995, SunWorld conference:</strong> Sun announces Java and the HotJava
        browser to the world. The same day, Netscape — maker of the most popular browser — announces it
        will put Java inside Netscape Navigator. The slogan: <strong style={{ color: C.green }}>"Write Once, Run Anywhere"</strong>.
        Send one compiled program to four different computers.
      </p>

      <div style={{ ...box(C.accent), display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 12 }}>
        <div style={{ fontFamily: "monospace", fontSize: 13.5 }}>Hello.java → <span style={{ color: C.accent }}>javac</span> → <strong style={{ color: C.teal }}>Hello.class</strong> <span style={{ color: C.muted }}>(built ONCE)</span></div>
        <button style={{ ...btn(C.accentGlow, true), marginLeft: "auto" }} onClick={() => setSent(true)}>📡 Send to all 4 →</button>
        <button style={btn(C.muted)} onClick={() => { setSent(false); setNoJvm([]); }}>↺</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10 }}>
        {OSES.map((o) => {
          const hasJvm = !noJvm.includes(o.id);
          const col = !sent ? C.border : hasJvm ? C.green : C.red;
          return (
            <div key={o.id} style={{ ...box(col), borderColor: col }}>
              <div style={{ fontWeight: 700, fontSize: 14.5, marginBottom: 6 }}>{o.name}</div>
              <div style={{ fontSize: 12.5, fontFamily: "monospace", color: sent ? C.teal : C.border }}>Hello.class {sent ? "✓ arrived" : "…"}</div>
              <button onClick={() => toggle(o.id)} style={{ ...btn(hasJvm ? C.green : C.red), fontSize: 12, margin: "8px 0", padding: "4px 8px" }}>
                {hasJvm ? "JVM for this OS ✓" : "No JVM ✗"}
              </button>
              {sent && (
                <div style={{ fontFamily: "monospace", fontSize: 13.5, color: hasJvm ? C.green : C.red }}>
                  {hasJvm ? "> Hello, students!" : "can't run: nothing here understands bytecode"}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 13.5, color: C.muted, marginTop: 8 }}>
        Builds needed: <strong style={{ color: C.green }}>1</strong> (Lesson 1.1 needed one per machine). Now click a "JVM ✓" button to take a machine's JVM away.
      </div>

      <KeyInsight color={C.green}>
        <strong style={{ color: C.green }}>The program is portable; the JVM is not.</strong> Each platform
        (operating system + chip) gets its own JVM (Java Virtual Machine — the small interpreter from Lesson 1.2).
        Like one movie file playing on any device that has a player. No player, no movie.
      </KeyInsight>
    </div>
  );
}

// ── Section 4: Java ≠ JavaScript ──
const CARDS = [
  { t: "System.out.println(\"Hi\");", a: "java", code: true },
  { t: "console.log(\"Hi\");", a: "js", code: true },
  { t: "int marks = 95;  // type is declared and fixed", a: "java", code: true },
  { t: "let marks = 95;", a: "js", code: true },
  { t: "Created at Sun by James Gosling's team", a: "java" },
  { t: "Created at Netscape by Brendan Eich, in about 10 days", a: "js" },
  { t: "Compiled to bytecode in a .class file, run by a JVM", a: "java" },
  { t: "Runs directly in every web browser today", a: "js" },
];

function JavaVsJs() {
  const [ans, setAns] = useState({});
  const right = Object.entries(ans).filter(([i, v]) => CARDS[i].a === v).length;
  return (
    <div>
      <p style={p}>
        Java was so famous in 1995 that Netscape renamed its own new scripting language from LiveScript
        to <strong style={{ color: C.text }}>JavaScript</strong> — a marketing move. It's a completely different language.
        People still confuse them. <strong style={{ color: C.text }}>Sort each card.</strong>
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {CARDS.map((c, i) => {
          const v = ans[i];
          const col = v === undefined ? C.border : v === c.a ? C.green : C.red;
          return (
            <div key={i} style={{ ...box(col), borderColor: col, display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 200, fontSize: 14.5, fontFamily: c.code ? "monospace" : "inherit" }}>{c.t}</div>
              <button style={btn(C.orange, v === "java")} onClick={() => setAns((a) => ({ ...a, [i]: "java" }))}>☕ Java</button>
              <button style={btn(C.yellow, v === "js")} onClick={() => setAns((a) => ({ ...a, [i]: "js" }))}>📜 JavaScript</button>
              {v !== undefined && <span style={{ color: col, fontSize: 15, width: 16 }}>{v === c.a ? "✓" : "✗"}</span>}
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 13.5, color: C.muted, marginTop: 10 }}>Correct: <strong style={{ color: C.green }}>{right}</strong> / {CARDS.length}</div>

      <KeyInsight color={C.red}>
        <strong style={{ color: C.red }}>Java is to JavaScript as car is to carpet.</strong> Similar names,
        different things. In this course we write Java: classes, a <code>main</code> method, declared types,
        compiled by <code>javac</code>.
      </KeyInsight>
    </div>
  );
}

const sections = [
  { label: "Pages That Do Things", kicker: "1994 · THE WEB", title: "Pages That Do Things", blocks: [<div style={{ maxWidth: 900 }}><WebToggle /></div>] },
  { label: "Oak Needs a New Name", kicker: "A LEGAL PROBLEM", title: "Oak Needs a New Name", blocks: [<div style={{ maxWidth: 900 }}><NameWidget /></div>] },
  { label: "Write Once, Run Anywhere", kicker: "23 MAY 1995", title: "Write Once, Run Anywhere", blocks: [<div style={{ maxWidth: 900 }}><WoraWidget /></div>] },
  { label: "Java ≠ JavaScript", kicker: "DON'T MIX THEM UP", title: "Java ≠ JavaScript", blocks: [<div style={{ maxWidth: 900 }}><JavaVsJs /></div>] },
];

const quiz = [
    {
      q: "What was a Java applet?",
      options: ["A Java phone app", "A small Java program inside a web page, downloaded and run on the visitor's computer", "A server that sends web pages", "A shorter name for JavaScript"],
      answer: 1,
      explain: "Applets made web pages interactive by shipping a Java program with the page; the visitor's browser ran it — on any machine with a JVM.",
    },
    {
      q: "Why was Oak renamed Java?",
      options: ["Oak was too slow", "Another company already owned the Oak trademark", "Netscape asked for the change", "Java stands for \"Just Another Virtual Assembler\""],
      answer: 1,
      explain: "Oak Technology held the name. The team picked Java — the coffee island — from a shortlist including Silk, DNA and Ruby.",
    },
    {
      q: "Hello.class runs on Windows, Mac and Linux. What must each machine have?",
      options: ["Its own recompiled Hello.class", "A JVM built for that operating system", "The Hello.java source file", "Netscape Navigator"],
      answer: 1,
      explain: "The bytecode is portable; the JVM is platform-specific. One .class file, a different JVM on each OS.",
    },
    {
      q: "Which statement is true?",
      options: ["JavaScript is the web version of Java", "Java and JavaScript are different languages; JavaScript borrowed the name for marketing", "Java was created by Netscape", "JavaScript code is compiled to .class files"],
      answer: 1,
      explain: "Netscape renamed LiveScript to JavaScript in 1995 to ride Java's fame. Different creators, different design.",
    },
  ];

export default function Unit1_3(props) {
  return (
    <LessonShell {...props} unitId="Unit1_3" crumb="MODULE 1 › LESSON 1.3" title="The Web Changes Everything"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 1.4 — The Java Big Bang", text: "From JDK 1.0 to banks, Android and Minecraft: find out where Java is hiding today." }} />
  );
}
