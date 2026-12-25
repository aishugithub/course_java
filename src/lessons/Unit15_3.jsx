import { useState } from "react";
import LessonShell from "../kit/Lesson.jsx";
import { T } from "../kit/theme.js";
import { pill, pre, say, row } from "../kit/lessonBits.jsx";
import { p, idea, field, StepTrace, Compare, SortIt } from "../kit/traceBits.jsx";

// ── Which lines does a record save you? ──
const PARTS = {
  fields: ["the fields", `    private final String title;
    private final int price;`],
  ctor: ["the constructor", `    Book(String title, int price) {
        this.title = title;
        this.price = price;
    }`],
  get: ["the methods that read", `    String title() { return title; }
    int price() { return price; }`],
  eq: ["equals and hashCode", `    public boolean equals(Object o) {
        if (!(o instanceof Book)) return false;
        Book b = (Book) o;
        return title.equals(b.title) && price == b.price;
    }
    public int hashCode() { return title.hashCode() * 31 + price; }`],
  str: ["toString", `    public String toString() {
        return "Book[title=" + title + ", price=" + price + "]";
    }`],
};
function Unfold() {
  const [on, setOn] = useState({});
  const n = Object.keys(on).filter((k) => on[k]).length;
  const lines = Object.keys(PARTS).filter((k) => !on[k]).map((k) => PARTS[k][1]).join("\n");
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{Object.entries(PARTS).map(([k, [t]]) => <button key={k} onClick={() => setOn({ ...on, [k]: !on[k] })} style={pill(!!on[k], T.green)}>{on[k] ? "✓ " : ""}{t}</button>)}</div>
      <div style={pre}>{n === 5 ? "record Book(String title, int price) { }" : `class Book {\n${lines}\n}`}</div>
      <div style={say}>{n === 5 ? "All five are written by the compiler. One line is left, and it does the same work." : "Click a part to let the compiler write it."}</div>
    </div>
  );
}

const BOOKS = `record Book(String title, int price) {
    boolean cheap() {
        return price < 300;
    }
}

public class Main {
    public static void main(String[] args) {
        Book a = new Book("Java Basics", 250);
        Book b = new Book("Java Basics", 250);
        Book c = new Book("Deep Java", 640);

        System.out.println(a);
        System.out.println(a.title() + " costs " + a.price());
        System.out.println("a equals b: " + a.equals(b));
        System.out.println("c is cheap: " + c.cheap());
    }
}`;

const TRACE = `import java.util.HashSet;
import java.util.Set;

record Seat(char row, int number) { }

public class Main {
    public static void main(String[] args) {
        Seat a = new Seat('B', 7);
        Seat b = new Seat('B', 7);
        System.out.println(a);
        System.out.println(a.equals(b) + " " + (a == b));

        Set<Seat> booked = new HashSet<>();
        booked.add(a);
        System.out.println(booked.contains(b));
        System.out.println(booked.add(b) + " " + booked.size());
        System.out.println(a.row() + "" + a.number());
    }
}`;

const GRACE_BUG = `record Score(String name, int marks) { }

public class Main {
    public static void main(String[] args) {
        Score s = new Score("Ravi", 38);
        System.out.println("Before: " + s);
        s.marks = s.marks + 5;
        System.out.println("After: " + s);
    }
}`;

const TICKET = `record Ticket(String name, int age) {
    Ticket {
        if (age < 0 || age > 120) {
            throw new IllegalArgumentException("Bad age: " + age);
        }
    }

    int price() {
        if (age < 12 || age >= 60) {
            return 50;
        }
        return 100;
    }
}

public class Main {
    public static void main(String[] args) {
        Ticket[] family = {
            new Ticket("Asha", 9), new Ticket("Mohan", 41), new Ticket("Lakshmi", 60)
        };
        int total = 0;
        for (Ticket t : family) {
            System.out.println(t.name() + " pays " + t.price());
            total = total + t.price();
        }
        System.out.println("Total: " + total);
        try {
            new Ticket("Ghost", 400);
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}`;
const TICKET_START = TICKET.replace(`    Ticket {
        if (age < 0 || age > 120) {
            throw new IllegalArgumentException("Bad age: " + age);
        }
    }

    int price() {
        if (age < 12 || age >= 60) {
            return 50;
        }
        return 100;
    }
`, `    // 1. refuse an age below 0 or above 120

    int price() {
        return 0;   // 2. 50 for children under 12 and from 60 on, else 100
    }
`);

export const EXERCISES = {
  books: {
    id: "books", kind: "type", title: "A book in one line",
    task: <><strong>The question:</strong> two books have the same title and the same price. Are they equal? How is a book printed? And which book costs less than 300? With a normal class you would write a constructor, two getters, equals, hashCode and toString first.</>,
    show: BOOKS, typeLines: [1, 3, 9, 13, 14], solution: BOOKS,
    tests: [{ expect: "Book[title=Java Basics, price=250]\nJava Basics costs 250\na equals b: true\nc is cheap: false" }],
    requires: [{ re: /record\s+Book\s*\(/, msg: "Book is a record: record Book(String title, int price) {" }],
    hints: ["record Book(String title, int price) {   The fields stand in round brackets, like parameters.", "The reading methods have the names of the fields: a.title() and a.price(), without get.", "Your own methods go inside the { }, as in any class."],
  },
  seatTrace: {
    id: "seatTrace", kind: "predict", title: "Predict: the same seat twice",
    task: <><strong>The question:</strong> two records describe seat B7. One is put into a HashSet. Does the set recognise the other one? What are the five lines?</>,
    code: TRACE, solution: "Seat[row=B, number=7]\ntrue false\ntrue\nfalse 1\nB7",
    hints: ["A record prints its name, then every part with its value in [ ].", "equals compares the parts. == asks whether it's the same object.", "Records come with a matching hashCode, so the HashSet finds the equal seat and refuses the second one."],
  },
  fixGrace: {
    id: "fixGrace", kind: "fix", title: "Bug: five grace marks",
    task: <><strong>The question:</strong> Ravi gets 5 grace marks. Before: 38, after: 43. The line that adds them doesn't compile, because the parts of a record are <code>final</code>. You can't change a record. Make a new one with the new marks, and let <code>s</code> point to it.</>,
    starter: GRACE_BUG, solution: GRACE_BUG.replace("s.marks = s.marks + 5;", "s = new Score(s.name(), s.marks() + 5);"),
    tests: [{ expect: "Before: Score[name=Ravi, marks=38]\nAfter: Score[name=Ravi, marks=43]" }],
    requires: [{ re: /record\s+Score/, msg: "Score stays a record." }, { re: /\+\s*5/, msg: "Add 5 to the old marks." }],
    hints: ["It's like String: s = s.toUpperCase(); also makes a new one and stores it under the old name.", "s = new Score( the old name , the old marks plus 5 );", "s = new Score(s.name(), s.marks() + 5);"],
  },
  ticket: {
    id: "ticket", kind: "make", title: "Make: a ticket that checks itself",
    task: <><strong>The question:</strong> what does a family pay at the zoo? Children under 12 and people from 60 on pay 50, everybody else 100. And nobody is 400 years old: an age below 0 or above 120 must be refused with an <code>IllegalArgumentException</code> that says <code>Bad age: 400</code>.</>,
    starter: TICKET_START, solution: TICKET,
    tests: [{ expect: "Asha pays 50\nMohan pays 100\nLakshmi pays 50\nTotal: 200\nBad age: 400" }],
    requires: [{ re: /throw\s+new\s+IllegalArgumentException/, msg: "Refuse a wrong age with an IllegalArgumentException." }],
    hints: ["The short constructor of a record has no round brackets: Ticket { ... }. It only checks; Java stores the values afterwards.", "if (age < 0 || age > 120) { throw new IllegalArgumentException(\"Bad age: \" + age); }", "Under 12 is age < 12. From 60 on is age >= 60."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "THIRTY LINES FOR TWO VALUES", title: "Let the compiler write the boring part",
    blocks: [
      p("You want to keep a title and a price together. That is all. Yet a proper class needs private fields, a constructor, getters, `equals`, `hashCode` and `toString`. Hand the parts over to the compiler, one after the other:"),
      <Unfold />,
      idea("`record Book(String title, int price) { }` gives you the fields, a constructor, `title()`, `price()`, `equals`, `hashCode` and `toString`."),
    ],
  },
  {
    label: "How It Behaves", kicker: "READ, COMPARE, PRINT", title: "A record is a class, with two promises",
    blocks: [
      p("**Promise 1: a record never changes.** All its parts are `final`. To change something, make a new one:"),
      <StepTrace code={`Score s = new Score("Ravi", 38);
Score old = s;
s = new Score(s.name(), s.marks() + 5);`} steps={[
        { line: 1, boxes: [{ label: "s", items: ["Score[name=Ravi, marks=38]"] }], say: "One record." },
        { line: 2, boxes: [{ label: "s and old", items: ["Score[name=Ravi, marks=38]"] }], say: "Two names for the same record. With a normal class that would be dangerous: a change through s would show in old." },
        { line: 3, boxes: [{ label: "s", items: ["Score[name=Ravi, marks=43]"], hot: [0], col: T.green }, { label: "old", items: ["Score[name=Ravi, marks=38]"] }], say: "A new record for s. The old one is untouched, so nobody gets a surprise." },
      ]} />,
      p("**Promise 2: equal parts mean equal records.** The compiler's `equals` and `hashCode` compare all the parts. So records work in a HashSet and as keys of a HashMap at once, with no trap as in Lesson 14.2."),
      <SortIt groups={{ r: "Record", c: "Normal class" }} items={[
        ["A point on a map: latitude and longitude", "r", "Two values that belong together and never change."],
        ["A bank account whose balance goes up and down", "c", "It changes all the time."],
        ["One line of a bill: item, quantity, price", "r", "Pure data."],
        ["A class that must extend another class", "c", "A record can't extend a class. It may implement interfaces."],
        ["Two results that a method wants to return together", "r", "`record MinMax(int min, int max) { }` is perfect for that."],
      ]} />,
      idea("Record = pure data that never changes. Class = something with a life of its own."),
    ],
  },
  {
    label: "Add Your Own", kicker: "METHODS AND CHECKS", title: "A record can do more than hold",
    blocks: [
      p("Inside the `{ }` you may write methods. And you may check the values in a **compact constructor**. It has no round brackets, because the parameters are already known:"),
      <Compare options={[
        { label: "a method", code: `record Rect(int width, int height) {
    int area() {
        return width * height;
    }
}

new Rect(4, 5).area()`, out: "20", say: "Inside the record you use the parts by their names." },
        { label: "a check", code: `record Rect(int width, int height) {
    Rect {
        if (width < 0 || height < 0) {
            throw new IllegalArgumentException("negative side");
        }
    }
}

new Rect(-4, 5)`, out: "java.lang.IllegalArgumentException: negative side", err: true, say: "First your check runs, then Java stores the values. A wrong Rect can never exist." },
        { label: "a second field", err: true, code: `record Rect(int width, int height) {
    int colour;
}`, out: "compile error", say: "All the data must stand in the round brackets. Only `static` fields are allowed inside." },
      ]} />,
      idea("Check once, in the compact constructor. After that every record you meet is a good one."),
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Books, seats and tickets",
    blocks: [
      p("Write a book in one line, book a seat twice, give grace marks, and sell tickets that check themselves."),
      E.books,
      E.seatTrace,
      E.fixGrace,
      E.ticket,
      idea("Next, Lesson 15.4: until now you passed values to methods. Now pass code."),
    ],
  },
];

const quiz = [
  { q: "record Point(int x, int y) { }. How do you read x of a Point p?", options: ["p.getX()", "p.x()", "p[0]", "p.read(x)"], answer: 1, explain: "The method has the same name as the part, without get." },
  { q: "Which line changes the x of a record p to 5?", options: ["p.x = 5;", "p.x(5);", "p.setX(5);", "None: you make a new record instead"], answer: 3, explain: "p = new Point(5, p.y()); Records never change." },
  { q: "Two records have equal parts. What do a.equals(b) and a == b give?", options: ["true and false", "true and true", "false and false", "false and true"], answer: 0, explain: "The parts are equal, but there are two objects." },
  { q: "What is the compact constructor for?", options: ["Making the record smaller", "Changing the parts later", "Checking the values before they are stored", "Extending another class"], answer: 2, explain: "Ticket { if (...) throw ...; } runs before Java stores the values." },
];

export default function Unit15_3(props) {
  return (
    <LessonShell {...props} unitId="Unit15_3" crumb="MODULE 15 › LESSON 15.3" title="A Class in One Line: Records"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 15.4: Pass Code Like a Value, Lambdas", text: "An arrow, and a whole class disappears." }} />
  );
}
