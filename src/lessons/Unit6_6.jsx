import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});

// ── The Mission ──
const NEEDS = [
  ["Visit every digit of the number", "while (temp > 0) with % 10 and / 10", "Lesson 6.4", T.blue],
  ["Count the digits and add them up", "counter++ and sum += d", "Lessons 6.3, 6.4", T.teal],
  ["Build the reverse; palindrome if it equals n", "rev = rev * 10 + d, then ==", "Lesson 6.4", T.blue],
  ["Armstrong: cubes of digits add up to n", "cubes += d * d * d", "Lesson 6.4", T.purple],
  ["Prime: stop at the first divisor", "for, if, break", "Lesson 6.5", T.red],
  ["Say \"one-digit\", \"two-digit\", \"three-digit\"", "switch (digits) with default", "Lesson 6.2", T.green],
];

function Mission() {
  const [tick, setTick] = useState({});
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ border: `1.5px solid ${T.amber}`, background: tint(T.amber, "12"), borderRadius: 12, padding: "10px 14px", fontSize: 14.5, marginBottom: 10, color: T.slate, lineHeight: 1.6 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2 }}>THE MISSION</span><br />
        The maths club wants a Number Detective: give it any positive number and it reports how many digits it has, their sum, the number reversed, and whether it is a palindrome, an Armstrong number and a prime.
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        {NEEDS.map(([need, tool, where, col], i) => (
          <label key={i} style={{ display: "flex", alignItems: "center", gap: 10, border: `1px solid ${tick[i] ? T.green : T.border}`, borderRadius: 10, background: T.card, padding: "8px 12px", cursor: "pointer", flexWrap: "wrap" }}>
            <input type="checkbox" checked={!!tick[i]} onChange={() => setTick({ ...tick, [i]: !tick[i] })} style={{ accentColor: T.green, width: 17, height: 17 }} />
            <span style={{ flex: "1 1 220px", fontSize: 14.5 }}>{need}</span>
            {tick[i] ? <><span style={{ fontFamily: CODE_FONT, fontSize: 13.5, color: col, fontWeight: 700 }}>{tool}</span><span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>{where}</span></>
              : <span style={{ fontSize: 12.5, color: T.muted }}>which tool? tick to check</span>}
          </label>
        ))}
      </div>
    </div>
  );
}

// ── Build in steps ──
const V = [
  { t: "v1: peel and count", note: "One loop visits every digit. Copy n into temp first: the loop wears temp down to 0.", code: `int n = 153;
int temp = n;
int digits = 0, sum = 0;
while (temp > 0) {
    int d = temp % 10;
    digits++;
    sum += d;
    temp /= 10;
}
System.out.println("Digits: " + digits);
System.out.println("Digit sum: " + sum);` },
  { t: "v2: same loop, more answers", note: "No second loop needed: the same round also builds the reverse and the cubes. A switch turns the digit count into words.", code: `int n = 153;
int temp = n;
int digits = 0, sum = 0, rev = 0, cubes = 0;
while (temp > 0) {
    int d = temp % 10;
    digits++;
    sum += d;
    rev = rev * 10 + d;
    cubes += d * d * d;
    temp /= 10;
}
switch (digits) {
    case 1: System.out.println(n + " is a one-digit number"); break;
    case 2: System.out.println(n + " is a two-digit number"); break;
    case 3: System.out.println(n + " is a three-digit number"); break;
    default: System.out.println(n + " has " + digits + " digits");
}
System.out.println("Digit sum: " + sum);
System.out.println("Reversed: " + rev);
System.out.println("Palindrome: " + (rev == n));
System.out.println("Armstrong: " + (digits == 3 && cubes == n));` },
  { t: "v3: add the prime test", note: "A second loop with a flag and break. i * i <= n stops at √n, so even big numbers are quick.", code: `// … v2's loop and switch …
boolean prime = n > 1;
for (int i = 2; i * i <= n; i++) {
    if (n % i == 0) {
        prime = false;
        break;
    }
}
System.out.println("Prime: " + prime);` },
];

function Steps() {
  const [i, setI] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {V.map((v, k) => <button key={k} onClick={() => setI(k)} style={pill(i === k, T.blue)}>{v.t}</button>)}
      </div>
      <Note color={T.blue} icon="➕">{V[i].note}</Note>
      <div style={{ marginTop: 10 }}><CodeBlock title={`inside main (${V[i].t})`} code={V[i].code} /></div>
    </div>
  );
}

// ── Play it ──
function report(n) {
  let temp = n, digits = 0, sum = 0, rev = 0, cubes = 0;
  while (temp > 0) { const d = temp % 10; digits++; sum += d; rev = rev * 10 + d; cubes += d * d * d; temp = Math.trunc(temp / 10); }
  let prime = n > 1, div = null;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) { prime = false; div = i; break; }
  const size = ["", "a one-digit number", "a two-digit number", "a three-digit number"][digits];
  return { digits, sum, rev, cubes, prime, div, lines: [
    size ? `${n} is ${size}` : `${n} has ${digits} digits`,
    `Digit sum: ${sum}`, `Reversed: ${rev}`, `Palindrome: ${rev === n}`, `Armstrong: ${digits === 3 && cubes === n}`, `Prime: ${prime}`,
  ] };
}
function Detective() {
  const [n, setN] = useState(153);
  const r = report(n);
  const badges = [
    ["Palindrome", r.rev === n, `${r.rev} ${r.rev === n ? "==" : "≠"} ${n}`],
    ["Armstrong", r.digits === 3 && r.cubes === n, r.digits === 3 ? `cubes add to ${r.cubes}` : "only 3-digit numbers here"],
    ["Prime", r.prime, r.prime ? "no divisor up to √n" : n < 2 ? "below 2" : `${n} % ${r.div} == 0`],
  ];
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {[153, 121, 7, 97, 370, 1221, 407].map((v) => <button key={v} onClick={() => setN(v)} style={{ ...pill(n === v, T.blue), fontFamily: CODE_FONT }}>{v}</button>)}
        <input type="number" value={n} onChange={(e) => setN(Math.min(99999999, Math.max(1, Math.trunc(+e.target.value) || 1)))} style={{ width: 110, padding: "6px 9px", fontFamily: CODE_FONT, border: `1.5px solid ${T.border}`, borderRadius: 8, background: T.codeBg, color: T.text }} />
      </div>
      <div className="fh-two" style={{ marginTop: 10 }}>
        <div style={{ background: T.termBg, color: T.termText, fontFamily: CODE_FONT, fontSize: 13.5, borderRadius: 10, padding: "8px 14px", whiteSpace: "pre-wrap" }}>{r.lines.join("\n")}</div>
        <div style={{ display: "grid", gap: 6 }}>
          {badges.map(([t, ok, why]) => (
            <div key={t} style={{ border: `1.5px solid ${ok ? T.green : T.border}`, borderRadius: 10, padding: "6px 12px", background: ok ? tint(T.green, "10") : T.card }}>
              <strong style={{ color: ok ? T.green : T.muted }}>{ok ? "✓" : "✗"} {t}</strong> <span style={{ fontSize: 12.5, color: T.muted, fontFamily: CODE_FONT }}>{why}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>Hunt: find a number that is a palindrome <em>and</em> prime (hint: three digits, starts with 1).</div>
    </div>
  );
}

// ── Exercises ──
const FULL = `public class Main {
    public static void main(String[] args) {
        int n = 153;
        int temp = n;
        int digits = 0, sum = 0, rev = 0, cubes = 0;
        while (temp > 0) {
            int d = temp % 10;
            digits++;
            sum += d;
            rev = rev * 10 + d;
            cubes += d * d * d;
            temp /= 10;
        }
        switch (digits) {
            case 1: System.out.println(n + " is a one-digit number"); break;
            case 2: System.out.println(n + " is a two-digit number"); break;
            case 3: System.out.println(n + " is a three-digit number"); break;
            default: System.out.println(n + " has " + digits + " digits");
        }
        System.out.println("Digit sum: " + sum);
        System.out.println("Reversed: " + rev);
        System.out.println("Palindrome: " + (rev == n));
        System.out.println("Armstrong: " + (digits == 3 && cubes == n));
        boolean prime = n > 1;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                prime = false;
                break;
            }
        }
        System.out.println("Prime: " + prime);
    }
}`;

export const EXERCISES = {
  full: {
    id: "full", kind: "type", title: "The Number Detective",
    task: <>Type the whole detective and run it. Then try <code>n = 1221</code>, <code>n = 97</code> and <code>n = 370</code>.</>,
    show: FULL, typeLines: [6, 7, 12, 14, 20, 25], solution: FULL,
    hints: ["One while loop does the digit work; one for loop does the prime test.", "Each case in the switch ends with break;", "(rev == n) needs brackets inside the println, or + would run first."],
    tests: [{ expect: "153 is a three-digit number\nDigit sum: 9\nReversed: 351\nPalindrome: false\nArmstrong: true\nPrime: false" }],
    requires: [{ re: /while\s*\(/, msg: "Peel the digits with a while loop." }, { re: /switch\s*\(\s*digits\s*\)/, msg: "Use switch (digits) for the size line." }, { re: /\bbreak\s*;[\s\S]*\bbreak\s*;[\s\S]*\bbreak\s*;[\s\S]*\bbreak\s*;/, msg: "The prime loop also needs a break." }],
  },
  fixPal: {
    id: "fixPal", kind: "fix", title: "Bug: the palindrome part",
    task: <>It should print <code>Reversed: 1221</code> and <code>Palindrome: true</code>. javac stops first. Then it never finishes: what makes <code>temp</code> reach 0?</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int n = 1221;
        int temp = n;
        int rev = 0;
        while (temp > 0) {
            int d = temp % 10
            rev = rev * 10 + d;
        }
        System.out.println("Reversed: " + rev);
        System.out.println("Palindrome: " + (rev == n));
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int n = 1221;
        int temp = n;
        int rev = 0;
        while (temp > 0) {
            int d = temp % 10;
            rev = rev * 10 + d;
            temp /= 10;
        }
        System.out.println("Reversed: " + rev);
        System.out.println("Palindrome: " + (rev == n));
    }
}`,
    hints: ["int d = temp % 10 is missing its ;", "Nothing in the loop changes temp, so temp > 0 is true forever.", "Add temp /= 10; as the last line of the loop."],
    tests: [{ expect: "Reversed: 1221\nPalindrome: true" }],
  },
  perfect: {
    id: "perfect", kind: "make", title: "Make: a new detective skill, perfect numbers",
    task: <>A <strong>perfect number</strong> equals the sum of its divisors smaller than itself: 28 = 1 + 2 + 4 + 7 + 14. Set <code>int n = 28;</code>, add up every <code>i</code> from 1 to n − 1 that divides n, and print <code>28 is a perfect number</code> (or <code>… is not a perfect number</code>).</>,
    starter: `public class Main {
    public static void main(String[] args) {
        int n = 28;
        int sum = 0;
        // loop i from 1 to n - 1, add the divisors
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        int n = 28;
        int sum = 0;
        for (int i = 1; i < n; i++) {
            if (n % i == 0) {
                sum += i;
            }
        }
        if (sum == n) {
            System.out.println(n + " is a perfect number");
        } else {
            System.out.println(n + " is not a perfect number");
        }
    }
}`,
    hints: ["for (int i = 1; i < n; i++)", "if (n % i == 0) { sum += i; }", "After the loop: if (sum == n) … else …"],
    tests: [{ expect: "28 is a perfect number" }],
    requires: [{ re: /\b(for|while)\s*\(/, msg: "Use a loop to find the divisors." }, { re: /%/, msg: "Test each divisor with %." }, { re: /not a perfect/, msg: "Also handle the \"not a perfect number\" case." }],
    forbids: [{ re: /"28/, msg: "Print the variable n, not the typed number." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "CAPSTONE", title: "The Number Detective",
    blocks: [
      <P>Every decision and loop from Module 6 in one program. Plan first: which tool does each job? Think, then tick to check.</P>,
      <Mission />,
      <KeyIdea>Before coding, ask of each job: does it <strong>choose</strong> (if, switch) or <strong>repeat</strong> (while, for)? Does it need to <strong>stop early</strong> (break)?</KeyIdea>,
    ],
  },
  {
    label: "Build in Steps", kicker: "ONE IDEA AT A TIME", title: "Three versions",
    blocks: [
      <P>Each version adds one idea to the one before:</P>,
      <Steps />,
      <KeyIdea>v1 <strong>loops</strong>, v2 gets <strong>more out of the same loop</strong> and <strong>switches</strong>, v3 adds a <strong>second loop that stops early</strong>.</KeyIdea>,
    ],
  },
  {
    label: "Play It", kicker: "THE FINISHED PROGRAM", title: "Interrogate some numbers",
    blocks: [
      <P>The v3 program, live. Feed it numbers and read its report, exactly as Java would print it:</P>,
      <Detective />,
      <Note color={T.purple} icon="💡">The four 3-digit Armstrong numbers are 153, 370, 371 and 407. Check them all.</Note>,
      <KeyIdea>The left side is the program's real output; the badges show <em>why</em>. When your own program disagrees, compare it line by line.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Build it yourself",
    blocks: [
      <P>Type the detective, fix a broken part, then teach it a new skill.</P>,
      E.full,
      E.fixPal,
      E.perfect,
      <Note color={T.blue} icon="🚀">Challenge upgrades: make Armstrong work for any number of digits (raise each digit to the power <code>digits</code> with a small inner loop); or add a <code>switch (choice)</code> menu that prints only the report the user picks.</Note>,
      <KeyIdea>Your programs can now choose and repeat. Module 7 gives them a row of boxes to loop over: arrays.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "Why does the detective copy n into temp before the digit loop?", options: ["Java requires two variables", "The loop divides temp down to 0, and n is still needed afterwards", "temp is faster", "To avoid a compile error"], answer: 1, explain: "The loop destroys the number it peels. Comparisons like rev == n need the original." },
  { q: "For n = 121, which is true?", options: ["Armstrong", "Prime", "Palindrome", "Perfect"], answer: 2, explain: "121 reversed is 121. It is 11 × 11, so not prime; 1 + 8 + 1 = 10, so not Armstrong." },
  { q: "The prime loop uses i * i <= n. For n = 97, the last i tried is…", options: ["96", "48", "9", "97"], answer: 2, explain: "9 × 9 = 81 ≤ 97, but 10 × 10 = 100 > 97. Divisors beyond √n would have a partner below it." },
  { q: "digits = 5. Which line does switch (digits) print?", options: ["Nothing", "The case 3 line", "The default line", "A compile error"], answer: 2, explain: "No case matches 5, so default runs: \"… has 5 digits\"." },
];

export default function Unit6_6(props) {
  return (
    <LessonShell {...props} unitId="Unit6_6" crumb="MODULE 6 › LESSON 6.6" title="Capstone: The Number Detective"
      sections={sections} quiz={quiz}
      next={{ title: "Module 6 Theory Corner", text: "\"Explain the control statements in Java\", entry vs exit controlled, break vs continue: the exam answers, part by part." }} />
  );
}
