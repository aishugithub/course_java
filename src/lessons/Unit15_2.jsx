import { useState } from "react";
import LessonShell from "../kit/Lesson.jsx";
import { T, CODE_FONT } from "../kit/theme.js";
import { pill, pre, say, row, Table } from "../kit/lessonBits.jsx";
import { p, idea, note, term, Compare } from "../kit/traceBits.jsx";

// ── A traffic light made of three constants ──
const LIGHTS = [["RED", 30, "#d33"], ["GREEN", 25, "#2a9d4a"], ["YELLOW", 5, "#e0a800"]];
function TrafficLight() {
  const [i, setI] = useState(0);
  const [name, secs] = LIGHTS[i];
  return (
    <div style={{ ...row, alignItems: "center" }}>
      <div style={{ background: "#26303d", borderRadius: 14, padding: 10, display: "grid", gap: 8 }}>
        {[0, 2, 1].map((k) => <div key={k} style={{ width: 38, height: 38, borderRadius: "50%", background: k === i ? LIGHTS[k][2] : "#465261" }} />)}
      </div>
      <div style={{ flex: "1 1 260px" }}>
        <div style={term(false)}>{`light            ${name}
light.ordinal()  ${i}
light.seconds()  ${secs}
light == Light.RED   ${i === 0}`}</div>
        <button onClick={() => setI((i + 1) % 3)} style={{ ...pill(true, T.green), fontFamily: CODE_FONT }}>light = light.next()</button>
      </div>
    </div>
  );
}

const CUPS = `enum Size {
    SMALL(15), MEDIUM(20), LARGE(28);

    private final int price;

    Size(int price) {
        this.price = price;
    }

    int price() {
        return price;
    }
}

public class Main {
    public static void main(String[] args) {
        for (Size s : Size.values()) {
            System.out.println(s + " costs " + s.price());
        }

        Size mine = Size.LARGE;
        if (mine == Size.LARGE) {
            System.out.println("That is a lot of coffee");
        }
        int bill = 2 * mine.price() + Size.SMALL.price();
        System.out.println("Bill: " + bill);
    }
}`;

const TRACE = `enum Day { MON, TUE, WED, THU, FRI, SAT, SUN }

public class Main {
    static String plan(Day d) {
        return switch (d) {
            case SAT, SUN -> "sleep";
            case FRI -> "test";
            default -> "class";
        };
    }

    public static void main(String[] args) {
        Day d = Day.valueOf("WED");
        System.out.println(d + " " + d.ordinal());
        System.out.println(Day.values().length);
        System.out.println(plan(d) + " " + plan(Day.SUN));
        System.out.println(d.compareTo(Day.FRI) < 0);
        System.out.println(d == Day.values()[2]);
    }
}`;

const LEVEL_BUG = `import java.util.Scanner;

enum Level { LOW, MEDIUM, HIGH }

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Volume: ");
        String word = sc.next();
        Level level = Level.valueOf(word);
        System.out.println("Volume is " + level);
        if (level == Level.HIGH) {
            System.out.println("Think of the neighbours");
        }
    }
}`;

const LIGHT = `enum Light {
    RED(30), GREEN(25), YELLOW(5);

    private final int seconds;

    Light(int seconds) {
        this.seconds = seconds;
    }

    int seconds() {
        return seconds;
    }

    Light next() {
        return switch (this) {
            case RED -> GREEN;
            case GREEN -> YELLOW;
            case YELLOW -> RED;
        };
    }
}

public class Main {
    public static void main(String[] args) {
        Light now = Light.RED;
        int time = 0;
        for (int i = 1; i <= 5; i++) {
            System.out.println(time + "s " + now);
            time = time + now.seconds();
            now = now.next();
        }
        System.out.println("Then " + now);
    }
}`;
const LIGHT_START = LIGHT.replace(`        return switch (this) {
            case RED -> GREEN;
            case GREEN -> YELLOW;
            case YELLOW -> RED;
        };
`, `        return this;   // which light comes after this one?
`);

export const EXERCISES = {
  cups: {
    id: "cups", kind: "type", title: "Three sizes, each with a price",
    task: <><strong>The question:</strong> coffee comes in three sizes: SMALL for 15, MEDIUM for 20, LARGE for 28. Print the price list, then the bill for two large and one small. No other size may exist, and a typing mistake must not compile.</>,
    show: CUPS, typeLines: [1, 2, 6, 16, 17, 21], solution: CUPS,
    tests: [{ expect: "SMALL costs 15\nMEDIUM costs 20\nLARGE costs 28\nThat is a lot of coffee\nBill: 71" }],
    requires: [{ re: /enum\s+Size/, msg: "Size is an enum." }, { re: /Size\s*\.\s*values\s*\(\s*\)/, msg: "Loop over all sizes with Size.values()." }],
    hints: ["enum Size {  and then the constants, each with its price: SMALL(15), MEDIUM(20), LARGE(28);", "The constructor has no public before it: Size(int price) {", "Size.values() is an array of all three."],
  },
  dayTrace: {
    id: "dayTrace", kind: "predict", title: "Predict: a week of constants",
    task: <><strong>The question:</strong> the program finds WED by its name and asks for its place, its plan and its neighbours. What are the five lines?</>,
    code: TRACE, solution: "WED 2\n7\nclass sleep\ntrue\ntrue",
    hints: ["ordinal() starts to count at 0, so MON is 0.", "The arrow switch picks one case. default takes all the days that aren't named.", "compareTo follows the order in which the constants are written: WED comes before FRI."],
  },
  fixLevel: {
    id: "fixLevel", kind: "fix", title: "Bug: high is not HIGH",
    task: <><strong>The question:</strong> the user types a volume: low, medium or high, in small letters. The program should print <code>Volume is HIGH</code>. But <code>valueOf</code> wants the exact name and throws IllegalArgumentException. When you run it, type <code>high</code>.</>,
    starter: LEVEL_BUG, solution: LEVEL_BUG.replace("Level.valueOf(word)", "Level.valueOf(word.toUpperCase())"),
    tests: [
      { inputs: ["high"], expect: "Volume: high\nVolume is HIGH\nThink of the neighbours" },
      { inputs: ["Low"], expect: "Volume: Low\nVolume is LOW", hidden: true, why: "The user may type Low, low or LOW." },
    ],
    requires: [{ re: /enum\s+Level\s*\{\s*LOW\s*,\s*MEDIUM\s*,\s*HIGH/, msg: "Keep the constants in capital letters. That is the custom." }],
    hints: ["Change the user's word, not the enum.", "Level.valueOf(word.toUpperCase())"],
  },
  light: {
    id: "light", kind: "make", title: "Make: a traffic light that knows what comes next",
    task: <><strong>The question:</strong> which light comes after this one? RED is followed by GREEN, GREEN by YELLOW, YELLOW by RED again. Write the method <code>next()</code> inside the enum. main then shows when each light goes on.</>,
    starter: LIGHT_START, solution: LIGHT,
    tests: [{ expect: "0s RED\n30s GREEN\n55s YELLOW\n60s RED\n90s GREEN\nThen YELLOW" }],
    hints: ["Inside the enum, this is the light that was asked.", "return switch (this) { case RED -> GREEN; ... };", "Don't forget the ; after the closing } of the switch: it's the end of the return line."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "\"LRAGE\" COMPILES", title: "When a String allows too much",
    blocks: [
      p("A coffee is small, medium or large. How do you store that? Three attempts:"),
      <Compare options={[
        { label: "a String", err: true, code: `String size = "Lrage";
if (size.equals("Large")) { ... }`, out: "no error, no coffee", say: "Any text will do for Java, mistakes included. Nobody warns you." },
        { label: "a number", err: true, code: `int size = 7;      // 1 small, 2 medium, 3 large`, out: "no error either", say: "What is size 7? And who remembers what 2 meant?" },
        { label: "an enum", code: `enum Size { SMALL, MEDIUM, LARGE }

Size size = Size.LARGE;
size = Size.LRAGE;`, out: "error: LRAGE cannot be resolved", say: "Only three values exist. The compiler finds the mistake while you type." },
      ]} />,
      p("**enum** is short for enumeration, a list of names. Days, months, directions, card suits, order states: whenever you can write down **all** the values, use an enum."),
      idea("An enum is a type with a fixed list of values. By custom they are written in CAPITALS."),
    ],
  },
  {
    label: "What You Get", kicker: "VALUES, VALUEOF, ORDINAL", title: "Loops, comparisons and switch",
    blocks: [
      p("Every enum comes with a few tools of its own:"),
      <Table head={["Call", "Result", "Meaning"]} rows={[
        ["Size.values()", "[SMALL, MEDIUM, LARGE]", "an array of all constants, for a loop"],
        ["Size.valueOf(\"LARGE\")", "LARGE", "from text to constant; the name must fit exactly"],
        ["s.name()", "\"LARGE\"", "from constant to text"],
        ["s.ordinal()", "2", "its place in the list, counted from 0"],
        ["s == Size.LARGE", "true", "== is right here: each constant exists only once"],
      ]} />,
      p("Enums and `switch` are good friends. Modern Java has a shorter switch with an **arrow**. It needs no `break`, and it can give a value back:"),
      <Compare options={[
        { label: "the switch you know", code: `String plan;
switch (day) {
    case SAT:
    case SUN:
        plan = "sleep";
        break;
    default:
        plan = "class";
}`, say: "Forget one break, and it falls through into the next case (Lesson 6.2)." },
        { label: "with arrows (since Java 14)", code: `String plan = switch (day) {
    case SAT, SUN -> "sleep";
    default -> "class";
};`, say: "Each arrow does one thing and stops. The whole switch is a value, so a `;` ends the line." },
      ]} />,
      idea("`values()` for loops, `==` for comparing, and the arrow switch for a decision."),
    ],
  },
  {
    label: "With Data", kicker: "AN ENUM IS A CLASS", title: "Constants that carry something",
    blocks: [
      p("In Java an enum is a real class, and each constant is one object of it. So a constant can have fields, a constructor and methods:"),
      <div style={pre}>{`enum Light {
    RED(30), GREEN(25), YELLOW(5);      // three objects, made once

    private final int seconds;

    Light(int seconds) {                // called for each constant
        this.seconds = seconds;
    }

    int seconds() { return seconds; }
    Light next() { ... }
}`}</div>,
      <TrafficLight />,
      note("🔒", T.purple, "Nobody can write `new Light(99)`. The constructor of an enum is always private, so there will never be a fourth light."),
      idea("Put the data that belongs to a constant into the constant: `LARGE(28)`. Then you need no if-chain to look up a price."),
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Cups, days and lights",
    blocks: [
      p("Sell coffee in three sizes, trace a week, forgive small letters, and run a traffic light."),
      E.cups,
      E.dayTrace,
      E.fixLevel,
      E.light,
      idea("Next, Lesson 15.3: a whole class in one line."),
    ],
  },
];

const quiz = [
  { q: "When is an enum the right choice?", options: ["When you know all the possible values", "When the values are numbers", "When there are more than 100 values", "When the user may add new values"], answer: 0, explain: "Days, sizes, directions: a fixed list that you can write down." },
  { q: "enum Dir { NORTH, EAST, SOUTH, WEST }. What is Dir.SOUTH.ordinal()?", options: ["3", "\"SOUTH\"", "2", "1"], answer: 2, explain: "Counting starts at 0: NORTH 0, EAST 1, SOUTH 2." },
  { q: "How do you compare two enum values?", options: ["Only with equals", "With compareTo and a cast", "You can't", "With =="], answer: 3, explain: "Each constant is a single object, so == is safe, even with null." },
  { q: "What does Size.valueOf(\"large\") do if the constant is LARGE?", options: ["Gives LARGE", "Throws IllegalArgumentException", "Gives null", "Adds a new constant"], answer: 1, explain: "The name must match exactly. Use toUpperCase() on what the user types." },
];

export default function Unit15_2(props) {
  return (
    <LessonShell {...props} unitId="Unit15_2" crumb="MODULE 15 › LESSON 15.2" title="Only These Values: Enums"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 15.3: A Class in One Line, Records", text: "Constructor, getters, equals, hashCode and toString. You write none of them." }} />
  );
}
