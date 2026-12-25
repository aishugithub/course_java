import { useState } from "react";
import LessonShell from "../kit/Lesson.jsx";
import { T, CODE_FONT } from "../kit/theme.js";
import { pill, pre, say, Table } from "../kit/lessonBits.jsx";
import { p, idea, note, Cells, Compare, SortIt } from "../kit/traceBits.jsx";

// ── Two rules joined ──
const MARKS = [25, 38, 40, 62, 75, 91];
function Joined() {
  const [j, setJ] = useState("and");
  const pass = (m) => m >= 40, high = (m) => m > 70;
  const R = {
    and: ["pass.and(high)", (m) => pass(m) && high(m), "Both must say true."],
    or: ["pass.or(high)", (m) => pass(m) || high(m), "At least one must say true."],
    negate: ["pass.negate()", (m) => !pass(m), "The opposite."],
    mix: ["pass.and(high.negate())", (m) => pass(m) && !high(m), "Passed, but not high."],
  };
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <div style={pre}>{`Predicate<Integer> pass = m -> m >= 40;
Predicate<Integer> high = m -> m > 70;`}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{Object.entries(R).map(([k, [t]]) => <button key={k} onClick={() => setJ(k)} style={{ ...pill(j === k, T.blue), fontFamily: CODE_FONT }}>{t}</button>)}</div>
      <Cells label="marks: the ones that pass this test are lit" items={MARKS} hot={MARKS.map((m, i) => (R[j][1](m) ? i : -1))} />
      <div style={say}>{R[j][2]}</div>
    </div>
  );
}

const SHOW = `import java.util.List;
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;

public class Main {
    static void show(List<String> names, Predicate<String> test, Function<String, String> change) {
        for (String n : names) {
            if (test.test(n)) {
                System.out.println(change.apply(n));
            }
        }
    }

    public static void main(String[] args) {
        List<String> names = List.of("Asha", "Om", "Ravi", "Meena");
        show(names, n -> n.length() > 3, n -> n.toUpperCase());
        show(names, n -> n.startsWith("R"), n -> "Dr " + n);

        Supplier<String> end = () -> "That is all";
        Consumer<String> shout = t -> System.out.println(t + "!");
        shout.accept(end.get());
    }
}`;

const TRACE = `import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.UnaryOperator;

public class Main {
    public static void main(String[] args) {
        Predicate<Integer> even = n -> n % 2 == 0;
        Predicate<Integer> big = n -> n > 10;
        System.out.println(even.test(7) + " " + even.negate().test(7));
        System.out.println(even.and(big).test(8) + " " + even.or(big).test(8));

        Function<String, Integer> size = s -> s.length();
        Function<Integer, Integer> square = n -> n * n;
        System.out.println(size.apply("tea"));
        System.out.println(size.andThen(square).apply("juice"));

        UnaryOperator<String> twice = s -> s + s;
        System.out.println(twice.apply(twice.apply("ha")));
    }
}`;

const REFS = `import java.util.ArrayList;
import java.util.List;
import java.util.function.Function;
import java.util.function.Supplier;

public class Main {
    static boolean isShort(String s) {
        return s.length() < 4;
    }

    public static void main(String[] args) {
        Supplier<List<String>> maker = ArrayList::new;
        List<String> words = maker.get();
        words.addAll(List.of("mango", "fig", "Kiwi", "yam"));

        words.removeIf(Main::isShort);
        words.replaceAll(String::toUpperCase);
        words.forEach(System.out::println);

        Function<String, Integer> number = Integer::parseInt;
        System.out.println(number.apply("41") + 1);
    }
}`;
const REFS_START = REFS.replace("ArrayList::new", "() -> new ArrayList<>()").replace("Main::isShort", "w -> isShort(w)").replace("String::toUpperCase", "w -> w.toUpperCase()").replace("System.out::println", "w -> System.out.println(w)").replace("Integer::parseInt", "s -> Integer.parseInt(s)");

const KEEP = `import java.util.ArrayList;
import java.util.List;
import java.util.function.Function;
import java.util.function.Predicate;

public class Main {
    static <T> List<T> keep(List<T> list, Predicate<T> rule) {
        List<T> out = new ArrayList<>();
        for (T x : list) {
            if (rule.test(x)) {
                out.add(x);
            }
        }
        return out;
    }

    static <T, R> List<R> change(List<T> list, Function<T, R> rule) {
        List<R> out = new ArrayList<>();
        for (T x : list) {
            out.add(rule.apply(x));
        }
        return out;
    }

    public static void main(String[] args) {
        List<Integer> marks = List.of(35, 80, 20, 91);
        System.out.println(keep(marks, m -> m >= 40));
        System.out.println(change(marks, m -> m + 5));

        List<String> names = List.of("Asha", "Om", "Meena");
        System.out.println(keep(names, n -> n.length() > 2));
        System.out.println(change(names, n -> n.length()));
        System.out.println(change(keep(marks, m -> m > 50), m -> "Mark " + m));
    }
}`;
const KEEP_START = KEEP.replace(`        for (T x : list) {
            if (rule.test(x)) {
                out.add(x);
            }
        }
`, `        // put in every item that passes the rule
`).replace(`        for (T x : list) {
            out.add(rule.apply(x));
        }
`, `        // put in the changed value of every item
`);

export const EXERCISES = {
  showNames: {
    id: "showNames", kind: "type", title: "Which ones, and how?",
    task: <><strong>The question:</strong> print the names with more than 3 letters in capitals, then the names that begin with R with Dr before them. One method does both. It receives a test and a change, and Java's ready interfaces describe them.</>,
    show: SHOW, typeLines: [8, 10, 11, 16, 18, 22], solution: SHOW,
    tests: [{ expect: "ASHA\nRAVI\nMEENA\nDr Ravi\nThat is all!" }],
    requires: [{ re: /Predicate\s*<\s*String\s*>/, msg: "The test is a Predicate<String>." }, { re: /Function\s*<\s*String\s*,\s*String\s*>/, msg: "The change is a Function<String, String>." }],
    hints: ["The long line: static void show(List<String> names, Predicate<String> test, Function<String, String> change) {", "A Predicate is asked with test( ), a Function with apply( ).", "Consumer<String> shout = t -> System.out.println(t + \"!\");"],
  },
  ruleTrace: {
    id: "ruleTrace", kind: "predict", title: "Predict: rules joined together",
    task: <><strong>The question:</strong> two tests are turned round and joined, two functions run one after the other, and a text is doubled twice. What are the five lines?</>,
    code: TRACE, solution: "false true\nfalse true\n3\n25\nhahahaha",
    hints: ["7 is odd: even says false, its opposite says true.", "8 is even but not big. and needs both, or needs one.", "andThen: first the length of juice, then the square of that."],
  },
  refs: {
    id: "refs", kind: "modify", title: "Five arrows become five ::",
    task: <><strong>The question:</strong> can these lambdas be shorter still? Each of the five only calls one method that exists already. Replace every one of them with a method reference. The output stays the same: MANGO, KIWI, 42.</>,
    starter: REFS_START, solution: REFS,
    tests: [{ expect: "MANGO\nKIWI\n42" }],
    requires: [{ re: /ArrayList(\s*<[^>]*>)?\s*::\s*new/, msg: "() -> new ArrayList<>() becomes ArrayList::new" }, { re: /Main\s*::\s*isShort/, msg: "w -> isShort(w) becomes Main::isShort" }, { re: /String\s*::\s*toUpperCase/, msg: "w -> w.toUpperCase() becomes String::toUpperCase" }, { re: /System\s*\.\s*out\s*::\s*println/, msg: "w -> System.out.println(w) becomes System.out::println" }, { re: /Integer\s*::\s*parseInt/, msg: "s -> Integer.parseInt(s) becomes Integer::parseInt" }],
    forbids: [{ re: /->/, msg: "No arrow should be left." }],
    hints: ["Class::method, with no brackets after the method, because you don't call it here. You only name it.", "A constructor is written ArrayList::new", "removeIf(Main::isShort), replaceAll(String::toUpperCase), forEach(System.out::println)"],
  },
  keepChange: {
    id: "keepChange", kind: "make", title: "Make: your own keep and change",
    task: <><strong>The question:</strong> can one method choose from any list, and another change any list? Fill in the two loops. <code>keep</code> takes the items that pass the rule, <code>change</code> takes every item after the rule has changed it. In the next lesson you will meet Java's own version of them.</>,
    starter: KEEP_START, solution: KEEP,
    tests: [{ expect: "[80, 91]\n[40, 85, 25, 96]\n[Asha, Meena]\n[4, 2, 5]\n[Mark 80, Mark 91]" }],
    hints: ["Both need the same loop: for (T x : list) { ... }", "In keep: if (rule.test(x)) { out.add(x); }", "In change: out.add(rule.apply(x));"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Four Shapes", kicker: "JAVA.UTIL.FUNCTION", title: "In or out? The four ready-made interfaces",
    blocks: [
      p("In the last lesson you wrote `interface Discount` yourself. But rules come in only a few shapes. Something goes in or not, something comes out or not. Java has an interface ready for each:"),
      <Table head={["Interface", "In → out", "Its method", "Example"]} rows={[
        ["Predicate<T>", "T → true or false", "test", "m -> m >= 40"],
        ["Function<T, R>", "T → R", "apply", "s -> s.length()"],
        ["Consumer<T>", "T → nothing", "accept", "s -> System.out.println(s)"],
        ["Supplier<T>", "nothing → T", "get", "() -> \"hello\""],
      ]} />,
      p("Which shape does each of these jobs have?"),
      <SortIt groups={{ p: "Predicate", f: "Function", c: "Consumer", s: "Supplier" }} items={[
        ["Is this email address valid?", "p", "The answer is true or false."],
        ["Turn a student into their marks", "f", "A Student goes in, an Integer comes out."],
        ["Print a bill", "c", "Something goes in, nothing comes out."],
        ["Roll a die", "s", "Nothing goes in, a number comes out."],
        ["Write a line into a file", "c", "It works, and gives nothing back."],
        ["Rupees to dollars", "f", "One value becomes another."],
        ["`list.removeIf( ? )`", "p", "It asks of every item: shall it go?"],
      ]} />,
      note("👯", T.purple, "Relatives you will meet: `BiFunction<T, U, R>` takes two values, `UnaryOperator<T>` is a Function whose result has the same type."),
      idea("Predicate tests, Function changes, Consumer uses, Supplier makes."),
    ],
  },
  {
    label: "Join Them", kicker: "AND, OR, NEGATE, ANDTHEN", title: "Small rules make bigger rules",
    blocks: [
      p("A rule stored in a variable can be joined with another. Predicates have `and`, `or` and `negate`:"),
      <Joined />,
      p("Functions run one after the other with `andThen`: `size.andThen(square)` first takes the length, then squares it."),
      idea("Write small rules with good names, then join them: `pass.and(high.negate())`."),
    ],
  },
  {
    label: "The ::", kicker: "METHOD REFERENCES", title: "When the lambda only passes something on",
    blocks: [
      p("Look at `s -> s.length()`. It does nothing but call a method that exists already. Then you may simply **name** the method:"),
      <Compare options={[
        { label: "String::length", code: `s -> s.length()
String::length`, say: "The value that comes in is the object on which the method is called." },
        { label: "Integer::parseInt", code: `s -> Integer.parseInt(s)
Integer::parseInt`, say: "A static method. The value that comes in is its argument." },
        { label: "System.out::println", code: `x -> System.out.println(x)
System.out::println`, say: "A method of one particular object: here System.out." },
        { label: "ArrayList::new", code: `() -> new ArrayList<>()
ArrayList::new`, say: "A constructor. The word new stands where the method's name would be." },
        { label: "not possible", err: true, code: `s -> s.length() + 1`, say: "This does more than pass the value on. It stays a lambda." },
      ]} />,
      note("🙅", T.red, "There are no brackets after the name: `String::length`, never `String::length()`. You are pointing at the method, not calling it."),
      idea("`Class::method` is a lambda that only calls that method. If it does more, keep the arrow."),
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Tests, changes and names of methods",
    blocks: [
      p("Hand over a test and a change, join rules, swap arrows for ::, and write your own keep and change."),
      E.showNames,
      E.ruleTrace,
      E.refs,
      E.keepChange,
      idea("Next, Lesson 15.6: keep and change are so useful that Java built a whole assembly line from them."),
    ],
  },
];

const quiz = [
  { q: "Which interface fits s -> s.isEmpty()?", options: ["Supplier<String>", "Consumer<String>", "Predicate<String>", "Runnable"], answer: 2, explain: "A String goes in, true or false comes out." },
  { q: "Which method does a Function have?", options: ["apply", "test", "accept", "get"], answer: 0, explain: "test belongs to Predicate, accept to Consumer, get to Supplier." },
  { q: "x -> Math.abs(x) as a method reference is…", options: ["Math.abs()", "Math::abs()", "abs::Math", "Math::abs"], answer: 3, explain: "Class, two colons, the name. No brackets." },
  { q: "a says true, b says false. What does a.and(b.negate()) say?", options: ["false", "true", "It doesn't compile", "null"], answer: 1, explain: "b.negate() says true, and true and true is true." },
];

export default function Unit15_5(props) {
  return (
    <LessonShell {...props} unitId="Unit15_5" crumb="MODULE 15 › LESSON 15.5" title="Ready-Made Shapes for Code: Predicate, Function and ::"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 15.6: The Assembly Line, Streams", text: "filter, map, sorted: say what you want, not how to loop." }} />
  );
}
