// Unit IV, Assignment 1: Java syntax (syllabus Unit IV: Module 12).
// An assignment that everyone finishes (src/kit/AssignmentShell.jsx). Off until
// the teacher opens the T4A module in the admin console.
// Keep the questions in `const quiz = [...]` with double-quoted q. In a program
// spec `kind` comes before `id`. Comment lines in a solution are what the
// line-by-line guide shows for the code line under them. Files stay between runs
// on the site, so every program writes the file it reads.
// In a traced program, the lines under "// in main:" stand inside main.

import AssignmentShell from "../kit/AssignmentShell.jsx";

const Q = ({ children }) => <><strong>The question:</strong> {children}</>;

const quiz = [
  // ── Part A: choose the answer ──
  { q: "Which line opens notes.txt so that new text is added after the old text?",
    options: ["new FileWriter(\"notes.txt\", true)", "new FileWriter(\"notes.txt\")", "new FileReader(\"notes.txt\", true)", "new FileWriter(\"notes.txt\", append)"],
    answer: 0,
    hints: ["You want to write, so it must be a writer. What does a FileWriter do to the old text when you give it only the name?",
      "With only the name, the file starts empty. A second argument, true, says: keep the old text and go on at the end."],
    explain: "new FileWriter(\"notes.txt\", true) opens the file in append mode. Without true the old text is wiped. A FileReader reads, and append without quotes would be a variable that does not exist." },
  { q: "Which line opens a file and closes it by itself at the end?",
    options: ["try (FileReader r = new FileReader(\"a.txt\")) { ... }", "try { FileReader r = new FileReader(\"a.txt\"); ... }", "try FileReader r = new FileReader(\"a.txt\") { ... }", "close (FileReader r = new FileReader(\"a.txt\")) { ... }"],
    answer: 0,
    hints: ["The name of this statement is try-with-resources. The resource (the file) has its own place, before the block.",
      "The resource is opened inside round brackets after try. If it is opened inside the { }, Java does not close it for you."],
    explain: "try (resource) { ... } closes the resource at the end, even after an exception. The second option compiles, but it leaves the file open. The other two are not Java." },
  { q: "FileReader r = new FileReader(\"a.txt\"); stands in a method, and Java refuses to compile. What is missing?",
    options: ["throws IOException on the method, or a try with a catch", "The file a.txt in the folder", "The word static in front of FileReader", "A Scanner around the FileReader"],
    answer: 0,
    hints: ["Does the compiler look at your disk? Or does it look only at the code?",
      "Opening a file may throw a checked exception. The compiler wants to see what the method does about it."],
    explain: "FileNotFoundException is a checked exception and a child of IOException: catch it, or declare it with throws. The file itself is looked for only when the program runs." },
  { q: "Which class header lets super.clone() work on Car objects?",
    options: ["class Car implements Cloneable", "class Car extends Cloneable", "class Car implements Clone", "class Car implements Serializable"],
    answer: 0,
    hints: ["The permission to copy is an interface. Which keyword goes with an interface?",
      "A class implements an interface. The name ends in -able, as in Serializable. But Serializable is the permission to save, not to copy."],
    explain: "Cloneable is a marker interface: it has no methods and only gives permission. Without it super.clone() throws CloneNotSupportedException. extends is for a class, and Clone does not exist." },
  { q: "Inside class Car, which line makes a copy and stores it in a Car variable?",
    options: ["Car c = (Car) super.clone();", "Car c = super.clone();", "Car c = new clone(this);", "Car c = this;"],
    answer: 0,
    hints: ["super.clone() gives back an Object. Can an Object go straight into a Car variable?",
      "A cast, (Car), in front of the call tells Java what the Object really is. And c = this; copies only the reference."],
    explain: "clone() returns an Object, so a cast is needed: (Car) super.clone(). Without it Java says: incompatible types. Car c = this; compiles, but there is still only one car." },
  { q: "s is a Student object. Which line gets its Class object?",
    options: ["Class<?> c = s.getClass();", "Class<?> c = s.class;", "Class<?> c = new Class(s);", "Class<?> c = Student.getClass();"],
    answer: 0,
    hints: ["There are two easy ways: ask an object with a method, or write the class name followed by .class. s is an object.",
      "An object has the method getClass(). The .class form goes with a class name: Student.class."],
    explain: "s.getClass() asks the object. Student.class is the other correct way. s.class and Student.getClass() mix up the two, and a Class object is never made with new." },
  { q: "Which line finds the private field pin of a Card object?",
    options: ["Field f = c.getClass().getDeclaredField(\"pin\");", "Field f = c.getClass().getDeclaredField(pin);", "Field f = c.pin;", "Field f = new Field(\"pin\");"],
    answer: 0,
    hints: ["In reflection you give the name of the field as text.",
      "Text is written in double quotes. And you ask the class for the field: you do not make a Field with new."],
    explain: "getDeclaredField(\"pin\") takes the name as a String and also finds private fields. Without quotes, pin would be a variable that does not exist. Before reading it, call f.setAccessible(true)." },
  { q: "The password must not be saved when a User object is serialized. How is the field written?",
    options: ["transient String password;", "final String password;", "private String password;", "volatile String password;"],
    answer: 0,
    hints: ["private stops other classes from using the field. Does it stop writeObject from saving it?",
      "A private field is saved. There is a separate keyword that means: this field is not part of the saved object."],
    explain: "A transient field is left out of the saved bytes and comes back as null (or 0, or false). private has nothing to do with saving." },
  { q: "in is an ObjectInputStream. Which line reads a saved Book?",
    options: ["Book b = (Book) in.readObject();", "Book b = in.readObject();", "Book b = in.readBook();", "Book b = new Book(in);"],
    answer: 0,
    hints: ["One method, readObject(), reads an object of any class. So what type can it give back?",
      "It gives back an Object. A cast in front turns it into a Book."],
    explain: "readObject() returns an Object, so cast it: (Book) in.readObject(). It may also throw ClassNotFoundException, so the method must catch or declare that too." },
  { q: "Which line makes a list that accepts only whole numbers?",
    options: ["ArrayList<Integer> list = new ArrayList<>();", "ArrayList<int> list = new ArrayList<>();", "ArrayList list = new ArrayList();", "ArrayList(Integer) list = new ArrayList();"],
    answer: 0,
    hints: ["The type of the items goes in angle brackets < >. Can it be a primitive type such as int?",
      "Generics work only with classes. The class for int is its wrapper, Integer. A list with no < > accepts anything."],
    explain: "ArrayList<Integer> takes only whole numbers, and the compiler checks every add. int is a primitive type and is not allowed there. A raw ArrayList compiles, but it accepts anything." },

  // ── Part B: write the program ──
  { q: "Program: Bus timings in a file",
    program: {
      kind: "write", id: "t4Bus", title: "Bus timings in a file",
      task: <><Q>write two bus timings to <code>{"buses.txt"}</code>, then open the file again and print every line in it.</Q> The two lines are <code>{"8.15 Tambaram"}</code> and <code>{"8.40 Porur"}</code>. Read them back with a BufferedReader and print each one after <code>{"Bus: "}</code>.</>,
      hints: ["Write inside try (PrintWriter out = new PrintWriter(new FileWriter(\"buses.txt\"))) { ... } with one out.println(...) for each bus.",
        "Read inside try (BufferedReader in = new BufferedReader(new FileReader(\"buses.txt\"))) { ... } with the loop while ((line = in.readLine()) != null)."],
      tests: [
        { inputs: [], expect: "Bus: 8.15 Tambaram\nBus: 8.40 Porur" },
      ],
      requires: [{ re: /new\s+FileWriter\s*\(\s*"buses\.txt"\s*\)/, msg: "Write to the file with new FileWriter(\"buses.txt\")." },
        { re: /new\s+FileReader\s*\(\s*"buses\.txt"\s*\)/, msg: "Read the file back with new FileReader(\"buses.txt\")." },
        { re: /readLine\s*\(/, msg: "Read the lines with readLine()." }],
      solution: `// Everything for files and streams is in the package java.io; the * brings in all of it.
import java.io.*;

public class Main {
    // main starts the program. IOException: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws IOException {
        // Open the file for writing. PrintWriter gives println; the file is closed by itself at the end of the block.
        try (PrintWriter out = new PrintWriter(new FileWriter("buses.txt"))) {
            // out.println writes into the file, not on the screen.
            out.println("8.15 Tambaram");
            // The second line of the file.
            out.println("8.40 Porur");
        }
        // Open the file for reading. BufferedReader gives readLine(); the file is closed by itself at the end.
        try (BufferedReader in = new BufferedReader(new FileReader("buses.txt"))) {
            // Holds one line of the file at a time.
            String line;
            // Read a line into line, and go on as long as there was one. null means the end of the file.
            while ((line = in.readLine()) != null) {
                System.out.println("Bus: " + line);
            }
        }
    }
}`,
    } },
  { q: "Program: Add a line to the log",
    program: {
      kind: "write", id: "t4Water", title: "Add a line to the log",
      task: <><Q>start a new file <code>{"water.txt"}</code> with the line <code>{"Water log"}</code>. Then open it a second time, add one entry typed by the user at the end, and print the whole file.</Q> Ask with <code>{"Entry: "}</code>. The old line must still be there.</>,
      hints: ["The first time: new FileWriter(\"water.txt\") starts an empty file. The second time the old line must stay: which second argument does FileWriter need?",
        "new FileWriter(\"water.txt\", true) appends. Read the entry with sc.nextLine(), write it with out.println(entry), and then read the file line by line."],
      tests: [
        { inputs: ["Monday 6 glasses"], expect: "Entry: Monday 6 glasses\nWater log\nMonday 6 glasses" },
        { inputs: ["Sunday 9 glasses"], expect: "Entry: Sunday 9 glasses\nWater log\nSunday 9 glasses", hidden: true, why: "The entry must come from the user." },
      ],
      requires: [{ re: /new\s+FileWriter\s*\([^()]*,\s*true\s*\)/, msg: "Open the file the second time in append mode: new FileWriter(\"water.txt\", true)." },
        { re: /readLine\s*\(|nextLine\s*\([\s\S]*nextLine\s*\(/, msg: "Print what is really in the file: read it line by line." }],
      solution: `// Everything for files and streams is in the package java.io; the * brings in all of it.
import java.io.*;
import java.util.Scanner;

public class Main {
    // main starts the program. IOException: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Entry: ");
        // nextLine() reads the whole line the user types; it is stored in entry.
        String entry = sc.nextLine();
        // Open the file for writing. PrintWriter gives println; the file is closed by itself at the end of the block.
        try (PrintWriter out = new PrintWriter(new FileWriter("water.txt"))) {
            // The first line of a fresh file.
            out.println("Water log");
        }
        // true: append. The old text stays, and the file is closed by itself at the end.
        try (PrintWriter out = new PrintWriter(new FileWriter("water.txt", true))) {
            // This goes after the line that is already there.
            out.println(entry);
        }
        // Open the file for reading. BufferedReader gives readLine(); the file is closed by itself at the end.
        try (BufferedReader in = new BufferedReader(new FileReader("water.txt"))) {
            // Holds one line of the file at a time.
            String line;
            // Read a line into line, and go on as long as there was one. null means the end of the file.
            while ((line = in.readLine()) != null) {
                System.out.println(line);
            }
        }
    }
}`,
    } },
  { q: "Program: The life of a file",
    program: {
      kind: "write", id: "t4Size", title: "The life of a file",
      task: <><Q>write a word typed by the user to <code>{"word.txt"}</code>, print the size of the file, delete it, and show that it is gone.</Q> Ask with <code>{"Word: "}</code>. Write the word with write(), not println(), so that one letter is one byte. Print <code>{"Size: ..."}</code>, then <code>{"Deleted: ..."}</code>, then <code>{"Still there: ..."}</code>.</>,
      hints: ["Make a File object first: File f = new File(\"word.txt\"); A FileWriter can open f, and w.write(word) writes the word.",
        "Three methods of File give the three answers: f.length(), f.delete() and f.exists(). delete() and exists() give true or false."],
      tests: [
        { inputs: ["Java"], expect: "Word: Java\nSize: 4\nDeleted: true\nStill there: false" },
        { inputs: ["Chennai"], expect: "Word: Chennai\nSize: 7\nDeleted: true\nStill there: false", hidden: true, why: "The size depends on the word." },
        { inputs: ["A"], expect: "Word: A\nSize: 1\nDeleted: true\nStill there: false", hidden: true, why: "One letter is one byte." },
      ],
      requires: [{ re: /new\s+File\s*\(/, msg: "Make a File object for word.txt." },
        { re: /\.\s*length\s*\(\s*\)/, msg: "Ask the file for its size with length()." },
        { re: /\.\s*delete\s*\(\s*\)/, msg: "Delete the file with delete()." },
        { re: /\.\s*exists\s*\(\s*\)/, msg: "Ask with exists() whether the file is still there." }],
      solution: `// Everything for files and streams is in the package java.io; the * brings in all of it.
import java.io.*;
import java.util.Scanner;

public class Main {
    // main starts the program. IOException: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Word: ");
        // nextLine() reads the whole line the user types; it is stored in word.
        String word = sc.nextLine();
        // A File object holds only the name: no file is made yet.
        File f = new File("word.txt");
        // The FileWriter makes the file on the disk.
        try (FileWriter w = new FileWriter(f)) {
            // write() adds no new line: one letter, one byte.
            w.write(word);
        }
        // length() is the size of the file in bytes.
        System.out.println("Size: " + f.length());
        // delete() removes the file and says whether it worked.
        System.out.println("Deleted: " + f.delete());
        // exists() is false now: the file is gone.
        System.out.println("Still there: " + f.exists());
    }
}`,
    } },
  { q: "Program: Open it if you can",
    program: {
      kind: "write", id: "t4Open", title: "Open it if you can",
      task: <><Q>the program makes a file <code>{"menu.txt"}</code> with the line <code>{"Idli and sambar"}</code>. The user types the name of a file to open: print its first line, or a polite message if there is no such file.</Q> Ask with <code>{"Open: "}</code>. For a missing file print, for example, <code>{"No file called food.txt"}</code>.</>,
      hints: ["Opening a missing file for reading throws FileNotFoundException. Put the reading in a try and add a catch for it.",
        "try (BufferedReader in = new BufferedReader(new FileReader(name))) { ... } catch (FileNotFoundException e) { print the message with name in it }"],
      tests: [
        { inputs: ["menu.txt"], expect: "Open: menu.txt\nIdli and sambar" },
        { inputs: ["food.txt"], expect: "Open: food.txt\nNo file called food.txt", hidden: true, why: "There is no food.txt: catch FileNotFoundException." },
        { inputs: ["lunch.txt"], expect: "Open: lunch.txt\nNo file called lunch.txt", hidden: true, why: "The message must show the name that was typed." },
      ],
      requires: [{ re: /catch\s*\(\s*(FileNotFoundException|IOException)\b/, msg: "Catch the exception of a missing file." },
        { re: /new\s+FileReader\s*\(\s*(?!")/, msg: "Open the file whose name the user typed." }],
      solution: `// Everything for files and streams is in the package java.io; the * brings in all of it.
import java.io.*;
import java.util.Scanner;

public class Main {
    // main starts the program. IOException: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws IOException {
        // Open the file for writing. PrintWriter gives println; the file is closed by itself at the end of the block.
        try (PrintWriter out = new PrintWriter(new FileWriter("menu.txt"))) {
            // The only line of menu.txt.
            out.println("Idli and sambar");
        }
        Scanner sc = new Scanner(System.in);
        System.out.print("Open: ");
        // nextLine() reads the whole line the user types; it is stored in name.
        String name = sc.nextLine();
        // name is a variable: Java opens whatever the user typed.
        try (BufferedReader in = new BufferedReader(new FileReader(name))) {
            // The file has one line, so one readLine() is enough.
            System.out.println(in.readLine());
        // Java jumps here when there is no file with that name.
        } catch (FileNotFoundException e) {
            System.out.println("No file called " + name);
        }
    }
}`,
    } },
  { q: "Program: Copy a pen",
    program: {
      kind: "write", id: "t4Pen", title: "Copy a pen",
      task: <><Q>write a class <code>{"Pen"}</code> that can be cloned. Main copies a blue pen and gives the copy another colour; the first pen must stay blue.</Q> Pen has a String <code>{"colour"}</code>, an int <code>{"price"}</code>, a constructor for both, and a method <code>{"copy()"}</code> that returns a clone.</>,
      hints: ["The header is class Pen implements Cloneable. Without Cloneable, super.clone() throws an exception.",
        "Pen copy() throws CloneNotSupportedException { return (Pen) super.clone(); }  The cast is needed because clone() gives an Object."],
      tests: [
        { inputs: ["red"], expect: "New colour: red\nFirst: blue 10\nSecond: red 10" },
        { inputs: ["green"], expect: "New colour: green\nFirst: blue 10\nSecond: green 10", hidden: true, why: "The colour of the copy comes from the user." },
      ],
      requires: [{ re: /class\s+Pen\s+implements\s+Cloneable\b/, msg: "Pen must implement Cloneable." },
        { re: /super\s*\.\s*clone\s*\(\s*\)/, msg: "Make the copy with super.clone()." }],
      starter: `import java.util.Scanner;

// Write the class Pen here.


public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("New colour: ");
        String colour = sc.nextLine();
        Pen first = new Pen("blue", 10);
        Pen second = first.copy();
        second.colour = colour;
        System.out.println("First: " + first.colour + " " + first.price);
        System.out.println("Second: " + second.colour + " " + second.price);
    }
}`,
      solution: `import java.util.Scanner;

// Cloneable is the permission to copy Pen objects.
class Pen implements Cloneable {
    // A field of type String: every object has its own colour.
    String colour;
    // A field of type int: every object has its own price.
    int price;

    // The constructor of Pen: it fills the fields when an object is made.
    Pen(String colour, int price) {
        // this.colour is the field; colour alone is the parameter.
        this.colour = colour;
        // this.price is the field; price alone is the parameter.
        this.price = price;
    }

    // Object's clone() may refuse, so the method declares its exception.
    Pen copy() throws CloneNotSupportedException {
        // clone() gives an Object: the cast says it is a Pen.
        return (Pen) super.clone();
    }
}

public class Main {
    // main starts the program. CloneNotSupportedException: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws CloneNotSupportedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("New colour: ");
        // nextLine() reads the whole line the user types; it is stored in colour.
        String colour = sc.nextLine();
        // The first pen: blue, 10 rupees.
        Pen first = new Pen("blue", 10);
        // A second object with the same colour and price.
        Pen second = first.copy();
        // Only the copy changes.
        second.colour = colour;
        System.out.println("First: " + first.colour + " " + first.price);
        System.out.println("Second: " + second.colour + " " + second.price);
    }
}`,
    } },
  { q: "Program: A name tag for any object",
    program: {
      kind: "write", id: "t4Tag", title: "A name tag for any object",
      task: <><Q>write the method <code>{"tag(Object o)"}</code> in a class <code>{"Tagger"}</code>: for any object it prints the name of its class, the name of the parent class, and how many fields the class declares.</Q> Main sends it a Bus and a Book. Print, for example, <code>{"Bus, child of Vehicle, fields: 2"}</code>. The classes Vehicle, Bus and Book are ready.</>,
      hints: ["Start with Class<?> c = o.getClass(); and then ask c the three questions. getSimpleName() gives a class's name.",
        "The parent is c.getSuperclass(), and its name is c.getSuperclass().getSimpleName(). The number of fields is c.getDeclaredFields().length."],
      tests: [
        { inputs: [], expect: "Bus, child of Vehicle, fields: 2\nBook, child of Object, fields: 1" },
      ],
      requires: [{ re: /class\s+Tagger\b/, msg: "Write the class Tagger." },
        { re: /getClass\s*\(\s*\)/, msg: "Ask the object for its class: o.getClass()." },
        { re: /getSuperclass\s*\(\s*\)/, msg: "Ask the class for its parent: getSuperclass()." },
        { re: /getDeclaredFields\s*\(\s*\)/, msg: "Count the fields with getDeclaredFields()." }],
      starter: `class Vehicle {
    int wheels = 4;
}

class Bus extends Vehicle {
    int seats = 40;
    String route = "21G";
}

class Book {
    String title = "Java";
}

// Write the class Tagger here.


public class Main {
    public static void main(String[] args) {
        Tagger.tag(new Bus());
        Tagger.tag(new Book());
    }
}`,
      solution: `// The class Vehicle.
class Vehicle {
    int wheels = 4;
}

// Bus is a child of Vehicle.
class Bus extends Vehicle {
    int seats = 40;
    // A field of type String with its value.
    String route = "21G";
}

// The class Book.
class Book {
    // A field of type String with its value.
    String title = "Java";
}

// The class Tagger.
class Tagger {
    // Object is the parent of every class, so any object can come in.
    static void tag(Object o) {
        // The Class object knows everything about o's class.
        Class<?> c = o.getClass();
        // getSuperclass() is the class after extends (or Object).
        String parent = c.getSuperclass().getSimpleName();
        // The fields come as an array: its length is their number.
        int fields = c.getDeclaredFields().length;
        System.out.println(c.getSimpleName() + ", child of " + parent + ", fields: " + fields);
    }
}

public class Main {
    public static void main(String[] args) {
        // The same method works for two classes that have nothing in common.
        Tagger.tag(new Bus());
        // Book has no extends, so its parent is Object.
        Tagger.tag(new Book());
    }
}`,
    } },
  { q: "Program: Save a book, bring it back",
    program: {
      kind: "write", id: "t4Save", title: "Save a book, bring it back",
      task: <><Q>write a class <code>{"Book"}</code> whose objects can be saved. Main saves one in <code>{"book.dat"}</code>, reads it back as a new object and prints it.</Q> Book has a String <code>{"title"}</code>, an int <code>{"pages"}</code>, a constructor for both, and a method <code>{"show()"}</code> that prints, for example, <code>{"Wings of Fire, 180 pages"}</code>.</>,
      hints: ["Main is ready. What does writeObject demand from the class of the object it saves?",
        "class Book implements Serializable { ... } Then two fields, a constructor with this.title = title; and this.pages = pages; and void show()."],
      tests: [
        { inputs: ["Wings of Fire","180"], expect: "Title: Wings of Fire\nPages: 180\nWings of Fire, 180 pages" },
        { inputs: ["Java Basics","95"], expect: "Title: Java Basics\nPages: 95\nJava Basics, 95 pages", hidden: true, why: "The title and the pages come from the user." },
      ],
      requires: [{ re: /class\s+Book\s+implements\s+(java\.io\.)?Serializable\b/, msg: "Book must implement Serializable." },
        { re: /writeObject\s*\(/, msg: "Keep the line that saves the book." },
        { re: /readObject\s*\(/, msg: "Keep the line that reads the book back." }],
      starter: `import java.io.*;
import java.util.Scanner;

// Write the class Book here.


public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Title: ");
        String title = sc.nextLine();
        System.out.print("Pages: ");
        int pages = sc.nextInt();
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("book.dat"))) {
            out.writeObject(new Book(title, pages));
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("book.dat"))) {
            Book b = (Book) in.readObject();
            b.show();
        }
    }
}`,
      solution: `// Everything for files and streams is in the package java.io; the * brings in all of it.
import java.io.*;
import java.util.Scanner;

// Serializable is the permission to turn a Book into bytes.
class Book implements Serializable {
    // A field of type String: every object has its own title.
    String title;
    // A field of type int: every object has its own pages.
    int pages;

    // The constructor of Book: it fills the fields when an object is made.
    Book(String title, int pages) {
        // this.title is the field; title alone is the parameter.
        this.title = title;
        // this.pages is the field; pages alone is the parameter.
        this.pages = pages;
    }

    // Prints the book on one line.
    void show() {
        System.out.println(title + ", " + pages + " pages");
    }
}

public class Main {
    // main starts the program. IOException, ClassNotFoundException: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Title: ");
        // nextLine() reads the whole line the user types; it is stored in title.
        String title = sc.nextLine();
        System.out.print("Pages: ");
        int pages = sc.nextInt();
        // An ObjectOutputStream turns an object into bytes; the FileOutputStream puts them in the file.
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("book.dat"))) {
            // One call saves the whole object.
            out.writeObject(new Book(title, pages));
        }
        // The way back: bytes from the file, and an object out of the ObjectInputStream.
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("book.dat"))) {
            // readObject() gives an Object: the cast says it is a Book.
            Book b = (Book) in.readObject();
            // The new object has the same title and pages.
            b.show();
        }
    }
}`,
    } },
  { q: "Program: The PIN that is never saved",
    program: {
      kind: "write", id: "t4Pin", title: "The PIN that is never saved",
      task: <><Q>write a class <code>{"Card"}</code> that can be saved, but whose PIN is left out of the file. After reading it back, the owner is there and the PIN is 0.</Q> Card has a String <code>{"owner"}</code>, an int <code>{"pin"}</code>, and a constructor for both.</>,
      hints: ["Card must implement Serializable. Then one keyword in front of the field keeps the PIN out of the file.",
        "transient int pin;  After reading, a transient field has its default value: 0 for an int."],
      tests: [
        { inputs: ["Meena","4455"], expect: "Owner: Meena\nPIN: 4455\nOwner in the file: Meena\nPIN in the file: 0" },
        { inputs: ["Arun","7071"], expect: "Owner: Arun\nPIN: 7071\nOwner in the file: Arun\nPIN in the file: 0", hidden: true, why: "The owner must be saved, the PIN must not." },
      ],
      requires: [{ re: /class\s+Card\s+implements\s+(java\.io\.)?Serializable\b/, msg: "Card must implement Serializable." },
        { re: /\btransient\b[^;=]*\bpin\s*;/, msg: "Keep the PIN out of the file: mark the field transient." }],
      starter: `import java.io.*;
import java.util.Scanner;

// Write the class Card here.


public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Owner: ");
        String owner = sc.nextLine();
        System.out.print("PIN: ");
        int pin = sc.nextInt();
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("card.dat"))) {
            out.writeObject(new Card(owner, pin));
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("card.dat"))) {
            Card c = (Card) in.readObject();
            System.out.println("Owner in the file: " + c.owner);
            System.out.println("PIN in the file: " + c.pin);
        }
    }
}`,
      solution: `// Everything for files and streams is in the package java.io; the * brings in all of it.
import java.io.*;
import java.util.Scanner;

// Serializable: cards may be saved.
class Card implements Serializable {
    // A field of type String: every object has its own owner.
    String owner;
    // transient: writeObject leaves this field out.
    transient int pin;

    // The constructor of Card: it fills the fields when an object is made.
    Card(String owner, int pin) {
        // this.owner is the field; owner alone is the parameter.
        this.owner = owner;
        // this.pin is the field; pin alone is the parameter.
        this.pin = pin;
    }
}

public class Main {
    // main starts the program. IOException, ClassNotFoundException: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Owner: ");
        // nextLine() reads the whole line the user types; it is stored in owner.
        String owner = sc.nextLine();
        System.out.print("PIN: ");
        int pin = sc.nextInt();
        // An ObjectOutputStream turns an object into bytes; the FileOutputStream puts them in the file.
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("card.dat"))) {
            // Saves the owner, but not the PIN.
            out.writeObject(new Card(owner, pin));
        }
        // The way back: bytes from the file, and an object out of the ObjectInputStream.
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("card.dat"))) {
            // A new Card object, made from the bytes in the file.
            Card c = (Card) in.readObject();
            System.out.println("Owner in the file: " + c.owner);
            System.out.println("PIN in the file: " + c.pin);
        }
    }
}`,
    } },
  { q: "Program: A rack for one kind of thing",
    program: {
      kind: "write", id: "t4Rack", title: "A rack for one kind of thing",
      task: <><Q>write a generic class <code>{"Rack<T>"}</code> that keeps things of one type in a list. Main uses one rack for names and one for marks.</Q> Rack has a method <code>{"add(T item)"}</code>, a method <code>{"first()"}</code> that returns the first item, and a method <code>{"count()"}</code> that returns how many there are.</>,
      hints: ["The type parameter comes after the class name: class Rack<T>. Inside, T is used like a type: ArrayList<T> items = new ArrayList<>();",
        "void add(T item) { items.add(item); }   T first() { return items.get(0); }   int count() { return items.size(); }"],
      tests: [
        { inputs: ["Asha","Ravi"], expect: "Name 1: Asha\nName 2: Ravi\n2 names, first Asha\n1 mark, plus 5 is 95" },
        { inputs: ["Zara","Bala"], expect: "Name 1: Zara\nName 2: Bala\n2 names, first Zara\n1 mark, plus 5 is 95", hidden: true, why: "The names come from the user." },
      ],
      requires: [{ re: /class\s+Rack\s*<\s*[A-Z]\w*\s*>/, msg: "Give Rack a type parameter: class Rack<T>." },
        { re: /ArrayList\s*<\s*[A-Z]\w*\s*>/, msg: "Keep the items in an ArrayList<T>." }],
      starter: `import java.util.ArrayList;
import java.util.Scanner;

// Write the class Rack here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Rack<String> names = new Rack<>();
        System.out.print("Name 1: ");
        names.add(sc.nextLine());
        System.out.print("Name 2: ");
        names.add(sc.nextLine());
        Rack<Integer> marks = new Rack<>();
        marks.add(90);
        System.out.println(names.count() + " names, first " + names.first());
        int next = marks.first() + 5;
        System.out.println(marks.count() + " mark, plus 5 is " + next);
    }
}`,
      solution: `// ArrayList is in the package java.util.
import java.util.ArrayList;
import java.util.Scanner;

// T stands for a type that is chosen when a Rack is made.
class Rack<T> {
    // A list that holds only items of type T.
    ArrayList<T> items = new ArrayList<>();

    // The compiler lets in only a T.
    void add(T item) {
        // Put the item at the end of the list.
        items.add(item);
    }

    // The return type is T, so the caller needs no cast.
    T first() {
        // The first item has the number 0.
        return items.get(0);
    }

    // How many items are in the rack?
    int count() {
        // size() is the number of items in a list.
        return items.size();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Here T is String.
        Rack<String> names = new Rack<>();
        System.out.print("Name 1: ");
        // Read a name and put it in the rack.
        names.add(sc.nextLine());
        System.out.print("Name 2: ");
        // The same for the second name.
        names.add(sc.nextLine());
        // Here T is Integer: the same class, another type.
        Rack<Integer> marks = new Rack<>();
        // An int goes in; Java boxes it as an Integer.
        marks.add(90);
        System.out.println(names.count() + " names, first " + names.first());
        // No cast: first() gives an Integer here.
        int next = marks.first() + 5;
        System.out.println(marks.count() + " mark, plus 5 is " + next);
    }
}`,
    } },
  { q: "Program: How many times?",
    program: {
      kind: "write", id: "t4Count", title: "How many times?",
      task: <><Q>write one generic method <code>{"count"}</code> in a class <code>{"Tool"}</code>: it counts how many times an item is in an array of any type.</Q> Main calls it for an array of colours and for an array of numbers. Compare two items with <code>{"equals"}</code>, not with <code>{"=="}</code>.</>,
      hints: ["<T> stands before the return type: static <T> int count(T[] items, T wanted)",
        "Start with int n = 0; and go through the array with for (T x : items). If x.equals(wanted), add 1 to n. At the end return n."],
      tests: [
        { inputs: ["red"], expect: "Colour: red\nred shirts: 3\nMarks of 40: 2" },
        { inputs: ["blue"], expect: "Colour: blue\nblue shirts: 1\nMarks of 40: 2", hidden: true, why: "Another colour gives another count." },
        { inputs: ["pink"], expect: "Colour: pink\npink shirts: 0\nMarks of 40: 2", hidden: true, why: "A colour that is not there gives 0." },
      ],
      requires: [{ re: /<\s*[A-Z]\w*\s*>\s*int\s+count\s*\(/, msg: "Make count a generic method: static <T> int count(T[] items, T wanted)." },
        { re: /\.\s*equals\s*\(/, msg: "Compare the items with equals." }],
      starter: `import java.util.Scanner;

// Write the class Tool here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Colour: ");
        String colour = sc.nextLine();
        String[] shirts = {"red", "blue", "red", "green", "red"};
        Integer[] marks = {40, 75, 40, 90};
        System.out.println(colour + " shirts: " + Tool.count(shirts, colour));
        System.out.println("Marks of 40: " + Tool.count(marks, 40));
    }
}`,
      solution: `import java.util.Scanner;

// A class for the method, so that main can call Tool.count(...).
class Tool {
    // <T> before the return type: T is found from the arguments.
    static <T> int count(T[] items, T wanted) {
        int n = 0;
        // Look at every item, whatever its type is.
        for (T x : items) {
            // equals compares the contents of two objects.
            if (x.equals(wanted)) n++;
        }
        // The number of matches goes back to the caller.
        return n;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Colour: ");
        // nextLine() reads the whole line the user types; it is stored in colour.
        String colour = sc.nextLine();
        // An array of Strings: here T will be String.
        String[] shirts = {"red", "blue", "red", "green", "red"};
        // Integer, not int: T must be a class.
        Integer[] marks = {40, 75, 40, 90};
        System.out.println(colour + " shirts: " + Tool.count(shirts, colour));
        System.out.println("Marks of 40: " + Tool.count(marks, 40));
    }
}`,
    } },
];

export default function UnitT4A_1(props) {
  return (
    <AssignmentShell {...props} unitId="UnitT4A_1" crumb="UNIT IV › ASSIGNMENT 1" title="Assignment 1: Java Syntax"
      about="Syllabus Unit IV: files, cloning, reflection, serialization and generics. Choose the right Java, then write ten short programs, one new tool in each."
      minutes={60} quiz={quiz} />
  );
}

// For selfTest (every model program passes) and the answer-key check.
export const QUESTIONS = quiz;
export const EXERCISES = Object.fromEntries(quiz.filter((x) => x.program).map((x) => [x.program.id, x.program]));
