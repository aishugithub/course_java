import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

// ── Flip cards: a front, a back, a colour ──
function Flip({ front, back, sub, col }) {
  const [open, setOpen] = useState(false);
  return (
    <button onClick={() => setOpen(!open)} style={{ textAlign: "left", cursor: "pointer", fontFamily: "inherit", minHeight: 150, borderRadius: 12, padding: "12px 14px",
      border: `1.5px solid ${col}`, background: open ? tint(col, "10") : T.card, color: T.text, transition: "background .25s" }}>
      {!open ? (
        <>
          <div style={{ fontSize: 17, fontWeight: 700 }}>{front}</div>
          {sub && <div style={{ fontFamily: MONO, fontSize: 11, color: col, marginTop: 4 }}>{sub}</div>}
          <div style={{ fontSize: 12.5, color: T.muted, marginTop: 14 }}>Tap to flip ↻</div>
        </>
      ) : <div style={{ fontSize: 14, color: T.slate, lineHeight: 1.6 }}>{back}</div>}
    </button>
  );
}
const grid = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10, margin: "6px 0 10px" };

const GONE = [
  { f: "Applets", s: "1995 → removed JDK 26 (2026)", b: "Java programs inside web pages (Lesson 1.3). Browsers dropped the plugin; deprecated in JDK 9, the whole java.applet API was finally removed in JDK 26. Replaced by: JavaScript in the browser, Java on the server." },
  { f: "Browser plugin", s: "removed JDK 11 (2018)", b: "The thing that ran applets in Internet Explorer and Firefox — and a favourite target of attackers. Gone with JDK 11." },
  { f: "Java Web Start", s: "removed JDK 11 (2018)", b: "Click a link, download and launch a desktop Java app. Removed in JDK 11; apps now ship with their own runtime (jlink, Lesson 2.4)." },
  { f: "Security Manager", s: "disabled JDK 24 (2025)", b: "The sandbox that kept applets from touching your files. Deprecated in JDK 17 and permanently disabled in JDK 24. Today isolation comes from containers and the operating system." },
  { f: "The separate JRE", s: "gone from JDK 11", b: "No more 'Java Update available' pop-ups: you install one JDK, or apps carry their own trimmed runtime." },
];

const NOW = [
  { f: "Containers & cloud", s: "Docker, Kubernetes", b: "Most Java today runs on servers, packed in containers. The JVM knows it's in a container and sizes its memory to fit. Your bank and food-delivery app's back end are likely here." },
  { f: "GraalVM native image", s: "ahead-of-time", b: "Compiles a Java app all the way to a native executable that starts in milliseconds — Java borrowing C's trick (Lesson 2.2) for when start-up time matters." },
  { f: "Virtual threads", s: "JDK 21 (2023)", b: "A server can now handle a million tasks at once, each in its own cheap 'virtual' thread. You'll meet threads in a later module." },
  { f: "Records", s: "JDK 16 (2021)", b: "One line — record Student(String name, int marks) {} — replaces a whole class: fields, a constructor and helper methods, all written for you. You'll appreciate it once you've written those by hand later in the course." },
  { f: "Shorter main", s: "JDK 25 (2025)", b: "void main() { IO.println(\"Hello\"); } is a whole program now. No class line, no static, no String[] args. You still learn the full form — every existing program uses it." },
];

// ── The release train: click a release ──
const RELEASES = [
  { v: 8, y: "2014", lts: true, f: "Lambdas & streams — the biggest change in Java's history. Still widely used." },
  { v: 9, y: "2017", f: "Modules and jshell. Last of the slow 'wait 3 years' releases." },
  { v: 10, y: "2018", f: "var for local variables. The six-monthly train starts here: every March and September." },
  { v: 11, y: "2018", lts: true, f: "The first LTS on the new schedule. No more separate JRE, applets' plugin and Web Start gone." },
  { v: 14, y: "2020", f: "Switch expressions finalised; helpful NullPointerException messages." },
  { v: 17, y: "2021", lts: true, f: "Sealed classes. LTS releases now every two years." },
  { v: 21, y: "2023", lts: true, f: "Virtual threads, pattern matching for switch, record patterns." },
  { v: 24, y: "2025", f: "Security Manager permanently disabled." },
  { v: 25, y: "2025", lts: true, f: "Compact source files: void main() { IO.println(…); } is a full program." },
  { v: 26, y: "2026", f: "Applet API removed after 31 years." },
  { v: 27, y: "2026", f: "The current release as this lesson was written (September 2026)." },
];

function Train() {
  const [i, setI] = useState(8);
  const r = RELEASES[i];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 4, overflowX: "auto", padding: "4px 0 10px" }}>
        {RELEASES.map((x, k) => (
          <button key={x.v} onClick={() => setI(k)} style={{ flex: "0 0 auto", width: 58, cursor: "pointer", fontFamily: "inherit", borderRadius: 10, padding: "8px 0",
            border: `2px solid ${k === i ? T.navy : x.lts ? T.amber : T.border}`, background: k === i ? T.navy : x.lts ? tint(T.amber, "22") : T.card, color: k === i ? "#fff" : T.text }}>
            <div style={{ fontSize: 17, fontWeight: 700 }}>{x.v}</div>
            <div style={{ fontSize: 10.5, opacity: 0.75 }}>{x.y}</div>
            {x.lts && <div style={{ fontFamily: MONO, fontSize: 9, color: k === i ? T.amber : T.bronze }}>LTS</div>}
          </button>
        ))}
      </div>
      <div style={{ border: `1.5px solid ${r.lts ? T.amber : T.border}`, borderRadius: 12, padding: "12px 14px", background: T.card, maxWidth: 760 }}>
        <div style={{ fontWeight: 700, fontSize: 16 }}>Java {r.v} <span style={{ fontWeight: 400, color: T.muted }}>· {r.y}</span> {r.lts && <span style={{ fontFamily: MONO, fontSize: 11, color: "#fff", background: T.amber, padding: "2px 7px", borderRadius: 5, marginLeft: 6 }}>LONG-TERM SUPPORT</span>}</div>
        <div style={{ fontSize: 14.5, color: T.slate, marginTop: 6, lineHeight: 1.6 }}>{r.f}</div>
      </div>
      <div style={{ fontSize: 12.5, color: T.muted, marginTop: 6 }}>Some releases skipped for space. Amber = LTS: supported for years, the ones companies install. Others are supported for six months.</div>
    </div>
  );
}

// ── Exercises ──
const LTS_START = `public class Main {
    public static void main(String[] args) {
        System.out.println("Java LTS releases:");
        System.out.println("Java 8 - 2014");
        System.out.println("Java 11 - 2018");
        System.out.println("Java 17 - 2021");
    }
}`;
export const EXERCISES = {
  lts: {
    id: "lts", kind: "modify", title: "Finish the LTS list",
    task: <>The list stops at Java 17. Add the <strong>two</strong> LTS releases after it, in the same format, so the last two lines are <code>Java 21 - 2023</code> and <code>Java 25 - 2025</code>.</>,
    starter: LTS_START,
    solution: LTS_START.replace('System.out.println("Java 17 - 2021");', 'System.out.println("Java 17 - 2021");\n        System.out.println("Java 21 - 2023");\n        System.out.println("Java 25 - 2025");'),
    hints: ["Look at the train above: which amber releases come after 17?", "Two more println lines, same format: \"Java 21 - 2023\""],
    tests: [{ expect: "Java LTS releases:\nJava 8 - 2014\nJava 11 - 2018\nJava 17 - 2021\nJava 21 - 2023\nJava 25 - 2025" }],
  },
  gap: {
    id: "gap", kind: "make", title: "How long between LTS releases?",
    task: <>Let Java do the maths. Print two lines: <code>Years from 17 to 21:</code> then the result of <code>2023 - 2021</code> calculated by Java (no quotes around the sum, so it prints <code>2</code>).</>,
    starter: `public class Main {
    public static void main(String[] args) {

    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Years from 17 to 21:");
        System.out.println(2023 - 2021);
    }
}`,
    hints: ["Text in quotes prints as-is; numbers without quotes are calculated (Lesson 2.2's 7 * 24).", "System.out.println(2023 - 2021);"],
    tests: [{ expect: "Years from 17 to 21:\n2" }],
    requires: [{ re: /2023\s*-\s*2021/, msg: "Let Java calculate it: println(2023 - 2021) — don't type the 2 yourself." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Gone", kicker: "WHAT JAVA LEFT BEHIND", title: "Five things from 1995 that are gone",
    blocks: [
      <P>Module 1 told the applet story. Here's how it ended — and what else was retired. Flip each card.</P>,
      <div style={grid}>{GONE.map((g) => <Flip key={g.f} front={g.f} sub={g.s} back={g.b} col={T.red} />)}</div>,
      <KeyIdea>Java dropped its browser half entirely. What survived — and thrived — is the JVM on servers, phones and desktops.</KeyIdea>,
    ],
  },
  {
    label: "Release Train", kicker: "EVERY SIX MONTHS", title: "A new Java every March and September",
    blocks: [
      <P>Java 9 took three years. Since Java 10, a new version leaves the station every six months, on time. Click the releases:</P>,
      <Train />,
      E.lts,
      E.gap,
      <KeyIdea>Many small releases, with an LTS every two years. Colleges and companies mostly use LTS versions: 17, 21, 25.</KeyIdea>,
    ],
  },
  {
    label: "Java Now", kicker: "WHERE IT'S HEADING", title: "Modern Java in five cards",
    blocks: [
      <div style={grid}>{NOW.map((g) => <Flip key={g.f} front={g.f} sub={g.s} back={g.b} col={T.green} />)}</div>,
      <P>The shortest one, side by side:</P>,
      <div className="fh-two" style={{ marginBottom: 10 }}>
        <CodeBlock title="1995 → today: the full form (you learn this)" code={'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello");\n    }\n}'} />
        <CodeBlock title="JDK 25+: compact source file" code={'void main() {\n    IO.println("Hello");\n}'} />
      </div>,
      <Note color={T.blue} icon="ℹ️">The site's in-browser Java is an older JVM, so it runs only the full form. Every program you'll read in jobs and textbooks uses the full form too.</Note>,
      <KeyIdea>Java is 30+ years old and still changing twice a year — keeping its 1995 promise: old bytecode keeps running on new JVMs.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "How often does a new Java version come out today?", options: ["Every 3 years", "Every 6 months (March and September)", "Once a year in January", "Whenever Oracle decides"], answer: 1, explain: "Since Java 10 (2018), a feature release ships every six months." },
  { q: "Which of these is an LTS release?", options: ["Java 22", "Java 21", "Java 23", "Java 26"], answer: 1, explain: "LTS releases: 8, 11, 17, 21, 25. LTS versions get years of updates, so companies standardise on them." },
  { q: "What happened to applets?", options: ["They became Android apps", "Browsers dropped the plugin; Java deprecated them and removed the API in JDK 26", "They are still how most websites run", "They were renamed to JavaScript"], answer: 1, explain: "No modern browser runs applets. Deprecated in JDK 9, deprecated for removal in 17, removed in 26." },
  { q: "Where does most Java run today?", options: ["Inside web pages as applets", "On servers and in the cloud (plus Android and desktop apps)", "Only on Sun workstations", "Nowhere — it's obsolete"], answer: 1, explain: "Banking, e-commerce and big-data back ends run on the JVM, mostly in containers in the cloud." },
];

export default function Unit2_5(props) {
  return (
    <LessonShell {...props} unitId="Unit2_5" crumb="MODULE 2 › LESSON 2.5" title="Java Then and Now"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 2.6 — Capstone: Your Machine, Any Machine", text: "Put Module 2 to work: print your student ID card and your timetable, fix three bugs, and know exactly what happens when you press Run." }} />
  );
}
