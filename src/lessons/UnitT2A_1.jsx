// Unit II, Assignment 1: Java syntax (Modules 8 and 9).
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
  { q: "Cup has the method int capacity(). c is a Cup object. Which line stores the answer?",
    options: ["int n = c.capacity;", "int n = capacity(c);", "int n = c.capacity();", "c.capacity() = int n;"],
    answer: 2,
    hints: ["A method belongs to an object, so write the object's name, a dot, and then the method's name.",
      "A method call always needs its brackets, even when nothing goes inside them. And the variable being filled stands on the left of the = sign."],
    explain: "c.capacity() runs the method on the object c, and its answer goes into n. Without brackets Java looks for a field called capacity." },
  { q: "Which header is right for a method that takes two double values and answers true or false?",
    options: ["boolean same(double a, b)", "boolean same(double a, double b)", "bool same(double a, double b)", "same(double a, double b) boolean"],
    answer: 1,
    hints: ["The return type comes first, before the method's name. What is Java's type for true and false?",
      "The type is boolean (bool belongs to C++). And in the brackets every parameter needs its own type, even when two are alike."],
    explain: "boolean same(double a, double b): return type, name, then each parameter with its type. double a, b works for declaring variables but not for parameters." },
  { q: "Toy has a copy constructor, Toy(Toy other). t1 is a Toy. Which line makes t2 a separate copy?",
    options: ["Toy t2 = new Toy(t1);", "Toy t2 = t1;", "Toy t2 = Toy(t1);", "Toy t2 = new t1();"],
    answer: 0,
    hints: ["A separate object is made only when one keyword is used. Which keyword makes objects?",
      "new is followed by the name of the CLASS, and the object to copy goes in the brackets. Without new, t2 = t1 is only a second name for the same toy."],
    explain: "new Toy(t1) makes a new object and the copy constructor fills it from t1. Toy t2 = t1; also compiles, but then both names point to one toy." },
  { q: "fee is a private double field. Which getter lets every other class read it?",
    options: ["public void getFee() { return fee; }", "private double getFee() { return fee; }", "public double getFee() { fee; }", "public double getFee() { return fee; }"],
    answer: 3,
    hints: ["A getter gives a value back. So what must its return type be, and which word sends the value back?",
      "The return type is the field's type, and the body needs return. Now, can other classes call a method that is itself private?"],
    explain: "public, so that everyone may call it; double, the type of fee; and return fee; to send it back. A private getter compiles, but no other class can use it." },
  { q: "Every classroom has the same limit of 60 seats, and it must never change. Which field is best in class Classroom?",
    options: ["int MAX = 60;", "static int MAX = 60;", "static final int MAX = 60;", "const int MAX = 60;"],
    answer: 2,
    hints: ["Two things are asked for: one copy shared by all the objects, and a value that cannot change. Each needs a keyword.",
      "The keyword for one shared copy is static. The keyword for no more changes is final. (const cannot be used in Java.)"],
    explain: "static gives one copy for the whole class and final stops any change. With static alone, someone could still write Classroom.MAX = 10;" },
  { q: "class Cake has a private constructor and the method static Cake plain(), which returns a new Cake. Which line in Main compiles?",
    options: ["Cake c = new Cake();", "Cake c = Cake.plain();", "Cake c = new Cake.plain();", "Cake c = plain();"],
    answer: 1,
    hints: ["The constructor is private, so Main cannot write new Cake(). Only code inside Cake can.",
      "plain() is static: call it with the class name and a dot. The word new is already inside the method, so do not write it again."],
    explain: "Cake.plain() is a factory method: a static method that makes the object for you. It is inside Cake, so it may use the private constructor." },
  { q: "The parent class has int speed() { return 40; }. Which method in the child class can stand under @Override?",
    options: ["int speed() { return 90; }", "double speed() { return 90; }", "int speed(int gear) { return 90; }", "int Speed() { return 90; }"],
    answer: 0,
    hints: ["Overriding means replacing the parent's method. The child's header has to match the parent's. Compare the headers word by word.",
      "Check three things: the return type (int), the name with its small s, and the empty brackets."],
    explain: "The same name, the same parameters and the same return type: only the body differs. A different parameter list or a capital S makes another method, and @Override then reports an error." },
  { q: "Inside the child's print() you want to run the parent's print() first. Which line does it?",
    options: ["parent.print();", "super().print();", "print();", "super.print();"],
    answer: 3,
    hints: ["Java has a keyword for the parent's part of the object. It is not the word parent.",
      "super(...) with brackets calls the parent's CONSTRUCTOR. For a method, use super, a dot, and the method's name. And what would plain print(); call?"],
    explain: "super.print() runs the parent's version. Plain print(); compiles too, but it calls the child's own print() again and again until the program crashes." },
  { q: "Which class compiles?",
    options: ["class Lamp { abstract void on(); }", "abstract class Lamp { abstract void on() { } }", "abstract class Lamp { abstract void on(); }", "final abstract class Lamp { abstract void on(); }"],
    answer: 2,
    hints: ["A method without a body is allowed only in one kind of class. What must the class itself be called?",
      "An abstract method ends with a semicolon and has no { }. And think about final: it forbids child classes, but an abstract class is useless without them."],
    explain: "One abstract method makes the whole class abstract, and the method has no body. final and abstract contradict each other, so Java refuses the pair." },
  { q: "Which interface compiles?",
    options: ["interface Swimmer { int depth; }", "interface Swimmer { void swim(); }", "interface Swimmer { Swimmer() { } }", "interface Swimmer { private int depth = 5; }"],
    answer: 1,
    hints: ["An interface is a list of promises: method headers that end with a semicolon.",
      "No object is ever made from an interface, so it has no constructor. Its fields are public constants, so they need a value and cannot be private."],
    explain: "interface Swimmer { void swim(); } promises one method. A field in an interface is public static final by itself, so it must have a value, and a constructor makes no sense there." },

  // ── Part B: write the program ──
  { q: "Program: A water tank with two methods",
    program: {
      kind: "write", id: "a1Tank", title: "A water tank with two methods",
      task: <><Q>write a class WaterTank that can work out its own base area and volume.</Q> Fields: <code>{"length"}</code>, <code>{"width"}</code> and <code>{"height"}</code> (all int). Methods: <code>{"int base()"}</code> gives length x width, and <code>{"int volume()"}</code> gives base x height. main is ready: it reads the three numbers and prints both answers.</>,
      hints: ["The three fields go straight inside the class: int length; and so on. A method that gives back a whole number starts with int, and its body has a return.",
        "int base() { return length * width; } Then volume() can use it: return base() * height;"],
      tests: [
        { inputs: ["4","3","2"], expect: "Length: 4\nWidth: 3\nHeight: 2\nBase: 12\nVolume: 24" },
        { inputs: ["10","5","6"], expect: "Length: 10\nWidth: 5\nHeight: 6\nBase: 50\nVolume: 300", hidden: true },
        { inputs: ["1","1","1"], expect: "Length: 1\nWidth: 1\nHeight: 1\nBase: 1\nVolume: 1", hidden: true },
      ],
      requires: [
        { re: /\bclass\s+WaterTank\b/, msg: "Write class WaterTank." },
        { re: /\bint\s+base\s*\(\s*\)/, msg: "Write the method int base()." },
        { re: /\bint\s+volume\s*\(\s*\)/, msg: "Write the method int volume()." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        WaterTank t = new WaterTank();
        System.out.print("Length: ");
        t.length = sc.nextInt();
        System.out.print("Width: ");
        t.width = sc.nextInt();
        System.out.print("Height: ");
        t.height = sc.nextInt();
        System.out.println("Base: " + t.base());
        System.out.println("Volume: " + t.volume());
    }
}`,
      solution: `import java.util.Scanner;

// The class WaterTank: the plan that every WaterTank object is made from.
class WaterTank {
    // A field: every object has a length of its own.
    int length;
    // A field: every object has a width of its own.
    int width;
    // A field: every object has a height of its own.
    int height;

    // int: this method gives a whole number back. It needs no parameters.
    int base() {
        // The method uses the fields of the tank it is called on.
        return length * width;
    }

    // volume() gives an int back to the caller.
    int volume() {
        // One method may call another: base() is already worked out for us.
        return base() * height;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // new makes the object; t is the name we use for it.
        WaterTank t = new WaterTank();
        System.out.print("Length: ");
        // Read a number straight into the field of the tank t.
        t.length = sc.nextInt();
        System.out.print("Width: ");
        // Read a whole number into the field width of t.
        t.width = sc.nextInt();
        System.out.print("Height: ");
        // Read a whole number into the field height of t.
        t.height = sc.nextInt();
        System.out.println("Base: " + t.base());
        System.out.println("Volume: " + t.volume());
    }
}`,
    } },
  { q: "Program: A class of static tools",
    program: {
      kind: "write", id: "a1Temp", title: "A class of static tools",
      task: <><Q>write a class Temp with two static methods, so that nobody has to make a Temp object.</Q> <code>{"static double toF(double c)"}</code> changes Celsius to Fahrenheit: c x 9 / 5 + 32. <code>{"static boolean isHot(double c)"}</code> says whether c is 35 or more. main calls them as <code>{"Temp.toF(c)"}</code> and <code>{"Temp.isHot(c)"}</code>.</>,
      hints: ["Put static in front of the return type: static double toF(double c) { ... }",
        "return c * 9 / 5 + 32; for the first. The second needs no if: return c >= 35; already gives true or false."],
      tests: [
        { inputs: ["25"], expect: "Celsius: 25\nFahrenheit: 77.0\nHot day: false" },
        { inputs: ["35"], expect: "Celsius: 35\nFahrenheit: 95.0\nHot day: true", hidden: true, why: "35 itself is hot: use >=." },
        { inputs: ["0"], expect: "Celsius: 0\nFahrenheit: 32.0\nHot day: false", hidden: true },
        { inputs: ["-40"], expect: "Celsius: -40\nFahrenheit: -40.0\nHot day: false", hidden: true },
      ],
      requires: [
        { re: /\bclass\s+Temp\b/, msg: "Write class Temp." },
        { re: /\bstatic\s+double\s+toF\s*\(/, msg: "Write static double toF(double c)." },
        { re: /\bstatic\s+boolean\s+isHot\s*\(/, msg: "Write static boolean isHot(double c)." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Celsius: ");
        double c = sc.nextDouble();
        System.out.println("Fahrenheit: " + Temp.toF(c));
        System.out.println("Hot day: " + Temp.isHot(c));
    }
}`,
      solution: `import java.util.Scanner;

// The class Temp: the plan that every Temp object is made from.
class Temp {
    // static: called with the class name, Temp.toF(...), no object needed.
    static double toF(double c) {
        // Work out c * 9 / 5 + 32 and send the answer back to the caller.
        return c * 9 / 5 + 32;
    }

    // boolean: the answer is true or false.
    static boolean isHot(double c) {
        // The comparison itself is true or false, so just return it.
        return c >= 35;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Celsius: ");
        double c = sc.nextDouble();
        System.out.println("Fahrenheit: " + Temp.toF(c));
        System.out.println("Hot day: " + Temp.isHot(c));
    }
}`,
    } },
  { q: "Program: A constructor that fills the object",
    program: {
      kind: "write", id: "a1Movie", title: "A constructor that fills the object",
      task: <><Q>write a class Movie whose constructor sets both fields.</Q> Fields: <code>{"name"}</code> (String) and <code>{"minutes"}</code> (int). Constructor: <code>{"Movie(String name, int minutes)"}</code>; use <code>{"this"}</code>. Method <code>{"void show()"}</code> prints, for example, <code>{"Sky Lanterns runs 2 h 15 min"}</code>.</>,
      hints: ["A constructor has the class's name and no return type. The parameters have the same names as the fields, so write this.name = name;",
        "minutes / 60 gives the hours and minutes % 60 gives the minutes left over. 135 / 60 is 2 and 135 % 60 is 15."],
      tests: [
        { inputs: ["Sky Lanterns","135"], expect: "Movie: Sky Lanterns\nMinutes: 135\nSky Lanterns runs 2 h 15 min" },
        { inputs: ["Blue Train","59"], expect: "Movie: Blue Train\nMinutes: 59\nBlue Train runs 0 h 59 min", hidden: true, why: "Less than an hour is 0 h." },
        { inputs: ["Long Road","180"], expect: "Movie: Long Road\nMinutes: 180\nLong Road runs 3 h 0 min", hidden: true },
      ],
      requires: [
        { re: /\bclass\s+Movie\b/, msg: "Write class Movie." },
        { re: /\bthis\s*\.\s*name\s*=/, msg: "Set the field with this.name = name;" },
        { re: /\bMovie\s*\(\s*String\s+\w+\s*,\s*int\s+\w+\s*\)\s*\{/, msg: "Write the constructor Movie(String name, int minutes)." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Movie: ");
        String name = sc.nextLine();
        System.out.print("Minutes: ");
        int minutes = sc.nextInt();
        Movie m = new Movie(name, minutes);
        m.show();
    }
}`,
      solution: `import java.util.Scanner;

// The class Movie: the plan that every Movie object is made from.
class Movie {
    // A field: every object has a name of its own.
    String name;
    // A field: every object has a minutes of its own.
    int minutes;

    // The constructor: same name as the class, and no return type, not even void.
    Movie(String name, int minutes) {
        // this.name is the field; plain name is the parameter.
        this.name = name;
        // this.minutes is the field; plain minutes is the parameter.
        this.minutes = minutes;
    }

    // void: show() does its work and gives nothing back.
    void show() {
        System.out.println(name + " runs " + minutes / 60 + " h " + minutes % 60 + " min");
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Movie: ");
        // nextLine() reads the whole line, spaces too, into name.
        String name = sc.nextLine();
        System.out.print("Minutes: ");
        int minutes = sc.nextInt();
        // new makes the object, and the constructor gets name, minutes.
        Movie m = new Movie(name, minutes);
        // Call show() on the object m.
        m.show();
    }
}`,
    } },
  { q: "Program: Three ways to make a pen",
    program: {
      kind: "write", id: "a1Pen", title: "Three ways to make a pen",
      task: <><Q>write a class Pen with all three kinds of constructor.</Q> Fields: <code>{"colour"}</code> (String) and <code>{"price"}</code> (int). <code>{"Pen()"}</code> makes a blue pen of price 10. <code>{"Pen(String colour, int price)"}</code> uses the caller's values. <code>{"Pen(Pen other)"}</code> copies another pen. Method <code>{"void show()"}</code> prints, for example, <code>{"red pen, Rs 25"}</code>.</>,
      hints: ["Three constructors, all called Pen, with different brackets: Pen(), Pen(String colour, int price) and Pen(Pen other).",
        "The copy constructor takes the values out of the other pen: colour = other.colour; price = other.price;"],
      tests: [
        { inputs: ["red","25"], expect: "Colour: red\nPrice: 25\nblue pen, Rs 10\nred pen, Rs 0\nred pen, Rs 25" },
        { inputs: ["green","5"], expect: "Colour: green\nPrice: 5\nblue pen, Rs 10\ngreen pen, Rs 0\ngreen pen, Rs 5", hidden: true },
        { inputs: ["black","120"], expect: "Colour: black\nPrice: 120\nblue pen, Rs 10\nblack pen, Rs 0\nblack pen, Rs 120", hidden: true },
      ],
      requires: [
        { re: /\bPen\s*\(\s*\)\s*\{/, msg: "Write the constructor with no parameters: Pen() { ... }" },
        { re: /\bPen\s*\(\s*String\s+\w+\s*,\s*int\s+\w+\s*\)\s*\{/, msg: "Write Pen(String colour, int price) { ... }" },
        { re: /\bPen\s*\(\s*Pen\s+\w+\s*\)\s*\{/, msg: "Write the copy constructor Pen(Pen other) { ... }" },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Colour: ");
        String colour = sc.nextLine();
        System.out.print("Price: ");
        int price = sc.nextInt();
        Pen a = new Pen();
        Pen b = new Pen(colour, price);
        Pen c = new Pen(b);
        b.price = 0;
        a.show();
        b.show();
        c.show();
    }
}`,
      solution: `import java.util.Scanner;

// The class Pen: the plan that every Pen object is made from.
class Pen {
    // A field: every object has a colour of its own.
    String colour;
    // A field: every object has a price of its own.
    int price;

    // Default constructor: no parameters, so every such pen starts the same.
    Pen() {
        // The same start for everyone: a blue pen...
        colour = "blue";
        // ...that costs 10.
        price = 10;
    }

    // Parameterised constructor: the caller chooses the values.
    Pen(String colour, int price) {
        // this.colour is the field; plain colour is the parameter.
        this.colour = colour;
        // this.price is the field; plain price is the parameter.
        this.price = price;
    }

    // Copy constructor: its parameter is another object of the same class.
    Pen(Pen other) {
        // Take the values out of the other pen, one by one.
        this.colour = other.colour;
        // The new pen now has its own copy of the price.
        this.price = other.price;
    }

    // void: show() does its work and gives nothing back.
    void show() {
        System.out.println(colour + " pen, Rs " + price);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Colour: ");
        // nextLine() reads the whole line, spaces too, into colour.
        String colour = sc.nextLine();
        System.out.print("Price: ");
        int price = sc.nextInt();
        // Empty brackets: the default constructor runs.
        Pen a = new Pen();
        // Two values: the parameterised constructor runs.
        Pen b = new Pen(colour, price);
        // A Pen in the brackets: the copy constructor runs.
        Pen c = new Pen(b);
        // Change b now. The copy c must not notice it.
        b.price = 0;
        // Call show() on the object a.
        a.show();
        // Call show() on the object b.
        b.show();
        // Call show() on the object c.
        c.show();
    }
}`,
    } },
  { q: "Program: A setter that guards the field",
    program: {
      kind: "write", id: "a1Thermo", title: "A setter that guards the field",
      task: <><Q>write a class Cooler that never accepts a silly temperature.</Q> It has the field <code>{"private int temp"}</code>, starting at 24. <code>{"public boolean setTemp(int t)"}</code> accepts only 16 to 30 (both included): it stores t and returns true, or changes nothing and returns false. <code>{"public int getTemp()"}</code> returns the present value.</>,
      hints: ["private int temp = 24; Then the setter first asks: if (t < 16 || t > 30) return false;",
        "After that test t is certainly fine: temp = t; return true;"],
      tests: [
        { inputs: ["20"], expect: "New temperature: 20\nAccepted: true\nCooler is at 20" },
        { inputs: ["12"], expect: "New temperature: 12\nAccepted: false\nCooler is at 24", hidden: true, why: "12 is too low: temp stays 24." },
        { inputs: ["31"], expect: "New temperature: 31\nAccepted: false\nCooler is at 24", hidden: true, why: "31 is too high: temp stays 24." },
        { inputs: ["16"], expect: "New temperature: 16\nAccepted: true\nCooler is at 16", hidden: true, why: "16 itself is allowed." },
        { inputs: ["30"], expect: "New temperature: 30\nAccepted: true\nCooler is at 30", hidden: true, why: "30 itself is allowed." },
      ],
      requires: [
        { re: /\bprivate\s+int\s+temp\b/, msg: "Make the field private: private int temp = 24;" },
        { re: /\bboolean\s+setTemp\s*\(/, msg: "Write public boolean setTemp(int t)." },
        { re: /\bint\s+getTemp\s*\(/, msg: "Write public int getTemp()." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Cooler c = new Cooler();
        System.out.print("New temperature: ");
        int t = sc.nextInt();
        boolean done = c.setTemp(t);
        System.out.println("Accepted: " + done);
        System.out.println("Cooler is at " + c.getTemp());
    }
}`,
      solution: `import java.util.Scanner;

// The class Cooler: the plan that every Cooler object is made from.
class Cooler {
    // private: no other class can touch temp directly.
    private int temp = 24;

    // The only way in: a public method that checks the value first.
    public boolean setTemp(int t) {
        // Too low OR too high: refuse, and leave temp as it was.
        if (t < 16 || t > 30) return false;
        // Here t is between 16 and 30, so it is safe to store.
        temp = t;
        // Tell the caller that it worked.
        return true;
    }

    // A getter: it lets other classes read the private field, but not change it.
    public int getTemp() {
        // Send the value of temp back to the caller.
        return temp;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // new makes the object; c is the name we use for it.
        Cooler c = new Cooler();
        System.out.print("New temperature: ");
        int t = sc.nextInt();
        // The setter does its work and also answers true or false.
        boolean done = c.setTemp(t);
        System.out.println("Accepted: " + done);
        System.out.println("Cooler is at " + c.getTemp());
    }
}`,
    } },
  { q: "Program: Tokens that number themselves",
    program: {
      kind: "write", id: "a1Token", title: "Tokens that number themselves",
      task: <><Q>write a class Token in which every new token gets the next number by itself.</Q> <code>{"static int issued"}</code> counts all the tokens made so far. <code>{"int number"}</code> is this token's own number, set in the constructor <code>{"Token(String name)"}</code>. <code>{"void show()"}</code> prints, for example, <code>{"Token 1: Asha"}</code>.</>,
      hints: ["issued must be static: one copy shared by all tokens. If it were not, each token would start counting from 0 again.",
        "In the constructor: issued++; number = issued; and this.name = name;"],
      tests: [
        { inputs: ["3","Asha","Ravi","Meena"], expect: "How many people: 3\nName: Asha\nToken 1: Asha\nName: Ravi\nToken 2: Ravi\nName: Meena\nToken 3: Meena\nIssued: 3" },
        { inputs: ["1","Kumar"], expect: "How many people: 1\nName: Kumar\nToken 1: Kumar\nIssued: 1", hidden: true },
        { inputs: ["2","Devi","Arun"], expect: "How many people: 2\nName: Devi\nToken 1: Devi\nName: Arun\nToken 2: Arun\nIssued: 2", hidden: true },
      ],
      requires: [
        { re: /\bstatic\s+int\s+issued\b/, msg: "Declare static int issued." },
        { re: /\bToken\s*\(\s*String\s+\w+\s*\)\s*\{/, msg: "Write the constructor Token(String name)." },
        { re: /\bint\s+number\b/, msg: "Declare int number (not static)." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("How many people: ");
        int n = sc.nextInt();
        sc.nextLine();
        for (int i = 1; i <= n; i++) {
            System.out.print("Name: ");
            Token t = new Token(sc.nextLine());
            t.show();
        }
        System.out.println("Issued: " + Token.issued);
    }
}`,
      solution: `import java.util.Scanner;

// The class Token: the plan that every Token object is made from.
class Token {
    // static: ONE copy, shared by every token.
    static int issued = 0;
    // Not static: every token has a number of its own.
    int number;
    // A field: every object has a name of its own.
    String name;

    // Runs once for every token that is made.
    Token(String name) {
        // this.name is the field; plain name is the parameter.
        this.name = name;
        // One more token in the shared count.
        issued++;
        // The present count becomes this token's own number.
        number = issued;
    }

    // void: show() does its work and gives nothing back.
    void show() {
        System.out.println("Token " + number + ": " + name);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("How many people: ");
        int n = sc.nextInt();
        // nextInt() leaves the Enter behind: this empty read clears it.
        sc.nextLine();
        // One round for each person.
        for (int i = 1; i <= n; i++) {
            System.out.print("Name: ");
            // Make a token with the name just typed.
            Token t = new Token(sc.nextLine());
            // Call show() on the object t.
            t.show();
        }
        System.out.println("Issued: " + Token.issued);
    }
}`,
    } },
  { q: "Program: A fan is an appliance",
    program: {
      kind: "write", id: "a1Fan", title: "A fan is an appliance",
      task: <><Q>write the class Appliance and its child class Fan.</Q> <code>{"Appliance"}</code> has the field <code>{"String brand"}</code> and <code>{"void switchOn()"}</code>, which prints <code>{"Bajaj is on"}</code> (with its own brand). <code>{"Fan extends Appliance"}</code> adds <code>{"int speed"}</code> and <code>{"void faster()"}</code>, which raises speed by 1 but never above 5. Do not write brand or switchOn() again in Fan.</>,
      hints: ["class Fan extends Appliance { ... } gets brand and switchOn() from the parent without a single extra line.",
        "In faster(): if (speed < 5) speed++; so at 5 it stays at 5."],
      tests: [
        { inputs: ["Bajaj","2"], expect: "Brand: Bajaj\nPresses: 2\nBajaj is on\nSpeed: 2" },
        { inputs: ["Usha","5"], expect: "Brand: Usha\nPresses: 5\nUsha is on\nSpeed: 5", hidden: true, why: "The speed must stop at 5." },
        { inputs: ["Orient","7"], expect: "Brand: Orient\nPresses: 7\nOrient is on\nSpeed: 5", hidden: true, why: "The speed must stop at 5." },
        { inputs: ["Havells","0"], expect: "Brand: Havells\nPresses: 0\nHavells is on\nSpeed: 0", hidden: true },
      ],
      requires: [
        { re: /\bclass\s+Fan\s+extends\s+Appliance\b/, msg: "Write class Fan extends Appliance." },
        { re: /\bvoid\s+switchOn\s*\(/, msg: "Write void switchOn() in Appliance." },
        { re: /\bvoid\s+faster\s*\(/, msg: "Write void faster() in Fan." },
      ],
      forbids: [
        { re: /switchOn\s*\(\s*\)\s*\{[\s\S]*switchOn\s*\(\s*\)\s*\{/, msg: "Write switchOn() only once, in Appliance: Fan gets it by itself." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Fan f = new Fan();
        System.out.print("Brand: ");
        f.brand = sc.nextLine();
        System.out.print("Presses: ");
        int presses = sc.nextInt();
        f.switchOn();
        for (int i = 1; i <= presses; i++) {
            f.faster();
        }
        System.out.println("Speed: " + f.speed);
    }
}`,
      solution: `import java.util.Scanner;

// The class Appliance: the plan that every Appliance object is made from.
class Appliance {
    // A field: every object has a brand of its own.
    String brand;

    // void: switchOn() does its work and gives nothing back.
    void switchOn() {
        System.out.println(brand + " is on");
    }
}

// extends: a Fan IS an Appliance, so it gets brand and switchOn() for free.
class Fan extends Appliance {
    // A field: every object has a speed of its own.
    int speed;

    // void: faster() does its work and gives nothing back.
    void faster() {
        // Go one step up, but never past 5.
        if (speed < 5) speed++;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // new makes the object; f is the name we use for it.
        Fan f = new Fan();
        System.out.print("Brand: ");
        // brand is written in Appliance, but every Fan has one.
        f.brand = sc.nextLine();
        System.out.print("Presses: ");
        int presses = sc.nextInt();
        // Call switchOn() on the object f.
        f.switchOn();
        // Press the button that many times.
        for (int i = 1; i <= presses; i++) {
            // Call faster() on the object f.
            f.faster();
        }
        System.out.println("Speed: " + f.speed);
    }
}`,
    } },
  { q: "Program: The manager's payslip",
    program: {
      kind: "write", id: "a1Manager", title: "The manager's payslip",
      task: <><Q>write Employee and its child Manager, using super in both ways.</Q> <code>{"Employee(String name, int pay)"}</code> sets its two fields, and <code>{"void show()"}</code> prints <code>{"Ravi earns 40000"}</code>. <code>{"Manager(String name, int pay, int team)"}</code> hands name and pay to the parent with <code>{"super(...)"}</code>. Its own <code>{"show()"}</code> runs the parent's show() first and then prints <code>{"and leads 6 people"}</code>.</>,
      hints: ["The first line of Manager's constructor is super(name, pay); After it, this.team = team;",
        "In Manager's show(): super.show(); prints the parent's line. Then print the second line yourself."],
      tests: [
        { inputs: ["Ravi","40000","6"], expect: "Name: Ravi\nPay: 40000\nTeam size: 6\nRavi earns 40000\nand leads 6 people" },
        { inputs: ["Meena","75000","12"], expect: "Name: Meena\nPay: 75000\nTeam size: 12\nMeena earns 75000\nand leads 12 people", hidden: true },
        { inputs: ["Arun","30000","3"], expect: "Name: Arun\nPay: 30000\nTeam size: 3\nArun earns 30000\nand leads 3 people", hidden: true },
      ],
      requires: [
        { re: /\bclass\s+Manager\s+extends\s+Employee\b/, msg: "Write class Manager extends Employee." },
        { re: /\bsuper\s*\(\s*\w+\s*,\s*\w+\s*\)/, msg: "Call the parent's constructor: super(name, pay);" },
        { re: /\bsuper\s*\.\s*show\s*\(/, msg: "Call the parent's version: super.show();" },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        String name = sc.nextLine();
        System.out.print("Pay: ");
        int pay = sc.nextInt();
        System.out.print("Team size: ");
        int team = sc.nextInt();
        Manager m = new Manager(name, pay, team);
        m.show();
    }
}`,
      solution: `import java.util.Scanner;

// The class Employee: the plan that every Employee object is made from.
class Employee {
    // A field: every object has a name of its own.
    String name;
    // A field: every object has a pay of its own.
    int pay;

    // The constructor of Employee: it runs at new Employee(...).
    Employee(String name, int pay) {
        // this.name is the field; plain name is the parameter.
        this.name = name;
        // this.pay is the field; plain pay is the parameter.
        this.pay = pay;
    }

    // void: show() does its work and gives nothing back.
    void show() {
        System.out.println(name + " earns " + pay);
    }
}

// Manager is a child of Employee: it gets Employee's fields and methods.
class Manager extends Employee {
    // A field: every object has a team of its own.
    int team;

    // Three values come in: two for the parent part, one for this class.
    Manager(String name, int pay, int team) {
        // Must be the first line: Employee's constructor fills name and pay.
        super(name, pay);
        // this.team is the field; plain team is the parameter.
        this.team = team;
    }

    // Asks the compiler to check that this really replaces Employee's show().
    @Override
    // Manager's own version of show().
    void show() {
        // First let the parent print its line.
        super.show();
        System.out.println("and leads " + team + " people");
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        // nextLine() reads the whole line, spaces too, into name.
        String name = sc.nextLine();
        System.out.print("Pay: ");
        int pay = sc.nextInt();
        System.out.print("Team size: ");
        int team = sc.nextInt();
        // new makes the object, and the constructor gets name, pay, team.
        Manager m = new Manager(name, pay, team);
        // Call show() on the object m.
        m.show();
    }
}`,
    } },
  { q: "Program: An abstract bus ticket",
    program: {
      kind: "write", id: "a1Ticket", title: "An abstract bus ticket",
      task: <><Q>write an abstract class Ticket and two complete child classes.</Q> <code>{"Ticket"}</code> has <code>{"int fare"}</code>, a constructor <code>{"Ticket(int fare)"}</code>, the abstract method <code>{"int price()"}</code> and a normal method <code>{"void print()"}</code>, which prints <code>{"Pay Rs ..."}</code> with price(). <code>{"AdultTicket"}</code> costs the full fare. <code>{"ChildTicket"}</code> costs half the fare (whole rupees: 45 / 2 is 22).</>,
      hints: ["abstract class Ticket { ... abstract int price(); ... } An abstract method ends with a semicolon and has no body.",
        "Each child needs a constructor that passes the fare up, super(fare); and its own price(): return fare; or return fare / 2;"],
      tests: [
        { inputs: ["40"], expect: "Fare: 40\nPay Rs 40\nPay Rs 20" },
        { inputs: ["45"], expect: "Fare: 45\nPay Rs 45\nPay Rs 22", hidden: true, why: "Half of 45 in whole rupees is 22." },
        { inputs: ["100"], expect: "Fare: 100\nPay Rs 100\nPay Rs 50", hidden: true },
      ],
      requires: [
        { re: /\babstract\s+class\s+Ticket\b/, msg: "Write abstract class Ticket." },
        { re: /\babstract\s+int\s+price\s*\(\s*\)\s*;/, msg: "Declare abstract int price();" },
        { re: /\bclass\s+AdultTicket\s+extends\s+Ticket\b/, msg: "Write class AdultTicket extends Ticket." },
        { re: /\bclass\s+ChildTicket\s+extends\s+Ticket\b/, msg: "Write class ChildTicket extends Ticket." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Fare: ");
        int fare = sc.nextInt();
        Ticket a = new AdultTicket(fare);
        Ticket b = new ChildTicket(fare);
        a.print();
        b.print();
    }
}`,
      solution: `import java.util.Scanner;

// abstract: an unfinished plan. Nobody can write new Ticket(...).
abstract class Ticket {
    // A field: every object has a fare of its own.
    int fare;

    // An abstract class may have a constructor: the children call it with super.
    Ticket(int fare) {
        // this.fare is the field; plain fare is the parameter.
        this.fare = fare;
    }

    // No body, only a semicolon: every child MUST write its own price().
    abstract int price();

    // A complete method, written once and shared by all the tickets.
    void print() {
        System.out.println("Pay Rs " + price());
    }
}

// AdultTicket is a child of Ticket: it gets Ticket's fields and methods.
class AdultTicket extends Ticket {
    // The constructor of AdultTicket: it runs at new AdultTicket(...).
    AdultTicket(int fare) {
        // Hand fare up to the parent's constructor. This must be the first line.
        super(fare);
    }

    // An adult pays the full fare.
    int price() {
        // Send the value of fare back to the caller.
        return fare;
    }
}

// ChildTicket is a child of Ticket: it gets Ticket's fields and methods.
class ChildTicket extends Ticket {
    // The constructor of ChildTicket: it runs at new ChildTicket(...).
    ChildTicket(int fare) {
        // Hand fare up to the parent's constructor. This must be the first line.
        super(fare);
    }

    // A child pays half.
    int price() {
        // int / int: any half rupee is cut off.
        return fare / 2;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Fare: ");
        int fare = sc.nextInt();
        // A Ticket variable can hold any complete child of Ticket.
        Ticket a = new AdultTicket(fare);
        // The same kind of variable, a different kind of ticket.
        Ticket b = new ChildTicket(fare);
        // Call print() on the object a.
        a.print();
        // Call print() on the object b.
        b.print();
    }
}`,
    } },
  { q: "Program: One contract, two alarms",
    program: {
      kind: "write", id: "a1Alarm", title: "One contract, two alarms",
      task: <><Q>write an interface and two classes that keep its promise.</Q> <code>{"interface Alarm"}</code> has one method, <code>{"void ring(int times)"}</code>. <code>{"Bell implements Alarm"}</code> prints <code>{"Ting "}</code> that many times, and <code>{"Buzzer implements Alarm"}</code> prints <code>{"Bzz "}</code> that many times. Both end the line. main uses each of them through an <code>{"Alarm"}</code> variable.</>,
      hints: ["In the interface there is only the header: void ring(int times); In each class the method must be public, or it will not compile.",
        "for (int i = 1; i <= times; i++) System.out.print(\"Ting \"); then System.out.println(); to end the line."],
      tests: [
        { inputs: ["3"], expect: "Times: 3\nTing Ting Ting\nBzz Bzz Bzz" },
        { inputs: ["1"], expect: "Times: 1\nTing\nBzz", hidden: true },
        { inputs: ["5"], expect: "Times: 5\nTing Ting Ting Ting Ting\nBzz Bzz Bzz Bzz Bzz", hidden: true },
      ],
      requires: [
        { re: /\binterface\s+Alarm\b/, msg: "Write interface Alarm." },
        { re: /\bclass\s+Bell\s+implements\s+Alarm\b/, msg: "Write class Bell implements Alarm." },
        { re: /\bclass\s+Buzzer\s+implements\s+Alarm\b/, msg: "Write class Buzzer implements Alarm." },
      ],
      starter: `import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Times: ");
        int times = sc.nextInt();
        Alarm a = new Bell();
        a.ring(times);
        a = new Buzzer();
        a.ring(times);
    }
}`,
      solution: `import java.util.Scanner;

// A contract: whoever signs it must be able to ring.
interface Alarm {
    // Only the promise, no body. It is public by itself.
    void ring(int times);
}

// Bell signs the contract Alarm, so it must write Alarm's method.
class Bell implements Alarm {
    // public is compulsory here: an interface method is always public.
    public void ring(int times) {
        // One round for each ring.
        for (int i = 1; i <= times; i++) {
            // print, not println: all the rings on one line.
            System.out.print("Ting ");
        }
        System.out.println();
    }
}

// Buzzer signs the contract Alarm, so it must write Alarm's method.
class Buzzer implements Alarm {
    // The same promise, kept in a different way.
    public void ring(int times) {
        // The same loop as in Bell.
        for (int i = 1; i <= times; i++) {
            // Only the sound is different.
            System.out.print("Bzz ");
        }
        System.out.println();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Times: ");
        int times = sc.nextInt();
        // An Alarm variable can hold any object that signed the contract.
        Alarm a = new Bell();
        // Call ring() on the object a, and pass times to it.
        a.ring(times);
        // The same variable, now with a Buzzer in it.
        a = new Buzzer();
        // Call ring() on the object a, and pass times to it.
        a.ring(times);
    }
}`,
    } },
];

export default function UnitT2A_1(props) {
  return (
    <AssignmentShell {...props} unitId="UnitT2A_1" crumb="UNIT II › ASSIGNMENT 1" title="Assignment 1: Java Syntax"
      about="Syllabus Unit II (Modules 8 and 9): methods, constructors, private fields, static members, extends and super, abstract classes and interfaces. Choose the right Java, then write ten classes. In every program main is ready for you: you write the classes above it."
      minutes={60} quiz={quiz} />
  );
}

// For selfTest (every model program passes) and the answer-key check.
export const QUESTIONS = quiz;
export const EXERCISES = Object.fromEntries(quiz.filter((x) => x.program).map((x) => [x.program.id, x.program]));
