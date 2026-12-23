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

import { FakeWindow, FakeButton } from "../kit/WindowBox.jsx";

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

// ─────────────────────────────────────────────────────────────────────────
// Exp 5: Two Threads (theory: Lessons 11.1-11.3)
// Thread output order is up to the scheduler: checks look at each thread's own lines.
// ─────────────────────────────────────────────────────────────────────────
const outLines = (out) => out.replace(/\r/g, "").split("\n").map((x) => x.trimEnd()).filter(Boolean);

const E5_THREAD = `class Printer extends Thread {
    public void run() {
        for (int i = 1; i <= 3; i++) {
            System.out.println("Thread class: " + i + " on " + Thread.currentThread().getName());
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Printer p = new Printer();
        p.setName("Printer");
        p.start();
        p.join();
        System.out.println("Back in " + Thread.currentThread().getName());
    }
}`;

const E5_RUNNABLE = `class Countdown implements Runnable {
    public void run() {
        for (int i = 3; i >= 1; i--) {
            System.out.println("Runnable class: " + i);
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Countdown job = new Countdown();
        Thread t = new Thread(job);
        t.start();
        t.join();
        System.out.println("Countdown done");
    }
}`;

const E5_BOTH = `class Up extends Thread {
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println("Up: " + i);
        }
    }
}

class Down implements Runnable {
    public void run() {
        for (int i = 5; i >= 1; i--) {
            System.out.println("Down: " + i);
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t1 = new Up();
        Thread t2 = new Thread(new Down());
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        System.out.println("Both threads have finished.");
    }
}`;

// Up: 1..5 in order, Down: 5..1 in order, mixed in any way, and the last line after both.
const bothCheck = (out) => {
  const l = outLines(out);
  const up = l.filter((x) => x.startsWith("Up: ")), down = l.filter((x) => x.startsWith("Down: "));
  if (!up.length && !down.length) return "No numbers came out. Did you start both threads with start()?";
  if (up.length !== 5 || up.some((x, i) => x !== `Up: ${i + 1}`)) return "The Up lines should count 1 to 5, in order.";
  if (down.length !== 5 || down.some((x, i) => x !== `Down: ${5 - i}`)) return "The Down lines should count 5 down to 1, in order. Is t2 started?";
  if (l[l.length - 1] !== "Both threads have finished.") return "The last line should be Both threads have finished. Does main join() both threads before printing it?";
  if (l.length !== 11) return `Expected 11 lines in all, got ${l.length}.`;
  return null;
};

// ─────────────────────────────────────────────────────────────────────────
// Exp 7: Thread Synchronisation (theory: Lessons 11.2, 11.4)
// ─────────────────────────────────────────────────────────────────────────
const E7_ADDER = `class Adder extends Thread {
    Counter c;

    Adder(Counter c) {
        this.c = c;
    }

    public void run() {
        for (int i = 0; i < 1000; i++) {
            c.increment();
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Counter c = new Counter();
        Adder a1 = new Adder(c);
        Adder a2 = new Adder(c);
        a1.start();
        a2.start();
        a1.join();
        a2.join();
        System.out.println("Expected: 2000");
        System.out.println("Got: " + c.count);
    }
}`;

const E7_RACE = `class Counter {
    int count = 0;

    void increment() {
        int temp = count;
        Thread.yield();
        count = temp + 1;
    }
}

` + E7_ADDER;

const E7_SYNC = `class Counter {
    int count = 0;

    synchronized void increment() {
        int temp = count;
        Thread.yield();
        count = temp + 1;
    }
}

` + E7_ADDER;

const E7_TASK = `abstract class Counter {
    int count = 0;
    abstract void increment();
}

class SafeCounter extends Counter {
    synchronized void increment() {
        count = count + 1;
    }
}

class CountTask implements Runnable {
    Counter counter;

    CountTask(Counter counter) {
        this.counter = counter;
    }

    public void run() {
        for (int i = 0; i < 1000; i++) {
            counter.increment();
        }
    }
}

public class Main {
    static int runTwoThreads(Counter counter) throws InterruptedException {
        CountTask task = new CountTask(counter);
        Thread t1 = new Thread(task);
        Thread t2 = new Thread(task);
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        return counter.count;
    }

    public static void main(String[] args) throws InterruptedException {
        System.out.println("Final count: " + runTwoThreads(new SafeCounter()));
    }
}`;

// The unsafe count changes from run to run: any count from 1000 to 2000 passes.
const raceCheck = (out) => {
  const l = outLines(out);
  if (l[0] !== "Expected: 2000") return "Line 1 should be Expected: 2000";
  const m = (l[1] || "").match(/^Got: (\d+)$/);
  if (!m) return "Line 2 should be Got: and the count.";
  if (+m[1] > 2000) return "Two threads of 1000 increments cannot give more than 2000.";
  if (+m[1] < 1000) return `Got ${m[1]}. Did both threads run 1000 times, and did main join() both before printing?`;
  return null;
};

// ─────────────────────────────────────────────────────────────────────────
// Exp 6: Student to File and Back
// ─────────────────────────────────────────────────────────────────────────
const E6_TEXT = `import java.io.*;

public class Main {
    public static void main(String[] args) {
        try (PrintWriter out = new PrintWriter(new FileWriter("name.txt"))) {
            out.println("Priya Sharma");
            System.out.println("Stored in name.txt");
        } catch (Exception e) {
            System.out.println("Error: " + e);
        }

        try (BufferedReader in = new BufferedReader(new FileReader("name.txt"))) {
            String name = in.readLine();
            System.out.println("Read back: " + name);
        } catch (Exception e) {
            System.out.println("Error: " + e);
        }
    }
}`;

const E6_WRITE = `import java.io.*;

class Student implements Serializable {
    private static final long serialVersionUID = 1L;
    int rollNo;
    String name;

    Student(int rollNo, String name) {
        this.rollNo = rollNo;
        this.name = name;
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student(101, "Priya");
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("small.dat"))) {
            out.writeObject(s);
            System.out.println("Student object stored in small.dat");
        } catch (Exception e) {
            System.out.println("Error: " + e);
        }
    }
}`;

const E6_READ = `import java.io.*;

class Student implements Serializable {
    private static final long serialVersionUID = 1L;
    int rollNo;
    String name;

    Student(int rollNo, String name) {
        this.rollNo = rollNo;
        this.name = name;
    }

    void display() {
        System.out.println("Roll No: " + rollNo);
        System.out.println("Name: " + name);
    }
}

public class Main {
    public static void main(String[] args) {
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("small.dat"))) {
            Object obj = in.readObject();
            Student s = (Student) obj;
            System.out.println("Student object read from small.dat");
            s.display();
        } catch (Exception e) {
            System.out.println("Error: " + e);
        }
    }
}`;

const E6_ENTER = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter roll number: ");
        int roll = sc.nextInt();
        sc.nextLine();
        System.out.print("Enter name: ");
        String name = sc.nextLine();
        System.out.println(roll + " is " + name);
        sc.close();
    }
}`;

// ─────────────────────────────────────────────────────────────────────────
// Exp 8: Shallow and Deep Cloning
// ─────────────────────────────────────────────────────────────────────────
const E8_CLONE = `class Address implements Cloneable {
    String city;

    Address(String city) {
        this.city = city;
    }

    @Override
    protected Object clone() throws CloneNotSupportedException {
        return super.clone();
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Address a = new Address("Trichy");
        Address same = a;
        Address copy = (Address) a.clone();
        a.city = "Chennai";
        System.out.println("same: " + same.city);
        System.out.println("copy: " + copy.city);
    }
}`;

const E8_SHALLOW = `class Address {
    String city;

    Address(String city) {
        this.city = city;
    }
}

class Employee implements Cloneable {
    String name;
    Address address;

    Employee(String name, Address address) {
        this.name = name;
        this.address = address;
    }

    Employee shallowClone() throws CloneNotSupportedException {
        return (Employee) super.clone();
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Employee original = new Employee("Ravi", new Address("Trichy"));
        Employee shallow = original.shallowClone();
        original.name = "Kumar";
        original.address.city = "Chennai";
        System.out.println("Original: " + original.name + ", " + original.address.city);
        System.out.println("Shallow: " + shallow.name + ", " + shallow.address.city);
        System.out.println("Same address? " + (original.address == shallow.address));
    }
}`;

const E8_DEEP = `class Address implements Cloneable {
    String city;

    Address(String city) {
        this.city = city;
    }

    @Override
    protected Object clone() throws CloneNotSupportedException {
        return super.clone();
    }
}

class Employee implements Cloneable {
    String name;
    Address address;

    Employee(String name, Address address) {
        this.name = name;
        this.address = address;
    }

    Employee deepClone() throws CloneNotSupportedException {
        Employee copy = (Employee) super.clone();
        copy.address = (Address) address.clone();
        return copy;
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Employee original = new Employee("Ravi", new Address("Trichy"));
        Employee deep = original.deepClone();
        original.address.city = "Chennai";
        System.out.println("Original: " + original.address.city);
        System.out.println("Deep: " + deep.address.city);
        System.out.println("Same address? " + (original.address == deep.address));
    }
}`;

// ─────────────────────────────────────────────────────────────────────────
// Exp 9: Currency Converter (GUI). spec.gui: the window opens in the page (kit/WindowBox.jsx);
// the tests' look opens it and prints what it sees (kit/javaWindow.js).
// ─────────────────────────────────────────────────────────────────────────
const E9_FORM = `import java.awt.*;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Distance Form");
        JPanel form = new JPanel(new GridLayout(2, 2, 10, 10));
        form.add(new JLabel("Kilometres:"));
        form.add(new JTextField(10));
        form.add(new JLabel(""));
        form.add(new JButton("Convert"));
        JLabel result = new JLabel("Result will be shown here", JLabel.CENTER);
        frame.add(form, BorderLayout.CENTER);
        frame.add(result, BorderLayout.SOUTH);
        frame.pack();
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const E9_CLICK = `import java.awt.Color;
import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JTextField field = new JTextField(8);
    JButton button = new JButton("Convert");
    JLabel result = new JLabel("Kilometres?");

    public Main() {
        add(field);
        add(button);
        add(result);
        button.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        try {
            double km = Double.parseDouble(field.getText().trim());
            result.setForeground(Color.BLUE);
            result.setText(km * 1000 + " metres");
        } catch (NumberFormatException ex) {
            result.setForeground(Color.RED);
            result.setText("Please enter a number");
        }
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Kilometres to metres");
        frame.add(new Main());
        frame.setSize(420, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const E9_LIST = `import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    String[] names = {"INR", "USD", "EUR"};
    double[] inRupees = {1.0, 83.50, 90.20};
    JComboBox<String> box = new JComboBox<>(names);
    JLabel label = new JLabel("Choose a currency");

    public Main() {
        add(box);
        add(label);
        box.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        int i = box.getSelectedIndex();
        label.setText(String.format("1 %s = %.2f INR", names[i], inRupees[i]));
        System.out.println("Place in the list: " + i);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Rates");
        frame.add(new Main());
        frame.setSize(320, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;

// ─────────────────────────────────────────────────────────────────────────
// Exp 10: Fonts and Colours (GUI)
// ─────────────────────────────────────────────────────────────────────────
const E10_STYLE = `import java.awt.*;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        boolean bold = true;
        boolean italic = true;
        int style = Font.PLAIN;
        if (bold) {
            style = style | Font.BOLD;
        }
        if (italic) {
            style = style | Font.ITALIC;
        }
        JLabel sample = new JLabel("Java Fonts", JLabel.CENTER);
        sample.setFont(new Font("Serif", style, 32));
        JFrame frame = new JFrame("Style");
        frame.add(sample);
        frame.setSize(300, 140);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const E10_COLOUR = `import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    String[] names = {"White", "Yellow", "Pink"};
    Color[] colors = {Color.WHITE, Color.YELLOW, Color.PINK};
    JLabel sample = new JLabel("Look behind me");
    JComboBox<String> box = new JComboBox<>(names);

    public Main() {
        sample.setOpaque(true);
        sample.setBackground(Color.WHITE);
        add(sample);
        add(box);
        box.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        sample.setBackground(colors[box.getSelectedIndex()]);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Background");
        frame.add(new Main());
        frame.setSize(320, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const E10_ALL = `import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    Integer[] sizes = {12, 20, 32};
    JLabel sample = new JLabel("Sample");
    JComboBox<Integer> sizeBox = new JComboBox<>(sizes);
    JCheckBox boldBox = new JCheckBox("Bold");

    public Main() {
        add(sample);
        add(sizeBox);
        add(boldBox);
        sizeBox.addActionListener(this);
        boldBox.addActionListener(this);
        applyChanges();
    }

    void applyChanges() {
        int style = Font.PLAIN;
        if (boldBox.isSelected()) {
            style = style | Font.BOLD;
        }
        int size = (Integer) sizeBox.getSelectedItem();
        sample.setFont(new Font("Serif", style, size));
        System.out.println("Size " + size + ", bold " + boldBox.isSelected());
    }

    public void actionPerformed(ActionEvent e) {
        applyChanges();
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("One method for all");
        frame.add(new Main());
        frame.setSize(320, 120);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const white = { background: "#fff", border: "1px solid #7a8a99", fontWeight: 400, padding: "1px 5px" };
const inRow = { display: "flex", justifyContent: "center", alignItems: "center", gap: 7, paddingTop: 6, fontSize: 12.5, fontWeight: 700 };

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

  LabExp5: [
    {
      idea: {
        title: "Way 1: extend Thread, override run(), call start()",
        text: [
          "A thread is a second path through your program that runs alongside main. Way 1: write a class that extends Thread and put the thread's work in public void run().",
          "start() makes the new thread, and the new thread calls run(). If you call run() yourself, it is an ordinary method call: it runs on main, and no new thread is made.",
          "join() makes main wait until that thread has finished. Thread.currentThread().getName() tells you which thread is running a line.",
        ],
        example: lines(
          "Printer p = new Printer();",
          "p.start();   // new thread: run() prints \"on Printer\"",
          "p.run();     // no new thread: run() prints \"on main\""),
        lesson: { unitId: "Unit11_1", label: "Lesson 11.1 (threads and the Thread class)" },
      },
      spec: {
        id: "b1", kind: "type", title: "A thread of your own",
        task: <><Q>make a Printer thread that prints three numbered lines from its own thread (named Printer), while main waits for it and then says it is back in main. The thread's name in each line proves the lines did not run on main.</Q></>,
        show: E5_THREAD, typeLines: [1, 2, 9, 13, 14], solution: E5_THREAD,
        tests: [{ expect: lines("Thread class: 1 on Printer", "Thread class: 2 on Printer", "Thread class: 3 on Printer", "Back in main") }],
        requires: [need(/extends\s+Thread\b/, "Printer extends Thread."), need(/\.start\s*\(\s*\)/, "Start the thread with start().")],
        forbids: [need(/\bp\s*\.\s*run\s*\(\s*\)/, "Call p.start(), not p.run(): run() would not make a new thread.")],
        hints: [
          "Line 9 is the class line: public class Main {",
          "class Printer extends Thread {  then  public void run() {",
          "p.start();  makes the thread; p.join();  waits for it.",
        ],
      },
    },
    {
      idea: {
        title: "Way 2: implement Runnable and hand it to a Thread",
        text: [
          "Way 2: write a class that implements Runnable. It only has the job, public void run(); it is not a thread itself.",
          "To run the job, give it to a Thread: new Thread(job). Then start() and join() as before.",
          "Why have two ways? A class can extend only one parent. A class that implements Runnable is still free to extend another class.",
        ],
        example: lines(
          "Countdown job = new Countdown();   // the job",
          "Thread t = new Thread(job);        // the worker that runs it",
          "t.start();"),
        lesson: { unitId: "Unit11_2", label: "Lesson 11.2 (Runnable, join and sleep)" },
      },
      spec: {
        id: "b2", kind: "type", title: "A job for a thread",
        task: <><Q>count down 3, 2, 1 in a thread made from a Runnable job, and print <code>Countdown done</code> only after the thread has finished.</Q></>,
        show: E5_RUNNABLE, typeLines: [1, 10, 12, 13], solution: E5_RUNNABLE,
        tests: [{ expect: lines("Runnable class: 3", "Runnable class: 2", "Runnable class: 1", "Countdown done") }],
        requires: [need(/implements\s+Runnable\b/, "Countdown implements Runnable."), need(/new\s+Thread\s*\(\s*job\s*\)/, "Give the job to a Thread: new Thread(job).")],
        forbids: [need(/\bjob\s*\.\s*run\s*\(\s*\)/, "Start the Thread with t.start(); job.run() would run on main.")],
        hints: [
          "Line 10 is the main method line: public static void main(String[] args) throws InterruptedException {",
          "class Countdown implements Runnable {",
          "Thread t = new Thread(job);  then  t.start();",
        ],
      },
    },
    {
      idea: {
        title: "Two threads at once, and who goes first",
        text: [
          "Start two threads and they run at the same time. Which one prints first, and whether their lines mix, is up to the scheduler, and it can change from run to run.",
          "What stays fixed: each thread's own lines come in its own order (Up counts up, Down counts down).",
          "Start both threads first, then join() both. Only then is main sure that both have finished.",
        ],
        example: lines(
          "t1.start(); t2.start();   // both running now",
          "t1.join();  t2.join();    // main waits for both",
          "System.out.println(\"Both threads have finished.\");"),
        lessons: [{ unitId: "Unit11_2", label: "Lesson 11.2 (join)" }, { unitId: "Unit11_3", label: "Lesson 11.3 (the thread life cycle)" }],
      },
      spec: {
        id: "b3", kind: "type", title: "Up and Down together",
        task: <><Q>run a Thread subclass that counts up 1 to 5 and a Runnable that counts down 5 to 1 at the same time, and print <code>Both threads have finished.</code> as the very last line.</Q></>,
        show: E5_BOTH, typeLines: [19, 20, 22, 24, 25], solution: E5_BOTH,
        expectNote: { sample: lines("Up: 1", "Up: 2", "Up: 3", "Up: 4", "Up: 5", "Down: 5", "Down: 4", "Down: 3", "Down: 2", "Down: 1", "Both threads have finished."), note: "The Up and Down lines may come in another order, or mixed. Each count keeps its own order, and the last line is always last." },
        tests: [{ label: "Both threads", check: bothCheck }],
        requires: [need(/\.join\s*\(\s*\)[\s\S]*\.join\s*\(\s*\)/, "Wait for both threads with join().")],
        hints: [
          "Thread t1 = new Up();  and  Thread t2 = new Thread(new Down());",
          "t2.start();  and later  t2.join();",
          "Line 25 prints the last line: System.out.println(\"Both threads have finished.\");",
        ],
      },
    },
  ],
  LabExp6: [
    {
      idea: {
        title: "A file keeps what memory forgets",
        text: [
          "When a program ends, its variables are gone. What it wrote in a file stays, and any program can read it later.",
          "Open a file inside try ( ... ), and Java closes it for you at the end. Closing matters: it is what puts your data safely in the file.",
          "A file may be missing or locked, so opening one can throw an exception. Java makes you deal with it: here a catch prints the error. (import java.io.*; brings in every class of the java.io package.)",
        ],
        example: lines(
          "try (PrintWriter out = new PrintWriter(new FileWriter(\"name.txt\"))) {",
          "    out.println(\"Priya Sharma\");   // goes into the file, not on the screen",
          "}                                  // closed here"),
        lesson: { unitId: "Unit12_1", label: "Lesson 12.1 (writing and reading files)" },
      },
      spec: {
        id: "b1", kind: "type", title: "One line into a file and back",
        task: <><Q>store a student's name in the file <code>name.txt</code>, then open the file again and show the name that was read from it.</Q></>,
        show: E6_TEXT, typeLines: [3, 5, 6, 12, 13], solution: E6_TEXT,
        tests: [{ expect: lines("Stored in name.txt", "Read back: Priya Sharma") }],
        requires: [need(/new\s+FileWriter\s*\(\s*"name\.txt"\s*\)/, "Write to name.txt with new FileWriter(\"name.txt\")."), need(/new\s+FileReader\s*\(\s*"name\.txt"\s*\)/, "Read name.txt with new FileReader(\"name.txt\").")],
        hints: [
          "Line 3 is the class line: public class Main {",
          "try (PrintWriter out = new PrintWriter(new FileWriter(\"name.txt\"))) {  then  out.println(\"Priya Sharma\");",
          "try (BufferedReader in = new BufferedReader(new FileReader(\"name.txt\"))) {  then  String name = in.readLine();",
        ],
      },
    },
    {
      idea: {
        title: "Serializable: a whole object into a file",
        text: [
          "println can only write text. ObjectOutputStream writes a whole object, all its fields at once, as bytes. This is called serialization.",
          "The object's class must say implements Serializable. It has no methods to write: it only gives permission.",
          "serialVersionUID is the version number of the class. It is saved with the object, so that the program that reads the file can check it has the same class.",
        ],
        example: lines(
          "class Student implements Serializable { ... }",
          "",
          "new FileOutputStream(\"small.dat\")     // opens the file for bytes",
          "new ObjectOutputStream( ... )          // turns objects into bytes",
          "out.writeObject(s);                    // saves s"),
        lesson: { unitId: "Unit12_5", label: "Lesson 12.5 (serialization)" },
      },
      spec: {
        id: "b2", kind: "type", title: "Store a student object",
        task: <><Q>make a student with roll number 101 and the name Priya, and store the whole object in the file <code>small.dat</code> with one call.</Q></>,
        show: E6_WRITE, typeLines: [3, 4, 15, 17, 18], solution: E6_WRITE,
        tests: [{ expect: "Student object stored in small.dat" }],
        requires: [need(/implements\s+Serializable\b/, "Student implements Serializable."), need(/\.writeObject\s*\(\s*s\s*\)/, "Save the object with out.writeObject(s).")],
        hints: [
          "class Student implements Serializable {  then  private static final long serialVersionUID = 1L;",
          "Line 15 is the main method line: public static void main(String[] args) {",
          "try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(\"small.dat\"))) {  then  out.writeObject(s);",
        ],
      },
    },
    {
      idea: {
        title: "Another program reads the object back",
        text: [
          "ObjectInputStream does the reverse: readObject() builds the object again from the bytes. This is deserialization.",
          "readObject() can return an object of any class, so its type is Object. Cast it: (Student) obj.",
          "The reading program needs the same Student class: same name, same fields, same serialVersionUID.",
        ],
        example: lines(
          "Object obj = in.readObject();   // some object",
          "Student s = (Student) obj;      // I know it is a Student",
          "s.display();"),
        lessons: [{ unitId: "Unit12_5", label: "Lesson 12.5 (serialization)" }, { unitId: "Unit10_7", label: "Lesson 10.7 (casting back from Object)" }],
      },
      spec: {
        id: "b3", kind: "type", title: "Read the student back",
        task: <><Q>this is a second program: it never makes a student itself. Read the object that program 2 stored in <code>small.dat</code> and display it. (The file is put in place before each run, just as program 2 leaves it.)</Q></>,
        show: E6_READ, typeLines: [21, 22, 23, 24, 25], solution: E6_READ, setup: { code: E6_WRITE },
        tests: [{ expect: lines("Student object read from small.dat", "Roll No: 101", "Name: Priya") }, {
          hidden: true, label: "Another student in the file", why: "Show what the file holds.",
          setup: { code: E6_WRITE.replace('101, "Priya"', '202, "Kavin"') }, expect: lines("Student object read from small.dat", "Roll No: 202", "Name: Kavin"),
        }],
        requires: [need(/\.readObject\s*\(\s*\)/, "Read the object with in.readObject()."), need(/\(\s*Student\s*\)/, "Cast it: (Student) obj.")],
        forbids: [need(/new\s+Student\s*\(/, "Don't make a new Student here: read it from the file.")],
        hints: [
          "try (ObjectInputStream in = new ObjectInputStream(new FileInputStream(\"small.dat\"))) {",
          "Object obj = in.readObject();  then  Student s = (Student) obj;",
          "Line 24 prints: System.out.println(\"Student object read from small.dat\");  and line 25 calls s.display();",
        ],
      },
    },
    {
      idea: {
        title: "The Enter that nextInt() leaves behind",
        text: [
          "The user types 101 and presses Enter. nextInt() takes the 101 and leaves the Enter waiting.",
          "nextLine() reads up to the next Enter. So straight after nextInt() it finds that one, and gives you an empty name.",
          "The cure is one extra sc.nextLine(); after the number, to read the Enter away. Then nextLine() reads the whole name, spaces too.",
        ],
        example: lines(
          "int roll = sc.nextInt();       // takes 101, leaves Enter",
          "sc.nextLine();                 // takes the Enter away",
          "String name = sc.nextLine();   // Priya Sharma"),
        lesson: { unitId: "Unit7_0", label: "Lesson 7.0 (keyboard input with Scanner)" },
      },
      spec: {
        id: "b4", kind: "type", title: "A number, then a full name",
        task: <><Q>read a roll number, then a full name with a space in it, and print them together: <code>101 is Priya Sharma</code>.</Q></>,
        show: E6_ENTER, typeLines: [7, 8, 10, 13], solution: E6_ENTER,
        tests: [
          { inputs: ["101", "Priya Sharma"], expect: lines("Enter roll number: 101", "Enter name: Priya Sharma", "101 is Priya Sharma") },
          { hidden: true, inputs: ["202", "Kavin Raj"], expect: lines("Enter roll number: 202", "Enter name: Kavin Raj", "202 is Kavin Raj") },
        ],
        requires: [need(/nextInt\s*\(\s*\)[\s\S]*nextLine\s*\(\s*\)[\s\S]*nextLine\s*\(\s*\)/, "Read the Enter away with one extra sc.nextLine();")],
        hints: [
          "int roll = sc.nextInt();",
          "sc.nextLine();  on a line of its own, then later  String name = sc.nextLine();",
          "Line 13 is a closing }",
        ],
      },
    },
  ],
  LabExp7: [
    {
      idea: {
        title: "The race: two threads, one counter",
        text: [
          "count = count + 1 is three steps: read count, add 1, write it back. If the other thread runs between the read and the write, it writes its own count, and one update is lost.",
          "Here the three steps are written out, with Thread.yield() between the read and the write: yield() lets the other thread in, so the race shows every time. (On a multi-core computer it happens even without yield().)",
          "Two threads each add 1 a thousand times to the same counter. You expect 2000. Run it a few times and look.",
        ],
        example: lines(
          "int temp = count;   // A reads 5",
          "Thread.yield();     // B reads 5, writes 6",
          "count = temp + 1;   // A writes 6: B's update is lost"),
        lesson: { unitId: "Unit11_4", label: "Lesson 11.4 (race conditions and synchronized)" },
      },
      spec: {
        id: "b1", kind: "type", title: "Watch updates vanish",
        task: <><Q>let two threads add 1 to the same counter 1000 times each, with a gap between reading and writing the count, and print the count you expected (2000) and the count you got. Run it more than once: the count you get is usually less than 2000 and changes from run to run.</Q></>,
        show: E7_RACE, typeLines: [5, 6, 7, 25, 35], solution: E7_RACE,
        expectNote: { label: "EXPECTED OUTPUT (THE SECOND NUMBER CHANGES FROM RUN TO RUN)", sample: lines("Expected: 2000", "Got: 1497"), note: "Any count up to 2000 passes. Below 2000 means updates were lost." },
        tests: [{ label: "Counts", check: raceCheck }],
        requires: [need(/Thread\s*\.\s*yield\s*\(\s*\)/, "Call Thread.yield(); between the read and the write.")],
        hints: [
          "int temp = count;  then  Thread.yield();  then  count = temp + 1;",
          "Line 25 is the class line: public class Main {",
          "Line 35 prints the count: System.out.println(\"Got: \" + c.count);",
        ],
      },
    },
    {
      idea: {
        title: "synchronized: one thread at a time",
        text: [
          "Mark the method synchronized and each Counter object gets a lock. A thread must hold the lock to run the method; any other thread that calls a synchronized method on the same object waits.",
          "So the read, the yield and the write happen together, and no update is lost: 2000 every time.",
          "A synchronized block does the same for just a few lines: synchronized (this) { ... }.",
        ],
        example: lines(
          "synchronized void increment() {",
          "    int temp = count;",
          "    Thread.yield();      // the other thread waits outside",
          "    count = temp + 1;",
          "}"),
        lesson: { unitId: "Unit11_4", label: "Lesson 11.4 (race conditions and synchronized)" },
      },
      spec: {
        id: "b2", kind: "type", title: "Lock the counter",
        task: <><Q>the same two threads and the same counter, but no update may be lost: the count must be exactly 2000 on every run.</Q></>,
        show: E7_SYNC, typeLines: [4, 26, 31, 33, 35], solution: E7_SYNC,
        tests: [{ expect: lines("Expected: 2000", "Got: 2000") }],
        requires: [need(/synchronized\s+void\s+increment/, "Mark increment() synchronized.")],
        hints: [
          "synchronized void increment() {",
          "Line 26 is the main method line: public static void main(String[] args) throws InterruptedException {",
          "a2.start();  and  a2.join();  then  System.out.println(\"Got: \" + c.count);",
        ],
      },
    },
    {
      idea: {
        title: "One task, two threads",
        text: [
          "The lab program puts the job in a class of its own: CountTask implements Runnable. It keeps the counter it is given and calls increment() in run().",
          "Give the same task object to two threads, and both threads work on the same counter.",
          "Counter is abstract (Lesson 9.4): runTwoThreads works for any counter, so the lab calls it once with an unsafe counter and once with a safe one.",
        ],
        example: lines(
          "CountTask task = new CountTask(counter);",
          "Thread t1 = new Thread(task);",
          "Thread t2 = new Thread(task);   // same task, same counter"),
        lessons: [{ unitId: "Unit11_2", label: "Lesson 11.2 (Runnable)" }, { unitId: "Unit9_4", label: "Lesson 9.4 (abstract classes)" }],
      },
      spec: {
        id: "b3", kind: "type", title: "A task shared by two threads",
        task: <><Q>write the counting job as a Runnable class, run it on two threads that share one safe counter, and print the final count (2000) returned by a method that waits for both threads.</Q></>,
        show: E7_TASK, typeLines: [3, 12, 28, 30, 39], solution: E7_TASK,
        tests: [{ expect: "Final count: 2000" }],
        requires: [need(/class\s+CountTask\s+implements\s+Runnable\b/, "CountTask implements Runnable."), need(/new\s+Thread\s*\(\s*task\s*\)/, "Give the task to each Thread: new Thread(task).")],
        hints: [
          "abstract void increment();  has no body, just a ;",
          "class CountTask implements Runnable {  and  CountTask task = new CountTask(counter);",
          "Thread t2 = new Thread(task);  and line 39 prints: System.out.println(\"Final count: \" + runTwoThreads(new SafeCounter()));",
        ],
      },
    },
  ],
  LabExp8: [
    {
      idea: {
        title: "clone(): a real copy, not a second name",
        text: [
          "same = a; does not copy anything. Now two names point to one object, and a change shows through both.",
          "clone() makes a new object with the same values. Every class inherits it from Object, and super.clone() does the work.",
          "The class must say implements Cloneable, or super.clone() throws CloneNotSupportedException. clone() returns an Object, so cast the result.",
        ],
        example: lines(
          "Address same = a;                   // one object, two names",
          "Address copy = (Address) a.clone(); // two objects"),
        lessons: [{ unitId: "Unit12_3", label: "Lesson 12.3 (shallow and deep cloning)" }, { unitId: "Unit10_7", label: "Lesson 10.7 (the Object class)" }],
      },
      spec: {
        id: "b1", kind: "type", title: "Copy an address",
        task: <><Q>an address gets a second name (<code>same</code>) and a clone (<code>copy</code>). Then its city changes from Trichy to Chennai. Which of the two still says Trichy?</Q></>,
        show: E8_CLONE, typeLines: [1, 9, 10, 14, 18], solution: E8_CLONE,
        tests: [{ expect: lines("same: Chennai", "copy: Trichy") }],
        requires: [need(/implements\s+Cloneable\b/, "Address implements Cloneable."), need(/super\s*\.\s*clone\s*\(\s*\)/, "clone() returns super.clone().")],
        hints: [
          "class Address implements Cloneable {  and line 14 is  public class Main {",
          "protected Object clone() throws CloneNotSupportedException {  then  return super.clone();",
          "Address copy = (Address) a.clone();",
        ],
      },
    },
    {
      idea: {
        title: "Shallow copy: the inner object is shared",
        text: [
          "An Employee has an Address inside. The field address does not hold the Address itself, only a reference to it, like an arrow.",
          "super.clone() copies every field as it is. The arrow is copied, the Address is not. So both employees point to the same Address.",
          "Change the original's name: the copy keeps its own. Change the original's city: the copy's city changes too.",
        ],
        example: lines(
          "original ---> [Ravi, address] ---+",
          "                                 +---> [Trichy]",
          "shallow  ---> [Ravi, address] ---+"),
        lesson: { unitId: "Unit12_3", label: "Lesson 12.3 (shallow and deep cloning)" },
      },
      spec: {
        id: "b2", kind: "type", title: "One address, two employees",
        task: <><Q>make a shallow copy of an employee, then change the original's name and city. Does the copy keep the old name? The old city?</Q></>,
        show: E8_SHALLOW, typeLines: [9, 19, 24, 26, 28], solution: E8_SHALLOW,
        tests: [{ expect: lines("Original: Kumar, Chennai", "Shallow: Ravi, Chennai", "Same address? true") }],
        requires: [need(/\(\s*Employee\s*\)\s*super\s*\.\s*clone\s*\(\s*\)/, "Return (Employee) super.clone().")],
        hints: [
          "class Employee implements Cloneable {  and  return (Employee) super.clone();",
          "Line 24 is the main method line: public static void main(String[] args) throws CloneNotSupportedException {",
          "Employee shallow = original.shallowClone();  and  original.address.city = \"Chennai\";",
        ],
      },
    },
    {
      idea: {
        title: "Deep copy: an address of its own",
        text: [
          "Start with the shallow copy, then give the copy its own Address: a clone of the original's.",
          "That is one more line. For it, Address must be cloneable too.",
          "Now nothing is shared. Change the original as you like: the deep copy stays as it was.",
        ],
        example: lines(
          "Employee copy = (Employee) super.clone();  // shallow so far",
          "copy.address = (Address) address.clone();  // its own Address",
          "return copy;"),
        lesson: { unitId: "Unit12_3", label: "Lesson 12.3 (shallow and deep cloning)" },
      },
      spec: {
        id: "b3", kind: "type", title: "Two addresses, two employees",
        task: <><Q>copy an employee so completely that changing the original's city from Trichy to Chennai leaves the copy in Trichy.</Q></>,
        show: E8_DEEP, typeLines: [24, 25, 26, 33, 36], solution: E8_DEEP,
        tests: [{ expect: lines("Original: Chennai", "Deep: Trichy", "Same address? false") }],
        requires: [need(/address\s*\.\s*clone\s*\(\s*\)/, "Clone the address too: address.clone().")],
        hints: [
          "Employee copy = (Employee) super.clone();",
          "copy.address = (Address) address.clone();  then  return copy;",
          "Employee deep = original.deepClone();  and line 36 prints: System.out.println(\"Deep: \" + deep.address.city);",
        ],
      },
    },
  ],

  LabExp9: [
    {
      idea: {
        title: "A form: a grid in the middle, the result below",
        text: [
          "A window is a JFrame. It has five places (BorderLayout); you will use CENTER and SOUTH. Each place holds one part.",
          "To put several parts in the centre, put them on a JPanel first. A GridLayout(2, 2, 10, 10) makes 2 rows and 2 columns of equal cells, with gaps of 10 pixels. add fills it row by row.",
          "An empty JLabel(\"\") keeps a cell free. pack() makes the frame just as big as its contents need.",
        ],
        example: lines(
          "JPanel form = new JPanel(new GridLayout(2, 2, 10, 10));",
          "frame.add(form, BorderLayout.CENTER);",
          "frame.add(result, BorderLayout.SOUTH);"),
        lessons: [{ unitId: "Unit13_1", label: "Lesson 13.1 (frames)" }, { unitId: "Unit13_5", label: "Lesson 13.5 (layout managers)" }],
      },
      spec: {
        id: "b1", kind: "type", gui: true, title: "Lay out a form",
        task: <><Q>how do you place a label, a text field and a button in neat rows, with a line for the result below them?</Q> (The button does nothing yet.)</>,
        show: E9_FORM, typeLines: [4, 7, 9, 13, 14, 17], solution: E9_FORM,
        picture: <FakeWindow title="Distance Form" width={250} height={84}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, fontSize: 12.5, fontWeight: 700, alignItems: "center" }}><span>Kilometres:</span><div style={{ ...white, height: 20 }} /><span /><FakeButton>Convert</FakeButton></div><div style={{ textAlign: "center", fontSize: 12.5, fontWeight: 700, paddingTop: 5 }}>Result will be shown here</div></FakeWindow>,
        tests: [{ label: "Your window", look: `FhT.describe(f.getContentPane(), "");`, expect: lines("BorderLayout", "  CENTER: JPanel", "    GridLayout 2 x 2", "      JLabel [Kilometres:]", "      JTextField []", "      JLabel []", "      JButton [Convert]", "  SOUTH: JLabel [Result will be shown here]") }],
        hints: [
          "Line 4 is the class line: public class Main {",
          "JPanel form = new JPanel(new GridLayout(2, 2, 10, 10));  and  form.add(new JTextField(10));",
          "frame.add(form, BorderLayout.CENTER);  frame.add(result, BorderLayout.SOUTH);  and last  frame.setVisible(true);",
        ],
      },
    },
    {
      idea: {
        title: "A click reads the text field",
        text: [
          "The button must know whom to call. The panel implements ActionListener and signs up: button.addActionListener(this). At each click Java calls its method actionPerformed.",
          "getText() always gives a String. Double.parseDouble turns \"2.5\" into the number 2.5.",
          "For a text such as abc it throws a NumberFormatException. Catch it, and tell the user in red.",
        ],
        example: lines(
          "button.addActionListener(this);",
          "double km = Double.parseDouble(field.getText().trim());"),
        lessons: [{ unitId: "Unit13_6", label: "Lesson 13.6 (event handling)" }, { unitId: "UnitTK_1", label: "Lesson TK.1 (parseDouble)" }],
      },
      spec: {
        id: "b2", kind: "type", gui: true, title: "Kilometres to metres",
        task: <><Q>the user types 2.5 and clicks Convert. How does your program get that number, and what does it do when the user types abc?</Q></>,
        show: E9_CLICK, typeLines: [5, 14, 17, 19, 21, 24, 28], solution: E9_CLICK,
        picture: <FakeWindow title="Kilometres to metres" width={330} height={42}><div style={inRow}><span style={{ ...white, width: 70 }}>2.5</span><FakeButton>Convert</FakeButton><span style={{ color: "#00f" }}>2500.0 metres</span></div></FakeWindow>,
        tests: [{ label: "The checker types and clicks", look: `javax.swing.JTextField t = FhT.find(f, javax.swing.JTextField.class, 1);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
for (String s : new String[] {"2.5", "abc", " 12 "}) {
t.setText(s);
FhT.button(f, "Convert").doClick();
System.out.println("[" + s + "] " + l.getText() + " (" + FhT.colour(l.getForeground()) + ")");
}`, expect: lines("[2.5] 2500.0 metres (blue)", "[abc] Please enter a number (red)", "[ 12 ] 12000.0 metres (blue)") }],
        requires: [need(/addActionListener\s*\(\s*this\s*\)/, "Sign the panel up with the button: button.addActionListener(this).")],
        hints: [
          "public class Main extends JPanel implements ActionListener {  and  button.addActionListener(this);",
          "public void actionPerformed(ActionEvent e) {  and  double km = Double.parseDouble(field.getText().trim());",
          "result.setText(km * 1000 + \" metres\");  result.setText(\"Please enter a number\");  Line 28 is the main method line.",
        ],
      },
    },
    {
      idea: {
        title: "A list to choose from: JComboBox",
        text: [
          "A JComboBox shows one item and opens a list. You give it an array of names. It tells its listener whenever the user chooses.",
          "getSelectedIndex() gives the place of the chosen item: 0 for the first. With the same place you can look into a second array, where the rates are.",
          "Two arrays that belong together place by place are called parallel arrays. String.format(\"%.2f\", x) shows two digits after the point.",
        ],
        example: lines(
          "names:     INR    USD    EUR",
          "inRupees:  1.0    83.50  90.20",
          "place:     0      1      2"),
        lessons: [{ unitId: "Unit13_6", label: "Lesson 13.6 (more sources)" }, { unitId: "UnitTK_2", label: "Lesson TK.2 (String.format)" }],
      },
      spec: {
        id: "b3", kind: "type", gui: true, title: "The rate of the chosen currency",
        task: <><Q>the user picks USD from a list. How does the program find the rate that belongs to it?</Q> (The rates are sample values.)</>,
        show: E9_LIST, typeLines: [7, 13, 17, 18, 19], solution: E9_LIST,
        picture: <FakeWindow title="Rates" width={250} height={42}><div style={inRow}><span style={white}>USD ▾</span>1 USD = 83.50 INR</div></FakeWindow>,
        tests: [{ label: "The checker chooses USD, EUR, INR", look: `javax.swing.JComboBox b = FhT.find(f, javax.swing.JComboBox.class, 1);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
for (int i : new int[] {1, 2, 0}) {
b.setSelectedIndex(i);
System.out.println(l.getText());
}`, expect: lines("Place in the list: 1", "1 USD = 83.50 INR", "Place in the list: 2", "1 EUR = 90.20 INR", "Place in the list: 0", "1 INR = 1.00 INR") }],
        requires: [need(/getSelectedIndex\s*\(\s*\)/, "Ask the box for the chosen place: box.getSelectedIndex().")],
        hints: [
          "JComboBox<String> box = new JComboBox<>(names);",
          "box.addActionListener(this);  and  int i = box.getSelectedIndex();",
          "label.setText(String.format(\"1 %s = %.2f INR\", names[i], inRupees[i]));  then  System.out.println(\"Place in the list: \" + i);",
        ],
      },
    },
  ],

  LabExp10: [
    {
      idea: {
        title: "Build the style bit by bit",
        text: [
          "A Font has a name, a style and a size. The style is an int: Font.PLAIN is 0, Font.BOLD is 1, Font.ITALIC is 2.",
          "Start with PLAIN and add what the user wants. style | Font.BOLD switches bold on and leaves the rest as it is.",
          "Then make the font and put it on the label with setFont.",
        ],
        example: lines(
          "int style = Font.PLAIN;",
          "style = style | Font.BOLD;",
          "sample.setFont(new Font(\"Serif\", style, 32));"),
        lesson: { unitId: "Unit13_2", label: "Lesson 13.2 (fonts)" },
      },
      spec: {
        id: "b1", kind: "type", gui: true, title: "Bold, italic, or both",
        task: <><Q>two switches, <code>bold</code> and <code>italic</code>, can each be true or false. How do you make one style out of them, whatever they are?</Q></>,
        show: E10_STYLE, typeLines: [4, 8, 10, 13, 16], solution: E10_STYLE,
        picture: <FakeWindow title="Style" width={240} height={80} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontStyle: "italic", fontSize: 28 }}>Java Fonts</span></FakeWindow>,
        tests: [{ label: "Your label", look: `javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
System.out.println(l.getText() + ": " + FhT.font(l.getFont()));`, expect: "Java Fonts: Serif bold italic 32" }],
        requires: [need(/style\s*(=\s*style\s*\|\s*Font\s*\.\s*BOLD|\|=\s*Font\s*\.\s*BOLD)/, "Add bold to the style with |: style = style | Font.BOLD.")],
        hints: [
          "public class Main {  and  int style = Font.PLAIN;",
          "style = style | Font.BOLD;  and  style = style | Font.ITALIC;",
          "sample.setFont(new Font(\"Serif\", style, 32));",
        ],
      },
    },
    {
      idea: {
        title: "Choose a colour by its name",
        text: [
          "The user chooses a word, Yellow. The program needs a Color. Keep two arrays in the same order, one with the names and one with the colours.",
          "getSelectedIndex() gives the place in the first array, and colors[that place] is the colour.",
          "A JLabel is see-through. Only after setOpaque(true) does it paint its background.",
        ],
        example: lines(
          "sample.setOpaque(true);",
          "sample.setBackground(colors[box.getSelectedIndex()]);"),
        lessons: [{ unitId: "Unit13_3", label: "Lesson 13.3 (colours)" }, { unitId: "Unit13_6", label: "Lesson 13.6 (event handling)" }],
      },
      spec: {
        id: "b2", kind: "type", gui: true, title: "A label that changes its background",
        task: <><Q>the user picks Yellow or Pink from a list. How does the word become a colour behind the text?</Q></>,
        show: E10_COLOUR, typeLines: [7, 12, 16, 20, 23], solution: E10_COLOUR,
        picture: <FakeWindow title="Background" width={250} height={42}><div style={inRow}><span style={{ background: "#ff0" }}>Look behind me</span><span style={white}>Yellow ▾</span></div></FakeWindow>,
        tests: [{ label: "The checker chooses Yellow, Pink, White", look: `javax.swing.JComboBox b = FhT.find(f, javax.swing.JComboBox.class, 1);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
for (int i : new int[] {1, 2, 0}) {
b.setSelectedIndex(i);
System.out.println(b.getSelectedItem() + ": you see " + FhT.pixel(l, 0, 0));
}`, expect: lines("Yellow: you see yellow", "Pink: you see pink", "White: you see white") }],
        hints: [
          "Color[] colors = {Color.WHITE, Color.YELLOW, Color.PINK};  in the same order as the names",
          "sample.setOpaque(true);  and  box.addActionListener(this);",
          "sample.setBackground(colors[box.getSelectedIndex()]);  Line 23 is the main method line.",
        ],
      },
    },
    {
      idea: {
        title: "Many controls, one method",
        text: [
          "With a size list, a Bold box and more, you could write a listener for each. Simpler: every control calls the same method, and that method reads all of them again.",
          "isSelected() tells whether a check box is ticked. getSelectedItem() gives the chosen item, but as an Object, so cast it: (Integer) sizeBox.getSelectedItem().",
          "Call the method once in the constructor too. Then the window starts out right.",
        ],
        example: lines(
          "sizeBox.addActionListener(this);   // both call",
          "boldBox.addActionListener(this);   // actionPerformed",
          "int size = (Integer) sizeBox.getSelectedItem();"),
        lessons: [{ unitId: "Unit13_6", label: "Lesson 13.6 (more sources)" }, { unitId: "Unit10_7", label: "Lesson 10.7 (casting back from Object)" }],
      },
      spec: {
        id: "b3", kind: "type", gui: true, title: "Size and Bold together",
        task: <><Q>the user changes the size or ticks Bold, in any order. How does the sample text always show both choices?</Q></>,
        show: E10_ALL, typeLines: [16, 22, 25, 26, 27, 31], solution: E10_ALL,
        picture: <FakeWindow title="One method for all" width={270} height={50}><div style={inRow}><span style={{ fontFamily: "Georgia, serif", fontSize: 22 }}>Sample</span><span style={white}>20 ▾</span><span>☑ Bold</span></div></FakeWindow>,
        tests: [{ label: "The checker chooses 20, ticks Bold, chooses 32, clears Bold", look: `javax.swing.JComboBox b = FhT.find(f, javax.swing.JComboBox.class, 1);
javax.swing.JCheckBox c = FhT.find(f, javax.swing.JCheckBox.class, 1);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
System.out.println("Start: " + FhT.font(l.getFont()));
b.setSelectedIndex(1);
System.out.println("Label: " + FhT.font(l.getFont()));
c.doClick();
System.out.println("Label: " + FhT.font(l.getFont()));
b.setSelectedIndex(2);
System.out.println("Label: " + FhT.font(l.getFont()));
c.doClick();
System.out.println("Label: " + FhT.font(l.getFont()));`, expect: lines("Size 12, bold false", "Start: Serif plain 12", "Size 20, bold false", "Label: Serif plain 20", "Size 20, bold true", "Label: Serif bold 20", "Size 32, bold true", "Label: Serif bold 32", "Size 32, bold false", "Label: Serif plain 32") }],
        hints: [
          "boldBox.addActionListener(this);  and  if (boldBox.isSelected()) {",
          "int size = (Integer) sizeBox.getSelectedItem();  then  sample.setFont(new Font(\"Serif\", style, size));",
          "System.out.println(\"Size \" + size + \", bold \" + boldBox.isSelected());  and in actionPerformed:  applyChanges();",
        ],
      },
    },
  ],
};

export const buildUpOf = (unitId) => BUILD_UP[unitId] || [];
