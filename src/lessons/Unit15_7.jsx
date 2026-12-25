import { useState } from "react";
import LessonShell from "../kit/Lesson.jsx";
import { T } from "../kit/theme.js";
import { pill, pre, say } from "../kit/lessonBits.jsx";
import { p, idea, note, Cells, Compare } from "../kit/traceBits.jsx";

// ── Group the class, then choose what to keep of each group ──
const CLASS = [["Asha", "B2", 91], ["Ravi", "B1", 64], ["Meena", "B2", 78], ["Kiran", "B1", 35], ["Zoya", "B3", 88]];
function Groups() {
  const [k, setK] = useState("list");
  const W = {
    list: ["groupingBy(Student::section)", (g) => `[${g.map((s) => s[0]).join(", ")}]`, "Without a second collector you get a list of the students."],
    count: ["groupingBy(Student::section, Collectors.counting())", (g) => g.length, "How many in each group."],
    sum: ["groupingBy(Student::section, Collectors.summingInt(Student::marks))", (g) => g.reduce((a, s) => a + s[2], 0), "The marks of each group added up."],
    avg: ["groupingBy(Student::section, Collectors.averagingInt(Student::marks))", (g) => (g.reduce((a, s) => a + s[2], 0) / g.length).toFixed(1), "The average of each group."],
  };
  const secs = ["B1", "B2", "B3"];
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <Cells label="students (section, marks)" items={CLASS.map(([n, s, m]) => `${n} ${s} ${m}`)} />
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0" }}>{[["list", "who"], ["count", "how many"], ["sum", "total"], ["avg", "average"]].map(([x, t]) => <button key={x} onClick={() => setK(x)} style={pill(k === x, T.blue)}>{t}</button>)}</div>
      <div style={pre}>{`students.stream().collect(\n    Collectors.${W[k][0]})`}</div>
      <Cells label="the map you get" items={secs.map((s) => [s, W[k][1](CLASS.filter((x) => x[1] === s))])} col={T.green} />
      <div style={say}>{W[k][2]}</div>
    </div>
  );
}

const REPORT = `import java.util.*;
import java.util.stream.Collectors;

record Student(String name, String section, int marks) { }

public class Main {
    public static void main(String[] args) {
        List<Student> list = List.of(
            new Student("Asha", "B2", 91), new Student("Ravi", "B1", 64),
            new Student("Meena", "B2", 78), new Student("Kiran", "B1", 35));

        int total = list.stream().mapToInt(Student::marks).sum();
        double average = list.stream().mapToInt(Student::marks).average().orElse(0);
        System.out.println("Total " + total + ", average " + average);

        String names = list.stream()
            .filter(s -> s.marks() >= 40)
            .map(Student::name)
            .collect(Collectors.joining(", "));
        System.out.println("Passed: " + names);

        Map<String, Long> size = list.stream()
            .collect(Collectors.groupingBy(Student::section, TreeMap::new, Collectors.counting()));
        System.out.println(size);

        Optional<Student> top = list.stream().max(Comparator.comparingInt(Student::marks));
        System.out.println("Topper: " + top.get().name());
    }
}`;

const TRACE = `import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

public class Main {
    public static void main(String[] args) {
        List<Integer> m = List.of(4, 9, 2, 7);
        System.out.println(m.stream().reduce(0, (a, b) -> a + b));
        System.out.println(m.stream().anyMatch(x -> x > 8) + " " + m.stream().allMatch(x -> x > 2));

        Optional<Integer> big = m.stream().filter(x -> x > 100).findFirst();
        System.out.println(big.isPresent() + " " + big.orElse(-1));
        System.out.println(m.stream().map(x -> x + "").collect(Collectors.joining("-")));
        System.out.println(IntStream.rangeClosed(1, 5).map(x -> x * x).sum());
    }
}`;

const EMPTY_BUG = `import java.util.List;

public class Main {
    static double average(List<Integer> marks) {
        return marks.stream().mapToInt(x -> x).average().getAsDouble();
    }

    public static void main(String[] args) {
        System.out.println("B1: " + average(List.of(60, 80)));
        System.out.println("B2: " + average(List.of()));
    }
}`;

const SALES = `import java.util.*;
import java.util.stream.Collectors;

record Sale(String item, int count) { }

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<Sale> sales = new ArrayList<>();
        System.out.print("How many sales? ");
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.print("Sale: ");
            sales.add(new Sale(sc.next(), sc.nextInt()));
        }

        Map<String, Integer> sold = sales.stream()
            .collect(Collectors.groupingBy(Sale::item, TreeMap::new, Collectors.summingInt(Sale::count)));
        sold.forEach((item, count) -> System.out.println(item + " " + count));

        int all = sales.stream().mapToInt(Sale::count).sum();
        System.out.println("Sold in all: " + all);
    }
}`;
const SALES_START = SALES.replace(`sales.stream()
            .collect(Collectors.groupingBy(Sale::item, TreeMap::new, Collectors.summingInt(Sale::count)));`, `new TreeMap<>();   // group the sales by item, and add up the counts`)
  .replace("sales.stream().mapToInt(Sale::count).sum();", "0;   // the sum of all counts, with a stream");

export const EXERCISES = {
  report: {
    id: "report", kind: "type", title: "The class report in five streams",
    task: <><strong>The question:</strong> four students, two sections. What are the total and the average, who passed, how many are in each section, and who is the topper? Each answer is one stream.</>,
    show: REPORT, typeLines: [12, 13, 14, 18, 19, 23, 26], solution: REPORT,
    tests: [{ expect: "Total 268, average 67.0\nPassed: Asha, Ravi, Meena\n{B1=2, B2=2}\nTopper: Asha" }],
    requires: [{ re: /Collectors\s*\.\s*joining\s*\(/, msg: "Join the names with Collectors.joining." }, { re: /Collectors\s*\.\s*groupingBy\s*\(/, msg: "Group the sections with Collectors.groupingBy." }],
    hints: ["mapToInt(Student::marks) makes a stream of ints, which knows sum() and average().", ".collect(Collectors.joining(\", \"));  makes one text out of many.", "groupingBy takes: by what, in which map, and what to make of each group."],
  },
  endTrace: {
    id: "endTrace", kind: "predict", title: "Predict: many ways to end",
    task: <><strong>The question:</strong> the numbers 4, 9, 2 and 7 go through several streams, each with another end. What are the five lines?</>,
    code: TRACE, solution: "22\ntrue false\nfalse -1\n4-9-2-7\n55",
    hints: ["reduce(0, (a, b) -> a + b) starts at 0 and adds one number after the other.", "allMatch(x > 2): 2 is not larger than 2.", "No number is over 100, so the Optional is empty and orElse gives -1."],
  },
  fixEmpty: {
    id: "fixEmpty", kind: "fix", title: "Bug: the average of nothing",
    task: <><strong>The question:</strong> what is the average of a section that has no marks yet? The program should print <code>B1: 70.0</code> and <code>B2: 0.0</code>. But it opens an empty box: NoSuchElementException. Say what should count when there is no average.</>,
    starter: EMPTY_BUG, solution: EMPTY_BUG.replace("getAsDouble()", "orElse(0)"),
    tests: [{ expect: "B1: 70.0\nB2: 0.0" }],
    requires: [{ re: /\.\s*average\s*\(\s*\)/, msg: "Keep average()." }],
    hints: ["average() doesn't give a double. It gives an OptionalDouble, a box that may be empty.", "orElse(0) means: the value, or 0 if there is none."],
  },
  sales: {
    id: "sales", kind: "make", title: "Make: what was sold?",
    task: <><strong>The question:</strong> the canteen notes every sale. How many of each item were sold, in alphabetical order, and how many in all? The program reads the number of sales, then an item and a count for each. When you run it, type <code>4</code>, then <code>tea 3</code>, <code>dosa 2</code>, <code>tea 5</code> and <code>juice 1</code>.</>,
    starter: SALES_START, solution: SALES,
    tests: [
      { inputs: ["4", "tea 3", "dosa 2", "tea 5", "juice 1"], expect: "How many sales? 4\nSale: tea 3\nSale: dosa 2\nSale: tea 5\nSale: juice 1\ndosa 2\njuice 1\ntea 8\nSold in all: 11" },
      { inputs: ["3", "vada 1", "vada 1", "vada 1"], expect: "How many sales? 3\nSale: vada 1\nSale: vada 1\nSale: vada 1\nvada 3\nSold in all: 3", hidden: true, why: "Three sales of the same item: one line only." },
    ],
    requires: [{ re: /groupingBy\s*\(/, msg: "Use Collectors.groupingBy." }],
    hints: ["Collectors.groupingBy(Sale::item, TreeMap::new, ... )", "What to make of each group: Collectors.summingInt(Sale::count)", "The sum of all: sales.stream().mapToInt(Sale::count).sum()"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "One Answer", kicker: "SUM, AVERAGE, JOINING", title: "When the belt ends in a single value",
    blocks: [
      p("In the last lesson the belt ended in a list. Often you want one answer instead. For numbers, first change to an `IntStream` with `mapToInt`. It can calculate:"),
      <Compare options={[
        { label: "sum", code: "list.stream().mapToInt(Student::marks).sum()", out: "268", say: "An int." },
        { label: "average", code: "list.stream().mapToInt(Student::marks).average().orElse(0)", out: "67.0", say: "A double. orElse says what counts if the list is empty. More about that on page 3." },
        { label: "joining", code: "list.stream().map(Student::name)\n    .collect(Collectors.joining(\", \"))", out: "Asha, Ravi, Meena, Kiran", say: "One text, with the comma only **between** the names. No more trouble with the last comma." },
        { label: "anyMatch", code: "list.stream().anyMatch(s -> s.marks() < 40)", out: "true", say: "Is there at least one? Also: `allMatch` and `noneMatch`." },
        { label: "count", code: "list.stream().filter(s -> s.marks() >= 40).count()", out: "3", say: "A long: how many came through." },
      ]} />,
      p("A counting loop can be a stream too: `IntStream.rangeClosed(1, 5)` gives 1, 2, 3, 4, 5."),
      idea("`mapToInt(...)` and then `sum()` or `average()`. For text: `Collectors.joining(\", \")`."),
    ],
  },
  {
    label: "Groups", kicker: "GROUPINGBY", title: "One pile for each section",
    blocks: [
      p("How many students are in each section? In Lesson 14.3 you needed a map, a loop and `getOrDefault`. A collector does it in one go. It makes a **map**: the section is the key."),
      <Groups />,
      note("🌳", T.green, "To get the keys in order, ask for a TreeMap: `groupingBy(Student::section, TreeMap::new, Collectors.counting())`."),
      idea("`groupingBy(what, how)`: by what do I sort into piles, and what do I make of each pile?"),
    ],
  },
  {
    label: "A Box, Maybe Empty", kicker: "OPTIONAL", title: "Who is the topper of an empty class?",
    blocks: [
      p("`max` looks for the largest item. But what if there is none? In old Java you would get `null` and, some lines later, a NullPointerException. Streams give you a box instead, an `Optional`. It says openly: **there may be nothing in me.**"),
      <Compare options={[
        { label: "a full box", code: `Optional<String> first = Stream.of("Asha", "Ravi").findFirst();
first.isPresent()
first.get()`, out: "true\nAsha", say: "Somebody is in it." },
        { label: "an empty box", err: true, code: `Optional<String> first = names.stream()
    .filter(n -> n.startsWith("X")).findFirst();
first.get()`, out: "java.util.NoSuchElementException: No value present", say: "`get()` without looking is as careless as using null." },
        { label: "the good ways", code: `first.orElse("nobody")
first.ifPresent(n -> System.out.println(n));`, out: "nobody", say: "Say what to use instead, or do something only if there is a value." },
      ]} />,
      p("`findFirst`, `max` and `min` give an `Optional`. `average()` gives an `OptionalDouble`, with `getAsDouble()` in place of `get()`."),
      idea("Optional = a value or nothing. Open it with `orElse`, not blindly with `get`."),
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Reports, empty boxes and sales",
    blocks: [
      p("Write a class report, try other ends, take the average of nothing, and count what the canteen sold."),
      E.report,
      E.endTrace,
      E.fixEmpty,
      E.sales,
      idea("Next, Lesson 15.8: 30 days after 28 January. Don't count on your fingers."),
    ],
  },
];

const quiz = [
  { q: "Which end makes the text \"a-b-c\" from the stream a, b, c?", options: ["collect(Collectors.joining(\"-\"))", "toList(\"-\")", "sum(\"-\")", "forEach(\"-\")"], answer: 0, explain: "joining puts the text between the items, and only between them." },
  { q: "What does groupingBy(Student::section) give?", options: ["A sorted list", "One big String", "A list of sections", "A map from section to a list of students"], answer: 3, explain: "The section is the key, the pile of students is the value." },
  { q: "opt is an empty Optional<String>. What does opt.orElse(\"none\") give?", options: ["null", "\"none\"", "An exception", "\"\""], answer: 1, explain: "The value, or the text you gave if there is none." },
  { q: "Why mapToInt before sum()?", options: ["To round the numbers", "To sort them", "Only an IntStream knows sum()", "It isn't needed"], answer: 2, explain: "A Stream<Integer> or Stream<Student> can't add. An IntStream can." },
];

export default function Unit15_7(props) {
  return (
    <LessonShell {...props} unitId="Unit15_7" crumb="MODULE 15 › LESSON 15.7" title="From Stream to Answer: Collecting"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 15.8: Dates Without Tears, LocalDate", text: "Due dates, weekdays, leap years and the days until the exam." }} />
  );
}
