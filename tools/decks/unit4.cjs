// Unit IV deck: Java advanced features (sessions 32 to 37), for other teachers. The programs follow src/lessons/Unit12_*.
// Build: see build.cjs. Check the programs: node tools/decks/run-programs.cjs unit4   (run it from an empty folder: they write files)
const { parts } = require("./kit.cjs");

const ADDRESS = `class Address implements Cloneable {
    String city;

    Address(String city) { this.city = city; }

    Address copy() throws CloneNotSupportedException {
        return (Address) super.clone();
    }
}
`;

const P = {
  diary: { out: "Saved\nRead: Monday: learnt files\nRead: Tuesday: bus was late", src: `import java.io.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("diary.txt"))) {   //!
            out.println("Monday: learnt files");
            out.println("Tuesday: bus was late");
        }                                                    // the file is closed here
        System.out.println("Saved");

        try (Scanner in = new Scanner(new File("diary.txt"))) {                  //!
            while (in.hasNextLine()) {
                System.out.println("Read: " + in.nextLine());
            }
        }
    }
}` },
  lost: { out: "Payments in the file: 0", src: `import java.io.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        PrintWriter out = new PrintWriter(new FileWriter("fees.txt"));
        out.println("Asha paid 5000");
        out.println("Ravi paid 4500");

        int count = 0;
        Scanner in = new Scanner(new File("fees.txt"));
        while (in.hasNextLine()) {
            in.nextLine();
            count++;
        }
        in.close();
        System.out.println("Payments in the file: " + count);
    }
}` },
  lostFixed: { out: "Payments in the file: 2", src: `import java.io.*;
import java.util.Scanner;
public class Main {
    public static void main(String[] args) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("fees2.txt"))) {
            out.println("Asha paid 5000");
            out.println("Ravi paid 4500");
        }
        int count = 0;
        Scanner in = new Scanner(new File("fees2.txt"));
        while (in.hasNextLine()) { in.nextLine(); count++; }
        in.close();
        System.out.println("Payments in the file: " + count);
    }
}` },
  visitors: { out: "Asha\nRavi\nMeena", src: `import java.io.*;
import java.util.Scanner;

public class Main {
    static void visit(String name) throws IOException {
        try (PrintWriter out = new PrintWriter(
                new FileWriter("visitors.txt", true))) {   //!
            out.println(name);
        }
    }

    public static void main(String[] args) throws IOException {
        new File("visitors.txt").delete();     // start with no file
        visit("Asha");
        visit("Ravi");
        visit("Meena");
        try (Scanner in = new Scanner(new File("visitors.txt"))) {
            while (in.hasNextLine()) System.out.println(in.nextLine());
        }
    }
}` },
  report: { out: "Students: 3\nAverage: 85.0\nTopper: Asha", src: `import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        try (FileWriter w = new FileWriter("marks.txt")) {
            w.write("Asha,91\\nRavi,78\\nMeena,86\\n");
        }
        int total = 0, count = 0, best = -1;
        String topper = "";
        try (BufferedReader in = new BufferedReader(
                new FileReader("marks.txt"))) {
            String line;
            while ((line = in.readLine()) != null) {      //!
                String[] part = line.split(",");          //!
                int mark = Integer.parseInt(part[1]);     //!
                total = total + mark;
                count++;
                if (mark > best) {
                    best = mark;
                    topper = part[0];
                }
            }
        }
        System.out.println("Students: " + count);
        System.out.println("Average: " + (double) total / count);
        System.out.println("Topper: " + topper);
    }
}` },
  life: { out: "false\ntrue 5\n7\ntrue\nfalse", src: `import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        File f = new File("temp.txt");
        f.delete();
        System.out.println(f.exists());
        try (FileWriter w = new FileWriter(f)) {
            w.write("Hello");
        }
        System.out.println(f.exists() + " " + f.length());
        try (FileWriter w = new FileWriter(f, true)) {
            w.write("!!");
        }
        System.out.println(f.length());
        System.out.println(f.delete());
        System.out.println(f.delete());
    }
}` },
  bytes: { out: "J a v a <- characters\n74 97 118 97 <- bytes", src: `import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        try (FileWriter w = new FileWriter("word.txt")) {
            w.write("Java");
        }
        int x;
        try (FileReader r = new FileReader("word.txt")) {              //!
            while ((x = r.read()) != -1) System.out.print((char) x + " ");
        }
        System.out.println("<- characters");
        try (FileInputStream in = new FileInputStream("word.txt")) {   //!
            while ((x = in.read()) != -1) System.out.print(x + " ");
        }
        System.out.println("<- bytes");
    }
}` },
  marks: { out: "Original [50, 84]\nShallow  [50, 84]\nDeep     [91, 84]", src: `import java.util.Arrays;

class Student implements Cloneable {                   //!
    String name;
    int[] marks;

    Student(String name, int[] marks) {
        this.name = name;
        this.marks = marks;
    }

    Student shallowClone() throws CloneNotSupportedException {
        return (Student) super.clone();                //!
    }

    Student deepClone() throws CloneNotSupportedException {
        Student copy = (Student) super.clone();
        copy.marks = marks.clone();                    //!
        return copy;
    }
}
//---
public class Main {
    static void show(String label, Student s) {
        System.out.println(label + Arrays.toString(s.marks));
    }

    public static void main(String[] args)
            throws CloneNotSupportedException {
        Student asha = new Student("Asha", new int[] {91, 84});
        Student shallow = asha.shallowClone();
        Student deep = asha.deepClone();
        asha.marks[0] = 50;                            //!
        show("Original ", asha);
        show("Shallow  ", shallow);
        show("Deep     ", deep);
    }
}` },
  city: { out: "Asha Chennai\nAsha Chennai\nfalse", src: `${ADDRESS}
class Student implements Cloneable {
    String name;
    Address home;

    Student(String name, Address home) {
        this.name = name;
        this.home = home;
    }

    Student copy() throws CloneNotSupportedException {
        return (Student) super.clone();
    }
}
//---
public class Main {
    public static void main(String[] args) throws Exception {
        Student a = new Student("Asha", new Address("Trichy"));
        Student b = a.copy();
        b.name = "Ravi";
        b.home.city = "Chennai";
        System.out.println(a.name + " " + a.home.city);
        b.home = a.home.copy();
        b.home.city = "Madurai";
        System.out.println(a.name + " " + a.home.city);
        System.out.println(a == b);
    }
}` },
  order: { out: "First order goes to Delhi\nGift goes to Delhi", src: `${ADDRESS}
class Order implements Cloneable {
    String item;
    Address to;
    Order(String item, Address to) { this.item = item; this.to = to; }
    Order orderAgain() throws CloneNotSupportedException {
        Order again = (Order) super.clone();
        return again;
    }
}
public class Main {
    public static void main(String[] args) throws Exception {
        Order first = new Order("Saree", new Address("Trichy"));
        Order gift = first.orderAgain();
        gift.to.city = "Delhi";
        System.out.println("First order goes to " + first.to.city);
        System.out.println("Gift goes to " + gift.to.city);
    }
}` },
  orderFixed: { out: "First order goes to Trichy\nGift goes to Delhi", src: `${ADDRESS}
class Order implements Cloneable {
    String item;
    Address to;
    Order(String item, Address to) { this.item = item; this.to = to; }
    Order orderAgain() throws CloneNotSupportedException {
        Order again = (Order) super.clone();
        again.to = to.copy();
        return again;
    }
}
public class Main {
    public static void main(String[] args) throws Exception {
        Order first = new Order("Saree", new Address("Trichy"));
        Order gift = first.orderAgain();
        gift.to.city = "Delhi";
        System.out.println("First order goes to " + first.to.city);
        System.out.println("Gift goes to " + gift.to.city);
    }
}` },
  notCloneable: { crash: "CloneNotSupportedException", src: `class Pen {
    Pen copy() throws CloneNotSupportedException { return (Pen) super.clone(); }
}
public class Main {
    public static void main(String[] args) throws Exception { new Pen().copy(); }
}` },
  threeWays: { out: "true true Student", src: `class Student { }
public class Main {
    public static void main(String[] args) throws Exception {
        Student s = new Student();
        Class<?> a = Student.class;
        Class<?> b = s.getClass();
        Class<?> c = Class.forName("Student");
        System.out.println((a == b) + " " + (b == c) + " " + c.getName());
    }
}` },
  xray: { out: "Class: Student\nParent: Object\nField: String name\nField: int marks\nAsha has 91", src: `import java.lang.reflect.*;

class Student {
    private String name = "Asha";
    private int marks = 91;

    public void show() {
        System.out.println(name + " has " + marks);
    }
}
//---
public class Main {
    public static void main(String[] args) throws Exception {
        Student s = new Student();
        Class<?> c = s.getClass();                          //!
        System.out.println("Class: " + c.getSimpleName());
        System.out.println("Parent: "
            + c.getSuperclass().getSimpleName());
        for (Field f : c.getDeclaredFields()) {             //!
            System.out.println("Field: "
                + f.getType().getSimpleName() + " " + f.getName());
        }
        Method m = c.getMethod("show");                     //!
        m.invoke(s);                                        //!
    }
}` },
  who: { out: "Dog\nAnimal\nfalse\ntrue\n1", src: `class Animal {
    void speak() { System.out.println("..."); }
}

class Dog extends Animal {
    void speak() { System.out.println("Bow"); }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        Class<?> c = a.getClass();
        System.out.println(c.getSimpleName());
        System.out.println(c.getSuperclass().getSimpleName());
        System.out.println(c == Animal.class);
        System.out.println(c == Dog.class);
        System.out.println(c.getDeclaredMethods().length);
    }
}` },
  pinShut: { crash: "IllegalAccessException", src: `import java.lang.reflect.Field;
class Locker { private int pin = 4321; }
public class Main {
    public static void main(String[] args) throws Exception {
        Field f = Locker.class.getDeclaredField("pin");
        System.out.println(f.get(new Locker()));
    }
}` },
  pinOpen: { out: "4321", src: `import java.lang.reflect.Field;
class Locker { private int pin = 4321; }
public class Main {
    public static void main(String[] args) throws Exception {
        Locker locker = new Locker();
        Field f = Locker.class.getDeclaredField("pin");
        f.setAccessible(true);
        System.out.println(f.get(locker));
    }
}` },
  remote: { out: "Playing the song\nNo button called jump", src: `import java.lang.reflect.*;

class Remote {
    public void play() { System.out.println("Playing the song"); }
    public void stop() { System.out.println("Stopped"); }
}

public class Main {
    static void press(Remote r, String button) throws Exception {
        try {
            Method m = r.getClass().getMethod(button);    //!
            m.invoke(r);                                  //!
        } catch (NoSuchMethodException e) {
            System.out.println("No button called " + button);
        }
    }

    public static void main(String[] args) throws Exception {
        Remote r = new Remote();
        press(r, "play");
        press(r, "jump");
    }
}` },
  game: { out: "Asha, level 7, password tiger\nGame saved\nAsha, level 7, password null", src: `import java.io.*;

class Player implements Serializable {               //!
    private static final long serialVersionUID = 1L;
    String name;
    int level;
    transient String password;                       //!

    Player(String name, int level, String password) {
        this.name = name;
        this.level = level;
        this.password = password;
    }

    void show() {
        System.out.println(name + ", level " + level
            + ", password " + password);
    }
}
//---
public class Main {
    public static void main(String[] args) throws Exception {
        Player p = new Player("Asha", 7, "tiger");
        p.show();
        try (ObjectOutputStream out = new ObjectOutputStream(
                new FileOutputStream("game.dat"))) {
            out.writeObject(p);                      //!
        }
        System.out.println("Game saved");
        try (ObjectInputStream in = new ObjectInputStream(
                new FileInputStream("game.dat"))) {
            Player q = (Player) in.readObject();     //!
            q.show();
        }
    }
}` },
  ticket: { out: "Ticket made\n12 0\nfalse\n1", src: `import java.io.*;

class Ticket implements Serializable {
    static int sold = 0;
    int seat;
    transient int price;

    Ticket(int seat, int price) {
        this.seat = seat;
        this.price = price;
        sold++;
        System.out.println("Ticket made");
    }
}
//---
public class Main {
    public static void main(String[] args) throws Exception {
        Ticket t = new Ticket(12, 150);
        try (ObjectOutputStream out = new ObjectOutputStream(
                new FileOutputStream("ticket.dat"))) {
            out.writeObject(t);
        }
        try (ObjectInputStream in = new ObjectInputStream(
                new FileInputStream("ticket.dat"))) {
            Ticket u = (Ticket) in.readObject();
            System.out.println(u.seat + " " + u.price);
            System.out.println(t == u);
            System.out.println(Ticket.sold);
        }
    }
}` },
  pet: { crash: "java.io.NotSerializableException: Collar", src: `import java.io.*;
class Collar {
    String colour = "red";
}
class Pet implements Serializable {
    String name = "Mani";
    Collar collar = new Collar();
}
public class Main {
    public static void main(String[] args) throws Exception {
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("pet.dat"))) {
            out.writeObject(new Pet());
        }
    }
}` },
  petFixed: { out: "Mani wears a red collar", src: `import java.io.*;
class Collar implements Serializable {
    String colour = "red";
}
class Pet implements Serializable {
    String name = "Mani";
    Collar collar = new Collar();
}
public class Main {
    public static void main(String[] args) throws Exception {
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("pet2.dat"))) {
            out.writeObject(new Pet());
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("pet2.dat"))) {
            Pet q = (Pet) in.readObject();
            System.out.println(q.name + " wears a " + q.collar.colour + " collar");
        }
    }
}` },
  roster: { out: "Asha 91\nRavi 78\nMeena 86", src: `import java.io.*;
import java.util.ArrayList;

class Student implements Serializable {
    String name;
    int mark;

    Student(String name, int mark) {
        this.name = name;
        this.mark = mark;
    }
}
//---
public class Main {
    static void save(ArrayList<Student> list) throws IOException {
        try (ObjectOutputStream out = new ObjectOutputStream(
                new FileOutputStream("class.dat"))) {
            out.writeObject(list);                          //!
        }
    }

    @SuppressWarnings("unchecked")
    static ArrayList<Student> load() throws Exception {
        try (ObjectInputStream in = new ObjectInputStream(
                new FileInputStream("class.dat"))) {
            return (ArrayList<Student>) in.readObject();    //!
        }
    }
//---
    public static void main(String[] args) throws Exception {
        ArrayList<Student> list = new ArrayList<>();
        list.add(new Student("Asha", 91));
        list.add(new Student("Ravi", 78));
        list.add(new Student("Meena", 86));
        save(list);
        list = null;
        list = load();
        for (Student s : list)
            System.out.println(s.name + " " + s.mark);
    }
}` },
  raw: { crash: "ClassCastException", src: `import java.util.ArrayList;
public class Main {
    public static void main(String[] args) {
        ArrayList prices = new ArrayList();
        prices.add(120);
        prices.add("80");
        int total = 0;
        for (Object p : prices) {
            total = total + (Integer) p;
        }
        System.out.println("Total: " + total);
    }
}` },
  rawChecked: { error: "is not applicable for the arguments (String)", src: `import java.util.ArrayList;
public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> prices = new ArrayList<>();
        prices.add(120);
        prices.add("80");
    }
}` },
  rawFixed: { out: "Total: 200", src: `import java.util.ArrayList;
public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> prices = new ArrayList<>();
        prices.add(120);
        prices.add(80);
        int total = 0;
        for (int p : prices) {
            total = total + p;
        }
        System.out.println("Total: " + total);
    }
}` },
  box: { out: "4\n95", src: `class Box<T> {              //!
    private T item;         //!

    void put(T item) {
        this.item = item;
    }

    T get() {
        return item;
    }
}
//---
public class Main {
    public static void main(String[] args) {
        Box<String> name = new Box<>();     //!
        name.put("Asha");
        System.out.println(name.get().length());

        Box<Integer> mark = new Box<>();    //!
        mark.put(91);
        System.out.println(mark.get() + 4);
    }
}` },
  pair: { out: "Asha gets 96\n12 is WINDOW\npen ink\n4 9 2", src: `class Pair<K, V> {                      //!
    private K key;
    private V value;

    Pair(K key, V value) {
        this.key = key;
        this.value = value;
    }

    K getKey() { return key; }
    V getValue() { return value; }
}
//---
public class Main {
    static <T> void printAll(T[] items) {                      //!
        String line = "";
        for (T x : items) line = line + x + " ";
        System.out.println(line.trim());
    }

    public static void main(String[] args) {
        Pair<String, Integer> mark = new Pair<>("Asha", 91);
        Pair<Integer, String> seat = new Pair<>(12, "Window");
        int more = mark.getValue() + 5;
        System.out.println(mark.getKey() + " gets " + more);
        System.out.println(seat.getKey() + " is "
            + seat.getValue().toUpperCase());
        printAll(new String[] {"pen", "ink"});
        printAll(new Integer[] {4, 9, 2});
    }
}` },
  largest: { out: "91\nRavi\n1.7", src: `public class Main {
    static <T extends Comparable<T>> T largest(T[] items) {   //!
        T best = items[0];
        for (T x : items) {
            if (x.compareTo(best) > 0) {                      //!
                best = x;
            }
        }
        return best;
    }

    public static void main(String[] args) {
        Integer[] marks = {78, 91, 86};
        String[] names = {"Ravi", "Asha", "Meena"};
        Double[] heights = {1.52, 1.7, 1.61};
        System.out.println(largest(marks));
        System.out.println(largest(names));
        System.out.println(largest(heights));
    }
}` },
  unbounded: { error: "compareTo(T) is undefined for the type T", src: `public class Main {
    static <T> boolean bigger(T a, T b) {
        return a.compareTo(b) > 0;
    }
}` },
  wild: { out: "3 items: [78, 91, 80.5]\nTotal = 249.5", src: `import java.util.*;

public class Main {
    static void show(List<?> list) {                         //!
        System.out.println(list.size() + " items: " + list);
    }

    static double total(List<? extends Number> list) {       //!
        double sum = 0;
        for (Number n : list) sum = sum + n.doubleValue();
        return sum;
    }

    static void addMarks(List<? super Integer> list) {       //!
        list.add(78);
        list.add(91);
    }

    public static void main(String[] args) {
        List<Number> marks = new ArrayList<>();
        addMarks(marks);
        marks.add(80.5);
        show(marks);
        System.out.println("Total = " + total(marks));
    }
}` },
  swap: { out: "Ravi Asha\n10 5\ntrue", src: `class Twins<T> {
    T a, b;

    Twins(T a, T b) {
        this.a = a;
        this.b = b;
    }

    void swap() {
        T old = a;
        a = b;
        b = old;
    }
}
//---
public class Main {
    public static void main(String[] args) {
        Twins<String> n = new Twins<>("Asha", "Ravi");
        n.swap();
        System.out.println(n.a + " " + n.b);

        Twins<Integer> m = new Twins<>(5, 10);
        m.swap();
        System.out.println(m.a + " " + m.b);

        System.out.println(n.getClass() == m.getClass());
    }
}` },
  register: { out: "Loaded 2 of class Student\nBefore Ravi: 147\nAfter Ravi: 153\nReport: Asha: 175\nReport: Ravi: 153", src: `import java.io.*;
import java.util.ArrayList;

class Student implements Serializable, Cloneable {     //!
    String name;
    int[] marks;

    Student(String name, int[] marks) {
        this.name = name;
        this.marks = marks;
    }

    Student deepClone() throws CloneNotSupportedException {
        Student copy = (Student) super.clone();
        copy.marks = marks.clone();
        return copy;
    }

    public String toString() {
        int total = 0;
        for (int m : marks) total = total + m;
        return name + ": " + total;
    }
}
//---
class Store<T extends Serializable> {                  //!
    private String file;

    Store(String file) { this.file = file; }

    void save(ArrayList<T> items) throws IOException {
        try (ObjectOutputStream out = new ObjectOutputStream(
                new FileOutputStream(file))) {
            out.writeObject(items);
        }
    }

    @SuppressWarnings("unchecked")
    ArrayList<T> load() throws Exception {
        try (ObjectInputStream in = new ObjectInputStream(
                new FileInputStream(file))) {
            return (ArrayList<T>) in.readObject();
        }
    }
}
//---
public class Main {
    public static void main(String[] args) throws Exception {
        ArrayList<Student> list = new ArrayList<>();
        list.add(new Student("Asha", new int[] {91, 84}));
        list.add(new Student("Ravi", new int[] {78, 69}));
        Store<Student> store = new Store<>("register.dat");
        store.save(list);                                    // 1 serialization

        ArrayList<Student> again = store.load();
        Student ravi = again.get(1);
        System.out.println("Loaded " + again.size() + " of class "
            + ravi.getClass().getSimpleName());              // 2 reflection
        Student before = ravi.deepClone();                   // 3 deep cloning
        ravi.marks[1] = 75;
        System.out.println("Before " + before);
        System.out.println("After " + ravi);
        store.save(again);

        try (PrintWriter out = new PrintWriter(new FileWriter("report.txt"))) {
            for (Student s : store.load()) out.println(s);   // 4 a text file
        }
        try (BufferedReader in = new BufferedReader(new FileReader("report.txt"))) {
            String line;
            while ((line = in.readLine()) != null) System.out.println("Report: " + line);
        }
    }
}` },
};

function build(kit) {
  const { C, slide, titleSlide } = kit;
  const m = (t) => ({ text: t, mono: true });
  const DG = "2F7D55", DR = "B23B2C";
  let s;

  titleSlide({ unit: "UNIT IV", title: "Java Advanced Features",
    info: "Object Oriented Programming with Java (CSE23CT105)  •  Sessions 32 to 37  •  CO4",
    topics: "File handling, shallow and deep cloning, reflection, serialization, generics",
    chips: ["WITH SPEAKER NOTES", "CONCEPTS + CODE + ACTIVITIES"],
    code: "out.writeObject(s);\n\nBox<String> b =\n  new Box<>();\n\n// saved, and safe",
    notes: `Purpose: this deck is for teachers taking syllabus Unit IV (sessions 32 to 37 of the course plan). The same few example classes (Student, Address, Player, Box, the class register) run through the unit, so students meet familiar code from session to session.

How each topic is built: a real-life analogy, a code slide, and a predict-the-output or activity slide (activities come from the course plan's teaching notes). The notes give the answers, the board work and a hands-on lab task.

Course outcome: CO4.` });

  s = slide({ title: "Unit IV roadmap: sessions 32 to 37", tag: "START HERE", notes:
`The syllabus line for Unit IV: File Handling, Shallow vs Deep Cloning, Reflection, Serialization, Generics.

Suggested pacing: about 5 to 7 slides per 50-minute session, leaving 15 minutes for the hands-on tasks. File handling has two sessions (32 and 33); every other topic has one.

The thread that joins the topics: what happens to an object's data? Keep it in a file, copy it, look inside it, save the whole object, and let the compiler check its type. The capstone in session 37 uses all five in one program.` });
  [[1, "File handling: write and read", "S32", "Data that is still there tomorrow", C.blue], [2, "File handling: append, records, streams", "S33", "Add to a file; turn lines into marks", C.blue], [3, "Shallow vs deep cloning", "S34", "Is it really a separate copy?", C.purple], [4, "Reflection", "S35", "A program that looks at its own classes", C.coral], [5, "Serialization", "S36", "Save a whole object in one line", "1B8D99"], [6, "Generics", "S37", "One class, any type, checked by the compiler", C.green], ["★", "Capstone: the register that remembers", "S37", "All five ideas in one program", C.yellow]].forEach(([n, t, w, d, c], i) => {
    const y = 1.3 + i * 0.7;
    s.card(0.6, y, 12.15, 0.6); s.num(0.78, y + 0.1, n, c);
    s.text(1.4, y + 0.15, 5.1, 0.32, t, { fontSize: 15, bold: true, color: C.navy });
    s.text(6.5, y + 0.16, 5.1, 0.3, d, { fontSize: 14 });
    s.text(11.65, y + 0.17, 0.9, 0.28, w, { fontSize: 12, bold: true, color: C.grey, align: "right" });
  });
  s.text(0.6, 6.4, 12.1, 0.35, "One question runs through the unit: what can we do with an object's data once the object is made?", { fontSize: 14, italic: true, color: C.grey });

  s = slide({ title: "Recap from Unit III: what we build on", tag: "RECAP", notes:
`Ask (3 min): 'Which exceptions must be caught or declared?' (the checked ones). 'When does a finally block run?' (always). 'What does an interface do?' (a class promises to have certain methods).

Each card returns in this unit. IOException is checked, so every file program needs a catch or throws. try-with-resources is a try that closes the file for you. Cloneable and Serializable are interfaces with nothing to write: they only give permission.` });
  [["CHECKED EXCEPTIONS", C.coral, "The compiler insists: catch it, or declare it with throws.", "File work throws IOException.", "throws IOException", "S32"],
   ["TRY AND FINALLY", C.green, "finally runs whether or not something went wrong.", "try ( ... ) closes the file by itself.", "try (FileWriter w = ...) { }", "S32"],
   ["INTERFACES", C.purple, "A class signs a contract with implements.", "Cloneable and Serializable: no methods, only permission.", "implements Serializable", "S34, S36"]].forEach(([h, c, a, b, code, w], i) => {
    const y = 1.3 + i * 1.6; s.card(0.6, y, 12.15, 1.45); s.head(0.85, y + 0.2, 2.5, h, c);
    s.text(0.85, y + 0.75, 2.5, 0.4, "Used in " + w, { fontSize: 12, color: C.grey, align: "center" });
    s.text(3.65, y + 0.2, 4.4, 0.55, a, { fontSize: 14 }); s.text(3.65, y + 0.8, 4.4, 0.55, "→ " + b, { fontSize: 14, bold: true, color: c === C.coral ? DR : c });
    s.code(8.3, y + 0.42, 4.2, code, { size: 13 });
  });
  s.key(6.25, "Three old friends, three new jobs.");

  // ======== S32
  s = slide({ title: "Why files? Variables forget", tag: "S32  •  FILE HANDLING", notes:
`Ask first: 'Your marks program ran yesterday. Run it again today. Where are yesterday's marks?' Gone. Variables and objects live in memory, and memory is cleared when the program ends.

Analogy: a whiteboard and a notebook. The board is quick, but it is wiped after the class. The notebook is there tomorrow, and somebody else can read it.

Definition for the notebook: file handling is creating, writing, reading, updating and deleting files from a program. Data kept in a file is called persistent data.

Ask for real files students use every day: a photo, a song, a phone's contact list, a game's saved level.` });
  s.lead("The program ended. Where did the marks go?");
  s.card(0.6, 1.8, 5.95, 3.95); s.head(0.85, 2.0, 5.45, "MEMORY: A WHITEBOARD", C.coral);
  s.code(0.85, 2.5, 5.45, `int[] marks = {91, 78, 86};
// program ends: all gone`);
  s.bullets(0.85, 3.45, 5.45, 2.1, ["Variables and objects live here.", "Very fast.", "Wiped when the program ends.", "Only this program can see it."], { color: C.coral, size: 15 });
  s.card(6.8, 1.8, 5.95, 3.95); s.head(7.05, 2.0, 5.45, "A FILE: A NOTEBOOK", C.green);
  s.code(7.05, 2.5, 5.45, `marks.txt      Asha,91
               Ravi,78`);
  s.bullets(7.05, 3.45, 5.45, 2.1, ["Kept on the disk.", "Slower than memory.", "Still there tomorrow.", "Other programs, and people, can read it."], { color: C.green, size: 15 });
  s.key(5.95, "Persistent data: data that stays after the program ends.");
  s.sub(6.4, "File handling: creating, writing, reading, updating and deleting files from a program.");

  s = slide({ title: "Streams: data flows one way, in order", tag: "S32  •  CONCEPT", notes:
`Analogy: a water pipe. Water flows one way and in order, and the tap must be closed at the end.

Draw the program in the middle: an input stream brings data in, an output stream takes data out. 'In' and 'out' are always seen from the program.

Two families in java.io. Character streams (Reader and Writer) carry text. Byte streams (InputStream and OutputStream) carry raw bytes: photos, songs, saved objects. Session 33 compares them with a program.

Board work: students copy the tree. It is worth marks in the long answer on streams.

Definition: a stream is a flow of data between a program and a source or destination, such as a file.` });
  s.box(0.8, 1.5, 2.6, 0.9, "marks.txt", C.yellow, { size: 15, fill: "FEF6E0" }); s.box(5.35, 1.5, 2.6, 0.9, "Your program", C.navy, { sans: true, size: 16, fill: "E3EDF9" }); s.box(9.95, 1.5, 2.6, 0.9, "report.txt", C.yellow, { size: 15, fill: "FEF6E0" });
  s.line(3.45, 1.95, 5.3, 1.95, C.blue, { width: 3 }); s.line(8.0, 1.95, 9.9, 1.95, C.green, { width: 3 });
  s.text(3.45, 1.55, 1.85, 0.3, "input stream", { fontSize: 13, bold: true, color: C.blue, align: "center" }); s.text(8.0, 1.55, 1.9, 0.3, "output stream", { fontSize: 13, bold: true, color: DG, align: "center" });
  s.list(0.6, 2.75, 5.95, 3.1, "CHARACTER STREAMS: TEXT", C.blue, [["Parents:", "Reader and Writer"], ["File classes:", "FileReader, FileWriter"], ["Read a line at a time:", "BufferedReader, with readLine()"], ["Write with println():", "PrintWriter"], ["Use for:", "notes, marks, reports"]], { size: 15 });
  s.list(6.8, 2.75, 5.95, 3.1, "BYTE STREAMS: ANY DATA", C.purple, [["Parents:", "InputStream and OutputStream"], ["File classes:", "FileInputStream, FileOutputStream"], ["Whole objects:", "ObjectInputStream, ObjectOutputStream"], ["Use for:", "photos, songs, saved objects"]], { size: 15 });
  s.key(6.05, "A stream is like a water pipe: one way, in order, and close the tap at the end.");
  s.sub(6.5, "All these classes are in the package java.io.");

  s = slide({ title: "Write a file, then read it back", tag: "S32  •  CODE", notes:
`Walk through it in two halves. Writing: FileWriter opens the file (and makes it if it is not there); PrintWriter round it gives println(). Reading: a Scanner on a File, with hasNextLine() and nextLine(), just like the keyboard.

try ( ... ) { } is try-with-resources: whatever is opened in the round brackets is closed at the closing brace, even if an exception is thrown.

throws IOException: file work can fail (disk full, no permission), and the compiler insists that we say so.

Point out: new FileWriter("diary.txt") starts with an EMPTY file every time. Run it twice: still two lines, not four.

Live demonstration: open diary.txt in Notepad after the run.

HANDS-ON (LAB): ask the user for three things to buy, keep them in list.txt, then read the file and print them with numbers: 1. pen, 2. ink ...` });
  s.code(0.6, 1.3, 8.2, P.diary.src, { h: 4.35 });
  s.out(0.6, 5.6, 8.2, "Output", P.diary.out);
  s.list(9.05, 1.3, 3.7, 3.75, "READ THE CODE", C.blue, [["FileWriter", "opens the file, empty."], ["PrintWriter", "gives println()."], ["try ( ... )", "closes the file for you."], ["hasNextLine()", "is there more?"], ["IOException", "is checked: declare it."]], { size: 13.5 });
  s.list(9.05, 5.2, 3.7, 1.3, "HANDS-ON (LAB)", C.purple, ["Shopping list: save 3 items, print them with numbers."], { size: 13 });
  s.key(6.55, "Open, write, close. Open, read until the end, close.");

  s = slide({ title: "Spot the bug: the payments that never arrived", tag: "S32  •  ACTIVITY", notes:
`Think-pair-share (6 min): show the program, cover the right side. 'Two payments are written. How many does the file have when we count?' Most say 2. It prints 0, and Java reports no error.

Why? A writer keeps the text in a buffer (a waiting area in memory) and sends it to the disk in one go: when the buffer is full, or when the writer is flushed or closed. Here nobody closed it.

Analogy: letters in your bag are not posted until you drop them in the box.

Fix: use try-with-resources (or call out.close() before reading). With the fix the count is 2.

Ask: 'Why is try ( ... ) better than out.close()?' If println threw an exception, the close() line would be skipped; try ( ... ) closes in every case.` });
  s.code(0.6, 1.3, 6.9, P.lost.src, { h: 4.4 });
  s.out(0.6, 5.65, 6.9, "Output", P.lost.out, { err: true });
  s.list(7.75, 1.3, 5.0, 1.75, "ASK", C.coral, ["Two payments were written. Why 0?", "Which line is missing?"], { size: 15 });
  s.card(7.75, 3.2, 5.0, 2.87); s.head(8.0, 3.4, 4.5, "THE FIX", C.green);
  s.code(8.0, 3.9, 4.5, `try (PrintWriter out = ...) {   //!
    out.println("Asha paid 5000");
    out.println("Ravi paid 4500");
}   // closed: now on the disk`);
  s.out(8.0, 5.2, 4.5, "Output", P.lostFixed.out);
  s.key(6.25, "println() fills a buffer. Closing the writer sends it to the disk.");
  s.sub(6.65, "Letters in your bag are not posted until you drop them in the box.");

  // ======== S33
  s = slide({ title: "Append: add to the end, keep the rest", tag: "S33  •  FILE HANDLING", notes:
`Start with the visitors' register at the college gate: each visitor signs below the last one. Nobody tears out the old page.

Without true, FileWriter empties the file each time it is opened, so only Meena would be left. With true it adds at the end.

Demonstration: remove true, run, and see one name; put it back and see three.

The File class: an object of File is the name (path) of a file, not its contents. new File("x.txt") does not make a file.

HANDS-ON (LAB): count the lines and the words of a text file: readLine() until null; words with line.split(" ").length.` });
  s.code(0.6, 1.3, 6.9, P.visitors.src, { h: 4.5 });
  s.out(0.6, 5.9, 6.9, "Output", P.visitors.out);
  s.card(7.75, 1.3, 5.0, 1.75); s.head(8.0, 1.5, 4.5, "ONE WORD MAKES THE DIFFERENCE", C.coral);
  s.text(8.0, 1.98, 4.5, 0.4, "new FileWriter(name)   starts empty", { fontSize: 14 }); s.text(8.0, 2.4, 4.5, 0.4, "new FileWriter(name, true)   adds at the end", { fontSize: 14, bold: true, color: DG });
  s.table(7.75, 3.25, [2.1, 2.9], [["File method", "What it does"], [m("exists()"), "Is there such a file?"], [m("length()"), "Size in bytes"], [m("getName()"), "Name without the folders"], [m("createNewFile()"), "Makes an empty file"], [m("delete()"), "Deletes it; true if it worked"]], { size: 12.5, rowH: 0.42 });
  s.key(6.3, "Like a visitors' register: every new visitor signs below the last one.", C.blue, { x: 7.75, w: 5.0, h: 0.6, fontSize: 14 });

  s = slide({ title: "Real use: from a marks file to a report", tag: "S33  •  CODE", notes:
`The most useful pattern of the session: read line by line until null, split each line, turn text into numbers.

(line = in.readLine()) != null reads a line AND checks it. readLine() returns null at the end of the file.

split(",") turns "Asha,91" into two texts: part[0] is Asha and part[1] is 91. The 91 is still text, so Integer.parseInt makes it a number.

Ask: 'What happens if a line says Asha,ninety?' NumberFormatException, from Unit III. 'And if the file is missing?' FileNotFoundException, a child of IOException.

(double) total / count: without the cast the average would lose its decimals.

STUDENT ASSIGNMENT (course plan: student records): add the lowest mark and the number of students who passed (40 or more).` });
  s.code(0.6, 1.3, 7.2, P.report.src, { h: 5.35 });
  s.card(8.05, 1.3, 4.7, 2.2); s.head(8.3, 1.5, 4.2, "ONE LINE, STEP BY STEP", C.blue);
  s.code(8.3, 2.0, 4.2, `"Asha,91"
   split(",")
part[0] = "Asha"
part[1] = "91"  // still text
   parseInt
mark = 91`, { h: 1.35 });
  s.out(8.05, 3.65, 4.7, "Output", P.report.out);
  s.list(8.05, 4.75, 4.7, 1.9, "STUDENT ASSIGNMENT", C.purple, ["Print the lowest mark too.", "Count the students with 40 or more.", "What if a line says Asha,ninety?"], { size: 14 });

  s = slide({ title: "Predict the output: a file's short life", tag: "S33  •  ACTIVITY", notes:
`Predict-and-run (6 min): cover the Answer strip. Students write five lines on paper, then compare with a neighbour.

Line by line. delete() at the start makes sure there is no file, so exists() is false. Writing Hello makes the file: true 5 (one plain letter is one byte). Append !! makes it 7. The first delete() works: true. The second finds nothing to delete: false. No exception.

Ask: 'What would the third line be without true?' 2: the file would be emptied first, and hold only !!.` });
  s.code(0.6, 1.3, 7.2, P.life.src, { h: 4.6 });
  s.out(8.05, 1.3, 4.7, "Answer", P.life.out, { size: 14 });
  s.list(8.05, 2.85, 4.7, 2.95, "ASK", C.blue, ["When is the file made?", "Why 5, and then 7?", "What does delete() give when there is nothing to delete?", "What would the third line be without true?"], { size: 15 });
  s.key(6.15, "delete() and exists() answer true or false. They do not throw an exception for a missing file.");

  s = slide({ title: "Byte stream or character stream?", tag: "S33  •  COMPARE", notes:
`One file, read both ways. The character stream gives letters. The byte stream gives the numbers that are really in the file: J is stored as 74, a as 97.

read() returns an int, and -1 at the end of the file. That is why the character needs a (char) cast.

Rule of thumb: can you read it in Notepad? Use a character stream. Otherwise (photo, song, saved object) use a byte stream.

Exam use: 'Differentiate character stream and byte stream' is answered by the table, plus one line of code for each.` });
  s.code(0.6, 1.3, 7.0, P.bytes.src, { h: 3.9 });
  s.out(0.6, 5.1, 7.0, "Output", P.bytes.out);
  s.table(7.85, 1.3, [1.3, 1.75, 1.85], [["Point", "Character", "Byte"], ["Carries", "16-bit characters", "8-bit bytes"], ["Parents", "Reader, Writer", "InputStream, OutputStream"], ["File classes", "FileReader, FileWriter", "FileInputStream, FileOutputStream"], ["Use for", "Text", "Photos, songs, objects"]], { size: 12, rowH: 0.62 });
  s.list(7.85, 4.6, 4.9, 1.3, "RULE OF THUMB", C.purple, ["Readable in Notepad? Character stream. If not, byte stream."], { size: 14 });
  s.key(6.15, "Text: character stream. Everything else: byte stream. Close both.");

  // ======== S34
  s = slide({ title: "Copying an object: one house, or two?", tag: "S34  •  CLONING", notes:
`Ask: 'b = a. How many Student objects are there?' One. Only the reference was copied: two names for one object.

Analogy with keys and houses. b = a: two name plates on one house. A shallow copy: a new house plan, but the keys inside open the same old rooms. A deep copy: a second house with its own rooms.

Shorter version for students: shallow copy = a second key to the same house; deep copy = a second house.

Definitions for the notebook. Cloning: making an exact copy of an existing object with the clone() method of Object. Shallow copy: the fields are copied as they are, so inner objects are shared. Deep copy: the inner objects are copied as well.` });
  s.lead("Asha's record is needed twice. How separate should the copy be?");
  [["b = a", "NO COPY AT ALL", C.coral, "Two names, one object.", "Two name plates on one house.", "Any change through b is a change in a."], ["shallow copy", "THE OUTSIDE IS NEW", C.yellow, "New object, but the inner objects are shared.", "A second key to the same house.", "A change inside a shared object shows in both."], ["deep copy", "EVERYTHING IS NEW", C.green, "New object, and new inner objects too.", "A second house.", "A change in one never shows in the other."]].forEach(([code, h, c, a, an, r], i) => {
    const x = 0.6 + i * 4.1; s.card(x, 1.85, 3.95, 3.95); s.head(x + 0.25, 2.05, 3.45, h, c === C.yellow ? "B7791F" : c);
    s.box(x + 0.25, 2.55, 3.45, 0.55, code, c, { size: 16 });
    s.text(x + 0.25, 3.3, 3.45, 0.6, a, { fontSize: 14.5, bold: true, color: C.navy }); s.text(x + 0.25, 4.0, 3.45, 0.65, an, { fontSize: 14.5, italic: true, color: C.grey }); s.text(x + 0.25, 4.75, 3.45, 0.85, r, { fontSize: 14.5 });
  });
  s.key(6.0, "Cloning: making an exact copy of an object with the clone() method of Object.");
  s.sub(6.45, "Assignment copies only the reference. It never makes a new object.");

  s = slide({ title: "The memory picture: shared or separate", tag: "S34  •  DIAGRAM", notes:
`Board work (course plan: memory diagram on the Smart Board). Draw the left picture first, one box at a time, and ask students to draw the right one.

Left: super.clone() copied the two fields of Student. name is a String. home is a reference, so the ARROW was copied, not the Address. Both arrows end at one Address.

Right: after super.clone(), we also copied the Address and put the copy into the new Student. Two arrows, two Address objects.

Then change the city through the original and ask what each picture shows. Shallow: both see Chennai. Deep: the copy still says Trichy.

Strings are safe to share, because a String can never be changed; only replaced.

Both diagrams are expected in the 14-mark answer.` });
  s.card(0.6, 1.3, 5.95, 4.5); s.head(0.85, 1.5, 5.45, "SHALLOW: ONE ADDRESS, SHARED", "B7791F");
  s.box(0.9, 2.2, 2.1, 0.95, "original\nname, home", C.blue, { size: 13, fill: "E3EDF9" }); s.box(0.9, 4.2, 2.1, 0.95, "copy\nname, home", C.purple, { size: 13, fill: "EFEAF8" }); s.box(4.1, 3.2, 2.15, 0.95, "Address\nTrichy", C.yellow, { size: 14, fill: "FEF6E0" });
  s.line(3.02, 2.7, 4.08, 3.5, C.blue, { width: 2.5 }); s.line(3.02, 4.65, 4.08, 3.85, C.purple, { width: 2.5 });
  s.text(0.9, 5.3, 5.4, 0.35, "super.clone() copied the arrow, not the Address.", { fontSize: 13.5, bold: true, color: DR });
  s.card(6.8, 1.3, 5.95, 4.5); s.head(7.05, 1.5, 5.45, "DEEP: TWO ADDRESSES", C.green);
  s.box(7.1, 2.2, 2.1, 0.95, "original\nname, home", C.blue, { size: 13, fill: "E3EDF9" }); s.box(7.1, 4.2, 2.1, 0.95, "copy\nname, home", C.purple, { size: 13, fill: "EFEAF8" }); s.box(10.3, 2.2, 2.15, 0.95, "Address\nTrichy", C.yellow, { size: 14, fill: "FEF6E0" }); s.box(10.3, 4.2, 2.15, 0.95, "Address\nTrichy", C.yellow, { size: 14, fill: "FEF6E0" });
  s.line(9.22, 2.67, 10.28, 2.67, C.blue, { width: 2.5 }); s.line(9.22, 4.67, 10.28, 4.67, C.purple, { width: 2.5 });
  s.text(7.1, 5.3, 5.4, 0.35, "The inner object was cloned as well.", { fontSize: 13.5, bold: true, color: DG });
  s.key(6.0, "Ask: the original moves to Chennai. What does each copy say?");
  s.sub(6.45, "Shallow: Chennai. Deep: still Trichy.");

  s = slide({ title: "Shallow and deep clone in code", tag: "S34  •  CODE", notes:
`Three things make clone() work. The class implements Cloneable, a marker interface with no methods. super.clone() makes the copy. The result is an Object, so it is cast to Student.

Without implements Cloneable, clone() throws the checked CloneNotSupportedException.

One line separates the two methods: copy.marks = marks.clone(); An array has its own public clone().

After asha.marks[0] = 50, the shallow copy shows 50 too: it shares the array. The deep copy keeps 91.

No constructor runs during cloning. A good question for strong students: how would you prove it? (Put a println in the constructor.)

HANDS-ON (LAB): a playlist with an ArrayList of songs. Your friend's copy grows to 3 songs, yours must stay at 2. The key line: copy.songs = new ArrayList<>(songs);` });
  s.code(0.6, 1.3, 5.95, parts(P.marks.src)[0], { h: 4.55 });
  s.code(6.8, 1.3, 5.95, parts(P.marks.src)[1], { h: 3.6 });
  s.out(6.8, 4.95, 5.95, "Output", P.marks.out);
  s.key(6.05, "Deep clone = super.clone(), and then clone every inner object that can change.");
  s.sub(6.5, "implements Cloneable gives permission. Without it: CloneNotSupportedException.");

  s = slide({ title: "Predict the output: whose city is it?", tag: "S34  •  PAIR DISCUSSION", notes:
`Compare outputs in pairs (course plan, 7 min). Cover the Answer strip.

copy() in Student is shallow. b.name = "Ravi" replaces b's own name, so a.name stays Asha. b.home.city = "Chennai" changes the shared Address, so a sees Chennai.

Then b.home = a.home.copy(); gives b its own Address. After that, Madurai is only b's: a still says Chennai.

a == b is false: from the first copy() on, they are two different Student objects.

Common mistake to discuss: 'If name did not change, why did city?' Replacing a field is not the same as changing the object it points to.` });
  s.code(0.6, 1.3, 5.6, parts(P.city.src)[0], { h: 4.95 });
  s.code(6.45, 1.3, 6.3, parts(P.city.src)[1], { h: 3.0 });
  s.out(6.45, 4.4, 6.3, "Answer", P.city.out, { size: 13 });
  s.box(6.45, 5.45, 6.3, 1.0, "Replacing a field (b.name = ...) changes only b.\nChanging the object behind it (b.home.city = ...) changes both.", C.blue, { sans: true, size: 14, align: "left", margin: 10 });
  s.key(6.5, "Which line made b's address its own?");

  s = slide({ title: "Activity: the saree that went to Delhi", tag: "S34  •  FIX IT", notes:
`Group work (6 min). A customer orders the same saree again as a gift to Delhi. The first order must still go to Trichy, but now both go to Delhi.

Ask groups to draw the memory picture, find the shared object, and write the one missing line. Answer: again.to = to.copy();

Then the table: which fields need cloning in a deep clone? An int and a String do not (a String cannot be changed). An array, an ArrayList and an Address do.

Other ways to copy, for the full answer: a copy constructor (Unit II), new ArrayList<>(list), and serialization, which gives a deep copy (session 36).` });
  s.code(0.6, 1.3, 6.1, `Order orderAgain() throws CloneNotSupportedException {
    Order again = (Order) super.clone();
    // which line is missing here?      //x
    return again;
}

Order first = new Order("Saree", new Address("Trichy"));
Order gift = first.orderAgain();
gift.to.city = "Delhi";`);
  s.out(0.6, 3.75, 6.1, "Now", P.order.out, { err: true, labelW: 0.75 });
  s.out(0.6, 4.55, 6.1, "Wanted", P.orderFixed.out, { labelW: 0.85 });
  s.table(6.95, 1.3, [2.2, 3.6], [["Field type", "Needs cloning in a deep clone?"], [m("int, double"), "No: the value itself is copied"], [m("String"), "No: a String can never change"], [m("int[]"), "Yes: marks.clone()"], [m("ArrayList"), "Yes: new ArrayList<>(list)"], [m("Address"), "Yes: address.copy()"]], { size: 13, rowH: 0.48 });
  s.list(6.95, 4.4, 5.8, 1.25, "THE MISSING LINE", C.green, [["again.to = to.copy();", "gives the gift its own address."]], { size: 15 });
  s.key(6.0, "Draw the picture first. Find the shared box. Clone that box.");

  // ======== S35
  s = slide({ title: "Reflection: a program looks in the mirror", tag: "S35  •  REFLECTION", notes:
`Ask: 'When you type s. in Eclipse, a list of methods appears. How does Eclipse know the methods of a class YOU wrote?' It asks the class itself. That is reflection.

Analogy: a mirror. The program looks at itself and sees which parts it has.

For every class it loads, the JVM keeps one object of type Class: the class's identity card. There are three ways to get it, and all three give the same object: the class name with .class, an object with getClass(), and the name as text with Class.forName().

Class.forName() throws ClassNotFoundException when there is no such class.

Definition: reflection is the ability of a running program to examine and use classes, fields, methods and constructors.` });
  s.lead("How does the editor know the methods of a class YOU wrote?");
  s.box(0.6, 1.95, 3.5, 1.9, "Student\n\nname, marks\nshow()", C.blue, { size: 15, fill: "E3EDF9" }); s.box(5.0, 1.95, 3.3, 1.9, "Class object\n\nthe identity card\nof Student", C.purple, { sans: true, size: 15, fill: "EFEAF8" });
  s.line(4.15, 2.9, 4.95, 2.9, C.purple, { width: 2.5 });
  s.list(8.6, 1.8, 4.15, 2.2, "IT CAN ANSWER", C.purple, ["What is your name?", "Who is your parent?", "Which fields and methods do you have?"], { size: 14 });
  s.card(0.6, 4.15, 12.15, 1.7); s.head(0.85, 4.33, 3.6, "THREE WAYS TO GET IT", C.blue);
  s.code(4.7, 4.33, 7.8, `Class<?> a = Student.class;             // from the class
Class<?> b = s.getClass();              // from an object
Class<?> c = Class.forName("Student");  // from its name as text`, { size: 14 });
  s.text(0.85, 4.85, 3.6, 0.8, "All three give the same object: a == b and b == c are true.", { fontSize: 14 });
  s.key(6.05, "Analogy: a mirror. The program looks at itself and sees which parts it has.");
  s.sub(6.5, "Reflection: examining and using classes, fields and methods while the program runs.");

  s = slide({ title: "X-ray a Student", tag: "S35  •  LIVE DEMO", notes:
`Live demonstration (course plan): type Main in front of the class, then change Student (add a field, rename a method) without touching Main's loop. The output changes by itself.

getDeclaredFields() gives all the fields written in the class, private ones too. getMethod(name) finds one public method. invoke(s) calls it on the object s.

main says throws Exception because several checked exceptions are possible: NoSuchMethodException, IllegalAccessException and others.

Point at Parent: Object. Student has no extends, so its parent is Object (Unit III).

Note: Java does not promise the order of getDeclaredFields(); in practice it is the order in the source.

Web resource: the page of java.lang.Class in the Java API documentation.` });
  s.code(0.6, 1.3, 5.2, parts(P.xray.src)[0], { h: 2.5 });
  s.code(6.05, 1.3, 6.7, parts(P.xray.src)[1], { h: 3.85 });
  s.out(0.6, 3.8, 5.2, "Output", P.xray.out, { size: 11.5 });
  s.table(0.6, 5.1, [3.1, 2.9, 3.05, 3.1], [["Ask the class", "You get", "Then you can", "With"], [m("getDeclaredFields()"), "All fields, private too", "Read or change one", m("f.get(obj), f.set(obj, v)")], [m("getMethod(\"show\")"), "One public method", "Call it", m("m.invoke(obj)")]], { size: 12, rowH: 0.42 });
  s.key(6.5, "Main never writes s.show(). It finds the method by its name, as text.");

  s = slide({ title: "Predict the output: what are you really?", tag: "S35  •  ACTIVITY", notes:
`Predict-and-run (5 min): cover the Answer strip.

The variable says Animal, the object is a Dog. getClass() asks the object, so: Dog. Its parent: Animal. c == Animal.class is false, c == Dog.class is true: there is exactly one Class object per class.

The last line counts the methods written in Dog itself: 1. The inherited ones are not counted.

Link to Unit III: this is the same idea as overriding. The object decides, not the variable.` });
  s.code(0.6, 1.3, 7.1, P.who.src, { h: 4.6 });
  s.out(7.95, 1.3, 4.8, "Answer", P.who.out, { size: 14 });
  s.list(7.95, 2.85, 4.8, 2.6, "ASK", C.coral, ["The variable is an Animal. Why Dog?", "How many Class objects does Dog have?", "Dog also has toString(). Why is the count 1?"], { size: 15 });
  s.key(6.1, "getClass() asks the object, not the variable.");

  s = slide({ title: "Call a method whose name is text", tag: "S35  •  CODE", notes:
`A remote control with any buttons: there is no if and no switch. Add a method next() to Remote and press(r, "next") works at once.

NoSuchMethodException is how we learn that there is no such button.

The locker card: getDeclaredField finds the private field, but get() refuses with IllegalAccessException. setAccessible(true) opens it. Ask: 'Then what is private for?' It protects against mistakes, not against a determined programmer. Do this only in tools and tests.

Uses to mention: JUnit finds and runs test methods; Spring makes objects from class names; debuggers and editors show an object's fields.

Drawbacks: slower than a direct call; mistakes in a name appear only at run time; it can break encapsulation.

HANDS-ON (LAB): read the button's name with Scanner and call it.` });
  s.code(0.6, 1.3, 7.0, P.remote.src, { h: 4.7 });
  s.out(0.6, 6.12, 7.0, "Output", P.remote.out);
  s.card(7.85, 1.3, 4.9, 2.45); s.head(8.1, 1.5, 4.4, "A PRIVATE FIELD", C.coral);
  s.code(8.1, 2.0, 4.4, `Field f = Locker.class
        .getDeclaredField("pin");
f.setAccessible(true);         //!
f.get(locker)                  // 4321`);
  s.text(8.1, 3.23, 4.4, 0.4, "Without the yellow line: IllegalAccessException", { fontSize: 12, bold: true, color: DR });
  s.list(7.85, 3.9, 4.9, 1.2, "USED BY", C.green, ["JUnit, Spring, debuggers and editors"], { size: 14 });
  s.list(7.85, 5.2, 4.9, 1.5, "BUT", C.purple, ["Slower than a direct call", "A wrong name fails only at run time"], { size: 14 });

  // ======== S36
  s = slide({ title: "Serialization: freeze an object, thaw it later", tag: "S36  •  SERIALIZATION", notes:
`Ask: 'You stop a game at level 7. Tomorrow you start at level 7. How did the game remember?' It saved its objects.

With session 33's tools you would write every field as text and split it again. Serialization saves the whole object, with everything inside it, in one line.

Analogy: freezing food and thawing it later. The same dish comes back.

Definitions. Serialization: converting the state of an object into a stream of bytes, to save it in a file or send it over a network. Deserialization: building the object again from the bytes.

Board work: students copy the diagram; it is expected in the exam answer.` });
  s.lead("You stopped the game at level 7. How does it remember tomorrow?");
  s.box(0.7, 2.3, 2.5, 1.3, "Player object\nAsha, level 7", C.blue, { sans: true, size: 15, fill: "E3EDF9" }); s.box(5.4, 2.3, 2.5, 1.3, "game.dat\n01101001...", C.yellow, { size: 14, fill: "FEF6E0" }); s.box(10.1, 2.3, 2.5, 1.3, "New Player object\nAsha, level 7", C.green, { sans: true, size: 15, fill: "E6F4EC" });
  s.line(3.25, 2.95, 5.35, 2.95, C.blue, { width: 3 }); s.line(7.95, 2.95, 10.05, 2.95, C.green, { width: 3 });
  s.text(3.2, 2.5, 2.2, 0.32, "writeObject()", { fontSize: 13, bold: true, color: C.blue, align: "center" }); s.text(7.9, 2.5, 2.2, 0.32, "readObject()", { fontSize: 13, bold: true, color: DG, align: "center" });
  s.text(3.2, 3.1, 2.2, 0.32, "serialization", { fontSize: 13, color: C.grey, align: "center" }); s.text(7.9, 3.1, 2.2, 0.32, "deserialization", { fontSize: 13, color: C.grey, align: "center" });
  s.list(0.6, 4.0, 5.95, 1.85, "SAVE", C.blue, ["ObjectOutputStream round a FileOutputStream", "writeObject(p), then close"], { size: 15 });
  s.list(6.8, 4.0, 5.95, 1.85, "READ", C.green, ["ObjectInputStream round a FileInputStream", "readObject(), then cast, then close"], { size: 15 });
  s.key(6.05, "Analogy: freeze the food today, thaw it tomorrow. The same dish comes back.");
  s.sub(6.5, "Serialization: turning an object's state into a stream of bytes.");

  s = slide({ title: "Save the game, and load it again", tag: "S36  •  CODE", notes:
`Read the yellow lines first. implements Serializable: permission to save; a marker interface with no methods. transient: do not save this field. writeObject saves the whole object. readObject returns an Object, so it is cast.

After loading, password is null: a transient field comes back with its default value (0, false or null).

serialVersionUID is the version number of the class, stored with the object. If the class has another number when it is read, InvalidClassException.

readObject() can also throw ClassNotFoundException, so main declares throws Exception.

Try to open game.dat in Notepad: strange signs. It is a byte stream, made for programs, not for people. It is not encrypted either.

HANDS-ON (LAB): a Student object saved by one program and read by a second program.` });
  s.code(0.6, 1.3, 5.75, parts(P.game.src)[0], { h: 4.4 });
  s.code(6.6, 1.3, 6.15, parts(P.game.src)[1], { h: 4.0 });
  s.out(6.6, 5.3, 6.15, "Output", P.game.out);
  s.key(6.2, "transient: this field is not saved. It comes back as 0, false or null.", C.blue, { h: 0.35 });
  s.sub(6.6, "implements Serializable: no methods to write, only permission to save.");

  s = slide({ title: "Predict the output: a ticket comes back", tag: "S36  •  ACTIVITY", notes:
`Predict-and-run (6 min): cover the Answer strip. The surprise is how many times 'Ticket made' is printed.

Once. The constructor is not run during deserialization: the object is built from the bytes.

u.seat is 12 (saved). u.price is 0 (transient). t == u is false: a new object. Ticket.sold is 1: it counts constructor calls, and there was only one.

A static field belongs to the class, so it is not saved with the object. Here sold is 1 only because the program is still running.

Ask: 'If a second program read ticket.dat, what would Ticket.sold be?' 0.` });
  s.code(0.6, 1.3, 5.3, parts(P.ticket.src)[0], { h: 3.4 });
  s.code(6.15, 1.3, 6.6, parts(P.ticket.src)[1], { h: 4.0 });
  s.out(0.6, 4.7, 5.3, "Answer", P.ticket.out, { size: 13 });
  s.table(6.15, 5.2, [2.2, 2.2, 2.2], [["Field", "Saved?", "After reading"], ["Ordinary", "Yes", "Its old value"], ["transient", "No", "0, false or null"]], { size: 12.5, rowH: 0.35 });
  s.key(6.4, "Reading an object back does not run its constructor.");

  s = slide({ title: "Spot the error: the collar can't be saved", tag: "S36  •  ACTIVITY", notes:
`Ask before showing the message: 'Pet is Serializable. Will it be saved?' It stops with NotSerializableException. Read the message together: it names the class at fault, Collar, not Pet.

Rule: everything inside the object must be serializable too. writeObject follows every reference.

Two fixes; discuss when each is right. (1) class Collar implements Serializable: the collar is saved too. (2) transient Collar collar: the collar is left out, and is null after reading.

String, arrays and ArrayList are already Serializable.

Compare with cloning: super.clone() shares inner objects; serialization copies them all. So writing an object and reading it back gives a deep copy.` });
  s.code(0.6, 1.3, 6.0, `class Collar {                          //x
    String colour = "red";
}

class Pet implements Serializable {
    String name = "Mani";
    Collar collar = new Collar();
}

out.writeObject(new Pet());`, { size: 14 });
  s.out(0.6, 4.05, 6.0, "Error", "java.io.NotSerializableException:\nCollar", { err: true, labelW: 0.7 });
  s.list(6.85, 1.3, 5.9, 1.95, "TWO WAYS TO FIX IT", C.green, [["class Collar implements Serializable", "saves the collar too."], ["transient Collar collar", "leaves it out: null after reading."]], { size: 14 });
  s.table(6.85, 3.45, [1.7, 2.1, 2.1], [["Point", "Cloneable", "Serializable"], ["Package", "java.lang", "java.io"], ["Allows", "clone()", "writeObject()"], ["Inner objects", "Shared", "Saved as well"], ["If missing", "CloneNot-\nSupported", "NotSerializable"]], { size: 12.5, rowH: 0.45 });
  s.box(0.6, 4.95, 6.0, 0.95, "Read the message: which class does Java complain about?", C.coral, { sans: true, size: 15 });
  s.key(6.15, "Everything inside a serializable object must be serializable too.");

  s = slide({ title: "Mini case: save the whole class at once", tag: "S36  •  FILES + OBJECTS", notes:
`The course plan's mini case: link serialization with file handling. ArrayList is Serializable, so one writeObject saves the whole list with every student in it.

list = null; shows that the data really comes from the file.

The cast (ArrayList<Student>) gives an 'unchecked' warning: at run time Java can check that it is an ArrayList, but not what is inside. @SuppressWarnings tells the compiler that we know. Session 37 explains why (type erasure).

Compare on the board: marks.txt from session 33 (readable by people, one split and one parseInt per line) and class.dat (one line of code, readable only by Java). Ask: 'Which would you choose for a report to print? For a saved game?'` });
  s.code(0.6, 1.3, 4.3, parts(P.roster.src)[0], { size: 11 });
  s.code(0.6, 4.05, 5.5, parts(P.roster.src)[2], { size: 11 });
  s.code(6.35, 1.3, 6.4, parts(P.roster.src)[1], { h: 3.4 });
  s.out(6.35, 4.6, 6.4, "Output", P.roster.out);
  s.key(5.65, "One writeObject() saves the list and every student in it.", C.blue, { x: 6.35, w: 6.4, fontSize: 14 });
  s.sub(6.62, "Text file: people can read it. Object file: one line of code, but only Java can read it.");

  // ======== S37
  s = slide({ title: "Generics: put a label on the box", tag: "S37  •  GENERICS", notes:
`Before-and-after demonstration (course plan). Left: a raw ArrayList takes anything. The text "80" goes in by mistake; nobody complains until the program runs and stops at the cast, perhaps in front of a customer.

Right: ArrayList<Integer> has a label. The compiler refuses the wrong item at once and shows the line.

Analogy: boxes when moving house. A box with no label may hold anything; you find out when you open it. A box labelled PLATES holds plates.

Definition: generics allow classes, interfaces and methods to take types as parameters. In Java since Java 5 (2004).

Exam use: 'Differentiate a raw ArrayList and a generic ArrayList' is answered by the two sides of this slide.` });
  s.lead("The same mistake. Who finds it: the compiler, or the customer?");
  s.card(0.6, 1.8, 5.95, 4.05); s.head(0.85, 2.0, 5.45, "BEFORE: NO LABEL (RAW)", C.coral);
  s.code(0.85, 2.5, 5.45, `ArrayList prices = new ArrayList();
prices.add(120);
prices.add("80");            // accepted  //x
for (Object p : prices)
    total = total + (Integer) p;`);
  s.out(0.85, 4.0, 5.45, "Run time", "ClassCastException", { err: true });
  s.bullets(0.85, 4.6, 5.45, 1.1, ["Takes any type", "Needs a cast when you take it out"], { color: C.coral });
  s.card(6.8, 1.8, 5.95, 4.05); s.head(7.05, 2.0, 5.45, "AFTER: A LABEL", C.green);
  s.code(7.05, 2.5, 5.45, `ArrayList<Integer> prices =
        new ArrayList<>();                //!
prices.add(120);
prices.add("80");            // refused   //x
for (int p : prices) total = total + p;`);
  s.out(7.05, 4.0, 5.45, "Compiler", "add(...) is not applicable for String", { err: true, size: 11 });
  s.bullets(7.05, 4.6, 5.45, 1.1, ["Takes only Integer", "No cast: the type is known"], { color: C.green });
  s.key(6.0, "Analogy: a box labelled PLATES. Nobody puts books in it.");
  s.sub(6.45, "Generics: classes and methods that take a type as a parameter, checked by the compiler.");

  s = slide({ title: "Your own generic class: Box<T>", tag: "S37  •  CODE", notes:
`T is a type parameter: a blank to be filled in when the class is used. In Box<String>, read every T as String; in Box<Integer>, as Integer. Do this on the board with coloured chalk.

Because the compiler knows the type, name.get().length() needs no cast.

Box<int> is not allowed: primitive types cannot fill the blank. Use the wrapper class Integer; Java boxes and unboxes by itself.

Usual letters: T type, E element, K key, V value.

Type erasure (for the full answer): the compiler checks the types and then removes them. At run time there is only one class, Box. So new T() is not allowed.` });
  s.code(0.6, 1.3, 5.0, parts(P.box.src)[0], { size: 14 });
  s.code(5.85, 1.3, 6.9, parts(P.box.src)[1], { size: 14 });
  s.out(5.85, 4.35, 6.9, "Output", P.box.out, { size: 13 });
  s.table(0.6, 4.45, [1.7, 1.65, 1.65], [["In the class", "String", "Integer"], [m("T item"), m("String item"), m("Integer item")], [m("T get()"), m("String get()"), m("Integer get()")]], { size: 12, rowH: 0.42 });
  s.text(5.85, 5.25, 6.9, 0.6, "Not allowed: Box<int>. Use the wrapper class: Box<Integer>.", { fontSize: 14, bold: true, color: DR });
  s.key(6.05, "T is a blank. You fill it in when you use the class.");
  s.sub(6.5, "Usual letters: T type, E element, K key, V value.");

  s = slide({ title: "Two blanks, and a generic method", tag: "S37  •  CODE", notes:
`Pair<K, V> has two type parameters: two blanks, filled separately. mark is a String with an Integer; seat is an Integer with a String.

A generic method has its own type parameter, written BEFORE the return type: static <T> void printAll(T[] items). The compiler works out T from the argument, so we simply call printAll(...).

Ask: 'Why Integer[] and not int[]?' T must be a class type.

HANDS-ON (LAB): change the class Box, written for String only, into a generic class. It must print 4, then 95.` });
  s.code(0.6, 1.3, 4.9, parts(P.pair.src)[0], { h: 3.0 });
  s.code(5.75, 1.3, 7.0, parts(P.pair.src)[1], { h: 4.4 });
  s.out(5.75, 5.6, 7.0, "Output", P.pair.out, { size: 11 });
  s.list(0.6, 4.4, 4.9, 2.1, "READ THE HEADER", C.purple, [["<T>", "I use a type called T."], ["void", "I return nothing."], ["T[] items", "I take an array of T."]], { size: 14 });
  s.sub(6.62, "In a generic method, <T> stands before the return type.");

  s = slide({ title: "Bounded types: any type that can be compared", tag: "S37  •  BOUNDED TYPES", notes:
`Start with the error card. With a plain <T> the compiler knows nothing about T, so a.compareTo(b) is refused: perhaps T is a class that cannot be compared.

<T extends Comparable<T>> is a promise: T can be compared with another T. Integer, String and Double all keep it. The word extends is used for interfaces too.

compareTo gives a positive number when x is larger than best. For text it is dictionary order: Ravi comes last, so it is the 'largest'.

Another common bound: <T extends Number>, which allows doubleValue().

HANDS-ON (LAB): write smallest() in the same way. One sign changes.` });
  s.code(0.6, 1.3, 7.2, P.largest.src, { h: 4.3 });
  s.out(0.6, 5.68, 7.2, "Output", P.largest.out);
  s.card(8.05, 1.3, 4.7, 2.75); s.head(8.3, 1.5, 4.2, "WITHOUT THE BOUND", C.coral);
  s.code(8.3, 2.0, 4.2, `static <T> boolean bigger(T a, T b) {
    return a.compareTo(b) > 0;    //x
}`, { size: 11 });
  s.out(8.3, 2.95, 4.2, "Error", "compareTo(T) is undefined\nfor the type T", { err: true, labelW: 0.7, size: 11.5 });
  s.list(8.05, 4.2, 4.7, 2.2, "COMMON BOUNDS", C.green, [["T extends Comparable<T>:", "compareTo() is allowed."], ["T extends Number:", "doubleValue() is allowed."]], { size: 14 });
  s.key(6.55, "A bound says what T can do.");

  s = slide({ title: "Wildcards: a list of something", tag: "S37  •  WILDCARDS", notes:
`First the surprise: a List<Integer> is NOT a List<Number>, although Integer is a child of Number. If it were, somebody could add 2.5 to a list of Integers.

The question mark stands for an unknown type. List<?>: a list of any type; we can only look at it. List<? extends Number>: Number or a child (upper bound); safe to read Numbers from. List<? super Integer>: Integer or a parent (lower bound); safe to put Integers into.

Memory line: PECS. Producer Extends, Consumer Super.

Follow the one list in main: it is a List<Number>, and it fits all three methods.

For a 5-mark answer the table and one method are enough.` });
  s.code(0.6, 1.3, 7.1, P.wild.src, { h: 5.0 });
  s.out(0.6, 6.2, 7.1, "Output", P.wild.out, { size: 11 });
  s.table(7.95, 1.3, [2.05, 1.45, 1.3], [["Written", "Accepts", "You may"], [m("<?>"), "Any type", "Look"], [m("<? extends Number>"), "Number or a child", "Take out"], [m("<? super Integer>"), "Integer or a parent", "Put in"]], { size: 11.5, rowH: 0.62 });
  s.list(7.95, 3.95, 4.8, 1.55, "SURPRISE", C.coral, ["A List<Integer> is not a List<Number>. So a method that takes any number list needs a wildcard."], { size: 13.5 });
  s.list(7.95, 5.65, 4.8, 1.15, "REMEMBER: PECS", C.purple, ["Producer Extends, Consumer Super"], { size: 13.5 });

  s = slide({ title: "Predict the output: swap the twins", tag: "S37  •  ACTIVITY", notes:
`Predict-and-run (5 min): cover the Answer strip. This is good practice for the surprise test (course plan: CA 3).

The first two lines are a plain swap through a third variable. The type of that variable is T: the class does not know, and does not need to know, whether it holds names or numbers.

The last line surprises: Twins<String> and Twins<Integer> are the same class at run time. The compiler checks the types and then removes them: type erasure. It also joins the topic to session 35's getClass().

Ask: 'Can you call n.swap() and then put n.a into an int?' No: n.a is a String, and the compiler says so.` });
  s.code(0.6, 1.3, 4.9, parts(P.swap.src)[0], { h: 4.3 });
  s.code(5.75, 1.3, 7.0, parts(P.swap.src)[1], { h: 3.5 });
  s.out(5.75, 4.85, 7.0, "Answer", P.swap.out, { size: 13 });
  s.key(6.0, "Type erasure: the compiler checks the types, then removes them. One class at run time.");
  s.sub(6.45, "That is why new T() and new T[10] are not allowed.");

  s = slide({ title: "Capstone: the register that remembers (1)", tag: "S37  •  CAPSTONE", notes:
`The brief: keep a class list in a file. Load it, correct Ravi's second mark from 69 to 75 while keeping a copy of the old record, save it again, and write a report anybody can read.

Name the tool for each need before showing the code. Save and load whole objects: serialization. Keep the old record safe: a deep clone, because marks is an array. One Store class for students today and books tomorrow: generics, with a bound, T extends Serializable, because only such objects can be saved. A report for people: a text file. The class's name: reflection.

Student signs two contracts: Serializable and Cloneable.` });
  s.code(0.6, 1.3, 5.95, parts(P.register.src)[0], { h: 4.6 });
  s.code(6.8, 1.3, 5.95, parts(P.register.src)[1], { h: 4.3 });
  s.key(6.05, "Student can be saved and copied. Store can save a list of anything that is Serializable.");
  s.sub(6.5, "Five needs, five tools: file, clone, reflection, serialization, generics.");

  s = slide({ title: "Capstone: the register that remembers (2)", tag: "S37  •  CAPSTONE", notes:
`Trace main with the class. Ravi's total is 78 + 69 = 147 before and 78 + 75 = 153 after. The deep clone keeps 147.

Ask: 'What would Before print with a shallow clone?' 153: the two records would share one marks array.

Ask: 'Why save again after the correction?' The change was made only in memory.

Extension for the lab: add a last line to report.txt, Students: 2, without touching the loop: open the file a second time with append.` });
  s.code(0.6, 1.3, 8.1, parts(P.register.src)[2], { h: 5.35 });
  s.out(8.95, 1.3, 3.8, "Output", P.register.out, { size: 11 });
  s.list(8.95, 2.85, 3.8, 1.75, "ASK", C.blue, ["What would Before print with a shallow clone?", "Why save again?"], { size: 13.5 });
  s.list(8.95, 4.75, 3.8, 1.9, "EXTENSION (LAB)", C.purple, ["Add a last line to the report: Students: 2. Open the file again, to append."], { size: 13.5 });

  s = slide({ title: "Unit IV revision quiz", tag: "S37  •  QUIZ", notes:
`Short quiz for Unit IV revision. Seven minutes on paper, then discuss.

Answers. 1 b: true as the second argument means append. 2 d: only the reference to the inner object is copied. 3 a: transient fields get their default value. 4 c: Box<int> is not allowed; use Integer.

If more than a third of the class misses one, go back to that slide: 1 'Append', 2 'The memory picture', 3 'Save the game', 4 'Your own generic class'.` });
  s.quiz([["Which line adds to the end of a file?", ["new FileWriter(\"a.txt\")", "new FileWriter(\"a.txt\", true)", "new File(\"a.txt\")", "new FileReader(\"a.txt\")"], 1],
    ["In a shallow copy, the inner objects are...", ["Copied as well", "Deleted", "Set to null", "Shared with the original"]],
    ["After readObject(), a transient int is...", ["0", "Its old value", "null", "A compile error"]],
    ["Which line does NOT compile?", ["Box<String> b = new Box<>();", "Box<Integer> b = new Box<>();", "Box<int> b = new Box<>();", "Box<Double> b = new Box<>();"], 1]], "Answers: 1 b, 2 d, 3 a, 4 c");

  s = slide({ title: "Likely exam questions: the Unit IV question bank", tag: "EXAM", notes:
`Source: the Unit IV section of the course question bank. Questions 1 to 7 are long answers (5 marks: the key points; 14 marks: the full answer; 12 in the CA test). The tag beside each question is the session that teaches it.

A good 14-mark answer: a definition, a diagram, an example program with its output, a table, and a one-line conclusion. Underline the keywords.

Questions 8 to 12 (differentiate): answer as a table of 5 or 6 rows.

Program questions in the bank, by topic. File handling: write two lines and read them back; a shopping list typed by the user; a visitors' register (append); count lines and words; marks file with average and topper; the File class. Cloning: a student with an array of marks; an object with an Address; repeat an online order; a playlist in an ArrayList. Reflection: class name, parent, fields and a method called by name; the real class of an Animal reference; a private field with setAccessible(true); a remote control. Serialization: a Student stored by one program and read by another; a player with a transient password; Pet and Collar; a list of students; the student register. Generics: Box<T>; Pair and a method that prints any array; a total with ArrayList<Integer>; the largest item with a bounded type.` });
  s.card(0.6, 1.3, 7.55, 4.65); s.head(0.85, 1.45, 7.05, "LONG ANSWERS  •  5 OR 14 MARKS", C.navy);
  [["Explain file handling in Java with a program to write data to a file and read it back.", "S32-33"], ["Explain byte streams and character streams in Java with examples.", "S33"], ["What is cloning? Explain shallow and deep cloning with a diagram and a program.", "S34"], ["What is reflection? Explain how the fields and methods of a class are examined at run time with a program.", "S35"], ["What is serialization? Explain serialization and deserialization with a program to store a Student object in a file and read it back.", "S36"], ["What are generics? Explain generic classes and generic methods with examples.", "S37"], ["Explain bounded types and wildcards in generics with examples.", "S37"]].forEach(([q, t], i) => {
    const y = 1.92 + i * 0.565; s.num(0.85, y + 0.05, i + 1, C.blue); s.text(1.4, y, 5.55, 0.52, q, { fontSize: 12, valign: "middle" }); s.head(7.05, y + 0.08, 0.85, t, C.blue);
  });
  s.card(8.35, 1.3, 4.4, 3.3); s.head(8.6, 1.45, 3.9, "DIFFERENTIATE", "1B8D99");
  ["Shallow copy and deep copy", "Character stream and byte stream", "Serialization and deserialization", "Serializable and Cloneable", "A raw ArrayList and a generic ArrayList"].forEach((q, i) => {
    const y = 1.93 + i * 0.52; s.num(8.6, y + 0.03, i + 8, "1B8D99"); s.text(9.15, y, 3.5, 0.46, q, { fontSize: 12.5, valign: "middle" });
  });
  s.list(8.35, 4.75, 4.4, 1.2, "PROGRAMS", C.green, ["23 in the bank; the list is in the notes."], { size: 13 });
  s.key(6.05, "5 marks: the key points. 14 marks: definition, diagram, program with output, table, conclusion.");

  s = slide({ title: "Summary: Unit IV on one slide", tag: "WRAP UP", notes:
`Close the unit by asking students to give one sentence for each bullet without looking.

One-minute paper: 'Which idea of this unit is still unclear?' Collect the papers and start the next class with the two most common answers.

Coming next, Unit V: windows and graphics. Frames, fonts, colours, shapes, layout managers and events.` });
  s.list(0.6, 1.3, 5.95, 4.05, "FILES AND COPIES  (S32 TO S34)", C.blue, ["A stream carries data one way: characters for text, bytes for the rest.", "try ( ... ) closes the file; until then the text may wait in a buffer.", "FileWriter(name, true) adds at the end.", "Shallow copy: inner objects are shared.", "Deep copy: inner objects are cloned too."], { size: 15 });
  s.list(6.8, 1.3, 5.95, 4.05, "OBJECTS AND TYPES  (S35 TO S37)", C.purple, ["Reflection: the Class object tells a class's fields and methods.", "Serialization: writeObject() saves, readObject() brings back.", "transient fields are not saved.", "Generics: Box<T> leaves the type open; the compiler checks it.", "A bound says what T can do."], { size: 15 });
  s.box(0.6, 5.55, 12.15, 1.2, "", C.navy, { fill: C.navy });
  s.T([{ text: "Practise in the lab: run, predict, fix and extend every program on these slides.", options: { bold: true, breakLine: true } }, { text: "Next: syllabus Unit V (frames, fonts, colours, shapes, layout managers, events).", options: { fontSize: 13 } }], { x: 0.9, y: 5.6, w: 11.6, h: 1.1, fontSize: 17, color: C.white, valign: "middle" });
}

module.exports = { programs: P, build, title: "Unit IV: Java Advanced Features", footer: "UNIT IV  •  OBJECT ORIENTED PROGRAMMING WITH JAVA", file: "Unit_4_Java_Advanced_Features" };
