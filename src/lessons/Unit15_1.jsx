import { useState } from "react";
import LessonShell from "../kit/Lesson.jsx";
import { T } from "../kit/theme.js";
import { pre, say, row, Slider } from "../kit/lessonBits.jsx";
import { p, idea, note, StepTrace, Compare, Beyond } from "../kit/traceBits.jsx";

// ── How many Strings are made? ──
function Copies() {
  const [n, setN] = useState(100);
  const letters = (n * (n + 1)) / 2;
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <Slider label="rounds" value={n} min={5} max={5000} step={5} onChange={setN} />
      <div style={row}>
        <div style={{ flex: "1 1 240px", border: `2px solid ${T.red}`, borderRadius: 10, padding: 10 }}><div style={pre}>{`String s = "";
for (...) {
    s = s + "x";
}`}</div><div style={say}>{n.toLocaleString("en-IN")} new Strings, and {letters.toLocaleString("en-IN")} letters written in all.</div></div>
        <div style={{ flex: "1 1 240px", border: `2px solid ${T.green}`, borderRadius: 10, padding: 10 }}><div style={pre}>{`StringBuilder sb = new StringBuilder();
for (...) {
    sb.append("x");
}`}</div><div style={say}>One StringBuilder, and {n.toLocaleString("en-IN")} letters written (plus a few moves when its row grows).</div></div>
      </div>
    </div>
  );
}

const MARKS = `public class Main {
    static int total(int... marks) {
        int sum = 0;
        for (int m : marks) {
            sum = sum + m;
        }
        return sum;
    }

    static String line(String name, int... marks) {
        StringBuilder sb = new StringBuilder(name);
        for (int m : marks) {
            sb.append(" ").append(m);
        }
        sb.append(" = ").append(total(marks));
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(line("Asha", 91, 84, 77));
        System.out.println(line("Ravi", 65));
        System.out.println(line("Meena"));
        System.out.println(total(1, 2, 3, 4));
    }
}`;

const TRACE = `public class Main {
    static int count(String... words) {
        return words.length;
    }

    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("java");
        sb.append(17);
        sb.insert(0, "* ");
        System.out.println(sb + " " + sb.length());
        sb.setCharAt(2, 'J');
        sb.deleteCharAt(0);
        System.out.println("[" + sb + "]");
        sb.setLength(3);
        System.out.println(sb.reverse());

        String s = "chai";
        s.toUpperCase();
        System.out.println(s);
        System.out.println(count() + " " + count("a", "b", "c"));
    }
}`;

const ORDER_BUG = `public class Main {
    static String join(String... words, String between) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < words.length; i++) {
            if (i > 0) {
                sb.append(between);
            }
            sb.append(words[i]);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(join("-", "22", "BCE", "1001"));
        System.out.println(join(" and ", "Asha", "Ravi"));
    }
}`;

const SQUEEZE = `import java.util.Scanner;

public class Main {
    static String squeeze(String text) {
        StringBuilder sb = new StringBuilder();
        int i = 0;
        while (i < text.length()) {
            char c = text.charAt(i);
            int run = 0;
            while (i < text.length() && text.charAt(i) == c) {
                run++;
                i++;
            }
            sb.append(c).append(run);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Text: ");
        System.out.println(squeeze(sc.next()));
    }
}`;
const SQUEEZE_START = SQUEEZE.replace(`            int run = 0;
            while (i < text.length() && text.charAt(i) == c) {
                run++;
                i++;
            }
            sb.append(c).append(run);
`, `            // how many times does c stand here, one after the other?
            // move i past them, then append c and the number
            i++;
`);

export const EXERCISES = {
  marksLine: {
    id: "marksLine", kind: "type", title: "One method for any number of marks",
    task: <><strong>The question:</strong> Asha has three marks, Ravi has one, Meena has none yet. Build one line of text for each of them, with the total at the end. A single method must work for all three.</>,
    show: MARKS, typeLines: [1, 2, 11, 13, 16], solution: MARKS,
    tests: [{ expect: "Asha 91 84 77 = 252\nRavi 65 = 65\nMeena = 0\n10" }],
    requires: [{ re: /int\s*\.\.\.\s*marks/, msg: "The method takes any number of marks: int... marks" }, { re: /new\s+StringBuilder\s*\(/, msg: "Build the line in a StringBuilder." }],
    hints: ["Three dots after the type: static int total(int... marks) {", "append gives the builder back, so you can go on: sb.append(\" \").append(m);", "At the end, turn it into a String: return sb.toString();"],
  },
  sbTrace: {
    id: "sbTrace", kind: "predict", title: "Predict: the text under the knife",
    task: <><strong>The question:</strong> a StringBuilder starts as java and is changed five times. A String is asked to change once. What are the five lines? Count the spaces.</>,
    code: TRACE, solution: "* java17 8\n[ Java17]\naJ\nchai\n0 3",
    hints: ["insert(0, \"* \") puts two characters in front, so java starts at index 2.", "deleteCharAt(0) takes the star away, but the space stays.", "setLength(3) keeps the space, J and a. Turned round: a, J, space. The space at the end of a line doesn't matter here.", "A String never changes. toUpperCase() makes a new one, and nobody kept it."],
  },
  fixJoin: {
    id: "fixJoin", kind: "fix", title: "Bug: the three dots are in the wrong place",
    task: <><strong>The question:</strong> put a text between any number of words: <code>22-BCE-1001</code>, then <code>Asha and Ravi</code>. The method doesn't compile. If the dots come first, how could Java know where the words end? Look at how main calls the method.</>,
    starter: ORDER_BUG, solution: ORDER_BUG.replace("String... words, String between", "String between, String... words"),
    tests: [{ expect: "22-BCE-1001\nAsha and Ravi" }],
    requires: [{ re: /String\s*\.\.\.\s*words/, msg: "Keep the varargs: String... words" }],
    hints: ["The parameter with the three dots must be the last one.", "static String join(String between, String... words) {"],
  },
  squeeze: {
    id: "squeeze", kind: "make", title: "Make: squeeze a text",
    task: <><strong>The question:</strong> how can <code>aaabbc</code> be written shorter? As <code>a3b2c1</code>: each letter, then how often it stands there in a row. Old fax machines saved time this way, and interviewers like to ask it. When you run it, type <code>aaabbc</code>.</>,
    starter: SQUEEZE_START, solution: SQUEEZE,
    tests: [
      { inputs: ["aaabbc"], expect: "Text: aaabbc\na3b2c1" },
      { inputs: ["zzzzzzzzzzzz"], expect: "Text: zzzzzzzzzzzz\nz12", hidden: true, why: "One letter, twelve times." },
      { inputs: ["abba"], expect: "Text: abba\na1b2a1", hidden: true, why: "a comes twice, but not in a row. Count each run by itself." },
    ],
    hints: ["Use a second loop inside: as long as the character at i is still c, count it and move on.", "while (i < text.length() && text.charAt(i) == c) { run++; i++; }", "sb.append(c).append(run);"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Strings Never Change", kicker: "A NEW ONE EVERY TIME", title: "What s = s + \"x\" really does",
    blocks: [
      <Beyond n={15} />,
      p("A `String` can never change (it is **immutable**). `s + \"x\"` makes a completely new String: all the old letters are copied and the x is added. In a loop that adds up:"),
      <Copies />,
      p("A `StringBuilder` is text you **can** change. It works like an ArrayList of characters: it grows when needed, and nothing is thrown away."),
      note("👌", T.green, "For a single line such as `\"Total: \" + sum`, the plus sign is perfectly fine. Think of StringBuilder when text grows **in a loop**."),
      idea("String: never changes. StringBuilder: changes in place. Build in a loop, then call `toString()` once."),
    ],
  },
  {
    label: "The Tools", kicker: "APPEND, INSERT, REVERSE", title: "Cut, replace and turn round",
    blocks: [
      p("Watch one StringBuilder go through six changes. It is the same object all the time:"),
      <StepTrace code={`StringBuilder sb = new StringBuilder("tea");
sb.append(" ").append(15);
sb.insert(0, "hot ");
sb.setCharAt(0, 'H');
sb.deleteCharAt(3);
sb.setLength(6);
sb.reverse();`} steps={[
        { line: 1, boxes: [{ items: [..."tea"], label: "sb" }], say: "It starts with three characters." },
        { line: 2, boxes: [{ items: [..."tea␣15"], hot: [3, 4, 5], label: "sb" }], say: "`append` takes anything: text, numbers, characters. It gives the builder back, so the calls can hang together like a chain." },
        { line: 3, boxes: [{ items: [..."hot␣tea␣15"], hot: [0, 1, 2, 3], label: "sb" }], say: "`insert(0, ...)` puts text at the front. Everything else moves right." },
        { line: 4, boxes: [{ items: [..."Hot␣tea␣15"], hot: [0], label: "sb" }], say: "`setCharAt` replaces one character." },
        { line: 5, boxes: [{ items: [..."Hottea␣15"], label: "sb" }], say: "`deleteCharAt(3)` took the first space away." },
        { line: 6, boxes: [{ items: [..."Hottea"], label: "sb" }], say: "`setLength(6)` cuts off the rest. `setLength(0)` empties it." },
        { line: 7, boxes: [{ items: [..."aettoH"], label: "sb" }], say: "`reverse` turns it round. A palindrome check in one word." },
      ]} />,
      note("⚖️", T.red, "`sb1.equals(sb2)` doesn't compare the text. Compare the Strings: `sb1.toString().equals(sb2.toString())`."),
      idea("append, insert, setCharAt, deleteCharAt, setLength, reverse. And at the end, toString()."),
    ],
  },
  {
    label: "Varargs", kicker: "THREE DOTS", title: "A method that takes 1, 3 or 30 arguments",
    blocks: [
      p("With overloading (Lesson 10.1) you would need `total(int a, int b)`, `total(int a, int b, int c)` and so on for ever. Three dots do it once:"),
      <Compare options={[
        { label: "the method", code: `static int total(int... marks) {
    int sum = 0;
    for (int m : marks) {
        sum = sum + m;
    }
    return sum;
}`, say: "Inside the method, `marks` is simply an `int[]`." },
        { label: "total(91, 84, 77)", code: "total(91, 84, 77)", out: "marks is {91, 84, 77}, the answer is 252", say: "Java packs the arguments into an array for you." },
        { label: "total()", code: "total()", out: "marks is {}, the answer is 0", say: "No arguments at all: an array of length 0. Think of that case when you calculate an average." },
        { label: "total(array)", code: `int[] a = {5, 6};
total(a)`, out: "marks is {5, 6}, the answer is 11", say: "An array that is ready can go in too." },
        { label: "dots first", err: true, code: "static int f(int... marks, String name)", out: "compile error", say: "Only one parameter may have the dots, and it must be the **last** one." },
      ]} />,
      note("🔎", T.blue, "You have used varargs already: `List.of(1, 2, 3)`, `String.format(\"%s %d\", name, marks)` and `Collections.addAll(list, 4, 5, 6)`."),
      idea("`int... marks` means: any number of ints. Inside it's an array. It must be the last parameter."),
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Lines, cuts and squeezed text",
    blocks: [
      p("Build lines of marks, follow a text under the knife, move three dots, and squeeze a text."),
      E.marksLine,
      E.sbTrace,
      E.fixJoin,
      E.squeeze,
      idea("Next, Lesson 15.2: a type with exactly the values you allow, and no others."),
    ],
  },
];

const quiz = [
  { q: "String s = \"tea\"; s.concat(\"cup\"); What is s?", options: ["\"teacup\"", "\"cup\"", "null", "\"tea\""], answer: 3, explain: "Strings never change. concat made a new String, and nobody stored it." },
  { q: "When is StringBuilder clearly the better choice?", options: ["When text grows in a loop", "For every text", "For a text that never changes", "For numbers"], answer: 0, explain: "In a loop, + copies all the old letters in every round." },
  { q: "Inside static int f(int... n), what is n?", options: ["One int", "A List<Integer>", "An int array", "A String"], answer: 2, explain: "That is why you can use n.length and a for-each loop." },
  { q: "Which method header is allowed?", options: ["f(int... a, String s)", "f(String s, int... a)", "f(int... a, int... b)", "f(...int a)"], answer: 1, explain: "One parameter with dots, and it stands last." },
];

export default function Unit15_1(props) {
  return (
    <LessonShell {...props} unitId="Unit15_1" crumb="MODULE 15 › LESSON 15.1" title="Text That Changes, Arguments That Vary: StringBuilder and Varargs"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 15.2: Only These Values, Enums", text: "\"Lrage\" is a perfectly good String. It is not a size. Let the compiler know." }} />
  );
}
