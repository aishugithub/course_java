// Unit III, Assignment 2: logic and coding (syllabus Unit III: Modules 10 and 11).
// An assignment that everyone finishes (src/kit/AssignmentShell.jsx): a wrong
// choice brings a hint, a program can be guided line by line. Off until the
// teacher opens the T3A module in the admin console.
// Keep the questions in `const quiz = [...]` with double-quoted q: the course
// manifest reads them from there. In a program spec `kind` comes before `id`.
// Comment lines in a solution are what the line-by-line guide shows for the code
// line under them. A starter gives main, so the class and method names are clear.
// Thread programs join their threads and lock shared data: the output is fixed.

import AssignmentShell from "../kit/AssignmentShell.jsx";

const Q = ({ children }) => <><strong>The question:</strong> {children}</>;

const quiz = [
  // ── Part A: choose the answer ──
  { q: "What does this print?",
    code: `class Printer {
    static void show(int n) { System.out.print("int "); }
    static void show(double d) { System.out.print("double "); }
    static void show(String s) { System.out.print("text "); }
}
// in main:
Printer.show(4);
Printer.show(4 / 8.0);
Printer.show("4" + 4);`,
    options: ["int double text", "int int text", "int double int", "double double text"],
    answer: 0,
    hints: ["Java picks the version by the TYPE of the argument. Work out the type of each argument first.",
      "4 / 8.0 has a double in it. And \"4\" + 4 starts with a String."],
    explain: "4 is an int. 4 / 8.0 is 0.5, a double. \"4\" + 4 joins into the String \"44\". Overloading looks at these types, and the choice is made at compile time." },
  { q: "What does this print?",
    code: `class Cake {
    int candles;
    Cake() { this(3); System.out.print("plain "); }
    Cake(int c) { candles = c; System.out.print("candles" + c + " "); }
}
// in main:
new Cake();
new Cake(8);`,
    options: ["plain candles8", "candles3 plain candles8", "plain candles3 candles8", "candles3 candles8"],
    answer: 1,
    hints: ["The first line of Cake() is this(3). Where does Java go before it prints plain?",
      "this(3) runs the other constructor completely, then the rest of Cake() goes on. new Cake(8) goes straight to the second constructor."],
    explain: "new Cake() first runs this(3): candles3, then prints plain. new Cake(8) runs only the second constructor: candles8." },
  { q: "What does this print?",
    code: `class Shop {
    int price() { return 50; }
    void bill() { System.out.print(price() * 2 + " "); }
}
class SaleShop extends Shop {
    int price() { return 40; }
}
// in main:
Shop s = new Shop();
s.bill();
s = new SaleShop();
s.bill();`,
    options: ["100 100", "80 80", "100 80", "80 100"],
    answer: 2,
    hints: ["The same variable s holds two different objects, one after the other. Which class is each object?",
      "bill() is written in Shop, but the call price() inside it looks at the object. For the second object, which price() is found first?"],
    explain: "The first object is a Shop: 50 * 2 = 100. The second is a SaleShop, so its own price() runs even from inside bill(): 40 * 2 = 80." },
  { q: "What does this print?",
    code: `try {
    System.out.print("A ");
    int[] a = new int[2];
    a[2] = 7;
    System.out.print("B ");
} catch (ArithmeticException e) {
    System.out.print("C ");
} catch (RuntimeException e) {
    System.out.print("D ");
} finally {
    System.out.print("E ");
}
System.out.print("F");`,
    options: ["A B E F", "A C E F", "A D E", "A D E F"],
    answer: 3,
    hints: ["new int[2] has the boxes 0 and 1 only. What happens at a[2], and what is skipped?",
      "The exception is an ArrayIndexOutOfBoundsException. It is not an ArithmeticException, but it is a child of RuntimeException. After finally, does the program go on?"],
    explain: "a[2] throws, so B is skipped. The first catch does not fit and the second one does: D. finally always runs: E. The problem was handled, so the program goes on: F." },
  { q: "What does this print?",
    code: `class Lab {
    static int test(String s) {
        try {
            return Integer.parseInt(s);
        } catch (NumberFormatException e) {
            return -1;
        } finally {
            System.out.print("done ");
        }
    }
}
// in main:
int x = Lab.test("12") + Lab.test("1x");
System.out.println(x);`,
    options: ["done done 11", "11 done done", "done 11", "done done 12"],
    answer: 0,
    hints: ["finally runs even when the try or the catch has a return. How many times is test() called?",
      "test(\"12\") gives 12 and test(\"1x\") gives -1. Both calls finish before x is printed."],
    explain: "Each call prints done on its way out, even though it returns. Then x = 12 + (-1) = 11 is printed: done done 11." },
  { q: "What does this print?",
    code: `class Oven {
    static void heat(int t) throws Exception {
        System.out.print("heat" + t + " ");
        if (t > 200) throw new Exception("too hot");
        System.out.print("ok ");
    }
}
// in main:
try {
    Oven.heat(180);
    Oven.heat(250);
    Oven.heat(100);
} catch (Exception e) {
    System.out.print(e.getMessage());
}`,
    options: ["heat180 ok heat250 ok heat100 ok", "heat180 ok heat250 too hot heat100 ok", "heat180 ok too hot", "heat180 ok heat250 too hot"],
    answer: 3,
    hints: ["throw leaves the method at once. Which lines of heat(250) still run?",
      "The exception also leaves the try in main. Is heat(100) ever called?"],
    explain: "180 is fine. For 250 the first print runs, then the throw skips ok and jumps to main's catch. The rest of the try, heat(100), is never reached." },
  { q: "What does this print?",
    code: `class Coin {
    int value;
    Coin(int value) { this.value = value; }
    public boolean equals(Object o) {
        if (!(o instanceof Coin)) return false;
        return value == ((Coin) o).value;
    }
}
// in main:
Coin a = new Coin(5);
Coin b = new Coin(5);
System.out.println((a == b) + " " + a.equals(b) + " " + a.equals("5"));`,
    options: ["true true true", "false true false", "false true true", "false false false"],
    answer: 1,
    hints: ["== asks: is it the same object? equals() asks what the class tells it to ask.",
      "a and b are two objects made with new, holding the same value. And \"5\" is a String, not a Coin."],
    explain: "Two objects, so == is false. Coin's equals() compares the values: true. A String is not a Coin, so the first line of equals() returns false." },
  { q: "What does this print?",
    code: `class Note extends Thread {
    public void run() { System.out.print("note "); }
}
// in main (it declares throws InterruptedException):
Note n = new Note();
n.run();
System.out.print("main ");
n.start();
n.join();
System.out.println(n.getState());`,
    options: ["main note TERMINATED", "note main TERMINATED", "note main note TERMINATED", "note main note RUNNABLE"],
    answer: 2,
    hints: ["n.run() is an ordinary call: no new thread, but the line is printed. Then what does n.start() do?",
      "join() waits until the thread has ended. What is the state of a thread that has finished its run()?"],
    explain: "run() prints note on the main thread. After main, start() makes the new thread, which prints note again. join() waits for its end, so the state is TERMINATED." },
  { q: "What does this print?",
    code: `class Jar {
    private int sweets = 0;
    synchronized void put(int n) { sweets += n; }
    int count() { return sweets; }
}
class Child extends Thread {
    Jar jar;
    Child(Jar jar) { this.jar = jar; }
    public void run() {
        for (int i = 1; i <= 4; i++) jar.put(i);
    }
}
// in main (it declares throws InterruptedException):
Jar jar = new Jar();
Child a = new Child(jar), b = new Child(jar);
a.start(); b.start();
a.join(); b.join();
System.out.println(jar.count());`,
    options: ["20", "10", "8", "A different number every time"],
    answer: 0,
    hints: ["Both threads use the same jar. How many sweets does ONE child put in?",
      "One child puts 1 + 2 + 3 + 4. put() is synchronized, so nothing is lost, and main waits for both."],
    explain: "Each child puts in 10, and both put into the one shared jar: 20. synchronized keeps every put whole, and the two join() calls make main wait, so it is 20 every time." },
  { q: "What does this print?",
    code: `class House {
    int lamps = 2;
    class Room {
        int lamps = 5;
        int all() { return lamps + House.this.lamps; }
    }
    static class Plan {
        int rooms = 3;
    }
}
// in main:
House h = new House();
House.Room r = h.new Room();
h.lamps = 4;
House.Plan p = new House.Plan();
System.out.println(r.all() + " " + p.rooms);`,
    options: ["7 3", "10 3", "9 3", "9 0"],
    answer: 2,
    hints: ["Inside Room, lamps means Room's own field. What does House.this.lamps mean?",
      "The room keeps a link to its house h, not a copy. h.lamps was changed to 4 before all() was called."],
    explain: "Room's own lamps is 5. House.this.lamps is the outer object's field, now 4: 5 + 4 = 9. Plan is a static nested class, made without a house: 3 rooms." },

  // ── Part B: write the program ──
  { q: "Program: Two ways to pay",
    program: {
      kind: "write", id: "t3bBill", title: "Two ways to pay",
      task: <><Q>write a class <code>{"Bill"}</code> with two static methods named <code>{"pay"}</code>: <code>{"pay(int amount)"}</code> returns the amount as it is, and <code>{"pay(int amount, int percent)"}</code> returns the amount after a discount of that many percent. But a discount is never more than 200 rupees. The second method must call the first for its final answer.</Q> <code>{"main"}</code> is given.</>,
      hints: ["The discount is amount * percent / 100. If it is more than 200, make it 200.",
        "The last line of the second method: return pay(amount - off); one int, so Java picks the first version."],
      tests: [
        { inputs: ["1000","10"], expect: "Amount: 1000\nPercent: 10\nWithout offer: 1000\nWith offer: 900" },
        { inputs: ["5000","10"], expect: "Amount: 5000\nPercent: 10\nWithout offer: 5000\nWith offer: 4800", hidden: true, why: "Check the 200 rupee limit, and exactly 200." },
        { inputs: ["2000","10"], expect: "Amount: 2000\nPercent: 10\nWithout offer: 2000\nWith offer: 1800", hidden: true, why: "Check the 200 rupee limit, and exactly 200." },
        { inputs: ["750","0"], expect: "Amount: 750\nPercent: 0\nWithout offer: 750\nWith offer: 750", hidden: true, why: "Check the 200 rupee limit, and exactly 200." },
      ],
      requires: [{ re: /int\s+pay\s*\(\s*int\s+\w+\s*\)/, msg: "Write static int pay(int amount)." }, { re: /int\s+pay\s*\(\s*int\s+\w+\s*,\s*int\s+\w+\s*\)/, msg: "Write static int pay(int amount, int percent)." }, { re: /return\s+pay\s*\(/, msg: "Let the second pay call the first: return pay(...);" }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Amount: ");
        int amount = sc.nextInt();
        System.out.print("Percent: ");
        int percent = sc.nextInt();
        System.out.println("Without offer: " + Bill.pay(amount));
        System.out.println("With offer: " + Bill.pay(amount, percent));
    }
}`,
      solution: `import java.util.Scanner;

// A class Bill: its fields and methods stand between these braces.
class Bill {
    // No discount: the amount stays as it is.
    static int pay(int amount) {
        // A field: every object has its own amount.
        return amount;
    }
    // An overload: a second number, the discount in percent.
    static int pay(int amount, int percent) {
        // Multiply first, then divide: int division cuts off the fraction.
        int off = amount * percent / 100;
        // The shop never gives more than 200 off.
        if (off > 200) off = 200;
        // One int, so this calls the first pay.
        return pay(amount - off);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Amount: ");
        int amount = sc.nextInt();
        System.out.print("Percent: ");
        int percent = sc.nextInt();
        System.out.println("Without offer: " + Bill.pay(amount));
        System.out.println("With offer: " + Bill.pay(amount, percent));
    }
}`,
    } },
  { q: "Program: Pay day for everyone",
    program: {
      kind: "write", id: "t3bPay", title: "Pay day for everyone",
      task: <><Q>a company pays three kinds of worker for the same number of days. Write <code>{"Worker"}</code> with a method <code>{"int pay(int days)"}</code> that returns 500 a day. <code>{"Manager"}</code> gets 1200 a day. <code>{"Trainee"}</code> gets half of what a Worker gets: use the parent's version for it.</Q> <code>{"main"}</code> is given: it adds up the pay of a mixed array with one loop.</>,
      hints: ["class Manager extends Worker overrides pay with return 1200 * days;",
        "class Trainee extends Worker: return super.pay(days) / 2;"],
      tests: [
        { inputs: ["2"], expect: "Days: 2\nPay: 1000\nPay: 2400\nPay: 500\nTotal: 3900" },
        { inputs: ["1"], expect: "Days: 1\nPay: 500\nPay: 1200\nPay: 250\nTotal: 1950", hidden: true, why: "Another number of days." },
        { inputs: ["26"], expect: "Days: 26\nPay: 13000\nPay: 31200\nPay: 6500\nTotal: 50700", hidden: true, why: "Another number of days." },
        { inputs: ["0"], expect: "Days: 0\nPay: 0\nPay: 0\nPay: 0\nTotal: 0", hidden: true, why: "Another number of days." },
      ],
      requires: [{ re: /class\s+Manager\s+extends\s+Worker\b/, msg: "Manager must extend Worker." }, { re: /class\s+Trainee\s+extends\s+Worker\b/, msg: "Trainee must extend Worker." }, { re: /super\s*\.\s*pay\s*\(/, msg: "Trainee uses the parent's version: super.pay(days)." }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Days: ");
        int days = sc.nextInt();
        Worker[] team = {new Worker(), new Manager(), new Trainee()};
        int total = 0;
        for (Worker w : team) {
            int p = w.pay(days);
            System.out.println("Pay: " + p);
            total += p;
        }
        System.out.println("Total: " + total);
    }
}`,
      solution: `import java.util.Scanner;

// A class Worker: its fields and methods stand between these braces.
class Worker {
    // The usual pay.
    int pay(int days) {
        // 500 rupees a day.
        return 500 * days;
    }
}
// Manager is a kind of Worker: it gets everything Worker has.
class Manager extends Worker {
    // Ask the compiler to check that this really replaces a parent's method.
    @Override
    // A manager has another rate.
    int pay(int days) {
        // 1200 rupees a day.
        return 1200 * days;
    }
}
// Trainee is a kind of Worker: it gets everything Worker has.
class Trainee extends Worker {
    // Ask the compiler to check that this really replaces a parent's method.
    @Override
    // A trainee's pay depends on a worker's pay.
    int pay(int days) {
        // Ask the parent, then take half. If the rate changes, this follows.
        return super.pay(days) / 2;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Days: ");
        int days = sc.nextInt();
        // One array, three kinds of object.
        Worker[] team = {new Worker(), new Manager(), new Trainee()};
        int total = 0;
        // w is each worker in turn.
        for (Worker w : team) {
            // One call: the object decides which pay() runs.
            int p = w.pay(days);
            System.out.println("Pay: " + p);
            // Add it to the total.
            total += p;
        }
        System.out.println("Total: " + total);
    }
}`,
    } },
  { q: "Program: Ask until it is a number",
    program: {
      kind: "write", id: "t3bAsk", title: "Ask until it is a number",
      task: <><Q>keep asking <code>{"Age: "}</code> until the user types a whole number. For anything else print <code>{"Digits only"}</code> and ask again. Then print <code>{"Next year: ..."}</code> and <code>{"Wrong tries: ..."}</code>. Read text with <code>{"next()"}</code> and use <code>{"Integer.parseInt"}</code> in a try.</Q></>,
      hints: ["int age = -1; boolean ok = false; while (!ok) { ... } The try stands inside the loop.",
        "In the try: age = Integer.parseInt(sc.next()); ok = true; In the catch: print the message and count wrong++."],
      tests: [
        { inputs: ["ten","19"], expect: "Age: ten\nDigits only\nAge: 19\nNext year: 20\nWrong tries: 1" },
        { inputs: ["20"], expect: "Age: 20\nNext year: 21\nWrong tries: 0", hidden: true, why: "The first try can be right, and there can be several wrong ones." },
        { inputs: ["x","1o","7"], expect: "Age: x\nDigits only\nAge: 1o\nDigits only\nAge: 7\nNext year: 8\nWrong tries: 2", hidden: true, why: "The first try can be right, and there can be several wrong ones." },
        { inputs: ["12.5","30"], expect: "Age: 12.5\nDigits only\nAge: 30\nNext year: 31\nWrong tries: 1", hidden: true, why: "The first try can be right, and there can be several wrong ones." },
      ],
      requires: [{ re: /\bwhile\s*\(|\bfor\s*\(/, msg: "Ask again in a loop." }, { re: /catch\s*\(\s*NumberFormatException\s+\w+\s*\)/, msg: "Catch the NumberFormatException." }],
      solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int age = 0;
        int wrong = 0;
        // Not a good answer yet.
        boolean ok = false;
        // Go round again until the answer is a number.
        while (!ok) {
            System.out.print("Age: ");
            // Read text, so that a word does not break the Scanner.
            String typed = sc.next();
            // Something in this block may go wrong.
            try {
                // A word jumps from here straight to the catch.
                age = Integer.parseInt(typed);
                // Reached only when parseInt worked: the loop can stop.
                ok = true;
            // Java jumps here when a NumberFormatException is thrown.
            } catch (NumberFormatException e) {
                System.out.println("Digits only");
                // One more wrong try.
                wrong++;
            }
        }
        System.out.println("Next year: " + (age + 1));
        System.out.println("Wrong tries: " + wrong);
    }
}`,
    } },
  { q: "Program: The lift is full",
    program: {
      kind: "write", id: "t3bLift", title: "The lift is full",
      task: <><Q>a lift carries at most 300 kg. Write a checked exception <code>{"LiftFullException"}</code> and a class <code>{"Lift"}</code> with a private field <code>{"load"}</code> (starts at 0), a method <code>{"void enter(int kg) throws LiftFullException"}</code> and <code>{"int getLoad()"}</code>. If the person would make the load more than 300, throw <code>{"Too heavy by ... kg"}</code> and leave the load unchanged; otherwise add the weight.</Q> <code>{"main"}</code> is given: four people try, and one refusal must not stop the others.</>,
      hints: ["Check first, change after: if (load + kg > 300) throw new LiftFullException(...); then load += kg;",
        "The message: \"Too heavy by \" + (load + kg - 300) + \" kg\". The exception's constructor passes it up with super(msg)."],
      tests: [
        { inputs: ["90","120","100","80"], expect: "Kg: 90\nWelcome\nKg: 120\nWelcome\nKg: 100\nToo heavy by 10 kg\nKg: 80\nWelcome\nLoad: 290 kg" },
        { inputs: ["100","100","100","1"], expect: "Kg: 100\nWelcome\nKg: 100\nWelcome\nKg: 100\nWelcome\nKg: 1\nToo heavy by 1 kg\nLoad: 300 kg", hidden: true, why: "Exactly 300 kg is allowed, and a refused person must not count." },
        { inputs: ["301","50","60","70"], expect: "Kg: 301\nToo heavy by 1 kg\nKg: 50\nWelcome\nKg: 60\nWelcome\nKg: 70\nWelcome\nLoad: 180 kg", hidden: true, why: "Exactly 300 kg is allowed, and a refused person must not count." },
        { inputs: ["70","60","50","40"], expect: "Kg: 70\nWelcome\nKg: 60\nWelcome\nKg: 50\nWelcome\nKg: 40\nWelcome\nLoad: 220 kg", hidden: true, why: "Exactly 300 kg is allowed, and a refused person must not count." },
      ],
      requires: [{ re: /class\s+LiftFullException\s+extends\s+Exception\b/, msg: "LiftFullException must extend Exception." }, { re: /private\s+int\s+load/, msg: "Keep load private." }, { re: /throw\s+new\s+LiftFullException\s*\(/, msg: "Throw the exception: throw new LiftFullException(...)" }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Lift lift = new Lift();
        for (int i = 1; i <= 4; i++) {
            System.out.print("Kg: ");
            int kg = sc.nextInt();
            try {
                lift.enter(kg);
                System.out.println("Welcome");
            } catch (LiftFullException e) {
                System.out.println(e.getMessage());
            }
        }
        System.out.println("Load: " + lift.getLoad() + " kg");
    }
}`,
      solution: `import java.util.Scanner;

// LiftFullException is a kind of Exception: it gets everything Exception has.
class LiftFullException extends Exception {
    // Receives the message when it is made.
    LiftFullException(String msg) {
        // Exception stores it for getMessage().
        super(msg);
    }
}
// A class Lift: its fields and methods stand between these braces.
class Lift {
    // private: only enter() may change it.
    private int load = 0;
    // Checked exception: announce it.
    void enter(int kg) throws LiftFullException {
        // Check BEFORE changing anything.
        if (load + kg > 300) {
            // How much is too much? The throw ends the method, so load stays as it was.
            throw new LiftFullException("Too heavy by " + (load + kg - 300) + " kg");
        }
        // Allowed: this person is in.
        load += kg;
    }
    // Let others read the load.
    int getLoad() {
        // A field: every object has its own load.
        return load;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Make a Lift object and keep it in lift.
        Lift lift = new Lift();
        // Four people, one after the other.
        for (int i = 1; i <= 4; i++) {
            System.out.print("Kg: ");
            int kg = sc.nextInt();
            // The try is INSIDE the loop, so the loop goes on after a refusal.
            try {
                // May throw: then Welcome is skipped.
                lift.enter(kg);
                System.out.println("Welcome");
            // Java jumps here when a LiftFullException is thrown.
            } catch (LiftFullException e) {
                // Show the reason.
                System.out.println(e.getMessage());
            }
        }
        System.out.println("Load: " + lift.getLoad() + " kg");
    }
}`,
    } },
  { q: "Program: Problems travel up",
    program: {
      kind: "write", id: "t3bRoll", title: "Problems travel up",
      task: <><Q>write a class <code>{"Office"}</code> with two static methods. <code>{"int read(String s)"}</code> turns text into an int with <code>{"parseInt"}</code> and throws an <code>{"IllegalArgumentException"}</code> with the message <code>{"Roll out of range"}</code> when it is not 1 to 60. <code>{"String seat(String s)"}</code> calls <code>{"read"}</code> and returns the row and place, with 10 places in a row: roll 23 is <code>{"Row 3, place 3"}</code>, and roll 20 is <code>{"Row 2, place 10"}</code>. Neither method catches anything.</Q> <code>{"main"}</code> is given: it catches both problems. Look at the order of its catch blocks: a <code>{"NumberFormatException"}</code> is a child of <code>{"IllegalArgumentException"}</code>.</>,
      hints: ["read: int n = Integer.parseInt(s); then if (n < 1 || n > 60) throw new IllegalArgumentException(\"Roll out of range\"); return n;",
        "seat: subtract 1 first. Row is (n - 1) / 10 + 1 and place is (n - 1) % 10 + 1."],
      tests: [
        { inputs: ["23"], expect: "Roll: 23\nRow 3, place 3" },
        { inputs: ["20"], expect: "Roll: 20\nRow 2, place 10", hidden: true, why: "Check the ends of a row (20, 60), the limits, and a word." },
        { inputs: ["61"], expect: "Roll: 61\nRoll out of range", hidden: true, why: "Check the ends of a row (20, 60), the limits, and a word." },
        { inputs: ["abc"], expect: "Roll: abc\nNot a number", hidden: true, why: "Check the ends of a row (20, 60), the limits, and a word." },
        { inputs: ["1"], expect: "Roll: 1\nRow 1, place 1", hidden: true, why: "Check the ends of a row (20, 60), the limits, and a word." },
        { inputs: ["60"], expect: "Roll: 60\nRow 6, place 10", hidden: true, why: "Check the ends of a row (20, 60), the limits, and a word." },
        { inputs: ["0"], expect: "Roll: 0\nRoll out of range", hidden: true, why: "Check the ends of a row (20, 60), the limits, and a word." },
      ],
      requires: [{ re: /throw\s+new\s+IllegalArgumentException\s*\(/, msg: "Throw an IllegalArgumentException for a roll outside 1 to 60." }, { re: /\bread\s*\([\s\S]*\bread\s*\(/, msg: "seat must call read." }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Roll: ");
        String roll = sc.next();
        try {
            System.out.println(Office.seat(roll));
        } catch (NumberFormatException e) {
            System.out.println("Not a number");
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
      solution: `import java.util.Scanner;

// A class Office: its fields and methods stand between these braces.
class Office {
    // Text in, a checked roll number out.
    static int read(String s) {
        // A word throws a NumberFormatException, and nobody catches it here.
        int n = Integer.parseInt(s);
        // Only 1 to 60 are real roll numbers.
        if (n < 1 || n > 60) {
            // Unchecked, so the header needs no throws.
            throw new IllegalArgumentException("Roll out of range");
        }
        // A field: every object has its own n.
        return n;
    }
    // Where does this roll number sit?
    static String seat(String s) {
        // If read() throws, seat() ends here too, and the problem travels up to main.
        int n = read(s);
        // n - 1 makes the first place 0, so 10 falls in row 1 and not in row 2.
        int row = (n - 1) / 10 + 1;
        // The remainder is the place in the row, counted from 0: add 1.
        int place = (n - 1) % 10 + 1;
        // Send the result back to the caller.
        return "Row " + row + ", place " + place;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Roll: ");
        // next() reads one word and stores it in roll.
        String roll = sc.next();
        // Something in this block may go wrong.
        try {
            System.out.println(Office.seat(roll));
        // The child must stand first: a NumberFormatException IS an IllegalArgumentException.
        } catch (NumberFormatException e) {
            System.out.println("Not a number");
        // Java jumps here when a IllegalArgumentException is thrown.
        } catch (IllegalArgumentException e) {
            // Our own message from read().
            System.out.println(e.getMessage());
        }
    }
}`,
    } },
  { q: "Program: How many cards match?",
    program: {
      kind: "write", id: "t3bCard", title: "How many cards match?",
      task: <><Q>write a class <code>{"Card"}</code> with the fields <code>{"suit"}</code> (String) and <code>{"number"}</code> (int), a constructor, and a real override of <code>{"equals(Object o)"}</code>: two cards are equal when both fields are the same. Compare the Strings with <code>{"equals"}</code>, and return false for anything that is not a Card. Also override <code>{"hashCode()"}</code>: equal cards must give the same number.</Q> <code>{"main"}</code> is given: it counts how many of five cards equal the one you type.</>,
      hints: ["public boolean equals(Object o) { if (!(o instanceof Card)) return false; Card c = (Card) o; ... }",
        "return suit.equals(c.suit) && number == c.number;  and  hashCode: return suit.hashCode() + number;"],
      tests: [
        { inputs: ["Heart","7"], expect: "Suit: Heart\nNumber: 7\nMatches: 2\nSame hash: true" },
        { inputs: ["Spade","7"], expect: "Suit: Spade\nNumber: 7\nMatches: 1\nSame hash: true", hidden: true, why: "Both the suit and the number must match." },
        { inputs: ["Heart","2"], expect: "Suit: Heart\nNumber: 2\nMatches: 1\nSame hash: true", hidden: true, why: "Both the suit and the number must match." },
        { inputs: ["Club","1"], expect: "Suit: Club\nNumber: 1\nMatches: 0\nSame hash: true", hidden: true, why: "Both the suit and the number must match." },
      ],
      requires: [{ re: /public\s+boolean\s+equals\s*\(\s*Object\s+\w+\s*\)/, msg: "Write public boolean equals(Object o): with a Card parameter it is not an override." }, { re: /public\s+int\s+hashCode\s*\(\s*\)/, msg: "Override public int hashCode() too." }, { re: /\binstanceof\s+Card\b|getClass\s*\(/, msg: "Check first that o is a Card." }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Suit: ");
        String suit = sc.next();
        System.out.print("Number: ");
        int number = sc.nextInt();
        Card mine = new Card(suit, number);
        Card[] table = {new Card("Heart", 7), new Card("Spade", 7), new Card("Heart", 7), new Card("Heart", 2), new Card("Spade", 1)};
        int same = 0;
        for (Card c : table) {
            if (mine.equals(c)) same++;
        }
        System.out.println("Matches: " + same);
        System.out.println("Same hash: " + (mine.hashCode() == new Card(suit, number).hashCode()));
    }
}`,
      solution: `import java.util.Scanner;

// A class Card: its fields and methods stand between these braces.
class Card {
    // A field: every object has its own suit.
    String suit;
    // A field: every object has its own number.
    int number;
    // A card needs both details.
    Card(String suit, int number) {
        // this.suit is the field; suit alone is the parameter.
        this.suit = suit;
        // this.number is the field; number alone is the parameter.
        this.number = number;
    }
    // Ask the compiler to check that this really replaces a parent's method.
    @Override
    // The parameter must be Object, or it is only an overload.
    public boolean equals(Object o) {
        // null or another kind of object is never equal to a card.
        if (!(o instanceof Card)) return false;
        // Now the cast is safe.
        Card c = (Card) o;
        // Strings with equals(), numbers with ==, and both must match.
        return suit.equals(c.suit) && number == c.number;
    }
    // Ask the compiler to check that this really replaces a parent's method.
    @Override
    // Equal cards must have equal hash codes.
    public int hashCode() {
        // Built from the same two fields as equals().
        return suit.hashCode() + number;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Suit: ");
        // next() reads one word and stores it in suit.
        String suit = sc.next();
        System.out.print("Number: ");
        int number = sc.nextInt();
        // Make a Card object and keep it in mine.
        Card mine = new Card(suit, number);
        // Five cards on the table.
        Card[] table = {new Card("Heart", 7), new Card("Spade", 7), new Card("Heart", 7), new Card("Heart", 2), new Card("Spade", 1)};
        int same = 0;
        // Look at every card once.
        for (Card c : table) {
            // equals(), not ==: mine is a different object.
            if (mine.equals(c)) same++;
        }
        System.out.println("Matches: " + same);
        // Two new cards with the same details must give the same hash code.
        System.out.println("Same hash: " + (mine.hashCode() == new Card(suit, number).hashCode()));
    }
}`,
    } },
  { q: "Program: Two threads share the adding",
    program: {
      kind: "write", id: "t3bHalf", title: "Two threads share the adding",
      task: <><Q>add the squares 1 x 1 + 2 x 2 + ... + n x n with two threads, each doing half. Write a class <code>{"Part"}</code> that implements <code>{"Runnable"}</code>: its constructor takes <code>{"from"}</code> and <code>{"to"}</code>, and its <code>{"run()"}</code> adds the squares from <code>{"from"}</code> to <code>{"to"}</code> into the field <code>{"sum"}</code>.</Q> <code>{"main"}</code> is given: it makes two parts, starts two threads, waits for both and adds the two sums.</>,
      hints: ["Three fields: int from, to; and int sum = 0; The constructor fills from and to with this.",
        "run(): for (int i = from; i <= to; i++) sum += i * i;"],
      tests: [
        { inputs: ["4"], expect: "n: 4\nFirst half: 5\nSecond half: 25\nTotal: 30" },
        { inputs: ["5"], expect: "n: 5\nFirst half: 5\nSecond half: 50\nTotal: 55", hidden: true, why: "n can be odd, and for n = 1 the first part has nothing to do." },
        { inputs: ["1"], expect: "n: 1\nFirst half: 0\nSecond half: 1\nTotal: 1", hidden: true, why: "n can be odd, and for n = 1 the first part has nothing to do." },
        { inputs: ["100"], expect: "n: 100\nFirst half: 42925\nSecond half: 295425\nTotal: 338350", hidden: true, why: "n can be odd, and for n = 1 the first part has nothing to do." },
      ],
      requires: [{ re: /class\s+Part\s+implements\s+Runnable\b/, msg: "Part must implement Runnable." }, { re: /public\s+void\s+run\s*\(\s*\)/, msg: "The adding goes in public void run()." }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("n: ");
        int n = sc.nextInt();
        Part a = new Part(1, n / 2);
        Part b = new Part(n / 2 + 1, n);
        Thread t1 = new Thread(a);
        Thread t2 = new Thread(b);
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        System.out.println("First half: " + a.sum);
        System.out.println("Second half: " + b.sum);
        System.out.println("Total: " + (a.sum + b.sum));
    }
}`,
      solution: `import java.util.Scanner;

// implements Runnable: Part is a job that a thread can do.
class Part implements Runnable {
    // A field: every object has its own from.
    int from;
    // A field: every object has its own to.
    int to;
    // Each part has its own sum, so the threads never touch the same field.
    int sum = 0;
    // From where to where this part has to add.
    Part(int from, int to) {
        // this.from is the field; from alone is the parameter.
        this.from = from;
        // this.to is the field; to alone is the parameter.
        this.to = to;
    }
    // Ask the compiler to check that this really replaces a parent's method.
    @Override
    // The work of one thread.
    public void run() {
        // Both ends are included.
        for (int i = from; i <= to; i++) {
            // Add the square of i.
            sum += i * i;
        }
    }
}

public class Main {
    // join() may throw a checked InterruptedException, so main announces it.
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("n: ");
        int n = sc.nextInt();
        // The first half: 1 to n / 2.
        Part a = new Part(1, n / 2);
        // The second half goes on from the next number.
        Part b = new Part(n / 2 + 1, n);
        // One thread for each part.
        Thread t1 = new Thread(a);
        // Make a Thread object and keep it in t2.
        Thread t2 = new Thread(b);
        // Start both before waiting, so they can work at the same time.
        t1.start();
        // Start the thread t2 as well: it calls run() on its own.
        t2.start();
        // Wait for the first...
        t1.join();
        // ...and for the second. Now both sums are complete.
        t2.join();
        System.out.println("First half: " + a.sum);
        System.out.println("Second half: " + b.sum);
        System.out.println("Total: " + (a.sum + b.sum));
    }
}`,
    } },
  { q: "Program: One donation box, two helpers",
    program: {
      kind: "write", id: "t3bDonate", title: "One donation box, two helpers",
      task: <><Q>two helpers put coins into one box at the same time. Write a class <code>{"Box"}</code> with a private <code>{"total"}</code>, a <strong>synchronized</strong> method <code>{"void add(int coin)"}</code> and <code>{"int getTotal()"}</code>. Then write <code>{"Helper extends Thread"}</code>: its constructor takes the box, a coin and how many times, and <code>{"run()"}</code> adds the coin that many times.</Q> <code>{"main"}</code> is given: both helpers use the same box, and no coin may be lost.</>,
      hints: ["synchronized void add(int coin) { total += coin; } Only one thread at a time can be inside.",
        "Helper keeps Box box; int coin; int times; and run() is a loop: for (int i = 1; i <= times; i++) box.add(coin);"],
      tests: [
        { inputs: ["100"], expect: "Coins each: 100\nIn the box: 700" },
        { inputs: ["1"], expect: "Coins each: 1\nIn the box: 7", hidden: true, why: "Another number of coins." },
        { inputs: ["500"], expect: "Coins each: 500\nIn the box: 3500", hidden: true, why: "Another number of coins." },
      ],
      requires: [{ re: /synchronized\s+void\s+add\s*\(|synchronized\s*\(/, msg: "Protect add with synchronized." }, { re: /class\s+Helper\s+extends\s+Thread\b/, msg: "Helper must extend Thread." }, { re: /private\s+int\s+total/, msg: "Keep total private." }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Coins each: ");
        int times = sc.nextInt();
        Box box = new Box();
        Helper a = new Helper(box, 5, times);
        Helper b = new Helper(box, 2, times);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("In the box: " + box.getTotal());
    }
}`,
      solution: `import java.util.Scanner;

// A class Box: its fields and methods stand between these braces.
class Box {
    // The shared data: both threads change it.
    private int total = 0;
    // synchronized: a second thread waits outside until the first has left.
    synchronized void add(int coin) {
        // Read, add, write: three steps that must not be mixed with another thread's.
        total += coin;
    }
    // Read the result at the end.
    int getTotal() {
        // A field: every object has its own total.
        return total;
    }
}
// Helper is a Thread, so it can be started.
class Helper extends Thread {
    // A field: every object has its own box.
    Box box;
    // A field: every object has its own coin.
    int coin;
    // A field: every object has its own times.
    int times;
    // The helper is told which box, which coin and how often.
    Helper(Box box, int coin, int times) {
        // this.box is the field; box alone is the parameter.
        this.box = box;
        // this.coin is the field; coin alone is the parameter.
        this.coin = coin;
        // this.times is the field; times alone is the parameter.
        this.times = times;
    }
    // Ask the compiler to check that this really replaces a parent's method.
    @Override
    // What each helper does on its own thread.
    public void run() {
        // One round for each coin.
        for (int i = 1; i <= times; i++) {
            // The lock is taken and given back on every call.
            box.add(coin);
        }
    }
}

public class Main {
    // join() may throw a checked InterruptedException, so main announces it.
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Coins each: ");
        int times = sc.nextInt();
        // One box, shared by both.
        Box box = new Box();
        // This helper has 5 rupee coins.
        Helper a = new Helper(box, 5, times);
        // The other one has 2 rupee coins, and the SAME box.
        Helper b = new Helper(box, 2, times);
        // Both work at the same time.
        a.start();
        // Start the thread b as well: it calls run() on its own.
        b.start();
        // Count only after both have finished.
        a.join();
        // main waits for b too.
        b.join();
        System.out.println("In the box: " + box.getTotal());
    }
}`,
    } },
  { q: "Program: Three taps, one tank",
    program: {
      kind: "write", id: "t3bTank", title: "Three taps, one tank",
      task: <><Q>three taps take water from one tank at the same time. Write a class <code>{"Tank"}</code> with the private fields <code>{"litres"}</code> and <code>{"lock"}</code> (a <code>{"ReentrantLock"}</code>), a constructor <code>{"Tank(int litres)"}</code>, a method <code>{"boolean take(int n)"}</code> and <code>{"int left()"}</code>. <code>{"take"}</code> returns false when fewer than n litres are left; otherwise it takes them and returns true. Check and take must happen under the lock, with <code>{"unlock()"}</code> in a <code>{"finally"}</code>.</Q> <code>{"Tap"}</code> and <code>{"main"}</code> are given. The tank must never go below 0.</>,
      hints: ["lock.lock(); try { ... } finally { lock.unlock(); } Both the if and the subtraction stand inside the try.",
        "In the try: if (litres < n) return false; litres -= n; return true; The finally still runs after a return."],
      tests: [
        { inputs: ["100"], expect: "Litres: 100\nTaken: 90\nLeft: 10" },
        { inputs: ["20"], expect: "Litres: 20\nTaken: 18\nLeft: 2", hidden: true, why: "The tank can run dry, or start empty." },
        { inputs: ["7"], expect: "Litres: 7\nTaken: 6\nLeft: 1", hidden: true, why: "The tank can run dry, or start empty." },
        { inputs: ["0"], expect: "Litres: 0\nTaken: 0\nLeft: 0", hidden: true, why: "The tank can run dry, or start empty." },
      ],
      requires: [{ re: /\.\s*lock\s*\(\s*\)/, msg: "Take the lock with lock.lock();" }, { re: /finally\s*\{\s*\w+\s*\.\s*unlock\s*\(/, msg: "Unlock in a finally block." }, { re: /private\s+int\s+litres/, msg: "Keep litres private." }],
      starter: `import java.util.Scanner;
import java.util.concurrent.locks.ReentrantLock;

// Write your part here.


class Tap extends Thread {
    Tank tank;
    int got = 0;
    Tap(Tank tank) {
        this.tank = tank;
    }
    @Override
    public void run() {
        for (int i = 1; i <= 10; i++) {
            if (tank.take(3)) got += 3;
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Litres: ");
        int litres = sc.nextInt();
        Tank tank = new Tank(litres);
        Tap[] taps = {new Tap(tank), new Tap(tank), new Tap(tank)};
        for (Tap t : taps) t.start();
        for (Tap t : taps) t.join();
        int total = 0;
        for (Tap t : taps) total += t.got;
        System.out.println("Taken: " + total);
        System.out.println("Left: " + tank.left());
    }
}`,
      solution: `import java.util.Scanner;
// ReentrantLock lives in the package java.util.concurrent.locks.
import java.util.concurrent.locks.ReentrantLock;

// A class Tank: its fields and methods stand between these braces.
class Tank {
    // How much water is left: shared by all taps.
    private int litres;
    // One lock for this tank.
    private ReentrantLock lock = new ReentrantLock();
    // Fill the tank at the start.
    Tank(int litres) {
        // this.litres is the field; litres alone is the parameter.
        this.litres = litres;
    }
    // true: you got the water. false: not enough left.
    boolean take(int n) {
        // Wait here until no other tap is inside.
        lock.lock();
        // Something in this block may go wrong.
        try {
            // Checking and taking belong together, under the same lock.
            if (litres < n) return false;
            // Enough water: take it.
            litres -= n;
            // A field: every object has its own true.
            return true;
        // This block runs in every case.
        } finally {
            // Runs even after a return, so the lock is always given back.
            lock.unlock();
        }
    }
    // What is left at the end.
    int left() {
        // A field: every object has its own litres.
        return litres;
    }
}
// Tap is a Thread, so it can be started.
class Tap extends Thread {
    // A field: every object has its own tank.
    Tank tank;
    // Every tap counts its own litres.
    int got = 0;
    // All taps are given the same tank.
    Tap(Tank tank) {
        // this.tank is the field; tank alone is the parameter.
        this.tank = tank;
    }
    // Ask the compiler to check that this really replaces a parent's method.
    @Override
    // Each tap tries ten times, 3 litres at a time.
    public void run() {
        // Ten tries.
        for (int i = 1; i <= 10; i++) {
            // Count only the water that really came.
            if (tank.take(3)) got += 3;
        }
    }
}

public class Main {
    // join() may throw a checked InterruptedException, so main announces it.
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Litres: ");
        int litres = sc.nextInt();
        // Make a Tank object and keep it in tank.
        Tank tank = new Tank(litres);
        // Three taps on one tank.
        Tap[] taps = {new Tap(tank), new Tap(tank), new Tap(tank)};
        // Open all of them first.
        for (Tap t : taps) t.start();
        // Then wait for every one.
        for (Tap t : taps) t.join();
        int total = 0;
        // Add up what the taps got.
        for (Tap t : taps) total += t.got;
        System.out.println("Taken: " + total);
        System.out.println("Left: " + tank.left());
    }
}`,
    } },
  { q: "Program: Counters inside the canteen",
    program: {
      kind: "write", id: "t3bCanteen", title: "Counters inside the canteen",
      task: <><Q>write a class <code>{"Canteen"}</code> with the private field <code>{"plates"}</code> and a constructor <code>{"Canteen(int plates)"}</code>. Inside it write two classes. <code>{"Counter"}</code> is an <strong>inner class</strong> that implements <code>{"Runnable"}</code>: its <code>{"run()"}</code> serves 5 plates, one at a time, and lowers the canteen's private <code>{"plates"}</code> in a block <code>{"synchronized (Canteen.this)"}</code>; it stops at 0. <code>{"Board"}</code> is a <strong>static nested class</strong> with a method <code>{"void show(int n)"}</code> that prints <code>{"Plates left: ..."}</code>. <code>{"Canteen"}</code> also needs <code>{"int getPlates()"}</code>.</Q> <code>{"main"}</code> is given.</>,
      hints: ["Inner class, no static: class Counter implements Runnable { public void run() { ... } } It can use plates directly.",
        "In the loop: synchronized (Canteen.this) { if (plates > 0) plates--; }  And static class Board { void show(int n) { ... } }"],
      tests: [
        { inputs: ["20"], expect: "Plates: 20\nPlates left: 10" },
        { inputs: ["10"], expect: "Plates: 10\nPlates left: 0", hidden: true, why: "There can be fewer plates than the counters ask for." },
        { inputs: ["7"], expect: "Plates: 7\nPlates left: 0", hidden: true, why: "There can be fewer plates than the counters ask for." },
        { inputs: ["0"], expect: "Plates: 0\nPlates left: 0", hidden: true, why: "There can be fewer plates than the counters ask for." },
      ],
      requires: [{ re: /class\s+Counter\s+implements\s+Runnable\b/, msg: "Counter must implement Runnable." }, { re: /static\s+class\s+Board\b/, msg: "Board must be a static nested class." }, { re: /synchronized\s*\(\s*Canteen\s*\.\s*this\s*\)/, msg: "Lock the canteen: synchronized (Canteen.this)" }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Plates: ");
        int plates = sc.nextInt();
        Canteen c = new Canteen(plates);
        Thread a = new Thread(c.new Counter());
        Thread b = new Thread(c.new Counter());
        a.start();
        b.start();
        a.join();
        b.join();
        Canteen.Board board = new Canteen.Board();
        board.show(c.getPlates());
    }
}`,
      solution: `import java.util.Scanner;

// A class Canteen: its fields and methods stand between these braces.
class Canteen {
    // private, but the inner class can still use it.
    private int plates;
    // So many plates at the start.
    Canteen(int plates) {
        // this.plates is the field; plates alone is the parameter.
        this.plates = plates;
    }
    // Let main read the number.
    int getPlates() {
        // A field: every object has its own plates.
        return plates;
    }
    // An inner class: every Counter belongs to one Canteen object.
    class Counter implements Runnable {
        // Ask the compiler to check that this really replaces a parent's method.
        @Override
        // Both counters do this at the same time.
        public void run() {
            // Up to five plates.
            for (int i = 1; i <= 5; i++) {
                // Lock the outer object: all its counters share this lock.
                synchronized (Canteen.this) {
                    // Check and serve together; never below 0.
                    if (plates > 0) plates--;
                }
            }
        }
    }
    // static: a Board needs no Canteen object.
    static class Board {
        // It only shows the number it is given.
        void show(int n) {
            System.out.println("Plates left: " + n);
        }
    }
}

public class Main {
    // join() may throw a checked InterruptedException, so main announces it.
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Plates: ");
        int plates = sc.nextInt();
        // Make a Canteen object and keep it in c.
        Canteen c = new Canteen(plates);
        // An inner object is made FROM an outer object: c.new Counter().
        Thread a = new Thread(c.new Counter());
        // A second counter in the same canteen.
        Thread b = new Thread(c.new Counter());
        // Open both counters.
        a.start();
        // Start the thread b as well: it calls run() on its own.
        b.start();
        // Wait until both have served.
        a.join();
        // main waits for b too.
        b.join();
        // A static nested object: no canteen needed.
        Canteen.Board board = new Canteen.Board();
        // Show the final number.
        board.show(c.getPlates());
    }
}`,
    } },
];

export default function UnitT3A_2(props) {
  return (
    <AssignmentShell {...props} unitId="UnitT3A_2" crumb="UNIT III › ASSIGNMENT 2" title="Assignment 2: Logic and Coding"
      about="Syllabus Unit III: trace which method runs, where an exception goes and what threads leave behind, then write ten programs that think: overloads, pay day, your own exceptions, shared adding, locks and inner classes."
      minutes={120} quiz={quiz} />
  );
}

// For selfTest (every model program passes) and the answer-key check.
export const QUESTIONS = quiz;
export const EXERCISES = Object.fromEntries(quiz.filter((x) => x.program).map((x) => [x.program.id, x.program]));
