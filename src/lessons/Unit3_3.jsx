import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, CodeBlock } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "6px 12px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const panel = (col) => ({ border: `1.5px solid ${col}`, borderRadius: 12, background: tint(col, "08"), padding: "12px 14px" });
const kick = (col) => ({ fontFamily: MONO, fontSize: 11, letterSpacing: 1.2, color: col, fontWeight: 700, marginBottom: 6 });

// ── Story → nouns and verbs ──
const ROLE = { cls: ["Class", T.purple], fld: ["Field", T.teal], mth: ["Method", T.green] };
const CYCLE = [null, "cls", "fld", "mth"];
// [text, answer] — answer null = plain text
const STORY = [
  ["At Kalam College, every ", null], ["student", "cls"], [" has a ", null], ["name", "fld"], [", a ", null], ["roll number", "fld"],
  [" and a ", null], ["department", "fld"], [". A student can ", null], ["register", "mth"], [" for a ", null], ["course", "cls"],
  [" and ", null], ["pay fees", "mth"], [". Each course has a ", null], ["title", "fld"], [" and a ", null], ["course code", "fld"],
  [". A ", null], ["faculty", "cls"], [" member has a name and an ", null], ["employee ID", "fld"], ["; faculty ", null],
  ["teach", "mth"], [" courses and ", null], ["grade", "mth"], [" students.", null],
];

function StoryMarker() {
  const [mark, setMark] = useState({});
  const [check, setCheck] = useState(false);
  const words = STORY.map((s, i) => [i, s]).filter(([, s]) => s[1]);
  const right = words.filter(([i, s]) => mark[i] === s[1]).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 8, fontSize: 12.5 }}>
        {Object.values(ROLE).map(([n, c]) => <span key={n} style={{ border: `1.5px solid ${c}`, color: c, borderRadius: 999, padding: "2px 10px", fontWeight: 700 }}>{n}</span>)}
        <span style={{ color: T.muted }}>Click a highlighted word to cycle: Class → Field → Method → none.</span>
      </div>
      <div style={{ fontSize: 16.5, lineHeight: 2.3, background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: "12px 16px" }}>
        {STORY.map(([txt, ans], i) => {
          if (!ans) return <span key={i}>{txt}</span>;
          const m = mark[i];
          const col = m ? ROLE[m][1] : T.borderStrong;
          const wrong = check && m !== ans;
          return (
            <span key={i} onClick={() => { setCheck(false); setMark({ ...mark, [i]: CYCLE[(CYCLE.indexOf(m ?? null) + 1) % 4] }); }}
              style={{ cursor: "pointer", padding: "3px 6px", borderRadius: 6, border: `1.5px ${wrong ? "dashed" : "solid"} ${wrong ? T.red : col}`, background: m ? tint(col, "18") : tint(T.amber, "14"), whiteSpace: "nowrap" }}>
              {txt}{m && <sup style={{ fontSize: 10, color: col, marginLeft: 3, fontFamily: MONO }}>{ROLE[m][0]}</sup>}
            </span>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 8 }}>
        <button onClick={() => setCheck(true)} style={pill(true, T.blue)}>Check</button>
        {check && <span style={{ fontSize: 13.5, color: right === words.length ? T.green : T.slate }}>{right} / {words.length} right{right === words.length ? " ✓ Every noun and verb placed." : ". Dashed red ones need another look."}</span>}
      </div>
    </div>
  );
}

// ── Class cards + pulling shared members into a parent ──
const ITEMS = [
  ["name", ["Student", "Faculty"]], ["rollNo", ["Student"]], ["dept", ["Student"]], ["register()", ["Student"]], ["payFees()", ["Student"]],
  ["title", ["Course"]], ["code", ["Course"]], ["employeeId", ["Faculty"]], ["teach()", ["Faculty"]], ["grade()", ["Faculty"]],
];
const CARDS = ["Student", "Course", "Faculty"];

function ClassCards() {
  const [inCard, setInCard] = useState({});
  const [target, setTarget] = useState("Student");
  const [pulled, setPulled] = useState(false);
  const has = (card, it) => (inCard[card] || []).includes(it);
  const toggle = (it) => {
    const cur = inCard[target] || [];
    setInCard({ ...inCard, [target]: cur.includes(it) ? cur.filter((x) => x !== it) : [...cur, it] });
  };
  const allRight = ITEMS.every(([it, owners]) => CARDS.every((c) => has(c, it) === owners.includes(it)));
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ fontSize: 13.5, color: T.slate, marginBottom: 6 }}>1. Choose a card. 2. Click every member that belongs in it. (A member can belong to more than one card.)</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {ITEMS.map(([it]) => <button key={it} onClick={() => toggle(it)} style={{ ...pill(has(target, it), T.blue), fontFamily: CODE_FONT }}>{it}</button>)}
      </div>
      <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))" }}>
        {CARDS.map((c) => {
          const list = (inCard[c] || []).filter((x) => !(pulled && x === "name" && c !== "Course"));
          return (
            <div key={c} onClick={() => setTarget(c)} style={{ ...panel(target === c ? T.amber : T.blue), cursor: "pointer", minHeight: 110, outline: target === c ? `2px solid ${T.amber}` : "none" }}>
              <div style={{ fontFamily: CODE_FONT, fontWeight: 700, fontSize: 14 }}>class {c}{pulled && c !== "Course" ? " extends Person" : ""}</div>
              {list.map((x) => {
                const ok = ITEMS.find((i) => i[0] === x)[1].includes(c);
                return <div key={x} style={{ fontFamily: CODE_FONT, fontSize: 13, color: ok ? T.navy : T.red }}>{ok ? "" : "✗ "}{x}</div>;
              })}
              {target === c && <div style={{ fontSize: 11.5, color: T.bronze, marginTop: 4, fontFamily: MONO }}>← adding here</div>}
            </div>
          );
        })}
      </div>
      {allRight && !pulled && (
        <div style={{ ...panel(T.purple), marginTop: 10 }}>
          ✓ All placed. Notice <code>name</code> appears in <strong>two</strong> cards. A Student IS A person, a Faculty IS A person…
          <div><button onClick={() => setPulled(true)} style={{ ...pill(true, T.purple), marginTop: 8 }}>Pull name up into a Person parent</button></div>
        </div>
      )}
      {pulled && (
        <div style={{ ...panel(T.purple), marginTop: 10, textAlign: "center" }}>
          <div style={{ fontFamily: CODE_FONT, fontWeight: 700 }}>class Person {"{ name; introduce() }"}</div>
          <div style={{ color: T.muted }}>↙ ↘</div>
          <div style={{ fontFamily: CODE_FONT, fontSize: 13.5 }}>Student · Faculty <span style={{ color: T.muted }}>(both extends Person)</span></div>
          <div style={{ fontSize: 13, color: T.slate, marginTop: 6 }}>That's Unit 3.2's inheritance, discovered from a plain-English story.</div>
        </div>
      )}
    </div>
  );
}

// ── Food app: your turn ──
const FOOD = [
  ["deliveryAddress", "Customer"], ["placeOrder()", "Customer"], ["menu", "Restaurant"], ["rating", "Restaurant"],
  ["acceptOrder()", "Restaurant"], ["items", "Order"], ["status", "Order"], ["cancel()", "Order"],
  ["vehicleNo", "DeliveryPartner"], ["pickUp()", "DeliveryPartner"],
];
const FCLS = ["Customer", "Restaurant", "Order", "DeliveryPartner"];

function FoodApp() {
  const [pick, setPick] = useState({});
  const done = FOOD.filter(([it, a]) => pick[it] === a).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ ...panel(T.orange), fontSize: 14.5, marginBottom: 10 }}>
        🍛 A <strong>customer</strong> with a delivery address places an <strong>order</strong> from a <strong>restaurant</strong> (it has a menu and a rating) and the restaurant accepts it.
        The order has items and a status, and can be cancelled. A <strong>delivery partner</strong>, riding a vehicle with a number plate, picks it up.
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        {FOOD.map(([it, a]) => {
          const p = pick[it];
          return (
            <div key={it} style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${p ? (p === a ? T.green : T.red) : T.border}`, borderRadius: 10, padding: "5px 10px", background: T.card }}>
              <span style={{ flex: "0 0 150px", fontFamily: CODE_FONT, fontSize: 13.5 }}>{it}</span>
              {FCLS.map((c) => <button key={c} onClick={() => setPick({ ...pick, [it]: c })} style={{ ...pill(p === c, p === a ? T.green : T.red), padding: "3px 9px", fontSize: 12 }}>{c}</button>)}
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>{done} / {FOOD.length} placed correctly</div>
    </div>
  );
}

const PILLARS = ["Encapsulation", "Abstraction", "Inheritance", "Polymorphism"];
const SPOT = [
  ["A customer cannot change a dish's price directly; only the restaurant's updatePrice() can.", 0],
  ["The 'Track order' button shows a moving dot; the GPS maths stays hidden.", 1],
  ["Customer and DeliveryPartner both have a name and phone, so both extend Person.", 2],
  ["pay() works one way for UPI, another for card, another for cash on delivery.", 3],
];

function SpotPillar() {
  const [pick, setPick] = useState({});
  return (
    <div style={{ display: "grid", gap: 8, margin: "6px 0 10px" }}>
      {SPOT.map(([t, a], i) => {
        const p = pick[i];
        return (
          <div key={i} style={{ border: `1.5px solid ${p === undefined ? T.border : p === a ? T.green : T.red}`, borderRadius: 10, padding: "8px 12px", background: T.card }}>
            <div style={{ fontSize: 14.5, marginBottom: 6 }}>{t}</div>
            {PILLARS.map((n, k) => <button key={n} onClick={() => setPick({ ...pick, [i]: k })} style={{ ...pill(p === k, k === a ? T.green : T.red), marginRight: 6, marginTop: 2 }}>{n}</button>)}
          </div>
        );
      })}
    </div>
  );
}

// ── Exercises ──
const MODEL = `class Person {
    String name;

    void introduce() {
        System.out.println("I am " + name);
    }
}

class Student extends Person {
    String dept;

    void study() {
        System.out.println(name + " is studying " + dept);
    }
}

class Faculty extends Person {
    String subject;

    void teach() {
        System.out.println(name + " teaches " + subject);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.name = "Asha";
        s.dept = "CSE";

        Faculty f = new Faculty();
        f.name = "Dr. Kumar";
        f.subject = "Java";

        s.introduce();
        s.study();
        f.introduce();
        f.teach();
    }
}`;

export const EXERCISES = {
  college: {
    id: "college", kind: "type", title: "The college model, in Java",
    task: <>Your Person → Student / Faculty model as real code. Type it and run it.</>,
    show: MODEL, starter: "", solution: MODEL,
    hints: ["Start with Person: one field and introduce().", "Student and Faculty each start with class X extends Person and add one field and one method.", "In main: build each object with new, set its fields, then call the methods."],
    tests: [{ expect: "I am Asha\nAsha is studying CSE\nI am Dr. Kumar\nDr. Kumar teaches Java" }],
    requires: [
      { re: /class\s+Student\s+extends\s+Person/, msg: "Student should extend Person." },
      { re: /class\s+Faculty\s+extends\s+Person/, msg: "Faculty should extend Person." },
    ],
  },
  food: {
    id: "food", kind: "make", title: "Model the food app",
    task: <>Model part of the food app. Write a parent class (e.g. <code>Person</code> with a <code>name</code> and a method) and <strong>two</strong> child classes that <code>extend</code> it (e.g. <code>Customer</code>, <code>DeliveryPartner</code>), each with one field and one method of its own. In <code>main</code>, make one object of each child, set its fields, and call both its own method and the inherited one.</>,
    starter: `class Person {
    String name;

    // a method every person has
}

// class Customer extends Person { ... }

// class DeliveryPartner extends Person { ... }

public class Main {
    public static void main(String[] args) {
        // one Customer, one DeliveryPartner
    }
}`,
    solution: `class Person {
    String name;

    void introduce() {
        System.out.println("Hi, I am " + name);
    }
}

class Customer extends Person {
    String address;

    void placeOrder() {
        System.out.println(name + " ordered biryani to " + address);
    }
}

class DeliveryPartner extends Person {
    String vehicleNo;

    void pickUp() {
        System.out.println(name + " picked it up on " + vehicleNo);
    }
}

public class Main {
    public static void main(String[] args) {
        Customer c = new Customer();
        c.name = "Divya";
        c.address = "Anna Nagar";

        DeliveryPartner d = new DeliveryPartner();
        d.name = "Ravi";
        d.vehicleNo = "TN 01 AB 4321";

        c.introduce();
        c.placeOrder();
        d.introduce();
        d.pickUp();
    }
}`,
    hints: ["A child class: class Customer extends Person { String address; void placeOrder() { … } }", "The inherited method (e.g. introduce()) works on both children without being written again.", "Set name on each object too: it comes from Person."],
    requires: [
      { re: /class\s+(\w+)\s*\{[\s\S]*void\s+\w+\s*\(\s*\)[\s\S]*class\s+\w+\s+extends\s+\1\b[\s\S]*class\s+\w+\s+extends\s+\1\b/, msg: "Write a parent class with a method, then two classes that extend that same parent." },
      { re: /new\s+(\w+)\s*\(\s*\)[\s\S]*new\s+(?!\1\b)\w+\s*\(\s*\)/, msg: "Make one object of each child class (two different classes) with new." },
    ],
    tests: [{
      check: (out) => {
        const l = out.replace(/\r/g, "").split("\n").map((s) => s.trim()).filter(Boolean);
        if (l.length < 4) return "Call two methods on each object (its own and the inherited one): at least 4 lines.";
        if (/null/.test(out)) return "Something printed null: a field was never given a value.";
        return null;
      },
    }],
    success: "Story → classes → code. That is how real software gets designed.",
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Read the Story", kicker: "STEP 1 · NOUNS AND VERBS", title: "Objects hide in plain English",
    blocks: [
      <P>Before anyone writes code, someone describes the system in words. The trick: <strong>things</strong> (nouns) become classes, <strong>details of a thing</strong> become fields, <strong>actions</strong> (verbs) become methods. Mark every highlighted word:</P>,
      <StoryMarker />,
      <KeyIdea>Nouns that stand on their own (student, course) → <strong>classes</strong>. Nouns that describe one (name, title) → <strong>fields</strong>. Verbs → <strong>methods</strong>.</KeyIdea>,
    ],
  },
  {
    label: "Class Cards", kicker: "STEP 2 · GROUP THEM", title: "Build the class cards",
    blocks: [
      <P>Now give each field and method a home. Whatever two classes share is a clue:</P>,
      <ClassCards />,
      <KeyIdea>When two classes share the same members, that's a sign of a parent class waiting to be found. Modelling finds the pillars for you.</KeyIdea>,
    ],
  },
  {
    label: "Food App", kicker: "STEP 3 · YOUR TURN", title: "Model a food-delivery app",
    blocks: [
      <P>Less help this time. Read the story, then give each member its class:</P>,
      <FoodApp />,
      <P>Each of the four pillars shows up in a real food app. Which one is each?</P>,
      <SpotPillar />,
      <KeyIdea>Every app on your phone was modelled this way first: classes for the things, fields for their details, methods for their actions, pillars to keep it safe and tidy.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "STEP 4 · TO JAVA", title: "From cards to code",
    blocks: [
      <P>Your college cards, written out in Java:</P>,
      E.college,
      <P>Now the food app, with only a skeleton:</P>,
      E.food,
      <Note color={T.blue} icon="ℹ️">Real models also have numbers (fees, ratings, prices). Module 4 adds <code>int</code>, <code>double</code> and the other data types, so your fields can do maths.</Note>,
      <KeyIdea>You can now go from a story to a working set of classes. Module 3 done: the next modules give your objects real data, decisions and loops.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "\"A library member borrows a book.\" Which word is most likely a METHOD?", options: ["library", "member", "borrows", "book"], answer: 2, explain: "Verbs are actions, and actions become methods: borrow()." },
  { q: "In \"each book has a title and an ISBN\", title and ISBN are best modelled as…", options: ["Classes", "Fields of Book", "Methods of Book", "Objects"], answer: 1, explain: "They describe a book; they don't stand on their own. So they're fields of the Book class." },
  { q: "Student and Faculty both have name and phone. The cleanest design is…", options: ["Copy name and phone into both", "A Person parent with name and phone; Student and Faculty extend it", "Make Faculty extend Student", "Put everything in Main"], answer: 1, explain: "Shared members move up into a parent. Faculty extending Student would be wrong: a faculty member IS NOT a student." },
  { q: "\"pay() works differently for UPI, card and cash\" is an example of…", options: ["Encapsulation", "Abstraction", "Inheritance", "Polymorphism"], answer: 3, explain: "One call, pay(), with a different behaviour for each kind of payment object: polymorphism." },
];

export default function Unit3_3(props) {
  return (
    <LessonShell {...props} unitId="Unit3_3" crumb="MODULE 3 › UNIT 3.3" title="Model It"
      sections={sections} quiz={quiz}
      next={{ title: "Unit 3.T — Theory Corner", text: "The OOP questions from the question bank, with model answers written the way the exam expects. Then Module 4: data types." }} />
  );
}
