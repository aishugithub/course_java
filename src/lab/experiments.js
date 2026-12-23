// ── The lab experiments (CSE23CL105, lab manual experiments 1 to 10) ──
// Content only. The page is LabPage.jsx; the half-filled programs are in
// starters.js (generated from solutions.js, which is never published).
//
//   steps[]   the algorithm, in the clarified wording (docs/LAB_ALGORITHM_CHANGES.md
//             holds the manual's wording beside it, for approval)
//   anyOrder  groups of step numbers that may swap places in "Test the algorithm"
//   parts[]   the programs to type: { file, task, tests[], requires[], forbids[],
//             hints[], gui, images[], expectNote }  (tests: see labRun.js)
//
// Expected outputs avoid padded columns and decorative symbols (CLAUDE.md,
// type-friendly characters), so they differ slightly from the manual's layout.

import shot9a from "./img/output_shot9a.png";
import shot9b from "./img/output_shot9b.png";
import shot10a from "./img/output_shot10a.png";
import shot10b from "./img/output_shot10b.png";

const lines = (...l) => l.join("\n");
const need = (re, msg) => ({ re, msg });

// ── Exp 2: the menu conversation, built line by line ──
const MENU = ["1. Push 2. Pop 3. Display 4. Exit", "Enter your choice: "];
function stackTalk(steps) {
  const out = [];
  for (const [choice, value, said] of steps) {
    out.push(MENU[0], MENU[1] + choice);
    if (value !== undefined) out.push("Enter the element: " + value);
    if (said) out.push(said);
  }
  return out.join("\n");
}

// ── Exp 6: two helper programs that use student.dat ──
// Their Student class matches the students' one field for field (and serialVersionUID),
// which is all Java needs to read and write the same file.
const FILE_STUDENT = `class Student implements java.io.Serializable {
    private static final long serialVersionUID = 1L;
    private int rollNo;
    private String name;
    private String department;
    private double cgpa;
    Student(int r, String n, String d, double c) { rollNo = r; name = n; department = d; cgpa = c; }
    public String toString() { return rollNo + " | " + name + " | " + department + " | " + cgpa; }
}`;
const writeStudentFile = (roll, name, dept, cgpa) => ({
  code: `${FILE_STUDENT}
public class FhWrite {
    public static void main(String[] a) throws Exception {
        java.io.File f = new java.io.File("student.dat");
        f.delete();
        try (java.io.ObjectOutputStream o = new java.io.ObjectOutputStream(new java.io.FileOutputStream(f))) {
            o.writeObject(new Student(${roll}, "${name}", "${dept}", ${cgpa}));
        }
    }
}`,
});
const readStudentFile = (expect) => ({
  code: `${FILE_STUDENT}
public class FhRead {
    public static void main(String[] a) throws Exception {
        try (java.io.ObjectInputStream i = new java.io.ObjectInputStream(new java.io.FileInputStream("student.dat"))) {
            System.out.println(i.readObject());
        }
    }
}`,
  expect,
  msg: "The output looks right, but student.dat does not hold this student. Did you write the object s to the file with writeObject?",
});
const clearStudentFile = {
  code: `public class FhClear { public static void main(String[] a) { new java.io.File("student.dat").delete(); } }`,
};

export const EXPERIMENTS = {
  // ─────────────────────────────────────────────────────────────────────────
  LabExp1: {
    n: 1,
    title: "Decimal to Fraction",
    aim: "To write a Java program that converts a floating point (decimal) number into its fractional form.",
    idea: [
      "A decimal with n digits after the point is a fraction over 10 to the power n: 3.125 = 3125/1000.",
      "Dividing the top and the bottom by their greatest common divisor (GCD) gives the lowest terms: 3125/1000 = 25/8.",
      "Euclid's rule finds the GCD: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.",
      "The number is read as text into a BigDecimal, because a double cannot hold values such as 0.1 exactly.",
    ],
    steps: [
      "Ask for a decimal number and read it as text (a String), for example 3.125.",
      "If the text is q, stop the program.",
      "Make a BigDecimal from the text. Its scale n is the number of digits after the point (3.125 has n = 3).",
      "Numerator = the number with the point moved n places to the right (3125). Denominator = 10 to the power n (1000).",
      "Find g, the GCD of the numerator (without its sign) and the denominator, with Euclid's rule: gcd(a, 0) = a, otherwise gcd(a, b) = gcd(b, a % b).",
      "Divide the numerator and the denominator by g, and print the fraction: 3.125 = 25/8.",
      "If the numerator (without its sign) is bigger than the denominator, and the denominator is not 1, also print it as a mixed fraction: whole part = numerator / denominator, remainder = numerator % denominator (3 1/8).",
      "Go back to Step 1. (If the text is not a number, print Invalid number, try again. and go back to Step 1.)",
    ],
    parts: [{
      file: "FractionConverter.java",
      task: "Type the missing lines. Each ✎ line says which step it belongs to.",
      tests: [
        {
          inputs: ["0.75", "3.125", "-2.5", "0.333", "abc", "q"],
          expect: lines(
            "Enter a decimal number (q to quit): 0.75", "0.75 = 3/4",
            "Enter a decimal number (q to quit): 3.125", "3.125 = 25/8", "Mixed fraction = 3 1/8",
            "Enter a decimal number (q to quit): -2.5", "-2.5 = -5/2", "Mixed fraction = -2 1/2",
            "Enter a decimal number (q to quit): 0.333", "0.333 = 333/1000",
            "Enter a decimal number (q to quit): abc", "Invalid number, try again.",
            "Enter a decimal number (q to quit): q"),
        },
        {
          hidden: true, inputs: ["2.5", "0.04", "7", "Q"],
          expect: lines(
            "Enter a decimal number (q to quit): 2.5", "2.5 = 5/2", "Mixed fraction = 2 1/2",
            "Enter a decimal number (q to quit): 0.04", "0.04 = 1/25",
            "Enter a decimal number (q to quit): 7", "7 = 7/1",
            "Enter a decimal number (q to quit): Q"),
          why: "A whole number such as 7 has n = 0, so its denominator is 1 and no mixed fraction is printed. Capital Q must stop too.",
        },
      ],
      requires: [
        need(/new\s+BigDecimal\s*\(/, "Step 3: read the number into a BigDecimal."),
        need(/return\s+gcd\s*\(/, "Step 5: gcd should call itself (Euclid's rule)."),
      ],
      hints: [
        "Steps 1 and 2 are Build it up program 3: String text = sc.next(); and if (text.equalsIgnoreCase(\"q\")) {",
        "Steps 3 and 4 are Build it up program 1: value.scale() counts the digits after the point, value.movePointRight(n).longValueExact() moves the point, and (long) Math.pow(10, n) is the denominator.",
        "Step 5 is Build it up program 2: if b is 0 return a, else return gcd(b, a % b). Give gcd Math.abs(numerator), so -2.5 works too.",
        "Step 7 is Build it up program 4: whole = numerator / denominator; rest = Math.abs(numerator % denominator).",
      ],
    }],
  },

  // ─────────────────────────────────────────────────────────────────────────
  LabExp2: {
    n: 2,
    title: "Stack: Push and Pop",
    aim: "To implement the stack operations push and pop in Java.",
    idea: [
      "A stack is Last In, First Out (LIFO): the element put in last is the first one taken out, like a pile of plates.",
      "Here the stack is an array of fixed size and an int top, the index of the top element. top = -1 means the stack is empty.",
      "Pushing onto a full stack is an overflow; popping from an empty stack is an underflow. Both are checked.",
    ],
    steps: [
      "Make an int array data of size 5 (the capacity) and set top = -1: the stack is empty.",
      "Show the menu 1. Push 2. Pop 3. Display 4. Exit, and read the choice.",
      "Push: if top = capacity - 1, print Stack Overflow. Otherwise add 1 to top and store the value at data[top].",
      "Pop: if top = -1, print Stack Underflow. Otherwise print data[top] and then subtract 1 from top.",
      "Display: print data[top], data[top - 1], ... down to data[0], so the top comes first.",
      "Repeat from Step 2 until the choice is 4 (Exit).",
    ],
    anyOrder: [[3, 4, 5]],
    parts: [{
      file: "StackDemo.java",
      task: "Type the missing lines. The program is a menu: when you run it, type a choice (and a value to push) and press Enter, one at a time.",
      tests: [
        {
          inputs: ["1", "10", "1", "20", "1", "30", "3", "2", "3", "2", "2", "2", "3", "4"],
          expect: stackTalk([
            [1, 10, "10 pushed into the stack"], [1, 20, "20 pushed into the stack"], [1, 30, "30 pushed into the stack"],
            [3, undefined, "Stack (top to bottom): 30 20 10"], [2, undefined, "30 popped from the stack"],
            [3, undefined, "Stack (top to bottom): 20 10"], [2, undefined, "20 popped from the stack"],
            [2, undefined, "10 popped from the stack"], [2, undefined, "Stack Underflow! The stack is empty"],
            [3, undefined, "Stack is empty"], [4, undefined, "Exiting"],
          ]),
        },
        {
          hidden: true,
          inputs: ["1", "1", "1", "2", "1", "3", "1", "4", "1", "5", "1", "6", "3", "9", "4"],
          expect: stackTalk([
            [1, 1, "1 pushed into the stack"], [1, 2, "2 pushed into the stack"], [1, 3, "3 pushed into the stack"],
            [1, 4, "4 pushed into the stack"], [1, 5, "5 pushed into the stack"], [1, 6, "Stack Overflow! Cannot push 6"],
            [3, undefined, "Stack (top to bottom): 5 4 3 2 1"], [9, undefined, "Invalid choice"], [4, undefined, "Exiting"],
          ]),
          why: "A sixth push into a stack of 5 must say Stack Overflow, and the stack must not change.",
        },
      ],
      requires: [need(/data\s*\[\s*top\s*\]\s*=/, "Step 3: push stores the value at data[top].")],
      hints: [
        "Push is Build it up program 1: full means top == data.length - 1; otherwise top = top + 1; then data[top] = value;",
        "Pop is Build it up program 2: empty means top == -1; otherwise print data[top] first, then top = top - 1;",
        "Display is Build it up program 3: count down with for (int i = top; i >= 0; i--).",
      ],
    }],
  },

  // ─────────────────────────────────────────────────────────────────────────
  LabExp3: {
    n: 3,
    title: "IntegerList: sort, max, min, sum, avg",
    aim: "To implement an IntegerList class in Java with the methods sort(), max(), min(), sum() and avg().",
    idea: [
      "The class IntegerList keeps its numbers in an ArrayList<Integer> and offers methods that work on them.",
      "sort() uses bubble sort: compare neighbours and swap them when they are in the wrong order; after n - 1 passes the list is sorted.",
      "avg() casts the sum to double before dividing, so 39.5 does not become 39.",
    ],
    steps: [
      "Make an empty IntegerList (it keeps the numbers in an ArrayList<Integer>).",
      "Read n, then read n integers and add each one to the list with add().",
      "Print the list as it was typed.",
      "Sort the list with bubble sort (for n - 1 passes, compare each element with the next one and swap them if the first is bigger), then print it again.",
      "Find the largest and the smallest: start with the first element, walk through the list and keep any bigger (or smaller) one. Print both.",
      "Add up all the elements for the sum; the average is (double) sum / the number of elements. Print both, the average with 2 decimals.",
    ],
    parts: [{
      file: "IntegerListDemo.java",
      task: "Type the missing lines. When you run it, type n, press Enter, then type the numbers on one line.",
      tests: [
        {
          inputs: ["6", "45 12 78 34 9 56"],
          expect: lines(
            "Enter the number of elements: 6", "Enter 6 integers: 45 12 78 34 9 56",
            "Original list: [45, 12, 78, 34, 9, 56]", "Sorted list: [9, 12, 34, 45, 56, 78]",
            "Maximum: 78", "Minimum: 9", "Sum: 234", "Average: 39.00"),
        },
        {
          hidden: true, inputs: ["4", "-3 10 0 7"],
          expect: lines(
            "Enter the number of elements: 4", "Enter 4 integers: -3 10 0 7",
            "Original list: [-3, 10, 0, 7]", "Sorted list: [-3, 0, 7, 10]",
            "Maximum: 10", "Minimum: -3", "Sum: 14", "Average: 3.50"),
          why: "Check negative numbers: max and min must start from the first element, not from 0.",
        },
      ],
      forbids: [need(/Collections\s*\.\s*sort|\.sort\s*\(\s*null|Arrays\s*\.\s*sort/, "Step 4 asks for bubble sort, written yourself: no Collections.sort or Arrays.sort.")],
      hints: [
        "Build it up program 1: list.add(value) adds at the end, list.get(j) reads element j, list.set(j, v) changes it.",
        "Step 4 is Build it up program 2: if (list.get(j) > list.get(j + 1)), then swap in three lines with a temp variable.",
        "Steps 5 and 6 are Build it up program 3: m starts as list.get(0); for (int x : list) walks the list; (double) sum() / list.size() keeps the decimals.",
      ],
    }],
  },

  // ─────────────────────────────────────────────────────────────────────────
  LabExp4: {
    n: 4,
    title: "Cricket Player: toString and equals",
    aim: "To create a CricketPlayer class with the properties name, age, total runs, total boundaries and team name, and to override the toString() and equals() methods.",
    idea: [
      "Every class comes from Object, which already has toString() and equals().",
      "Object's toString() prints the class name and a hash code (CricketPlayer@1b6d3586). Overriding it prints the player in words.",
      "Object's equals() is the same as ==: it is true only for the very same object. Overriding it compares the data.",
      "Whenever equals() is overridden, hashCode() must be too, so that equal objects give equal hash codes.",
    ],
    steps: [
      "Give CricketPlayer five private fields (name, age, totalRuns, totalBoundaries, teamName) and a constructor that copies its parameters into them.",
      "Override toString() so it returns all five values in one readable line.",
      "Override equals(Object obj). First: if obj is this very object, return true.",
      "Next: if obj is null, or of a different class, return false.",
      "Otherwise cast obj to CricketPlayer and return true only if every field matches (numbers with ==, Strings with equals()).",
      "Override hashCode() so equal players give equal hash codes: add up the hash codes of name and teamName and the three numbers.",
      "In main, make p1 and p2 with the same data and p3 with different data. Print all three, then print p1 == p2, p1.equals(p2) and p1.equals(p3).",
    ],
    anyOrder: [[2, 6]],
    parts: [{
      file: "CricketPlayerDemo.java",
      task: "Type the missing lines, then compare == with equals() in the output.",
      tests: [
        {
          expect: lines(
            "Player 1: Arjun Kumar, Age 27, Runs 5420, Boundaries 610, Team Chennai Kings",
            "Player 2: Arjun Kumar, Age 27, Runs 5420, Boundaries 610, Team Chennai Kings",
            "Player 3: Vikram Rao, Age 31, Runs 7815, Boundaries 842, Team Mumbai Stars",
            "p1 == p2: false", "p1.equals(p2): true", "p1.equals(p3): false", "Same hash code: true"),
        },
        {
          hidden: true, label: "Hidden test: other players",
          why: "The checker made its own players: same data, a different team, a different age, null and a String.",
          checkClass: `public static void main(String[] args) {
        CricketPlayer a = new CricketPlayer("Meena", 22, 100, 9, "Kovai");
        CricketPlayer b = new CricketPlayer("Meena", 22, 100, 9, "Kovai");
        CricketPlayer c = new CricketPlayer("Meena", 22, 100, 9, "Salem");
        CricketPlayer d = new CricketPlayer("Meena", 23, 100, 9, "Kovai");
        System.out.println(a);
        System.out.println(a.equals(b) + " " + a.equals(c) + " " + a.equals(d) + " " + a.equals(null) + " " + a.equals("Meena") + " " + (a.hashCode() == b.hashCode()));
    }`,
          expect: lines("Meena, Age 22, Runs 100, Boundaries 9, Team Kovai", "true false false false false true"),
        },
      ],
      requires: [
        need(/public\s+boolean\s+equals\s*\(\s*Object\s+\w+\s*\)/, "Step 3: equals must take an Object: public boolean equals(Object obj). With any other parameter it does not override."),
        need(/public\s+int\s+hashCode\s*\(\s*\)/, "Step 6: override hashCode() too."),
      ],
      hints: [
        "Step 2 is Build it up program 1: toString() returns name + \", Age \" + age + ... in the order of the expected output.",
        "Steps 3 to 5 are Build it up program 2: this == obj, then obj == null || getClass() != obj.getClass(), then CricketPlayer other = (CricketPlayer) obj; numbers with ==, Strings with equals().",
        "Step 6 is Build it up program 3: return name.hashCode() + age + totalRuns + totalBoundaries + teamName.hashCode();",
      ],
    }],
  },

  // ─────────────────────────────────────────────────────────────────────────
  LabExp5: {
    n: 5,
    title: "Two Threads: Thread and Runnable",
    aim: "To create one thread using the Thread class that prints the numbers from 1 to 100, and another thread using the Runnable interface that prints the numbers from 100 to 1.",
    idea: [
      "A thread is a separate path of execution inside one program.",
      "Way 1: extend Thread and override run(). Way 2: implement Runnable and hand the object to new Thread(...).",
      "start() makes the new thread, which then calls run(). Calling run() yourself is just a normal method call: no new thread.",
      "join() makes main wait until a thread has finished. Which thread prints first is up to the scheduler, so the order of the two counts can change from run to run.",
    ],
    steps: [
      "Write a class IncreasingThread that extends Thread; its run() prints the numbers 1 to 100.",
      "Write a class DecreasingTask that implements Runnable; its run() prints the numbers 100 down to 1.",
      "In main, make t1 = new IncreasingThread() and t2 = new Thread(new DecreasingTask()): a Runnable needs a Thread to run it.",
      "Start both threads with start().",
      "Call t1.join() and t2.join(): main waits here until both threads have finished.",
      "Print Both threads have finished.",
    ],
    anyOrder: [[1, 2]],
    parts: [{
      file: "ThreadDemo.java",
      task: "Type the missing lines. The output has 201 lines; the two counts may come in either order, or mixed.",
      expectNote: "100 lines Thread class: 1 ... Thread class: 100, and 100 lines Runnable class: 100 ... Runnable class: 1 (the two may mix), then Both threads have finished. as the last line.",
      timeoutMs: 10000,
      tests: [{
        label: "Both threads",
        check: (out) => {
          const l = out.replace(/\r/g, "").split("\n").map((x) => x.trimEnd()).filter(Boolean);
          const inc = l.filter((x) => x.startsWith("Thread class: "));
          const dec = l.filter((x) => x.startsWith("Runnable class: "));
          if (!inc.length && !dec.length) return "No numbers came out. Did you start both threads with start(), and wait for them with join()?";
          if (inc.length !== 100 || inc.some((x, i) => x !== `Thread class: ${i + 1}`)) return "The Thread class lines should count 1, 2, 3 ... 100, in order, 100 lines.";
          if (dec.length !== 100 || dec.some((x, i) => x !== `Runnable class: ${100 - i}`)) return "The Runnable class lines should count 100, 99, 98 ... 1, in order, 100 lines.";
          if (l[l.length - 1] !== "Both threads have finished.") return "The last line should be Both threads have finished. Does main wait for both threads with join() first?";
          if (l.length !== 201) return `Expected 201 lines in all, got ${l.length}.`;
          return null;
        },
      }],
      requires: [
        need(/extends\s+Thread\b/, "Step 1: one class extends Thread."),
        need(/implements\s+Runnable\b/, "Step 2: one class implements Runnable."),
        need(/\.start\s*\(\s*\)/, "Step 4: start the threads with start()."),
        need(/\.join\s*\(\s*\)/, "Step 5: wait for the threads with join()."),
      ],
      forbids: [need(/\b\w+\s*\.\s*run\s*\(\s*\)\s*;/, "Call start(), not run(): run() would not start a new thread.")],
      hints: [
        "Step 1 is Build it up program 1: class IncreasingThread extends Thread, and its public void run() holds the loop.",
        "Step 2 is Build it up program 2: class DecreasingTask implements Runnable; new Thread(new DecreasingTask()) wraps it in a Thread.",
        "Steps 3 to 5 are Build it up program 3: start() first for both threads, then join() for both.",
      ],
    }],
  },

  // ─────────────────────────────────────────────────────────────────────────
  LabExp6: {
    n: 6,
    title: "Student to File and Back",
    aim: "To create a Student class and store its object in a file, and to write another Java program that reads the object back from the file and displays its properties.",
    idea: [
      "Serialization turns an object into a stream of bytes, so it can be saved in a file. Deserialization turns the bytes back into an object.",
      "A class whose objects are saved must implement java.io.Serializable. It has no methods: it only marks the class as allowed.",
      "ObjectOutputStream.writeObject() writes the object; ObjectInputStream.readObject() reads it back as an Object, which is cast to Student.",
      "serialVersionUID is the class's version number. Both programs must use the same Student class, or Java refuses to read the file.",
      "Here the file lives in your browser, and stays there between runs, just as a file stays on a lab computer's disk.",
    ],
    steps: [
      "Write the class Student (roll number, name, department, CGPA) that implements Serializable, with a display() method that prints the four values.",
      "WriteStudent: read the roll number, name, department and CGPA, and make a Student object from them.",
      "WriteStudent: open an ObjectOutputStream on a new FileOutputStream(\"student.dat\") and save the object with writeObject().",
      "Run WriteStudent. The file student.dat now holds the object.",
      "ReadStudent (a second program): open an ObjectInputStream on a FileInputStream(\"student.dat\") and read the object back with readObject().",
      "ReadStudent: cast what readObject() returns to Student, then call display().",
    ],
    parts: [
      {
        file: "WriteStudent.java",
        task: "Program 1 of 2. Type the missing lines, run it, and it stores the student in student.dat.",
        tests: [
          {
            setup: clearStudentFile,
            inputs: ["101", "Priya Sharma", "CSE", "8.75"],
            expect: lines("Enter roll number: 101", "Enter name: Priya Sharma", "Enter department: CSE", "Enter CGPA: 8.75", "Student object stored in student.dat"),
            after: readStudentFile("101 | Priya Sharma | CSE | 8.75"),
          },
          {
            hidden: true, setup: clearStudentFile,
            inputs: ["202", "Kavin Raj", "ECE", "9.1"],
            expect: lines("Enter roll number: 202", "Enter name: Kavin Raj", "Enter department: ECE", "Enter CGPA: 9.1", "Student object stored in student.dat"),
            after: readStudentFile("202 | Kavin Raj | ECE | 9.1"),
            why: "Store what the user typed, not fixed values.",
          },
          // leave the example student in the file for program 2
          { hidden: true, label: "Example student saved", setup: clearStudentFile, inputs: ["101", "Priya Sharma", "CSE", "8.75"], after: readStudentFile("101 | Priya Sharma | CSE | 8.75") },
        ],
        requires: [
          need(/implements\s+Serializable/, "Step 1: Student must implement Serializable."),
          need(/\.writeObject\s*\(/, "Step 3: save the object with writeObject()."),
        ],
        hints: [
          "Step 1 is Build it up program 2: class Student implements Serializable, with private static final long serialVersionUID = 1L;",
          "Step 2 is Build it up program 4: after nextInt(), call sc.nextLine() once to read away the Enter; then nextLine() reads the whole name.",
          "Step 3 is Build it up program 2 again: try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(\"student.dat\"))) { and then out.writeObject(s);",
        ],
      },
      {
        file: "ReadStudent.java",
        task: "Program 2 of 2. It reads student.dat, which program 1 wrote, and displays the student. Run program 1 first.",
        tests: [
          {
            setup: writeStudentFile(101, "Priya Sharma", "CSE", 8.75),
            expect: lines("Student object read from student.dat", "Roll No: 101", "Name: Priya Sharma", "Department: CSE", "CGPA: 8.75"),
          },
          {
            hidden: true, setup: writeStudentFile(303, "Divya N", "MECH", 7.4),
            expect: lines("Student object read from student.dat", "Roll No: 303", "Name: Divya N", "Department: MECH", "CGPA: 7.4"),
            why: "The checker put a different student in student.dat: show what the file holds.",
          },
          // put the example student back, so the next Run shows it again
          { hidden: true, label: "Example student read", setup: writeStudentFile(101, "Priya Sharma", "CSE", 8.75), expect: lines("Student object read from student.dat", "Roll No: 101", "Name: Priya Sharma", "Department: CSE", "CGPA: 8.75") },
        ],
        requires: [need(/\.readObject\s*\(/, "Step 5: read the object back with readObject().")],
        hints: [
          "Steps 5 and 6 are Build it up program 3: Object obj = in.readObject(); then cast it, Student s = (Student) obj;",
          "If you see FileNotFoundException, run program 1 first.",
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  LabExp7: {
    n: 7,
    title: "Thread Synchronisation",
    aim: "To write a Java program to implement synchronisation in a thread.",
    idea: [
      "When two threads change the same variable at the same time, updates can be lost. This is a race condition.",
      "count++ is really three steps: read count, add 1, write it back. If the other thread runs between the read and the write, its update is overwritten.",
      "A synchronized method locks the object: while one thread runs it, any other thread that calls a synchronized method on the same object waits.",
      "Here two threads each add 1 to a shared counter 10000 times. Thread.yield() between the read and the write lets the other thread in, so the race is easy to see.",
      "The job the threads do is a class of its own, CountTask, that implements Runnable: both threads are given the same task, so they share its counter.",
    ],
    steps: [
      "Write an abstract class Counter with an int count = 0 and an abstract method increment().",
      "UnsafeCounter: increment() copies count into temp, calls Thread.yield(), then sets count = temp + 1. It is NOT synchronized.",
      "SafeCounter: the same three lines, but the method is declared synchronized.",
      "Write a class CountTask that implements Runnable: it keeps the counter it is given, and its run() calls counter.increment() 10000 times.",
      "runTwoThreads(counter): make one CountTask for the counter, start two threads with that same task, join() both, and return counter.count.",
      "Print the expected count 20000, then the final count of an UnsafeCounter and of a SafeCounter.",
    ],
    anyOrder: [[2, 3]],
    parts: [{
      file: "SynchronizationDemo.java",
      task: "Type the missing lines, then compare the two counts. Without synchronisation the count is less than 20000, and it can change from run to run.",
      expectNote: "Expected final count: 20000, then Without synchronisation: (a number below 20000), then With synchronized method: 20000.",
      timeoutMs: 15000,
      tests: [{
        label: "Counts",
        check: (out) => {
          const l = out.replace(/\r/g, "").split("\n").map((x) => x.trimEnd()).filter(Boolean);
          if (l[0] !== "Expected final count: 20000") return "Line 1 should be Expected final count: 20000";
          const m = (l[1] || "").match(/^Without synchronisation: (\d+)$/);
          if (!m) return "Line 2 should be Without synchronisation: and the count.";
          if (+m[1] > 20000) return "Two threads of 10000 increments cannot give more than 20000. Check the loop.";
          if (+m[1] < 10000) return `Without synchronisation gave ${m[1]}. Is each thread calling increment() 10000 times?`;
          if (l[2] !== "With synchronized method: 20000") return `Line 3 should be With synchronized method: 20000, but it is ${l[2] || "(missing)"}. Is the SafeCounter's increment() synchronized?`;
          return null;
        },
      }],
      requires: [
        need(/synchronized\s+void\s+increment/, "Step 3: SafeCounter's increment() must be synchronized."),
        need(/Thread\s*\.\s*yield\s*\(\s*\)[\s\S]*Thread\s*\.\s*yield\s*\(\s*\)/, "Steps 2 and 3: both increment() methods call Thread.yield() between the read and the write."),
        need(/class\s+CountTask\s+implements\s+Runnable\b/, "Step 4: CountTask implements Runnable."),
        need(/\.join\s*\(\s*\)/, "Step 5: wait for both threads with join() before reading the count."),
      ],
      hints: [
        "Step 2 is Build it up program 1: int temp = count; then Thread.yield(); then count = temp + 1;",
        "Step 3 is Build it up program 2: the unsafe and the safe increment() have the same three lines. Only the word synchronized differs.",
        "Steps 4 and 5 are Build it up program 3: class CountTask implements Runnable, then new Thread(task) twice, start() both, join() both, and return counter.count only after the joins.",
      ],
    }],
  },

  // ─────────────────────────────────────────────────────────────────────────
  LabExp8: {
    n: 8,
    title: "Shallow and Deep Cloning",
    aim: "To write a Java program to perform shallow and deep cloning of objects.",
    idea: [
      "Cloning makes a copy of an object. A class must implement Cloneable to use Object's clone(); otherwise clone() throws CloneNotSupportedException.",
      "A shallow copy (what super.clone() does) copies each field. A field that refers to another object is copied as a reference, so the original and the copy share that inner object.",
      "A deep copy also clones the inner objects, so the copy is fully independent: changing one does not change the other.",
    ],
    steps: [
      "Write the class Address (city, pincode) that implements Cloneable and overrides clone() to return super.clone().",
      "Write the class Employee (id, name, address) that implements Cloneable.",
      "shallowClone(): return (Employee) super.clone(). The copy gets the same Address object as the original.",
      "deepClone(): copy = (Employee) super.clone(); then copy.address = (Address) address.clone(), so the copy gets its own Address. Return copy.",
      "In main, make the original Employee and its shallow and deep copies, and print all three.",
      "Change the original's name and city, then print all three again: the shallow copy shows the new city, the deep copy keeps the old one.",
    ],
    parts: [{
      file: "CloneDemo.java",
      task: "Type the missing lines, then read the second block of output: which copy changed with the original?",
      tests: [
        {
          expect: lines(
            "Before modification",
            "Original: Employee [id=101, name=Ravi, address=Trichy - 620015]",
            "Shallow: Employee [id=101, name=Ravi, address=Trichy - 620015]",
            "Deep: Employee [id=101, name=Ravi, address=Trichy - 620015]",
            "After modifying the original",
            "Original: Employee [id=101, name=Kumar, address=Chennai - 620015]",
            "Shallow: Employee [id=101, name=Ravi, address=Chennai - 620015]",
            "Deep: Employee [id=101, name=Ravi, address=Trichy - 620015]"),
        },
        {
          hidden: true, label: "Hidden test: shared or own Address",
          why: "The checker cloned its own employee and looked at the Address objects.",
          checkClass: `public static void main(String[] args) throws Exception {
        Employee e = new Employee(7, "Asha", new Address("Madurai", "625001"));
        Employee s = e.shallowClone();
        Employee d = e.deepClone();
        System.out.println((s != e) + " " + (s.address == e.address) + " " + (d != e) + " " + (d.address != e.address) + " " + d.address.city);
    }`,
          expect: "true true true true Madurai",
        },
      ],
      requires: [
        need(/super\s*\.\s*clone\s*\(\s*\)/, "Steps 1, 3 and 4 use super.clone()."),
        need(/address\s*\.\s*clone\s*\(\s*\)/, "Step 4: the deep copy clones the address too."),
      ],
      hints: [
        "Step 1 is Build it up program 1: protected Object clone() throws CloneNotSupportedException, and it returns super.clone().",
        "Step 3 is Build it up program 2: clone() returns an Object, so cast it: return (Employee) super.clone();",
        "Step 4 is Build it up program 3: the shallow copy plus one more line, copy.address = (Address) address.clone(); then return copy;",
      ],
    }],
  },

  // ─────────────────────────────────────────────────────────────────────────
  LabExp9: {
    n: 9,
    title: "Currency Converter (GUI)",
    aim: "To write a GUI based Java program to convert an amount from one currency to another.",
    idea: [
      "Swing builds windows from components: a JTextField for the amount, two JComboBox lists for the currencies, a JButton and a JLabel for the result.",
      "Layout managers place them: GridLayout makes a grid of equal cells, BorderLayout puts parts at CENTER, NORTH, SOUTH and so on.",
      "Clicking the button makes an ActionEvent. The object registered with addActionListener() handles it in actionPerformed().",
      "Rupees are the base: result = amount x (value of 1 from-currency in INR) / (value of 1 to-currency in INR). The rates are fixed sample values, not live rates.",
    ],
    steps: [
      "Make a class CurrencyConverter that extends JPanel and implements ActionListener, with a text field for the amount, two combo boxes (from and to), a Convert button and a result label.",
      "In the constructor, lay them out: a 4 x 2 GridLayout form in the CENTER and the result label at the SOUTH (BorderLayout). Register the panel with the button: addActionListener(this).",
      "In actionPerformed(), read the amount from the text field with Double.parseDouble().",
      "Convert through rupees: result = amount x rate of the from currency / rate of the to currency.",
      "Show the result in the label in green, for example 100.00 USD = 8350.00 INR. If the amount is not a number, show Please enter a valid amount in red.",
      "In main(), make a JFrame, add the panel, pack() the frame and make it visible.",
    ],
    parts: [{
      file: "CurrencyConverter.java",
      gui: true,
      task: "Type the missing lines and press Run: your window opens below. Try it, then Check: the checker types amounts into your panel and clicks Convert.",
      images: [
        { src: shot9a, caption: "(a) The window when it opens" },
        { src: shot9b, caption: "(b) Amount 100, from USD to INR, after Convert" },
      ],
      timeoutMs: 20000,
      tests: [
        {
          label: "Convert 100 USD to INR, then a wrong amount",
          checkClass: `static String colour(java.awt.Color c) {
        if (c.equals(new java.awt.Color(0, 100, 0))) return "green";
        if (c.equals(java.awt.Color.RED)) return "red";
        return "colour " + c.getRed() + "," + c.getGreen() + "," + c.getBlue();
    }
    static void convert(CurrencyConverter c, String amount, int from, int to) {
        c.amountField.setText(amount);
        c.fromBox.setSelectedIndex(from);
        c.toBox.setSelectedIndex(to);
        c.convertButton.doClick();
        System.out.println(c.resultLabel.getText() + " (" + colour(c.resultLabel.getForeground()) + ")");
    }
    public static void main(String[] args) {
        CurrencyConverter c = new CurrencyConverter();
        System.out.println("Before: " + c.resultLabel.getText() + ", To = " + c.toBox.getSelectedItem());
        convert(c, "100", 1, 0);
        convert(c, "abc", 1, 0);
    }`,
          expect: lines("Before: Result will be shown here, To = USD", "100.00 USD = 8350.00 INR (green)", "Please enter a valid amount (red)"),
        },
        {
          hidden: true, label: "Hidden test: other currencies",
          why: "The checker converted other amounts between other currencies.",
          checkClass: `static void convert(CurrencyConverter c, String amount, int from, int to) {
        c.amountField.setText(amount);
        c.fromBox.setSelectedIndex(from);
        c.toBox.setSelectedIndex(to);
        c.convertButton.doClick();
        System.out.println(c.resultLabel.getText());
    }
    public static void main(String[] args) {
        CurrencyConverter c = new CurrencyConverter();
        convert(c, "500", 0, 2);
        convert(c, "2", 3, 4);
        convert(c, " 12.5 ", 5, 1);
    }`,
          expect: lines("500.00 INR = 5.54 EUR", "2.00 GBP = 376.43 JPY", "12.50 AED = 3.40 USD"),
        },
      ],
      requires: [
        need(/addActionListener\s*\(\s*this\s*\)/, "Step 2: register the panel with the button: addActionListener(this)."),
        need(/new\s+JFrame\s*\(/, "Step 6: main makes a JFrame."),
        need(/setVisible\s*\(\s*true\s*\)/, "Step 6: make the frame visible."),
      ],
      hints: [
        "Step 2 is Build it up, small program 1: a GridLayout form in the CENTER, the result label at the SOUTH.",
        "Steps 1, 2 and 3 are small program 2: implements ActionListener, addActionListener(this), and Double.parseDouble(amountField.getText().trim()).",
        "Double.parseDouble throws NumberFormatException for text such as abc: the catch block shows the red message.",
        "Steps 3 and 4 are small program 3: getSelectedIndex() gives the place in the list, and IN_INR[from] is the value of one from-currency in rupees.",
        "Keep the names the starter uses (amountField, convertButton, resultLabel): the checker uses them.",
      ],
    }],
  },

  // ─────────────────────────────────────────────────────────────────────────
  LabExp10: {
    n: 10,
    title: "Fonts and Colours (GUI)",
    aim: "To write a GUI based Java program that incorporates fonts and colors in an application.",
    idea: [
      "A Font has a name, a style and a size: new Font(\"Serif\", Font.BOLD, 24). Serif, SansSerif, Monospaced and Dialog exist on every Java platform.",
      "Styles combine with the bitwise OR operator: Font.BOLD | Font.ITALIC.",
      "A Color is a constant such as Color.RED, or red, green and blue values: new Color(0, 128, 0).",
      "setFont(), setForeground() and setBackground() apply them. A JLabel shows its background only after setOpaque(true).",
    ],
    steps: [
      "Make a class FontColorDemo that extends JPanel and implements ActionListener, with a sample JLabel and lists of font names, sizes, text colours and background colours.",
      "Put the controls on the panel (combo boxes for font, size, text colour and background; Bold and Italic check boxes), and make the label opaque with setOpaque(true).",
      "Register the same listener (this) with every control.",
      "applyChanges(): start with style = Font.PLAIN, and add Font.BOLD and Font.ITALIC with | when their boxes are ticked.",
      "Make new Font(name, style, size) from the chosen items and set it on the label; set the label's text and background colours to the chosen ones.",
      "actionPerformed() calls applyChanges(). In main(), make a JFrame, add the panel, pack() it and make it visible.",
    ],
    parts: [{
      file: "FontColorDemo.java",
      gui: true,
      task: "Type the missing lines and press Run: your window opens below. Change the font, size and colours, then Check: the checker changes them too.",
      images: [
        { src: shot10a, caption: "(a) The window when it opens" },
        { src: shot10b, caption: "(b) Serif, 24, Bold and Italic, text Blue, background Yellow" },
      ],
      timeoutMs: 20000,
      tests: [
        {
          label: "Serif 24, bold italic, blue on yellow",
          checkClass: `static String rgb(java.awt.Color c) { return c.getRed() + "," + c.getGreen() + "," + c.getBlue(); }
    static void show(FontColorDemo p) {
        java.awt.Font f = p.sample.getFont();
        String st = (f.isBold() ? "bold " : "") + (f.isItalic() ? "italic " : "") + (f.getStyle() == 0 ? "plain " : "");
        System.out.println(f.getName() + " " + st + f.getSize() + ", text " + rgb(p.sample.getForeground()) + ", background " + rgb(p.sample.getBackground()) + ", opaque " + p.sample.isOpaque());
    }
    public static void main(String[] args) {
        FontColorDemo p = new FontColorDemo();
        show(p);
        p.sizeBox.setSelectedIndex(3);
        p.boldBox.doClick();
        p.italicBox.doClick();
        p.colorBox.setSelectedIndex(2);
        p.bgBox.setSelectedIndex(1);
        show(p);
    }`,
          expect: lines("Serif plain 12, text 0,0,0, background 255,255,255, opaque true", "Serif bold italic 24, text 0,0,255, background 255,255,0, opaque true"),
        },
        {
          hidden: true, label: "Hidden test: other choices",
          why: "The checker chose Monospaced 32 in green on pink, then took Bold off again.",
          checkClass: `static String rgb(java.awt.Color c) { return c.getRed() + "," + c.getGreen() + "," + c.getBlue(); }
    static void show(FontColorDemo p) {
        java.awt.Font f = p.sample.getFont();
        String st = (f.isBold() ? "bold " : "") + (f.isItalic() ? "italic " : "") + (f.getStyle() == 0 ? "plain " : "");
        System.out.println(f.getName() + " " + st + f.getSize() + ", text " + rgb(p.sample.getForeground()) + ", background " + rgb(p.sample.getBackground()));
    }
    public static void main(String[] args) {
        FontColorDemo p = new FontColorDemo();
        p.fontBox.setSelectedIndex(2);
        p.sizeBox.setSelectedIndex(4);
        p.boldBox.doClick();
        p.colorBox.setSelectedIndex(3);
        p.bgBox.setSelectedIndex(4);
        show(p);
        p.boldBox.doClick();
        show(p);
    }`,
          expect: lines("Monospaced bold 32, text 0,128,0, background 255,175,175", "Monospaced plain 32, text 0,128,0, background 255,175,175"),
        },
      ],
      requires: [
        need(/setOpaque\s*\(\s*true\s*\)/, "Step 2: the label needs setOpaque(true) to show its background."),
        need(/new\s+Font\s*\(/, "Step 5: make a new Font(name, style, size)."),
        need(/new\s+JFrame\s*\(/, "Step 6: main makes a JFrame."),
      ],
      hints: [
        "Step 4 is Build it up, small program 1: style = style | Font.BOLD adds bold to whatever style already has.",
        "Step 2 (the opaque label) and the two colour lines of step 5 are small program 2: colors[colorBox.getSelectedIndex()].",
        "Steps 3 and 6 are small program 3: every control gets addActionListener(this), and actionPerformed calls one method.",
        "getSelectedItem() returns an Object: cast it with (String) or (Integer), as in small program 3.",
        "Keep the names the starter uses (sample, fontBox, sizeBox, colorBox, bgBox, boldBox, italicBox): the checker uses them.",
      ],
    }],
  },
};

export const LAB_IDS = Object.keys(EXPERIMENTS);
