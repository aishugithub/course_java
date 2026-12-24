// Unit III, Assignment 1: Java syntax (syllabus Unit III: Modules 10 and 11).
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
  { q: "class Calc already has int add(int a, int b). Which second method can stand beside it in the same class?",
    options: ["int add(int x, int y) { return x + y; }", "double add(int a, int b) { return a + b; }", "int add(int a, int b, int c) { return a + b + c; }", "void add(int p, int q) { }"],
    answer: 2,
    hints: ["Two methods may share a name only when their parameter lists differ. Look at the types and the number of parameters, and nothing else.",
      "New parameter names (x, y) or a new return type (double, void) do not make a different list. Which option takes a different number of ints?"],
    explain: "Three ints is a different parameter list, so it is a legal overload. The others all take (int, int): Java says the method is already defined." },
  { q: "Tea has the constructor Tea(String kind, int sugar). Which second constructor calls it correctly?",
    options: ["Tea(String kind) { this(kind, 1); }", "Tea(String kind) { Tea(kind, 1); }", "Tea(String kind) { this.Tea(kind, 1); }", "Tea(String kind) { System.out.println(kind); this(kind, 1); }"],
    answer: 0,
    hints: ["One constructor calls another of the SAME class with a special word, not with the class name.",
      "The word is this, used like a method: this(...). It must be the very first statement of the constructor."],
    explain: "this(kind, 1); runs the two-value constructor of the same object. It must come first, so nothing may be printed before it, and Tea(...) without new is not a constructor call." },
  { q: "class Bird has public void fly(). Which method in class Eagle extends Bird compiles as an override?",
    options: ["void fly() { }", "private void fly() { }", "public int fly() { return 1; }", "public void fly() { }"],
    answer: 3,
    hints: ["An override keeps the same name, the same parameters and the same return type. What about the access word?",
      "A child may not make a method LESS open than its parent. The parent's fly() is public. Writing nothing means default access, which is less open."],
    explain: "The override must be public too, and return void. Default or private access is weaker than public, and int is another return type: all three are errors." },
  { q: "Which piece of code compiles?",
    options: ["try { int x = 5 / 0; }", "try { int x = 5 / 0; } finally { System.out.println(\"end\"); }", "catch (Exception e) { int x = 5; }", "try { int x = 5 / 0; } catch { }"],
    answer: 1,
    hints: ["A try block cannot stand alone. What are the two kinds of block that may follow it?",
      "A try needs a catch, a finally, or both. And a catch must say in brackets which exception it catches."],
    explain: "try with finally is allowed even without a catch. A lone try, a catch without a try, and a catch with no exception type do not compile." },
  { q: "A try block is followed by two catch blocks. Which pair is in a correct order?",
    options: ["catch (Exception e) { } catch (ArithmeticException e) { }", "catch (RuntimeException e) { } catch (NumberFormatException e) { }", "catch (ArithmeticException e) { } catch (Exception e) { }", "catch (Exception e) { } catch (RuntimeException e) { }"],
    answer: 2,
    hints: ["Java checks the catch blocks from the top and takes the first one that fits. What happens to a block that stands under a more general one?",
      "Exception is the parent of the others, and RuntimeException is the parent of ArithmeticException and NumberFormatException. The child must stand first."],
    explain: "The specific exception first, the general one last. When a parent stands on top, the child's block can never be reached, and Java reports an error." },
  { q: "Which line really throws an exception?",
    options: ["throws new Exception(\"No seats\");", "throw new Exception(\"No seats\");", "throw Exception(\"No seats\");", "new Exception(\"No seats\");"],
    answer: 1,
    hints: ["Two words look alike: one is used in the method header, the other is a statement in the body.",
      "In the body it is throw (no s), followed by an exception OBJECT. How is an object made?"],
    explain: "throw new Exception(\"...\"); makes the exception object with new and throws it. throws belongs in the header, and new alone only makes the object and drops it." },
  { q: "class SoldOut extends Exception { }. The method sell() throws a SoldOut and does not catch it. Which header compiles?",
    options: ["void sell()", "void sell() throw SoldOut", "void sell() throws SoldOut", "void throws SoldOut sell()"],
    answer: 2,
    hints: ["SoldOut extends Exception (not RuntimeException), so it is a checked exception: handle it or announce it.",
      "The announcement goes at the end of the header, after the brackets, and the word there has an s."],
    explain: "A checked exception that is not caught must be announced: void sell() throws SoldOut. The callers then know they have to deal with it." },
  { q: "class Alarm extends Thread and overrides run(). Which line starts it on a new thread?",
    options: ["new Alarm().run();", "new Alarm().start();", "new Alarm().begin();", "Alarm.start();"],
    answer: 1,
    hints: ["One of these compiles but does the work on the main thread. Which call asks the JVM to make a new thread?",
      "run() holds the work. You never call it yourself: another method makes the thread, and the new thread calls run()."],
    explain: "start() makes the new thread, which then calls run(). Calling run() yourself is an ordinary method call on main; begin() does not exist, and start() needs an object." },
  { q: "class Job implements Runnable. Which line makes a thread for it that is named Worker?",
    options: ["Thread t = new Job(\"Worker\");", "Runnable t = new Thread(\"Worker\", new Job());", "Thread t = new Thread(new Job(), \"Worker\");", "Thread t = Thread(new Job(), \"Worker\");"],
    answer: 2,
    hints: ["A Runnable is only the job. The worker is a Thread object, and the job is handed to it.",
      "Look at the order inside new Thread(...): first the job, then the name."],
    explain: "new Thread(job, name) makes a worker for the job. A Job is not a Thread, the job comes before the name, and new cannot be left out." },
  { q: "lock is a ReentrantLock and count is a shared field. Which is the safe way to use the lock?",
    options: ["lock.lock(); try { count++; } finally { lock.unlock(); }", "lock.lock(); count++;", "try { count++; } finally { lock.unlock(); }", "synchronized { lock.lock(); count++; }"],
    answer: 0,
    hints: ["Two calls belong together: one takes the lock and one gives it back. Which options have both?",
      "The lock must be given back even if something goes wrong in the middle. Which block always runs?"],
    explain: "Take the lock, do the work in try, and unlock in finally, which runs whatever happens. Never unlocking blocks the other threads for ever; unlocking a lock you do not hold throws an exception." },

  // ── Part B: write the program ──
  { q: "Program: One name, two volumes",
    program: {
      kind: "write", id: "t3aVolume", title: "One name, two volumes",
      task: <><Q>write a class <code>{"Tank"}</code> with two static methods that share the name <code>{"volume"}</code>: one takes the side of a cube, the other takes length, width and height. Both return an int.</Q> <code>{"main"}</code> is given: it asks for the four numbers and prints both volumes.</>,
      hints: ["Both headers start with static int volume( . The first takes (int side), the second takes (int l, int w, int h). That is overloading.",
        "return side * side * side; in the first one, and return l * w * h; in the second."],
      tests: [
        { inputs: ["3","2","4","5"], expect: "Side: 3\nLength: 2\nWidth: 4\nHeight: 5\nCube: 27\nBox: 40" },
        { inputs: ["1","10","10","2"], expect: "Side: 1\nLength: 10\nWidth: 10\nHeight: 2\nCube: 1\nBox: 200", hidden: true, why: "Other sizes: let the methods work out the answer." },
        { inputs: ["6","7","1","3"], expect: "Side: 6\nLength: 7\nWidth: 1\nHeight: 3\nCube: 216\nBox: 21", hidden: true, why: "Other sizes: let the methods work out the answer." },
      ],
      requires: [{ re: /static\s+int\s+volume\s*\(\s*int\s+\w+\s*\)/, msg: "Write static int volume(int side)." }, { re: /static\s+int\s+volume\s*\(\s*int\s+\w+\s*,\s*int\s+\w+\s*,\s*int\s+\w+\s*\)/, msg: "Write a second volume with three int parameters." }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Side: ");
        int side = sc.nextInt();
        System.out.print("Length: ");
        int l = sc.nextInt();
        System.out.print("Width: ");
        int w = sc.nextInt();
        System.out.print("Height: ");
        int h = sc.nextInt();
        System.out.println("Cube: " + Tank.volume(side));
        System.out.println("Box: " + Tank.volume(l, w, h));
    }
}`,
      solution: `import java.util.Scanner;

// A class Tank: its fields and methods stand between these braces.
class Tank {
    // One number: the tank is a cube.
    static int volume(int side) {
        // side x side x side.
        return side * side * side;
    }
    // Same name, three numbers: a different parameter list, so it is an overload.
    static int volume(int l, int w, int h) {
        // length x width x height.
        return l * w * h;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Side: ");
        int side = sc.nextInt();
        System.out.print("Length: ");
        int l = sc.nextInt();
        System.out.print("Width: ");
        int w = sc.nextInt();
        System.out.print("Height: ");
        int h = sc.nextInt();
        // One argument: Java picks the cube version.
        System.out.println("Cube: " + Tank.volume(side));
        // Three arguments: Java picks the box version.
        System.out.println("Box: " + Tank.volume(l, w, h));
    }
}`,
    } },
  { q: "Program: A phone with a usual size",
    program: {
      kind: "write", id: "t3aPhone", title: "A phone with a usual size",
      task: <><Q>write a class <code>{"Phone"}</code> with the fields <code>{"name"}</code> (String) and <code>{"gb"}</code> (int) and two constructors: <code>{"Phone(String name, int gb)"}</code> sets both fields, and <code>{"Phone(String name)"}</code> is for the usual size, 64 GB. The short one must call the full one with <code>{"this(...)"}</code>.</Q> <code>{"main"}</code> is given: it makes one phone with each constructor.</>,
      hints: ["The full constructor sets both fields: this.name = name; and this.gb = gb;",
        "The short constructor has a single line: this(name, 64);"],
      tests: [
        { inputs: ["Nova","256"], expect: "Name: Nova\nStorage: 256\nNova 64 GB\nNova 256 GB" },
        { inputs: ["Zed","128"], expect: "Name: Zed\nStorage: 128\nZed 64 GB\nZed 128 GB", hidden: true, why: "Another name and size: keep them in the fields." },
        { inputs: ["Asha","32"], expect: "Name: Asha\nStorage: 32\nAsha 64 GB\nAsha 32 GB", hidden: true, why: "Another name and size: keep them in the fields." },
      ],
      requires: [{ re: /this\s*\(\s*\w+\s*,\s*64\s*\)/, msg: "Call the full constructor from the short one: this(name, 64);" }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        String name = sc.next();
        System.out.print("Storage: ");
        int gb = sc.nextInt();
        Phone a = new Phone(name);
        Phone b = new Phone(name, gb);
        System.out.println(a.name + " " + a.gb + " GB");
        System.out.println(b.name + " " + b.gb + " GB");
    }
}`,
      solution: `import java.util.Scanner;

// A class Phone: its fields and methods stand between these braces.
class Phone {
    // A field: every object has its own name.
    String name;
    // A field: every object has its own gb.
    int gb;
    // The full constructor: it does the real work.
    Phone(String name, int gb) {
        // this.name is the field; name alone is the parameter.
        this.name = name;
        // this.gb is the field; gb alone is the parameter.
        this.gb = gb;
    }
    // Only a name given: the same class name, a shorter parameter list.
    Phone(String name) {
        // Hand over to the full constructor, with the usual size.
        this(name, 64);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        // next() reads one word and stores it in name.
        String name = sc.next();
        System.out.print("Storage: ");
        int gb = sc.nextInt();
        // One value: the short constructor runs.
        Phone a = new Phone(name);
        // Two values: the full constructor runs.
        Phone b = new Phone(name, gb);
        System.out.println(a.name + " " + a.gb + " GB");
        System.out.println(b.name + " " + b.gb + " GB");
    }
}`,
    } },
  { q: "Program: Bus fare, auto fare",
    program: {
      kind: "write", id: "t3aFare", title: "Bus fare, auto fare",
      task: <><Q><code>{"Ride"}</code> has a method <code>{"int fare(int km)"}</code> that returns 0. Write <code>{"Ride"}</code> and two child classes that override it: a <code>{"Bus"}</code> costs 2 rupees a km, and an <code>{"Auto"}</code> costs 30 rupees plus 15 a km. Put <code>{"@Override"}</code> above both overrides.</Q> <code>{"main"}</code> is given: it keeps both in <code>{"Ride"}</code> variables.</>,
      hints: ["class Bus extends Ride { ... } with the same header as the parent: int fare(int km).",
        "Bus: return 2 * km;   Auto: return 30 + 15 * km;"],
      tests: [
        { inputs: ["10"], expect: "Km: 10\nBus: 20\nAuto: 180" },
        { inputs: ["1"], expect: "Km: 1\nBus: 2\nAuto: 45", hidden: true, why: "Another distance." },
        { inputs: ["25"], expect: "Km: 25\nBus: 50\nAuto: 405", hidden: true, why: "Another distance." },
      ],
      requires: [{ re: /class\s+Bus\s+extends\s+Ride\b/, msg: "class Bus must extend Ride." }, { re: /class\s+Auto\s+extends\s+Ride\b/, msg: "class Auto must extend Ride." }, { re: /@Override[\s\S]*@Override/, msg: "Put @Override above both overrides." }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Km: ");
        int km = sc.nextInt();
        Ride a = new Bus();
        Ride b = new Auto();
        System.out.println("Bus: " + a.fare(km));
        System.out.println("Auto: " + b.fare(km));
    }
}`,
      solution: `import java.util.Scanner;

// A class Ride: its fields and methods stand between these braces.
class Ride {
    // The general version: a plain ride has no price.
    int fare(int km) {
        // A field: every object has its own 0.
        return 0;
    }
}
// Bus is a kind of Ride: it gets everything Ride has.
class Bus extends Ride {
    // Ask the compiler to check that this really replaces a parent's method.
    @Override
    // Same name, same parameter, same return type as in Ride.
    int fare(int km) {
        // 2 rupees for every km.
        return 2 * km;
    }
}
// Auto is a kind of Ride: it gets everything Ride has.
class Auto extends Ride {
    // Ask the compiler to check that this really replaces a parent's method.
    @Override
    // Auto gives its own answer to the same question.
    int fare(int km) {
        // 30 rupees to start, then 15 a km.
        return 30 + 15 * km;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Km: ");
        int km = sc.nextInt();
        // A Ride variable can hold any child of Ride.
        Ride a = new Bus();
        // The variable's type is Ride, the object is an Auto.
        Ride b = new Auto();
        System.out.println("Bus: " + a.fare(km));
        System.out.println("Auto: " + b.fare(km));
    }
}`,
    } },
  { q: "Program: An urgent message",
    program: {
      kind: "write", id: "t3aUrgent", title: "An urgent message",
      task: <><Q>write a class <code>{"Message"}</code> with a field <code>{"text"}</code>, a constructor <code>{"Message(String text)"}</code> and a method <code>{"String show()"}</code> that returns the text. Then write <code>{"Urgent extends Message"}</code>: its constructor passes the text up, and its <code>{"show()"}</code> returns <code>{"URGENT "}</code> followed by the parent's version and <code>{"!"}</code>.</Q> <code>{"main"}</code> is given.</>,
      hints: ["Urgent(String text) { super(text); } hands the text to Message's constructor.",
        "In Urgent: return \"URGENT \" + super.show() + \"!\"; super.show() runs the parent's version."],
      tests: [
        { inputs: ["Exam"], expect: "Word: Exam\nExam\nURGENT Exam!" },
        { inputs: ["Fire"], expect: "Word: Fire\nFire\nURGENT Fire!", hidden: true, why: "Another word." },
        { inputs: ["Meeting"], expect: "Word: Meeting\nMeeting\nURGENT Meeting!", hidden: true, why: "Another word." },
      ],
      requires: [{ re: /super\s*\(\s*\w+\s*\)/, msg: "Pass the text up with super(text);" }, { re: /super\s*\.\s*show\s*\(/, msg: "Use the parent's version with super.show()." }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Word: ");
        String word = sc.next();
        Message a = new Message(word);
        Message b = new Urgent(word);
        System.out.println(a.show());
        System.out.println(b.show());
    }
}`,
      solution: `import java.util.Scanner;

// A class Message: its fields and methods stand between these braces.
class Message {
    // A field: every object has its own text.
    String text;
    // Every message is made with its text.
    Message(String text) {
        // this.text is the field; text alone is the parameter.
        this.text = text;
    }
    // Give the text back as it is.
    String show() {
        // A field: every object has its own text.
        return text;
    }
}
// Urgent is a kind of Message: it gets everything Message has.
class Urgent extends Message {
    // The child's constructor receives the text too.
    Urgent(String text) {
        // Message's constructor stores it: super(...) comes first.
        super(text);
    }
    // Ask the compiler to check that this really replaces a parent's method.
    @Override
    // Replaces Message's show() for urgent messages.
    String show() {
        // Use the parent's answer and add to it.
        return "URGENT " + super.show() + "!";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Word: ");
        // next() reads one word and stores it in word.
        String word = sc.next();
        // Make a Message object and keep it in a.
        Message a = new Message(word);
        // An Urgent is a Message, so a Message variable can hold it.
        Message b = new Urgent(word);
        System.out.println(a.show());
        System.out.println(b.show());
    }
}`,
    } },
  { q: "Program: Sharing sweets",
    program: {
      kind: "write", id: "t3aSweets", title: "Sharing sweets",
      task: <><Q>read the number of sweets and of children (<code>{"Sweets: "}</code> and <code>{"Children: "}</code>) and print <code>{"Each gets ..."}</code>. With 0 children the division fails: catch the <code>{"ArithmeticException"}</code> and print <code>{"No children to share with"}</code>. In a <code>{"finally"}</code> block print <code>{"Box closed"}</code>, whatever happens.</Q></>,
      hints: ["Put the division and its print inside try { }. Then } catch (ArithmeticException e) { and } finally {",
        "try: int each = sweets / children; and the print. catch: the other message. finally: Box closed. Do not use an if: let Java throw."],
      tests: [
        { inputs: ["20","4"], expect: "Sweets: 20\nChildren: 4\nEach gets 5\nBox closed" },
        { inputs: ["7","0"], expect: "Sweets: 7\nChildren: 0\nNo children to share with\nBox closed", hidden: true, why: "Try 0 children too." },
        { inputs: ["9","2"], expect: "Sweets: 9\nChildren: 2\nEach gets 4\nBox closed", hidden: true, why: "Try 0 children too." },
        { inputs: ["0","0"], expect: "Sweets: 0\nChildren: 0\nNo children to share with\nBox closed", hidden: true, why: "Try 0 children too." },
      ],
      requires: [{ re: /catch\s*\(\s*ArithmeticException\s+\w+\s*\)/, msg: "Catch the ArithmeticException." }, { re: /\bfinally\b/, msg: "Print Box closed in a finally block." }],
      forbids: [{ re: /\bif\s*\(/, msg: "No if here: let the division throw, and catch it." }],
      solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Sweets: ");
        int sweets = sc.nextInt();
        System.out.print("Children: ");
        int children = sc.nextInt();
        // Something in this block may go wrong.
        try {
            // Dividing an int by 0 throws an ArithmeticException here.
            int each = sweets / children;
            System.out.println("Each gets " + each);
        // Java jumps here when a ArithmeticException is thrown.
        } catch (ArithmeticException e) {
            System.out.println("No children to share with");
        // This block runs in every case.
        } finally {
            System.out.println("Box closed");
        }
    }
}`,
    } },
  { q: "Program: Which locker?",
    program: {
      kind: "write", id: "t3aLocker", title: "Which locker?",
      task: <><Q>the array <code>{"{\"Asha\", \"Ravi\", \"Meena\"}"}</code> says who owns lockers 0, 1 and 2. Read what the user types as text (<code>{"Locker: "}</code>), turn it into an int with <code>{"Integer.parseInt"}</code> and print the owner. For text that is not a number print <code>{"Type a number"}</code>, and for a locker that does not exist print <code>{"No such locker"}</code>. Use one try with two catch blocks.</Q></>,
      hints: ["Read with sc.next(). Integer.parseInt throws a NumberFormatException for text such as two.",
        "A wrong box number throws an ArrayIndexOutOfBoundsException. One catch block for each, one under the other."],
      tests: [
        { inputs: ["1"], expect: "Locker: 1\nRavi" },
        { inputs: ["two"], expect: "Locker: two\nType a number", hidden: true, why: "Try a word, and a number outside 0 to 2." },
        { inputs: ["3"], expect: "Locker: 3\nNo such locker", hidden: true, why: "Try a word, and a number outside 0 to 2." },
        { inputs: ["-1"], expect: "Locker: -1\nNo such locker", hidden: true, why: "Try a word, and a number outside 0 to 2." },
        { inputs: ["2"], expect: "Locker: 2\nMeena", hidden: true, why: "Try a word, and a number outside 0 to 2." },
      ],
      requires: [{ re: /catch\s*\(\s*NumberFormatException\s+\w+\s*\)/, msg: "Catch the NumberFormatException." }, { re: /catch\s*\(\s*ArrayIndexOutOfBoundsException\s+\w+\s*\)/, msg: "Catch the ArrayIndexOutOfBoundsException." }],
      solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Three boxes: 0, 1 and 2.
        String[] owner = {"Asha", "Ravi", "Meena"};
        System.out.print("Locker: ");
        // Read it as text: the user may type anything.
        String typed = sc.next();
        // Something in this block may go wrong.
        try {
            // Text to int. A word throws a NumberFormatException.
            int n = Integer.parseInt(typed);
            // A box that is not there throws an ArrayIndexOutOfBoundsException.
            System.out.println(owner[n]);
        // Java jumps here when a NumberFormatException is thrown.
        } catch (NumberFormatException e) {
            System.out.println("Type a number");
        // Java jumps here when a ArrayIndexOutOfBoundsException is thrown.
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("No such locker");
        }
    }
}`,
    } },
  { q: "Program: Your own exception: a bad PIN",
    program: {
      kind: "write", id: "t3aPin", title: "Your own exception: a bad PIN",
      task: <><Q>write your own checked exception <code>{"PinException"}</code> (its constructor passes the message up), and a class <code>{"Card"}</code> with <code>{"static void check(int pin) throws PinException"}</code>. A PIN must have four digits, 1000 to 9999: for any other number throw a <code>{"PinException"}</code> with the message <code>{"PIN must have 4 digits"}</code>.</Q> <code>{"main"}</code> is given.</>,
      hints: ["class PinException extends Exception { PinException(String msg) { super(msg); } }",
        "In check: if (pin < 1000 || pin > 9999) throw new PinException(\"PIN must have 4 digits\");"],
      tests: [
        { inputs: ["4321"], expect: "PIN: 4321\nPIN accepted" },
        { inputs: ["99"], expect: "PIN: 99\nPIN must have 4 digits", hidden: true, why: "Check the edges: 1000 and 9999 are fine." },
        { inputs: ["1000"], expect: "PIN: 1000\nPIN accepted", hidden: true, why: "Check the edges: 1000 and 9999 are fine." },
        { inputs: ["9999"], expect: "PIN: 9999\nPIN accepted", hidden: true, why: "Check the edges: 1000 and 9999 are fine." },
        { inputs: ["10000"], expect: "PIN: 10000\nPIN must have 4 digits", hidden: true, why: "Check the edges: 1000 and 9999 are fine." },
      ],
      requires: [{ re: /class\s+PinException\s+extends\s+Exception\b/, msg: "PinException must extend Exception." }, { re: /throw\s+new\s+PinException\s*\(/, msg: "Throw it: throw new PinException(...)" }, { re: /check\s*\(\s*int\s+\w+\s*\)\s*throws\s+PinException/, msg: "Announce it in check's header: throws PinException." }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("PIN: ");
        int pin = sc.nextInt();
        try {
            Card.check(pin);
            System.out.println("PIN accepted");
        } catch (PinException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
      solution: `import java.util.Scanner;

// Your own kind of problem: a child of Exception, so it is checked.
class PinException extends Exception {
    // The message comes in when the exception is made.
    PinException(String msg) {
        // Exception keeps the message for getMessage().
        super(msg);
    }
}
// A class Card: its fields and methods stand between these braces.
class Card {
    // throws: a warning to every caller that this may happen.
    static void check(int pin) throws PinException {
        // Outside 1000 to 9999: not four digits.
        if (pin < 1000 || pin > 9999) {
            // Make the exception object and throw it: check() ends here.
            throw new PinException("PIN must have 4 digits");
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("PIN: ");
        int pin = sc.nextInt();
        // Something in this block may go wrong.
        try {
            // If this throws, the next line is skipped.
            Card.check(pin);
            System.out.println("PIN accepted");
        // Java jumps here when a PinException is thrown.
        } catch (PinException e) {
            // getMessage() gives back the text we passed in.
            System.out.println(e.getMessage());
        }
    }
}`,
    } },
  { q: "Program: A book that describes itself",
    program: {
      kind: "write", id: "t3aBook", title: "A book that describes itself",
      task: <><Q>write a class <code>{"Book"}</code> with the fields <code>{"title"}</code> and <code>{"pages"}</code>, a constructor <code>{"Book(String title, int pages)"}</code>, and a <code>{"toString()"}</code> that returns, for example, <code>{"Maths (240 pages)"}</code>.</Q> <code>{"main"}</code> is given: it prints the object itself, so Java calls your <code>{"toString()"}</code>.</>,
      hints: ["The header must be exactly public String toString() , because it overrides Object's method.",
        "return title + \" (\" + pages + \" pages)\";"],
      tests: [
        { inputs: ["Maths","240"], expect: "Title: Maths\nPages: 240\nMaths (240 pages)" },
        { inputs: ["Atlas","64"], expect: "Title: Atlas\nPages: 64\nAtlas (64 pages)", hidden: true, why: "Another book." },
        { inputs: ["Java","512"], expect: "Title: Java\nPages: 512\nJava (512 pages)", hidden: true, why: "Another book." },
      ],
      requires: [{ re: /public\s+String\s+toString\s*\(\s*\)/, msg: "Write public String toString()." }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Title: ");
        String title = sc.next();
        System.out.print("Pages: ");
        int pages = sc.nextInt();
        Book b = new Book(title, pages);
        System.out.println(b);
    }
}`,
      solution: `import java.util.Scanner;

// A class Book: its fields and methods stand between these braces.
class Book {
    // A field: every object has its own title.
    String title;
    // A field: every object has its own pages.
    int pages;
    // Both details are needed to make a book.
    Book(String title, int pages) {
        // this.title is the field; title alone is the parameter.
        this.title = title;
        // this.pages is the field; pages alone is the parameter.
        this.pages = pages;
    }
    // Ask the compiler to check that this really replaces a parent's method.
    @Override
    // Object's toString() is public, so ours must be public too.
    public String toString() {
        // Join the fields into one line of text.
        return title + " (" + pages + " pages)";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Title: ");
        // next() reads one word and stores it in title.
        String title = sc.next();
        System.out.print("Pages: ");
        int pages = sc.nextInt();
        // Make one book from what was typed.
        Book b = new Book(title, pages);
        // Printing an object calls its toString().
        System.out.println(b);
    }
}`,
    } },
  { q: "Program: A thread that prints a table",
    program: {
      kind: "write", id: "t3aTable", title: "A thread that prints a table",
      task: <><Q>write a class <code>{"TableThread"}</code> that extends <code>{"Thread"}</code>. Its constructor takes a number <code>{"n"}</code>, and its <code>{"run()"}</code> prints the first three lines of n's multiplication table, for example <code>{"7 x 1 = 7"}</code>.</Q> <code>{"main"}</code> is given: it starts the thread, waits for it with <code>{"join()"}</code> and prints <code>{"Table done"}</code>.</>,
      hints: ["class TableThread extends Thread { int n; TableThread(int n) { this.n = n; } ... }",
        "public void run() { for (int i = 1; i <= 3; i++) System.out.println(n + \" x \" + i + \" = \" + (n * i)); }"],
      tests: [
        { inputs: ["7"], expect: "Table of: 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\nTable done" },
        { inputs: ["12"], expect: "Table of: 12\n12 x 1 = 12\n12 x 2 = 24\n12 x 3 = 36\nTable done", hidden: true, why: "Another table." },
        { inputs: ["1"], expect: "Table of: 1\n1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\nTable done", hidden: true, why: "Another table." },
      ],
      requires: [{ re: /class\s+TableThread\s+extends\s+Thread\b/, msg: "TableThread must extend Thread." }, { re: /public\s+void\s+run\s*\(\s*\)/, msg: "The work goes in public void run()." }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Table of: ");
        int n = sc.nextInt();
        TableThread t = new TableThread(n);
        t.start();
        t.join();
        System.out.println("Table done");
    }
}`,
      solution: `import java.util.Scanner;

// TableThread is a Thread, so it can be started.
class TableThread extends Thread {
    // A field: every object has its own n.
    int n;
    // Tell the thread which table to print.
    TableThread(int n) {
        // this.n is the field; n alone is the parameter.
        this.n = n;
    }
    // Ask the compiler to check that this really replaces a parent's method.
    @Override
    // run() is the work of the thread. start() makes the JVM call it.
    public void run() {
        // Three lines: i is 1, 2, 3.
        for (int i = 1; i <= 3; i++) {
            // The brackets make Java multiply before it joins the text.
            System.out.println(n + " x " + i + " = " + (n * i));
        }
    }
}

public class Main {
    // join() may throw a checked InterruptedException, so main announces it.
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Table of: ");
        int n = sc.nextInt();
        // The thread object is made, but it is not running yet.
        TableThread t = new TableThread(n);
        // start(), not run(): now there is a second thread.
        t.start();
        // main waits here until the table is finished.
        t.join();
        System.out.println("Table done");
    }
}`,
    } },
  { q: "Program: A Runnable that adds",
    program: {
      kind: "write", id: "t3aEven", title: "A Runnable that adds",
      task: <><Q>write a class <code>{"EvenJob"}</code> that implements <code>{"Runnable"}</code>. Its constructor takes <code>{"n"}</code>; its <code>{"run()"}</code> adds all even numbers from 2 up to n into the field <code>{"total"}</code>.</Q> <code>{"main"}</code> is given: it hands the job to a <code>{"Thread"}</code>, waits, and only then reads <code>{"total"}</code>.</>,
      hints: ["class EvenJob implements Runnable { int n; int total = 0; ... } and public void run() { ... }",
        "for (int i = 2; i <= n; i += 2) total += i;"],
      tests: [
        { inputs: ["10"], expect: "Up to: 10\nSum of evens: 30" },
        { inputs: ["1"], expect: "Up to: 1\nSum of evens: 0", hidden: true, why: "n can be odd, or too small for any even number." },
        { inputs: ["7"], expect: "Up to: 7\nSum of evens: 12", hidden: true, why: "n can be odd, or too small for any even number." },
        { inputs: ["100"], expect: "Up to: 100\nSum of evens: 2550", hidden: true, why: "n can be odd, or too small for any even number." },
      ],
      requires: [{ re: /class\s+EvenJob\s+implements\s+Runnable\b/, msg: "EvenJob must implement Runnable." }, { re: /public\s+void\s+run\s*\(\s*\)/, msg: "The work goes in public void run()." }],
      starter: `import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Up to: ");
        int n = sc.nextInt();
        EvenJob job = new EvenJob(n);
        Thread t = new Thread(job);
        t.start();
        t.join();
        System.out.println("Sum of evens: " + job.total);
    }
}`,
      solution: `import java.util.Scanner;

// implements Runnable: EvenJob is a job that a thread can do.
class EvenJob implements Runnable {
    // A field: every object has its own n.
    int n;
    // The answer is kept in a field, because run() returns nothing.
    int total = 0;
    // Tell the job how far to add.
    EvenJob(int n) {
        // this.n is the field; n alone is the parameter.
        this.n = n;
    }
    // Ask the compiler to check that this really replaces a parent's method.
    @Override
    // The method that Runnable asks for.
    public void run() {
        // Start at 2 and go up in twos: only even numbers.
        for (int i = 2; i <= n; i += 2) {
            // Add this even number to the total.
            total += i;
        }
    }
}

public class Main {
    // join() may throw a checked InterruptedException, so main announces it.
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Up to: ");
        int n = sc.nextInt();
        // The job: what has to be done.
        EvenJob job = new EvenJob(n);
        // The worker: a thread that will do the job.
        Thread t = new Thread(job);
        // The new thread now calls job.run().
        t.start();
        // Without this wait, main could read total too early.
        t.join();
        System.out.println("Sum of evens: " + job.total);
    }
}`,
    } },
];

export default function UnitT3A_1(props) {
  return (
    <AssignmentShell {...props} unitId="UnitT3A_1" crumb="UNIT III › ASSIGNMENT 1" title="Assignment 1: Java Syntax"
      about="Syllabus Unit III: overloading, overriding, this and super, exceptions, threads and locks. Choose the right Java, then write ten short programs."
      minutes={60} quiz={quiz} />
  );
}

// For selfTest (every model program passes) and the answer-key check.
export const QUESTIONS = quiz;
export const EXERCISES = Object.fromEntries(quiz.filter((x) => x.program).map((x) => [x.program.id, x.program]));
