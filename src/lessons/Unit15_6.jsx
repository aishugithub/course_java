import { useState } from "react";
import LessonShell from "../kit/Lesson.jsx";
import { T, CODE_FONT } from "../kit/theme.js";
import { pill, say, Table } from "../kit/lessonBits.jsx";
import { p, idea, note, Cells, StepTrace, Compare, SortIt } from "../kit/traceBits.jsx";

// ── Build your own assembly line ──
const IN = [35, 80, 20, 91, 80, 55];
const STAGES = {
  filter: ["filter(m -> m >= 40)", (l) => l.filter((m) => m >= 40)],
  map: ["map(m -> m + 5)", (l) => l.map((m) => m + 5)],
  distinct: ["distinct()", (l) => [...new Set(l)]],
  sorted: ["sorted()", (l) => [...l].sort((a, b) => a - b)],
  limit: ["limit(2)", (l) => l.slice(0, 2)],
};
function Pipeline() {
  const [line, setLine] = useState(["filter", "map"]);
  let now = IN;
  const steps = line.map((k) => { now = STAGES[k][1](now); return [k, now]; });
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {Object.entries(STAGES).map(([k, [t]]) => <button key={k} disabled={line.length >= 6} onClick={() => setLine([...line, k])} style={{ ...pill(false, T.blue), fontFamily: CODE_FONT }}>+ {t}</button>)}
        <button onClick={() => setLine(line.slice(0, -1))} style={pill(false, T.red)}>Take the last away</button>
      </div>
      <Cells label="marks.stream()" items={IN} />
      {steps.map(([k, l], i) => <Cells key={i} label={`.${STAGES[k][0]}`} items={l} col={T.purple} />)}
      <Cells label=".toList()" items={now} col={T.green} />
      <div style={say}>Try the same stages in another order: <code>limit(2)</code> before <code>sorted()</code>, and after it. The order matters.</div>
    </div>
  );
}

const MARKS = `import java.util.List;

public class Main {
    static boolean passed(int m) {
        return m >= 40;
    }

    public static void main(String[] args) {
        List<Integer> marks = List.of(35, 80, 20, 91, 80, 55);

        List<Integer> result = marks.stream()
            .filter(m -> m >= 40)
            .map(m -> m + 5)
            .sorted()
            .toList();
        System.out.println(result);

        long n = marks.stream().filter(Main::passed).count();
        System.out.println(n + " passed");
        System.out.println("The list is as before: " + marks);
    }
}`;

const TRACE = `import java.util.List;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        List<Integer> list = List.of(1, 2, 3, 4);
        Stream<Integer> s = list.stream()
            .filter(x -> {
                System.out.println("look at " + x);
                return x % 2 == 0;
            })
            .map(x -> x * 10);
        System.out.println("ready");
        s.limit(1).forEach(x -> System.out.println("got " + x));
    }
}`;

const TWICE_BUG = `import java.util.List;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        List<String> names = List.of("Asha", "Om", "Ravi", "Meena");
        Stream<String> longNames = names.stream().filter(n -> n.length() > 2);
        System.out.println("How many: " + longNames.count());
        longNames.forEach(System.out::println);
    }
}`;
const TWICE_OK = TWICE_BUG.replace("import java.util.stream.Stream;\n", "")
  .replace("Stream<String> longNames = names.stream().filter(n -> n.length() > 2);", "List<String> longNames = names.stream().filter(n -> n.length() > 2).toList();")
  .replace("longNames.count()", "longNames.size()");

const WORDS = `import java.util.Arrays;
import java.util.List;
import java.util.Scanner;

public class Main {
    static List<String> best(String text) {
        return Arrays.stream(text.split(" "))
            .map(String::toLowerCase)
            .filter(w -> w.length() > 3)
            .distinct()
            .sorted()
            .limit(3)
            .toList();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Text: ");
        System.out.println(best(sc.nextLine()));
    }
}`;
const WORDS_START = WORDS.replace(`            .map(String::toLowerCase)
            .filter(w -> w.length() > 3)
            .distinct()
            .sorted()
            .limit(3)
            .toList();`, `            // your stages here
            .toList();`);

export const EXERCISES = {
  marksStream: {
    id: "marksStream", kind: "type", title: "Your first assembly line",
    task: <><strong>The question:</strong> take the marks from 40 up, add 5 grace marks to each, and put them in order. How many passed, and has the old list changed? No loop, no <code>if</code>, no new ArrayList.</>,
    show: MARKS, typeLines: [11, 12, 13, 15, 16, 18, 21], solution: MARKS,
    tests: [{ expect: "[60, 85, 85, 96]\n4 passed\nThe list is as before: [35, 80, 20, 91, 80, 55]" }],
    requires: [{ re: /\.\s*filter\s*\(/, msg: "Choose the marks with filter." }, { re: /\.\s*map\s*\(/, msg: "Add the grace marks with map." }],
    hints: ["The first line has no ; at the end, because the chain goes on: List<Integer> result = marks.stream()", "Each stage begins with a dot: .filter(m -> m >= 40)", "count() gives a long: long n = marks.stream().filter(Main::passed).count();"],
  },
  lazyTrace: {
    id: "lazyTrace", kind: "predict", title: "Predict: how much work does a stream do?",
    task: <><strong>The question:</strong> the filter tells you each time it looks at a number. When does it begin, and does it look at all four? The answer surprises most people. What are the four lines?</>,
    code: TRACE, solution: "ready\nlook at 1\nlook at 2\ngot 20",
    hints: ["Building the line does nothing. The work begins with the last stage, forEach.", "The numbers go through one by one, not all together: 1 through the whole line, then 2.", "limit(1) is satisfied after the first number that arrives. Nobody asks for 3 and 4."],
  },
  fixTwice: {
    id: "fixTwice", kind: "fix", title: "Bug: the stream that was used up",
    task: <><strong>The question:</strong> how many names have more than 2 letters, and which are they? The program counts them, then crashes with IllegalStateException. A stream can be used only <strong>once</strong>. If you need the result twice, keep a list.</>,
    starter: TWICE_BUG, solution: TWICE_OK,
    tests: [{ expect: "How many: 3\nAsha\nRavi\nMeena" }],
    requires: [{ re: /\.\s*filter\s*\(/, msg: "Keep the filter." }],
    hints: ["Put .toList() at the end of the line and store a List<String>.", "A list has size(), a stream has count().", "Making a new stream for each job works too: names.stream().filter(...)"],
  },
  wordStream: {
    id: "wordStream", kind: "make", title: "Make: the first three long words",
    task: <><strong>The question:</strong> which are the first three words of a text in alphabetical order, if only words with more than 3 letters count, capital letters don't matter, and no word comes twice? Put the stages in the right order. When you run it, type <code>Tea and coffee and more Coffee with SUGAR</code>.</>,
    starter: WORDS_START, solution: WORDS,
    tests: [
      { inputs: ["Tea and coffee and more Coffee with SUGAR"], expect: "Text: Tea and coffee and more Coffee with SUGAR\n[coffee, more, sugar]" },
      { inputs: ["zebra Apple APPLE mango kiwi fig"], expect: "Text: zebra Apple APPLE mango kiwi fig\n[apple, kiwi, mango]", hidden: true, why: "First small letters, then distinct: otherwise Apple and APPLE are two words. And sort before you cut." },
    ],
    forbids: [{ re: /\b(for|while)\b/, msg: "No loops: only stages." }],
    hints: ["Small letters first: .map(String::toLowerCase)", "Then .filter(w -> w.length() > 3) and .distinct()", "Sort before you cut: .sorted() and then .limit(3)"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Assembly Line", kicker: "WHAT, NOT HOW", title: "The same job, told in two ways",
    blocks: [
      p("Marks from 40 up, 5 grace marks added, in order. Here is the job as you would have written it until now, and as a **stream**:"),
      <Compare options={[
        { label: "with a loop", code: `List<Integer> result = new ArrayList<>();
for (int m : marks) {
    if (m >= 40) {
        result.add(m + 5);
    }
}
Collections.sort(result);`, say: "You say **how**: make a list, walk, ask, add, sort. The reader must find out what it is all for." },
        { label: "with a stream", code: `List<Integer> result = marks.stream()
    .filter(m -> m >= 40)
    .map(m -> m + 5)
    .sorted()
    .toList();`, say: "You say **what**: choose, change, order, collect. Each line is one step, and it reads like the sentence above." },
      ]} />,
      p("Think of a belt in a factory. The marks lie on it. At each station something happens to them. Build your own belt:"),
      <Pipeline />,
      idea("`filter` chooses, `map` changes, `sorted` orders, `toList` packs up the result."),
    ],
  },
  {
    label: "Three Parts", kicker: "SOURCE, STAGES, END", title: "Start it, shape it, finish it",
    blocks: [
      <Table head={["Part", "Examples", "How many"]} rows={[
        ["source", "list.stream()  Arrays.stream(array)  Stream.of(1, 2)  IntStream.rangeClosed(1, 10)", "one"],
        ["stages", "filter  map  sorted  distinct  limit  skip", "none or many; each gives a stream again"],
        ["end", "toList  forEach  count  collect  findFirst  anyMatch", "exactly one"],
      ]} />,
      p("Without an end, nothing happens at all. A stream is **lazy**: it works only when somebody asks for the result, and only as much as is needed. Follow the numbers:"),
      <StepTrace code={`List.of(1, 2, 3, 4).stream()
    .filter(x -> x % 2 == 0)
    .map(x -> x * 10)
    .limit(1)
    .forEach(System.out::println);`} steps={[
        { line: [1, 2, 3, 4], boxes: [{ label: "source", items: [1, 2, 3, 4] }], say: "The belt is built. It stands still." },
        { line: 5, boxes: [{ label: "source", items: [1, 2, 3, 4] }], say: "`forEach` is an end. It asks: give me one! Now the belt starts." },
        { line: 2, boxes: [{ label: "source", items: [1, 2, 3, 4], hot: [0] }], say: "1 comes to the filter. It's odd, so it falls off the belt." },
        { line: 2, boxes: [{ label: "source", items: [1, 2, 3, 4], hot: [1] }], say: "2 comes to the filter. It may stay." },
        { line: 3, boxes: [{ label: "on the belt", items: [20], hot: [0], col: T.purple }], say: "The same 2 goes on at once to map and becomes 20. Nobody waits for the others." },
        { line: 5, boxes: [{ label: "arrived", items: [20], col: T.green }], out: "20", say: "`limit(1)` has what it wants and stops the belt. 3 and 4 were never looked at." },
      ]} />,
      note("♻️", T.red, "A stream can be used **once**. After its end it is closed, and using it again throws IllegalStateException. The list is still there, so start a new one with `list.stream()`."),
      idea("Source, stages, one end. No end, no work. And the original list never changes."),
    ],
  },
  {
    label: "Which Stage?", kicker: "CHOOSE", title: "Filter or map?",
    blocks: [
      p("Beginners mix these up. **filter** needs a question (a Predicate) and leaves the items as they are. **map** needs a change (a Function), and as many items come out as went in."),
      <SortIt groups={{ f: "filter", m: "map", d: "distinct", l: "limit" }} items={[
        ["Only students from Vellore", "f", "A question: from Vellore?"],
        ["From students to their names", "m", "Each student becomes a String."],
        ["The top 3 of a sorted list", "l", "Cut it off after three."],
        ["Every city once", "d", "Drop the duplicates."],
        ["Prices with 18% tax", "m", "Each price becomes another price."],
        ["No empty lines", "f", "`filter(s -> !s.isEmpty())`"],
      ]} />,
      idea("Fewer items? `filter`. Other items? `map`."),
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Belts of your own",
    blocks: [
      p("Build a first line, find out how lazy it is, repair one that was used twice, and find the first three long words."),
      E.marksStream,
      E.lazyTrace,
      E.fixTwice,
      E.wordStream,
      idea("Next, Lesson 15.7: the belt can end in a sum, an average, a sentence or a map of groups."),
    ],
  },
];

const quiz = [
  { q: "list.stream().map(x -> x + 1); What does this line do?", options: ["Adds 1 to every item of the list", "Prints the new values", "Nothing: there is no end", "Doesn't compile"], answer: 2, explain: "Streams are lazy. Without an end such as toList() no work is done." },
  { q: "8 names go into filter(n -> n.length() > 3). How many come out?", options: ["At most 8", "Always 8", "Always 3", "At least 4"], answer: 0, explain: "filter lets some through, perhaps all, perhaps none." },
  { q: "A list of 5 students goes through map(Student::name). What comes out?", options: ["5 students", "1 String", "5 characters", "5 Strings"], answer: 3, explain: "map changes each item: as many come out as went in." },
  { q: "You need the three smallest numbers. Which order is right?", options: ["limit(3).sorted()", "sorted().limit(3)", "Both are the same", "map(3).sorted()"], answer: 1, explain: "Sort first, then cut. The other way takes the first three, whatever they are." },
];

export default function Unit15_6(props) {
  return (
    <LessonShell {...props} unitId="Unit15_6" crumb="MODULE 15 › LESSON 15.6" title="The Assembly Line: Streams"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 15.7: From Stream to Answer, Collecting", text: "Average, topper, and a list for each section: one line each." }} />
  );
}
