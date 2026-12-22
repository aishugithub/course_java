// ── Lab "Build it up": the small programs before "Code it" (content) ──
// Design: CLAUDE.md, "Lab "Build it up" and the theory behind the lab" (Aishu 2026-12-22).
// The page part is LabBuildUp.jsx. Each experiment gets 3 or 4 small programs;
// each teaches ONE idea the full lab program needs. A program is an idea card
// (2-5 sentences and a tiny example) and a half-filled TYPE IT exercise
// (kit/CodeExercise.jsx, CLAUDE.md TYPE IT rules: the task starts with
// "The question:", typeLines blanks the key lines plus one rotating standard
// line, the starter fails and the solution passes). "Code it" stays locked for
// a student until every one of them has passed (LabPage.jsx). Run is a plain
// console; only Check feeds tests[].inputs.
//
//   BUILD_UP[unitId] = [{ idea: { title, text[], example, lesson? }, spec }]
//   spec ids are b1, b2, ...: the program's id in the student's saved programs
//   (unit LabExpN, beside the full program's p1, p2).
//   idea.lesson: { unitId, label }: the lesson that teaches the idea in full;
//   idea.lessons: [{ unitId, label }, ...] when it takes more than one.
//
// Rotating standard line, by program within an experiment:
//   b1 public class Main {  ·  b2 public static void main(...) {  ·  b3 a println line  ·  b4 a closing }
// Checks: labSelfTest() runs these too (every solution passes, every starter fails).

const lines = (...l) => l.join("\n");
const need = (re, msg) => ({ re, msg });
const Q = ({ children }) => <><strong>The question:</strong> {children}</>;

// ─────────────────────────────────────────────────────────────────────────
// Exp 1: Decimal to Fraction
// ─────────────────────────────────────────────────────────────────────────
const E1_DIGITS = `import java.math.BigDecimal;

public class Main {
    public static void main(String[] args) {
        double d = 0.1 + 0.2;
        System.out.println("double: 0.1 + 0.2 = " + d);
        BigDecimal b = new BigDecimal("0.1").add(new BigDecimal("0.2"));
        System.out.println("BigDecimal: 0.1 + 0.2 = " + b);
        BigDecimal value = new BigDecimal("3.125");
        int n = value.scale();
        long top = value.movePointRight(n).longValueExact();
        long bottom = (long) Math.pow(10, n);
        System.out.println(value + " has " + n + " digits after the point");
        System.out.println(value + " = " + top + "/" + bottom);
    }
}`;

const E1_GCD = `import java.util.Scanner;

public class Main {
    static long gcd(long a, long b) {
        if (b == 0) {
            return a;
        }
        return gcd(b, a % b);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Numerator: ");
        long top = sc.nextLong();
        System.out.print("Denominator: ");
        long bottom = sc.nextLong();
        long g = gcd(top, bottom);
        System.out.println("GCD = " + g);
        System.out.println("Lowest terms: " + top / g + "/" + bottom / g);
    }
}`;

const E1_LOOP = `import java.math.BigDecimal;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (true) {
            System.out.print("Enter a number (q to quit): ");
            String text = sc.next();
            if (text.equalsIgnoreCase("q")) {
                break;
            }
            try {
                BigDecimal value = new BigDecimal(text);
                System.out.println("Digits after the point: " + value.scale());
            } catch (NumberFormatException e) {
                System.out.println("Invalid number, try again.");
            }
        }
        System.out.println("Bye");
    }
}`;

const E1_MIXED = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Numerator: ");
        long top = sc.nextLong();
        System.out.print("Denominator: ");
        long bottom = sc.nextLong();
        if (Math.abs(top) > bottom && bottom != 1) {
            long whole = top / bottom;
            long rest = Math.abs(top % bottom);
            System.out.println("Mixed fraction = " + whole + " " + rest + "/" + bottom);
        } else {
            System.out.println("Not top-heavy: " + top + "/" + bottom);
        }
    }
}`;

// ─────────────────────────────────────────────────────────────────────────
// Exp 2: Stack: Push and Pop
// ─────────────────────────────────────────────────────────────────────────
const E2_PUSH = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] data = new int[3];
        int top = -1;
        System.out.print("How many values? ");
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.print("Value: ");
            int v = sc.nextInt();
            if (top == data.length - 1) {
                System.out.println("Stack Overflow! Cannot push " + v);
            } else {
                top = top + 1;
                data[top] = v;
                System.out.println(v + " pushed, top is now " + top);
            }
        }
    }
}`;

const E2_POP = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] data = {10, 20, 30};
        int top = 2;
        System.out.print("How many pops? ");
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            if (top == -1) {
                System.out.println("Stack Underflow! The stack is empty");
            } else {
                System.out.println(data[top] + " popped from the stack");
                top = top - 1;
            }
        }
        System.out.println("top is now " + top);
    }
}`;

const E2_SHOW = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] data = new int[5];
        int top = -1;
        System.out.print("How many values (up to 5)? ");
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.print("Value: ");
            top = top + 1;
            data[top] = sc.nextInt();
        }
        if (top == -1) {
            System.out.println("Stack is empty");
        } else {
            System.out.print("Stack (top to bottom): ");
            for (int i = top; i >= 0; i--) {
                System.out.print(data[i] + " ");
            }
            System.out.println();
        }
    }
}`;

// ─────────────────────────────────────────────────────────────────────────
// Exp 3: IntegerList: sort, max, min, sum, avg
// ─────────────────────────────────────────────────────────────────────────
const READ_LIST = `        Scanner sc = new Scanner(System.in);
        ArrayList<Integer> list = new ArrayList<>();
        System.out.print("How many numbers? ");
        int n = sc.nextInt();
        System.out.print("Enter " + n + " numbers: ");
        for (int i = 0; i < n; i++) {
            list.add(sc.nextInt());
        }`;

const E3_LIST = `import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
${READ_LIST}
        System.out.println("List: " + list);
        System.out.println("Size: " + list.size());
        int first = list.get(0);
        System.out.println("First: " + first);
        list.set(0, first * 10);
        System.out.println("After set: " + list);
    }
}`;

const E3_SORT = `import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
${READ_LIST}
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (list.get(j) > list.get(j + 1)) {
                    int temp = list.get(j);
                    list.set(j, list.get(j + 1));
                    list.set(j + 1, temp);
                }
            }
            System.out.println("After pass " + (i + 1) + ": " + list);
        }
        System.out.println("Sorted: " + list);
    }
}`;

const E3_STATS = `import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
${READ_LIST}
        int max = list.get(0);
        int min = list.get(0);
        int sum = 0;
        for (int x : list) {
            if (x > max) {
                max = x;
            }
            if (x < min) {
                min = x;
            }
            sum = sum + x;
        }
        double avg = (double) sum / list.size();
        System.out.println("Maximum: " + max);
        System.out.println("Minimum: " + min);
        System.out.println("Sum: " + sum);
        System.out.printf("Average: %.2f%n", avg);
    }
}`;

// ─────────────────────────────────────────────────────────────────────────
// Exp 4: Cricket Player: toString and equals (theory: Lesson 10.7)
// ─────────────────────────────────────────────────────────────────────────
const E4_TOSTRING = `class Player {
    private String name;
    private int runs;

    Player(String name, int runs) {
        this.name = name;
        this.runs = runs;
    }

    @Override
    public String toString() {
        return name + ", Runs " + runs;
    }
}

public class Main {
    public static void main(String[] args) {
        Player p = new Player("Arjun Kumar", 5420);
        Player q = new Player("Vikram Rao", 7815);
        System.out.println(p);
        System.out.println("Player 2: " + q);
    }
}`;

const E4_EQUALS = `class Player {
    private String name;
    private int runs;

    Player(String name, int runs) {
        this.name = name;
        this.runs = runs;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) {
            return true;
        }
        if (obj == null || getClass() != obj.getClass()) {
            return false;
        }
        Player other = (Player) obj;
        return runs == other.runs && name.equals(other.name);
    }
}

public class Main {
    public static void main(String[] args) {
        Player p1 = new Player("Arjun", 5420);
        Player p2 = new Player("Arjun", 5420);
        Player p3 = new Player("Arjun", 100);
        System.out.println("p1 == p2: " + (p1 == p2));
        System.out.println("p1.equals(p2): " + p1.equals(p2));
        System.out.println("p1.equals(p3): " + p1.equals(p3));
        System.out.println("p1.equals(null): " + p1.equals(null));
        System.out.println("p1.equals(a String): " + p1.equals("Arjun"));
    }
}`;

const E4_HASH = `import java.util.HashSet;

class Player {
    private String name;
    private int runs;

    Player(String name, int runs) {
        this.name = name;
        this.runs = runs;
    }

    @Override
    public boolean equals(Object obj) {
        if (obj == null || getClass() != obj.getClass()) {
            return false;
        }
        Player other = (Player) obj;
        return runs == other.runs && name.equals(other.name);
    }

    @Override
    public int hashCode() {
        return name.hashCode() + runs;
    }
}

public class Main {
    public static void main(String[] args) {
        Player p1 = new Player("Arjun", 5420);
        Player p2 = new Player("Arjun", 5420);
        System.out.println("Same hash code: " + (p1.hashCode() == p2.hashCode()));
        HashSet<Player> squad = new HashSet<>();
        squad.add(p1);
        squad.add(p2);
        System.out.println("Players in the squad: " + squad.size());
        Object o = p1;
        System.out.println("Class: " + o.getClass().getName());
    }
}`;

export const BUILD_UP = {
  LabExp1: [
    {
      idea: {
        title: "Exact decimals: BigDecimal, scale and movePointRight",
        text: [
          "A double keeps a number in binary, and most decimals (0.1, 0.2) have no exact binary form, so 0.1 + 0.2 prints 0.30000000000000004.",
          "A BigDecimal keeps the decimal digits exactly as they were typed. Make one from text: new BigDecimal(\"3.125\").",
          "scale() is the number of digits after the point. movePointRight(n) moves the point n places to the right, and longValueExact() turns the result into a long.",
          "So a decimal with n digits after the point is a fraction over 10 to the power n: 3.125 = 3125/1000.",
        ],
        example: lines(
          "BigDecimal v = new BigDecimal(\"0.75\");",
          "v.scale()             // 2",
          "v.movePointRight(2)   // 75, so 0.75 = 75/100"),
        lessons: [{ unitId: "UnitTK_4", label: "Lesson TK.4 (BigDecimal and BigInteger)" }, { unitId: "UnitTK_3", label: "Lesson TK.3 (the Math class)" }],
      },
      spec: {
        id: "b1", kind: "type", title: "3.125 is 3125/1000",
        task: <><Q>show why the lab uses BigDecimal and not double, then turn 3.125 into a fraction over 1000: count its digits after the point, move the point that many places, and build the bottom as 10 to the power of that count.</Q> Once it passes, put 0.75 in place of 3.125 and run it again.</>,
        show: E1_DIGITS, typeLines: [3, 9, 10, 11, 12], solution: E1_DIGITS,
        tests: [{ expect: lines(
          "double: 0.1 + 0.2 = 0.30000000000000004",
          "BigDecimal: 0.1 + 0.2 = 0.3",
          "3.125 has 3 digits after the point",
          "3.125 = 3125/1000") }],
        requires: [
          need(/\.scale\s*\(\s*\)/, "Use value.scale() to count the digits after the point."),
          need(/\.movePointRight\s*\(/, "Use value.movePointRight(n) to move the point."),
        ],
        hints: [
          "Line 3 is the class line: public class Main {",
          "int n = value.scale();  then  long top = value.movePointRight(n).longValueExact();",
          "Math.pow gives a double, so cast it: long bottom = (long) Math.pow(10, n);",
        ],
      },
    },
    {
      idea: {
        title: "GCD the recursive way",
        text: [
          "A method may call itself: that is recursion. Euclid's rule says it directly: gcd(a, 0) = a, and otherwise gcd(a, b) = gcd(b, a % b).",
          "Every call works on a smaller pair, and the call with b = 0 gives the answer back, so the calls always end.",
          "Dividing the top and the bottom of a fraction by their GCD gives its lowest terms: 3125/1000 = 25/8.",
        ],
        example: lines(
          "gcd(3125, 1000)",
          "  = gcd(1000, 125)   // 3125 % 1000 = 125",
          "  = gcd(125, 0)      // 1000 % 125 = 0",
          "  = 125              // b is 0: the answer is a"),
        lesson: { unitId: "UnitCT1_2", label: "Lesson CT 1.2 (Euclid's loop, and the same GCD written recursively)" },
      },
      spec: {
        id: "b2", kind: "type", title: "Euclid's GCD, calling itself",
        task: <><Q>read a fraction's top and bottom, find their GCD with a method <code>gcd</code> that calls itself (Euclid's rule), and print the fraction in lowest terms.</Q> When you run it, type <code>3125</code> and then <code>1000</code>: the answer is 25/8. Try <code>75</code> and <code>100</code> too.</>,
        show: E1_GCD, typeLines: [5, 6, 8, 11, 17], solution: E1_GCD,
        tests: [
          { inputs: ["3125", "1000"], expect: lines("Numerator: 3125", "Denominator: 1000", "GCD = 125", "Lowest terms: 25/8") },
          { hidden: true, inputs: ["75", "100"], expect: lines("Numerator: 75", "Denominator: 100", "GCD = 25", "Lowest terms: 3/4"), why: "gcd must work for any pair, not only 3125 and 1000." },
        ],
        requires: [need(/return\s+gcd\s*\(/, "gcd should call itself: return gcd(b, a % b);")],
        hints: [
          "Line 11 is the main method line: public static void main(String[] args) {",
          "When b is 0 the answer is a:  if (b == 0) {  then  return a;",
          "Otherwise call gcd again with the smaller pair:  return gcd(b, a % b);",
        ],
      },
    },
    {
      idea: {
        title: "Keep asking until q: next, equalsIgnoreCase, NumberFormatException",
        text: [
          "sc.next() reads the next word as a String, so q and 3.125 both arrive as text, and the program decides what to do with it.",
          "text.equalsIgnoreCase(\"q\") is true for q and for Q. Compare Strings with equals or equalsIgnoreCase, never with ==.",
          "new BigDecimal(\"abc\") cannot make a number, so Java throws a NumberFormatException. A try ... catch catches it: the program prints a message and the loop goes on instead of crashing.",
        ],
        example: lines(
          "try {",
          "    BigDecimal v = new BigDecimal(\"abc\");",
          "} catch (NumberFormatException e) {",
          "    System.out.println(\"Invalid number\");",
          "}"),
        lessons: [{ unitId: "UnitTK_2", label: "Lesson TK.2 (String methods)" }, { unitId: "UnitTK_1", label: "Lesson TK.1 (wrapper classes and parsing)" }],
      },
      spec: {
        id: "b3", kind: "type", title: "Ask again and again, until q",
        task: <><Q>keep asking for a number until the user types q (or Q); for each number print how many digits it has after the point, and for text that is not a number print <code>Invalid number, try again.</code> instead of crashing.</Q> When you run it, type <code>3.125</code>, <code>abc</code>, <code>0.5</code> and <code>q</code>, one at a time.</>,
        show: E1_LOOP, typeLines: [9, 10, 13, 16, 17], solution: E1_LOOP,
        tests: [
          {
            inputs: ["3.125", "abc", "0.5", "q"],
            expect: lines(
              "Enter a number (q to quit): 3.125", "Digits after the point: 3",
              "Enter a number (q to quit): abc", "Invalid number, try again.",
              "Enter a number (q to quit): 0.5", "Digits after the point: 1",
              "Enter a number (q to quit): q", "Bye"),
          },
          {
            hidden: true, inputs: ["7", "x1", "Q"],
            expect: lines(
              "Enter a number (q to quit): 7", "Digits after the point: 0",
              "Enter a number (q to quit): x1", "Invalid number, try again.",
              "Enter a number (q to quit): Q", "Bye"),
            why: "A capital Q must stop the loop too: use equalsIgnoreCase.",
          },
        ],
        requires: [
          need(/equalsIgnoreCase\s*\(/, "Use text.equalsIgnoreCase(\"q\") so q and Q both stop."),
          need(/catch\s*\(\s*NumberFormatException/, "Catch the NumberFormatException that new BigDecimal(\"abc\") throws."),
        ],
        hints: [
          "String text = sc.next();  reads one word.",
          "if (text.equalsIgnoreCase(\"q\")) {  is true for q and Q.",
          "try {  goes before new BigDecimal(text), and  } catch (NumberFormatException e) {  after the print.",
        ],
      },
    },
    {
      idea: {
        title: "Mixed fractions with negative numbers: /, % and Math.abs",
        text: [
          "25/8 is top-heavy: the top is bigger than the bottom. As a mixed fraction it is 3 1/8: the whole part is 25 / 8 = 3 (whole-number division drops the rest) and the rest is 25 % 8 = 1.",
          "With a negative top, Java gives -25 / 8 = -3 and -25 % 8 = -1: the remainder keeps the sign of the top. We want -3 1/8, so the rest is Math.abs(-25 % 8) = 1.",
          "Math.abs also decides whether it is top-heavy at all: Math.abs(-25) > 8.",
        ],
        example: lines(
          "-25 / 8             // -3",
          "-25 % 8             // -1",
          "Math.abs(-25 % 8)   // 1, so -25/8 = -3 1/8"),
        lessons: [{ unitId: "UnitTK_3", label: "Lesson TK.3 (the Math class)" }, { unitId: "Unit5_1", label: "Lesson 5.1 (/ and %)" }],
      },
      spec: {
        id: "b4", kind: "type", title: "Top-heavy? Make it a mixed fraction",
        task: <><Q>read a fraction's top and bottom; if it is top-heavy (the top, without its sign, is bigger than the bottom, and the bottom is not 1), print it as a mixed fraction. It must work for a negative top too: -25/8 is -3 1/8.</Q> When you run it, type <code>-25</code> and then <code>8</code>; try <code>3</code> and <code>4</code> too.</>,
        show: E1_MIXED, typeLines: [10, 11, 12, 17], solution: E1_MIXED,
        tests: [
          { inputs: ["-25", "8"], expect: lines("Numerator: -25", "Denominator: 8", "Mixed fraction = -3 1/8") },
          { hidden: true, inputs: ["7", "2"], expect: lines("Numerator: 7", "Denominator: 2", "Mixed fraction = 3 1/2"), why: "A positive top-heavy fraction: 7/2 = 3 1/2." },
          { hidden: true, inputs: ["3", "4"], expect: lines("Numerator: 3", "Denominator: 4", "Not top-heavy: 3/4"), why: "3/4 is not top-heavy, so it stays as it is." },
        ],
        requires: [need(/Math\s*\.\s*abs\s*\(\s*top\s*%/, "The rest is Math.abs(top % bottom), so it has no minus sign.")],
        hints: [
          "if (Math.abs(top) > bottom && bottom != 1) {",
          "long whole = top / bottom;  and  long rest = Math.abs(top % bottom);",
          "Line 17 closes the main method: a } indented by 4 spaces.",
        ],
      },
    },
  ],

  LabExp2: [
    {
      idea: {
        title: "Push: an array and a top index",
        text: [
          "A stack here is an int array and one int, top: the index of the top element. An empty stack has top = -1.",
          "To push: move top up by one, then store the value there: data[top] = value.",
          "When top is already data.length - 1 the array is full, and one more push is an overflow: say so and change nothing.",
        ],
        example: lines(
          "capacity 3: push 10, 20, 30, 40",
          "top: -1, then 0, 1, 2",
          "40: Stack Overflow, top stays 2"),
        lesson: { unitId: "Unit7_1", label: "Lesson 7.1 (arrays)" },
      },
      spec: {
        id: "b1", kind: "type", title: "Push until it overflows",
        task: <><Q>push the values the user types onto a stack that holds 3 numbers, printing top after each push, and print <code>Stack Overflow! Cannot push</code> and the value when the stack is full.</Q> When you run it, type <code>4</code>, then <code>10</code>, <code>20</code>, <code>30</code>, <code>40</code>.</>,
        show: E2_PUSH, typeLines: [3, 7, 13, 16, 17], solution: E2_PUSH,
        tests: [
          {
            inputs: ["4", "10", "20", "30", "40"],
            expect: lines("How many values? 4",
              "Value: 10", "10 pushed, top is now 0", "Value: 20", "20 pushed, top is now 1",
              "Value: 30", "30 pushed, top is now 2", "Value: 40", "Stack Overflow! Cannot push 40"),
          },
          {
            hidden: true, inputs: ["5", "1", "2", "3", "4", "5"],
            expect: lines("How many values? 5",
              "Value: 1", "1 pushed, top is now 0", "Value: 2", "2 pushed, top is now 1", "Value: 3", "3 pushed, top is now 2",
              "Value: 4", "Stack Overflow! Cannot push 4", "Value: 5", "Stack Overflow! Cannot push 5"),
            why: "Once the stack is full, every further push overflows and top stays at 2.",
          },
        ],
        requires: [need(/data\s*\[\s*top\s*\]\s*=/, "Store the value at data[top].")],
        hints: [
          "Line 3 is the class line: public class Main {",
          "Empty: int top = -1;   Full: if (top == data.length - 1) {",
          "Push moves top first, then stores:  top = top + 1;  then  data[top] = v;",
        ],
      },
    },
    {
      idea: {
        title: "Pop: read the top, then move top down",
        text: [
          "Pop is push backwards: first read data[top], then move top down by one.",
          "The number stays in the array, but it is no longer in the stack: top says where the stack ends.",
          "When top is -1 the stack is empty, and a pop is an underflow: say so and change nothing.",
        ],
        example: lines(
          "data = {10, 20, 30}, top = 2",
          "pop: 30, top = 1",
          "pop: 20, top = 0",
          "pop: 10, top = -1",
          "pop: Stack Underflow"),
      },
      spec: {
        id: "b2", kind: "type", title: "Pop until it underflows",
        task: <><Q>a stack already holds 10, 20 and 30 (30 on top); pop as many times as the user asks, printing each popped value, and print <code>Stack Underflow! The stack is empty</code> when nothing is left.</Q> When you run it, type <code>4</code>.</>,
        show: E2_POP, typeLines: [4, 7, 11, 14, 15], solution: E2_POP,
        tests: [
          {
            inputs: ["4"],
            expect: lines("How many pops? 4", "30 popped from the stack", "20 popped from the stack", "10 popped from the stack",
              "Stack Underflow! The stack is empty", "top is now -1"),
          },
          {
            hidden: true, inputs: ["2"],
            expect: lines("How many pops? 2", "30 popped from the stack", "20 popped from the stack", "top is now 0"),
            why: "Two pops take 30 and 20 and leave top at 0.",
          },
        ],
        hints: [
          "Line 4 is the main method line: public static void main(String[] args) {",
          "Empty means  if (top == -1) {",
          "Print data[top] first, then  top = top - 1;",
        ],
      },
    },
    {
      idea: {
        title: "Display: from the top down to 0",
        text: [
          "Display walks the stack from the top down: start at i = top and count down to 0, so the value pushed last comes first.",
          "Only data[0] to data[top] are in the stack; anything above top is old data and is not shown.",
          "If top is -1 there is nothing to show: print Stack is empty.",
        ],
        example: lines(
          "pushed 10, 20, 30: top = 2",
          "for (int i = top; i >= 0; i--)",
          "prints 30 20 10"),
      },
      spec: {
        id: "b3", kind: "type", title: "Show the stack, top first",
        task: <><Q>push the values the user types, then print the stack from the top down to the bottom, or <code>Stack is empty</code> when nothing was pushed.</Q> When you run it, type <code>3</code>, then <code>10</code>, <code>20</code>, <code>30</code>. Run it again and type <code>0</code>.</>,
        show: E2_SHOW, typeLines: [12, 15, 16, 19, 20], solution: E2_SHOW,
        tests: [
          { inputs: ["3", "10", "20", "30"], expect: lines("How many values (up to 5)? 3", "Value: 10", "Value: 20", "Value: 30", "Stack (top to bottom): 30 20 10") },
          { hidden: true, inputs: ["0"], expect: lines("How many values (up to 5)? 0", "Stack is empty"), why: "Nothing pushed: top is still -1." },
          { hidden: true, inputs: ["5", "1", "2", "3", "4", "5"], expect: lines("How many values (up to 5)? 5", "Value: 1", "Value: 2", "Value: 3", "Value: 4", "Value: 5", "Stack (top to bottom): 5 4 3 2 1"), why: "Count down from top to 0." },
        ],
        hints: [
          "if (top == -1) {  then  System.out.println(\"Stack is empty\");",
          "Count down:  for (int i = top; i >= 0; i--) {",
          "Inside the loop:  System.out.print(data[i] + \" \");",
        ],
      },
    },
  ],

  LabExp3: [
    {
      idea: {
        title: "ArrayList<Integer>, and why not int",
        text: [
          "An array has a fixed size; an ArrayList grows as you add to it. add(v) puts v at the end, get(i) reads element i, set(i, v) changes it, size() counts them. Printing the list shows [45, 12, 78].",
          "An ArrayList holds objects only, so a list of whole numbers is ArrayList<Integer>, not ArrayList<int>. Integer is the wrapper class around an int (Double wraps a double, and so on).",
          "Java wraps and unwraps for you (autoboxing): list.add(45) stores an Integer, and int x = list.get(0) gives an int back.",
        ],
        example: lines(
          "ArrayList<Integer> list = new ArrayList<>();",
          "list.add(45);         // [45]",
          "int x = list.get(0);  // 45"),
        lessons: [{ unitId: "UnitTK_5", label: "Lesson TK.5 (ArrayList)" }, { unitId: "UnitTK_1", label: "Lesson TK.1 (wrapper classes)" }],
      },
      spec: {
        id: "b1", kind: "type", title: "A list that grows",
        task: <><Q>read n numbers into an ArrayList, print the list and its size, read its first element, then change that element to ten times itself and print the list again.</Q> When you run it, type <code>4</code>, then <code>45 12 78 34</code> on one line.</>,
        show: E3_LIST, typeLines: [4, 7, 12, 16, 18], solution: E3_LIST,
        tests: [
          {
            inputs: ["4", "45 12 78 34"],
            expect: lines("How many numbers? 4", "Enter 4 numbers: 45 12 78 34", "List: [45, 12, 78, 34]", "Size: 4", "First: 45", "After set: [450, 12, 78, 34]"),
          },
          {
            hidden: true, inputs: ["2", "-3 7"],
            expect: lines("How many numbers? 2", "Enter 2 numbers: -3 7", "List: [-3, 7]", "Size: 2", "First: -3", "After set: [-30, 7]"),
            why: "Read the numbers the user types, not fixed ones.",
          },
        ],
        requires: [need(/ArrayList\s*<\s*Integer\s*>/, "The list is an ArrayList<Integer>.")],
        hints: [
          "Line 4 is the class line: public class Main {",
          "ArrayList<Integer> list = new ArrayList<>();  and  list.add(sc.nextInt());",
          "int first = list.get(0);  then  list.set(0, first * 10);",
        ],
      },
    },
    {
      idea: {
        title: "Bubble sort with get and set",
        text: [
          "Bubble sort compares neighbours: if element j is bigger than element j + 1, swap them. One pass carries the biggest number to the end, like a bubble rising.",
          "n - 1 passes sort n numbers, and each pass can stop one place earlier than the last (j < n - i - 1).",
          "With an ArrayList you read with get(j) and write with set(j, v). A swap needs a temp variable: temp = a; a = b; b = temp.",
        ],
        example: lines(
          "[45, 12, 78, 9]",
          "pass 1: [12, 45, 9, 78]",
          "pass 2: [12, 9, 45, 78]",
          "pass 3: [9, 12, 45, 78]"),
        lessons: [{ unitId: "Unit7_3", label: "Lesson 7.3 (bubble sort)" }, { unitId: "UnitTK_5", label: "Lesson TK.5 (ArrayList)" }],
      },
      spec: {
        id: "b2", kind: "type", title: "Bubble sort, pass by pass",
        task: <><Q>read n numbers into an ArrayList and sort them smallest first with bubble sort written yourself (compare neighbours, swap with get and set), printing the list after every pass.</Q> When you run it, type <code>4</code>, then <code>45 12 78 9</code>.</>,
        show: E3_SORT, typeLines: [5, 16, 17, 18, 19], solution: E3_SORT,
        tests: [
          {
            inputs: ["4", "45 12 78 9"],
            expect: lines("How many numbers? 4", "Enter 4 numbers: 45 12 78 9",
              "After pass 1: [12, 45, 9, 78]", "After pass 2: [12, 9, 45, 78]", "After pass 3: [9, 12, 45, 78]", "Sorted: [9, 12, 45, 78]"),
          },
          {
            hidden: true, inputs: ["3", "-1 5 -7"],
            expect: lines("How many numbers? 3", "Enter 3 numbers: -1 5 -7", "After pass 1: [-1, -7, 5]", "After pass 2: [-7, -1, 5]", "Sorted: [-7, -1, 5]"),
            why: "Negative numbers sort the same way.",
          },
        ],
        forbids: [need(/Collections\s*\.\s*sort|\.sort\s*\(|Arrays\s*\.\s*sort/, "Write the bubble sort yourself: no Collections.sort or Arrays.sort.")],
        hints: [
          "Line 5 is the main method line: public static void main(String[] args) {",
          "Compare neighbours:  if (list.get(j) > list.get(j + 1)) {",
          "Swap in three lines:  int temp = list.get(j);  list.set(j, list.get(j + 1));  list.set(j + 1, temp);",
        ],
      },
    },
    {
      idea: {
        title: "Max, min, sum and average with for-each",
        text: [
          "for (int x : list) visits every element in turn (for-each): no index needed.",
          "Start max and min at the first element, not at 0, or a list of negative numbers would give a wrong max.",
          "sum / size with two ints drops the decimals: 79 / 2 is 39. Cast first: (double) sum / list.size() is 39.5. printf with %.2f prints it with 2 decimals.",
        ],
        example: lines(
          "int sum = 0;",
          "for (int x : list) {",
          "    sum = sum + x;",
          "}"),
        lessons: [{ unitId: "Unit7_2", label: "Lesson 7.2 (sum, average, largest)" }, { unitId: "UnitTK_3", label: "Lesson TK.3 (the Math class)" }],
      },
      spec: {
        id: "b3", kind: "type", title: "Largest, smallest, total, average",
        task: <><Q>read n numbers into an ArrayList and, in one for-each walk, find the largest, the smallest and the total; then print them and the average with 2 decimals.</Q> When you run it, type <code>4</code>, then <code>45 12 78 9</code>.</>,
        show: E3_STATS, typeLines: [14, 17, 24, 26, 27], solution: E3_STATS,
        tests: [
          {
            inputs: ["4", "45 12 78 9"],
            expect: lines("How many numbers? 4", "Enter 4 numbers: 45 12 78 9", "Maximum: 78", "Minimum: 9", "Sum: 144", "Average: 36.00"),
          },
          {
            hidden: true, inputs: ["2", "-3 -8"],
            expect: lines("How many numbers? 2", "Enter 2 numbers: -3 -8", "Maximum: -3", "Minimum: -8", "Sum: -11", "Average: -5.50"),
            why: "Max and min must start from the first element, not from 0, and the average must keep its decimals.",
          },
        ],
        requires: [need(/\(\s*double\s*\)/, "Cast the sum to double before dividing: (double) sum / list.size().")],
        hints: [
          "int max = list.get(0);  starts at the first element.",
          "for (int x : list) {  visits each element;  sum = sum + x;  adds it.",
          "double avg = (double) sum / list.size();  then  System.out.println(\"Maximum: \" + max);",
        ],
      },
    },
  ],
  LabExp4: [
    {
      idea: {
        title: "toString: an object that prints itself",
        text: [
          "Every class extends Object, even without the word extends, and Object's toString() prints the class name and a hash code: Player@1b6d3586.",
          "Override it with public String toString() and return the fields in words. println(p) and \"text\" + p both call it for you.",
          "Put @Override above it: if the header is wrong, the compiler tells you.",
        ],
        example: lines(
          "System.out.println(p);   // without toString: Player@1b6d3586",
          "System.out.println(p);   // with it: Arjun Kumar, Runs 5420"),
        lesson: { unitId: "Unit10_7", label: "Lesson 10.7 (the Object class)" },
      },
      spec: {
        id: "b1", kind: "type", title: "A player that prints in words",
        task: <><Q>make a Player print as its name and runs, <code>Arjun Kumar, Runs 5420</code>, instead of <code>Player@1b6d3586</code>, both on its own and inside a longer line of text.</Q></>,
        show: E4_TOSTRING, typeLines: [10, 11, 12, 16, 20], solution: E4_TOSTRING,
        tests: [{ expect: lines("Arjun Kumar, Runs 5420", "Player 2: Vikram Rao, Runs 7815") }],
        requires: [
          need(/public\s+String\s+toString\s*\(\s*\)/, "The header must be public String toString(), exactly as in Object."),
          need(/return\s+name\s*\+/, "Build the text from the fields: return name + \", Runs \" + runs;"),
        ],
        hints: [
          "Line 16 is the class line: public class Main {",
          "@Override  then  public String toString() {",
          "return name + \", Runs \" + runs;  and  System.out.println(p);  calls it for you.",
        ],
      },
    },
    {
      idea: {
        title: "equals(Object): same data, equal players",
        text: [
          "p1 == p2 asks: the very same object? Two players made with the same data are two objects, so it is false. Object's own equals() does the same as ==.",
          "Override public boolean equals(Object obj) in four steps: the same object gives true; null or another class gives false; otherwise cast obj back to a Player and compare every field.",
          "Numbers are compared with ==, Strings with equals(). The parameter must be Object: equals(Player other) would be an overload, not an override.",
        ],
        example: lines(
          "if (this == obj) return true;",
          "if (obj == null || getClass() != obj.getClass()) return false;",
          "Player other = (Player) obj;",
          "return runs == other.runs && name.equals(other.name);"),
        lesson: { unitId: "Unit10_7", label: "Lesson 10.7 (the Object class)" },
      },
      spec: {
        id: "b2", kind: "type", title: "Equal when the data is equal",
        task: <><Q>make two players with the same name and runs count as equal with <code>equals</code>, while <code>==</code> still tells the two objects apart; a player with other runs, <code>null</code> and a String must not be equal to p1.</Q></>,
        show: E4_EQUALS, typeLines: [11, 15, 18, 19, 24], solution: E4_EQUALS,
        tests: [{ expect: lines("p1 == p2: false", "p1.equals(p2): true", "p1.equals(p3): false", "p1.equals(null): false", "p1.equals(a String): false") }],
        requires: [
          need(/public\s+boolean\s+equals\s*\(\s*Object\s+\w+\s*\)/, "equals must take an Object: public boolean equals(Object obj)."),
          need(/\(\s*Player\s*\)\s*obj/, "Cast obj back to a Player: Player other = (Player) obj;"),
        ],
        hints: [
          "Line 24 is the main method line: public static void main(String[] args) {",
          "public boolean equals(Object obj) {  and  if (obj == null || getClass() != obj.getClass()) {",
          "Player other = (Player) obj;  then  return runs == other.runs && name.equals(other.name);",
        ],
      },
    },
    {
      idea: {
        title: "hashCode: equal players, equal hash codes",
        text: [
          "HashSet and HashMap first look up an object by its hashCode(), and only then ask equals(). Object's hashCode() gives two equal players two different numbers, so a set would keep both.",
          "The rule: if a.equals(b) is true, a.hashCode() == b.hashCode() must be true. Build hashCode from the same fields equals compares: add up the String's hash code and the numbers.",
          "getClass().getName() tells you what an object really is, even through an Object variable.",
        ],
        example: lines(
          "public int hashCode() {",
          "    return name.hashCode() + runs;",
          "}"),
        lesson: { unitId: "Unit10_7", label: "Lesson 10.7 (the Object class)" },
      },
      spec: {
        id: "b3", kind: "type", title: "One player in the squad, not two",
        task: <><Q>give two equal players the same hash code, so a HashSet squad keeps only one of them, and print the class of a player kept in an Object variable.</Q></>,
        show: E4_HASH, typeLines: [22, 23, 32, 35], solution: E4_HASH,
        tests: [{ expect: lines("Same hash code: true", "Players in the squad: 1", "Class: Player") }],
        requires: [need(/public\s+int\s+hashCode\s*\(\s*\)/, "Override public int hashCode().")],
        hints: [
          "public int hashCode() {  then  return name.hashCode() + runs;",
          "HashSet<Player> squad = new HashSet<>();",
          "Line 35 prints the size: System.out.println(\"Players in the squad: \" + squad.size());",
        ],
      },
    },
  ],
};

export const buildUpOf = (unitId) => BUILD_UP[unitId] || [];
