import LessonShell from "../kit/Lesson.jsx";
import { T } from "../kit/theme.js";
import { say, row, Table } from "../kit/lessonBits.jsx";
import { p, idea, note, StepTrace, Interview } from "../kit/traceBits.jsx";

const DESK = `import java.util.*;

class Player implements Comparable<Player> {
    String name;
    String event;
    int score;

    Player(String name, String event, int score) {
        this.name = name;
        this.event = event;
        this.score = score;
    }

    public int compareTo(Player other) {
        if (score != other.score) {
            return Integer.compare(other.score, score);
        }
        return name.compareTo(other.name);
    }

    public String toString() {
        return name + " " + score;
    }
}

class Desk {
    private int seats;
    private Map<String, List<Player>> events = new TreeMap<>();
    private Set<String> names = new HashSet<>();
    private Queue<Player> waiting = new ArrayDeque<>();

    Desk(int seats) {
        this.seats = seats;
    }

    void register(String event, String name, int score) {
        if (!names.add(name)) {
            System.out.println(name + " is already registered");
            return;
        }
        if (!events.containsKey(event)) {
            events.put(event, new ArrayList<>());
        }
        Player p = new Player(name, event, score);
        if (events.get(event).size() < seats) {
            events.get(event).add(p);
        } else {
            waiting.offer(p);
            System.out.println(name + " waits for " + event);
        }
    }

    void cancel(String event, String name) {
        Iterator<Player> it = events.get(event).iterator();
        while (it.hasNext()) {
            if (it.next().name.equals(name)) {
                it.remove();
            }
        }
        names.remove(name);
        Iterator<Player> w = waiting.iterator();
        while (w.hasNext()) {
            Player next = w.next();
            if (next.event.equals(event)) {
                w.remove();
                events.get(event).add(next);
                System.out.println(next.name + " gets the seat in " + event);
                return;
            }
        }
    }

    void results() {
        for (Map.Entry<String, List<Player>> e : events.entrySet()) {
            Collections.sort(e.getValue());
            System.out.println(e.getKey() + ": " + e.getValue());
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Desk desk = new Desk(2);
        desk.register("Quiz", "Asha", 70);
        desk.register("Quiz", "Ravi", 85);
        desk.register("Chess", "Meena", 60);
        desk.register("Quiz", "Kiran", 90);
        desk.register("Chess", "Asha", 50);
        desk.cancel("Quiz", "Asha");
        desk.results();
    }
}`;

const BEST = DESK.replace(`            System.out.println(e.getKey() + ": " + e.getValue());
        }
    }
`, `            System.out.println(e.getKey() + ": " + e.getValue());
        }
    }

    void best() {
        List<Player> all = new ArrayList<>();
        for (List<Player> list : events.values()) {
            all.addAll(list);
        }
        Collections.sort(all);
        System.out.println("Best of the fest: " + all.get(0));
    }
`).replace(`        desk.results();
    }`, `        desk.results();
        desk.best();
    }`);
const BEST_START = BEST.replace(`        List<Player> all = new ArrayList<>();
        for (List<Player> list : events.values()) {
            all.addAll(list);
        }
        Collections.sort(all);
        System.out.println("Best of the fest: " + all.get(0));
`, `        // collect the players of every event in one list,
        // then print the best of them
`);

export const EXERCISES = {
  desk: {
    id: "desk", kind: "type", title: "The registration desk",
    task: <><strong>The question:</strong> each event has 2 seats, and each person may register only once. Who gets a seat, who waits, who moves up when Asha cancels, and what is the rank list of each event?</>,
    show: DESK, typeLines: [3, 16, 28, 30, 37, 42, 57, 75], solution: DESK,
    tests: [{ expect: "Kiran waits for Quiz\nAsha is already registered\nKiran gets the seat in Quiz\nChess: [Meena 60]\nQuiz: [Kiran 90, Ravi 85]" }],
    requires: [{ re: /new\s+ArrayDeque\s*</, msg: "The waiting list is a queue: new ArrayDeque<>()." }, { re: /it\s*\.\s*remove\s*\(\s*\)/, msg: "Cancel through the iterator: it.remove()." }],
    timeoutMs: 8000,
    hints: ["class Player implements Comparable<Player> {  and the higher score first: Integer.compare(other.score, score)", "A map of lists: Map<String, List<Player>> events = new TreeMap<>();  Each new event gets its own list.", "names.add(name) gives false when the name is there already:  if (!names.add(name)) {"],
  },
  best: {
    id: "best", kind: "modify", title: "Best of the fest",
    task: <><strong>The question:</strong> who has the highest score of all events together? Write the method <code>best()</code>. Put the players of every event into one new list, find the best, and print <code>Best of the fest: Kiran 90</code>.</>,
    starter: BEST_START, solution: BEST,
    tests: [{ expect: "Kiran waits for Quiz\nAsha is already registered\nKiran gets the seat in Quiz\nChess: [Meena 60]\nQuiz: [Kiran 90, Ravi 85]\nBest of the fest: Kiran 90" }],
    forbids: [{ re: /"[^"]*Kiran 90/, msg: "Find the best player, don't write the name yourself." }],
    timeoutMs: 8000,
    hints: ["events.values() gives you the list of each event.", "List<Player> all = new ArrayList<>();  then in the loop  all.addAll(list);", "Sort the new list. The best player stands first: all.get(0)."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "CAPSTONE", title: "The fest is on Friday",
    blocks: [
      p("The desk opens in ten minutes. Students queue up for Quiz and Chess. Each event has few seats, some people try to register twice, some cancel, and at the end everybody wants the rank list. Each of these jobs has its container:"),
      <Table head={["The desk needs", "The container", "Why"]} rows={[
        ["the players of each event", "Map<String, List<Player>>", "event → its players. A TreeMap prints the events from A to Z."],
        ["nobody registers twice", "HashSet<String>", "add gives false for a name that is there already"],
        ["a fair waiting list", "ArrayDeque as a Queue", "whoever waits longest moves up first"],
        ["a cancelled seat", "Iterator", "removes a player while walking through the list"],
        ["the rank list", "Comparable, Collections.sort", "the higher score first, then the name"],
      ]} />,
      idea("First ask what each piece of data is **for**. The container follows from that."),
    ],
  },
  {
    label: "Walk Through It", kicker: "ONE CALL AT A TIME", title: "What each call changes",
    blocks: [
      p("Follow the three containers while the desk is open:"),
      <StepTrace code={`Desk desk = new Desk(2);
desk.register("Quiz", "Asha", 70);
desk.register("Quiz", "Ravi", 85);
desk.register("Quiz", "Kiran", 90);
desk.register("Chess", "Asha", 50);
desk.cancel("Quiz", "Asha");
desk.results();`} steps={[
        { line: 1, boxes: [{ label: "events", items: [], col: T.green }, { label: "names", items: [], col: T.purple }, { label: "waiting", items: [] }], say: "Three empty containers, and 2 seats for each event." },
        { line: 2, boxes: [{ label: "events", items: [["Quiz", "[Asha 70]"]], hot: [0], col: T.green }, { label: "names", items: ["Asha"], col: T.purple }, { label: "waiting", items: [] }], say: "Quiz is a new key, so it first gets an empty list. Then Asha goes into it." },
        { line: 3, boxes: [{ label: "events", items: [["Quiz", "[Asha 70, Ravi 85]"]], hot: [0], col: T.green }, { label: "names", items: ["Asha", "Ravi"], col: T.purple }, { label: "waiting", items: [] }], say: "The second seat. Quiz is full now." },
        { line: 4, boxes: [{ label: "events", items: [["Quiz", "[Asha 70, Ravi 85]"]], col: T.green }, { label: "names", items: ["Asha", "Ravi", "Kiran"], col: T.purple }, { label: "waiting", items: ["Kiran 90"], hot: [0] }], out: "Kiran waits for Quiz", say: "No seat left, so Kiran joins the queue." },
        { line: 5, boxes: [{ label: "events", items: [["Quiz", "[Asha 70, Ravi 85]"]], col: T.green }, { label: "names", items: ["Asha", "Ravi", "Kiran"], hot: [0], col: T.purple }, { label: "waiting", items: ["Kiran 90"] }], out: "Asha is already registered", err: true, say: "`names.add(\"Asha\")` gives false. The method returns at once, and nothing changes." },
        { line: 6, boxes: [{ label: "events", items: [["Quiz", "[Ravi 85, Kiran 90]"]], hot: [0], col: T.green }, { label: "names", items: ["Ravi", "Kiran"], col: T.purple }, { label: "waiting", items: [] }], out: "Kiran gets the seat in Quiz", say: "Asha leaves the list and the set. The first one who waits for Quiz moves up." },
        { line: 7, boxes: [{ label: "events", items: [["Quiz", "[Kiran 90, Ravi 85]"]], hot: [0], col: T.green }], out: "Quiz: [Kiran 90, Ravi 85]", say: "Sorted by compareTo: the higher score first." },
      ]} />,
      note("🗺️", T.orange, "`events.get(\"Quiz\")` is a list, so `events.get(\"Quiz\").add(p)` is allowed. Read it from left to right: the map gives the list, the list takes the player."),
      idea("A map of lists groups things: event → players, class → students, city → customers."),
    ],
  },
  {
    label: "Code It", kicker: "THE FULL PROGRAM", title: "Open the desk",
    blocks: [
      p("Type the key lines of the whole module, then add a method of your own."),
      E.desk,
      E.best,
      note("🚀", T.purple, "Upgrades to try on your own: let the user type the registrations; keep the waiting list as a PriorityQueue, so that the best player moves up first; write the results into a file (Lesson 12.1)."),
      idea("Five containers, one small class. That is what most business programs look like inside."),
    ],
  },
  {
    label: "Interview Corner", kicker: "SAY IT ALOUD", title: "Ten questions they really ask",
    blocks: [
      p("Collections come up in almost every Java interview. Answer each one aloud in two or three sentences. Then compare."),
      <Interview items={[
        { q: "What is the difference between ArrayList and LinkedList?", a: "ArrayList keeps its items side by side in an array: `get(i)` is instant, but inserting at the front moves everybody. LinkedList links each item to its neighbours: quick at both ends, slow in the middle. In practice ArrayList is the usual choice." },
        { q: "List, Set and Map: what is each one for?", a: "A List is a row with positions, and it allows duplicates. A Set holds each item only once. A Map stores key → value, and each key exists only once. Map is not a Collection, but it belongs to the same framework." },
        { q: "How does a HashMap find a value so fast?", a: "It takes the key's `hashCode()` and calculates which bucket the pair is in. In that bucket it uses `equals()` to find the right key. So it doesn't look at the other pairs." },
        { q: "Why must you override hashCode when you override equals?", a: "Equal objects must have equal hash codes. If not, a HashSet or HashMap looks for them in different buckets: it stores duplicates and doesn't find keys that are there." },
        { q: "HashMap or TreeMap?", a: "HashMap is faster and has no order you can count on. TreeMap keeps its keys sorted and can give you the first, the last or the nearest key. It is somewhat slower." },
        { q: "Comparable or Comparator?", a: "Comparable is inside the class: `compareTo(other)`, one natural order. Comparator is outside: `compare(a, b)`, any number of orders, even for classes you can't change." },
        { q: "What is a ConcurrentModificationException?", a: "You changed a collection while a for-each loop or an iterator was walking through it. Remove with `it.remove()` or with `removeIf`." },
        { q: "What is the difference between poll() and remove() on a queue?", a: "Both take out the one in front. If the queue is empty, `poll()` gives null and `remove()` throws NoSuchElementException." },
        { q: "Which class would you use for a stack?", a: "`ArrayDeque`, with push and pop. The old class `Stack` still exists, but Java's own documentation recommends a Deque." },
        { q: "How do you remove duplicates from a list and keep the order?", a: "`new ArrayList<>(new LinkedHashSet<>(list))`. The LinkedHashSet drops the duplicates and remembers the order in which the items came." },
      ]} />,
      idea("A good answer says **what** it is, **when** you use it, and **what goes wrong** if you choose badly."),
    ],
  },
];

const quiz = [
  { q: "What type has events.get(\"Quiz\") when events is a Map<String, List<Player>>?", options: ["Player", "String", "List<Player>", "Map<String, Player>"], answer: 2, explain: "The value that belongs to the key Quiz is a whole list." },
  { q: "Why does the desk keep a HashSet of names, although the names are in the lists too?", options: ["One question tells it whether a name is registered, in any event", "Lists can't hold names", "A map can't be searched", "To sort the names"], answer: 0, explain: "Otherwise it would have to search the list of every event, and the queue." },
  { q: "The waiting list becomes a PriorityQueue<Player>. Who moves up first now?", options: ["Whoever waits longest", "Whoever came last", "Nobody: it doesn't compile", "The player with the highest score"], answer: 3, explain: "It uses compareTo, and there the higher score comes first." },
  { q: "How do you drop the duplicates of a list but keep its order?", options: ["Put it into a TreeSet", "Put it into a LinkedHashSet", "Put it into a HashSet", "Collections.sort(list)"], answer: 1, explain: "TreeSet sorts, HashSet promises no order, LinkedHashSet remembers it." },
];

export default function Unit14_8(props) {
  return (
    <LessonShell {...props} unitId="Unit14_8" crumb="MODULE 14 › LESSON 14.8" title="Capstone: The Fest Registration Desk"
      sections={sections} quiz={quiz}
      next={{ title: "Module 14 complete! Next: Module 15, Modern Java", text: "You can hold data in the right container. Now say more with less: enums, records, lambdas, streams and dates." }} />
  );
}
