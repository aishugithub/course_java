import { useState } from "react";
import LessonShell from "../kit/Lesson.jsx";
import { T } from "../kit/theme.js";
import { pill, pre, say, Table } from "../kit/lessonBits.jsx";
import { p, idea, note, field, Cells, StepTrace, Compare } from "../kit/traceBits.jsx";

// ── Count the words of any sentence ──
function WordCounter() {
  const [text, setText] = useState("tea dosa tea juice tea");
  const [i, setI] = useState(0);
  const words = text.split(/\s+/).filter(Boolean).slice(0, 14);
  const at = Math.min(i, words.length);
  const map = new Map();
  words.slice(0, at).forEach((w) => map.set(w, (map.get(w) || 0) + 1));
  const w = words[at - 1], n = map.get(w);
  const keys = [...map.keys()];
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <input aria-label="Words to count" value={text} maxLength={80} onChange={(e) => { setText(e.target.value); setI(0); }} style={{ ...field, width: "min(100%, 380px)", boxSizing: "border-box" }} />
      <div style={{ ...pre, marginTop: 10 }}>{`for (String w : words) {
    count.put(w, count.getOrDefault(w, 0) + 1);
}`}</div>
      <Cells label="words" items={words} hot={[at - 1]} />
      <Cells label="Map<String, Integer> count" items={keys.map((k) => [k, map.get(k)])} hot={[keys.indexOf(w)]} col={T.green} />
      <div style={{ ...say, minHeight: 24 }}>{at === 0 ? "The map is empty. Press Next word." : <>w is <code>{w}</code>. The old count is {n - 1}{n === 1 ? " (not there yet, so getOrDefault gives 0)" : ""}. Store {n}.</>}</div>
      <div style={{ display: "flex", gap: 6 }}>
        <button disabled={at >= words.length} onClick={() => setI(at + 1)} style={{ ...pill(at < words.length, T.green), opacity: at >= words.length ? 0.5 : 1 }}>Next word →</button>
        <button onClick={() => setI(0)} style={pill(false)}>Again</button>
      </div>
    </div>
  );
}

const PRICES = `import java.util.HashMap;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> price = new HashMap<>();
        price.put("Tea", 12);
        price.put("Dosa", 45);
        price.put("Juice", 30);
        price.put("Tea", 15);
        System.out.println("Tea costs " + price.get("Tea"));
        System.out.println("Vada on the menu? " + price.containsKey("Vada"));

        Map<String, Integer> menu = new TreeMap<>(price);
        for (Map.Entry<String, Integer> e : menu.entrySet()) {
            System.out.println(e.getKey() + " - " + e.getValue());
        }
    }
}`;

const TRACE = `import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> m = new TreeMap<>();
        System.out.println(m.put("b", 1));
        System.out.println(m.put("b", 5));
        m.put("a", 9);
        m.putIfAbsent("a", 100);
        System.out.println(m);
        System.out.println(m.get("c") + " " + m.getOrDefault("c", 0));
        System.out.println(m.remove("a") + " " + m.size());
    }
}`;

const BILL_BUG = `import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> price = new HashMap<>();
        price.put("Tea", 15);
        price.put("Dosa", 45);

        String[] order = {"Tea", "Vada", "Dosa"};
        int bill = 0;
        for (String item : order) {
            int p = price.get(item);
            bill = bill + p;
        }
        System.out.println("Bill: " + bill);
    }
}`;

const COUNT = `import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Text: ");
        String[] words = sc.nextLine().split(" ");
        Map<String, Integer> count = new TreeMap<>();
        for (String w : words) {
            count.put(w, count.getOrDefault(w, 0) + 1);
        }
        for (Map.Entry<String, Integer> e : count.entrySet()) {
            System.out.println(e.getKey() + " " + e.getValue());
        }
    }
}`;
const COUNT_START = COUNT.replace(`        for (String w : words) {
            count.put(w, count.getOrDefault(w, 0) + 1);
        }
        for (Map.Entry<String, Integer> e : count.entrySet()) {
            System.out.println(e.getKey() + " " + e.getValue());
        }
`, `        // count every word, then print each word with its count
`);

export const EXERCISES = {
  prices: {
    id: "prices", kind: "type", title: "A price list you can ask",
    task: <><strong>The question:</strong> keep the canteen's prices so that the program can answer "what does tea cost?" at once. The price of tea changes from 12 to 15. Then print the whole menu in alphabetical order.</>,
    show: PRICES, typeLines: [7, 8, 12, 16, 17], solution: PRICES,
    tests: [{ expect: "Tea costs 15\nVada on the menu? false\nDosa - 45\nJuice - 30\nTea - 15" }],
    requires: [{ re: /entrySet\s*\(\s*\)/, msg: "Walk through the pairs with menu.entrySet()." }],
    hints: ["Two types in the brackets, key and value: Map<String, Integer> price = new HashMap<>();", "price.put(\"Tea\", 12);  stores,  price.get(\"Tea\")  reads.", "for (Map.Entry<String, Integer> e : menu.entrySet()) {  then  e.getKey()  and  e.getValue()"],
  },
  mapTrace: {
    id: "mapTrace", kind: "predict", title: "Predict: what does put give back?",
    task: <><strong>The question:</strong> <code>put</code> gives back the old value, or null when the key is new. Follow this small map to the end. What are the five lines?</>,
    code: TRACE, solution: "null\n1\n{a=9, b=5}\nnull 0\n9 1",
    hints: ["The first put finds nothing under b, so it gives null. The second finds 1 and replaces it with 5.", "putIfAbsent does nothing here: a is already there.", "remove gives back the value it removed."],
  },
  fixBill: {
    id: "fixBill", kind: "fix", title: "Bug: the dish nobody has",
    task: <><strong>The question:</strong> add up an order of Tea, Vada and Dosa. Vada is not on the menu, so it should count as 0 and the bill is <code>Bill: 60</code>. But <code>get</code> gives null for Vada, and null can't become an int: NullPointerException. Ask in a safer way.</>,
    starter: BILL_BUG, solution: BILL_BUG.replace("price.get(item)", "price.getOrDefault(item, 0)"),
    tests: [{ expect: "Bill: 60" }],
    requires: [{ re: /"Vada"/, msg: "Leave Vada in the order. Customers ask for such things." }],
    hints: ["Java unboxes the Integer with a hidden .intValue(). On null, that fails (Lesson TK.1).", "getOrDefault(key, value) gives your own value when the key is missing."],
  },
  wordCount: {
    id: "wordCount", kind: "make", title: "Make: count every word",
    task: <><strong>The question:</strong> how often does each word stand in a line of text? Print the words in alphabetical order, each with its count. When you run it, type <code>to be or not to be</code>. This is one of the most common interview questions of all.</>,
    starter: COUNT_START, solution: COUNT,
    tests: [
      { inputs: ["to be or not to be"], expect: "Text: to be or not to be\nbe 2\nnot 1\nor 1\nto 2" },
      { inputs: ["go go go"], expect: "Text: go go go\ngo 3", hidden: true, why: "One word, three times: one line only." },
    ],
    requires: [{ re: /\bcount\s*\.\s*(put|merge)\s*\(/, msg: "Store the counts in the map called count." }],
    hints: ["The new count is the old one plus 1. For a new word the old one is 0.", "count.put(w, count.getOrDefault(w, 0) + 1);", "for (Map.Entry<String, Integer> e : count.entrySet()) {  prints them. The TreeMap keeps the words sorted."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "KEY → VALUE", title: "Find it by name, not by number",
    blocks: [
      p("What does tea cost? With two arrays, names and prices, you search the names one by one, then use the same index in the prices. A **map** answers at once. It stores pairs: a **key** and the **value** that belongs to it."),
      <StepTrace code={`Map<String, Integer> price = new HashMap<>();
price.put("Tea", 12);
price.put("Dosa", 45);
price.put("Tea", 15);
price.get("Dosa")
price.get("Vada")`} steps={[
        { line: 1, boxes: [{ label: "price", items: [], col: T.green }], say: "Two types this time: the key is a String, the value an Integer." },
        { line: 2, boxes: [{ label: "price", items: [["Tea", 12]], hot: [0], col: T.green }], say: "`put` stores a pair." },
        { line: 3, boxes: [{ label: "price", items: [["Tea", 12], ["Dosa", 45]], hot: [1], col: T.green }], say: "Another key, another pair." },
        { line: 4, boxes: [{ label: "price", items: [["Tea", 15], ["Dosa", 45]], hot: [0], col: T.green }], say: "The key Tea is there already. Each key exists only **once**, so 12 is replaced by 15." },
        { line: 5, boxes: [{ label: "price", items: [["Tea", 15], ["Dosa", 45]], hot: [1], col: T.green }], out: "45", say: "`get` takes the key and gives the value. It doesn't search one by one; it calculates where to look." },
        { line: 6, boxes: [{ label: "price", items: [["Tea", 15], ["Dosa", 45]], col: T.green }], out: "null", err: true, say: "No such key: you get `null`, not an exception. The exception comes later, if you put that null into an `int`." },
      ]} />,
      note("📇", T.orange, "Phone book, dictionary, roll number to student, username to password: whenever you say \"find the ... of this ...\", you want a map."),
      idea("A map stores key → value. Keys are unique. A missing key gives `null`, so use `getOrDefault` when that hurts."),
    ],
  },
  {
    label: "Counting", kicker: "ONE LINE THAT COUNTS ANYTHING", title: "How often does each word come?",
    blocks: [
      p("This one line counts words, votes, letters or marks. Write your own sentence and go through it word by word:"),
      <WordCounter />,
      p("Read it from the inside: take the old count (or 0), add 1, store it under the same key."),
      idea("`count.put(w, count.getOrDefault(w, 0) + 1);` Learn this line by heart."),
    ],
  },
  {
    label: "Walk a Map", kicker: "KEYS, VALUES, PAIRS", title: "Three ways to go through a map",
    blocks: [
      p("A map has no index. You walk through its keys, its values, or its pairs. A pair is an object of the type `Map.Entry`. (Here `price` is a TreeMap, so the keys come out in order.)"),
      <Compare options={[
        { label: "keySet()", code: `for (String k : price.keySet()) {
    System.out.println(k);
}`, out: "Dosa\nJuice\nTea", say: "All the keys." },
        { label: "values()", code: `int sum = 0;
for (int v : price.values()) {
    sum = sum + v;
}
System.out.println(sum);`, out: "90", say: "All the values, when you don't care whose they are." },
        { label: "entrySet()", code: `for (Map.Entry<String, Integer> e : price.entrySet()) {
    System.out.println(e.getKey() + " " + e.getValue());
}`, out: "Dosa 45\nJuice 30\nTea 15", say: "Key and value together. This is the one you will use most." },
      ]} />,
      <Table head={["Class", "Order of the keys"]} rows={[["HashMap", "none you can count on; the fastest"], ["LinkedHashMap", "the order in which they were put in"], ["TreeMap", "sorted by key; also knows firstKey() and lastKey()"]]} />,
      note("📚", T.purple, "A value can be a whole list. `Map<String, List<String>>` keeps the names of every class: B1 → [Asha, Ravi], B2 → [Meena]. You will build one in the capstone."),
      idea("Hash = fast, Linked = in the order they came, Tree = sorted. The same three words as with sets."),
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Prices, bills and words",
    blocks: [
      p("Ask a price list, predict what put gives back, survive a dish that isn't there, and count every word."),
      E.prices,
      E.mapTrace,
      E.fixBill,
      E.wordCount,
      idea("Next, Lesson 14.4: containers in which it matters who came first."),
    ],
  },
];

const quiz = [
  { q: "m.put(\"x\", 1); m.put(\"x\", 2); What is m.size()?", options: ["1", "2", "0", "It throws an exception"], answer: 0, explain: "The key x exists once. Its value is now 2." },
  { q: "The key \"Vada\" is not in the map. What does price.get(\"Vada\") give?", options: ["0", "An exception", "\"\"", "null"], answer: 3, explain: "null means: nothing is stored under this key." },
  { q: "Which loop gives you the key and the value together?", options: ["for (String k : m.values())", "for (Map.Entry<String, Integer> e : m.entrySet())", "for (int i = 0; i < m.length; i++)", "for (String k : m)"], answer: 1, explain: "Each entry has getKey() and getValue()." },
  { q: "You need the marks of every student, printed in order of roll number. Which one?", options: ["HashSet<Integer>", "HashMap<Integer, Integer>", "TreeMap<Integer, Integer>", "ArrayList<Integer>"], answer: 2, explain: "Roll number → marks is a map, and a TreeMap keeps its keys sorted." },
];

export default function Unit14_3(props) {
  return (
    <LessonShell {...props} unitId="Unit14_3" crumb="MODULE 14 › LESSON 14.3" title="Look It Up by Name: HashMap and TreeMap"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 14.4: Waiting in Line, Queue and Deque", text: "The ticket counter, the pile of plates and the emergency ward: three ways to decide who is next." }} />
  );
}
