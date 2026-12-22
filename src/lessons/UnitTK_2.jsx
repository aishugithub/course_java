import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13.5, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });
const inp = { fontFamily: CODE_FONT, fontSize: 15, padding: "4px 8px", borderRadius: 6, border: `1.5px solid ${T.blue}` };
const q = (s) => `"${s}"`;

// ── The ruler: every character has an index ──
function Ruler() {
  const [s, setS] = useState("Chennai");
  const [i, setI] = useState(0);
  const k = Math.min(i, Math.max(0, s.length - 1));
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <span style={{ fontFamily: CODE_FONT }}>String s =</span>
        <input value={s} maxLength={16} onChange={(e) => { setS(e.target.value); setI(0); }} style={{ ...inp, width: 190 }} />
      </div>
      <div style={{ display: "flex", gap: 3, flexWrap: "wrap", margin: "12px 0" }}>
        {[...s].map((c, j) => (
          <button key={j} aria-label={`index ${j}: ${c === " " ? "space" : c}`} onClick={() => setI(j)} style={{ width: 38, padding: "4px 0", borderRadius: 6, cursor: "pointer", fontFamily: CODE_FONT, border: `2px solid ${j === k ? T.amber : T.border}`, background: j === k ? tint(T.amber, "25") : T.card }}>
            <div style={{ fontSize: 17, fontWeight: 700, minHeight: 22 }}>{c === " " ? "␣" : c}</div>
            <div style={{ fontSize: 11, color: T.muted }}>{j}</div>
          </button>
        ))}
      </div>
      {s.length > 0 ? (
        <div style={pre}>{[["s.length()", s.length], [`s.charAt(${k})`, `'${s[k]}'`], [`s.charAt(${s.length})`, `StringIndexOutOfBoundsException: the last index is ${s.length - 1}`]].map(([a, b]) => `${a.padEnd(16)}// ${b}`).join("\n")}</div>
      ) : <div style={{ color: T.muted }}>An empty String: length() is 0, and there is no charAt(0).</div>}
      <div style={{ fontSize: 13.5, color: T.slate }}>Click a letter. Indexes start at 0, exactly like an array (Lesson 7.1), so the last one is length() - 1.</div>
    </div>
  );
}

// ── Comparing: ==, equals, equalsIgnoreCase, trim ──
function Compare() {
  const [a, setA] = useState(" asha rao ");
  const [b, setB] = useState("Asha Rao");
  const rows = [
    ["a == b", "false", "Two different String objects (one typed at the keyboard): == asks \"same object?\"", T.red],
    ["a.equals(b)", String(a === b), "Same letters, same case, same spaces?", a === b ? T.green : T.orange],
    ["a.equalsIgnoreCase(b)", String(a.toLowerCase() === b.toLowerCase()), "Same letters, ignoring capitals?", T.blue],
    ["a.trim().equalsIgnoreCase(b.trim())", String(a.trim().toLowerCase() === b.trim().toLowerCase()), "First cut the spaces off both ends, then compare.", T.green],
  ];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", fontFamily: CODE_FONT }}>
        <span>a (typed) =</span><input value={a} onChange={(e) => setA(e.target.value)} style={{ ...inp, width: 150 }} />
        <span>b =</span><input value={b} onChange={(e) => setB(e.target.value)} style={{ ...inp, width: 150 }} />
      </div>
      <div style={{ display: "grid", gap: 6, marginTop: 12 }}>
        {rows.map(([c, v, why, col]) => (
          <div key={c} style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${tint(col, "60")}`, borderRadius: 8, padding: "6px 10px", background: tint(col, "08") }}>
            <code style={{ fontFamily: CODE_FONT, minWidth: 290 }}>{c}</code>
            <strong style={{ fontFamily: CODE_FONT, color: v === "true" ? T.green : T.red, minWidth: 48 }}>{v}</strong>
            <span style={{ fontSize: 13, color: T.slate }}>{why}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Cutting: indexOf and substring ──
function Cut() {
  const [s, setS] = useState("asha.rao@college.in");
  const at = s.indexOf("@");
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(4);
  const f = Math.min(from, s.length), t = Math.min(Math.max(to, f), s.length);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", fontFamily: CODE_FONT }}>
        <span>String email =</span><input value={s} onChange={(e) => setS(e.target.value)} style={{ ...inp, width: 240 }} />
      </div>
      <div style={{ display: "flex", gap: 2, flexWrap: "wrap", margin: "12px 0 6px" }}>
        {[...s].map((c, j) => (
          <div key={j} style={{ width: 24, textAlign: "center", fontFamily: CODE_FONT, borderRadius: 4, border: `1.5px solid ${j === at ? T.purple : j >= f && j < t ? T.amber : T.border}`, background: j >= f && j < t ? tint(T.amber, "28") : T.card }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{c}</div>
            <div style={{ fontSize: 9.5, color: T.muted }}>{j}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center", fontSize: 13.5 }}>
        <label>from <input type="range" min={0} max={s.length} value={f} onChange={(e) => setFrom(Number(e.target.value))} /> {f}</label>
        <label>to <input type="range" min={0} max={s.length} value={t} onChange={(e) => setTo(Number(e.target.value))} /> {t}</label>
        <button onClick={() => { setFrom(0); setTo(Math.max(at, 0)); }} style={btnStyle(T.card, T.navy)}>the user name</button>
        <button onClick={() => { setFrom(at + 1); setTo(s.length); }} style={btnStyle(T.card, T.navy)}>the site</button>
      </div>
      <div style={pre}>{[["email.indexOf('@')", `${at}${at < 0 ? "   (-1 means: not found)" : ""}`], [`email.substring(${f}, ${t})`, `${q(s.slice(f, t))}   (from ${f} up to, NOT including, ${t})`], [`email.substring(${f})`, `${q(s.slice(f))}   (from ${f} to the end)`]].map(([a, b]) => `${a.padEnd(26)}// ${b}`).join("\n")}</div>
      <div style={{ fontSize: 13.5, color: T.slate }}>The length of substring(from, to) is always to - from. So substring(0, indexOf('@')) is everything before the @, and substring(indexOf('@') + 1) everything after it.</div>
    </div>
  );
}

// ── Strings never change: immutability, case and format ──
const FMT = [
  ["String.format(\"%d marks\", 85)", "85 marks", "%d: a whole number"],
  ["String.format(\"%.2f\", 87.456)", "87.46", "%.2f: a decimal, rounded to 2 places"],
  ["String.format(\"%s scored %d\", \"Asha\", 85)", "Asha scored 85", "%s: a String; the values fill the %s and %d in order"],
  ["\"java\".toUpperCase()", "JAVA", "a NEW String in capitals"],
  ["\"  hi  \".trim()", "hi", "a NEW String without the spaces at both ends"],
];
function Immutable() {
  const [fixed, setFixed] = useState(false);
  const [k, setK] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6 }}>
        <button onClick={() => setFixed(false)} style={pill(!fixed, T.red)}>name.toUpperCase();</button>
        <button onClick={() => setFixed(true)} style={pill(fixed, T.green)}>name = name.toUpperCase();</button>
      </div>
      <div style={pre}>{`String name = "asha";
${fixed ? "name = name.toUpperCase();" : "name.toUpperCase();"}
System.out.println(name);`}</div>
      <div style={term(false)}>{fixed ? "ASHA" : "asha"}</div>
      <div style={{ fontSize: 14, color: fixed ? T.green : T.red, margin: "6px 0 14px" }}>{fixed ? "The new String is kept in name." : "toUpperCase() made a new String \"ASHA\" and nobody kept it. A String itself never changes (it is immutable)."}</div>
      <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>MORE TOOLS: CLICK ONE</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0" }}>
        {FMT.map((x, j) => <button key={j} onClick={() => setK(j)} style={pill(k === j, T.blue)}>{x[0].split("(")[0].replace(/^"[^"]*"/, "s")}</button>)}
      </div>
      <div style={pre}>{FMT[k][0]}   // {q(FMT[k][1])}</div>
      <div style={{ fontSize: 13.5, color: T.slate }}>{FMT[k][2]}</div>
    </div>
  );
}

// ── Exercises ──
const EMAIL_CODE = `public class Main {
    public static void main(String[] args) {
        String email = "  Asha.Rao@College.in ";
        email = email.trim();
        System.out.println("Length: " + email.length());
        int at = email.indexOf('@');
        String user = email.substring(0, at);
        String site = email.substring(at + 1);
        System.out.println("User: " + user);
        System.out.println("Site: " + site.toLowerCase());
        System.out.println("First letter: " + user.charAt(0));
        System.out.println(String.format("%s has %d letters", user, user.length()));
        System.out.println(site.equalsIgnoreCase("college.in"));
    }
}`;

const STR_PREDICT = `public class Main {
    public static void main(String[] args) {
        String s = "Java";
        s.toUpperCase();
        System.out.println(s);
        s = s.toUpperCase();
        System.out.println(s);
        System.out.println(s.indexOf('V'));
        System.out.println(s.indexOf('x'));
        System.out.println("ab".equals("AB") + " " + "ab".equalsIgnoreCase("AB"));
        System.out.println(s.substring(1, 3));
    }
}`;

const PIN_START = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("PIN: ");
        String pin = sc.next();
        if (pin == "1234") {
            System.out.println("Welcome");
        } else {
            System.out.println("Wrong PIN");
        }
    }
}`;

const INITIALS_START = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Full name: ");
        String name = sc.nextLine().trim().toUpperCase();
        // find the space, then print the two initials
    }
}`;

export const EXERCISES = {
  emailTyped: {
    id: "emailTyped", kind: "type", title: "Take an email apart",
    task: <><strong>The question:</strong> an email was typed with spaces around it. Clean it, count its characters, split it at the @ into the user name and the site, and print the user's first letter and a formatted line.</>,
    show: EMAIL_CODE, typeLines: [2, 4, 6, 7, 8], solution: EMAIL_CODE,
    hints: ["Line 2 is the main method line: public static void main(String[] args) {", "email = email.trim();  keeps the trimmed copy.", "int at = email.indexOf('@');  then  substring(0, at)  and  substring(at + 1)."],
    tests: [{ expect: "Length: 19\nUser: Asha.Rao\nSite: college.in\nFirst letter: A\nAsha.Rao has 8 letters\ntrue" }],
    requires: [{ re: /email\s*=\s*email\s*\.\s*trim\s*\(\s*\)/, msg: "Keep the trimmed copy: email = email.trim();" }],
  },
  strPredict: {
    id: "strPredict", kind: "predict", title: "Predict: a String that will not change",
    task: <><strong>The question:</strong> a String is made upper case twice (once without keeping the result), searched with indexOf, compared with and without case, and cut with substring. What are the six lines of output?</>,
    code: STR_PREDICT, solution: "Java\nJAVA\n2\n-1\nfalse true\nAV",
    hints: ["The first toUpperCase() result is thrown away, so s is still \"Java\".", "After s = s.toUpperCase(), s is \"JAVA\": V is at index 2, x is not there (-1), substring(1, 3) is indexes 1 and 2."],
  },
  fixPin: {
    id: "fixPin", kind: "fix", title: "Bug: the right PIN is refused",
    task: <><strong>The question:</strong> a PIN check lets the user in only for 1234. Type <code>1234</code> when you run it: it says <code>Wrong PIN</code>. Find out why and fix it.</>,
    starter: PIN_START,
    solution: PIN_START.replace('pin == "1234"', 'pin.equals("1234")'),
    hints: ["== asks: is pin the very same object as the text \"1234\" in the code? A String read from the keyboard is a new object.", "Compare the letters: pin.equals(\"1234\")"],
    tests: [
      { inputs: ["1234"], expect: "PIN: 1234\nWelcome" },
      { inputs: ["9999"], expect: "PIN: 9999\nWrong PIN", hidden: true, why: "A wrong PIN must still be refused." },
    ],
    forbids: [{ re: /pin\s*==/, msg: "Don't compare Strings with ==: use equals." }],
  },
  initialsMake: {
    id: "initialsMake", kind: "make", title: "Make: initials from a full name",
    task: <><strong>The question:</strong> read a full name such as <code>asha rao</code> and print its initials with a dot after each: <code>Initials: A.R.</code> The name is already trimmed and in capitals. Find the space with <code>indexOf</code>; the first initial is at 0, the second just after the space.</>,
    starter: INITIALS_START,
    solution: INITIALS_START.replace("        // find the space, then print the two initials", `        int sp = name.indexOf(' ');
        System.out.println("Initials: " + name.charAt(0) + "." + name.charAt(sp + 1) + ".");`),
    hints: ["int sp = name.indexOf(' ');", "name.charAt(0)  and  name.charAt(sp + 1)", "Start the println with the text \"Initials: \" so the chars join as text, not as numbers."],
    tests: [
      { inputs: ["asha rao"], expect: "Full name: asha rao\nInitials: A.R." },
      { inputs: ["ravi kumar"], expect: "Full name: ravi kumar\nInitials: R.K.", hidden: true, why: "Use indexOf to find the space: names have different lengths." },
    ],
    requires: [{ re: /indexOf\s*\(/, msg: "Find the space with indexOf(' ')." }, { re: /charAt\s*\(/, msg: "Take each initial with charAt." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Index", kicker: "A STRING IS AN OBJECT", title: "Every letter has a number",
    blocks: [
      <P>You've printed Strings since Lesson 2.1. A String is not a primitive: it is an object of the class <code>String</code>, and it carries methods. In C a string is a bare <code>char</code> array ending in a hidden <code>'\0'</code>, and you count its length yourself; Java's String knows its own length. Type a word and click its letters:</P>,
      <Ruler />,
      <KeyIdea><code>s.length()</code> counts the characters; <code>s.charAt(i)</code> gives the one at index i, from 0 to length() - 1.</KeyIdea>,
    ],
  },
  {
    label: "Compare", kicker: "THE TRAP", title: "Same name, but == says false",
    blocks: [
      <P>A login form compares what was typed with the saved name. Change both boxes and watch four ways to compare:</P>,
      <Compare />,
      <Note color={T.red} icon="⚠️">With two Strings, <code>==</code> compares the objects, not the letters. It can look right with two fixed texts in the code and then fail with text from the keyboard. Always use <code>equals</code>.</Note>,
      <KeyIdea><code>equals</code>: same letters. <code>equalsIgnoreCase</code>: same letters, any capitals. <code>trim()</code> first, if spaces may have crept in.</KeyIdea>,
    ],
  },
  {
    label: "Cut", kicker: "SEARCH AND SLICE", title: "indexOf and substring",
    blocks: [
      <P>An email holds two parts: the user name and the site. Find the @ with <code>indexOf</code>, then cut with <code>substring</code>. Move the sliders or use the buttons:</P>,
      <Cut />,
      <KeyIdea><code>indexOf(c)</code> finds the first position of c (or -1). <code>substring(a, b)</code> copies from a up to, not including, b.</KeyIdea>,
    ],
  },
  {
    label: "New Strings", kicker: "IMMUTABLE", title: "A String never changes",
    blocks: [
      <P>Every String method that seems to change the text really builds a <strong>new</strong> String. If you don't keep it in a variable, it is lost:</P>,
      <Immutable />,
      <KeyIdea>Strings are <strong>immutable</strong>: write <code>s = s.trim();</code>, not just <code>s.trim();</code>. <code>String.format</code> builds a String with %d, %.2f and %s filled in.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Clean, cut and compare",
    blocks: [
      <P>Take an email apart, predict a String that won't change, fix a PIN check, and make initials from a name.</P>,
      E.emailTyped,
      E.strPredict,
      E.fixPin,
      E.initialsMake,
      <KeyIdea>Next, Lesson TK.3: the Math class. ^ is not "to the power", and rounding -2.5 has a surprise.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "String s = \"Kerala\"; What is s.charAt(s.length() - 1)?", options: ["'K'", "'a'", "'l'", "StringIndexOutOfBoundsException"], answer: 1, explain: "length() is 6, so the last index is 5: 'a'." },
  { q: "\"college\".substring(2, 5) is…", options: ["\"lle\"", "\"olle\"", "\"lleg\"", "\"ll\""], answer: 0, explain: "From index 2 up to, not including, 5: indexes 2, 3, 4 = l, l, e." },
  { q: "String t = \"  hi \"; t.trim(); System.out.println(t.length()); prints…", options: ["2", "5", "3", "0"], answer: 1, explain: "trim() made a new String, but t was not changed: it still has 5 characters." },
  { q: "The safe way to check a typed answer against \"yes\", any capitals, is…", options: ["ans == \"yes\"", "ans.equals(\"yes\")", "ans.equalsIgnoreCase(\"yes\")", "ans = \"yes\""], answer: 2, explain: "equalsIgnoreCase accepts yes, Yes and YES. == compares objects, not letters." },
];

export default function UnitTK_2(props) {
  return (
    <LessonShell {...props} unitId="UnitTK_2" crumb="TOOLKIT › LESSON TK.2" title="Strings Have Tools: String Methods"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson TK.3 — Ready-Made Maths: The Math Class", text: "pow, sqrt, abs, max and round, and why 2 ^ 3 is 1." }} />
  );
}
