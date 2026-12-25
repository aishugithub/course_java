import LessonShell from "../kit/Lesson.jsx";
import { T } from "../kit/theme.js";
import { say, Table } from "../kit/lessonBits.jsx";
import { p, idea, note, field, StepTrace, Compare } from "../kit/traceBits.jsx";

const PASS = `import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> marks = new ArrayList<>(List.of(35, 80, 20, 10, 55));
        Iterator<Integer> it = marks.iterator();
        while (it.hasNext()) {
            int m = it.next();
            if (m < 40) {
                it.remove();
                System.out.println("Removed " + m);
            }
        }
        System.out.println("Passed: " + marks);
    }
}`;

const TRACE = `import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> line = new ArrayList<>(List.of("Asha", "Om", "Ravi", "Jo"));
        Iterator<String> it = line.iterator();
        System.out.println(it.next());
        System.out.println(it.next() + " " + it.hasNext());
        it.remove();
        System.out.println(line);
        System.out.println(it.next());
        it.next();
        System.out.println(it.hasNext() + " " + line.size());
    }
}`;

const CART_BUG = `import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> stock = new TreeMap<>();
        stock.put("Cap", 0);
        stock.put("Ink", 12);
        stock.put("Pad", 0);
        stock.put("Pen", 40);

        for (String item : stock.keySet()) {
            if (stock.get(item) == 0) {
                stock.remove(item);
            }
        }
        System.out.println("In stock: " + stock);
    }
}`.replace("import java.util.HashMap;\n", "");
const CART_OK = CART_BUG.replace(`        for (String item : stock.keySet()) {
            if (stock.get(item) == 0) {
                stock.remove(item);
            }
        }`, `        Iterator<String> it = stock.keySet().iterator();
        while (it.hasNext()) {
            String item = it.next();
            if (stock.get(item) == 0) {
                it.remove();
            }
        }`);

const COUNTDOWN = `import java.util.Iterator;

class Countdown implements Iterable<Integer> {
    private int from;

    Countdown(int from) {
        this.from = from;
    }

    public Iterator<Integer> iterator() {
        return new CountdownIterator(from);
    }
}

class CountdownIterator implements Iterator<Integer> {
    private int now;

    CountdownIterator(int from) {
        now = from;
    }

    public boolean hasNext() {
        return now > 0;
    }

    public Integer next() {
        int answer = now;
        now = now - 1;
        return answer;
    }
}

public class Main {
    public static void main(String[] args) {
        for (int n : new Countdown(5)) {
            System.out.print(n + " ");
        }
        System.out.println("Go!");

        int sum = 0;
        for (int n : new Countdown(100)) {
            sum = sum + n;
        }
        System.out.println("Sum: " + sum);
    }
}`;
const COUNTDOWN_START = COUNTDOWN.replace("return now > 0;", "return false;   // is there another number?").replace(`        int answer = now;
        now = now - 1;
        return answer;`, `        return 0;   // give the number, and move on`);

export const EXERCISES = {
  passIterator: {
    id: "passIterator", kind: "type", title: "Remove while you walk, safely",
    task: <><strong>The question:</strong> the marks are 35, 80, 20, 10 and 55. Go through them once, take out every mark below 40, and say which ones went. 20 and 10 stand side by side, so nothing may be skipped.</>,
    show: PASS, typeLines: [8, 9, 10, 12, 16], solution: PASS,
    tests: [{ expect: "Removed 35\nRemoved 20\nRemoved 10\nPassed: [80, 55]" }],
    requires: [{ re: /it\s*\.\s*remove\s*\(\s*\)/, msg: "Remove through the iterator: it.remove()." }],
    hints: ["Ask the list for its iterator: Iterator<Integer> it = marks.iterator();", "while (it.hasNext()) {  then  int m = it.next();", "it.remove();  has nothing in the brackets: it removes the item that next() gave last."],
  },
  iterTrace: {
    id: "iterTrace", kind: "predict", title: "Predict: where is the iterator now?",
    task: <><strong>The question:</strong> an iterator walks along four names and one of them is removed. Remember that every <code>next()</code> moves on by one. What are the five lines?</>,
    code: TRACE, solution: "Asha\nOm true\n[Asha, Ravi, Jo]\nRavi\nfalse 3",
    hints: ["The second next() gives Om. More names follow, so hasNext() is true.", "it.remove() takes out Om, the name that next() gave last.", "The next two calls give Ravi and Jo. Then there is nothing left."],
  },
  fixStock: {
    id: "fixStock", kind: "fix", title: "Bug: the shop that crashes while tidying",
    task: <><strong>The question:</strong> take everything with a stock of 0 out of the map, so that only Ink and Pen stay. The program removes from the map inside a for-each loop over the same map: ConcurrentModificationException. Walk with an iterator over <code>stock.keySet()</code> and let the iterator do the removing.</>,
    starter: CART_BUG, solution: CART_OK,
    tests: [{ expect: "In stock: {Ink=12, Pen=40}" }],
    hints: ["Iterator<String> it = stock.keySet().iterator();", "while (it.hasNext()) {  String item = it.next();  ...", "it.remove();  takes the key out, and its value with it."],
  },
  countdown: {
    id: "countdown", kind: "make", title: "Make: your own class in a for-each loop",
    task: <><strong>The question:</strong> how can <code>for (int n : new Countdown(5))</code> print 5 4 3 2 1? The for-each loop works with every class that implements <code>Iterable</code>. The class Countdown is ready. Finish its iterator: when is there another number, and which number comes next?</>,
    starter: COUNTDOWN_START, solution: COUNTDOWN,
    tests: [{ expect: "5 4 3 2 1 Go!\nSum: 5050" }],
    hints: ["The field now holds the number that comes next. There is another one as long as now > 0.", "next() has two jobs: remember the number, make now smaller, then return what you remembered.", "int answer = now;  now = now - 1;  return answer;"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Crash", kicker: "DON'T SAW THE BRANCH YOU SIT ON", title: "Remove while looping: what goes wrong",
    blocks: [
      p("Take every mark below 40 out of a list. Three people try it in three ways:"),
      <Compare options={[
        { label: "for-each", err: true, code: `for (Integer m : marks) {
    if (m < 40) {
        marks.remove(m);
    }
}`, out: "Exception in thread \"main\" java.util.ConcurrentModificationException", say: "The loop walks through the list while somebody else, the line `marks.remove(m)`, changes it. The loop notices and stops the program." },
        { label: "for, forwards", err: true, code: `for (int i = 0; i < marks.size(); i++) {
    if (marks.get(i) < 40) {
        marks.remove(i);
    }
}`, out: "[80, 10, 55]", say: "No crash, but a wrong answer, which is worse. After 20 was removed, 10 moved into its place, and `i++` jumped over it." },
        { label: "with an iterator", code: `Iterator<Integer> it = marks.iterator();
while (it.hasNext()) {
    if (it.next() < 40) {
        it.remove();
    }
}`, out: "[80, 55]", say: "The iterator itself removes the item, so it always knows where it is." },
      ]} />,
      note("↩️", T.blue, "In Lesson TK.5 you walked from the end to the front. That works for lists. Sets and maps have no index, and there the iterator is the only way to walk and remove."),
      idea("Never change a collection inside a for-each loop over it. Let the iterator remove."),
    ],
  },
  {
    label: "The Iterator", kicker: "HASNEXT, NEXT, REMOVE", title: "A finger that moves along the list",
    blocks: [
      p("An **iterator** is like a finger moving along a line of names. It stands **between** the items. It can do three things:"),
      <StepTrace code={`Iterator<Integer> it = marks.iterator();
while (it.hasNext()) {
    int m = it.next();
    if (m < 40) {
        it.remove();
    }
}`} steps={[
        { line: 1, boxes: [{ label: "marks (☞ is the iterator)", items: ["☞", 35, 80, 20] }], say: "A new iterator stands before the first item." },
        { line: 2, boxes: [{ label: "marks", items: ["☞", 35, 80, 20] }], say: "`hasNext()` only asks: is there something ahead? Yes. The finger doesn't move." },
        { line: 3, boxes: [{ label: "marks", items: [35, "☞", 80, 20], hot: [0] }], say: "`next()` jumps over 35 and gives it to you. It does two things: it moves **and** it answers." },
        { line: 5, boxes: [{ label: "marks", items: ["☞", 80, 20] }], say: "`remove()` takes out the item it just jumped over. The finger is still in the right place." },
        { line: 3, boxes: [{ label: "marks", items: [80, "☞", 20], hot: [0] }], say: "Next comes 80. It passed, so it stays." },
        { line: 5, boxes: [{ label: "marks", items: [80, "☞"] }], say: "20 was jumped over and removed." },
        { line: 2, boxes: [{ label: "marks", items: [80, "☞"] }], say: "`hasNext()` is false: the loop ends." },
      ]} />,
      note("⚠️", T.red, "Call `next()` only **once** in each round. `if (it.next() < 40) print(it.next())` checks one mark and prints another."),
      note("✂️", T.green, "There is a short form for this job: `marks.removeIf(m -> m < 40);`. The arrow is a lambda. You will learn it in Lesson 15.4."),
      idea("`hasNext()` looks, `next()` moves and gives, `remove()` takes out what `next()` gave last."),
    ],
  },
  {
    label: "Behind for-each", kicker: "ITERABLE", title: "What the for-each loop really does",
    blocks: [
      p("The for-each loop is a short way to write an iterator. The compiler turns the first into the second:"),
      <Compare options={[
        { label: "you write", code: `for (String s : names) {
    System.out.println(s);
}` },
        { label: "the compiler makes", code: `Iterator<String> it = names.iterator();
while (it.hasNext()) {
    String s = it.next();
    System.out.println(s);
}`, say: "That is why you saw ConcurrentModificationException, although you never wrote the word iterator." },
      ]} />,
      p("So for-each works with everything that has a method `iterator()`. This promise is the interface `Iterable`. Every list and set keeps it. **Your own class can keep it too.**"),
      <Table head={["Interface", "Its promise"]} rows={[["Iterable<T>", "iterator(): I can give you somebody who walks through me"], ["Iterator<T>", "hasNext() and next(): I am the one who walks"]]} />,
      idea("Implement `Iterable`, and your own class works in a for-each loop."),
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Walk, remove, and build your own",
    blocks: [
      p("Remove safely, follow the finger, repair a shop, and make your own class work in a for-each loop."),
      E.passIterator,
      E.iterTrace,
      E.fixStock,
      E.countdown,
      idea("Next, Lesson 14.6: how does Java know which of two students comes first?"),
    ],
  },
];

const quiz = [
  { q: "What does it.remove() remove?", options: ["The first item", "The item that comes next", "The whole list", "The item that next() gave last"], answer: 3, explain: "So you must call next() before you can remove." },
  { q: "Why does removing inside a for-each loop throw an exception?", options: ["The hidden iterator notices that the list was changed behind its back", "Lists can't remove", "The list is locked by List.of", "for-each makes a copy"], answer: 0, explain: "The for-each loop uses an iterator, and that iterator did not do the removing." },
  { q: "it.next() is called twice in one round of the loop. What happens?", options: ["Both give the same item", "A compile error", "You get two different items", "The iterator goes back"], answer: 2, explain: "Every call moves on by one." },
  { q: "What must a class implement to work in a for-each loop?", options: ["Comparable", "Iterable", "Runnable", "Collection"], answer: 1, explain: "Its method iterator() gives the loop what it needs." },
];

export default function Unit14_5(props) {
  return (
    <LessonShell {...props} unitId="Unit14_5" crumb="MODULE 14 › LESSON 14.5" title="Walk Safely: Iterator"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 14.6: Who Comes First? Comparable and Comparator", text: "By name, by marks, by roll number: teach Java to put your own objects in any order." }} />
  );
}
