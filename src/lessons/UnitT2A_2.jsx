// Unit II, Assignment 2: logic and coding (Modules 8 and 9).
// An assignment that everyone finishes (src/kit/AssignmentShell.jsx): a wrong
// choice brings a hint, a program can be guided line by line. Off until the
// teacher opens the T2A module in the admin console.
// Keep the questions in `const quiz = [...]` with double-quoted q: the course
// manifest reads them from there for the class dashboard. In a program spec
// `kind` comes before `id`. Comment lines in a solution are what the
// line-by-line guide shows for the code line under them.
// In a tracing question, the lines under "// in main:" stand inside main.

import AssignmentShell from "../kit/AssignmentShell.jsx";

const Q = ({ children }) => <><strong>The question:</strong> {children}</>;

const quiz = [
  // ── Part A: choose the answer ──
  { q: "What does this print?",
    code: `class Num {
    static int add(int a, int b) {
        a = a + b;
        return a;
    }
}
// in main:
int a = 3, b = 4;
int c = Num.add(a, b);
System.out.println(a + " " + c);`,
    options: ["7 7", "3 7", "3 3", "7 3"],
    answer: 1,
    hints: ["The method has its own a and b: copies of the values. Does changing the copy change the a in main?",
      "Inside the method a becomes 7 and is returned, so c is 7. The a in main was only copied."],
    explain: "The method works on its own copy of a, so main's a stays 3. The returned 7 goes into c." },
  { q: "What does this print?",
    code: `class Step {
    int n = 2;
    int next() {
        n = n * 2;
        return n;
    }
}
// in main:
Step s = new Step();
int x = s.next() + s.next();
System.out.println(x);`,
    options: ["12", "8", "16", "6"],
    answer: 0,
    hints: ["n is a field, so it remembers its value between the two calls. Work out the calls one at a time, from the left.",
      "The first call makes n 4 and returns 4. The second call starts from 4, not from 2."],
    explain: "First call: n = 4, returns 4. Second call: n = 8, returns 8. 4 + 8 = 12. If n were a local variable, both calls would return 4." },
  { q: "What does this print?",
    code: `class Bag {
    int items;
    Bag(int items) {
        items = items + 1;
    }
}
// in main:
Bag b = new Bag(6);
System.out.println(b.items);`,
    options: ["7", "6", "1", "0"],
    answer: 3,
    hints: ["There are two things called items here: the field and the parameter. Which one does the line inside the constructor change?",
      "Without this, the name means the parameter. So the field never gets a value. What is the default value of an int field?"],
    explain: "items = items + 1 changes only the parameter, which vanishes when the constructor ends. The field keeps its default 0. this.items = items + 1 would give 7." },
  { q: "What does this print?",
    code: `class Pot {
    int plants;
    Pot(int p) { plants = p; }
}
// in main:
Pot a = new Pot(1);
Pot b = new Pot(5);
a = b;
b.plants = 8;
System.out.println(a.plants + " " + b.plants);`,
    options: ["5 8", "1 8", "8 8", "8 5"],
    answer: 2,
    hints: ["Draw the two pots and an arrow from each name. What does a = b do to the arrows?",
      "After a = b both names point to the SAME pot, the one with 5 plants. Then that pot is changed."],
    explain: "a = b copies the reference, so a and b now name one pot. Changing it through b shows through a as well. The first pot has no name left." },
  { q: "What does this print?",
    code: `class Game {
    static int best = 0;
    int score;
    void play(int s) {
        score = score + s;
        if (score > best) best = score;
    }
}
// in main:
Game a = new Game();
Game b = new Game();
a.play(30);
b.play(20);
b.play(25);
System.out.println(a.score + " " + b.score + " " + Game.best);`,
    options: ["30 25 30", "30 45 45", "75 75 75", "30 45 30"],
    answer: 1,
    hints: ["score belongs to each object, but best is static: one copy for all games. Keep three columns: a.score, b.score, best.",
      "After a.play(30): 30, 0, best 30. b.play(20): 20 does not beat 30. b.play(25) makes b.score 45."],
    explain: "a.score is 30 and b.score is 20 + 25 = 45. best is shared: 30 at first, then 45 when b passes it." },
  { q: "What does this print?",
    code: `class Safe {
    private int coins = 10;
    int take(int n) {
        if (n > coins) n = coins;
        coins = coins - n;
        return n;
    }
}
// in main:
Safe s = new Safe();
System.out.print(s.take(7) + " ");
System.out.print(s.take(7) + " ");
System.out.println(s.take(7));`,
    options: ["7 3 0", "7 7 7", "7 3 7", "7 0 0"],
    answer: 0,
    hints: ["Follow the private field coins from call to call. It starts at 10.",
      "First call: takes 7, leaves 3. Second call: 7 is more than 3, so n becomes 3. What is left for the third?"],
    explain: "10 - 7 leaves 3. The second call may take only 3, which leaves 0, and the third gets 0. The method never lets coins go below 0." },
  { q: "What does this print?",
    code: `class Plant {
    Plant() { System.out.print("seed "); }
    void grow() { System.out.print("leaf "); }
}
class Rose extends Plant {
    Rose() { System.out.print("bud "); }
    void grow() {
        super.grow();
        System.out.print("flower ");
    }
}
// in main:
Rose r = new Rose();
r.grow();`,
    options: ["bud leaf flower", "bud seed leaf flower", "seed bud flower", "seed bud leaf flower"],
    answer: 3,
    hints: ["Two steps: first new Rose(), then r.grow(). In the first step, whose constructor runs first?",
      "The parent's constructor always runs before the child's: seed, bud. Then Rose's grow() starts with super.grow()."],
    explain: "new Rose() runs Plant's constructor (seed) and then its own (bud). grow() calls the parent's version (leaf), then prints flower." },
  { q: "What does this print?",
    code: `class Tea {
    int cost() { return 10; }
    int bill(int cups) { return cups * cost(); }
}
class GingerTea extends Tea {
    int cost() { return 15; }
}
// in main:
Tea t = new GingerTea();
System.out.println(t.bill(4));`,
    options: ["40", "150", "60", "Compile error"],
    answer: 2,
    hints: ["bill() is written in Tea, and it calls cost(). Which cost() runs: Tea's, or the one of the object that was made?",
      "The object was made with new GingerTea(). Java looks for cost() in the object's own class first."],
    explain: "The object is a GingerTea, so the call cost() inside bill() runs GingerTea's version: 4 * 15 = 60. The type of the variable does not matter." },
  { q: "What does this print?",
    code: `abstract class Level {
    int points = 0;
    abstract int bonus();
    void clear() { points = points + 10 + bonus(); }
}
class Easy extends Level {
    int bonus() { return 0; }
}
class Hard extends Level {
    int bonus() { return points + 5; }
}
// in main:
Level a = new Easy();
Level b = new Hard();
a.clear(); a.clear();
b.clear(); b.clear();
System.out.println(a.points + " " + b.points);`,
    options: ["20 30", "20 45", "20 40", "0 15"],
    answer: 1,
    hints: ["Do Easy first: every clear() adds 10. In Hard, the bonus depends on the points the player already has.",
      "Hard, first clear: 0 + 10 + (0 + 5) = 15. Second clear: 15 + 10 + (15 + 5)."],
    explain: "Easy: 10, then 20. Hard: 0 + 10 + 5 = 15, then 15 + 10 + 20 = 45. The bonus grows because it uses the inherited field points." },
  { q: "What does this print?",
    code: `interface Rule { boolean ok(int n); }
class Even implements Rule {
    public boolean ok(int n) { return n % 2 == 0; }
}
class Big implements Rule {
    public boolean ok(int n) { return n > 50; }
}
// in main:
Rule[] rules = { new Even(), new Big() };
int[] nums = { 60, 51, 8, 72 };
int count = 0;
for (int n : nums) {
    boolean all = true;
    for (Rule r : rules) {
        if (!r.ok(n)) all = false;
    }
    if (all) count++;
}
System.out.println(count);`,
    options: ["2", "3", "4", "1"],
    answer: 0,
    hints: ["all stays true only when EVERY rule says ok. So which two things must a number be?",
      "The number must be even AND more than 50. Test 60, 51, 8 and 72 one by one."],
    explain: "60 and 72 are even and above 50. 51 is odd, and 8 is too small. So count is 2. The loop does not need to know which rule it is asking." },

  // ── Part B: write the program ──
  { q: "Program: Total, best and result of three marks",
    program: {
      kind: "write", id: "a2Exam", title: "Total, best and result of three marks",
      task: <><Q>write a class Exam that works out everything about three marks.</Q> The constructor <code>{"Exam(int a, int b, int c)"}</code> keeps the marks in fields. <code>{"int total()"}</code> adds them, <code>{"int best()"}</code> returns the highest, and <code>{"String result()"}</code> returns <code>{"Pass"}</code> only if every mark is 40 or more, otherwise <code>{"Fail"}</code>.</>,
      hints: ["Keep each answer in its own method. For best(): int top = a; then if (b > top) top = b; and the same for c; return top;",
        "result() needs all three: if (a >= 40 && b >= 40 && c >= 40) return \"Pass\"; and after that return \"Fail\";"],
      tests: [
        { inputs: ["55","72","61"], expect: "Mark 1: 55\nMark 2: 72\nMark 3: 61\nTotal: 188\nBest: 72\nResult: Pass" },
        { inputs: ["90","39","95"], expect: "Mark 1: 90\nMark 2: 39\nMark 3: 95\nTotal: 224\nBest: 95\nResult: Fail", hidden: true, why: "One mark below 40 is enough to fail." },
        { inputs: ["40","40","40"], expect: "Mark 1: 40\nMark 2: 40\nMark 3: 40\nTotal: 120\nBest: 40\nResult: Pass", hidden: true, why: "40 itself is a pass." },
        { inputs: ["35","50","88"], expect: "Mark 1: 35\nMark 2: 50\nMark 3: 88\nTotal: 173\nBest: 88\nResult: Fail", hidden: true },
      ],
      requires: [
        { re: /\bint\s+total\s*\(/, msg: "Write int total()." },
        { re: /\bint\s+best\s*\(/, msg: "Write int best()." },
        { re: /\bString\s+result\s*\(/, msg: "Write String result()." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Mark 1: ");
        int x = sc.nextInt();
        System.out.print("Mark 2: ");
        int y = sc.nextInt();
        System.out.print("Mark 3: ");
        int z = sc.nextInt();
        Exam e = new Exam(x, y, z);
        System.out.println("Total: " + e.total());
        System.out.println("Best: " + e.best());
        System.out.println("Result: " + e.result());
    }
}`,
      solution: `import java.util.Scanner;

// The class Exam: the plan that every Exam object is made from.
class Exam {
    // A field: every object has a a of its own.
    int a;
    // A field: every object has a b of its own.
    int b;
    // A field: every object has a c of its own.
    int c;

    // The constructor of Exam: it runs at new Exam(...).
    Exam(int a, int b, int c) {
        // this.a is the field; plain a is the parameter.
        this.a = a;
        // this.b is the field; plain b is the parameter.
        this.b = b;
        // this.c is the field; plain c is the parameter.
        this.c = c;
    }

    // total() gives an int back to the caller.
    int total() {
        // Work out a + b + c and send the answer back to the caller.
        return a + b + c;
    }

    // best() gives an int back to the caller.
    int best() {
        // A local variable: it holds the highest mark seen so far.
        int top = a;
        // Does b beat it?
        if (b > top) top = b;
        // Does c beat the winner of a and b?
        if (c > top) top = c;
        // Send the value of top back to the caller.
        return top;
    }

    // A method may give back a String too.
    String result() {
        // return leaves the method at once, so no else is needed.
        if (a >= 40 && b >= 40 && c >= 40) return "Pass";
        // We come here only when at least one mark is below 40.
        return "Fail";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Mark 1: ");
        int x = sc.nextInt();
        System.out.print("Mark 2: ");
        int y = sc.nextInt();
        System.out.print("Mark 3: ");
        int z = sc.nextInt();
        // new makes the object, and the constructor gets x, y, z.
        Exam e = new Exam(x, y, z);
        System.out.println("Total: " + e.total());
        System.out.println("Best: " + e.best());
        System.out.println("Result: " + e.result());
    }
}`,
    } },
  { q: "Program: The cash machine",
    program: {
      kind: "write", id: "a2Atm", title: "The cash machine",
      task: <><Q>write a class Atm that pays out only when the PIN is right and there is enough money.</Q> It has <code>{"private int balance = 1000"}</code> and <code>{"private int pin = 2468"}</code>. The method <code>{"String withdraw(int p, int amount)"}</code> returns <code>{"Wrong PIN"}</code>, or <code>{"Not enough money"}</code>, or it takes the money out and returns <code>{"Take your cash"}</code>. Check the PIN first. <code>{"int getBalance()"}</code> returns the balance.</>,
      hints: ["Three cases in order: if (p != pin) return \"Wrong PIN\"; then if (amount > balance) return \"Not enough money\";",
        "Only after both checks: balance = balance - amount; return \"Take your cash\"; Taking out exactly the whole balance is allowed."],
      tests: [
        { inputs: ["2468","300"], expect: "PIN: 2468\nAmount: 300\nTake your cash\nBalance: 700" },
        { inputs: ["1111","300"], expect: "PIN: 1111\nAmount: 300\nWrong PIN\nBalance: 1000", hidden: true, why: "A wrong PIN must not change the balance." },
        { inputs: ["2468","1500"], expect: "PIN: 2468\nAmount: 1500\nNot enough money\nBalance: 1000", hidden: true, why: "More than the balance is refused." },
        { inputs: ["2468","1000"], expect: "PIN: 2468\nAmount: 1000\nTake your cash\nBalance: 0", hidden: true, why: "Exactly the balance is allowed." },
        { inputs: ["1111","5000"], expect: "PIN: 1111\nAmount: 5000\nWrong PIN\nBalance: 1000", hidden: true, why: "The PIN is checked first." },
      ],
      requires: [
        { re: /\bprivate\s+int\s+balance\b/, msg: "Make balance private." },
        { re: /\bprivate\s+int\s+pin\b/, msg: "Make pin private." },
        { re: /\bString\s+withdraw\s*\(/, msg: "Write String withdraw(int p, int amount)." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Atm m = new Atm();
        System.out.print("PIN: ");
        int p = sc.nextInt();
        System.out.print("Amount: ");
        int amount = sc.nextInt();
        System.out.println(m.withdraw(p, amount));
        System.out.println("Balance: " + m.getBalance());
    }
}`,
      solution: `import java.util.Scanner;

// The class Atm: the plan that every Atm object is made from.
class Atm {
    // Hidden data: only the methods of Atm can use it.
    private int balance = 1000;
    // Nobody outside can read the PIN.
    private int pin = 2468;

    // The one public service: it checks everything before it pays.
    String withdraw(int p, int amount) {
        // First guard: a wrong PIN stops here, and nothing changes.
        if (p != pin) return "Wrong PIN";
        // Second guard: the machine cannot give more than there is.
        if (amount > balance) return "Not enough money";
        // Both checks passed: take the money out.
        balance = balance - amount;
        // Tell the caller that it worked.
        return "Take your cash";
    }

    // A getter: it lets other classes read the private field, but not change it.
    int getBalance() {
        // Send the value of balance back to the caller.
        return balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // new makes the object; m is the name we use for it.
        Atm m = new Atm();
        System.out.print("PIN: ");
        int p = sc.nextInt();
        System.out.print("Amount: ");
        int amount = sc.nextInt();
        System.out.println(m.withdraw(p, amount));
        System.out.println("Balance: " + m.getBalance());
    }
}`,
    } },
  { q: "Program: All the primes up to n",
    program: {
      kind: "write", id: "a2Primes", title: "All the primes up to n",
      task: <><Q>print every prime number from 2 to n on one line, using a method that tests one number.</Q> Write a class Num with <code>{"static boolean isPrime(int n)"}</code>. main is ready: it calls <code>{"Num.isPrime(i)"}</code> for every i and prints the ones that pass, each with a space after it, and then their count.</>,
      hints: ["isPrime tries every divisor d from 2 upwards while d * d <= n. If n % d == 0, n is not prime: return false; at once.",
        "return true; stands AFTER the loop: only when no divisor was found. Numbers below 2 are not prime, so start with if (n < 2) return false;"],
      tests: [
        { inputs: ["20"], expect: "Up to: 20\n2 3 5 7 11 13 17 19\nCount: 8" },
        { inputs: ["2"], expect: "Up to: 2\n2\nCount: 1", hidden: true, why: "2 is prime." },
        { inputs: ["1"], expect: "Up to: 1\n\nCount: 0", hidden: true, why: "There is no prime up to 1." },
        { inputs: ["50"], expect: "Up to: 50\n2 3 5 7 11 13 17 19 23 29 31 37 41 43 47\nCount: 15", hidden: true, why: "25 and 49 are not prime: test d while d * d <= n." },
      ],
      requires: [
        { re: /\bstatic\s+boolean\s+isPrime\s*\(/, msg: "Write static boolean isPrime(int n) in class Num." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Up to: ");
        int n = sc.nextInt();
        int count = 0;
        for (int i = 2; i <= n; i++) {
            if (Num.isPrime(i)) {
                System.out.print(i + " ");
                count++;
            }
        }
        System.out.println();
        System.out.println("Count: " + count);
    }
}`,
      solution: `import java.util.Scanner;

// The class Num: the plan that every Num object is made from.
class Num {
    // static: a tool that needs no object. It answers yes or no.
    static boolean isPrime(int n) {
        // 1, 0 and negative numbers are not prime.
        if (n < 2) return false;
        // A divisor above the square root always has a partner below it.
        for (int d = 2; d * d <= n; d++) {
            // Found a divisor: the answer is no, leave the method at once.
            if (n % d == 0) return false;
        }
        // The loop found nothing: n is prime.
        return true;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Up to: ");
        int n = sc.nextInt();
        int count = 0;
        // Ask the method about every number from 2 to n.
        for (int i = 2; i <= n; i++) {
            // The method answers true or false, so it can stand in the if.
            if (Num.isPrime(i)) {
                // print, not println: all the primes on one line.
                System.out.print(i + " ");
                // One more prime found.
                count++;
            }
        }
        System.out.println();
        System.out.println("Count: " + count);
    }
}`,
    } },
  { q: "Program: The scoreboard that remembers",
    program: {
      kind: "write", id: "a2Runs", title: "The scoreboard that remembers",
      task: <><Q>write a class Scoreboard that remembers what it was told, ball after ball.</Q> Fields: <code>{"runs"}</code>, <code>{"balls"}</code> and <code>{"sixes"}</code>, all starting at 0. <code>{"void ball(int r)"}</code> adds r to runs, counts the ball, and counts a six when r is 6. <code>{"double rate()"}</code> returns the runs per ball with the decimal part, and 0 when no ball has been bowled.</>,
      hints: ["The three totals must be fields. A local variable inside ball() would start again from 0 at every call.",
        "In rate(): if (balls == 0) return 0; and then return (double) runs / balls; Without (double) the fraction is lost."],
      tests: [
        { inputs: ["4","1","6","0","4"], expect: "Balls: 4\nRuns: 1\nRuns: 6\nRuns: 0\nRuns: 4\nTotal: 11 in 4\nSixes: 1\nRate: 2.75" },
        { inputs: ["0"], expect: "Balls: 0\nTotal: 0 in 0\nSixes: 0\nRate: 0.0", hidden: true, why: "No ball yet: the rate is 0.0, not a division by zero." },
        { inputs: ["2","6","6"], expect: "Balls: 2\nRuns: 6\nRuns: 6\nTotal: 12 in 2\nSixes: 2\nRate: 6.0", hidden: true },
        { inputs: ["3","1","1","0"], expect: "Balls: 3\nRuns: 1\nRuns: 1\nRuns: 0\nTotal: 2 in 3\nSixes: 0\nRate: 0.6666666666666666", hidden: true },
      ],
      requires: [
        { re: /\bvoid\s+ball\s*\(\s*int\s+\w+\s*\)/, msg: "Write void ball(int r)." },
        { re: /\bdouble\s+rate\s*\(/, msg: "Write double rate()." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Scoreboard s = new Scoreboard();
        System.out.print("Balls: ");
        int n = sc.nextInt();
        for (int i = 1; i <= n; i++) {
            System.out.print("Runs: ");
            s.ball(sc.nextInt());
        }
        System.out.println("Total: " + s.runs + " in " + s.balls);
        System.out.println("Sixes: " + s.sixes);
        System.out.println("Rate: " + s.rate());
    }
}`,
      solution: `import java.util.Scanner;

// The class Scoreboard: the plan that every Scoreboard object is made from.
class Scoreboard {
    // Fields live as long as the object, so they remember every ball.
    int runs = 0;
    int balls = 0;
    int sixes = 0;

    // Called once for every ball. r is gone when the method ends.
    void ball(int r) {
        // Add this ball's runs to the total.
        runs = runs + r;
        // One more ball.
        balls++;
        // Count it when it was a six.
        if (r == 6) sixes++;
    }

    // Runs per ball, with the decimal part.
    double rate() {
        // No ball yet: do not divide by 0.
        if (balls == 0) return 0;
        // (double) first, or int / int would cut the fraction off.
        return (double) runs / balls;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // new makes the object; s is the name we use for it.
        Scoreboard s = new Scoreboard();
        System.out.print("Balls: ");
        int n = sc.nextInt();
        // One round for each ball.
        for (int i = 1; i <= n; i++) {
            System.out.print("Runs: ");
            // Read the runs and pass them straight to the method.
            s.ball(sc.nextInt());
        }
        System.out.println("Total: " + s.runs + " in " + s.balls);
        System.out.println("Sixes: " + s.sixes);
        System.out.println("Rate: " + s.rate());
    }
}`,
    } },
  { q: "Program: Book a cab, not a constructor",
    program: {
      kind: "write", id: "a2Cab", title: "Book a cab, not a constructor",
      task: <><Q>write a class Cab whose objects can be made only by its factory methods.</Q> Private fields: <code>{"type"}</code> (String), <code>{"start"}</code> and <code>{"perKm"}</code> (int). The constructor is <code>{"private"}</code>. <code>{"static Cab mini()"}</code> makes a Mini that starts at Rs 50 and costs 12 per km; <code>{"static Cab suv()"}</code> makes an SUV that starts at Rs 100 and costs 20 per km. <code>{"void bill(int km)"}</code> prints, for example, <code>{"Mini for 5 km: Rs 110"}</code>.</>,
      hints: ["A private constructor Cab(String type, int start, int perKm) sets the three fields. Only code inside Cab can call it.",
        "static Cab mini() { return new Cab(\"Mini\", 50, 12); } The bill is start + km * perKm."],
      tests: [
        { inputs: ["5"], expect: "Kilometres: 5\nMini for 5 km: Rs 110\nSUV for 5 km: Rs 200" },
        { inputs: ["0"], expect: "Kilometres: 0\nMini for 0 km: Rs 50\nSUV for 0 km: Rs 100", hidden: true, why: "Even 0 km costs the starting amount." },
        { inputs: ["18"], expect: "Kilometres: 18\nMini for 18 km: Rs 266\nSUV for 18 km: Rs 460", hidden: true },
      ],
      requires: [
        { re: /\bprivate\s+Cab\s*\(/, msg: "Make the constructor private." },
        { re: /\bstatic\s+Cab\s+mini\s*\(/, msg: "Write static Cab mini()." },
        { re: /\bstatic\s+Cab\s+suv\s*\(/, msg: "Write static Cab suv()." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Kilometres: ");
        int km = sc.nextInt();
        Cab a = Cab.mini();
        Cab b = Cab.suv();
        a.bill(km);
        b.bill(km);
    }
}`,
      solution: `import java.util.Scanner;

// The class Cab: the plan that every Cab object is made from.
class Cab {
    // A private field type: only this class can use it.
    private String type;
    // A private field start: only this class can use it.
    private int start;
    // A private field perKm: only this class can use it.
    private int perKm;

    // private: Main cannot write new Cab(...). The factory methods are the only way in.
    private Cab(String type, int start, int perKm) {
        // this.type is the field; plain type is the parameter.
        this.type = type;
        // this.start is the field; plain start is the parameter.
        this.start = start;
        // this.perKm is the field; plain perKm is the parameter.
        this.perKm = perKm;
    }

    // A factory method: static, and it returns a ready object.
    static Cab mini() {
        // Inside Cab the private constructor may be used.
        return new Cab("Mini", 50, 12);
    }

    // A second factory method. Its name says which cab you get.
    static Cab suv() {
        // The prices are fixed here, so no caller can get them wrong.
        return new Cab("SUV", 100, 20);
    }

    // km comes from the caller; the prices come from the cab itself.
    void bill(int km) {
        System.out.println(type + " for " + km + " km: Rs " + (start + km * perKm));
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Kilometres: ");
        int km = sc.nextInt();
        // No new here: the class makes the cab for us.
        Cab a = Cab.mini();
        // The other factory method gives the other kind.
        Cab b = Cab.suv();
        // Call bill() on the object a, and pass km to it.
        a.bill(km);
        // Call bill() on the object b, and pass km to it.
        b.bill(km);
    }
}`,
    } },
  { q: "Program: Double the copy, not the original",
    program: {
      kind: "write", id: "a2Recipe", title: "Double the copy, not the original",
      task: <><Q>a cook wants a recipe for twice as many people, but the original must stay as it is.</Q> Write a class Recipe with <code>{"String dish"}</code>, <code>{"int people"}</code> and <code>{"int rice"}</code> (grams), a constructor for all three, a copy constructor <code>{"Recipe(Recipe r)"}</code>, a method <code>{"void doubleIt()"}</code> that doubles people and rice, and <code>{"void show()"}</code> that prints <code>{"Pulao for 2: 300 g rice"}</code>.</>,
      hints: ["Recipe big = small; would give one recipe with two names, and doubling it would change both. The copy constructor makes a second object.",
        "Recipe(Recipe r) { dish = r.dish; people = r.people; rice = r.rice; } And doubleIt(): people = people * 2; rice = rice * 2;"],
      tests: [
        { inputs: ["Pulao","2","300"], expect: "Dish: Pulao\nPeople: 2\nRice: 300\nPulao for 2: 300 g rice\nPulao for 4: 600 g rice" },
        { inputs: ["Kheer","5","250"], expect: "Dish: Kheer\nPeople: 5\nRice: 250\nKheer for 5: 250 g rice\nKheer for 10: 500 g rice", hidden: true },
        { inputs: ["Lemon Rice","1","90"], expect: "Dish: Lemon Rice\nPeople: 1\nRice: 90\nLemon Rice for 1: 90 g rice\nLemon Rice for 2: 180 g rice", hidden: true },
      ],
      requires: [
        { re: /\bRecipe\s*\(\s*Recipe\s+\w+\s*\)\s*\{/, msg: "Write the copy constructor Recipe(Recipe r)." },
        { re: /\bvoid\s+doubleIt\s*\(/, msg: "Write void doubleIt()." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Dish: ");
        String dish = sc.nextLine();
        System.out.print("People: ");
        int people = sc.nextInt();
        System.out.print("Rice: ");
        int rice = sc.nextInt();
        Recipe small = new Recipe(dish, people, rice);
        Recipe big = new Recipe(small);
        big.doubleIt();
        small.show();
        big.show();
    }
}`,
      solution: `import java.util.Scanner;

// The class Recipe: the plan that every Recipe object is made from.
class Recipe {
    // A field: every object has a dish of its own.
    String dish;
    // A field: every object has a people of its own.
    int people;
    // A field: every object has a rice of its own.
    int rice;

    // The constructor of Recipe: it runs at new Recipe(...).
    Recipe(String dish, int people, int rice) {
        // this.dish is the field; plain dish is the parameter.
        this.dish = dish;
        // this.people is the field; plain people is the parameter.
        this.people = people;
        // this.rice is the field; plain rice is the parameter.
        this.rice = rice;
    }

    // The copy constructor: it builds a new recipe from an old one.
    Recipe(Recipe r) {
        // r is the recipe to copy. Take its values one by one.
        this.dish = r.dish;
        // The number of people...
        this.people = r.people;
        // ...and the rice. The new object now shares nothing that can change.
        this.rice = r.rice;
    }

    // void: doubleIt() does its work and gives nothing back.
    void doubleIt() {
        // Twice the people...
        people = people * 2;
        // ...need twice the rice.
        rice = rice * 2;
    }

    // void: show() does its work and gives nothing back.
    void show() {
        System.out.println(dish + " for " + people + ": " + rice + " g rice");
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Dish: ");
        // nextLine() reads the whole line, spaces too, into dish.
        String dish = sc.nextLine();
        System.out.print("People: ");
        int people = sc.nextInt();
        System.out.print("Rice: ");
        int rice = sc.nextInt();
        // new makes the object, and the constructor gets dish, people, rice.
        Recipe small = new Recipe(dish, people, rice);
        // new + copy constructor: a second object, not a second name.
        Recipe big = new Recipe(small);
        // Call doubleIt() on the object big.
        big.doubleIt();
        // Call show() on the object small.
        small.show();
        // Call show() on the object big.
        big.show();
    }
}`,
    } },
  { q: "Program: Three generations of parcels",
    program: {
      kind: "write", id: "a2Parcel", title: "Three generations of parcels",
      task: <><Q>write three classes in a chain, where each adds its own charge to its parent's.</Q> <code>{"Parcel(int kg)"}</code> has <code>{"int cost()"}</code>: 20 rupees per kg. <code>{"FastParcel extends Parcel"}</code>: the parent's cost plus 50. <code>{"GlassParcel extends FastParcel"}</code>: the parent's cost plus 30. Use <code>{"super.cost()"}</code>, so that 20 and 50 are each written only once.</>,
      hints: ["Each child needs a constructor that passes kg up: FastParcel(int kg) { super(kg); }",
        "In FastParcel: int cost() { return super.cost() + 50; } GlassParcel does the same with 30. Its super is FastParcel, which already has the 50 in it."],
      tests: [
        { inputs: ["4"], expect: "Weight: 4\nNormal: 80\nFast: 130\nGlass: 160" },
        { inputs: ["1"], expect: "Weight: 1\nNormal: 20\nFast: 70\nGlass: 100", hidden: true },
        { inputs: ["10"], expect: "Weight: 10\nNormal: 200\nFast: 250\nGlass: 280", hidden: true },
      ],
      requires: [
        { re: /\bclass\s+FastParcel\s+extends\s+Parcel\b/, msg: "Write class FastParcel extends Parcel." },
        { re: /\bclass\s+GlassParcel\s+extends\s+FastParcel\b/, msg: "Write class GlassParcel extends FastParcel." },
        { re: /super\s*\.\s*cost\s*\([\s\S]*super\s*\.\s*cost\s*\(/, msg: "Use super.cost() in both children." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Weight: ");
        int kg = sc.nextInt();
        Parcel a = new Parcel(kg);
        Parcel b = new FastParcel(kg);
        Parcel c = new GlassParcel(kg);
        System.out.println("Normal: " + a.cost());
        System.out.println("Fast: " + b.cost());
        System.out.println("Glass: " + c.cost());
    }
}`,
      solution: `import java.util.Scanner;

// The class Parcel: the plan that every Parcel object is made from.
class Parcel {
    // A field: every object has a kg of its own.
    int kg;

    // The constructor of Parcel: it runs at new Parcel(...).
    Parcel(int kg) {
        // this.kg is the field; plain kg is the parameter.
        this.kg = kg;
    }

    // cost() gives an int back to the caller.
    int cost() {
        // Work out kg * 20 and send the answer back to the caller.
        return kg * 20;
    }
}

// FastParcel is a child of Parcel: it gets Parcel's fields and methods.
class FastParcel extends Parcel {
    // The constructor of FastParcel: it runs at new FastParcel(...).
    FastParcel(int kg) {
        // Hand kg up to the parent's constructor. This must be the first line.
        super(kg);
    }

    // Replaces Parcel's cost(), but still uses it.
    int cost() {
        // Ask the parent for its price, then add the speed charge.
        return super.cost() + 50;
    }
}

// Multilevel: GlassParcel, then FastParcel, then Parcel.
class GlassParcel extends FastParcel {
    // The constructor of GlassParcel: it runs at new GlassParcel(...).
    GlassParcel(int kg) {
        // Hand kg up to the parent's constructor. This must be the first line.
        super(kg);
    }

    // super here means FastParcel, the class just above.
    int cost() {
        // FastParcel's price has the 50 in it already.
        return super.cost() + 30;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Weight: ");
        int kg = sc.nextInt();
        // new makes the object, and the constructor gets kg.
        Parcel a = new Parcel(kg);
        // A Parcel variable can hold a child object too.
        Parcel b = new FastParcel(kg);
        // And a grandchild.
        Parcel c = new GlassParcel(kg);
        System.out.println("Normal: " + a.cost());
        System.out.println("Fast: " + b.cost());
        System.out.println("Glass: " + c.cost());
    }
}`,
    } },
  { q: "Program: One pay day, many kinds of worker",
    program: {
      kind: "write", id: "a2Wages", title: "One pay day, many kinds of worker",
      task: <><Q>pay out one day's wages to different workers with a single loop.</Q> <code>{"Worker(String name, int hours)"}</code> has <code>{"int wage()"}</code>: 100 per hour. <code>{"Driver extends Worker"}</code> gets 200 more for the vehicle. <code>{"Cook extends Worker"}</code> gets double pay for every hour above 8. main is ready: it keeps them in a <code>{"Worker[]"}</code> and adds up the wages.</>,
      hints: ["Driver and Cook each need a constructor with super(name, hours); and their own wage().",
        "Cook: if (hours <= 8) return super.wage(); otherwise return 800 + (hours - 8) * 200; Try it with 10 hours: 800 + 400 = 1200."],
      tests: [
        { inputs: ["8","8","10"], expect: "Helper hours: 8\nDriver hours: 8\nCook hours: 10\nRavi: 800\nMani: 1000\nDevi: 1200\nTotal: 3000" },
        { inputs: ["5","5","8"], expect: "Helper hours: 5\nDriver hours: 5\nCook hours: 8\nRavi: 500\nMani: 700\nDevi: 800\nTotal: 2000", hidden: true, why: "A cook with exactly 8 hours gets normal pay." },
        { inputs: ["9","0","9"], expect: "Helper hours: 9\nDriver hours: 0\nCook hours: 9\nRavi: 900\nMani: 200\nDevi: 1000\nTotal: 2100", hidden: true },
        { inputs: ["1","2","3"], expect: "Helper hours: 1\nDriver hours: 2\nCook hours: 3\nRavi: 100\nMani: 400\nDevi: 300\nTotal: 800", hidden: true },
      ],
      requires: [
        { re: /\bclass\s+Driver\s+extends\s+Worker\b/, msg: "Write class Driver extends Worker." },
        { re: /\bclass\s+Cook\s+extends\s+Worker\b/, msg: "Write class Cook extends Worker." },
        { re: /\bint\s+wage\s*\(/, msg: "Write int wage()." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Helper hours: ");
        int h = sc.nextInt();
        System.out.print("Driver hours: ");
        int d = sc.nextInt();
        System.out.print("Cook hours: ");
        int c = sc.nextInt();
        Worker[] team = { new Worker("Ravi", h), new Driver("Mani", d), new Cook("Devi", c) };
        int total = 0;
        for (Worker w : team) {
            System.out.println(w.name + ": " + w.wage());
            total = total + w.wage();
        }
        System.out.println("Total: " + total);
    }
}`,
      solution: `import java.util.Scanner;

// The class Worker: the plan that every Worker object is made from.
class Worker {
    // A field: every object has a name of its own.
    String name;
    // A field: every object has a hours of its own.
    int hours;

    // The constructor of Worker: it runs at new Worker(...).
    Worker(String name, int hours) {
        // this.name is the field; plain name is the parameter.
        this.name = name;
        // this.hours is the field; plain hours is the parameter.
        this.hours = hours;
    }

    // wage() gives an int back to the caller.
    int wage() {
        // Work out hours * 100 and send the answer back to the caller.
        return hours * 100;
    }
}

// Driver is a child of Worker: it gets Worker's fields and methods.
class Driver extends Worker {
    // The constructor of Driver: it runs at new Driver(...).
    Driver(String name, int hours) {
        // Hand name and hours up to the parent's constructor. This must be the first line.
        super(name, hours);
    }

    // A driver's own rule.
    int wage() {
        // The normal wage, and 200 for the vehicle.
        return super.wage() + 200;
    }
}

// Hierarchical: Driver and Cook are two children of one parent.
class Cook extends Worker {
    // The constructor of Cook: it runs at new Cook(...).
    Cook(String name, int hours) {
        // Hand name and hours up to the parent's constructor. This must be the first line.
        super(name, hours);
    }

    // A cook's own rule: extra hours count double.
    int wage() {
        // Up to 8 hours nothing special happens.
        if (hours <= 8) return super.wage();
        // 8 hours at 100, and each hour above 8 at 200.
        return 800 + (hours - 8) * 200;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Helper hours: ");
        int h = sc.nextInt();
        System.out.print("Driver hours: ");
        int d = sc.nextInt();
        System.out.print("Cook hours: ");
        int c = sc.nextInt();
        // One array of the parent type holds all three kinds.
        Worker[] team = { new Worker("Ravi", h), new Driver("Mani", d), new Cook("Devi", c) };
        int total = 0;
        // for-each: w is each worker in turn.
        for (Worker w : team) {
            System.out.println(w.name + ": " + w.wage());
            // The object decides which wage() runs.
            total = total + w.wage();
        }
        System.out.println("Total: " + total);
    }
}`,
    } },
  { q: "Program: A plan with one step missing",
    program: {
      kind: "write", id: "a2Plan", title: "A plan with one step missing",
      task: <><Q>a gym has two plans that differ only in the price per month.</Q> <code>{"abstract class Plan"}</code> has <code>{"int months"}</code>, a constructor, <code>{"abstract int perMonth()"}</code> and a complete method <code>{"int total()"}</code>: months x perMonth(), and one month is free when months is 12 or more. <code>{"StudentPlan"}</code> costs 400 per month and <code>{"OfficePlan"}</code> 700. Write the free-month rule only once, in Plan.</>,
      hints: ["total() can call perMonth() although Plan has no body for it: when it runs, the object is always a complete child.",
        "int pay = months; if (months >= 12) pay = pay - 1; return pay * perMonth();"],
      tests: [
        { inputs: ["3"], expect: "Months: 3\nStudent plan: 1200\nOffice plan: 2100" },
        { inputs: ["12"], expect: "Months: 12\nStudent plan: 4400\nOffice plan: 7700", hidden: true, why: "12 months: pay for 11." },
        { inputs: ["11"], expect: "Months: 11\nStudent plan: 4400\nOffice plan: 7700", hidden: true, why: "11 months: no free month yet." },
        { inputs: ["24"], expect: "Months: 24\nStudent plan: 9200\nOffice plan: 16100", hidden: true, why: "Only one month is free, even for 24." },
      ],
      requires: [
        { re: /\babstract\s+class\s+Plan\b/, msg: "Write abstract class Plan." },
        { re: /\babstract\s+int\s+perMonth\s*\(\s*\)\s*;/, msg: "Declare abstract int perMonth();" },
        { re: /\bclass\s+StudentPlan\s+extends\s+Plan\b/, msg: "Write class StudentPlan extends Plan." },
        { re: /\bclass\s+OfficePlan\s+extends\s+Plan\b/, msg: "Write class OfficePlan extends Plan." },
      ],
      forbids: [
        { re: /total\s*\(\s*\)\s*\{[\s\S]*total\s*\(\s*\)\s*\{/, msg: "Write total() only once, in Plan." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Months: ");
        int m = sc.nextInt();
        Plan a = new StudentPlan(m);
        Plan b = new OfficePlan(m);
        System.out.println("Student plan: " + a.total());
        System.out.println("Office plan: " + b.total());
    }
}`,
      solution: `import java.util.Scanner;

// The common rule lives here. Only the price per month is missing.
abstract class Plan {
    // A field: every object has a months of its own.
    int months;

    // The constructor of Plan: it runs at new Plan(...).
    Plan(int months) {
        // this.months is the field; plain months is the parameter.
        this.months = months;
    }

    // The missing step: every child fills it in.
    abstract int perMonth();

    // Complete, although it uses a method that has no body yet.
    int total() {
        // How many months must be paid for?
        int pay = months;
        // A full year or more: one month is free.
        if (months >= 12) pay = pay - 1;
        // perMonth() runs in the child object.
        return pay * perMonth();
    }
}

// StudentPlan is a child of Plan: it gets Plan's fields and methods.
class StudentPlan extends Plan {
    // The constructor of StudentPlan: it runs at new StudentPlan(...).
    StudentPlan(int months) {
        // Hand months up to the parent's constructor. This must be the first line.
        super(months);
    }

    // perMonth() gives an int back to the caller.
    int perMonth() {
        // Send the value of 400 back to the caller.
        return 400;
    }
}

// OfficePlan is a child of Plan: it gets Plan's fields and methods.
class OfficePlan extends Plan {
    // The constructor of OfficePlan: it runs at new OfficePlan(...).
    OfficePlan(int months) {
        // Hand months up to the parent's constructor. This must be the first line.
        super(months);
    }

    // perMonth() gives an int back to the caller.
    int perMonth() {
        // Send the value of 700 back to the caller.
        return 700;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Months: ");
        int m = sc.nextInt();
        // new Plan(m) would not compile: Plan is abstract.
        Plan a = new StudentPlan(m);
        // The same variable type, another child.
        Plan b = new OfficePlan(m);
        System.out.println("Student plan: " + a.total());
        System.out.println("Office plan: " + b.total());
    }
}`,
    } },
  { q: "Program: The cheapest offer wins",
    program: {
      kind: "write", id: "a2Offer", title: "The cheapest offer wins",
      task: <><Q>a shop has several offers, and the customer should always get the best one.</Q> <code>{"interface Offer"}</code> promises <code>{"int apply(int price)"}</code>. <code>{"PercentOffer(int percent)"}</code> takes that many percent off (work out price x percent / 100 in ints). <code>{"FlatOffer(int off)"}</code> takes a fixed amount off, but the price never goes below 0. main is ready: it tries every offer in an <code>{"Offer[]"}</code> and keeps the lowest price.</>,
      hints: ["Both classes need a field, a constructor and a public int apply(int price). Without public it will not compile.",
        "FlatOffer: if (off > price) return 0; return price - off; PercentOffer: return price - price * percent / 100;"],
      tests: [
        { inputs: ["1000"], expect: "Price: 1000\nOffer gives 900\nOffer gives 850\nYou pay 850" },
        { inputs: ["2000"], expect: "Price: 2000\nOffer gives 1800\nOffer gives 1850\nYou pay 1800", hidden: true, why: "Here the percentage is better." },
        { inputs: ["100"], expect: "Price: 100\nOffer gives 90\nOffer gives 0\nYou pay 0", hidden: true, why: "The price cannot go below 0." },
        { inputs: ["1500"], expect: "Price: 1500\nOffer gives 1350\nOffer gives 1350\nYou pay 1350", hidden: true },
      ],
      requires: [
        { re: /\binterface\s+Offer\b/, msg: "Write interface Offer." },
        { re: /\bclass\s+PercentOffer\s+implements\s+Offer\b/, msg: "Write class PercentOffer implements Offer." },
        { re: /\bclass\s+FlatOffer\s+implements\s+Offer\b/, msg: "Write class FlatOffer implements Offer." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Price: ");
        int price = sc.nextInt();
        Offer[] offers = { new PercentOffer(10), new FlatOffer(150) };
        int best = price;
        for (Offer o : offers) {
            int now = o.apply(price);
            System.out.println("Offer gives " + now);
            if (now < best) best = now;
        }
        System.out.println("You pay " + best);
    }
}`,
      solution: `import java.util.Scanner;

// The contract: give me a price, I give you the new price.
interface Offer {
    // Only the promise. The classes write the body.
    int apply(int price);
}

// PercentOffer signs the contract Offer, so it must write Offer's method.
class PercentOffer implements Offer {
    // A field: every object has a percent of its own.
    int percent;

    // The constructor of PercentOffer: it runs at new PercentOffer(...).
    PercentOffer(int percent) {
        // this.percent is the field; plain percent is the parameter.
        this.percent = percent;
    }

    // public, because interface methods are public.
    public int apply(int price) {
        // Multiply before you divide, or the ints lose the fraction.
        return price - price * percent / 100;
    }
}

// FlatOffer signs the contract Offer, so it must write Offer's method.
class FlatOffer implements Offer {
    // A field: every object has a off of its own.
    int off;

    // The constructor of FlatOffer: it runs at new FlatOffer(...).
    FlatOffer(int off) {
        // this.off is the field; plain off is the parameter.
        this.off = off;
    }

    // The same promise, another way to work it out.
    public int apply(int price) {
        // More off than the price: the item is free, never negative.
        if (off > price) return 0;
        // The normal case.
        return price - off;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Price: ");
        int price = sc.nextInt();
        // Different classes in one array: they all signed the contract Offer.
        Offer[] offers = { new PercentOffer(10), new FlatOffer(150) };
        // Without any offer the customer pays the full price.
        int best = price;
        // Try each offer in turn.
        for (Offer o : offers) {
            // The loop does not know which kind of offer o is.
            int now = o.apply(price);
            System.out.println("Offer gives " + now);
            // Cheaper than the best so far? Keep it.
            if (now < best) best = now;
        }
        System.out.println("You pay " + best);
    }
}`,
    } },
];

export default function UnitT2A_2(props) {
  return (
    <AssignmentShell {...props} unitId="UnitT2A_2" crumb="UNIT II › ASSIGNMENT 2" title="Assignment 2: Logic and Coding"
      about="Syllabus Unit II (Modules 8 and 9): follow objects the way Java does, then write ten programs that think: marks, a cash machine, primes, a scoreboard, cabs, copies, parcels, wages, plans and offers. In every program main is ready for you: you write the classes above it."
      minutes={120} quiz={quiz} />
  );
}

// For selfTest (every model program passes) and the answer-key check.
export const QUESTIONS = quiz;
export const EXERCISES = Object.fromEntries(quiz.filter((x) => x.program).map((x) => [x.program.id, x.program]));
