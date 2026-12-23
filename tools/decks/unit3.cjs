// Unit III deck: Polymorphism and concurrent execution (sessions 25 to 31). Content from Foothold Modules 10 and 11.
// Build: see build.cjs. Check the programs: node tools/decks/run-programs.cjs unit3
const { parts } = require("./kit.cjs");
const main = (body, head = "") => `${head}public class Main {
    public static void main(String[] args) {
${body.split("\n").map((l) => (l ? "        " + l : l)).join("\n")}
    }
}`;
const lines = (t) => t.split("\n");

const P = {
  add: { out: "5\n4.0\n6", src: `public class Main {
    static int add(int a, int b) { return a + b; }        //!
    static double add(double a, double b) { return a + b; } //!
    static int add(int a, int b, int c) { return a + b + c; } //!

    public static void main(String[] args) {
        System.out.println(add(2, 3));
        System.out.println(add(2.5, 1.5));
        System.out.println(add(1, 2, 3));
    }
}` },
  dup: { error: "Duplicate method half(int)", src: `public class Main {
    static int half(int n) { return n / 2; }
    static double half(int n) { return n / 2.0; }
}` },
  addWiden: { out: "3.5", src: `public class Main {
    static int add(int a, int b) { return a + b; }
    static double add(double a, double b) { return a + b; }
    public static void main(String[] args) { System.out.println(add(2, 1.5)); }
}` },
  addText: { error: "is not applicable for the arguments (String)", src: `public class Main {
    static int area(int side) { return side * side; }
    public static void main(String[] args) { System.out.println(area("5")); }
}` },
  student: { out: "Unknown 0\nAsha 0\nRavi 15", src: `class Student {
    String name;
    int roll;

    Student() {
        this("Unknown", 0);            //!
    }

    Student(String name) {
        this(name, 0);                 //!
    }

    Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
    }

    void show() {
        System.out.println(name + " " + roll);
    }
}
//---
${main(`new Student().show();
new Student("Asha").show();
new Student("Ravi", 15).show();`)}` },
  widen: { out: "int\nint\ndouble\ndouble", src: `public class Main {
    static void f(int x) {
        System.out.println("int");
    }

    static void f(double x) {
        System.out.println("double");
    }

    public static void main(String[] args) {
        f(5);
        f('A');
        f(5L);
        f(2.5f);
    }
}` },
  payBad: { error: "The method pay(int, double) is ambiguous for the type Main", src: `public class Main {
    static void pay(int bill, double tip) { }
    static void pay(double amount, int table) { }
    public static void main(String[] args) { pay(250, 20); }
}` },
  thisSuper: { out: "Asha, roll 12\nAsha, roll 0", src: `class Person {
    String name;
    Person(String name) {
        this.name = name;              //!
    }
    void show() {
        System.out.print(name);
    }
}

class Student extends Person {
    int roll;
    Student(String name, int roll) {
        super(name);                   //!
        this.roll = roll;              //!
    }
    Student(String name) {
        this(name, 0);                 //!
    }
    void show() {
        super.show();                  //!
        System.out.println(", roll " + roll);
    }
}
//---
${main(`new Student("Asha", 12).show();
new Student("Asha").show();`)}` },
  zoo: { out: "Woof\nMeow\nSome sound", src: `class Animal {
    void sound() {
        System.out.println("Some sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {                     //!
        System.out.println("Woof");
    }
}

class Cat extends Animal {
    @Override
    void sound() {                     //!
        System.out.println("Meow");
    }
}
//---
public class Main {
    public static void main(String[] args) {
        Animal[] pets = { new Dog(), new Cat(), new Animal() };
        for (Animal a : pets) {
            a.sound();                 //!
        }
    }
}` },
  fetch: { error: "The method fetch() is undefined for the type Animal", src: `class Animal { void sound() { } }
class Dog extends Animal { void fetch() { } }
public class Main { public static void main(String[] args) { Animal a = new Dog(); a.fetch(); } }` },
  catDog: { error: "Type mismatch: cannot convert from Cat to Dog", src: `class Animal { }
class Dog extends Animal { }
class Cat extends Animal { }
public class Main { public static void main(String[] args) { Dog d = new Cat(); } }` },
  rule1: { error: "Cannot reduce the visibility of the inherited method from Account", src: `class Account {
    public void show() { }
}
class Savings extends Account {
    void show() { }                    //x
}` },
  rule2: { error: "Cannot override the final method from Animal", src: `class Animal {
    final void breathe() { }
}
class Fish extends Animal {
    void breathe() { }                 //x
}` },
  rule3: { out: "Animal info", src: `class Animal {
    static void info() { System.out.println("Animal info"); }
}
class Dog extends Animal {
    static void info() { System.out.println("Dog info"); }
}
public class Main { public static void main(String[] args) { Animal a = new Dog(); a.info(); } }` },
  parent: { out: "Child hello\nParent hello\nChild hello", src: `class Parent {
    void hello() {
        System.out.println("Parent hello");
    }
}

class Child extends Parent {
    @Override
    void hello() {
        System.out.println("Child hello");
    }
}

public class Main {
    public static void main(String[] args) {
        Parent p = new Child();
        p.hello();
        p = new Parent();
        p.hello();
        Child c = new Child();
        c.hello();
    }
}` },
  object: { out: "Student Asha, roll 12\nfalse\ntrue\ntrue", src: `class Student {
    String name;
    int roll;
    Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
    }
    @Override
    public String toString() {                          //!
        return "Student " + name + ", roll " + roll;
    }
    @Override
    public boolean equals(Object obj) {                 //!
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        Student other = (Student) obj;
        return roll == other.roll && name.equals(other.name);
    }
    @Override
    public int hashCode() {                             //!
        return name.hashCode() + roll;
    }
}
//---
${main(`Student a = new Student("Asha", 12);
Student b = new Student("Asha", 12);
System.out.println(a);
System.out.println(a == b);
System.out.println(a.equals(b));
System.out.println(a.hashCode() == b.hashCode());`)}` },
  crash: { crash: "java.lang.ArithmeticException: / by zero", src: main(`int total = 450, subjects = 0;
int avg = total / subjects;            //x
System.out.println("Average: " + avg);
System.out.println("Report done");`) },
  saved: { out: "No subjects yet\nReport done", src: main(`int total = 450, subjects = 0;
try {                                  //!
    int avg = total / subjects;
    System.out.println("Average: " + avg);
} catch (ArithmeticException e) {      //!
    System.out.println("No subjects yet");
}
System.out.println("Report done");`) },
  flow5: { out: "Start\nAverage: 90\nReport done\nNext student", src: "" },
  flow0: { out: "Start\nError: / by zero\nReport done\nNext student", src: "" },
  many: { out: "Not a number: 12a\nNo such box\nSomething went wrong", src: `public class Main {
    static void read(String[] typed, int i) {
        try {
            int n = Integer.parseInt(typed[i]);
            System.out.println(n * 2);
        } catch (NumberFormatException e) {             //!
            System.out.println("Not a number: " + typed[i]);
        } catch (ArrayIndexOutOfBoundsException e) {    //!
            System.out.println("No such box");
        } catch (Exception e) {                         //!
            System.out.println("Something went wrong");
        }
    }

    public static void main(String[] args) {
        String[] typed = { "12a", "7" };
        read(typed, 0);
        read(typed, 5);
        read(null, 0);
    }
}` },
  box: { out: "Start\nNo such box\nFinally\nEnd", src: `public class Main {
    public static void main(String[] args) {
        int[] marks = { 70, 85, 90 };
        try {
            System.out.println("Start");
            System.out.println(marks[3]);
            System.out.println("After");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("No such box");
        } finally {
            System.out.println("Finally");
        }
        System.out.println("End");
    }
}` },
  order: { error: "Unreachable catch block for NumberFormatException. It is already handled by the catch block for Exception", src: main(`String s = "12a";
try {
    int n = Integer.parseInt(s);
} catch (Exception e) {
} catch (NumberFormatException e) {
}`) },
  noCatch: { error: "Syntax error, insert \"Finally\" to complete BlockStatements", src: main(`try {
    int avg = 450 / 5;
}
System.out.println("Done");`) },
  tryScope: { error: "avg cannot be resolved to a variable", src: main(`try {
    int avg = 450 / 5;
} catch (ArithmeticException e) {
}
System.out.println(avg);`) },
  tickets: { out: "Total: 600\nPlease type digits: four\nTotal: 300", src: main(`String[] typed = { "4", "four", "2" };
for (String t : typed) {
    try {
        int n = Integer.parseInt(t);
        System.out.println("Total: " + n * 150);
    } catch (NumberFormatException e) {
        System.out.println("Please type digits: " + t);
    }
}`) },
  silent: { out: "Invalid age\nTicket booked for age 0", src: `class Person {
    int age;
    void setAge(int a) {
        if (a < 0 || a > 120) {
            System.out.println("Invalid age");
            return;
        }
        age = a;
    }
}
public class Main { public static void main(String[] args) {
    Person p = new Person();
    p.setAge(-5);
    System.out.println("Ticket booked for age " + p.age);
} }` },
  loud: { crash: "java.lang.IllegalArgumentException: Age must be 0 to 120", src: `class Person {
    int age;
    void setAge(int a) {
        if (a < 0 || a > 120) {
            throw new IllegalArgumentException("Age must be 0 to 120");
        }
        age = a;
    }
}
public class Main { public static void main(String[] args) {
    Person p = new Person();
    p.setAge(-5);
    System.out.println("Ticket booked for age " + p.age);
} }` },
  bank: { out: "Withdrew 200\nRefused: Only 300 left", src: `class LowBalanceException extends Exception {           //!
    LowBalanceException(String msg) {
        super(msg);
    }
}

class Account {
    int balance = 500;

    void withdraw(int amount) throws LowBalanceException {   //!
        if (amount > balance) {
            throw new LowBalanceException(                   //!
                "Only " + balance + " left");
        }
        balance = balance - amount;
        System.out.println("Withdrew " + amount);
    }
}
//---
public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        try {
            a.withdraw(200);
            a.withdraw(400);
        } catch (LowBalanceException e) {   //!
            System.out.println("Refused: "
                + e.getMessage());
        }
    }
}` },
  unhandled: { error: "Unhandled exception type AgeException", src: `class AgeException extends Exception { AgeException(String m) { super(m); } }
public class Main {
    static void check(int age) {
        if (age < 18) throw new AgeException("Too young to vote");
    }
}` },
  unwind: { out: "outer start\ninner start\ncaught in main\ndone", src: `public class Main {
    static void inner() {
        System.out.println("inner start");
        int zero = 0;
        int x = 10 / zero;             //x
        System.out.println("inner end");
    }

    static void outer() {
        System.out.println("outer start");
        inner();
        System.out.println("outer end");
    }

    public static void main(String[] args) {
        try {
            outer();
        } catch (ArithmeticException e) {   //!
            System.out.println("caught in main");
        }
        System.out.println("done");
    }
}` },
  counter: { out: "2 Adult: 400\n1 Student: 120\nSorry: Only 2 seats left\nEarned: 520", src: `class SoldOutException extends Exception {
    SoldOutException(String msg) { super(msg); }
}

class Ticket {
    int price() { return 200; }
    String kind() { return "Adult"; }
}

class StudentTicket extends Ticket {
    @Override int price() { return 120; }            //!
    @Override String kind() { return "Student"; }    //!
}

class ChildTicket extends Ticket {
    @Override int price() { return 80; }             //!
    @Override String kind() { return "Child"; }      //!
}
//---
class Counter {
    int seats = 5, earned = 0;
    void book(Ticket t) throws SoldOutException { book(t, 1); }   //!
    void book(Ticket t, int count) throws SoldOutException {
        if (count > seats) {
            throw new SoldOutException("Only " + seats + " seats left");  //!
        }
        seats = seats - count;
        earned = earned + t.price() * count;
        System.out.println(count + " " + t.kind() + ": " + t.price() * count);
    }
}
public class Main {
    public static void main(String[] args) {
        Counter c = new Counter();
        try {
            c.book(new Ticket(), 2);
            c.book(new StudentTicket());
            c.book(new ChildTicket(), 3);
        } catch (SoldOutException e) {                //!
            System.out.println("Sorry: " + e.getMessage());
        } finally {                                   //!
            System.out.println("Earned: " + c.earned);
        }
    }
}` },
  bell: { out: "Class starts\nRing 1 from Bell\nRing 2 from Bell\nRing 3 from Bell\nClass ends", src: `class Bell extends Thread {            //!
    public void run() {                //!
        for (int i = 1; i <= 3; i++) {
            System.out.println("Ring " + i + " from "
                + Thread.currentThread().getName());
        }
    }
}

public class Main {
    public static void main(String[] args)
            throws InterruptedException {
        Bell b = new Bell();
        b.setName("Bell");
        System.out.println("Class starts");
        b.start();                     //!
        b.join();                      //!
        System.out.println("Class ends");
    }
}` },
  runCall: { out: "run() on main", src: `class Printer extends Thread { public void run() { System.out.println("run() on " + Thread.currentThread().getName()); } }
public class Main { public static void main(String[] args) { Printer p = new Printer(); p.setName("Printer"); p.run(); } }` },
  startCall: { out: "run() on Printer", src: `class Printer extends Thread { public void run() { System.out.println("run() on " + Thread.currentThread().getName()); } }
public class Main { public static void main(String[] args) { Printer p = new Printer(); p.setName("Printer"); p.start(); } }` },
  timer: { out: "Rocket: 3\nRocket: 2\nRocket: 1\nLift off!", src: `class Countdown implements Runnable {               //!
    public void run() {
        for (int i = 3; i >= 1; i--) {
            System.out.println(
                Thread.currentThread().getName() + ": " + i);
            try {
                Thread.sleep(100);                  //!
            } catch (InterruptedException e) {
                System.out.println("Interrupted");
            }
        }
    }
}
//---
public class Main {
    public static void main(String[] args)
            throws InterruptedException {
        Countdown job = new Countdown();
        Thread t = new Thread(job, "Rocket");   //!
        t.start();
        t.join();                               //!
        System.out.println("Lift off!");
    }
}` },
  two: { check: (t) => { const l = lines(t); return l.length === 7 && l[6] === "Both said hello" && ["Asha", "Ravi"].every((w) => l.filter((x) => x.startsWith(w)).join() === [1, 2, 3].map((i) => `${w} says hello ${i}`).join()); }, src: `class Greeting implements Runnable {
    public void run() {
        String me = Thread.currentThread().getName();
        for (int i = 1; i <= 3; i++) {
            System.out.println(me + " says hello " + i);
        }
    }
}

public class Main {
    public static void main(String[] args)
            throws InterruptedException {
        Greeting job = new Greeting();
        Thread a = new Thread(job, "Asha");   //!
        Thread b = new Thread(job, "Ravi");   //!
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("Both said hello");
    }
}` },
  sumFixed: { out: "Sum of 1 to 100 = 5050", src: `class Adder implements Runnable {
    int sum = 0;
    public void run() {
        for (int i = 1; i <= 100; i++) {
            sum = sum + i;
        }
    }
}
public class Main {
    public static void main(String[] args) throws InterruptedException {
        Adder job = new Adder();
        Thread t = new Thread(job);
        t.start();
        t.join();
        System.out.println("Sum of 1 to 100 = " + job.sum);
    }
}` },
  nap: { out: "Made: NEW\nStarted, alive: true\nAfter join: TERMINATED\nAlive now: false", src: `class Nap implements Runnable {
    public void run() {
        try {
            Thread.sleep(200);
        } catch (InterruptedException e) {
            System.out.println("Woken early");
        }
    }
}

public class Main {
    public static void main(String[] args)
            throws InterruptedException {
        Thread t = new Thread(new Nap(), "Napper");
        System.out.println("Made: " + t.getState());
        t.start();
        System.out.println("Started, alive: " + t.isAlive());
        t.join();
        System.out.println("After join: " + t.getState());
        System.out.println("Alive now: " + t.isAlive());
    }
}` },
  twice: { crash: "java.lang.IllegalThreadStateException", src: `class Bell extends Thread { public void run() { System.out.println("Ring"); } }
public class Main { public static void main(String[] args) throws InterruptedException {
    Bell b = new Bell(); b.start(); b.join(); b.start(); } }` },
  deposit: { out: "Balance: 20000", src: `class Account {
    int balance = 0;

    synchronized void deposit(int amount) {   //!
        int old = balance;
        Thread.yield();
        balance = old + amount;
    }
}

class Depositor implements Runnable {
    Account acc;
    Depositor(Account acc) { this.acc = acc; }

    public void run() {
        for (int i = 0; i < 1000; i++) {
            acc.deposit(10);
        }
    }
}
//---
public class Main {
    public static void main(String[] args)
            throws InterruptedException {
        Account acc = new Account();
        Thread dad = new Thread(new Depositor(acc));
        Thread mom = new Thread(new Depositor(acc));
        dad.start();
        mom.start();
        dad.join();
        mom.join();
        System.out.println("Balance: " + acc.balance);
    }
}` },
  hall: { out: "Tickets sold: 100\nSeats left: 0", src: `class Hall {
    int seatsLeft = 100, sold = 0;
    void book() {
        synchronized (this) {
            if (seatsLeft > 0) {
                int left = seatsLeft;
                Thread.yield();
                seatsLeft = left - 1;
                sold = sold + 1;
            }
        }
    }
}
class Window implements Runnable {
    Hall hall;
    Window(Hall hall) { this.hall = hall; }
    public void run() { for (int i = 0; i < 80; i++) hall.book(); }
}
public class Main { public static void main(String[] args) throws InterruptedException {
    Hall hall = new Hall();
    Thread w1 = new Thread(new Window(hall)), w2 = new Thread(new Window(hall));
    w1.start(); w2.start(); w1.join(); w2.join();
    System.out.println("Tickets sold: " + hall.sold);
    System.out.println("Seats left: " + hall.seatsLeft);
} }` },
  homework: { check: (t) => { const l = lines(t); return l.length === 5 && l[4] === "Homework done" && ["Asha", "Ravi"].every((w) => l.filter((x) => x.startsWith(w)).length === 2); }, src: `class Item {
    String name;
    Item(String name) { this.name = name; }
}
class Friend implements Runnable {
    String name; Item first, second;
    Friend(String name, Item first, Item second) { this.name = name; this.first = first; this.second = second; }
    public void run() {
        synchronized (first) {
            System.out.println(name + " picks up the " + first.name);
            try { Thread.sleep(50); } catch (InterruptedException e) { }
            synchronized (second) {
                System.out.println(name + " does the homework");
            }
        }
    }
}
public class Main { public static void main(String[] args) throws InterruptedException {
    Item pen = new Item("pen"), book = new Item("book");
    Thread asha = new Thread(new Friend("Asha", pen, book));
    Thread ravi = new Thread(new Friend("Ravi", pen, book));
    asha.start(); ravi.start(); asha.join(); ravi.join();
    System.out.println("Homework done");
} }` },
  locked: { out: "Count: 2000", src: `import java.util.concurrent.locks.ReentrantLock;

class Counter {
    private int count = 0;
    private final ReentrantLock lock =
        new ReentrantLock();            //!

    void increment() {
        lock.lock();                    //!
        try {
            int temp = count;
            Thread.yield();
            count = temp + 1;
        } finally {
            lock.unlock();              //!
        }
    }

    int get() { return count; }
}
//---
class Adder implements Runnable {
    Counter c;
    Adder(Counter c) { this.c = c; }
    public void run() {
        for (int i = 0; i < 1000; i++) {
            c.increment();
        }
    }
}
public class Main {
    public static void main(String[] args)
            throws InterruptedException {
        Counter c = new Counter();
        Thread a = new Thread(new Adder(c));
        Thread b = new Thread(new Adder(c));
        a.start();  b.start();
        a.join();   b.join();
        System.out.println("Count: " + c.get());
    }
}` },
  tryLock: { out: "Hold count: 2\nVisitor: printer busy\nHold count: 1\nVisitor: printing", src: `import java.util.concurrent.locks.ReentrantLock;

class Visitor implements Runnable {
    public void run() {
        if (Main.printer.tryLock()) {
            System.out.println("Visitor: printing");
            Main.printer.unlock();
        } else {
            System.out.println("Visitor: printer busy");
        }
    }
}
//---
public class Main {
    static ReentrantLock printer = new ReentrantLock();

    static void visit() throws InterruptedException {
        Thread v = new Thread(new Visitor());
        v.start();
        v.join();
    }

    public static void main(String[] args)
            throws InterruptedException {
        printer.lock();
        printer.lock();
        System.out.println("Hold count: " + printer.getHoldCount());
        visit();
        printer.unlock();
        System.out.println("Hold count: " + printer.getHoldCount());
        printer.unlock();
        visit();
    }
}` },
  tellers: { out: "Receipt: balance 1000", src: `class Bank {
    private int balance = 0;
    synchronized void deposit(int amount) {
        balance = balance + amount;
    }
    int getBalance() { return balance; }

    class Teller implements Runnable {      //!
        public void run() {
            for (int i = 0; i < 5; i++) {
                deposit(100);
            }
        }
    }

    static class Receipt {                  //!
        static void print(int amount) {
            System.out.println("Receipt: balance " + amount);
        }
    }
}
//---
public class Main {
    public static void main(String[] args)
            throws InterruptedException {
        Bank bank = new Bank();
        Thread t1 = new Thread(bank.new Teller());   //!
        Thread t2 = new Thread(bank.new Teller());   //!
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        Bank.Receipt.print(bank.getBalance());       //!
    }
}` },
  shadow: { out: "3 2 1\n4 2 10", src: `class Outer {
    int x = 1;
    class Inner {
        int x = 2;
        void show(int x) {
            System.out.println(x + " " + this.x
                + " " + Outer.this.x);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Outer o = new Outer();
        Outer.Inner in = o.new Inner();
        in.show(3);
        o.x = 10;
        in.show(4);
    }
}` },
  staticBell: { error: "Cannot make a static reference to the non-static field name", src: `class School {
    private String name = "Green Valley School";
    static class Bell implements Runnable {
        public void run() { System.out.println("Bell rings at " + name); }
    }
}` },
  rush: { out: "Booking closed\nSold: 50\nRefused: 10\nSeats left: 0", src: `import java.util.concurrent.locks.ReentrantLock;
class Hall {
    private int seatsLeft, sold = 0, refused = 0;
    private final ReentrantLock lock = new ReentrantLock();
    Hall(int seats) { seatsLeft = seats; }

    void book() {
        lock.lock();                                  //!
        try {
            if (seatsLeft > 0) {
                int left = seatsLeft;
                Thread.yield();
                seatsLeft = left - 1;
                sold++;
            } else {
                refused++;
            }
        } finally {
            lock.unlock();                            //!
        }
    }
    void report() {
        System.out.println("Sold: " + sold);
        System.out.println("Refused: " + refused);
        System.out.println("Seats left: " + seatsLeft);
    }
//---
    class Window implements Runnable {                //!
        int customers;
        Window(int customers) { this.customers = customers; }
        public void run() {
            for (int i = 0; i < customers; i++) book();
        }
    }
}   // end of class Hall

public class Main {
    public static void main(String[] args)
            throws InterruptedException {
        Hall hall = new Hall(50);
        Thread[] windows = new Thread[3];
        for (int i = 0; i < 3; i++) {
            windows[i] = new Thread(hall.new Window(20));  //!
            windows[i].start();
        }
        for (Thread w : windows) w.join();            //!
        System.out.println("Booking closed");
        hall.report();
    }
}` },
};
const FLOW = `System.out.println("Start");
try {
    int avg = total / subjects;                    //!
    System.out.println("Average: " + avg);
} catch (ArithmeticException e) {                  //!
    System.out.println("Error: " + e.getMessage());
} finally {                                        //!
    System.out.println("Report done");
}
System.out.println("Next student");`;
P.flow5.src = main("int total = 450, subjects = 5;\n" + FLOW);
P.flow0.src = main("int total = 450, subjects = 0;\n" + FLOW);

const inside = (src) => src.split("\n").slice(2, -2).map((l) => l.replace(/^ {8}/, "")).join("\n"); // the lines inside main()

function build(kit) {
  const { C, F, slide, titleSlide } = kit;
  const lab = (l) => F(`HANDS-ON (FOOTHOLD ${l}, CODE IT)`, "HANDS-ON (LAB)");
  let s;

  titleSlide({ unit: "UNIT III", title: "Polymorphism and\nConcurrent Execution",
    info: "Object Oriented Programming with Java (CSE23CT105)  •  Sessions 25 to 31  •  CO2, CO3",
    topics: "Overloading, this and super, overriding, exception handling, threads, synchronization, reentrant locks, nested and inner classes",
    chips: [F("FOOTHOLD MODULES 10 AND 11", "WITH SPEAKER NOTES"), "CONCEPTS + CODE + ACTIVITIES"],
    code: "Animal a =\n    new Dog();\na.sound();\n\n// Woof",
    notes: F(`Purpose: this deck is for teachers taking syllabus Unit III (sessions 25 to 31 of the course plan). It follows Foothold Modules 10 and 11 lesson by lesson, with the same class names and example programs, so students can move between the slides and the site without meeting new code.

How each topic is built: a real-life analogy, a code slide, and a predict-the-output or activity slide (activities come from the course plan's teaching notes). Every slide's notes say which Foothold lesson it comes from.

Course outcomes: CO2 (sessions 25 and 26) and CO3 (sessions 27 to 31).

Foothold: https://aishugithub.github.io/course_java`,
`Purpose: this deck is for teachers taking syllabus Unit III (sessions 25 to 31 of the course plan). The same few example classes (Student, Animal-Dog-Cat, Account, the ticket counter, the booking hall) run through the unit, so students meet familiar code from session to session.

How each topic is built: a real-life analogy, a code slide, and a predict-the-output or activity slide (activities come from the course plan's teaching notes). The notes give the answers, the board work and a hands-on lab task.

Course outcomes: CO2 (sessions 25 and 26) and CO3 (sessions 27 to 31).`) });

  // ---- roadmap
  s = slide({ title: "Unit III roadmap: sessions 25 to 31", tag: "START HERE", notes:
`The syllabus line for Unit III: Overloading, Overriding, Super and This keywords, Nested class vs Inner class, Exception handling, Threads, Synchronization, Reentrant Locks.

Two of these topics have no session of their own in the course plan: 'super and this' and 'nested class vs inner class'. This deck teaches super and this with constructor overloading (session 25), and nested and inner classes after locks (session 31), where an inner class makes a natural Runnable.

Suggested pacing: about 5 to 7 slides per 50-minute session, leaving 15 minutes for the hands-on tasks. Exception handling has two sessions (27 and 28).` });
  const road = (x, head, color, items) => {
    s.head(x, 1.3, 5.75, head, color);
    items.forEach(([n, t, w, c], i) => {
      const y = 1.88 + i * 0.64;
      s.card(x, y, 5.75, 0.54); s.num(x + 0.14, y + 0.07, n, c || color);
      s.text(x + 0.68, y + 0.13, 3.3, 0.3, t, { fontSize: 14, bold: true, color: C.navy });
      s.text(x + 3.75, y + 0.16, 1.85, 0.25, w, { fontSize: 10.5, color: C.grey, align: "right" });
    });
  };
  road(0.6, F("MODULE 10  •  ONE NAME, MANY FORMS", "PART A  •  ONE NAME, MANY FORMS"), C.blue, [
    [1, "Overloading", "S25" + F("  •  Lessons 10.1, 10.2", "")], [2, "this and super", "S25" + F("  •  Lessons 9.2, 10.2", "")],
    [3, "Overriding", "S26" + F("  •  Lesson 10.3", "")], [4, "The Object class", "S26" + F("  •  Lesson 10.7", "")],
    [5, "Exception handling", "S27-28" + F("  •  Lesson 10.4", "")], [6, "Your own exceptions", "S28" + F("  •  Lesson 10.5", "")],
    ["★", "Case: ticket counter", "S28" + F("  •  Lesson 10.6", ""), C.yellow]]);
  road(7.0, F("MODULE 11  •  TWO THINGS AT ONCE", "PART B  •  TWO THINGS AT ONCE"), C.purple, [
    [7, "Threads and their life cycle", "S29" + F("  •  11.1 to 11.3", "")], [8, "Synchronization", "S30" + F("  •  Lesson 11.4", "")],
    [9, "Deadlock", "S30" + F("  •  Lesson 11.5", "")], [10, "Reentrant locks", "S31" + F("  •  Lesson 11.5", "")],
    [11, "Nested and inner classes", "S31" + F("  •  Lesson 11.6", "")], ["★", "Capstone: ticket rush", "S31" + F("  •  Lesson 11.7", ""), C.yellow],
    ["?", "Likely exam questions", F("10.T and 11.T", "Revision"), C.coral]]);
  s.text(0.6, 6.5, 12, 0.35, "Part A: one call can behave in many ways, and a problem need not stop the program. Part B: one program can do many things at once.", { fontSize: 13, italic: true, color: C.grey });

  // ---- recap
  s = slide({ title: "Recap from Unit II: what we build on", tag: "RECAP", src: "Lessons 9.1, 9.2 and 9.5", notes:
`Ask (3 min): 'What does Student get from Person without writing it?' (name and greet). 'What does IS-A mean?' (a Student is a Person, so a Student can be used wherever a Person is expected).

Point at the three cards on the right. Each one returns in this unit: IS-A becomes a parent-type variable pointing at a child object; overriding becomes runtime polymorphism; an interface (Payable) becomes Runnable, the interface behind threads.` });
  s.card(0.6, 1.3, 5.95, 4.55); s.head(0.85, 1.5, 5.45, "PERSON AND STUDENT", C.blue);
  s.code(0.85, 2.0, 5.45, `class Person {
    String name;

    void greet() {
        System.out.println("Hi, I am " + name);
    }
}

class Student extends Person {   //!
    int roll;
}`);
  s.text(0.85, 4.75, 5.45, 0.8, "Student gets name and greet() without writing them, and adds roll.", { fontSize: 14 });
  [["IS-A", C.green, "A Student IS-A Person.", "Person p = new Student();   S26"], ["OVERRIDING", C.purple, "A child writes its own version of an inherited method.", "one call, many behaviours   S26"], ["INTERFACE", C.coral, "A class promises to have certain methods.", "class Job implements Runnable   S29"]].forEach(([h, c, a, b], i) => {
    const y = 1.3 + i * 1.55; s.card(6.85, y, 5.9, 1.42); s.head(7.1, y + 0.16, 1.7, h, c);
    s.text(9.0, y + 0.2, 3.6, 0.55, a, { fontSize: 14 }); s.text(7.1, y + 0.95, 5.5, 0.3, "→ " + b, { fontSize: 13, bold: true, color: c });
  });
  s.key(6.15, "Unit III makes these three ideas work together: one call that adapts to the object it meets.");

  // ======== S25
  s = slide({ title: "Why overloading? Three adds, three names", tag: "S25  •  OVERLOADING", src: "Lesson 10.1, section 'The Need'", notes:
`Ask first: 'In C, how many names do you need to add two ints, two doubles and three ints?' (three). C's own library has the same problem: abs, labs, fabs.

Then show the Java side: one name, add. Java looks at the arguments and picks the version.

Everyday analogy: the word 'call'. Call a friend, call a taxi, call a meeting. One word; what follows it tells you which meaning.

Definition for the notebook: method overloading is having several methods in the same class with the same name but different parameter lists.` });
  s.lead("Add two ints, add two doubles, add three ints. How many names must you remember?");
  s.card(0.6, 1.8, 5.95, 3.95); s.head(0.85, 2.0, 5.45, "C: A NEW NAME EACH TIME", C.coral);
  s.code(0.85, 2.5, 5.45, `int    add_int(int a, int b)
double add_double(double a, double b)
int    add_three(int a, int b, int c)

add_int(2, 3);
add_double(2.5, 1.5);
add_three(1, 2, 3);`);
  s.text(0.85, 4.7, 5.45, 0.75, "Three names for one job. C's own library does it too: abs(), labs(), fabs().", { fontSize: 14, bold: true, color: "C9493A" });
  s.card(6.8, 1.8, 5.95, 3.95); s.head(7.05, 2.0, 5.45, "JAVA: ONE NAME, MANY VERSIONS", C.green);
  s.code(7.05, 2.5, 5.45, `static int    add(int a, int b)          //!
static double add(double a, double b)    //!
static int    add(int a, int b, int c)   //!

add(2, 3);         // 5
add(2.5, 1.5);     // 4.0
add(1, 2, 3);      // 6`);
  s.text(7.05, 4.7, 5.45, 0.75, "One name. Java looks at the arguments and picks the version that matches.", { fontSize: 14, bold: true, color: "2F7D55" });
  s.key(5.95, 'Analogy: "call" a friend, "call" a taxi, "call" a meeting. One word; what follows tells you which.');
  s.sub(6.4, "Method overloading: several methods in one class with the same name but different parameter lists.");

  s = slide({ title: "Activity: legal overload or clash?", tag: "S25  •  THINK-PAIR-SHARE", src: "Lesson 10.1, section 'The Rule' (six tappable pairs)", notes:
`Run it (6 min): cover the last two columns. Think 1 minute alone, agree with a neighbour for 2 minutes, then pairs vote pair by pair: legal or clash?

The rule: Java tells methods apart by their signature: the name plus the parameter types, in order. Number, type or order must differ. The return type, the parameter names and the word static are not part of the signature.

Common wrong answer: pair 4. Students expect the return type to matter. Ask: 'If you write half(7); on a line of its own, which one should Java run?' It cannot tell.

Real compiler message for pair 4: Duplicate method half(int) in type Main (Eclipse), or 'method half(int) is already defined' (javac).` });
  const yes = { text: "Legal", bold: true, color: "2F7D55", fill: C.outBg }, no = { text: "Clash", bold: true, color: "B23B2C", fill: C.errBg };
  const m = (t) => ({ text: t, mono: true });
  s.table(0.6, 1.3, [0.5, 3.35, 3.75, 1.05, 3.5], [["", "First method", "Second method", "Answer", "Why"],
    ["1", m("void print(int x)"), m("void print(String x)"), yes, "Different type"],
    ["2", m("int sum(int a, int b)"), m("int sum(int a, int b, int c)"), yes, "Different number"],
    ["3", m("void pay(int amt, String to)"), m("void pay(String to, int amt)"), yes, "Different order of types"],
    ["4", m("int half(int n)"), m("double half(int n)"), no, "Only the return type differs"],
    ["5", m("int area(int side)"), m("int area(int s)"), no, "Only the parameter name differs"],
    ["6", m("static void show(int x)"), m("void show(int x)"), no, "static is not in the signature"]], { size: 12, rowH: 0.52, heads: [C.navy, C.blue, C.purple, C.teal, C.navy] });
  s.list(0.6, 5.15, 12.15, 1.15, "SIGNATURE = NAME + PARAMETER TYPES, IN ORDER", C.navy, ["Change the number, the type or the order of the parameters. Anything else is a duplicate method."]);
  s.key(6.45, "The return type alone can never make an overload.");

  s = slide({ title: "How Java chooses: exact match, then widen", tag: "S25  •  COMPILE TIME", src: "Lesson 10.1, section 'Pick One', and Lesson 10.2, section 'Closest Match'", notes:
`Work through the table with the three add versions from the first slide still in view on the board.

Row by row: (2, 3) is an exact match. (1, 2, 3): only one version takes three. (2, 1.5): there is no add(int, double), so Java widens 2 to 2.0. ("2", "3"): no version takes Strings and a String never widens to a number, so it is a compile error.

The ladder: byte, short, int, long, float, double. char joins at int. Java climbs, and never comes down (narrowing needs a cast).

Name to teach: the choice is made while compiling, so overloading is called compile-time (or static) polymorphism. Overriding, next session, is the run-time kind.` });
  s.table(0.6, 1.3, [2.6, 3.6, 1.6, 4.35], [["Call", "Version chosen", "Result", "Why"],
    [m("add(2, 3)"), m("add(int, int)"), m("5"), "Exact match"], [m("add(1, 2, 3)"), m("add(int, int, int)"), m("6"), "Only one version takes three"],
    [m("add(2, 1.5)"), m("add(double, double)"), m("3.5"), "No exact match: 2 widens to 2.0"],
    [m('add("2", "3")'), { text: "none", color: "B23B2C" }, { text: "error", color: "B23B2C", bold: true }, "A String never widens to a number"]], { rowH: 0.46 });
  s.text(0.6, 3.9, 8, 0.3, "THE WIDENING LADDER: JAVA CLIMBS, NEVER COMES DOWN", { fontSize: 11, bold: true, color: C.grey });
  ["byte", "short", "int", "long", "float", "double"].forEach((t, i) => { s.box(0.6 + i * 2.1, 4.35, 1.6, 0.55, t, i === 2 ? C.purple : C.blue, { size: 14 }); if (i < 5) s.line(2.22 + i * 2.1, 4.625, 2.68 + i * 2.1, 4.625, C.blue); });
  s.box(4.8, 5.35, 1.6, 0.5, "char", C.purple, { size: 14 }); s.line(5.6, 5.33, 5.6, 4.93, C.purple);
  s.text(6.6, 5.42, 5.5, 0.35, "A char joins the ladder at int.", { fontSize: 14, color: C.grey });
  s.key(6.05, "Exact match first, else the nearest step up the ladder, else a compile error.");
  s.sub(6.5, "Chosen while compiling, so overloading is called compile-time (static) polymorphism.");

  s = slide({ title: "Constructors can be overloaded too: this(...)", tag: "S25  •  CONSTRUCTORS", src: "Lesson 10.2, sections 'Many Ways In' and 'this(...)', exercise 'Three constructors, one does the work'", notes:
`Story: a college admits students with different amounts of detail. No details yet, only a name, or name and roll number. Three constructors, three ways in.

Ask: 'Without this(...), how many places set name and roll?' (three). With this(...), the short constructors fill in the missing values and hand over to the full one, so the setting-up code lives in one place.

Trace new Student("Asha") on the board: it matches Student(String); its only line is this(name, 0); the two-parameter constructor sets both fields; back, and the object is ready.

Rule: this(...) must be the first line of the constructor.

Hands-on: give Rect(int w, int h) a second constructor Rect(int side) that calls this(side, side). new Rect(5).area() is 25.` });
  s.code(0.6, 1.3, 6.1, parts(P.student.src)[0], { h: 4.75 });
  s.code(7.0, 1.3, 5.75, inside(parts(P.student.src)[1]));
  s.out(7.0, 2.35, 5.75, "Output", P.student.out);
  s.list(7.0, 3.35, 5.75, 2.7, "ONE CONSTRUCTOR DOES THE WORK", C.blue, [["Student():", 'passes "Unknown" and 0 on.'], ["Student(name):", "passes the name and 0 on."], ["Student(name, roll):", "sets the fields. A change is made in one place."], ["Rule:", "this(...) must be the first line."]]);
  s.key(6.25, "Overloaded constructors: make an object with as much, or as little, detail as you have.");

  s = slide({ title: "this and super: my object, my parent", tag: "S25  •  THIS AND SUPER", src: "Lessons 8.2, 9.2 and 10.2", notes:
`'Super and This keywords' is named in the Unit III syllabus line but has no session of its own in the course plan. Teach it here, right after this(...).

Two words, two forms each. With a dot: this.name is my own field; super.show() is the parent's version of a method. With brackets: this(...) calls another constructor of my class; super(...) calls the parent's constructor.

Trace new Student("Asha").show(): Student(String) calls this(name, 0); that one calls super(name), so Person sets name; then roll = 0. show() runs Person's show() first, then adds the roll.

Ask: 'Can one constructor have both this(...) and super(...)?' No: each must be the first line.

'Differentiate this and super' is a regular short question. The table is the answer.` });
  s.code(0.6, 1.3, 5.7, parts(P.thisSuper.src)[0], { h: 4.6 });
  s.out(0.6, 6.05, 5.7, "Output", P.thisSuper.out);
  s.table(6.55, 1.3, [1.5, 2.35, 2.35], [["Point", "this", "super"], ["Means", "This object", "The parent part"], ["Field", m("this.name"), m("super.name")], ["Method", m("this.show()"), m("super.show()")], ["Constructor", "this(...): same class", "super(...): parent's"], ["Used for", "A field hidden by a parameter; chaining", "Reusing the parent's code"], ["Place", "First line, for this(...)", "First line, for super(...)"]], { size: 12, rowH: 0.52 });
  s.code(6.55, 5.15, 6.2, inside(parts(P.thisSuper.src)[1]));
  s.text(6.55, 6.05, 6.2, 0.6, "One constructor can't have both this(...) and super(...): each must come first.", { fontSize: 14, bold: true, color: C.blue });

  s = slide({ title: "Predict the output: climb the ladder", tag: "S25  •  ACTIVITY", src: "Lesson 10.2, exercises 'Predict: climb the ladder' and 'Bug: Java can't decide'; Lesson 10.1 exercises for hands-on", notes:
`Predict-and-run (5 min): cover the Answer strip. Students write four lines, compare with a neighbour, then reveal.

Why: 5 is an int, an exact match. 'A' is a char and climbs in at int. 5L is a long; there is no f(long), and a long can't go down to int, so it climbs to double. 2.5f climbs from float to double.

The ambiguous call: pay(250, 20) needs one widening for either version, so neither is closer and Java refuses to guess. Fix the call: pay(250, 20.0).

Hands-on (15 min): the two tasks on the slide. For max of three: return max(max(a, b), c);` });
  s.code(0.6, 1.3, 5.9, P.widen.src, { h: 4.0 });
  s.out(0.6, 5.35, 5.9, "Answer", P.widen.out);
  s.card(6.85, 1.3, 5.9, 2.95); s.head(7.1, 1.5, 5.4, "JAVA CAN'T DECIDE", C.coral);
  s.code(7.1, 1.98, 5.4, `static void pay(int bill, double tip)
static void pay(double amount, int table)

pay(250, 20);      // which one?   //x`);
  s.out(7.1, 3.2, 5.4, "Compiler", "The method pay(int, double)\nis ambiguous for the type Main", { err: true });
  s.text(7.1, 3.89, 5.4, 0.3, "Fix the call: pay(250, 20.0);", { fontSize: 14, bold: true, color: "2F7D55" });
  s.list(6.85, 4.45, 5.9, 1.95, lab("10.1"), C.green, [["Fix:", "two half() methods that differ only in return type."], ["Make:", "max(int a, int b, int c) that calls max(int, int)."]]);

  // ======== S26
  s = slide({ title: "Why overriding? Every new animal breaks the switch", tag: "S26  •  OVERRIDING", src: "Lesson 10.3, section 'The Need'", notes:
`Ask: 'The zoo gets a duck. What must you change on the left? And on the right?' Left: this switch, and every other switch on a.type (food, cage size, print name...). Right: nothing in the loop. You add a class Duck with its own sound().

Analogy: a TV remote's power button. The same press works on any brand, and each TV switches off in its own way. The remote has no list of brands.

Definition: polymorphism ('many forms') is one call that behaves differently depending on the object. Overriding is a child class writing its own version of an inherited method.

This recalls overriding from Unit II, where the child replaced the parent's show(). The new part today is calling it through a parent-type variable.` });
  s.lead("A zoo program prints each animal's sound. The zoo buys a duck. What must you change?");
  s.card(0.6, 1.8, 5.95, 3.95); s.head(0.85, 2.0, 5.45, "C: A TYPE TAG AND A SWITCH", C.coral);
  s.code(0.85, 2.5, 5.45, `switch (a.type) {
  case DOG: printf("Woof\\n"); break;
  case CAT: printf("Meow\\n"); break;
  case COW: printf("Moo\\n");  break;
  // DUCK? edit here ...             //x
}`);
  s.text(0.85, 4.6, 5.45, 0.95, "Every new animal means editing this switch, and every other switch like it (food, cage, name ...).", { fontSize: 14, bold: true, color: "C9493A" });
  s.card(6.8, 1.8, 5.95, 3.95); s.head(7.05, 2.0, 5.45, "JAVA: EACH OBJECT KNOWS ITS OWN SOUND", C.green);
  s.code(7.05, 2.5, 5.45, `for (Animal a : zoo) {
    a.sound();              //!
}

class Duck extends Animal { ... }`);
  s.text(7.05, 4.6, 5.45, 0.95, "A duck is one new class with its own sound(). The loop never changes.", { fontSize: 14, bold: true, color: "2F7D55" });
  s.key(5.95, "Analogy: a remote's power button works on any TV. Each TV switches off in its own way.");
  s.sub(6.4, "Polymorphism (\"many forms\"): one call behaves differently depending on the object.");

  s = slide({ title: "One loop, many sounds", tag: "S26  •  CODE", src: "Lesson 10.3, exercise 'One loop, many sounds'", notes:
`Live code this one. Type Animal and Dog, run, then add Cat without touching main except the array.

Point at three things. The array type is Animal[], yet it holds a Dog and a Cat: allowed because a Dog IS-A Animal. The loop has one call, a.sound(). The output has three different lines.

@Override is optional but worth insisting on: if you misspell the method (sounds()), the compiler tells you that nothing is overridden. Without it, you silently get a new method.

Demonstrate: change sound() in Cat to sounds() and keep @Override. The compiler says the method must override or implement a supertype method.` });
  s.code(0.6, 1.3, 5.6, parts(P.zoo.src)[0], { h: 4.95 });
  s.code(6.5, 1.3, 6.25, parts(P.zoo.src)[1]);
  s.out(6.5, 3.27, 6.25, "Output", P.zoo.out);
  s.list(6.5, 4.22, 6.25, 2.05, "WHAT TO NOTICE", C.navy, [["Animal[]", "holds dogs and cats: each IS-A Animal."], ["a.sound()", "is written once and behaves three ways."], ["@Override", "asks the compiler to check the name and parameters."]]);
  s.key(6.45, "Overriding: same name, same parameters, in a child class.");

  s = slide({ title: "Variable type vs object type", tag: "S26  •  UPCASTING", src: "Lesson 10.3, section 'Variable vs Object' (choose the variable, the object and the call)", notes:
`This is the slide students need most. Two questions, two different answers.

Question 1: what am I ALLOWED to call? The variable's type decides, while compiling. a is an Animal, so a.fetch() is refused, even though the object is a Dog.

Question 2: which VERSION runs? The object decides, while running. The object is a Dog, so Dog's sound() runs.

Pointing a parent-type variable at a child object is called upcasting. It is always safe, so no cast is needed.

Ask: 'Why is Dog d = new Cat(); refused?' A Cat is not a Dog. 'And Dog d = new Animal();?' Not every Animal is a Dog.` });
  s.text(0.6, 1.25, 6, 0.3, "Animal a = new Dog();", { fontFace: "Consolas", fontSize: 18, bold: true, color: C.navy });
  s.text(0.6, 1.85, 2, 0.25, "STACK: THE VARIABLE", { fontSize: 11, bold: true, color: C.grey });
  s.box(0.6, 2.15, 2.0, 1.0, "Animal a", C.blue, { size: 15 });
  s.line(2.65, 2.65, 3.75, 2.65, C.blue, { width: 2.5 });
  s.text(3.85, 1.85, 2.7, 0.25, "HEAP: THE OBJECT", { fontSize: 11, bold: true, color: C.grey });
  s.box(3.85, 2.15, 2.7, 1.0, "Dog\nsound()   fetch()", C.green, { size: 14 });
  s.card(6.9, 1.3, 5.85, 1.0); s.head(7.1, 1.48, 1.75, "THE VARIABLE", C.blue); s.text(9.0, 1.42, 3.6, 0.75, "decides WHAT you may call. Checked while compiling.", { fontSize: 14 });
  s.card(6.9, 2.42, 5.85, 1.0); s.head(7.1, 2.6, 1.75, "THE OBJECT", C.green); s.text(9.0, 2.54, 3.6, 0.75, "decides WHICH version runs. Looked up while running.", { fontSize: 14 });
  const errc = (t) => ({ text: t, color: "B23B2C", bold: true });
  s.table(0.6, 3.65, [3.4, 2.5, 6.25], [["Code", "Result", "Why"], [m("Animal a = new Dog();  a.sound();"), m("Woof"), "The object is a Dog, so Dog's own sound() runs"].map((x, i) => i ? x : m("a = new Dog(); a.sound();")),
    [m("a = new Dog(); a.fetch();"), errc("compile error"), "fetch() is undefined for the type Animal, even if the object is a Dog"], [m("Dog d = new Dog(); d.fetch();"), m("runs"), "A Dog variable may use Dog's extra method"], [m("Dog d = new Cat();"), errc("compile error"), "Type mismatch: a Cat is not a Dog"]], { size: 12, rowH: 0.46, heads: [C.navy, C.teal, C.navy] });
  s.key(6.2, "Variable: what may I call? Object: which version runs?");

  s = slide({ title: "Dynamic method dispatch: looking up sound()", tag: "S26  •  TRACE", src: "Lesson 10.3, section 'Dispatch' (steps through four animals)", notes:
`Trace it on the board, one object at a time. For each: start in the object's own class; if sound() is there, run it; if not, go up to the parent.

Dog, Cat: found at once. Animal: its own. Cow: Cow has no sound(), so the search climbs to Animal and prints 'Some sound'.

Name to teach: this run-time lookup is dynamic method dispatch. It is why overriding is called run-time (dynamic) polymorphism.

Ask: 'When does the compiler know that zoo[1] is a Cat?' It doesn't. It only knows it is some Animal. That is why the choice waits until the program runs.` });
  s.code(0.6, 1.3, 12.15, `Animal[] zoo = { new Dog(), new Cat(), new Animal(), new Cow() };
for (Animal a : zoo) a.sound();       // which sound()? decided now, while running`);
  [["zoo[0]: Dog", "class Dog", true, "Woof", C.blue], ["zoo[1]: Cat", "class Cat", true, "Meow", C.teal], ["zoo[2]: Animal", null, true, "Some sound", C.purple], ["zoo[3]: Cow", "class Cow", false, "Some sound", C.coral]].forEach(([o, c, has, out, col], i) => {
    const x = 0.6 + i * 3.08; s.card(x, 2.2, 2.9, 3.6); s.head(x + 0.2, 2.38, 2.5, o, col);
    if (c) s.box(x + 0.3, 4.05, 2.3, 0.62, c + (has ? "\nhas sound()" : "\nno sound() here"), has ? C.green : C.grey, { size: 11, fill: has ? C.outBg : C.white, dash: !has });
    s.box(x + 0.3, 2.92, 2.3, 0.62, "class Animal\nhas sound()", !c || !has ? C.green : C.grey, { size: 11, fill: !c || !has ? C.outBg : C.white });
    if (c && !has) s.line(x + 1.45, 4.03, x + 1.45, 3.57, C.coral);
    s.text(x + 0.2, 4.78, 2.5, 0.28, c ? (has ? "found at once" : "not here: go up") : "its own", { fontSize: 12, color: C.grey, align: "center" });
    s.box(x + 0.3, 5.15, 2.3, 0.45, out, C.navy, { size: 13, fill: C.navy, color: C.white });
  });
  s.key(6.0, "Start in the object's own class. Not there? Go up to the parent.");
  s.sub(6.45, "This lookup is dynamic method dispatch, so overriding is called run-time (dynamic) polymorphism.");

  s = slide({ title: "Three rules of overriding", tag: "S26  •  RULES", src: "Lesson 10.3, section 'Overload vs Override' (the three rule cards) and exercise 'Bug: the shy override'", notes:
`Show each card, ask what is wrong, then read out the compiler's message.

Rule 1: an override may keep or widen the access, never narrow it. Fix: public void show(). Why: a caller holding an Account variable was promised a public show().

Rule 2: final methods are sealed.

Rule 3 is a surprise, not an error. It compiles, but static methods belong to the class, so there is no run-time choice: Animal a = new Dog(); a.info(); prints Animal info. This is called method hiding.

Also true, if asked: private methods and constructors are not overridden. The return type must be the same (or a subclass of it).` });
  [["NEVER LESS VISIBLE", C.coral, P.rule1.src, "Cannot reduce the visibility of\nthe inherited method from Account", "Write public void show().", 1], ["NEVER A final METHOD", C.purple, P.rule2.src, "Cannot override the final\nmethod from Animal", "final means: this is finished.", 1],
    ["static IS NOT OVERRIDDEN", C.teal, `class Animal {
    static void info() { }
}
class Dog extends Animal {
    static void info() { }    //x
}`, "It compiles, but Animal a = new\nDog(); a.info(); uses Animal's.", "Method hiding: no run-time choice.", 0]].forEach(([h, c, code, msg, fix, err], i) => {
    const x = 0.6 + i * 4.1; s.card(x, 1.3, 3.95, 4.4); s.head(x + 0.2, 1.5, 3.55, h, c);
    s.code(x + 0.15, 2.0, 3.65, code, { h: 1.75, fill: true, size: 12 });
    s.out(x + 0.15, 3.9, 3.65, err ? "Error" : "Note", msg, { err, size: 10.5, labelW: 0.55 });
    s.text(x + 0.2, 4.75, 3.55, 0.6, fix, { fontSize: 14, bold: true });
  });
  s.key(5.95, "Same name, same parameters, same return type, and access that is the same or wider.");

  s = slide({ title: "Overloading vs overriding", tag: "S26  •  COMPARE", src: "Lesson 10.3, section 'Overload vs Override' (ten statements to sort)", notes:
`Group activity from the course plan (8 min). Before showing the table, give groups of four these ten statements to sort into two columns:
Same name, different parameters / Same name, same parameters / Usually inside one class / Needs a parent and a child class / Chosen at compile time / Chosen at run time, by the object / Static polymorphism / Dynamic polymorphism / add(int, int) and add(double, double) / Dog's sound() replaces Animal's sound().

Then reveal the table and let each group correct its own.

This comparison is one of the most likely 3 or 5 mark questions in the unit, and it closes the long answer on polymorphism.` });
  s.table(0.6, 1.3, [2.2, 3.2, 3.2], [["Point", "Overloading", "Overriding"], ["Parameters", "Must be different", "Must be the same"], ["Where", "Usually one class", "Parent and child classes"], ["Return type", "May differ", "Same (or a subclass)"], ["Access", "Any", "Same or wider"], ["Chosen", "While compiling", "While running"], ["Chosen by", "The arguments", "The object"], ["Polymorphism", "Compile-time (static)", "Run-time (dynamic)"], ["Example", m("add(int, int)\nadd(double, double)"), m("Dog's sound() replaces\nAnimal's sound()")]], { rowH: 0.48 });
  s.list(9.45, 1.3, 3.3, 4.35, "GROUP SORT (8 MIN)", C.yellow, ["Groups of 4 get ten statement cards (in the notes).", "Sort them into two columns, then compare with this table.", "One group explains the card they argued about most."], { color: "A8740B" });
  s.key(5.95, "Overloading: new parameters. Overriding: new body.");
  s.sub(6.4, "Both are polymorphism: one name, many forms.");

  s = slide({ title: "Predict the output: the variable or the object?", tag: "S26  •  ACTIVITY", src: "Lesson 10.3, exercises 'Predict: the variable or the object?' and 'Make: the right area for every shape'", notes:
`Predict-and-run (5 min): cover the Answer strip.

For an overridden method, ignore the variable's type and ask: which object is it pointing at right now? First a Child, then a Parent, then a Child.

Common wrong answer: 'Parent hello' for the first line, because the variable says Parent.

Hands-on (15 min): Shape has area() returning 0. Override it in Square (side * side) and Rect (w * h), then add up Shape[] shapes = { new Square(3), new Rect(2, 5) }. Expected: Total area: 19.0. main must not change.` });
  s.code(0.6, 1.3, 5.9, P.parent.src, { h: 4.65 });
  s.out(0.6, 6.05, 5.9, "Answer", P.parent.out);
  s.list(6.85, 1.3, 5.9, 2.2, "ASK, LINE BY LINE", C.blue, ["What object is the variable pointing at right now?", "Does that object's class have its own hello()?", "The variable's type does not choose the version."]);
  s.list(6.85, 3.75, 5.9, 2.4, lab("10.3"), C.green, [["Fix:", "an override that is less visible than the parent's show()."], ["Make:", "area() in Square and Rect, so that one loop over Shape[] adds up to 19.0."]]);

  s = slide({ title: "Everyday overriding: the Object class", tag: "S26  •  OBJECT", src: "Lesson 10.7 'The Object Class: Every Class's Parent'", notes:
`Every class extends java.lang.Object, even when you don't write it. So every object already has toString(), equals(), hashCode() and getClass(), and overriding them makes them useful. It is the most common overriding in real Java, and Lab Experiment 4 (the cricket player) needs it.

Before overriding: printing a Student gives something like Student@1b6d3586, and equals does the same as ==.

equals in four steps: same object, true; null or another class, false; cast back to Student; compare every field.

The parameter must be Object. equals(Student s) compiles, but it is an overload, not an override, and lists and sets never call it. This is a good link between the two halves of the topic.

If equals says two objects are equal, their hashCode must be equal too, so override both.` });
  s.code(0.6, 1.3, 6.7, parts(P.object.src)[0], { h: 4.6 });
  s.code(7.55, 1.3, 5.2, inside(parts(P.object.src)[1]));
  s.out(7.55, 2.97, 5.2, "Output", P.object.out);
  s.list(7.55, 4.15, 5.2, 2.15, "EVERY CLASS EXTENDS Object", C.purple, [["toString():", "without it, Student@1b6d3586."], ["equals(Object):", "without it, the same as ==."], ["hashCode():", "equal objects, equal codes."]]);
  s.key(6.45, "The parameter must be Object. equals(Student s) is an overload, not an override.");

  s = slide({ title: "Short quiz: overloading vs overriding", tag: "S26  •  QUIZ", src: "the quizzes of Lessons 10.1 to 10.3", notes:
`Five minutes, on paper or by show of hands.

Answers. 1 c: only the parameter list counts. 2 b: 3 widens to 3.0. 3 b: the object is a Dog, so Dog's version runs. 4 d: static methods are hidden, not overridden; Java uses the variable's type.

Follow-up for question 3: 'And a.fetch()?' A compile error: Animal has no fetch().` });
  s.quiz([["Which pair is a legal overload?", ["int f(int a), double f(int a)", "int f(int a), int f(int b)", "int f(int a), int f(double a)", "void f(), static void f()"], 1],
    ["add(int, int) and add(double, double) exist. Which one runs for add(3, 1.5)?", ["add(int, int)", "add(double, double)", "both", "compile error"]],
    ["Animal a = new Dog(); a.sound(); Whose sound() runs?", ["Animal's: the variable says Animal", "Dog's: the object is a Dog", "Both, Animal's first", "Compile error"]],
    ["Which method can NOT be overridden?", ["A public method", "A method with parameters", "A method that returns a value", "A static method"]]], "Answers: 1 c, 2 b, 3 b, 4 d");

  // ======== S27-28
  s = slide({ title: "Why exceptions? One bad value, whole program dead", tag: "S27  •  EXCEPTIONS", src: "Lesson 10.4, section 'The Need'", notes:
`Live demonstration (course plan): run the left program. A new student has 0 subjects so far, so the average divides by zero. Read the message together: the kind of problem (ArithmeticException), the reason (/ by zero) and the line. Point out what is missing: 'Report done' never prints.

Then add try and catch and run again.

Analogy: cricket. The ball (the problem) is thrown. If a fielder catches it, the match goes on. If nobody catches it, it is over the boundary.

Compare with C: C gives 'Floating point exception (core dumped)', with no line and no reason, and for a bad array index it may simply carry on with garbage.` });
  s.lead("A report card divides the total by the number of subjects. A new student has 0 subjects.");
  s.card(0.6, 1.8, 5.95, 4.0); s.head(0.85, 2.0, 5.45, "NO HANDLING", C.coral);
  let yb = s.code(0.85, 2.5, 5.45, inside(P.crash.src));
  s.out(0.85, yb + 0.12, 5.45, "Crash", 'Exception in thread "main"\njava.lang.ArithmeticException:\n/ by zero', { err: true });
  s.text(0.85, 4.75, 5.45, 0.6, "The program dies. \"Report done\" never prints.", { fontSize: 14, bold: true, color: "C9493A" });
  s.card(6.8, 1.8, 5.95, 4.0); s.head(7.05, 2.0, 5.45, "try AND catch", C.green);
  yb = s.code(7.05, 2.5, 5.45, inside(P.saved.src));
  s.out(7.05, yb + 0.12, 5.45, "Output", P.saved.out);
  s.text(7.05, 5.33, 5.45, 0.4, "It says something useful and carries on.", { fontSize: 14, bold: true, color: "2F7D55" });
  s.key(5.98, "Analogy: a fielder at the boundary. The ball is thrown; if someone catches it, the match goes on.");
  s.sub(6.43, "Exception: an object Java throws when something goes wrong while the program runs.");

  s = slide({ title: "The jump from try to catch, and finally", tag: "S27  •  TRACE", src: "Lesson 10.4, section 'Trace It' (choose the number of subjects, then step)", notes:
`Trace the same code twice, once per column. Ask students to call out which line runs next.

subjects = 5: the try block finishes, the catch is skipped, finally runs, the program goes on.

subjects = 0: the division throws. The rest of the try is skipped (no Average line), Java jumps to the matching catch, finally runs, the program goes on.

e.getMessage() is the reason text, '/ by zero'.

finally is for clean-up that must always happen: closing a file (Unit IV) or releasing a lock (session 31). It runs even if the try block has a return.` });
  s.code(0.6, 1.3, 6.2, "int total = 450;\n" + FLOW, { size: 13 });
  s.table(7.05, 1.3, [1.7, 2.0, 2.0], [["Block", "subjects = 5", "subjects = 0"], ["try", "Runs to the end", "Stops at the division"], ["catch", { text: "Skipped", color: C.grey }, { text: "Runs", bold: true, color: "B23B2C" }], ["finally", { text: "Runs", bold: true, color: "2F7D55" }, { text: "Runs", bold: true, color: "2F7D55" }], ["after it", "Runs", "Runs"]], { rowH: 0.45, heads: [C.navy, C.green, C.coral] });
  s.out(0.6, 4.05, 6.0, "5 subjects", P.flow5.out, { labelW: 1.1 });
  s.out(6.75, 4.05, 6.0, "0 subjects", P.flow0.out, { labelW: 1.1 });
  s.key(5.35, "An exception skips the rest of the try and jumps to the matching catch. finally always runs.");
  s.sub(5.85, "finally is for clean-up: closing a file (Unit IV), giving back a lock (session 31).");

  s = slide({ title: "The family tree of exceptions", tag: "S27  •  HIERARCHY", src: "Lesson 10.4, section 'Which Catch?' (the family tree), and Lesson 10.5, section 'Checked?'", notes:
`Draw this tree on the board as you explain it; it is the diagram for the long answer on exception handling.

Error: trouble inside the JVM (memory or stack finished). Don't catch it.

Exception: problems a program can recover from. Two kinds.
RuntimeException and its children (red) are unchecked: usually bugs in our own code. The compiler says nothing.
The others (purple) are checked: a disk or network can fail however good your code is. The compiler insists that you catch them or declare them with throws.

A catch for a parent class also catches all its children, because a child IS-A parent.` });
  const node = (x, y, w, t, c, o) => s.box(x, y, w, 0.46, t, c, { size: 12, ...o });
  node(5.4, 1.25, 2.5, "Throwable", C.navy, { fill: C.navy, color: C.white });
  node(1.3, 2.25, 2.2, "Error", C.grey); node(7.2, 2.25, 2.2, "Exception", C.blue, { fill: "E3EDF9" });
  s.line(6.65, 1.71, 2.4, 2.25, C.grey, { arrow: false }); s.line(6.65, 1.71, 8.3, 2.25, C.grey, { arrow: false });
  node(0.6, 3.25, 3.6, "OutOfMemoryError", C.grey, { bold: false }); node(0.6, 3.8, 3.6, "StackOverflowError", C.grey, { bold: false });
  s.line(2.4, 2.71, 2.4, 3.25, C.grey, { arrow: false });
  node(4.75, 3.25, 3.8, "RuntimeException", C.coral, { fill: C.errBg }); s.line(8.3, 2.71, 6.65, 3.25, C.grey, { arrow: false });
  ["ArithmeticException", "ArrayIndexOutOfBoundsException", "NumberFormatException", "NullPointerException"].forEach((t, i) => node(4.75, 3.85 + i * 0.52, 3.8, t, C.coral, { bold: false }));
  node(8.85, 3.25, 1.9, "IOException", C.purple, { fill: "EFEAF8", size: 11 }); s.line(8.3, 2.71, 9.8, 3.25, C.grey, { arrow: false });
  node(10.85, 3.25, 1.9, "InterruptedException", C.purple, { fill: "EFEAF8", size: 10.5, margin: 0 }); s.line(8.3, 2.71, 11.8, 3.25, C.grey, { arrow: false });
  node(8.85, 3.85, 1.9, "FileNotFoundException", C.purple, { bold: false, size: 10.5, margin: 0 });
  s.text(0.6, 4.4, 3.6, 0.55, "JVM trouble: don't catch it", { fontSize: 13, color: C.grey, align: "center" });
  s.head(4.75, 5.95, 3.8, "UNCHECKED: USUALLY A BUG", C.coral); s.head(8.85, 5.95, 3.9, "CHECKED: CATCH IT OR DECLARE IT", C.purple);
  s.key(6.45, "A catch for a parent class also catches all its children.");

  s = slide({ title: "One try, several catches", tag: "S27  •  CODE", src: "Lesson 10.4, section 'Which Catch?' and exercise 'Bug: the catch that can never run'", notes:
`Java checks the catches from top to bottom and runs the first one that matches. Only one catch runs.

Trace the three calls. read(typed, 0): "12a" is not a number, so NumberFormatException. read(typed, 5): there is no box 5, so ArrayIndexOutOfBoundsException. read(null, 0): there is no array at all, a NullPointerException, which has no catch of its own and falls to catch (Exception e).

Ask: 'What if catch (Exception e) came first?' It would catch everything, the others could never run, and Java refuses to compile (next slide).` });
  s.code(0.6, 1.3, 6.7, P.many.src, { h: 4.9 });
  s.out(7.55, 1.3, 5.2, "Output", P.many.out);
  s.table(7.55, 2.3, [1.75, 3.45], [["Call", "What is thrown"], [m("typed, 0"), "NumberFormatException"], [m("typed, 5"), "ArrayIndexOutOfBounds..."], [m("null, 0"), "NullPointerException: no catch of its own, so Exception takes it"]], { size: 12.5, rowH: 0.52, heads: [C.navy, C.coral] });
  s.list(7.55, 4.65, 5.2, 1.6, "THE RULE", C.navy, ["Checked top to bottom; the first match runs, and only that one."]);
  s.key(6.4, "Specific exceptions first, Exception last.");

  s = slide({ title: "Predict the output: what gets skipped?", tag: "S27  •  ACTIVITY", src: "Lesson 10.4, exercises 'Predict: what gets skipped?' and 'Make: a ticket counter that survives typos'", notes:
`Predict-and-run (5 min): cover the Answer strip. The array has boxes 0 to 2, and the program asks for box 3.

'After' is skipped: the throw leaves the try at once. The catch, finally and the line after the whole try all run.

Hands-on (15 min): customers type how many tickets they want, 150 rupees each: { "4", "four", "2" }. Keep going when one of them types a word. Expected: Total: 600 / Please type digits: four / Total: 300.

Hint for the hands-on: put the try INSIDE the loop, so one bad entry doesn't end the loop. This is the main point of the exercise.` });
  s.code(0.6, 1.3, 6.4, P.box.src, { h: 3.7 });
  s.out(0.6, 5.1, 6.4, "Answer", P.box.out);
  s.list(7.25, 1.3, 5.5, 1.75, "ASK", C.blue, ["Which line throws?", "Does \"After\" print? Does \"End\"?"]);
  s.card(7.25, 3.25, 5.5, 2.95); s.head(7.5, 3.45, 5.0, lab("10.4"), C.green);
  s.bullets(7.5, 3.95, 5.0, 1.1, ["Three customers typed 4, four and 2. A ticket costs 150.", "One typing mistake must not stop the queue."], { color: C.green });
  s.out(7.5, 5.2, 5.0, "Expected", P.tickets.out);
  s.key(6.45, "The throw leaves the try at once. Everything after the try still runs.");

  s = slide({ title: "Activity: three compile errors with try", tag: "S27  •  ERROR SPOTTING", src: "Lesson 10.4, section 'Gotchas'", notes:
`Give one minute per card. Students say what is wrong before you reveal the message.

1. Exception catches everything below it, so the second catch can never run. Swap them: specific first.
2. A try needs at least one catch or a finally.
3. avg is born inside the try's braces and dies at the closing brace (scope, Unit II). Declare int avg = 0; before the try.

The exact wording depends on the compiler. The messages here are Eclipse's. For card 1, javac says 'exception NumberFormatException has already been caught'; for card 3, 'cannot find symbol'.` });
  [["1", `try {
    int n = Integer.parseInt(s);
} catch (Exception e) {
    ...
} catch (NumberFormatException e) {  //x
    ...
}`, "Unreachable catch block for\nNumberFormatException", "Specific catch first, Exception last."], ["2", `try {
    int avg = 450 / 5;
}                                    //x
System.out.println("Done");`, "Syntax error, insert \"Finally\"\nto complete BlockStatements", "Add at least one catch or a finally."], ["3", `try {
    int avg = 450 / 5;
} catch (ArithmeticException e) {
}
System.out.println(avg);             //x`, "avg cannot be resolved\nto a variable", "Declare int avg = 0; before the try."]].forEach(([n, code, msg, fix], i) => {
    const x = 0.6 + i * 4.1; s.card(x, 1.3, 3.95, 4.4); s.num(x + 0.2, 1.45, n, C.yellow); s.text(x + 0.75, 1.52, 3, 0.3, "What is wrong?", { fontSize: 14, bold: true, color: C.navy });
    s.code(x + 0.15, 2.0, 3.65, code, { h: 1.8, fill: true, size: 12 });
    s.out(x + 0.15, 3.95, 3.65, "Error", msg, { err: true, size: 10.5, labelW: 0.55 });
    s.text(x + 0.2, 4.8, 3.55, 0.6, "Fix: " + fix, { fontSize: 13.5, bold: true, color: "2F7D55" });
  });
  s.key(5.95, "A try needs a catch or a finally, in the right order, and its variables stay inside its braces.");

  s = slide({ title: "throw: an error the caller can't ignore", tag: "S28  •  THROW", src: "Lesson 10.5, section 'The Need'", notes:
`In Unit II the setter refused bad values by printing a message. Look at what happens next: the setter complained, but the caller never knew, and booked a ticket for age 0.

With throw, the method stops at once and hands the problem to whoever called it. The caller must deal with it or crash. A bad value can no longer be ignored.

throw new IllegalArgumentException("..."): new makes the exception object, the text is its message, and throw sends it.

Ask: 'Which would you want in a hospital's dosage program?' Loud errors are safer than quiet wrong answers.` });
  s.lead("Someone calls p.setAge(-5) and then books a ticket. Who finds out?");
  s.card(0.6, 1.8, 5.95, 3.95); s.head(0.85, 2.0, 5.45, "PRINT AND RETURN", C.coral);
  yb = s.code(0.85, 2.5, 5.45, `void setAge(int a) {
    if (a < 0 || a > 120) {
        System.out.println("Invalid age");  //x
        return;
    }
    age = a;
}`);
  s.out(0.85, yb + 0.12, 5.45, "Output", P.silent.out);
  s.text(0.85, 5.1, 5.45, 0.4, "The caller never knew, and went on with age 0.", { fontSize: 14, bold: true, color: "C9493A" });
  s.card(6.8, 1.8, 5.95, 3.95); s.head(7.05, 2.0, 5.45, "throw", C.green);
  yb = s.code(7.05, 2.5, 5.45, `void setAge(int a) {
    if (a < 0 || a > 120) {
        throw new IllegalArgumentException(  //!
            "Age must be 0 to 120");         //!
    }
    age = a;
}`);
  s.out(7.05, yb + 0.12, 5.45, "Stops", "IllegalArgumentException:\nAge must be 0 to 120", { err: true });
  s.text(7.05, 5.1, 5.45, 0.4, "No ticket is booked. The caller must deal with it.", { fontSize: 14, bold: true, color: "2F7D55" });
  s.key(5.98, "throw stops the method at once and hands the problem to the caller.");
  s.sub(6.43, "throw is followed by an exception object: throw new SomeException(\"message\");");

  s = slide({ title: "Your own exception: LowBalanceException", tag: "S28  •  USER-DEFINED", src: "Lesson 10.5, section 'Your Own' and exercise 'Your own exception, thrown and caught'", notes:
`Java has no 'low balance' exception, so we make one. This is the standard program for 'How do you create a user-defined exception?'. The five steps on the right are the answer plan.

super(msg) hands the text to Exception, which stores it; e.getMessage() gives it back.

Trace: withdraw(200) works, 300 is left. withdraw(400) is more than 300, so an exception object is made and thrown. The last two lines of withdraw never run, so the balance stays 300. main catches it.

Ask: 'Why is the check before the subtraction?' So that a refused withdrawal changes nothing.

Hands-on: AgeException for a voter under 18 (fix the missing throws), and setMarks that throws IllegalArgumentException outside 0 to 100.` });
  s.code(0.6, 1.3, 6.55, parts(P.bank.src)[0], { h: 3.75 });
  s.code(7.4, 1.3, 5.35, parts(P.bank.src)[1], { h: 2.95 });
  s.out(7.4, 4.35, 5.35, "Output", P.bank.out);
  s.card(0.6, 5.2, 12.15, 1.7); s.head(0.85, 5.38, 11.65, "FIVE STEPS", C.purple);
  ["Write a class that extends Exception", "Its constructor calls super(msg)", "throw it where the rule is broken", "Add throws to the method header", "try and catch it in the caller"].forEach((t, i) => { s.num(0.85 + i * 2.36, 5.95, i + 1, C.purple); s.text(1.33 + i * 2.36, 5.92, 1.82, 0.72, t, { fontSize: 13 }); });

  s = slide({ title: "Who catches it? The exception climbs the stack", tag: "S28  •  ACTIVITY", src: "Lesson 10.5, section 'Your Own' (the stack animation) and exercise 'Predict: who catches it?'", notes:
`Predict first (4 min): cover the Answer strip and the right-hand side. main calls outer, outer calls inner, inner divides by zero. Only main has a catch.

Then draw the stack. inner has no catch, so its frame is thrown away. outer has no catch either: gone. main has a matching catch, so it stops there.

So 'inner end' and 'outer end' never print, and 'done' does.

Image to use: a balloon rising through the floors of a building until someone on some floor catches it. If nobody does, not even main, the program ends with the red message.` });
  s.code(0.6, 1.3, 5.7, P.unwind.src, { h: 4.55 });
  s.out(0.6, 5.95, 5.7, "Answer", P.unwind.out);
  ["1  inner throws", "2  no catch: gone", "3  main catches"].forEach((t, i) => s.head(6.6 + i * 2.08, 1.3, 1.95, t, [C.coral, C.grey, C.green][i]));
  const frame = (i, k, t, c, o) => s.box(6.65 + i * 2.08, 3.75 - k * 0.78, 1.85, 0.66, t, c, { size: 13, ...o });
  frame(0, 0, "main", C.blue); frame(0, 1, "outer", C.blue); frame(0, 2, "inner", C.coral, { fill: C.errBg });
  frame(1, 0, "main", C.blue); frame(1, 1, "outer", C.grey, { dash: true, color: C.grey }); frame(1, 2, "inner", C.grey, { dash: true, color: C.grey });
  frame(2, 0, "main\ncatch runs", C.green, { fill: C.outBg });
  s.text(6.6, 4.55, 6.15, 0.3, "THE CALL STACK (TOP = RUNNING NOW)", { fontSize: 11, bold: true, color: C.grey });
  s.list(6.6, 4.95, 6.15, 1.85, "SO WHICH LINES ARE SKIPPED?", C.navy, ["\"inner end\" and \"outer end\": their methods were left at once.", "\"done\" prints: the program carries on after the catch."], { size: 13.5 });

  s = slide({ title: "Checked vs unchecked, throw vs throws", tag: "S28  •  COMPARE", src: "Lesson 10.5, sections 'Checked?' and 'throw vs throws'", notes:
`Two of the most frequent 'Differentiate' questions, side by side.

Checked: 'catch it or declare it', enforced by the compiler. If check() throws a checked AgeException and neither catches nor declares it, Java says: Unhandled exception type AgeException. Adding throws AgeException to the header fixes it.

throw vs throws: throws is the warning sign on the gate ('this method may throw LowBalanceException'); throw is the moment it happens.

Quick oral round: call out ArithmeticException (unchecked), IOException (checked), NullPointerException (unchecked), InterruptedException (checked), NumberFormatException (unchecked), LowBalanceException extends Exception (checked).

A third pair for the exam: final is a modifier that stops change; finally is a block that always runs.` });
  s.table(0.6, 1.3, [2.95, 3.0], [["Checked", "Unchecked"], ["Compiler checks that you deal with it", "Compiler says nothing"], ["Catch it, or declare it with throws", "Catching is your choice"], ["Children of Exception, but not of RuntimeException", "RuntimeException and its children"], ["Outside your control", "Usually a bug in the code"], [m("IOException"), m("NullPointerException")]].map((r, i) => i ? [{ ...(typeof r[0] === "object" ? r[0] : { text: r[0] }) }, r[1]] : r), { rowH: 0.62, heads: [C.purple, C.coral] });
  s.table(6.8, 1.3, [2.95, 3.0], [["throw", "throws"], ["Inside a method body", "In the method header"], ["Followed by one exception object", "Followed by exception class names"], ["Throws it, now", "Warns that it might be thrown"], ["One at a time", "Several, with commas"], [m("throw new X(\"...\");"), m("void f() throws X")]], { rowH: 0.62, heads: [C.blue, C.teal] });
  s.card(0.6, 5.2, 12.15, 0.95); s.head(0.85, 5.5, 2.4, "ANALOGY", C.purple);
  s.text(3.5, 5.53, 9.0, 0.35, "throws is the warning sign on the gate: \"Beware of the dog\". throw is the moment the dog comes out.", { fontSize: 14 });
  s.key(6.35, "Checked: handle or declare. throw + object, inside. throws + class names, in the header.");

  s = slide({ title: "Case discussion: the ticket counter", tag: F("LESSON 10.6", "S28") + "  •  CASE", src: "Lesson 10.6 'Capstone: The Ticket Counter'", notes:
`Case-based discussion (course plan). The brief: a small hall with 5 seats sells adult (200), student (120) and child (80) tickets, one at a time or in groups. When the seats run out it must say so and still print the day's takings.

Before showing the code, ask groups to name the tool for each need:
Each ticket knows its own price: overriding price().
One booking method for any ticket: a parent-type parameter, book(Ticket t, int count).
One ticket or many: overloading, with one version calling the other.
Not enough seats: a custom SoldOutException and throw.
Don't crash: try and catch. Always print the takings: finally.

Then trace the three bookings: 5 seats, 3 left, 2 left, and 3 child tickets are refused.

Ask: 'A senior citizen ticket costs 100. What changes?' One new class. The counter and main stay as they are.` });
  s.code(0.6, 1.3, 5.0, parts(P.counter.src)[0], { h: 4.0 });
  s.code(5.8, 1.3, 6.95, parts(P.counter.src)[1], { h: 5.55 });
  s.out(0.6, 5.42, 5.0, "Output", P.counter.out);
  s.text(0.6, 6.58, 5.0, 0.35, "Overloading, overriding, throw, catch and finally", { fontSize: 14, bold: true, color: C.blue });

  // ======== S29
  s = slide({ title: "Why threads? One counter, two jobs", tag: "S29  •  THREADS", src: "Lesson 11.1, section 'The Need'", notes:
`Every program so far runs on one path: main, line after line. While main prints 300 hall tickets, a student at the window waits.

Top half: one path, 7 seconds in all, and the student waits 6 seconds for an answer. Two threads: 6 seconds, and the student is answered in 1.

Definitions for the notebook. Process: a running program with its own memory. Thread: one path of execution inside a process. Each thread has its own call stack; all the threads of a process share the same objects (the heap).

Analogy: the process is a kitchen; the threads are the cooks. Each cook follows their own recipe; all share one fridge. Keep this picture: the shared fridge is the reason for session 30.

Ask for examples on their phones: music plays while you scroll; a file downloads while you type.` });
  s.text(0.6, 1.25, 6, 0.3, "ONE PATH: main DOES EVERYTHING", { fontSize: 11, bold: true, color: C.grey });
  const bar = (x, y, w, t, c) => s.box(x, y, w, 0.44, t, c, { fill: c, color: C.white, size: 12, sans: true });
  s.text(0.6, 1.72, 1.2, 0.3, "main", { fontSize: 14, bold: true }); bar(1.8, 1.65, 8.7, "print 300 hall tickets (6 s)", C.blue); bar(10.5, 1.65, 1.45, "answer (1 s)", "C9493A");
  s.text(0.6, 2.3, 8, 0.3, "TWO THREADS: BOTH AT THE SAME TIME", { fontSize: 11, bold: true, color: C.grey });
  s.text(0.6, 2.77, 1.2, 0.3, "Thread 1", { fontSize: 14, bold: true }); bar(1.8, 2.7, 8.7, "print 300 hall tickets (6 s)", C.blue);
  s.text(0.6, 3.27, 1.2, 0.3, "Thread 2", { fontSize: 14, bold: true }); bar(1.8, 3.2, 1.45, "answer (1 s)", "C9493A");
  s.text(3.5, 3.27, 8, 0.3, "The student at the window is answered at once.", { fontSize: 14, bold: true, color: "2F7D55" });
  s.table(0.6, 4.0, [1.75, 2.6, 2.6], [["", "Process", "Thread"], ["Is", "A running program", "A path inside a process"], ["Memory", "Its own", "Shared with its process"], ["Cost", "Heavy", "Light"]], { rowH: 0.42 });
  s.list(7.85, 4.0, 4.9, 1.85, "ANALOGY: A KITCHEN", C.purple, [["Process:", "the kitchen."], ["Threads:", "the cooks. Each has a recipe (stack); all share one fridge (objects)."]], { size: 13 });
  s.key(6.1, "Thread: one path of execution inside a running program. More threads, more things at once.");

  s = slide({ title: "Way 1: extends Thread", tag: "S29  •  CODE", src: "Lesson 11.1, section 'Thread class' and exercise 'The bell thread'", notes:
`Type it live. Three things to write: a class that extends Thread, a run() method holding the work, and a call to start().

main is a thread too, named main. Thread.currentThread().getName() says which thread is running the line.

join(): main waits here until the bell has finished. Take it out and run: 'Class ends' will usually print before the rings. join() can throw InterruptedException, a checked exception, so main declares it. A good link to session 28.

A thread object can be started only once. A second start() on it throws IllegalThreadStateException.` });
  s.code(0.6, 1.3, 6.4, P.bell.src, { h: 4.6 });
  s.out(7.25, 1.3, 5.5, "Output", P.bell.out);
  s.list(7.25, 2.65, 5.5, 3.25, "THE FOUR PARTS", C.blue, [["extends Thread:", "the class is a thread."], ["run():", "the work. The thread ends when run() returns."], ["start():", "makes the new thread, which then calls run()."], ["join():", "main waits here until the bell has finished."]]);
  s.key(6.15, "extends Thread, override run(), call start().");

  s = slide({ title: "The classic mistake: run() is not start()", tag: "S29  •  START VS RUN", src: "Lesson 11.1, section 'start vs run' and exercise 'Bug: the download runs on main'", notes:
`Both calls compile, and both print. Only the thread's name gives the mistake away.

p.run() is an ordinary method call: main runs it on its own stack, and waits for it. No new thread.
p.start() asks the JVM for a new thread with its own stack. The new thread calls run(), and main goes straight on.

Draw the two pictures on the board: one stack with two frames, against two stacks.

Hands-on: Foothold's download program prints 'Downloading on main'. Ask for the one word to change (run to start).`.replace("Foothold's download program prints", F("Foothold's download program prints", "give them a Download thread that prints")) });
  s.code(0.6, 1.3, 12.15, `class Printer extends Thread {
    public void run() { System.out.println("run() on " + Thread.currentThread().getName()); }
}
Printer p = new Printer();     p.setName("Printer");`, { size: 13 });
  s.card(0.6, 2.65, 5.95, 3.1); s.head(0.85, 2.85, 5.45, "p.run();   AN ORDINARY CALL", C.coral);
  s.text(0.95, 3.35, 2.5, 0.25, "MAIN'S STACK", { fontSize: 11, bold: true, color: C.grey });
  s.box(0.95, 3.65, 2.3, 0.5, "run()", C.coral); s.box(0.95, 4.2, 2.3, 0.5, "main()", C.blue);
  s.text(3.6, 3.65, 2.7, 1.0, "main runs it itself, and waits. No new thread.", { fontSize: 14 });
  s.out(0.85, 5.05, 5.45, "Output", P.runCall.out);
  s.card(6.8, 2.65, 5.95, 3.1); s.head(7.05, 2.85, 5.45, "p.start();   A NEW THREAD", C.green);
  s.text(7.1, 3.35, 1.7, 0.25, "MAIN'S STACK", { fontSize: 11, bold: true, color: C.grey }); s.box(7.1, 4.2, 1.6, 0.5, "main()", C.blue);
  s.text(8.95, 3.35, 1.7, 0.25, "PRINTER'S", { fontSize: 11, bold: true, color: C.grey }); s.box(8.95, 4.2, 1.6, 0.5, "run()", C.green);
  s.text(10.75, 3.65, 1.85, 1.15, "Its own stack. main goes on.", { fontSize: 14 });
  s.out(7.05, 5.05, 5.45, "Output", P.startCall.out);
  s.key(5.98, "Never call run() yourself. Call start(), and the new thread calls run().");
  s.sub(6.43, "One start() per thread object: a second one throws IllegalThreadStateException.");

  s = slide({ title: "Way 2: implements Runnable", tag: "S29  •  CODE", src: "Lesson 11.2, sections 'The Need' and 'join & sleep', exercise 'A countdown job'", notes:
`Why a second way: a class can extend only one class. An Alarm that already extends Device cannot extend Thread as well. Runnable is an interface with one method, run(), so any class can implement it.

Runnable separates the job (what to do) from the worker (the Thread that does it). A job card has no start(); give it to a Thread: new Thread(job, "Rocket").

Thread.sleep(100) pauses the current thread for 100 milliseconds and lets others run. It throws InterruptedException. run() can't declare it, because the run() in Runnable declares nothing, so inside run() we need try and catch.

Ask: 'Why not use sleep(1000) in main instead of join()?' A guess may be too short or too long; join() is exact.` });
  s.code(0.6, 1.3, 6.3, parts(P.timer.src)[0], { h: 3.0 });
  s.code(0.6, 4.35, 6.3, parts(P.timer.src)[1], { h: 2.35 });
  s.out(7.15, 1.3, 5.6, "Output", P.timer.out);
  s.list(7.15, 2.45, 5.6, 1.95, "JOB AND WORKER", C.purple, [["Runnable:", "the job card. It has run(), but no start()."], ["Thread:", "the worker: new Thread(job, \"Rocket\")."]]);
  s.list(7.15, 4.55, 5.6, 2.15, "WAIT AND PAUSE", C.teal, [["t.join():", "wait until t has finished."], ["Thread.sleep(ms):", "pause this thread for a while."], ["Both", "may throw InterruptedException (checked)."]], { color: "1B8D99" });

  s = slide({ title: "Thread or Runnable? One job, two workers", tag: "S29  •  COMPARE", src: "Lesson 11.2, section 'Job & Workers' and exercise 'One job, two threads'", notes:
`Demonstration of concurrent execution (course plan). Run it several times. Each name keeps 1, 2, 3 in order, but the two names may mix differently from run to run, because the scheduler decides who goes next. The last line is always last: join().

If the output never mixes on your computer, raise the count from 3 to 300.

Both threads run the same job object, so they share its fields. That is useful (one pile of tickets) and dangerous (session 30).

'Thread class vs Runnable interface' is a common 3 or 5 mark question. The table is the answer; finish it with 'prefer Runnable'.` });
  s.code(0.6, 1.3, 5.7, P.two.src, { h: 4.6 });
  s.out(0.6, 6.0, 5.7, "Sample", "Asha says hello 1\nRavi says hello 1   ... in any order\nBoth said hello   (always last)");
  s.table(6.55, 1.3, [1.6, 2.25, 2.35], [["Point", "extends Thread", "implements Runnable"], ["Is a", "Class", "Interface"], ["Other parent?", "Not possible", "Possible"], ["The object is", "A thread", "A job for a thread"], ["Starting", "new Bell().start()", "new Thread(job).start()"], ["Sharing", "One object, one thread", "One job, many threads"]], { size: 12, rowH: 0.52 });
  s.list(6.55, 4.65, 6.2, 1.7, "PREFER Runnable", C.green, ["Your class can still extend another class.", "Many threads can share one job object."]);

  s = slide({ title: "The life cycle of a thread", tag: "S29  •  LIFE CYCLE", src: "Lesson 11.3, section 'The Need' (drive a thread through its states)", notes:
`The most likely 14-mark diagram of the unit. Draw it on the board and have the students draw it too, with every arrow labelled.

NEW: the object exists, start() has not been called.
RUNNABLE: started. Either ready (waiting for the CPU) or running. Java uses one name for both; only the scheduler knows which.
BLOCKED: wants a lock that another thread holds (session 30).
WAITING: join(), no time limit. The other thread's end wakes it.
TIMED_WAITING: sleep(ms). The clock wakes it.
TERMINATED: run() has returned. It can never be started again.

Some textbooks draw 'Running' as a separate state. Accept both, and say that Thread.State in Java has six states and RUNNABLE covers ready and running.

Animate it with students: one is the thread, one is the scheduler, one holds the lock.` });
  const st = (x, y, w, t, c, f) => s.box(x, y, w, 0.75, t, c, { size: 14, fill: f || C.white });
  st(0.6, 2.0, 2.1, "NEW", C.blue, "E3EDF9"); st(4.75, 1.8, 3.8, "RUNNABLE\nready  <->  running", C.green, C.outBg); st(10.35, 2.0, 2.4, "TERMINATED", C.grey, "E9EDF2");
  s.line(2.72, 2.3, 4.73, 2.3, C.blue); s.text(2.85, 1.92, 1.8, 0.3, "start()", { fontSize: 13, bold: true, align: "center" });
  s.line(8.57, 2.3, 10.33, 2.3, C.grey); s.text(8.65, 1.92, 1.6, 0.3, "run() ends", { fontSize: 13, bold: true, align: "center" });
  st(0.9, 4.2, 3.3, "BLOCKED", C.coral, C.errBg); st(5.0, 4.2, 3.3, "WAITING", C.purple, "EFEAF8"); st(9.1, 4.2, 3.3, "TIMED_WAITING", C.yellow, "FEF6E0");
  s.line(5.2, 2.57, 2.2, 4.18, C.coral); s.line(2.95, 4.18, 5.75, 2.57, C.green);
  s.line(6.35, 2.57, 6.35, 4.18, C.purple); s.line(6.95, 4.18, 6.95, 2.57, C.green);
  s.line(7.6, 2.57, 10.4, 4.18, "C08A12"); s.line(11.15, 4.18, 8.15, 2.57, C.green);
  s.text(0.7, 3.2, 2.3, 0.3, "lock is busy", { fontSize: 13, bold: true, color: "B23B2C", align: "right" }); s.text(4.4, 3.55, 1.5, 0.3, "lock is free", { fontSize: 12, color: "2F7D55" });
  s.text(5.35, 2.75, 0.95, 0.3, "join()", { fontSize: 13, bold: true, color: C.purple, align: "right" }); s.text(7.05, 3.55, 1.5, 0.3, "other ends", { fontSize: 12, color: "2F7D55" });
  s.text(8.3, 3.75, 1.35, 0.3, "sleep(ms)", { fontSize: 13, bold: true, color: "8A6108" , align: "left" }); s.text(10.35, 3.2, 1.8, 0.3, "time is up", { fontSize: 12, color: "2F7D55" });
  s.table(0.6, 5.2, [3.1, 3.05, 3.0, 3.0], [["Waiting for", "BLOCKED", "WAITING", "TIMED_WAITING"], ["Who wakes it?", "The thread that gives back the lock", "The other thread, when it ends", "The clock"]], { size: 12.5, rowH: 0.45, heads: [C.navy, "C9493A", C.purple, "A8740B"] });
  s.key(6.35, "Started is not the same as running: the scheduler lets the threads take turns.");

  s = slide({ title: "Activity: ask a thread where it is", tag: "S29  •  PREDICT", src: "Lesson 11.3, exercises 'Ask a thread where it is' and 'Bug: the bell won't ring twice'; Lesson 11.2, exercise 'Bug: the sum is 0'", notes:
`Predict-and-run (4 min): cover the Answer strip.

getState() before start() is certain to be NEW, and after join() certain to be TERMINATED. In between, a state is only a snapshot: by the time you print it, the thread may have moved on. That is why the program prints isAlive() there, not the state.

Hands-on answers.
The sum: main reads the sum before the thread has finished. Add t.join(); after t.start(). Expected: Sum of 1 to 100 = 5050.
The bell: a TERMINATED thread can't be started again (IllegalThreadStateException). Make a new object: b = new Bell();

Lab Experiment 5 uses both ways together: a Thread subclass that prints 1 to 100 and a Runnable that prints 100 to 1.` });
  s.code(0.6, 1.3, 6.4, P.nap.src, { h: 4.4 });
  s.out(0.6, 5.8, 6.4, "Answer", P.nap.out);
  s.list(7.25, 1.3, 5.5, 2.0, "TWO STATES YOU CAN BE SURE OF", C.blue, [["NEW:", "before start()."], ["TERMINATED:", "after join()."], ["In between,", "a state is only a snapshot."]]);
  s.list(7.25, 3.5, 5.5, 2.75, lab("11.2, 11.3"), C.green, [["Fix:", "a thread adds 1 to 100, but main prints 0. Make main wait."], ["Fix:", "the second b.start() stops the program. Ring the bell twice."], ["Lab Exp 5:", "one thread counts up, another counts down."]]);

  // ======== S30
  s = slide({ title: "The race: two threads, one counter", tag: "S30  •  RACE CONDITION", src: "Lesson 11.4, sections 'The Race' and 'count++'", notes:
`Race-condition demo (course plan). Act it out: write 5 on the board (the shared count). Two students each have a paper (temp). Both read 5. Both write 6. Two additions, but the board says 6: one update is lost.

Why: count++ looks like one step, but it is three: read, add, write. The scheduler may switch threads between any two of them.

Words to fix. Race condition: the result depends on who runs when. Critical section: the lines that read and change shared data.

To demonstrate on a computer, write the read and the write as two lines with Thread.yield() between them, let two threads add 10,000 each and print the count: it comes out below 20,000 and changes from run to run. This is Lab Experiment 7.

Analogy: two clerks updating one paper register at the same time.` });
  s.code(0.6, 1.3, 5.5, `void increment() {
    int temp = count;     // 1. read
    count = temp + 1;     // 2. add, write back
}`);
  s.text(0.6, 2.55, 5.5, 0.3, "count++ is the same three steps: read, add, write.", { fontSize: 13, color: C.grey });
  s.table(0.6, 3.05, [0.55, 3.35, 0.85, 0.85, 1.0], [["", "Thread and step", "A temp", "B temp", "count"], ["", "Start", "", "", { text: "5", bold: true }], ["1", "A reads count", "5", "", "5"], ["2", "B reads count", "5", "5", "5"], ["3", "B writes 5 + 1", "5", "5", "6"], ["4", { text: "A writes 5 + 1", color: "B23B2C", bold: true }, "5", "5", { text: "6", color: "B23B2C", bold: true }]], { rowH: 0.42, heads: [C.navy, C.navy, C.blue, C.purple, "1B8D99"], size: 12.5 });
  s.card(7.5, 1.3, 5.25, 1.85); s.text(7.75, 1.4, 2.0, 0.95, "5 → 6", { fontSize: 44, bold: true, color: "C9493A" , w: 2.6 });
  s.text(7.75, 2.4, 4.8, 0.55, "Two additions, but the count grew by one. B's update was lost.", { fontSize: 14, bold: true });
  s.list(7.5, 3.35, 5.25, 2.25, "TWO TERMS", C.coral, [["Race condition:", "the result depends on which thread runs when."], ["Critical section:", "the lines that read and change shared data."]]);
  s.key(5.85, "Threads share objects. If two of them read and then write, one can wipe out the other's work.");
  s.sub(6.3, "It fails only sometimes, which makes it hard to find. Analogy: two clerks, one register.");

  s = slide({ title: "synchronized: one thread at a time", tag: "S30  •  CODE", src: "Lesson 11.4, section 'synchronized' and exercise 'Two depositors, one account'", notes:
`Dad and Mom each deposit 10 rupees a thousand times into the same account, at the same time. The balance must be exactly 20000.

First run it WITHOUT synchronized. The balance comes out below 20000 and changes from run to run. Then add the one word and run it again, several times: 20000 every time.${F(' (Foothold uses 100 deposits each. On a fast computer that is over before the threads meet, so this slide uses 1000.)', '')}

Every object has one lock (also called a monitor). A thread needs the object's lock to enter a synchronized method. A second thread that arrives waits, BLOCKED, until the first one leaves.

Analogy: one ATM cabin. One person inside; the queue waits at the door.

Thread.yield() is there on purpose. It opens the gap between the read and the write, so that the race shows up in class.` });
  s.code(0.6, 1.3, 5.75, parts(P.deposit.src)[0], { h: 3.95 });
  s.code(6.6, 1.3, 6.15, parts(P.deposit.src)[1], { h: 2.75 });
  s.out(6.6, 4.15, 6.15, "Output", P.deposit.out);
  s.out(6.6, 4.75, 6.15, "Without", "Below 20000, and different every run", { err: true, labelW: 1.0 });
  s.card(0.6, 5.4, 12.15, 0.95); s.head(0.85, 5.7, 2.4, "ONE ATM CABIN", C.purple);
  s.text(3.5, 5.55, 9.0, 0.7, "Every object has one lock. A synchronized method needs it. The second thread waits at the door (BLOCKED) until the first comes out.", { fontSize: 14 });
  s.key(6.52, "synchronized: one thread at a time in the critical section.");

  s = slide({ title: "Lock the whole method, or just a block?", tag: "S30  •  METHOD VS BLOCK", src: "Lesson 11.4, section 'synchronized' (method or block) and exercise 'Bug: more tickets than seats'", notes:
`Left: the whole method is locked, greeting included, so only one customer at a time can even say hello. Right: only the lines that touch the shared seats are locked.

synchronized (this) names the object whose lock is used. It may be any object that the threads share.

The lock belongs to the object: two threads booking in two different Hall objects never wait for each other. A static synchronized method locks the class itself.

Hands-on (15 min): two windows sell from one hall of 100 seats, 80 tries each. Without a lock the hall sells more tickets than seats. On a fast computer 80 tries are over before the windows meet, so for a demonstration use 10000 seats and 8000 tries each. Put the body of book() in a synchronized block. Expected with the original numbers: Tickets sold: 100 / Seats left: 0.

Point to draw out: the check (seatsLeft > 0) and the update must be inside the same lock.` });
  s.card(0.6, 1.3, 5.95, 3.45); s.head(0.85, 1.5, 5.45, "SYNCHRONIZED METHOD", C.blue);
  s.code(0.85, 2.0, 5.45, `synchronized void book(String name) {   //!
    System.out.println("Hello " + name);
    if (seatsLeft > 0) {
        seatsLeft = seatsLeft - 1;
    }
}`);
  s.text(0.85, 3.65, 5.45, 0.8, "Simple. But the greeting is locked too, so everyone waits longer.", { fontSize: 14 });
  s.card(6.8, 1.3, 5.95, 3.45); s.head(7.05, 1.5, 5.45, "SYNCHRONIZED BLOCK", C.green);
  s.code(7.05, 2.0, 5.45, `void book(String name) {
    System.out.println("Hello " + name);
    synchronized (this) {               //!
        if (seatsLeft > 0) {
            seatsLeft = seatsLeft - 1;
        }
    }
}`);
  s.text(7.05, 4.05, 5.45, 0.55, "Only the critical section is locked. The greeting runs freely.", { fontSize: 14 });
  s.list(0.6, 4.95, 12.15, 1.35, lab("11.4"), C.green, [["Fix:", "two windows, 80 customers each, 100 seats, and the hall sells too many tickets. Lock the check and the update together."]]);
  s.key(6.45, "Keep the locked part short, but the check and the change must be inside the same lock.");

  s = slide({ title: "Deadlock: one pen, one book, two friends", tag: "S30  •  DISCUSSION", src: "Lesson 11.5, section 'Deadlock' and exercise 'Bug: the homework never gets done'", notes:
`Act it out with a real pen and a real book. Each student needs both to do the homework. Asha takes the pen, Ravi takes the book, and each waits for the other. For ever.

Group discussion (course plan, 6 min): 'How could Asha and Ravi avoid this? Find two ways.' Expect: both start with the pen; put yours down if you can't get the other; one student goes first.

The four conditions, all needed at once: a lock only one thread can hold (mutual exclusion); hold one and wait for another (hold and wait); nobody can take a lock away (no pre-emption); a circle of waiting (circular wait). Break any one and there is no deadlock. The easiest to break is the circle: every thread takes the locks in the same order.

In code: new Friend("Ravi", book, pen) becomes new Friend("Ravi", pen, book).

Definition: a deadlock is a state in which two or more threads wait for ever, each holding a lock that another one needs.` });
  s.box(0.7, 1.45, 2.3, 0.8, "Asha\nthread 1", C.blue, { sans: true, size: 14, fill: "E3EDF9" }); s.box(4.25, 1.45, 2.3, 0.8, "PEN\nlock 1", C.yellow, { sans: true, size: 14, fill: "FEF6E0" });
  s.box(0.7, 3.65, 2.3, 0.8, "BOOK\nlock 2", C.yellow, { sans: true, size: 14, fill: "FEF6E0" }); s.box(4.25, 3.65, 2.3, 0.8, "Ravi\nthread 2", C.purple, { sans: true, size: 14, fill: "EFEAF8" });
  s.line(3.02, 1.85, 4.23, 1.85, C.green, { width: 2.5 }); s.text(3.05, 1.5, 1.15, 0.28, "holds", { fontSize: 13, bold: true, color: "2F7D55", align: "center" });
  s.line(4.23, 4.05, 3.02, 4.05, C.green, { width: 2.5 }); s.text(3.05, 4.15, 1.15, 0.28, "holds", { fontSize: 13, bold: true, color: "2F7D55", align: "center" });
  s.line(1.85, 2.27, 1.85, 3.63, C.coral, { width: 2.5, dash: true }); s.text(1.95, 2.8, 1.3, 0.28, "waits for", { fontSize: 13, bold: true, color: "B23B2C" });
  s.line(5.4, 3.63, 5.4, 2.27, C.coral, { width: 2.5, dash: true }); s.text(4.0, 2.8, 1.3, 0.28, "waits for", { fontSize: 13, bold: true, color: "B23B2C", align: "right" });
  s.code(0.6, 4.7, 6.05, `new Friend("Asha", pen, book)
new Friend("Ravi", book, pen)   // other order  //x
new Friend("Ravi", pen, book)   // fixed  //!`);
  s.list(6.9, 1.3, 5.85, 2.55, "FOUR CONDITIONS, ALL AT ONCE", C.coral, ["Only one thread can hold a lock", "A thread holds one lock and waits for another", "Nobody can take a lock away", "A circle of waiting"]);
  s.list(6.9, 4.05, 5.85, 1.75, "DISCUSS IN GROUPS (6 MIN)", C.purple, ["How could Asha and Ravi avoid this? Find two ways.", "Which of the four conditions does each way break?"]);
  s.key(6.0, "Break the circle: every thread takes the locks in the same order.");
  s.sub(6.45, "Deadlock: threads wait for ever, each holding a lock that another one needs.");

  // ======== S31
  s = slide({ title: "ReentrantLock: a lock you hold in your hand", tag: "S31  •  REENTRANT LOCK", src: "Lesson 11.5, section 'ReentrantLock' and exercise 'A counter with a ReentrantLock'", notes:
`The same counter as in session 30, guarded by a lock object instead of a keyword. The class is java.util.concurrent.locks.ReentrantLock.

The pattern to memorise: lock(); try { critical section } finally { unlock(); }. Ask: 'Why finally?' If the critical section throws, unlock() still runs. A lock that is never given back blocks every other thread for ever. This is session 27's finally doing real work.

Reentrant: the thread that holds the lock may lock it again, and must unlock it as many times. The lock keeps a hold count.

Lock outside the try, unlock in finally.

Analogy: a key you collect from the office and must hand back, whatever happens in the room.` });
  s.code(0.6, 1.3, 5.75, parts(P.locked.src)[0], { h: 4.35 });
  s.code(6.6, 1.3, 6.15, parts(P.locked.src)[1], { h: 3.75 });
  s.out(6.6, 5.13, 6.15, "Output", P.locked.out);
  s.text(6.6, 5.65, 6.15, 0.3, "2 threads x 1000 additions, and not one is lost.", { fontSize: 14, bold: true, color: "2F7D55" });
  s.key(6.0, "lock(), then try, then unlock() in finally. A lock never given back blocks everyone.");
  s.sub(6.45, "Reentrant: the thread that holds the lock may lock it again, and must unlock as many times.");

  s = slide({ title: "synchronized or ReentrantLock?", tag: "S31  •  COMPARE", src: "Lesson 11.5, section 'vs synchronized'", notes:
`Both let one thread at a time into the critical section. synchronized is simpler and can't be forgotten. ReentrantLock gives choices.

tryLock() never waits: it returns true (you have the lock) or false (someone else has it) at once. Use it to do something else in the meantime, or to escape a deadlock.

tryLock(1, TimeUnit.SECONDS) waits at most one second. new ReentrantLock(true) is fair: the thread that has waited longest goes first.

Advice for the exam conclusion: use synchronized for simple cases; use ReentrantLock when you need tryLock, a time limit or fairness, and always unlock in finally.` });
  s.table(0.6, 1.3, [2.45, 2.35, 2.75], [["Point", "synchronized", "ReentrantLock"], ["What it is", "A keyword", "A class (an object)"], ["Lock and unlock", "Automatic", "lock() and unlock()"], ["Forget to unlock?", "Impossible", "Possible: use finally"], ["Try, don't wait", "No", m("tryLock()")], ["Time limit", "No", "tryLock(1, SECONDS)"], ["Fair queue", "No", "new ReentrantLock(true)"], ["Same thread again", "Yes", "Yes, with a hold count"]], { rowH: 0.5, size: 12.5 });
  s.card(8.4, 1.3, 4.35, 2.95); s.head(8.6, 1.5, 3.95, "tryLock() NEVER WAITS", C.purple);
  s.code(8.55, 2.0, 4.05, `if (lock.tryLock()) {        //!
    try {
        print();
    } finally {
        lock.unlock();
    }
} else {
    System.out.println("Busy");
}`, { h: 2.1 });
  s.list(8.4, 4.4, 4.35, 1.25, "ANALOGY", C.teal, ["Door locked? Come back later."]);
  s.key(5.9, "Simple case: synchronized. Need tryLock, a time limit or a fair queue: ReentrantLock.");

  s = slide({ title: "Predict the output: hold counts and tryLock()", tag: "S31  •  ACTIVITY", src: "Lesson 11.5, exercise 'Predict: hold counts and tryLock()'", notes:
`Predict-and-run (6 min): cover the Answer strip. main locks the printer twice. visit() sends in a visitor thread and waits for it to finish.

First visitor: main holds the lock, so tryLock() returns false at once: printer busy.
main unlocks once: the count goes from 2 to 1. The lock is still held.
main unlocks again: the lock is free. The second visitor's tryLock() returns true: printing.

Ask: 'What would the visitor do with lock() instead of tryLock()?' It would wait for ever: main is waiting in join() for the visitor, and the visitor is waiting for main's lock. A deadlock.` });
  s.code(0.6, 1.3, 5.5, parts(P.tryLock.src)[0], { h: 2.65 });
  s.code(6.35, 1.3, 6.4, parts(P.tryLock.src)[1], { h: 4.6 });
  s.out(0.6, 4.05, 5.5, "Answer", P.tryLock.out);
  s.list(0.6, 5.2, 5.5, 1.6, "ASK", C.blue, ["Who holds the lock at each visit?", "How many unlock() calls set it free?"]);
  s.key(6.15, "Two locks need two unlocks.", C.blue, { x: 6.35, w: 6.3 });

  s = slide({ title: "Nested class vs inner class", tag: "S31  •  NESTED AND INNER", src: "Lesson 11.6, sections 'The Need' and 'Four Kinds', exercise 'Tellers inside the bank'", notes:
`'Nested class vs inner class' is named in the Unit III syllabus line but has no session in the course plan. It fits here: a thread's job often works on one object's private data, and an inner class can reach it.

Teller is an inner class (no static): every Teller belongs to one Bank object, made with bank.new Teller(), and uses that bank's private balance.
Receipt is a static nested class: it needs no Bank object and can use only Bank's static members.

One line to remember: a static nested class is like a static method; an inner class is like an instance method.

Two more kinds, both inner: a local class is declared inside a method; an anonymous class has no name, as in new Thread(new Runnable() { public void run() { ... } }).

Strictly, 'nested' covers both kinds. In exam questions, 'nested class' usually means the static one.` });
  s.code(0.6, 1.3, 5.75, parts(P.tellers.src)[0], { h: 4.05 });
  s.code(0.6, 5.45, 5.75, `Thread t1 = new Thread(bank.new Teller());   //!
Bank.Receipt.print(bank.getBalance());       //!`);
  s.out(0.6, 6.25, 5.75, "Output", P.tellers.out);
  s.table(6.6, 1.3, [1.55, 2.2, 2.4], [["Point", "Static nested", "Inner"], ["Declared", "With static", "Without static"], ["Outer object", "Not needed", "Tied to one"], ["Can use", "Only static members", "Everything, private too"], ["Created", m("new Outer.Nested()"), m("outer.new Inner()")], ["Good for", "A helper class", "A job on one object"]], { size: 12, rowH: 0.5 });
  s.list(6.6, 4.5, 6.15, 1.65, "TWO MORE INNER CLASSES", C.purple, [["Local:", "declared inside a method."], ["Anonymous:", "no name: new Runnable() { ... }"]]);
  s.text(6.6, 6.3, 6.15, 0.5, "Static nested: like a static method. Inner: like an instance method.", { fontSize: 14, bold: true, color: C.blue });

  s = slide({ title: "Predict the output: three x's", tag: "S31  •  ACTIVITY", src: "Lesson 11.6, exercises 'Predict: three x's' and 'Bug: the static bell can't see the school'", notes:
`Predict-and-run (5 min): cover the Answer strip.

Plain x is the nearest one: the parameter. this.x is the Inner object's field. Outer.this.x is the field of the outer object this Inner was made from: the very object o. So after o.x = 10 it reads 10.

Every inner object keeps a hidden link to its outer object, written Outer.this. A static nested object has none.

The error card: Bell is static, so it has no School object and no name to read. Fix it in two places: remove static, and make the bell from a school: s.new Bell().` });
  s.code(0.6, 1.3, 5.9, P.shadow.src, { h: 3.8 });
  s.out(0.6, 5.2, 5.9, "Answer", P.shadow.out);
  s.table(6.85, 1.3, [2.2, 3.7], [["Name", "Which x?"], [m("x"), "The parameter (the nearest one)"], [m("this.x"), "The Inner object's field"], [m("Outer.this.x"), "The outer object's field"]], { rowH: 0.42 });
  s.card(6.85, 3.2, 5.9, 3.2); s.head(7.1, 3.4, 5.4, "SPOT THE ERROR", C.coral);
  s.code(7.1, 3.9, 5.4, `class School {
    private String name = "Green Valley";
    static class Bell implements Runnable {
        public void run() {
            System.out.println(name);        //x
        }
    }
}`, { h: 1.75 });
  s.out(7.1, 5.72, 5.4, "Error", "Cannot make a static reference\nto the non-static field name", { err: true, labelW: 0.7, size: 11.5 });
  s.key(6.45, "An inner object keeps a hidden link to its outer object: Outer.this.");

  s = slide({ title: "Capstone: the ticket rush", tag: F("LESSON 11.7", "S29 TO S31") + "  •  CAPSTONE", src: "Lesson 11.7 'Capstone: The Ticket Rush'", notes:
`The brief: 50 seats, three booking windows open at the same moment, 20 customers at each. Never sell seat 51, and print the report only after every window has closed.

Name the tool for each need before showing the code: three windows at once: threads. The job works on its own hall: an inner class, hall.new Window(20). Never oversell: a lock around the check and the update. Always give the lock back: finally. Report at the end: join().

Demonstration: take out lock.lock() and lock.unlock(), and use new Hall(5000) and new Window(2000), because 20 customers are served before the windows ever meet. Run it a few times: the hall sells more than 5000 tickets, a different number each time. Put the lock back: exactly 5000. Every line is right on its own; the bug is in the timing.

Then ask: 'With the lock, what still changes from run to run?' How many tickets each window sold. The totals never change.

Extension: a fourth window with 30 customers. Expected: Sold: 50, Refused: 40, Seats left: 0.` });
  s.code(0.6, 1.3, 5.95, parts(P.rush.src)[0], { h: 5.0 });
  s.code(6.8, 1.3, 5.95, parts(P.rush.src)[1], { h: 4.3 });
  s.out(6.8, 5.7, 5.95, "Output", P.rush.out);
  s.text(0.6, 6.45, 5.95, 0.4, "Threads give speed, locks give correctness", { fontSize: 15, bold: true, color: C.blue });

  s = slide({ title: "Unit III revision quiz", tag: "S31  •  QUIZ", src: "the quizzes of Lessons 10.4 to 11.6", notes:
`Short quiz for Unit III revision (course plan). Seven minutes on paper, then discuss.

Answers. 1 b: finally runs whether or not there was an exception. 2 c: NullPointerException is a child of RuntimeException. 3 a: start() makes the thread, which then calls run(). 4 d: finally runs even when the critical section throws.

If more than a third of the class misses one, go back to that slide: 1 'The jump from try to catch', 2 'The family tree', 3 'run() is not start()', 4 'ReentrantLock'.` });
  s.quiz([["When does a finally block run?", ["Only when an exception is caught", "Whether or not there is an exception", "Only when nothing goes wrong", "Before the try block"]],
    ["Which one is an unchecked exception?", ["IOException", "InterruptedException", "NullPointerException", "FileNotFoundException"]],
    ["Which call makes a new thread?", ["t.start()", "t.run()", "t.join()", "new Thread()"], 1],
    ["Where should lock.unlock() go?", ["Before lock.lock()", "On the last line of the try", "In main", "In a finally block"]]], "Answers: 1 b, 2 c, 3 a, 4 d");

  s = slide({ title: "Likely exam questions: the Unit III question bank", tag: "EXAM", src: "Theory Corners 10.T and 11.T", notes:
F(`Source: Module 3 (= syllabus Unit III) of CSE23CT105 JAVA QB.docx. Questions 1 to 9 are long answers. Each has a 'Key points only' (5 marks) and a 'Full answer' (14 marks; 12 in the CA test) version in Foothold: 1 to 5 in Theory Corner 10.T, 6 to 9 in 11.T, with the examiner's checklist. Questions 10 to 12 are in the Differences tabs of 10.T and 11.T.

`, `Source: the Unit III section of the course question bank. Questions 1 to 9 are long answers (5 marks: the key points; 14 marks: the full answer; 12 in the CA test). The tag beside each question is the session that teaches it.

A good 14-mark answer: a definition, an example program with its output, a diagram or table, and a one-line conclusion. Underline the keywords.

Questions 10 to 12 (differentiate): answer as a table of 5 or 6 rows. Other pairs worth practising: throw and throws; final and finally; Thread and Runnable; start() and run().

`) + `Program questions in the bank, by topic. Overloading: area of a square and a rectangle; largest of two and of three numbers; Student with three constructors. Overriding: animal sounds; total area of a list of shapes; Student with toString() and equals(). Super and this: a square is a rectangle, with this(...). Exception handling: average with 0 subjects (try, catch, finally); several catch blocks; ticket cost from typed text (NumberFormatException); bank withdrawal (LowBalanceException); voting age check (AgeException); marks outside 0 to 100 (IllegalArgumentException); ticket counter with SoldOutException. Threads: a bell thread by extending Thread; a countdown by implementing Runnable; a thread's states. Synchronization: two depositors and a synchronized method; a booking hall and a synchronized block; deadlock and its correction. Reentrant locks: a counter with ReentrantLock; the ticket rush. Nested and inner classes: Bank with an inner Teller and a static nested Receipt.` });
  s.card(0.6, 1.3, 7.75, 4.65); s.head(0.85, 1.45, 7.25, "LONG ANSWERS  •  5 OR 14 MARKS", C.navy);
  [["What is polymorphism? Explain compile-time and runtime polymorphism with examples.", F("10.T", "S25-26")], ["Explain method overloading and constructor overloading with examples.", F("10.T", "S25")], ["Explain the uses of the this and super keywords with examples.", F("10.T", "S25")], ["What is exception handling? Explain try, catch, finally, throw and throws with an example.", F("10.T", "S27-28")], ["How do you create a user-defined exception in Java? Explain with a program.", F("10.T", "S28")], ["What is a thread? Explain the life cycle of a thread with a neat diagram.", F("11.T", "S29")], ["What are the two ways of creating a thread in Java? Explain each with an example.", F("11.T", "S29")], ["What is synchronization? Explain synchronized methods, synchronized blocks and ReentrantLock with examples. What is a deadlock?", F("11.T", "S30-31")], ["Differentiate between a nested class and an inner class with an example.", F("11.T", "S31")]].forEach(([q, t], i) => {
    const y = 1.86 + i * 0.445, c = i < 5 ? C.blue : C.purple; s.num(0.85, y + 0.02, i + 1, c); s.text(1.4, y, 5.75, 0.42, q, { fontSize: 12, valign: "middle" }); s.head(7.25, y + 0.06, 0.85, t, c);
  });
  s.card(8.55, 1.3, 4.2, 2.55); s.head(8.8, 1.45, 3.7, "DIFFERENTIATE", "1B8D99");
  ["Differentiate method overloading and method overriding.", "Differentiate checked and unchecked exceptions.", "Differentiate synchronized and ReentrantLock."].forEach((q, i) => {
    const y = 1.95 + i * 0.6; s.num(8.8, y + 0.05, i + 10, "1B8D99"); s.text(9.35, y, 3.2, 0.5, q, { fontSize: 12.5, valign: "middle" });
  });
  s.list(8.55, 4.0, 4.2, 1.95, "PROGRAMS", C.green, ["23 programs in the bank, covering every topic of the unit.", "The full list is in the notes."], { size: 12.5 });
  s.key(6.05, F("Every long answer has a model answer in Foothold Theory Corners 10.T and 11.T.", "5 marks: the key points. 14 marks: definition, program with output, diagram or table, conclusion."));

  s = slide({ title: "Summary: Unit III on one slide", tag: "WRAP UP", src: "Modules 10 and 11", notes:
`Close the unit by asking students to give one sentence for each bullet without looking.

One-minute paper: 'Which idea of this unit is still unclear?' Collect the papers and start the next class with the two most common answers.

Coming next, Unit IV: file handling (where checked exceptions and finally are used every day), shallow and deep cloning, reflection, serialization and generics.` });
  s.list(0.6, 1.3, 5.95, 4.05, F("MODULE 10", "POLYMORPHISM AND EXCEPTIONS  (S25 TO S28)"), C.blue, ["Overloading: same name, new parameters, chosen while compiling.", "Overriding: same method in a child, chosen by the object while running.", "this is my object; super is my parent.", "try, catch, finally: handle the problem and carry on.", "throw raises an exception; throws declares it. Extend Exception to make your own."], { color: C.blue });
  s.list(6.8, 1.3, 5.95, 4.05, F("MODULE 11", "THREADS AND LOCKS  (S29 TO S31)"), C.purple, ["A thread is a path of execution: extend Thread or implement Runnable, then start().", "NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.", "Shared data needs a lock: synchronized, or ReentrantLock with unlock() in finally.", "Deadlock: a circle of waiting. Take locks in one order.", "An inner class belongs to an outer object; a static nested class doesn't."]);
  s.box(0.6, 5.55, 12.15, 1.2, "", C.navy, { fill: C.navy });
  s.T(F([{ text: "Practise on Foothold, Modules 10 and 11:  ", options: { bold: true } }, { text: "aishugithub.github.io/course_java", options: { bold: true, color: C.yellow, hyperlink: { url: "https://aishugithub.github.io/course_java" }, breakLine: true } }, { text: "Every program on these slides is there to run, predict, fix and extend. Next: syllabus Unit IV (files, cloning, reflection, serialization, generics).", options: { fontSize: 13 } }],
    [{ text: "Practise in the lab: run, predict, fix and extend every program on these slides.", options: { bold: true, breakLine: true } }, { text: "Next: syllabus Unit IV (files, cloning, reflection, serialization, generics).", options: { fontSize: 13 } }]), { x: 0.9, y: 5.6, w: 11.6, h: 1.1, fontSize: 17, color: C.white, valign: "middle" });
}

module.exports = { programs: P, build, title: "Unit III: Polymorphism and Concurrent Execution", footer: "UNIT III  •  OBJECT ORIENTED PROGRAMMING WITH JAVA", file: "Unit_3_Java_Polymorphism_Concurrent_Execution" };
