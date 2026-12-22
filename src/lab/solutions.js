// ── Lab model programs (AUTHOR ONLY) ──
// Never imported by the site: only by labSelfTest.js (browser console) and by
// tools/buildStarters.mjs and tools/buildLabSolutionsGs.mjs. So the full programs
// are not in the published site; teacher accounts get them from the backend
// (LabSolutions.gs, generated from this file; LabModelPrograms.gs).
//
// A line ending in  //@ <hint>  is one the student types: in the editor it becomes
//   <same indent>// ✎ <hint>
// Every other line (including the // Step comments) is already in the editor.
// After changing anything here, run:  node src/lab/tools/buildStarters.mjs
//   and  node src/lab/tools/buildLabSolutionsGs.mjs  (then paste LabSolutions.gs into Apps Script)
// Typed lines: plain ASCII only, no decorative symbols (CLAUDE.md, type-friendly characters).

export const SOLUTIONS = {
  LabExp1: [String.raw`import java.math.BigDecimal;
import java.util.Scanner; // Scanner reads what the user types (it lives in java.util)

public class FractionConverter { //@ the class line: public class FractionConverter, then {

    // Step 5: Euclid's rule: gcd(a, 0) = a, and gcd(a, b) = gcd(b, a % b)
    static long gcd(long a, long b) {
        if (b == 0) {
            return a; //@ Step 5: when b is 0, the answer is a
        }
        return gcd(b, a % b); //@ Step 5: otherwise call gcd again with b and a % b
    }

    public static void main(String[] args) {
        // System.in is the keyboard, as System.out is the screen. Make one Scanner, use it for every read:

        // sc.nextInt() a whole number, sc.nextDouble() a decimal, sc.next() one word, sc.nextLine() a whole line.

        Scanner sc = new Scanner(System.in);
        while (true) {
            // Step 1: ask for a number and read it as text
            System.out.print("Enter a decimal number (q to quit): ");
            String text = sc.next(); //@ Step 1: read the next word into a String called text
            // Step 2: q stops the program
            if (text.equalsIgnoreCase("q")) { //@ Step 2: if text is q (small or capital)
                break;
            }
            try {
                // Step 3: BigDecimal keeps every digit; n = digits after the point
                BigDecimal value = new BigDecimal(text); //@ Step 3: make a BigDecimal called value from text
                int n = Math.max(value.scale(), 0); //@ Step 3: n = the scale of value (never below 0)
                // Step 4: numerator = the number with the point moved n places right, denominator = 10 to the power n
                long numerator = value.movePointRight(n).longValueExact(); //@ Step 4: numerator = value with the point moved n places right, as a long
                long denominator = (long) Math.pow(10, n); //@ Step 4: denominator = 10 to the power n, cast to long
                // Step 5: g = GCD of the numerator (without its sign) and the denominator
                long g = gcd(Math.abs(numerator), denominator); //@ Step 5: g = gcd of the absolute numerator and the denominator
                // Step 6: divide both by g and print the fraction
                numerator = numerator / g; //@ Step 6: divide the numerator by g
                denominator = denominator / g; //@ Step 6: divide the denominator by g
                System.out.println(text + " = " + numerator + "/" + denominator); //@ Step 6: print text = numerator/denominator
                // Step 7: a top-heavy fraction is also shown as a mixed fraction
                if (Math.abs(numerator) > denominator && denominator != 1) {
                    long whole = numerator / denominator; //@ Step 7: whole part = numerator divided by denominator
                    long rest = Math.abs(numerator % denominator); //@ Step 7: rest = the remainder, without its sign
                    System.out.println("Mixed fraction = " + whole + " " + rest + "/" + denominator);
                }
            } catch (NumberFormatException e) {
                System.out.println("Invalid number, try again.");
            }
            // Step 8: the while loop goes back to Step 1
        }
        sc.close();
    }
}`],

  LabExp2: [String.raw`import java.util.Scanner; // Scanner reads what the user types (it lives in java.util)

class MyStack {
    private int[] data;
    private int top;

    // Step 1: an array of the given capacity; top = -1 means empty
    MyStack(int capacity) {
        data = new int[capacity]; //@ Step 1: data = a new int array of size capacity
        top = -1; //@ Step 1: the stack starts empty: top is -1
    }

    // Step 3: push
    void push(int value) {
        if (top == data.length - 1) { //@ Step 3: if top is at the last index, the stack is full
            System.out.println("Stack Overflow! Cannot push " + value);
        } else {
            top = top + 1; //@ Step 3: move top up by one
            data[top] = value; //@ Step 3: store value at data[top]
            System.out.println(value + " pushed into the stack"); //@ Step 3: print value pushed into the stack
        }
    }

    // Step 4: pop
    void pop() {
        if (top == -1) { //@ Step 4: if top is -1, the stack is empty
            System.out.println("Stack Underflow! The stack is empty"); //@ Step 4: print the underflow message
        } else {
            System.out.println(data[top] + " popped from the stack"); //@ Step 4: print data[top] popped from the stack
            top = top - 1; //@ Step 4: move top down by one
        }
    }

    // Step 5: display from top to bottom
    void display() {
        if (top == -1) {
            System.out.println("Stack is empty");
            return;
        }
        System.out.print("Stack (top to bottom): ");
        for (int i = top; i >= 0; i--) { //@ Step 5: i goes from top down to 0
            System.out.print(data[i] + " "); //@ Step 5: print data[i] and a space
        }
        System.out.println();
    }
}

public class StackDemo {
    public static void main(String[] args) { //@ the main method line
        // System.in is the keyboard, as System.out is the screen. Make one Scanner, use it for every read:

        // sc.nextInt() a whole number, sc.nextDouble() a decimal, sc.next() one word, sc.nextLine() a whole line.

        Scanner sc = new Scanner(System.in);
        MyStack stack = new MyStack(5); //@ Step 1: a MyStack called stack with capacity 5
        int choice;
        do {
            // Step 2: show the menu and read the choice
            System.out.println("1. Push 2. Pop 3. Display 4. Exit");
            System.out.print("Enter your choice: ");
            choice = sc.nextInt(); //@ Step 2: read the choice
            switch (choice) {
                case 1:
                    System.out.print("Enter the element: ");
                    stack.push(sc.nextInt()); //@ Step 3: push the next number the user types
                    break;
                case 2:
                    stack.pop(); //@ Step 4: pop
                    break;
                case 3:
                    stack.display(); //@ Step 5: display
                    break;
                case 4:
                    System.out.println("Exiting");
                    break;
                default:
                    System.out.println("Invalid choice");
            }
            // Step 6: repeat until the choice is 4
        } while (choice != 4); //@ Step 6: close the do block and repeat while choice is not 4
        sc.close();
    }
}`],

  LabExp3: [String.raw`import java.util.ArrayList;
import java.util.Scanner; // Scanner reads what the user types (it lives in java.util)

class IntegerList {
    // the numbers are kept in an ArrayList
    private ArrayList<Integer> list = new ArrayList<>();

    void add(int value) {
        list.add(value); //@ Step 2: add value to list
    }

    // Step 4: bubble sort, smallest first
    void sort() {
        int n = list.size();
        for (int i = 0; i < n - 1; i++) { //@ Step 4: n - 1 passes: i from 0 while i < n - 1
            for (int j = 0; j < n - i - 1; j++) { //@ Step 4: j from 0 while j < n - i - 1
                if (list.get(j) > list.get(j + 1)) { //@ Step 4: if element j is bigger than element j + 1
                    int temp = list.get(j); //@ Step 4: swap, 1 of 3: keep element j in temp
                    list.set(j, list.get(j + 1)); //@ Step 4: swap, 2 of 3: element j becomes element j + 1
                    list.set(j + 1, temp); //@ Step 4: swap, 3 of 3: element j + 1 becomes temp
                }
            }
        }
    }

    // Step 5: largest and smallest
    int max() {
        int m = list.get(0); //@ Step 5: m starts as the first element
        for (int x : list) {
            if (x > m) { //@ Step 5: a bigger x?
                m = x;
            }
        }
        return m;
    }

    int min() {
        int m = list.get(0); //@ Step 5: m starts as the first element
        for (int x : list) {
            if (x < m) { //@ Step 5: a smaller x?
                m = x;
            }
        }
        return m;
    }

    // Step 6: total and average
    int sum() {
        int s = 0;
        for (int x : list) { //@ Step 6: for each x in list
            s = s + x; //@ Step 6: add x to s
        }
        return s;
    }

    double avg() {
        return (double) sum() / list.size(); //@ Step 6: sum as a double, divided by the size of the list
    }

    public String toString() {
        return list.toString();
    }
}

public class IntegerListDemo {
    public static void main(String[] args) {
        // System.in is the keyboard, as System.out is the screen. Make one Scanner, use it for every read:

        // sc.nextInt() a whole number, sc.nextDouble() a decimal, sc.next() one word, sc.nextLine() a whole line.

        Scanner sc = new Scanner(System.in);
        // Step 1: an empty list
        IntegerList numbers = new IntegerList();
        // Step 2: read n, then the n integers
        System.out.print("Enter the number of elements: ");
        int n = sc.nextInt();
        System.out.print("Enter " + n + " integers: ");
        for (int i = 0; i < n; i++) {
            numbers.add(sc.nextInt()); //@ Step 2: add the next number to numbers
        }
        // Step 3: the list as it was typed
        System.out.println("Original list: " + numbers); //@ Step 3: print Original list: and the list
        // Step 4: sort, then print again
        numbers.sort(); //@ Step 4: sort the list
        System.out.println("Sorted list: " + numbers);
        // Step 5: largest and smallest
        System.out.println("Maximum: " + numbers.max()); //@ Step 5: print Maximum: and the largest
        System.out.println("Minimum: " + numbers.min()); //@ Step 5: print Minimum: and the smallest
        // Step 6: total and average
        System.out.println("Sum: " + numbers.sum()); //@ Step 6: print Sum: and the total
        System.out.printf("Average: %.2f%n", numbers.avg());
        sc.close();
    }
}`],

  LabExp4: [String.raw`class CricketPlayer {
    // Step 1: five private fields
    private String name;
    private int age; //@ Step 1: a private int called age
    private int totalRuns;
    private int totalBoundaries;
    private String teamName; //@ Step 1: a private String called teamName

    // Step 1: the constructor copies its parameters into the fields
    CricketPlayer(String name, int age, int totalRuns, int totalBoundaries, String teamName) {
        this.name = name; //@ Step 1: copy name into this.name
        this.age = age;
        this.totalRuns = totalRuns; //@ Step 1: copy totalRuns into this.totalRuns
        this.totalBoundaries = totalBoundaries;
        this.teamName = teamName; //@ Step 1: copy teamName into this.teamName
    }

    // Step 2: all five values in one readable line
    @Override
    public String toString() {
        return name + ", Age " + age + ", Runs " + totalRuns + ", Boundaries " + totalBoundaries + ", Team " + teamName; //@ Step 2: return name, Age, Runs, Boundaries, Team as in the expected output
    }

    @Override //@ Step 3: this method overrides Object's equals
    public boolean equals(Object obj) {
        // Step 3: the very same object
        if (this == obj) { //@ Step 3: if this and obj are the same object
            return true; //@ Step 3: then they are equal
        }
        // Step 4: nothing, or an object of another class
        if (obj == null || getClass() != obj.getClass()) { //@ Step 4: if obj is null or its class is not this class
            return false; //@ Step 4: then they are not equal
        }
        // Step 5: compare every field
        CricketPlayer other = (CricketPlayer) obj; //@ Step 5: cast obj to a CricketPlayer called other
        return age == other.age //@ Step 5: return age == other.age (the line continues below)
                && totalRuns == other.totalRuns
                && totalBoundaries == other.totalBoundaries
                && name.equals(other.name) //@ Step 5: and the names are equal (Strings use equals)
                && teamName.equals(other.teamName);
    }

    // Step 6: equal players must give equal hash codes (add up the fields equals compares)
    @Override
    public int hashCode() {
        return name.hashCode() + age + totalRuns + totalBoundaries + teamName.hashCode(); //@ Step 6: return the hash codes of name and teamName plus the three numbers, added up
    }
} //@ close the class CricketPlayer

public class CricketPlayerDemo {
    public static void main(String[] args) {
        // Step 7: two players with the same data, and one with different data
        CricketPlayer p1 = new CricketPlayer("Arjun Kumar", 27, 5420, 610, "Chennai Kings");
        CricketPlayer p2 = new CricketPlayer("Arjun Kumar", 27, 5420, 610, "Chennai Kings");
        CricketPlayer p3 = new CricketPlayer("Vikram Rao", 31, 7815, 842, "Mumbai Stars");
        System.out.println("Player 1: " + p1);
        System.out.println("Player 2: " + p2);
        System.out.println("Player 3: " + p3);
        System.out.println("p1 == p2: " + (p1 == p2)); //@ Step 7: print p1 == p2: and the result of p1 == p2
        System.out.println("p1.equals(p2): " + p1.equals(p2)); //@ Step 7: print p1.equals(p2): and the result
        System.out.println("p1.equals(p3): " + p1.equals(p3));
        System.out.println("Same hash code: " + (p1.hashCode() == p2.hashCode()));
    }
}`],

  LabExp5: [String.raw`// Step 1: a thread made by extending the Thread class: prints 1 to 100
class IncreasingThread extends Thread { //@ Step 1: class IncreasingThread that extends Thread
    public void run() { //@ Step 1: the run method
        for (int i = 1; i <= 100; i++) { //@ Step 1: i from 1 to 100
            System.out.println("Thread class: " + i);
        }
    }
}

// Step 2: a task made by implementing Runnable: prints 100 down to 1
class DecreasingTask implements Runnable { //@ Step 2: class DecreasingTask that implements Runnable
    public void run() {
        for (int i = 100; i >= 1; i--) { //@ Step 2: i from 100 down to 1
            System.out.println("Runnable class: " + i);
        }
    }
}

public class ThreadDemo { //@ the class line: public class ThreadDemo, then {
    public static void main(String[] args) throws InterruptedException {
        // Step 3: t1 from the Thread subclass, t2 from a Thread that runs the Runnable
        Thread t1 = new IncreasingThread(); //@ Step 3: t1 = a new IncreasingThread
        Thread t2 = new Thread(new DecreasingTask()); //@ Step 3: t2 = a new Thread given a new DecreasingTask
        // Step 4: start() runs run() in a new thread
        t1.start(); //@ Step 4: start t1
        t2.start(); //@ Step 4: start t2
        // Step 5: main waits for both threads to finish
        t1.join(); //@ Step 5: wait for t1
        t2.join(); //@ Step 5: wait for t2
        // Step 6
        System.out.println("Both threads have finished.");
    }
}`],

  LabExp6: [
    String.raw`import java.io.FileOutputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner; // Scanner reads what the user types (it lives in java.util)

// Step 1: a Student that Java can turn into bytes (Serializable)
class Student implements Serializable { //@ Step 1: class Student that implements Serializable
    private static final long serialVersionUID = 1L; //@ Step 1: the version number: private static final long serialVersionUID = 1L;
    private int rollNo;
    private String name;
    private String department;
    private double cgpa;

    Student(int rollNo, String name, String department, double cgpa) {
        this.rollNo = rollNo; //@ Step 1: copy rollNo into this.rollNo
        this.name = name; //@ Step 1: copy name into this.name
        this.department = department;
        this.cgpa = cgpa; //@ Step 1: copy cgpa into this.cgpa
    }

    void display() {
        System.out.println("Roll No: " + rollNo);
        System.out.println("Name: " + name);
        System.out.println("Department: " + department);
        System.out.println("CGPA: " + cgpa);
    }
}

public class WriteStudent {
    public static void main(String[] args) { //@ the main method line
        // System.in is the keyboard, as System.out is the screen. Make one Scanner, use it for every read:

        // sc.nextInt() a whole number, sc.nextDouble() a decimal, sc.next() one word, sc.nextLine() a whole line.

        Scanner sc = new Scanner(System.in);
        // Step 2: read the four details and make the object
        System.out.print("Enter roll number: ");
        int roll = sc.nextInt(); //@ Step 2: read the roll number (an int)
        sc.nextLine(); //@ Step 2: read away the Enter left after the number
        System.out.print("Enter name: ");
        String name = sc.nextLine(); //@ Step 2: read the whole name line
        System.out.print("Enter department: ");
        String dept = sc.nextLine(); //@ Step 2: read the department line into dept
        System.out.print("Enter CGPA: ");
        double cgpa = sc.nextDouble(); //@ Step 2: read the CGPA (a double)
        Student s = new Student(roll, name, dept, cgpa); //@ Step 2: make a Student called s from the four values
        // Step 3: save the object in the file student.dat
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("student.dat"))) { //@ Step 3: open an ObjectOutputStream called out on a new FileOutputStream("student.dat")
            out.writeObject(s); //@ Step 3: write the object s
            System.out.println("Student object stored in student.dat"); //@ Step 3: say it was stored in student.dat
        } catch (Exception e) {
            System.out.println("Error: " + e);
        }
        sc.close();
    }
}`,
    String.raw`import java.io.FileInputStream;
import java.io.ObjectInputStream;
import java.io.Serializable;

// The same Student class as in WriteStudent: same fields, same serialVersionUID.
// If they differ, Java refuses to read the file.
class Student implements Serializable {
    private static final long serialVersionUID = 1L;
    private int rollNo;
    private String name;
    private String department;
    private double cgpa;

    Student(int rollNo, String name, String department, double cgpa) {
        this.rollNo = rollNo;
        this.name = name;
        this.department = department;
        this.cgpa = cgpa;
    }

    void display() {
        System.out.println("Roll No: " + rollNo);
        System.out.println("Name: " + name);
        System.out.println("Department: " + department);
        System.out.println("CGPA: " + cgpa);
    }
}

public class ReadStudent {
    public static void main(String[] args) {
        // Step 5: open student.dat and read the object back
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("student.dat"))) { //@ Step 5: open an ObjectInputStream called in on a FileInputStream("student.dat")
            Object obj = in.readObject(); //@ Step 5: read the object into an Object called obj
            // Step 6: cast it back to Student and display it
            Student s = (Student) obj; //@ Step 6: cast obj to a Student called s
            System.out.println("Student object read from student.dat"); //@ Step 6: say it was read from student.dat
            s.display(); //@ Step 6: display s
        } catch (Exception e) {
            System.out.println("Error: " + e);
        }
    }
}`,
  ],

  LabExp7: [String.raw`// Step 1: a counter with a count and an increment() every counter must have
abstract class Counter {
    int count = 0;
    abstract void increment(); //@ Step 1: an abstract method increment() with no body
}

// Step 2: NOT synchronized: two threads can overwrite each other's update
class UnsafeCounter extends Counter {
    void increment() {
        int temp = count; //@ Step 2: read: copy count into temp
        Thread.yield(); //@ Step 2: let the other thread run in between
        count = temp + 1; //@ Step 2: write back: count becomes temp + 1
    }
}

// Step 3: the same three lines, but synchronized: one thread at a time
class SafeCounter extends Counter {
    synchronized void increment() { //@ Step 3: the same method header, marked synchronized
        int temp = count;
        Thread.yield();
        count = temp + 1;
    }
}

// Step 4: the job each thread does: call increment() 10000 times on the shared counter
class CountTask implements Runnable { //@ Step 4: class CountTask that implements Runnable
    Counter counter;

    CountTask(Counter counter) {
        this.counter = counter;
    }

    public void run() { //@ Step 4: the run method
        for (int i = 0; i < 10000; i++) {
            counter.increment(); //@ Step 4: one increment of the shared counter
        }
    }
}

public class SynchronizationDemo {
    // Step 5: two threads run the same task on the same counter
    static int runTwoThreads(Counter counter) throws InterruptedException {
        CountTask task = new CountTask(counter); //@ Step 5: task = a new CountTask for this counter
        Thread t1 = new Thread(task); //@ Step 5: t1 = a new Thread running task
        Thread t2 = new Thread(task); //@ Step 5: t2 = a new Thread running the same task
        t1.start(); //@ Step 5: start t1
        t2.start(); //@ Step 5: start t2
        t1.join(); //@ Step 5: wait for t1
        t2.join(); //@ Step 5: wait for t2
        return counter.count; //@ Step 5: return the final count
    }

    public static void main(String[] args) throws InterruptedException {
        // Step 6: compare both counters with 20000
        System.out.println("Expected final count: 20000"); //@ Step 6: print Expected final count: 20000
        System.out.println("Without synchronisation: " + runTwoThreads(new UnsafeCounter()));
        System.out.println("With synchronized method: " + runTwoThreads(new SafeCounter())); //@ Step 6: print With synchronized method: and the count of a new SafeCounter
    }
}`],

  LabExp8: [String.raw`// Step 1: Address can be cloned
class Address implements Cloneable { //@ Step 1: class Address that implements Cloneable
    String city;
    String pincode;

    Address(String city, String pincode) {
        this.city = city; //@ Step 1: copy city into this.city
        this.pincode = pincode;
    }

    @Override
    protected Object clone() throws CloneNotSupportedException { //@ Step 1: the clone method header (protected, returns Object, throws CloneNotSupportedException)
        return super.clone(); //@ Step 1: return the copy made by super.clone()
    }

    public String toString() {
        return city + " - " + pincode;
    }
}

// Step 2: Employee can be cloned too, and it has an Address inside
class Employee implements Cloneable { //@ Step 2: class Employee that implements Cloneable
    int id;
    String name;
    Address address;

    Employee(int id, String name, Address address) {
        this.id = id;
        this.name = name;
        this.address = address; //@ Step 2: copy address into this.address
    }

    // Step 3: shallow copy: both employees share the SAME Address object
    Employee shallowClone() throws CloneNotSupportedException {
        return (Employee) super.clone(); //@ Step 3: return super.clone() cast to Employee
    }

    // Step 4: deep copy: the copy gets its OWN Address object
    Employee deepClone() throws CloneNotSupportedException {
        Employee copy = (Employee) super.clone(); //@ Step 4: copy = super.clone() cast to Employee
        copy.address = (Address) address.clone(); //@ Step 4: give copy a clone of the address
        return copy; //@ Step 4: return copy
    }

    public String toString() {
        return "Employee [id=" + id + ", name=" + name + ", address=" + address + "]";
    }
} //@ close the class Employee

public class CloneDemo {
    public static void main(String[] args) throws CloneNotSupportedException {
        // Step 5: the original and its two copies
        Employee original = new Employee(101, "Ravi", new Address("Trichy", "620015"));
        Employee shallow = original.shallowClone(); //@ Step 5: shallow = a shallow clone of original
        Employee deep = original.deepClone(); //@ Step 5: deep = a deep clone of original
        System.out.println("Before modification");
        System.out.println("Original: " + original);
        System.out.println("Shallow: " + shallow); //@ Step 5: print Shallow: and the shallow copy
        System.out.println("Deep: " + deep);
        // Step 6: change the original, then print all three again
        original.name = "Kumar"; //@ Step 6: change the original's name to Kumar
        original.address.city = "Chennai"; //@ Step 6: change the original's city to Chennai
        System.out.println("After modifying the original");
        System.out.println("Original: " + original);
        System.out.println("Shallow: " + shallow);
        System.out.println("Deep: " + deep);
    }
}`],

  LabExp9: [String.raw`import java.awt.BorderLayout;
import java.awt.Color;
import java.awt.GridLayout;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import javax.swing.*;

// Step 1: a panel that listens to its own button
public class CurrencyConverter extends JPanel implements ActionListener { //@ Step 1: public class CurrencyConverter that extends JPanel and implements ActionListener
    // Sample fixed rates: the value of 1 unit of each currency in INR
    static final String[] CODES = {"INR", "USD", "EUR", "GBP", "JPY", "AED"};
    static final double[] IN_INR = {1.0, 83.50, 90.20, 105.40, 0.56, 22.74};

    JTextField amountField = new JTextField(10);
    JComboBox<String> fromBox = new JComboBox<>(CODES);
    JComboBox<String> toBox = new JComboBox<>(CODES);
    JButton convertButton = new JButton("Convert"); //@ Step 1: a JButton called convertButton with the text Convert
    JLabel resultLabel = new JLabel("Result will be shown here", JLabel.CENTER);

    // Step 2: lay out the parts and register the listener
    public CurrencyConverter() {
        setLayout(new BorderLayout(10, 10)); //@ Step 2: this panel uses a BorderLayout with gaps 10, 10
        setBorder(BorderFactory.createEmptyBorder(15, 15, 15, 15));
        JPanel form = new JPanel(new GridLayout(4, 2, 10, 10)); //@ Step 2: form = a new JPanel with a GridLayout of 4 rows, 2 columns, gaps 10, 10
        form.add(new JLabel("Amount:"));
        form.add(amountField); //@ Step 2: add amountField to form
        form.add(new JLabel("From currency:"));
        form.add(fromBox);
        form.add(new JLabel("To currency:"));
        form.add(toBox);
        form.add(new JLabel(""));
        form.add(convertButton); //@ Step 2: add convertButton to form
        add(form, BorderLayout.CENTER); //@ Step 2: put form in the CENTER of this panel
        add(resultLabel, BorderLayout.SOUTH); //@ Step 2: put resultLabel at the SOUTH of this panel
        toBox.setSelectedIndex(1);
        convertButton.addActionListener(this); //@ Step 2: register this panel as the button's listener
    }

    public void actionPerformed(ActionEvent e) { //@ Steps 3 to 5 run when the button is clicked: the actionPerformed header
        try {
            // Step 3: read the amount
            double amount = Double.parseDouble(amountField.getText().trim()); //@ Step 3: amount = the field's text, trimmed, as a double
            int from = fromBox.getSelectedIndex(); //@ Step 3: from = the index chosen in fromBox
            int to = toBox.getSelectedIndex(); //@ Step 3: to = the index chosen in toBox
            // Step 4: convert through rupees
            double result = amount * IN_INR[from] / IN_INR[to]; //@ Step 4: result = amount times the from rate, divided by the to rate
            // Step 5: show the result in green
            resultLabel.setForeground(new Color(0, 100, 0));
            resultLabel.setText(String.format("%.2f %s = %.2f %s", amount, CODES[from], result, CODES[to]));
        } catch (NumberFormatException ex) {
            // Step 5: not a number: a red message
            resultLabel.setForeground(Color.RED); //@ Step 5: make the label's text red
            resultLabel.setText("Please enter a valid amount"); //@ Step 5: show Please enter a valid amount
        }
    }

    // Step 6: a window that holds the panel
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame frame = new JFrame("Currency Converter");
            frame.add(new CurrencyConverter()); //@ Step 6: add a new CurrencyConverter to the frame
            frame.pack();
            frame.setLocationRelativeTo(null);
            frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            frame.setVisible(true); //@ Step 6: make the frame visible
        });
    }
}`],

  LabExp10: [String.raw`import java.awt.BorderLayout;
import java.awt.Color;
import java.awt.Dimension;
import java.awt.Font;
import java.awt.GridLayout;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import javax.swing.*;

// Step 1: a panel with a sample label and the lists to choose from
public class FontColorDemo extends JPanel implements ActionListener {
    String[] fontNames = {"Serif", "SansSerif", "Monospaced", "Dialog"};
    Integer[] sizes = {12, 16, 20, 24, 32};
    String[] colorNames = {"Black", "Red", "Blue", "Green", "Magenta"};
    Color[] colors = {Color.BLACK, Color.RED, Color.BLUE, new Color(0, 128, 0), Color.MAGENTA};
    String[] bgNames = {"White", "Yellow", "Light Gray", "Cyan", "Pink"};
    Color[] bgColors = {Color.WHITE, Color.YELLOW, Color.LIGHT_GRAY, Color.CYAN, Color.PINK};

    JLabel sample = new JLabel("Java Fonts and Colors", JLabel.CENTER);
    JComboBox<String> fontBox = new JComboBox<>(fontNames);
    JComboBox<Integer> sizeBox = new JComboBox<>(sizes);
    JComboBox<String> colorBox = new JComboBox<>(colorNames);
    JComboBox<String> bgBox = new JComboBox<>(bgNames);
    JCheckBox boldBox = new JCheckBox("Bold");
    JCheckBox italicBox = new JCheckBox("Italic"); //@ Step 1: a JCheckBox called italicBox with the text Italic

    public FontColorDemo() {
        setLayout(new BorderLayout(10, 10));
        setBorder(BorderFactory.createEmptyBorder(15, 15, 15, 15));
        // Step 2: an opaque label, so its background colour shows
        sample.setOpaque(true); //@ Step 2: make sample opaque
        sample.setBorder(BorderFactory.createLineBorder(Color.GRAY));
        sample.setPreferredSize(new Dimension(420, 90));
        // Step 2: the controls in a 3 x 4 grid
        JPanel controls = new JPanel(new GridLayout(3, 4, 8, 8));
        controls.add(new JLabel("Font:"));
        controls.add(fontBox); //@ Step 2: add fontBox to controls
        controls.add(new JLabel("Size:"));
        controls.add(sizeBox);
        controls.add(new JLabel("Text colour:"));
        controls.add(colorBox);
        controls.add(new JLabel("Background:"));
        controls.add(bgBox);
        controls.add(new JLabel("Style:"));
        controls.add(boldBox); //@ Step 2: add boldBox to controls
        controls.add(italicBox);
        add(sample, BorderLayout.NORTH); //@ Step 2: put sample at the NORTH of this panel
        add(controls, BorderLayout.CENTER);
        // Step 3: one listener (this panel) for every control
        fontBox.addActionListener(this); //@ Step 3: register this panel with fontBox
        sizeBox.addActionListener(this);
        colorBox.addActionListener(this); //@ Step 3: register this panel with colorBox
        bgBox.addActionListener(this);
        boldBox.addActionListener(this); //@ Step 3: register this panel with boldBox
        italicBox.addActionListener(this);
        applyChanges();
    }

    void applyChanges() {
        // Step 4: build the style from the two check boxes
        int style = Font.PLAIN; //@ Step 4: style starts as Font.PLAIN
        if (boldBox.isSelected()) {
            style = style | Font.BOLD; //@ Step 4: add Font.BOLD to style with |
        }
        if (italicBox.isSelected()) {
            style = style | Font.ITALIC; //@ Step 4: add Font.ITALIC to style with |
        }
        // Step 5: a new Font from the chosen name, style and size, and the chosen colours
        String name = (String) fontBox.getSelectedItem(); //@ Step 5: name = the item chosen in fontBox, cast to String
        int size = (Integer) sizeBox.getSelectedItem(); //@ Step 5: size = the item chosen in sizeBox, cast to Integer
        sample.setFont(new Font(name, style, size)); //@ Step 5: set sample's font to a new Font(name, style, size)
        sample.setForeground(colors[colorBox.getSelectedIndex()]); //@ Step 5: text colour = colors at the index chosen in colorBox
        sample.setBackground(bgColors[bgBox.getSelectedIndex()]); //@ Step 5: background = bgColors at the index chosen in bgBox
    }

    // Step 6: every change calls applyChanges()
    public void actionPerformed(ActionEvent e) {
        applyChanges(); //@ Step 6: call applyChanges
    }

    // Step 6: a window that holds the panel
    public static void main(String[] args) { //@ the main method line
        SwingUtilities.invokeLater(() -> {
            JFrame frame = new JFrame("Fonts and Colors");
            frame.add(new FontColorDemo());
            frame.pack(); //@ Step 6: pack the frame to fit its contents
            frame.setLocationRelativeTo(null);
            frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            frame.setVisible(true);
        });
    }
}`],
};
