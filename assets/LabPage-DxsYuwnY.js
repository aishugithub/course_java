import{r as k,j as e,u as be,T as tt,G as ae,C as lt,l as dt,s as ct}from"./index-CtHOPe_a.js";import{T as t,M as J,t as O,r as ht,a as ye,c as me,n as se,d as fe,p as pt,s as ut,u as mt,w as bt,o as gt,C as N,b as nt,m as xe,W as yt,S as ft,R as xt,e as St,f as wt,g as vt,h as jt,i as kt,j as Lt,F as X,k as Se,l as Tt}from"./CodeExercise-BHfcbZHA.js";import{EXPERIMENTS as Et}from"./experiments-CsHZWKs_.js";import{u as Ct,a as At}from"./programs-DUjQPbDE.js";const Ft={LabExp1:[`import java.math.BigDecimal;
import java.util.Scanner; // Scanner reads what the user types (it lives in java.util)

// ✎ the class line: public class FractionConverter, then {

    // Step 5: Euclid's rule: gcd(a, 0) = a, and gcd(a, b) = gcd(b, a % b)
    static long gcd(long a, long b) {
        if (b == 0) {
            // ✎ Step 5: when b is 0, the answer is a
        }
        // ✎ Step 5: otherwise call gcd again with b and a % b
    }

    public static void main(String[] args) {
        // System.in is the keyboard, as System.out is the screen. Make one Scanner, use it for every read:

        // sc.nextInt() a whole number, sc.nextDouble() a decimal, sc.next() one word, sc.nextLine() a whole line.

        Scanner sc = new Scanner(System.in);
        while (true) {
            // Step 1: ask for a number and read it as text
            System.out.print("Enter a decimal number (q to quit): ");
            // ✎ Step 1: read the next word into a String called text
            // Step 2: q stops the program
            // ✎ Step 2: if text is q (small or capital)
                break;
            }
            try {
                // Step 3: BigDecimal keeps every digit; n = digits after the point
                // ✎ Step 3: make a BigDecimal called value from text
                // ✎ Step 3: n = the scale of value (never below 0)
                // Step 4: numerator = the number with the point moved n places right, denominator = 10 to the power n
                // ✎ Step 4: numerator = value with the point moved n places right, as a long
                // ✎ Step 4: denominator = 10 to the power n, cast to long
                // Step 5: g = GCD of the numerator (without its sign) and the denominator
                // ✎ Step 5: g = gcd of the absolute numerator and the denominator
                // Step 6: divide both by g and print the fraction
                // ✎ Step 6: divide the numerator by g
                // ✎ Step 6: divide the denominator by g
                // ✎ Step 6: print text = numerator/denominator
                // Step 7: a top-heavy fraction is also shown as a mixed fraction
                if (Math.abs(numerator) > denominator && denominator != 1) {
                    // ✎ Step 7: whole part = numerator divided by denominator
                    // ✎ Step 7: rest = the remainder, without its sign
                    System.out.println("Mixed fraction = " + whole + " " + rest + "/" + denominator);
                }
            } catch (NumberFormatException e) {
                System.out.println("Invalid number, try again.");
            }
            // Step 8: the while loop goes back to Step 1
        }
        sc.close();
    }
}`],LabExp2:[`import java.util.Scanner; // Scanner reads what the user types (it lives in java.util)

class MyStack {
    private int[] data;
    private int top;

    // Step 1: an array of the given capacity; top = -1 means empty
    MyStack(int capacity) {
        // ✎ Step 1: data = a new int array of size capacity
        // ✎ Step 1: the stack starts empty: top is -1
    }

    // Step 3: push
    void push(int value) {
        // ✎ Step 3: if top is at the last index, the stack is full
            System.out.println("Stack Overflow! Cannot push " + value);
        } else {
            // ✎ Step 3: move top up by one
            // ✎ Step 3: store value at data[top]
            // ✎ Step 3: print value pushed into the stack
        }
    }

    // Step 4: pop
    void pop() {
        // ✎ Step 4: if top is -1, the stack is empty
            // ✎ Step 4: print the underflow message
        } else {
            // ✎ Step 4: print data[top] popped from the stack
            // ✎ Step 4: move top down by one
        }
    }

    // Step 5: display from top to bottom
    void display() {
        if (top == -1) {
            System.out.println("Stack is empty");
            return;
        }
        System.out.print("Stack (top to bottom): ");
        // ✎ Step 5: i goes from top down to 0
            // ✎ Step 5: print data[i] and a space
        }
        System.out.println();
    }
}

public class StackDemo {
    // ✎ the main method line
        // System.in is the keyboard, as System.out is the screen. Make one Scanner, use it for every read:

        // sc.nextInt() a whole number, sc.nextDouble() a decimal, sc.next() one word, sc.nextLine() a whole line.

        Scanner sc = new Scanner(System.in);
        // ✎ Step 1: a MyStack called stack with capacity 5
        int choice;
        do {
            // Step 2: show the menu and read the choice
            System.out.println("1. Push 2. Pop 3. Display 4. Exit");
            System.out.print("Enter your choice: ");
            // ✎ Step 2: read the choice
            switch (choice) {
                case 1:
                    System.out.print("Enter the element: ");
                    // ✎ Step 3: push the next number the user types
                    break;
                case 2:
                    // ✎ Step 4: pop
                    break;
                case 3:
                    // ✎ Step 5: display
                    break;
                case 4:
                    System.out.println("Exiting");
                    break;
                default:
                    System.out.println("Invalid choice");
            }
            // Step 6: repeat until the choice is 4
        // ✎ Step 6: close the do block and repeat while choice is not 4
        sc.close();
    }
}`],LabExp3:[`import java.util.ArrayList;
import java.util.Scanner; // Scanner reads what the user types (it lives in java.util)

class IntegerList {
    // the numbers are kept in an ArrayList
    private ArrayList<Integer> list = new ArrayList<>();

    void add(int value) {
        // ✎ Step 2: add value to list
    }

    // Step 4: bubble sort, smallest first
    void sort() {
        int n = list.size();
        // ✎ Step 4: n - 1 passes: i from 0 while i < n - 1
            // ✎ Step 4: j from 0 while j < n - i - 1
                // ✎ Step 4: if element j is bigger than element j + 1
                    // ✎ Step 4: swap, 1 of 3: keep element j in temp
                    // ✎ Step 4: swap, 2 of 3: element j becomes element j + 1
                    // ✎ Step 4: swap, 3 of 3: element j + 1 becomes temp
                }
            }
        }
    }

    // Step 5: largest and smallest
    int max() {
        // ✎ Step 5: m starts as the first element
        for (int x : list) {
            // ✎ Step 5: a bigger x?
                m = x;
            }
        }
        return m;
    }

    int min() {
        // ✎ Step 5: m starts as the first element
        for (int x : list) {
            // ✎ Step 5: a smaller x?
                m = x;
            }
        }
        return m;
    }

    // Step 6: total and average
    int sum() {
        int s = 0;
        // ✎ Step 6: for each x in list
            // ✎ Step 6: add x to s
        }
        return s;
    }

    double avg() {
        // ✎ Step 6: sum as a double, divided by the size of the list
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
            // ✎ Step 2: add the next number to numbers
        }
        // Step 3: the list as it was typed
        // ✎ Step 3: print Original list: and the list
        // Step 4: sort, then print again
        // ✎ Step 4: sort the list
        System.out.println("Sorted list: " + numbers);
        // Step 5: largest and smallest
        // ✎ Step 5: print Maximum: and the largest
        // ✎ Step 5: print Minimum: and the smallest
        // Step 6: total and average
        // ✎ Step 6: print Sum: and the total
        System.out.printf("Average: %.2f%n", numbers.avg());
        sc.close();
    }
}`],LabExp4:[`class CricketPlayer {
    // Step 1: five private fields
    private String name;
    // ✎ Step 1: a private int called age
    private int totalRuns;
    private int totalBoundaries;
    // ✎ Step 1: a private String called teamName

    // Step 1: the constructor copies its parameters into the fields
    CricketPlayer(String name, int age, int totalRuns, int totalBoundaries, String teamName) {
        // ✎ Step 1: copy name into this.name
        this.age = age;
        // ✎ Step 1: copy totalRuns into this.totalRuns
        this.totalBoundaries = totalBoundaries;
        // ✎ Step 1: copy teamName into this.teamName
    }

    // Step 2: all five values in one readable line
    @Override
    public String toString() {
        // ✎ Step 2: return name, Age, Runs, Boundaries, Team as in the expected output
    }

    // ✎ Step 3: this method overrides Object's equals
    public boolean equals(Object obj) {
        // Step 3: the very same object
        // ✎ Step 3: if this and obj are the same object
            // ✎ Step 3: then they are equal
        }
        // Step 4: nothing, or an object of another class
        // ✎ Step 4: if obj is null or its class is not this class
            // ✎ Step 4: then they are not equal
        }
        // Step 5: compare every field
        // ✎ Step 5: cast obj to a CricketPlayer called other
        // ✎ Step 5: return age == other.age (the line continues below)
                && totalRuns == other.totalRuns
                && totalBoundaries == other.totalBoundaries
                // ✎ Step 5: and the names are equal (Strings use equals)
                && teamName.equals(other.teamName);
    }

    // Step 6: equal players must give equal hash codes (add up the fields equals compares)
    @Override
    public int hashCode() {
        // ✎ Step 6: return the hash codes of name and teamName plus the three numbers, added up
    }
// ✎ close the class CricketPlayer

public class CricketPlayerDemo {
    public static void main(String[] args) {
        // Step 7: two players with the same data, and one with different data
        CricketPlayer p1 = new CricketPlayer("Arjun Kumar", 27, 5420, 610, "Chennai Kings");
        CricketPlayer p2 = new CricketPlayer("Arjun Kumar", 27, 5420, 610, "Chennai Kings");
        CricketPlayer p3 = new CricketPlayer("Vikram Rao", 31, 7815, 842, "Mumbai Stars");
        System.out.println("Player 1: " + p1);
        System.out.println("Player 2: " + p2);
        System.out.println("Player 3: " + p3);
        // ✎ Step 7: print p1 == p2: and the result of p1 == p2
        // ✎ Step 7: print p1.equals(p2): and the result
        System.out.println("p1.equals(p3): " + p1.equals(p3));
        System.out.println("Same hash code: " + (p1.hashCode() == p2.hashCode()));
    }
}`],LabExp5:[`// Step 1: a thread made by extending the Thread class: prints 1 to 100
// ✎ Step 1: class IncreasingThread that extends Thread
    // ✎ Step 1: the run method
        // ✎ Step 1: i from 1 to 100
            System.out.println("Thread class: " + i);
        }
    }
}

// Step 2: a task made by implementing Runnable: prints 100 down to 1
// ✎ Step 2: class DecreasingTask that implements Runnable
    public void run() {
        // ✎ Step 2: i from 100 down to 1
            System.out.println("Runnable class: " + i);
        }
    }
}

// ✎ the class line: public class ThreadDemo, then {
    public static void main(String[] args) throws InterruptedException {
        // Step 3: t1 from the Thread subclass, t2 from a Thread that runs the Runnable
        // ✎ Step 3: t1 = a new IncreasingThread
        // ✎ Step 3: t2 = a new Thread given a new DecreasingTask
        // Step 4: start() runs run() in a new thread
        // ✎ Step 4: start t1
        // ✎ Step 4: start t2
        // Step 5: main waits for both threads to finish
        // ✎ Step 5: wait for t1
        // ✎ Step 5: wait for t2
        // Step 6
        System.out.println("Both threads have finished.");
    }
}`],LabExp6:[`import java.io.FileOutputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner; // Scanner reads what the user types (it lives in java.util)

// Step 1: a Student that Java can turn into bytes (Serializable)
// ✎ Step 1: class Student that implements Serializable
    // ✎ Step 1: the version number: private static final long serialVersionUID = 1L;
    private int rollNo;
    private String name;
    private String department;
    private double cgpa;

    Student(int rollNo, String name, String department, double cgpa) {
        // ✎ Step 1: copy rollNo into this.rollNo
        // ✎ Step 1: copy name into this.name
        this.department = department;
        // ✎ Step 1: copy cgpa into this.cgpa
    }

    void display() {
        System.out.println("Roll No: " + rollNo);
        System.out.println("Name: " + name);
        System.out.println("Department: " + department);
        System.out.println("CGPA: " + cgpa);
    }
}

public class WriteStudent {
    // ✎ the main method line
        // System.in is the keyboard, as System.out is the screen. Make one Scanner, use it for every read:

        // sc.nextInt() a whole number, sc.nextDouble() a decimal, sc.next() one word, sc.nextLine() a whole line.

        Scanner sc = new Scanner(System.in);
        // Step 2: read the four details and make the object
        System.out.print("Enter roll number: ");
        // ✎ Step 2: read the roll number (an int)
        // ✎ Step 2: read away the Enter left after the number
        System.out.print("Enter name: ");
        // ✎ Step 2: read the whole name line
        System.out.print("Enter department: ");
        // ✎ Step 2: read the department line into dept
        System.out.print("Enter CGPA: ");
        // ✎ Step 2: read the CGPA (a double)
        // ✎ Step 2: make a Student called s from the four values
        // Step 3: save the object in the file student.dat
        // ✎ Step 3: open an ObjectOutputStream called out on a new FileOutputStream("student.dat")
            // ✎ Step 3: write the object s
            // ✎ Step 3: say it was stored in student.dat
        } catch (Exception e) {
            System.out.println("Error: " + e);
        }
        sc.close();
    }
}`,`import java.io.FileInputStream;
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
        // ✎ Step 5: open an ObjectInputStream called in on a FileInputStream("student.dat")
            // ✎ Step 5: read the object into an Object called obj
            // Step 6: cast it back to Student and display it
            // ✎ Step 6: cast obj to a Student called s
            // ✎ Step 6: say it was read from student.dat
            // ✎ Step 6: display s
        } catch (Exception e) {
            System.out.println("Error: " + e);
        }
    }
}`],LabExp7:[`// Step 1: a counter with a count and an increment() every counter must have
abstract class Counter {
    int count = 0;
    // ✎ Step 1: an abstract method increment() with no body
}

// Step 2: NOT synchronized: two threads can overwrite each other's update
class UnsafeCounter extends Counter {
    void increment() {
        // ✎ Step 2: read: copy count into temp
        // ✎ Step 2: let the other thread run in between
        // ✎ Step 2: write back: count becomes temp + 1
    }
}

// Step 3: the same three lines, but synchronized: one thread at a time
class SafeCounter extends Counter {
    // ✎ Step 3: the same method header, marked synchronized
        int temp = count;
        Thread.yield();
        count = temp + 1;
    }
}

// Step 4: the job each thread does: call increment() 10000 times on the shared counter
// ✎ Step 4: class CountTask that implements Runnable
    Counter counter;

    CountTask(Counter counter) {
        this.counter = counter;
    }

    // ✎ Step 4: the run method
        for (int i = 0; i < 10000; i++) {
            // ✎ Step 4: one increment of the shared counter
        }
    }
}

public class SynchronizationDemo {
    // Step 5: two threads run the same task on the same counter
    static int runTwoThreads(Counter counter) throws InterruptedException {
        // ✎ Step 5: task = a new CountTask for this counter
        // ✎ Step 5: t1 = a new Thread running task
        // ✎ Step 5: t2 = a new Thread running the same task
        // ✎ Step 5: start t1
        // ✎ Step 5: start t2
        // ✎ Step 5: wait for t1
        // ✎ Step 5: wait for t2
        // ✎ Step 5: return the final count
    }

    public static void main(String[] args) throws InterruptedException {
        // Step 6: compare both counters with 20000
        // ✎ Step 6: print Expected final count: 20000
        System.out.println("Without synchronisation: " + runTwoThreads(new UnsafeCounter()));
        // ✎ Step 6: print With synchronized method: and the count of a new SafeCounter
    }
}`],LabExp8:[`// Step 1: Address can be cloned
// ✎ Step 1: class Address that implements Cloneable
    String city;
    String pincode;

    Address(String city, String pincode) {
        // ✎ Step 1: copy city into this.city
        this.pincode = pincode;
    }

    @Override
    // ✎ Step 1: the clone method header (protected, returns Object, throws CloneNotSupportedException)
        // ✎ Step 1: return the copy made by super.clone()
    }

    public String toString() {
        return city + " - " + pincode;
    }
}

// Step 2: Employee can be cloned too, and it has an Address inside
// ✎ Step 2: class Employee that implements Cloneable
    int id;
    String name;
    Address address;

    Employee(int id, String name, Address address) {
        this.id = id;
        this.name = name;
        // ✎ Step 2: copy address into this.address
    }

    // Step 3: shallow copy: both employees share the SAME Address object
    Employee shallowClone() throws CloneNotSupportedException {
        // ✎ Step 3: return super.clone() cast to Employee
    }

    // Step 4: deep copy: the copy gets its OWN Address object
    Employee deepClone() throws CloneNotSupportedException {
        // ✎ Step 4: copy = super.clone() cast to Employee
        // ✎ Step 4: give copy a clone of the address
        // ✎ Step 4: return copy
    }

    public String toString() {
        return "Employee [id=" + id + ", name=" + name + ", address=" + address + "]";
    }
// ✎ close the class Employee

public class CloneDemo {
    public static void main(String[] args) throws CloneNotSupportedException {
        // Step 5: the original and its two copies
        Employee original = new Employee(101, "Ravi", new Address("Trichy", "620015"));
        // ✎ Step 5: shallow = a shallow clone of original
        // ✎ Step 5: deep = a deep clone of original
        System.out.println("Before modification");
        System.out.println("Original: " + original);
        // ✎ Step 5: print Shallow: and the shallow copy
        System.out.println("Deep: " + deep);
        // Step 6: change the original, then print all three again
        // ✎ Step 6: change the original's name to Kumar
        // ✎ Step 6: change the original's city to Chennai
        System.out.println("After modifying the original");
        System.out.println("Original: " + original);
        System.out.println("Shallow: " + shallow);
        System.out.println("Deep: " + deep);
    }
}`],LabExp9:[`import java.awt.BorderLayout;
import java.awt.Color;
import java.awt.GridLayout;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import javax.swing.*;

// Step 1: a panel that listens to its own button
// ✎ Step 1: public class CurrencyConverter that extends JPanel and implements ActionListener
    // Sample fixed rates: the value of 1 unit of each currency in INR
    static final String[] CODES = {"INR", "USD", "EUR", "GBP", "JPY", "AED"};
    static final double[] IN_INR = {1.0, 83.50, 90.20, 105.40, 0.56, 22.74};

    JTextField amountField = new JTextField(10);
    JComboBox<String> fromBox = new JComboBox<>(CODES);
    JComboBox<String> toBox = new JComboBox<>(CODES);
    // ✎ Step 1: a JButton called convertButton with the text Convert
    JLabel resultLabel = new JLabel("Result will be shown here", JLabel.CENTER);

    // Step 2: lay out the parts and register the listener
    public CurrencyConverter() {
        // ✎ Step 2: this panel uses a BorderLayout with gaps 10, 10
        setBorder(BorderFactory.createEmptyBorder(15, 15, 15, 15));
        // ✎ Step 2: form = a new JPanel with a GridLayout of 4 rows, 2 columns, gaps 10, 10
        form.add(new JLabel("Amount:"));
        // ✎ Step 2: add amountField to form
        form.add(new JLabel("From currency:"));
        form.add(fromBox);
        form.add(new JLabel("To currency:"));
        form.add(toBox);
        form.add(new JLabel(""));
        // ✎ Step 2: add convertButton to form
        // ✎ Step 2: put form in the CENTER of this panel
        // ✎ Step 2: put resultLabel at the SOUTH of this panel
        toBox.setSelectedIndex(1);
        // ✎ Step 2: register this panel as the button's listener
    }

    // ✎ Steps 3 to 5 run when the button is clicked: the actionPerformed header
        try {
            // Step 3: read the amount
            // ✎ Step 3: amount = the field's text, trimmed, as a double
            // ✎ Step 3: from = the index chosen in fromBox
            // ✎ Step 3: to = the index chosen in toBox
            // Step 4: convert through rupees
            // ✎ Step 4: result = amount times the from rate, divided by the to rate
            // Step 5: show the result in green
            resultLabel.setForeground(new Color(0, 100, 0));
            resultLabel.setText(String.format("%.2f %s = %.2f %s", amount, CODES[from], result, CODES[to]));
        } catch (NumberFormatException ex) {
            // Step 5: not a number: a red message
            // ✎ Step 5: make the label's text red
            // ✎ Step 5: show Please enter a valid amount
        }
    }

    // Step 6: a window that holds the panel
    public static void main(String[] args) {
        JFrame frame = new JFrame("Currency Converter");
        // ✎ Step 6: add a new CurrencyConverter to the frame
        frame.pack();
        frame.setLocationRelativeTo(null);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // ✎ Step 6: make the frame visible
    }
}`],LabExp10:[`import java.awt.BorderLayout;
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
    // ✎ Step 1: a JCheckBox called italicBox with the text Italic

    public FontColorDemo() {
        setLayout(new BorderLayout(10, 10));
        setBorder(BorderFactory.createEmptyBorder(15, 15, 15, 15));
        // Step 2: an opaque label, so its background colour shows
        // ✎ Step 2: make sample opaque
        sample.setBorder(BorderFactory.createLineBorder(Color.GRAY));
        sample.setPreferredSize(new Dimension(420, 90));
        // Step 2: the controls in a 3 x 4 grid
        JPanel controls = new JPanel(new GridLayout(3, 4, 8, 8));
        controls.add(new JLabel("Font:"));
        // ✎ Step 2: add fontBox to controls
        controls.add(new JLabel("Size:"));
        controls.add(sizeBox);
        controls.add(new JLabel("Text colour:"));
        controls.add(colorBox);
        controls.add(new JLabel("Background:"));
        controls.add(bgBox);
        controls.add(new JLabel("Style:"));
        // ✎ Step 2: add boldBox to controls
        controls.add(italicBox);
        // ✎ Step 2: put sample at the NORTH of this panel
        add(controls, BorderLayout.CENTER);
        // Step 3: one listener (this panel) for every control
        // ✎ Step 3: register this panel with fontBox
        sizeBox.addActionListener(this);
        // ✎ Step 3: register this panel with colorBox
        bgBox.addActionListener(this);
        // ✎ Step 3: register this panel with boldBox
        italicBox.addActionListener(this);
        applyChanges();
    }

    void applyChanges() {
        // Step 4: build the style from the two check boxes
        // ✎ Step 4: style starts as Font.PLAIN
        if (boldBox.isSelected()) {
            // ✎ Step 4: add Font.BOLD to style with |
        }
        if (italicBox.isSelected()) {
            // ✎ Step 4: add Font.ITALIC to style with |
        }
        // Step 5: a new Font from the chosen name, style and size, and the chosen colours
        // ✎ Step 5: name = the item chosen in fontBox, cast to String
        // ✎ Step 5: size = the item chosen in sizeBox, cast to Integer
        // ✎ Step 5: set sample's font to a new Font(name, style, size)
        // ✎ Step 5: text colour = colors at the index chosen in colorBox
        // ✎ Step 5: background = bgColors at the index chosen in bgBox
    }

    // Step 6: every change calls applyChanges()
    public void actionPerformed(ActionEvent e) {
        // ✎ Step 6: call applyChanges
    }

    // Step 6: a window that holds the panel
    // ✎ the main method line
        JFrame frame = new JFrame("Fonts and Colors");
        frame.add(new FontColorDemo());
        // ✎ Step 6: pack the frame to fit its contents
        frame.setLocationRelativeTo(null);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`]};function It(n){let s=2166136261;for(const o of n)s=Math.imul(s^o.charCodeAt(0),16777619);return()=>{s+=1831565813;let o=s;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}function Bt(n,s){const o=It(s);for(let a=0;a<50;a++){const i=[...Array(n).keys()];for(let p=n-1;p>0;p--){const u=Math.floor(o()*(p+1));[i[p],i[u]]=[i[u],i[p]]}if(i.some((p,u)=>p!==u)&&i[0]!==0)return i}return[...Array(n).keys()].reverse()}function we(n,s=[]){const o={};s.forEach((a,i)=>a.forEach(p=>{o[p-1]=i}));for(let a=0;a<n.length;a++)if(n[a]!==a&&!(o[a]!==void 0&&o[n[a]]===o[a]))return a;return n.length}function Ot({unitId:n,steps:s,anyOrder:o,solved:a,onTry:i}){const p=k.useMemo(()=>Bt(s.length,n),[s.length,n]),[u,j]=k.useState(()=>a?[...s.keys()]:[]),[r,g]=k.useState(a?{ok:!0}:null),[m,A]=k.useState(null),E=p.filter(v=>!u.includes(v)),F=u.length===s.length,d=!!(r!=null&&r.ok),f=v=>{j(v),g(null)},y=(v,C=u.length)=>{d||f([...u.slice(0,C),v,...u.slice(C)].filter((I,B,D)=>D.indexOf(I)===B))},L=v=>{d||f(u.filter(C=>C!==v))},w=(v,C)=>{const I=v+C;if(d||I<0||I>=u.length)return;const B=[...u];[B[v],B[I]]=[B[I],B[v]],f(B)},R=v=>{if(!m||d)return;const C=m.step,I=u.filter(D=>D!==C),B=m.from==="placed"&&u.indexOf(C)<v?v-1:v;f([...I.slice(0,B),C,...I.slice(B)]),A(null)},z=()=>{const v=we(u,o)===s.length,C=we(u,o);g({ok:v,good:C}),i==null||i({ok:v,good:C})},M=(v,C)=>({display:"flex",alignItems:"flex-start",gap:10,padding:"10px 12px",borderRadius:10,background:v,border:`1.5px solid ${C}`,fontSize:14.5,lineHeight:1.55,color:t.text,textAlign:"left",width:"100%",fontFamily:"inherit",cursor:d?"default":"pointer"});return e.jsxs("div",{className:"fh-two",style:{alignItems:"start"},children:[e.jsxs("div",{children:[e.jsx("div",{style:{fontFamily:J,fontSize:11,letterSpacing:1.3,color:t.bronze,marginBottom:8},children:"THE STEPS, JUMBLED: TAP ONE TO PLACE IT NEXT"}),E.length===0&&e.jsx("div",{style:{color:t.muted,fontSize:14,padding:"10px 0"},children:"Every step is placed. Check your order, or tap a placed step to take it back."}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:E.map(v=>e.jsxs("button",{draggable:!d,onDragStart:()=>A({from:"pool",step:v}),onDragEnd:()=>A(null),onClick:()=>y(v),style:M(t.card,t.border),children:[e.jsx("span",{style:{color:t.muted},children:"＋"}),e.jsx("span",{children:s[v]})]},v))})]}),e.jsxs("div",{children:[e.jsx("div",{style:{fontFamily:J,fontSize:11,letterSpacing:1.3,color:t.bronze,marginBottom:8},children:"YOUR ORDER"}),e.jsxs("div",{onDragOver:v=>v.preventDefault(),onDrop:()=>R(u.length),style:{display:"flex",flexDirection:"column",gap:8,minHeight:120,padding:10,borderRadius:12,border:`1.5px dashed ${t.borderStrong}`,background:t.surface},children:[u.length===0&&e.jsx("div",{style:{color:t.muted,fontSize:14,padding:8},children:"Step 1 goes here. Tap the step that comes first, or drag it here."}),u.map((v,C)=>{const I=r&&!r.ok&&C<r.good,B=r&&!r.ok&&C===r.good,D=r!=null&&r.ok||I?t.green:B?t.red:t.border,q=r!=null&&r.ok||I?O(t.green,"10"):B?O(t.red,"10"):t.card;return e.jsxs("div",{draggable:!d,onDragStart:()=>A({from:"placed",step:v}),onDragEnd:()=>A(null),onDragOver:P=>P.preventDefault(),onDrop:P=>{P.stopPropagation(),R(C)},style:{display:"flex",gap:6,alignItems:"stretch"},children:[e.jsxs("button",{onClick:()=>L(v),title:d?void 0:"Tap to take this step back",style:{...M(q,D),flex:1},children:[e.jsxs("strong",{style:{fontFamily:J,color:D===t.border?t.bronze:D,minWidth:22},children:[C+1,"."]}),e.jsx("span",{children:s[v]})]}),!d&&e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[e.jsx("button",{"aria-label":"Move up",onClick:()=>w(C,-1),disabled:C===0,style:{flex:1,border:`1px solid ${t.border}`,background:t.card,borderRadius:6,cursor:"pointer",color:t.slate},children:"▲"}),e.jsx("button",{"aria-label":"Move down",onClick:()=>w(C,1),disabled:C===u.length-1,style:{flex:1,border:`1px solid ${t.border}`,background:t.card,borderRadius:6,cursor:"pointer",color:t.slate},children:"▼"})]})]},v)})]}),e.jsxs("div",{style:{marginTop:12,display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"},children:[!d&&e.jsx("button",{onClick:z,disabled:!F,style:{padding:"10px 18px",borderRadius:8,border:"none",background:F?t.green:t.borderStrong,color:"#fff",fontWeight:700,fontSize:14,cursor:F?"pointer":"not-allowed",fontFamily:"inherit"},children:"✓ Check my order"}),!d&&u.length>0&&e.jsx("button",{onClick:()=>f([]),style:{padding:"10px 14px",borderRadius:8,border:`1px solid ${t.border}`,background:"transparent",color:t.slate,fontWeight:600,fontSize:14,cursor:"pointer",fontFamily:"inherit"},children:"↺ Start again"}),!F&&!d&&e.jsxs("span",{style:{fontSize:13,color:t.muted},children:[s.length-u.length," step",s.length-u.length===1?"":"s"," still to place"]})]}),r&&e.jsx("div",{style:{marginTop:10,padding:"10px 14px",borderRadius:10,fontSize:14,lineHeight:1.55,background:r.ok?O(t.green,"14"):O(t.red,"0E"),border:`1.5px solid ${r.ok?t.green:O(t.red,"55")}`,color:r.ok?t.green:t.slate},children:r.ok?e.jsx("strong",{children:"✓ The right order. The Code it tab is open."}):r.good===0?e.jsx(e.Fragment,{children:"Step 1 is not what comes first. Which step does the program do before anything else?"}):e.jsxs(e.Fragment,{children:["The first ",r.good===1?"step is":`${r.good} steps are`," in the right order (green). Step ",r.good+1," (red) is not what comes next."]})})]})]})}const st=ht,Rt=(n,s,o,a)=>st(n,{inputs:o.inputs||[],timeoutMs:s.timeoutMs||6e3,checkClass:o.checkClass,gui:s.gui,onPhase:a});async function Pt(n,s,{onPhase:o}={}){var r,g,m,A,E;const a=(r=n.tests)!=null&&r.length?n.tests:[{inputs:[]}],i=[];let p=null,u=null,j=!1;for(let F=0;F<a.length;F++){const d=a[F];if(d.hidden&&j)continue;const f=d.label||(d.hidden?`Hidden test ${F+1}`:a.length>1?`Test ${F+1}`:"Output");d.setup&&await ye(d.setup.code,{inputs:d.setup.inputs||[],timeoutMs:6e3});const y=await Rt(s,n,d,o);if(!p&&!d.checkClass&&(p=y),((g=y.error)==null?void 0:g.type)==="CompileError"){p=y,u=me(y.error,s);const w=y.compileErrors.length;i.push({ok:!1,label:"Compiles",msg:`Java found ${w} problem${w>1?"s":""} before running anything.`});break}if(((m=y.error)==null?void 0:m.type)==="HarnessError"){i.push({ok:!1,label:f,msg:`The checker could not use your class (${y.error.msg}). Keep the class, field and method names the starter gave you.`}),j||(j=!d.hidden);continue}if(((A=y.error)==null?void 0:A.type)==="NeedsInput"){const w=(d.inputs||[]).length;i.push({ok:!1,label:f,msg:`Your program asked for more input than the test types in (${w} line${w===1?"":"s"}). Does it read the same things, in the same order?`}),j||(j=!d.hidden);continue}if(y.error){u=me(y.error,s),i.push({ok:!1,label:f,msg:`Stopped with ${y.error.type}.${d.hidden&&d.why?" "+d.why:""}`}),p||(p=y);break}let L=null;if(d.expect!==void 0&&se(y.stdout)!==se(d.expect)&&(L=d.hidden?`Works for the example, but not ${(E=d.inputs)!=null&&E.length?`when the user types ${d.inputs.map(w=>`"${w}"`).join(", ")}`:"with other data"}. ${d.why||"Is something hard-coded?"}`:d.checkClass?`${d.why||"The checker tried your class with its own data."} ${fe(y.stdout,d.expect)}`:fe(y.stdout,d.expect)),!L&&d.check&&(L=d.check(pt(y.stdout),y,s)),!L&&d.after){const w=await ye(d.after.code,{timeoutMs:6e3});(w.error||se(w.stdout)!==se(d.after.expect))&&(L=d.after.msg)}i.push({ok:!L,label:f,msg:L}),L&&!d.hidden&&(j=!0)}return ut(n,s).forEach(F=>i.push({ok:!1,label:"Rule",msg:F})),{ok:i.length>0&&i.every(F=>F.ok),items:i,coach:u,first:p}}const Dt=new Set(["insertFromPaste","insertFromPasteAsQuotation","insertFromDrop","insertFromYank"]);function at({onBlocked:n,off:s=!1,children:o,...a}){const i=k.useRef(null),[p,u]=k.useState(""),j=k.useRef(n);return j.current=n,k.useEffect(()=>{if(s)return;const r=i.current;let g=null;const m=(f,y)=>{var L;f.preventDefault(),f.stopPropagation(),u("Pasting is switched off in the lab. Type the code yourself: that is how your fingers learn Java."),clearTimeout(g),g=setTimeout(()=>u(""),3500),(L=j.current)==null||L.call(j,y)},A=f=>{var L;const y=(L=f.key)==null?void 0:L.toLowerCase();((f.ctrlKey||f.metaKey)&&!f.altKey&&y==="v"||f.shiftKey&&f.key==="Insert")&&m(f,"keys")},E=f=>m(f,"paste"),F=f=>m(f,"drop"),d=f=>{Dt.has(f.inputType)&&m(f,f.inputType)};return r.addEventListener("keydown",A,!0),r.addEventListener("paste",E,!0),r.addEventListener("drop",F,!0),r.addEventListener("beforeinput",d,!0),()=>{clearTimeout(g),r.removeEventListener("keydown",A,!0),r.removeEventListener("paste",E,!0),r.removeEventListener("drop",F,!0),r.removeEventListener("beforeinput",d,!0)}},[s]),e.jsxs("div",{ref:i,style:{position:"relative"},...a,children:[o,p&&e.jsxs("div",{role:"status",style:{marginTop:8,background:t.navy,color:"#fff",padding:"8px 12px",borderRadius:8,fontSize:13,lineHeight:1.5},children:["✋ ",p]})]})}function zt({onBlocked:n,...s}){return e.jsx(at,{onBlocked:n,"data-lab-editor":!0,children:e.jsx(nt,{...s,allowPaste:!1})})}function Nt({run:n,onInput:s,live:o}){if(!n)return e.jsx("div",{style:{color:"#8EA0BF",fontFamily:N,fontSize:13},children:"Output appears here when you press ▶ Run."});const a=n.error;return e.jsxs(e.Fragment,{children:[(n.stdout||n.waiting)&&e.jsxs("pre",{style:{margin:0,fontFamily:N,fontSize:13.5,lineHeight:1.55,whiteSpace:"pre-wrap",color:t.termText},children:[n.stdout,n.waiting&&s&&e.jsx(vt,{onSubmit:s})]}),n.waiting&&s&&e.jsx(jt,{}),o&&e.jsx("pre",{style:{margin:0,fontFamily:N,fontSize:13.5,lineHeight:1.55,whiteSpace:"pre-wrap",color:t.termText},children:o}),!n.stdout&&!o&&!n.waiting&&!a&&e.jsx("div",{style:{color:"#8EA0BF",fontFamily:N,fontSize:13},children:n.gui?"(your window is in the box below)":"(the program ran but printed nothing)"}),a&&e.jsx("pre",{style:{margin:n.stdout?"8px 0 0":0,fontFamily:N,fontSize:13,whiteSpace:"pre-wrap",color:t.termErr},children:a.type==="CompileError"?n.compileErrors.map(i=>`${n.className}.java:${i.line}: error: ${i.msg}`).join(`
`):a.type==="HarnessError"?`The lab's checker could not use your class: ${a.msg}`:n.trace||`Exception in thread "main" ${a.type}${a.line?` (line ${a.line})`:""}`})]})}function ve({c:n}){return e.jsxs("div",{style:{background:O(t.red,"10"),border:`1px solid ${O(t.red,"44")}`,borderRadius:10,padding:"12px 14px"},children:[e.jsxs("div",{style:{color:t.red,fontWeight:700,fontSize:14,marginBottom:4},children:["🩺 ",n.title]}),n.src&&e.jsxs("div",{style:{fontFamily:N,fontSize:13,background:t.card,border:`1px solid ${t.border}`,borderRadius:6,padding:"4px 8px",margin:"6px 0",color:t.text},children:[e.jsxs("span",{style:{color:t.muted},children:["line ",n.line,": "]}),n.src]}),e.jsx("div",{style:{color:t.slate,fontSize:13.5,lineHeight:1.6},children:n.body}),n.tip&&e.jsxs("div",{style:{color:t.text,fontSize:13.5,marginTop:6},children:["👉 ",n.tip]})]})}const he=n=>e.jsx("div",{style:{fontFamily:J,fontSize:10.5,letterSpacing:1.2,color:t.bronze,margin:"14px 0 4px"},children:n});function Jt({unitId:n,index:s,count:o,part:a,starter:i,passed:p,onPass:u,onCheck:j,onPaste:r}){var Y,h,b;const g=Ct({unitId:n,progId:`p${s+1}`,starter:i,solved:p,oldKey:`fh-lab-code:${n}:${s}`}),{code:m,setCode:A}=g,[E,F]=k.useState("idle"),[d,f]=k.useState(null),[y,L]=k.useState(null),[w,R]=k.useState(null),[z,M]=k.useState(0),[v,C]=k.useState(0),I=mt(!!a.gui),B=a.hints||[],D=be();k.useEffect(()=>(bt(),gt(F)),[]);const q=k.useRef([]),P=async c=>{if(d)return;const S=typeof c=="string";q.current=S?[...q.current,c]:[],f("run"),R(null),S&&L(rt=>St(rt,c)),a.gui&&(I.watch(!1),await I.show());const H=wt(await st(m,{inputs:q.current,timeoutMs:a.timeoutMs||6e3,gui:a.gui}));L({...H,gui:a.gui}),a.gui&&I.watch(!0),f(null)},ie=async()=>{if(d)return;f("check"),a.gui&&(I.watch(!1),await I.show());const c=await Pt(a,m);L(c.first?{...c.first,gui:a.gui}:null),R(c),f(null),j==null||j({ok:c.ok,failed:c.items.filter(S=>!S.ok).map(S=>S.label).slice(0,6)}),c.ok?(p||u==null||u(),g.saveSolved(m)):(M(S=>S+1),C(S=>Math.min(B.length,Math.max(S,z))))},te=k.useMemo(()=>y!=null&&y.error&&!w&&y.error.type!=="HarnessError"?me(y.error,m):null,[y,w]),_=(c,S="#fff",H=!1)=>({padding:"10px 18px",borderRadius:8,border:"none",background:H?t.borderStrong:c,color:S,fontWeight:700,fontSize:14,cursor:H?"not-allowed":"pointer",fontFamily:"inherit"}),U=(a.tests||[]).find(c=>!c.hidden&&c.expect!==void 0);return e.jsx("div",{style:{background:t.card,border:`1.5px solid ${p?O(t.green,"66"):t.border}`,borderRadius:14,padding:18,marginTop:18},children:e.jsxs("div",{className:"fh-ex",children:[e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"},children:[e.jsxs("span",{style:{fontFamily:J,fontSize:11,letterSpacing:1.2,fontWeight:700,color:"#fff",background:t.blue,padding:"3px 8px",borderRadius:5},children:["CODE IT",o>1?` · PROGRAM ${s+1} OF ${o}`:""]}),p&&e.jsx("span",{style:{fontSize:12,fontWeight:700,color:t.green},children:"✓ Passed"})]}),e.jsx("div",{style:{fontSize:17,fontWeight:700,color:t.text,fontFamily:N},children:a.file}),e.jsx("div",{style:{fontSize:14.5,color:t.slate,lineHeight:1.65,marginTop:6},children:a.task}),e.jsxs("div",{style:{fontSize:13,color:t.muted,lineHeight:1.6,marginTop:8},children:["The // Step comments are your algorithm. Type each ✎ line yourself (the first key you type replaces the ✎ note).",D?"":" Pasting is switched off."]}),D&&e.jsxs("div",{style:{fontSize:13,color:t.slate,lineHeight:1.6,marginTop:8},children:[e.jsx(tt,{children:"Pasting is on because this is a teacher account"})," ","The full program is in the Model program tab (sent by the backend to teacher accounts only; it is not in the published site)."]}),U&&e.jsxs(e.Fragment,{children:[he(U.checkClass?`WHAT THE CHECKER SHOULD SEE: ${((Y=U.label)==null?void 0:Y.toUpperCase())||""}`:`EXPECTED OUTPUT${(h=U.inputs)!=null&&h.length?` (WHEN THE USER TYPES ${U.inputs.map(c=>`"${c}"`).join(", ")})`:""}`),e.jsx("pre",{style:{margin:0,fontFamily:N,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,background:t.termBg,color:t.termText,borderRadius:8,padding:"10px 12px",whiteSpace:"pre-wrap",maxHeight:300,overflow:"auto"},children:se(U.expect)})]}),a.expectNote&&e.jsxs(e.Fragment,{children:[he("EXPECTED OUTPUT"),e.jsx("div",{style:{fontSize:14,color:t.slate,lineHeight:1.6,background:t.surface,border:`1px solid ${t.border}`,borderRadius:8,padding:"10px 12px"},children:a.expectNote})]}),((b=a.images)==null?void 0:b.length)>0&&e.jsxs(e.Fragment,{children:[he("WHAT YOUR WINDOW SHOULD LOOK LIKE"),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:a.images.map(c=>e.jsxs("figure",{style:{margin:0},children:[e.jsx("img",{src:c.src,alt:c.caption,style:{maxWidth:"100%",border:`1px solid ${t.border}`,borderRadius:8,display:"block"}}),e.jsx("figcaption",{style:{fontSize:12.5,color:t.muted,marginTop:4},children:c.caption})]},c.src))})]}),B.length>0&&e.jsxs("div",{style:{marginTop:14},children:[B.slice(0,v).map((c,S)=>e.jsxs("div",{style:{background:O(t.amber,"1A"),border:`1px solid ${O(t.amber,"66")}`,borderRadius:8,padding:"8px 12px",fontSize:13.5,color:t.text,marginBottom:6,lineHeight:1.55},children:["💡 ",e.jsxs("strong",{children:["Hint ",S+1,":"]})," ",c]},S)),v<B.length&&e.jsx("button",{onClick:()=>C(c=>c+1),disabled:z===0&&!y,style:{background:"none",border:"none",color:z===0&&!y?t.muted:t.bronze,fontWeight:700,fontSize:13,cursor:"pointer",padding:0,fontFamily:"inherit"},children:z===0&&!y?"💡 Hints unlock after your first Run or Check":`💡 I'm stuck: show hint ${v+1}`})]})]}),e.jsxs("div",{style:{minWidth:0},children:[D?e.jsx(nt,{value:m,onChange:A,onRun:()=>P(),minLines:18,label:a.file,members:xe({unitId:n,teacher:D}),allowPaste:!0}):e.jsx(zt,{value:m,onChange:A,onRun:()=>P(),minLines:18,label:a.file,members:xe({unitId:n,teacher:D}),onBlocked:c=>r==null?void 0:r(c)}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:10,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("button",{onClick:()=>P(),disabled:!!d||E==="failed",style:_(t.navy,"#fff",!!d),children:d==="run"?"Running…":"▶ Run"}),e.jsx("button",{onClick:ie,disabled:!!d||E==="failed",style:_(t.green,"#fff",!!d),children:d==="check"?"Checking…":"✓ Check my program"}),m!==i&&e.jsx("button",{onClick:()=>{window.confirm("Start again from the half-filled program? What you typed in this program is lost.")&&(A(i),L(null),R(null))},style:{..._("transparent",t.slate),border:`1px solid ${t.border}`,fontWeight:600},children:"↺ Reset"}),e.jsxs("span",{style:{fontSize:12,color:t.muted,marginLeft:"auto"},children:[E==="loading"&&!d&&"⏳ Starting Java (the first visit takes about 30 s)…",d&&E!=="ready"&&"⏳ Waiting for Java to start…",d&&E==="ready"&&a.gui&&"⏳ Windows take a few seconds (longer the first time)…",E==="failed"&&e.jsx("span",{style:{color:t.red},children:"Java couldn't start. Check your internet and reload."})]})]}),e.jsxs("div",{style:{marginTop:10,background:t.termBg,borderRadius:10,padding:"10px 14px",minHeight:70,maxHeight:340,overflow:"auto"},children:[e.jsx("div",{style:{fontFamily:J,fontSize:10,letterSpacing:1.4,color:"#8EA0BF",marginBottom:6},children:"OUTPUT"}),e.jsx(Nt,{run:y,onInput:P,live:a.gui?I.live:""})]}),a.gui&&e.jsx(yt,{win:I}),te&&e.jsx("div",{style:{marginTop:10},children:e.jsx(ve,{c:te})}),w&&e.jsx("div",{style:{marginTop:10},children:w.ok?e.jsxs("div",{style:{background:O(t.green,"14"),border:`1.5px solid ${t.green}`,borderRadius:10,padding:"12px 14px",color:t.green,fontWeight:700,fontSize:14.5},children:["🎉 Every check passed.",g.available&&g.accountSolved&&e.jsx(ft,{style:{marginTop:6}})]}):e.jsxs(e.Fragment,{children:[w.coach&&e.jsx(ve,{c:w.coach}),e.jsx("div",{style:{marginTop:w.coach?8:0,background:t.surface,border:`1px solid ${t.border}`,borderRadius:10,padding:"10px 14px"},children:w.items.map((c,S)=>e.jsxs("div",{style:{fontSize:13.5,color:c.ok?t.green:t.red,padding:"3px 0",lineHeight:1.55},children:[c.ok?"✓":"✗"," ",e.jsx("strong",{children:c.label}),c.msg?e.jsxs("span",{style:{color:t.slate},children:[" — ",c.msg]}):""]},S))})]})}),!(w!=null&&w.ok)&&e.jsx(xt,{prog:g,passed:p&&(!g.available||g.accountSolved),where:"experiment"})]})]})})}const K=[15,17,19,22,26,30],je="fh-lab-model-size",G={text:"#10203D",kw:"#6A2C8E",str:"#17663F",num:"#9A5414",fn:"#22509E",com:"#56657C"},Mt=new Set("abstract assert boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new package private protected public return short static super switch synchronized this throw throws try var void while true false null".split(" ")),qt=new Set("System String Scanner Math Integer Double Character Boolean Object Thread Runnable out in println print printf nextInt nextLine nextDouble next length charAt equals main args".split(" "));function Wt(n){const s=/(\/\/[^\n]*|\/\*.*?(?:\*\/|$))|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?)|(\b\d+(?:\.\d+)?[LlFfDd]?\b)|([A-Za-z_]\w*)|(\s+|.)/g,o=[];let a,i=0;for(;a=s.exec(n);){const[p,u,j,r,g]=a;let m={color:G.text};u?m={color:G.com,fontStyle:"italic"}:j?m={color:G.str}:r?m={color:G.num}:g&&Mt.has(g)?m={color:G.kw,fontWeight:700}:g&&qt.has(g)&&(m={color:G.fn}),o.push(e.jsx("span",{style:m,children:p},i++))}return o}const oe=(n,s,o)=>({padding:"7px 13px",borderRadius:8,border:`1.5px solid ${o||n}`,background:n,color:s,fontWeight:700,fontSize:13.5,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap"});function _t({code:n,part:s,index:o,count:a,size:i,setSize:p}){const u=k.useRef(null),[j,r]=k.useState(""),[g,m]=k.useState(!1),A=k.useRef(!1);k.useEffect(()=>{const L=()=>{const R=document.fullscreenElement===u.current;A.current&&!R&&m(!1),A.current=R},w=R=>{R.key==="Escape"&&m(!1)};return document.addEventListener("fullscreenchange",L),g&&window.addEventListener("keydown",w),()=>{document.removeEventListener("fullscreenchange",L),window.removeEventListener("keydown",w)}},[g]);const E=n.split(`
`),F=g?Math.max(i,24):i,d=()=>{var L,w,R,z;if(g)m(!1),document.fullscreenElement&&((L=document.exitFullscreen)==null||L.call(document).catch(()=>{}));else{m(!0);try{(z=(R=(w=u.current)==null?void 0:w.requestFullscreen)==null?void 0:R.call(w))==null||z.catch(()=>{})}catch{}}},f=async()=>{const L=await kt(n);r(L?"Copied ✓":"Copy did not work: select the code and press Ctrl+C"),setTimeout(()=>r(""),2500)},y=K.indexOf(i);return e.jsxs("div",{ref:u,"data-model-program":!0,style:{background:t.card,border:`1.5px solid ${t.amber}`,borderRadius:14,padding:g?"18px 26px":18,marginTop:18,...g?{position:"fixed",inset:0,zIndex:3e3,overflow:"auto",display:"flex",flexDirection:"column",boxSizing:"border-box",borderRadius:0,marginTop:0,border:"none"}:{}},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:10},children:[e.jsxs("span",{style:{fontFamily:J,fontSize:11,letterSpacing:1.2,fontWeight:700,color:"#fff",background:t.navy,padding:"3px 8px",borderRadius:5},children:["MODEL PROGRAM",a>1?` · PROGRAM ${o+1} OF ${a}`:""]}),e.jsx("span",{style:{fontSize:g?22:17,fontWeight:700,color:t.text,fontFamily:N,fontVariantLigatures:"none"},children:s==null?void 0:s.file}),e.jsx(tt,{}),e.jsxs("span",{style:{marginLeft:"auto",display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>p(K[Math.max(0,y-1)]),disabled:y<=0,"aria-label":"Smaller code",style:{...oe(t.card,t.text,t.border),opacity:y<=0?.45:1},children:"A−"}),e.jsx("button",{onClick:()=>p(K[Math.min(K.length-1,y+1)]),disabled:y>=K.length-1,"aria-label":"Larger code",style:{...oe(t.card,t.text,t.border),opacity:y>=K.length-1?.45:1},children:"A+"}),e.jsx("button",{onClick:f,style:oe(t.green,"#fff"),children:"📋 Copy"}),e.jsx("button",{onClick:d,style:oe(t.navy,"#fff"),children:g?"✕ Leave projector view":"⛶ Projector view"})]})]}),j&&e.jsx("div",{role:"status",style:{fontSize:13,fontWeight:700,color:j.startsWith("Copied")?t.green:t.red,marginBottom:8},children:j}),e.jsx("div",{style:{background:t.codeBg,border:`1px solid ${t.borderStrong}`,borderRadius:10,overflow:"auto",...g?{flex:"0 1 auto",minHeight:160}:{maxHeight:"max(220px, calc(var(--fh-vh, 1vh) * 100 - 150px))"}},children:e.jsx("pre",{"data-model-code":!0,style:{margin:0,padding:"12px 0",fontFamily:N,fontVariantLigatures:"none",fontFeatureSettings:'"liga" 0, "calt" 0',fontSize:F,lineHeight:1.5,color:G.text,display:"table",minWidth:"100%",tabSize:4},children:E.map((L,w)=>e.jsxs("div",{style:{display:"table-row"},children:[e.jsx("span",{"aria-hidden":!0,style:{display:"table-cell",textAlign:"right",padding:"0 14px 0 14px",color:t.muted,background:t.gutter,userSelect:"none",fontSize:"0.8em",verticalAlign:"top",borderRight:`1px solid ${t.border}`},children:w+1}),e.jsx("span",{style:{display:"table-cell",padding:"0 18px 0 14px",whiteSpace:"pre"},children:L?Wt(L):" "})]},w))})})]})}function Ut({exp:n,programs:s}){const[o,a]=k.useState(()=>{const p=Number(localStorage.getItem(je));return K.includes(p)?p:19}),i=p=>{a(p);try{localStorage.setItem(je,String(p))}catch{}};return e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:14.5,color:t.slate,lineHeight:1.65,maxWidth:"86ch",background:O(t.amber,"14"),border:`1px solid ${O(t.amber,"55")}`,borderRadius:10,padding:"10px 14px"},children:["The full program for Experiment ",n.n,", to project in class or to help a student who is stuck. Students never see this tab: the programs are kept in the backend and sent only to a teacher account."]}),s.map((p,u)=>e.jsx(_t,{code:p,part:n.parts[u],index:u,count:s.length,size:o,setSize:i},u))]})}const re=new Map;async function Ht(n,s){const o=new AbortController,a=setTimeout(()=>o.abort(),15e3);try{const p=await(await fetch(ae,{method:"POST",body:JSON.stringify({action:"getLabSolutions",token:n,unitId:s}),signal:o.signal})).json(),u=p&&p.success&&p.programs?p.programs[s]:null;return Array.isArray(u)&&u.length&&u.every(j=>typeof j=="string")?u:null}catch{return null}finally{clearTimeout(a)}}function $t(n,s){const o=n&&n.token;if(!o||!ae)return Promise.resolve(null);const a=`${o}|${s}`;if(!re.has(a)){const i=Ht(o,s);re.set(a,i),i.then(p=>{p||re.delete(a)})}return re.get(a)}let Z=[],ce=null,V=null;const Kt=()=>{try{return localStorage.getItem("foothold_anon_id")||""}catch{return""}};function Gt(n){V=n||null}function W(n,s,o={}){Z.push({at:new Date().toISOString(),anonId:Kt(),userId:(V==null?void 0:V.rollNo)||"",eventType:n,courseId:lt.courseId,unitId:s,detail:JSON.stringify(o)}),Z.length>=20?ee():ce||(ce=setTimeout(ee,8e3))}function Vt(){const n=Z;return Z=[],clearTimeout(ce),ce=null,JSON.stringify({action:"logLabEvents",token:(V==null?void 0:V.token)||"",events:n})}function ee({beacon:n=!1}={}){if(!Z.length||!ae){Z=[];return}try{const s=Vt();n&&navigator.sendBeacon?navigator.sendBeacon(ae,s):fetch(ae,{method:"POST",body:s,keepalive:!0}).catch(()=>{})}catch{}}typeof window<"u"&&(window.addEventListener("pagehide",()=>ee({beacon:!0})),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&ee({beacon:!0})}));function Yt(n,s,o){const a=dt();return a?ct(a,n,[{id:s,code:o,solved:!0}]).then(i=>({programSaved:i&&i.success&&i.saved&&i.saved[s]||null}),()=>null):null}const pe=n=>n.lessons||(n.lesson?[n.lesson]:[]);function Xt({n,count:s,idea:o}){return e.jsxs("div",{style:{background:O(t.blue,"0C"),border:`1px solid ${O(t.blue,"40")}`,borderLeft:`4px solid ${t.blue}`,borderRadius:10,padding:"14px 18px",marginTop:26,maxWidth:900},children:[e.jsxs("div",{style:{fontFamily:J,fontSize:11,letterSpacing:1.4,color:t.blue,fontWeight:700},children:["SMALL PROGRAM ",n," OF ",s," · THE IDEA"]}),e.jsx("div",{style:{fontSize:17,fontWeight:700,color:t.text,margin:"4px 0 8px"},children:o.title}),o.text.map((a,i)=>e.jsx("p",{style:{margin:"0 0 8px",fontSize:15,lineHeight:1.65,color:t.slate},children:a},i)),o.example&&e.jsx("pre",{style:{margin:"4px 0 0",fontFamily:N,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.6,background:t.card,border:`1px solid ${t.border}`,borderRadius:8,padding:"8px 12px",color:t.text,whiteSpace:"pre-wrap"},children:o.example}),pe(o).length>0&&e.jsxs("div",{style:{marginTop:10,fontSize:14},children:["📖 Full lesson",pe(o).length>1?"s":"",": ",pe(o).map((a,i)=>e.jsxs("span",{children:[i>0&&" · ",e.jsx("a",{href:`#/unit/${a.unitId}`,style:{color:t.blue,fontWeight:700},children:a.label})]},a.unitId))]})]})}function Qt({unitId:n,programs:s,done:o,onPass:a,onReport:i,onPaste:p}){const u=be(),j=o.filter(Boolean).length;return e.jsxs("div",{children:[e.jsxs("div",{style:{maxWidth:"86ch",fontSize:15,lineHeight:1.7,color:t.slate},children:["The full program uses a few ideas you may not have met yet. Here they are one at a time: read the idea, then type the missing ✎ lines of a small program that uses it. When all ",s.length," pass, Code it opens and the full program puts them together.",u?"":" Pasting is switched off here too."]}),e.jsxs("div",{style:{display:"flex",gap:6,marginTop:12,flexWrap:"wrap",alignItems:"center"},children:[s.map((r,g)=>e.jsxs("span",{style:{fontSize:12.5,padding:"3px 10px",borderRadius:999,border:`1.5px solid ${o[g]?t.green:t.border}`,background:o[g]?O(t.green,"14"):t.card,color:o[g]?t.green:t.slate,fontWeight:600},children:[o[g]?"✓":g+1," ",r.spec.title]},r.spec.id)),e.jsxs("span",{style:{fontSize:12.5,color:t.muted,marginLeft:4},children:[j," of ",s.length," passed"]})]}),s.map((r,g)=>e.jsxs("div",{"data-build-up":r.spec.id,children:[e.jsx(Xt,{n:g+1,count:s.length,idea:r.idea}),e.jsx(at,{off:u,onBlocked:m=>p==null?void 0:p(g,m),children:e.jsx(Lt,{spec:r.spec,unitId:n,storageKey:`${n}:${r.spec.id}`,solved:!!o[g],onPass:(m,A)=>(a==null||a(g,m),Yt(n,r.spec.id,A)),onReport:m=>i==null?void 0:i(g,m)})})]},r.spec.id))]})}const l=(...n)=>n.join(`
`),x=(n,s)=>({re:n,msg:s}),T=({children:n})=>e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",n]}),ke=`import java.math.BigDecimal;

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
}`,Le=`import java.util.Scanner;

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
}`,Te=`import java.math.BigDecimal;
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
}`,Ee=`import java.util.Scanner;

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
}`,Ce=`import java.util.Scanner;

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
}`,Ae=`import java.util.Scanner;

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
}`,Fe=`import java.util.Scanner;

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
}`,ge=`        Scanner sc = new Scanner(System.in);
        ArrayList<Integer> list = new ArrayList<>();
        System.out.print("How many numbers? ");
        int n = sc.nextInt();
        System.out.print("Enter " + n + " numbers: ");
        for (int i = 0; i < n; i++) {
            list.add(sc.nextInt());
        }`,Ie=`import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
${ge}
        System.out.println("List: " + list);
        System.out.println("Size: " + list.size());
        int first = list.get(0);
        System.out.println("First: " + first);
        list.set(0, first * 10);
        System.out.println("After set: " + list);
    }
}`,Be=`import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
${ge}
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
}`,Oe=`import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
${ge}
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
}`,Re=`class Player {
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
}`,Pe=`class Player {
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
}`,De=`import java.util.HashSet;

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
}`,it=n=>n.replace(/\r/g,"").split(`
`).map(s=>s.trimEnd()).filter(Boolean),ze=`class Printer extends Thread {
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
}`,Ne=`class Countdown implements Runnable {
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
}`,Je=`class Up extends Thread {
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
}`,Zt=n=>{const s=it(n),o=s.filter(i=>i.startsWith("Up: ")),a=s.filter(i=>i.startsWith("Down: "));return!o.length&&!a.length?"No numbers came out. Did you start both threads with start()?":o.length!==5||o.some((i,p)=>i!==`Up: ${p+1}`)?"The Up lines should count 1 to 5, in order.":a.length!==5||a.some((i,p)=>i!==`Down: ${5-p}`)?"The Down lines should count 5 down to 1, in order. Is t2 started?":s[s.length-1]!=="Both threads have finished."?"The last line should be Both threads have finished. Does main join() both threads before printing it?":s.length!==11?`Expected 11 lines in all, got ${s.length}.`:null},ot=`class Adder extends Thread {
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
}`,Me=`class Counter {
    int count = 0;

    void increment() {
        int temp = count;
        Thread.yield();
        count = temp + 1;
    }
}

`+ot,qe=`class Counter {
    int count = 0;

    synchronized void increment() {
        int temp = count;
        Thread.yield();
        count = temp + 1;
    }
}

`+ot,We=`abstract class Counter {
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
}`,en=n=>{const s=it(n);if(s[0]!=="Expected: 2000")return"Line 1 should be Expected: 2000";const o=(s[1]||"").match(/^Got: (\d+)$/);return o?+o[1]>2e3?"Two threads of 1000 increments cannot give more than 2000.":+o[1]<1e3?`Got ${o[1]}. Did both threads run 1000 times, and did main join() both before printing?`:null:"Line 2 should be Got: and the count."},_e=`import java.io.*;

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
}`,le=`import java.io.*;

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
}`,Ue=`import java.io.*;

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
}`,He=`import java.util.Scanner;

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
}`,$e=`class Address implements Cloneable {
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
}`,Ke=`class Address {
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
}`,Ge=`class Address implements Cloneable {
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
}`,Ve=`import java.awt.*;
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
}`,Ye=`import java.awt.Color;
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
}`,Xe=`import java.awt.event.*;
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
}`,Qe=`import java.awt.*;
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
}`,Ze=`import java.awt.*;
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
}`,et=`import java.awt.*;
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
}`,ne={background:"#fff",border:"1px solid #7a8a99",fontWeight:400,padding:"1px 5px"},de={display:"flex",justifyContent:"center",alignItems:"center",gap:7,paddingTop:6,fontSize:12.5,fontWeight:700},tn={LabExp1:[{idea:{title:"Exact decimals: BigDecimal, scale and movePointRight",text:["A double keeps a number in binary, and most decimals (0.1, 0.2) have no exact binary form, so 0.1 + 0.2 prints 0.30000000000000004.",'A BigDecimal keeps the decimal digits exactly as they were typed. Make one from text: new BigDecimal("3.125").',"scale() is the number of digits after the point. movePointRight(n) moves the point n places to the right, and longValueExact() turns the result into a long.","So a decimal with n digits after the point is a fraction over 10 to the power n: 3.125 = 3125/1000."],example:l('BigDecimal v = new BigDecimal("0.75");',"v.scale()             // 2","v.movePointRight(2)   // 75, so 0.75 = 75/100"),lessons:[{unitId:"UnitTK_4",label:"Lesson TK.4 (BigDecimal and BigInteger)"},{unitId:"UnitTK_3",label:"Lesson TK.3 (the Math class)"}]},spec:{id:"b1",kind:"type",title:"3.125 is 3125/1000",task:e.jsxs(e.Fragment,{children:[e.jsx(T,{children:"show why the lab uses BigDecimal and not double, then turn 3.125 into a fraction over 1000: count its digits after the point, move the point that many places, and build the bottom as 10 to the power of that count."})," Once it passes, put 0.75 in place of 3.125 and run it again."]}),show:ke,typeLines:[3,9,10,11,12],solution:ke,tests:[{expect:l("double: 0.1 + 0.2 = 0.30000000000000004","BigDecimal: 0.1 + 0.2 = 0.3","3.125 has 3 digits after the point","3.125 = 3125/1000")}],requires:[x(/\.scale\s*\(\s*\)/,"Use value.scale() to count the digits after the point."),x(/\.movePointRight\s*\(/,"Use value.movePointRight(n) to move the point.")],hints:["Line 3 is the class line: public class Main {","int n = value.scale();  then  long top = value.movePointRight(n).longValueExact();","Math.pow gives a double, so cast it: long bottom = (long) Math.pow(10, n);"]}},{idea:{title:"GCD the recursive way",text:["A method may call itself: that is recursion. Euclid's rule says it directly: gcd(a, 0) = a, and otherwise gcd(a, b) = gcd(b, a % b).","Every call works on a smaller pair, and the call with b = 0 gives the answer back, so the calls always end.","Dividing the top and the bottom of a fraction by their GCD gives its lowest terms: 3125/1000 = 25/8."],example:l("gcd(3125, 1000)","  = gcd(1000, 125)   // 3125 % 1000 = 125","  = gcd(125, 0)      // 1000 % 125 = 0","  = 125              // b is 0: the answer is a"),lesson:{unitId:"UnitCT1_2",label:"Lesson CT 1.2 (Euclid's loop, and the same GCD written recursively)"}},spec:{id:"b2",kind:"type",title:"Euclid's GCD, calling itself",task:e.jsxs(e.Fragment,{children:[e.jsxs(T,{children:["read a fraction's top and bottom, find their GCD with a method ",e.jsx("code",{children:"gcd"})," that calls itself (Euclid's rule), and print the fraction in lowest terms."]})," When you run it, type ",e.jsx("code",{children:"3125"})," and then ",e.jsx("code",{children:"1000"}),": the answer is 25/8. Try ",e.jsx("code",{children:"75"})," and ",e.jsx("code",{children:"100"})," too."]}),show:Le,typeLines:[5,6,8,11,17],solution:Le,tests:[{inputs:["3125","1000"],expect:l("Numerator: 3125","Denominator: 1000","GCD = 125","Lowest terms: 25/8")},{hidden:!0,inputs:["75","100"],expect:l("Numerator: 75","Denominator: 100","GCD = 25","Lowest terms: 3/4"),why:"gcd must work for any pair, not only 3125 and 1000."}],requires:[x(/return\s+gcd\s*\(/,"gcd should call itself: return gcd(b, a % b);")],hints:["Line 11 is the main method line: public static void main(String[] args) {","When b is 0 the answer is a:  if (b == 0) {  then  return a;","Otherwise call gcd again with the smaller pair:  return gcd(b, a % b);"]}},{idea:{title:"Keep asking until q: next, equalsIgnoreCase, NumberFormatException",text:["sc.next() reads the next word as a String, so q and 3.125 both arrive as text, and the program decides what to do with it.",'text.equalsIgnoreCase("q") is true for q and for Q. Compare Strings with equals or equalsIgnoreCase, never with ==.','new BigDecimal("abc") cannot make a number, so Java throws a NumberFormatException. A try ... catch catches it: the program prints a message and the loop goes on instead of crashing.'],example:l("try {",'    BigDecimal v = new BigDecimal("abc");',"} catch (NumberFormatException e) {",'    System.out.println("Invalid number");',"}"),lessons:[{unitId:"UnitTK_2",label:"Lesson TK.2 (String methods)"},{unitId:"UnitTK_1",label:"Lesson TK.1 (wrapper classes and parsing)"}]},spec:{id:"b3",kind:"type",title:"Ask again and again, until q",task:e.jsxs(e.Fragment,{children:[e.jsxs(T,{children:["keep asking for a number until the user types q (or Q); for each number print how many digits it has after the point, and for text that is not a number print ",e.jsx("code",{children:"Invalid number, try again."})," instead of crashing."]})," When you run it, type ",e.jsx("code",{children:"3.125"}),", ",e.jsx("code",{children:"abc"}),", ",e.jsx("code",{children:"0.5"})," and ",e.jsx("code",{children:"q"}),", one at a time."]}),show:Te,typeLines:[9,10,13,16,17],solution:Te,tests:[{inputs:["3.125","abc","0.5","q"],expect:l("Enter a number (q to quit): 3.125","Digits after the point: 3","Enter a number (q to quit): abc","Invalid number, try again.","Enter a number (q to quit): 0.5","Digits after the point: 1","Enter a number (q to quit): q","Bye")},{hidden:!0,inputs:["7","x1","Q"],expect:l("Enter a number (q to quit): 7","Digits after the point: 0","Enter a number (q to quit): x1","Invalid number, try again.","Enter a number (q to quit): Q","Bye"),why:"A capital Q must stop the loop too: use equalsIgnoreCase."}],requires:[x(/equalsIgnoreCase\s*\(/,'Use text.equalsIgnoreCase("q") so q and Q both stop.'),x(/catch\s*\(\s*NumberFormatException/,'Catch the NumberFormatException that new BigDecimal("abc") throws.')],hints:["String text = sc.next();  reads one word.",'if (text.equalsIgnoreCase("q")) {  is true for q and Q.',"try {  goes before new BigDecimal(text), and  } catch (NumberFormatException e) {  after the print."]}},{idea:{title:"Mixed fractions with negative numbers: /, % and Math.abs",text:["25/8 is top-heavy: the top is bigger than the bottom. As a mixed fraction it is 3 1/8: the whole part is 25 / 8 = 3 (whole-number division drops the rest) and the rest is 25 % 8 = 1.","With a negative top, Java gives -25 / 8 = -3 and -25 % 8 = -1: the remainder keeps the sign of the top. We want -3 1/8, so the rest is Math.abs(-25 % 8) = 1.","Math.abs also decides whether it is top-heavy at all: Math.abs(-25) > 8."],example:l("-25 / 8             // -3","-25 % 8             // -1","Math.abs(-25 % 8)   // 1, so -25/8 = -3 1/8"),lessons:[{unitId:"UnitTK_3",label:"Lesson TK.3 (the Math class)"},{unitId:"Unit5_1",label:"Lesson 5.1 (/ and %)"}]},spec:{id:"b4",kind:"type",title:"Top-heavy? Make it a mixed fraction",task:e.jsxs(e.Fragment,{children:[e.jsx(T,{children:"read a fraction's top and bottom; if it is top-heavy (the top, without its sign, is bigger than the bottom, and the bottom is not 1), print it as a mixed fraction. It must work for a negative top too: -25/8 is -3 1/8."})," When you run it, type ",e.jsx("code",{children:"-25"})," and then ",e.jsx("code",{children:"8"}),"; try ",e.jsx("code",{children:"3"})," and ",e.jsx("code",{children:"4"})," too."]}),show:Ee,typeLines:[10,11,12,17],solution:Ee,tests:[{inputs:["-25","8"],expect:l("Numerator: -25","Denominator: 8","Mixed fraction = -3 1/8")},{hidden:!0,inputs:["7","2"],expect:l("Numerator: 7","Denominator: 2","Mixed fraction = 3 1/2"),why:"A positive top-heavy fraction: 7/2 = 3 1/2."},{hidden:!0,inputs:["3","4"],expect:l("Numerator: 3","Denominator: 4","Not top-heavy: 3/4"),why:"3/4 is not top-heavy, so it stays as it is."}],requires:[x(/Math\s*\.\s*abs\s*\(\s*top\s*%/,"The rest is Math.abs(top % bottom), so it has no minus sign.")],hints:["if (Math.abs(top) > bottom && bottom != 1) {","long whole = top / bottom;  and  long rest = Math.abs(top % bottom);","Line 17 closes the main method: a } indented by 4 spaces."]}}],LabExp2:[{idea:{title:"Push: an array and a top index",text:["A stack here is an int array and one int, top: the index of the top element. An empty stack has top = -1.","To push: move top up by one, then store the value there: data[top] = value.","When top is already data.length - 1 the array is full, and one more push is an overflow: say so and change nothing."],example:l("capacity 3: push 10, 20, 30, 40","top: -1, then 0, 1, 2","40: Stack Overflow, top stays 2"),lesson:{unitId:"Unit7_1",label:"Lesson 7.1 (arrays)"}},spec:{id:"b1",kind:"type",title:"Push until it overflows",task:e.jsxs(e.Fragment,{children:[e.jsxs(T,{children:["push the values the user types onto a stack that holds 3 numbers, printing top after each push, and print ",e.jsx("code",{children:"Stack Overflow! Cannot push"})," and the value when the stack is full."]})," When you run it, type ",e.jsx("code",{children:"4"}),", then ",e.jsx("code",{children:"10"}),", ",e.jsx("code",{children:"20"}),", ",e.jsx("code",{children:"30"}),", ",e.jsx("code",{children:"40"}),"."]}),show:Ce,typeLines:[3,7,13,16,17],solution:Ce,tests:[{inputs:["4","10","20","30","40"],expect:l("How many values? 4","Value: 10","10 pushed, top is now 0","Value: 20","20 pushed, top is now 1","Value: 30","30 pushed, top is now 2","Value: 40","Stack Overflow! Cannot push 40")},{hidden:!0,inputs:["5","1","2","3","4","5"],expect:l("How many values? 5","Value: 1","1 pushed, top is now 0","Value: 2","2 pushed, top is now 1","Value: 3","3 pushed, top is now 2","Value: 4","Stack Overflow! Cannot push 4","Value: 5","Stack Overflow! Cannot push 5"),why:"Once the stack is full, every further push overflows and top stays at 2."}],requires:[x(/data\s*\[\s*top\s*\]\s*=/,"Store the value at data[top].")],hints:["Line 3 is the class line: public class Main {","Empty: int top = -1;   Full: if (top == data.length - 1) {","Push moves top first, then stores:  top = top + 1;  then  data[top] = v;"]}},{idea:{title:"Pop: read the top, then move top down",text:["Pop is push backwards: first read data[top], then move top down by one.","The number stays in the array, but it is no longer in the stack: top says where the stack ends.","When top is -1 the stack is empty, and a pop is an underflow: say so and change nothing."],example:l("data = {10, 20, 30}, top = 2","pop: 30, top = 1","pop: 20, top = 0","pop: 10, top = -1","pop: Stack Underflow")},spec:{id:"b2",kind:"type",title:"Pop until it underflows",task:e.jsxs(e.Fragment,{children:[e.jsxs(T,{children:["a stack already holds 10, 20 and 30 (30 on top); pop as many times as the user asks, printing each popped value, and print ",e.jsx("code",{children:"Stack Underflow! The stack is empty"})," when nothing is left."]})," When you run it, type ",e.jsx("code",{children:"4"}),"."]}),show:Ae,typeLines:[4,7,11,14,15],solution:Ae,tests:[{inputs:["4"],expect:l("How many pops? 4","30 popped from the stack","20 popped from the stack","10 popped from the stack","Stack Underflow! The stack is empty","top is now -1")},{hidden:!0,inputs:["2"],expect:l("How many pops? 2","30 popped from the stack","20 popped from the stack","top is now 0"),why:"Two pops take 30 and 20 and leave top at 0."}],hints:["Line 4 is the main method line: public static void main(String[] args) {","Empty means  if (top == -1) {","Print data[top] first, then  top = top - 1;"]}},{idea:{title:"Display: from the top down to 0",text:["Display walks the stack from the top down: start at i = top and count down to 0, so the value pushed last comes first.","Only data[0] to data[top] are in the stack; anything above top is old data and is not shown.","If top is -1 there is nothing to show: print Stack is empty."],example:l("pushed 10, 20, 30: top = 2","for (int i = top; i >= 0; i--)","prints 30 20 10")},spec:{id:"b3",kind:"type",title:"Show the stack, top first",task:e.jsxs(e.Fragment,{children:[e.jsxs(T,{children:["push the values the user types, then print the stack from the top down to the bottom, or ",e.jsx("code",{children:"Stack is empty"})," when nothing was pushed."]})," When you run it, type ",e.jsx("code",{children:"3"}),", then ",e.jsx("code",{children:"10"}),", ",e.jsx("code",{children:"20"}),", ",e.jsx("code",{children:"30"}),". Run it again and type ",e.jsx("code",{children:"0"}),"."]}),show:Fe,typeLines:[12,15,16,19,20],solution:Fe,tests:[{inputs:["3","10","20","30"],expect:l("How many values (up to 5)? 3","Value: 10","Value: 20","Value: 30","Stack (top to bottom): 30 20 10")},{hidden:!0,inputs:["0"],expect:l("How many values (up to 5)? 0","Stack is empty"),why:"Nothing pushed: top is still -1."},{hidden:!0,inputs:["5","1","2","3","4","5"],expect:l("How many values (up to 5)? 5","Value: 1","Value: 2","Value: 3","Value: 4","Value: 5","Stack (top to bottom): 5 4 3 2 1"),why:"Count down from top to 0."}],hints:['if (top == -1) {  then  System.out.println("Stack is empty");',"Count down:  for (int i = top; i >= 0; i--) {",'Inside the loop:  System.out.print(data[i] + " ");']}}],LabExp3:[{idea:{title:"ArrayList<Integer>, and why not int",text:["An array has a fixed size; an ArrayList grows as you add to it. add(v) puts v at the end, get(i) reads element i, set(i, v) changes it, size() counts them. Printing the list shows [45, 12, 78].","An ArrayList holds objects only, so a list of whole numbers is ArrayList<Integer>, not ArrayList<int>. Integer is the wrapper class around an int (Double wraps a double, and so on).","Java wraps and unwraps for you (autoboxing): list.add(45) stores an Integer, and int x = list.get(0) gives an int back."],example:l("ArrayList<Integer> list = new ArrayList<>();","list.add(45);         // [45]","int x = list.get(0);  // 45"),lessons:[{unitId:"UnitTK_5",label:"Lesson TK.5 (ArrayList)"},{unitId:"UnitTK_1",label:"Lesson TK.1 (wrapper classes)"}]},spec:{id:"b1",kind:"type",title:"A list that grows",task:e.jsxs(e.Fragment,{children:[e.jsx(T,{children:"read n numbers into an ArrayList, print the list and its size, read its first element, then change that element to ten times itself and print the list again."})," When you run it, type ",e.jsx("code",{children:"4"}),", then ",e.jsx("code",{children:"45 12 78 34"})," on one line."]}),show:Ie,typeLines:[4,7,12,16,18],solution:Ie,tests:[{inputs:["4","45 12 78 34"],expect:l("How many numbers? 4","Enter 4 numbers: 45 12 78 34","List: [45, 12, 78, 34]","Size: 4","First: 45","After set: [450, 12, 78, 34]")},{hidden:!0,inputs:["2","-3 7"],expect:l("How many numbers? 2","Enter 2 numbers: -3 7","List: [-3, 7]","Size: 2","First: -3","After set: [-30, 7]"),why:"Read the numbers the user types, not fixed ones."}],requires:[x(/ArrayList\s*<\s*Integer\s*>/,"The list is an ArrayList<Integer>.")],hints:["Line 4 is the class line: public class Main {","ArrayList<Integer> list = new ArrayList<>();  and  list.add(sc.nextInt());","int first = list.get(0);  then  list.set(0, first * 10);"]}},{idea:{title:"Bubble sort with get and set",text:["Bubble sort compares neighbours: if element j is bigger than element j + 1, swap them. One pass carries the biggest number to the end, like a bubble rising.","n - 1 passes sort n numbers, and each pass can stop one place earlier than the last (j < n - i - 1).","With an ArrayList you read with get(j) and write with set(j, v). A swap needs a temp variable: temp = a; a = b; b = temp."],example:l("[45, 12, 78, 9]","pass 1: [12, 45, 9, 78]","pass 2: [12, 9, 45, 78]","pass 3: [9, 12, 45, 78]"),lessons:[{unitId:"Unit7_3",label:"Lesson 7.3 (bubble sort)"},{unitId:"UnitTK_5",label:"Lesson TK.5 (ArrayList)"}]},spec:{id:"b2",kind:"type",title:"Bubble sort, pass by pass",task:e.jsxs(e.Fragment,{children:[e.jsx(T,{children:"read n numbers into an ArrayList and sort them smallest first with bubble sort written yourself (compare neighbours, swap with get and set), printing the list after every pass."})," When you run it, type ",e.jsx("code",{children:"4"}),", then ",e.jsx("code",{children:"45 12 78 9"}),"."]}),show:Be,typeLines:[5,16,17,18,19],solution:Be,tests:[{inputs:["4","45 12 78 9"],expect:l("How many numbers? 4","Enter 4 numbers: 45 12 78 9","After pass 1: [12, 45, 9, 78]","After pass 2: [12, 9, 45, 78]","After pass 3: [9, 12, 45, 78]","Sorted: [9, 12, 45, 78]")},{hidden:!0,inputs:["3","-1 5 -7"],expect:l("How many numbers? 3","Enter 3 numbers: -1 5 -7","After pass 1: [-1, -7, 5]","After pass 2: [-7, -1, 5]","Sorted: [-7, -1, 5]"),why:"Negative numbers sort the same way."}],forbids:[x(/Collections\s*\.\s*sort|\.sort\s*\(|Arrays\s*\.\s*sort/,"Write the bubble sort yourself: no Collections.sort or Arrays.sort.")],hints:["Line 5 is the main method line: public static void main(String[] args) {","Compare neighbours:  if (list.get(j) > list.get(j + 1)) {","Swap in three lines:  int temp = list.get(j);  list.set(j, list.get(j + 1));  list.set(j + 1, temp);"]}},{idea:{title:"Max, min, sum and average with for-each",text:["for (int x : list) visits every element in turn (for-each): no index needed.","Start max and min at the first element, not at 0, or a list of negative numbers would give a wrong max.","sum / size with two ints drops the decimals: 79 / 2 is 39. Cast first: (double) sum / list.size() is 39.5. printf with %.2f prints it with 2 decimals."],example:l("int sum = 0;","for (int x : list) {","    sum = sum + x;","}"),lessons:[{unitId:"Unit7_2",label:"Lesson 7.2 (sum, average, largest)"},{unitId:"UnitTK_3",label:"Lesson TK.3 (the Math class)"}]},spec:{id:"b3",kind:"type",title:"Largest, smallest, total, average",task:e.jsxs(e.Fragment,{children:[e.jsx(T,{children:"read n numbers into an ArrayList and, in one for-each walk, find the largest, the smallest and the total; then print them and the average with 2 decimals."})," When you run it, type ",e.jsx("code",{children:"4"}),", then ",e.jsx("code",{children:"45 12 78 9"}),"."]}),show:Oe,typeLines:[14,17,24,26,27],solution:Oe,tests:[{inputs:["4","45 12 78 9"],expect:l("How many numbers? 4","Enter 4 numbers: 45 12 78 9","Maximum: 78","Minimum: 9","Sum: 144","Average: 36.00")},{hidden:!0,inputs:["2","-3 -8"],expect:l("How many numbers? 2","Enter 2 numbers: -3 -8","Maximum: -3","Minimum: -8","Sum: -11","Average: -5.50"),why:"Max and min must start from the first element, not from 0, and the average must keep its decimals."}],requires:[x(/\(\s*double\s*\)/,"Cast the sum to double before dividing: (double) sum / list.size().")],hints:["int max = list.get(0);  starts at the first element.","for (int x : list) {  visits each element;  sum = sum + x;  adds it.",'double avg = (double) sum / list.size();  then  System.out.println("Maximum: " + max);']}}],LabExp4:[{idea:{title:"toString: an object that prints itself",text:["Every class extends Object, even without the word extends, and Object's toString() prints the class name and a hash code: Player@1b6d3586.",'Override it with public String toString() and return the fields in words. println(p) and "text" + p both call it for you.',"Put @Override above it: if the header is wrong, the compiler tells you."],example:l("System.out.println(p);   // without toString: Player@1b6d3586","System.out.println(p);   // with it: Arjun Kumar, Runs 5420"),lesson:{unitId:"Unit10_7",label:"Lesson 10.7 (the Object class)"}},spec:{id:"b1",kind:"type",title:"A player that prints in words",task:e.jsx(e.Fragment,{children:e.jsxs(T,{children:["make a Player print as its name and runs, ",e.jsx("code",{children:"Arjun Kumar, Runs 5420"}),", instead of ",e.jsx("code",{children:"Player@1b6d3586"}),", both on its own and inside a longer line of text."]})}),show:Re,typeLines:[10,11,12,16,20],solution:Re,tests:[{expect:l("Arjun Kumar, Runs 5420","Player 2: Vikram Rao, Runs 7815")}],requires:[x(/public\s+String\s+toString\s*\(\s*\)/,"The header must be public String toString(), exactly as in Object."),x(/return\s+name\s*\+/,'Build the text from the fields: return name + ", Runs " + runs;')],hints:["Line 16 is the class line: public class Main {","@Override  then  public String toString() {",'return name + ", Runs " + runs;  and  System.out.println(p);  calls it for you.']}},{idea:{title:"equals(Object): same data, equal players",text:["p1 == p2 asks: the very same object? Two players made with the same data are two objects, so it is false. Object's own equals() does the same as ==.","Override public boolean equals(Object obj) in four steps: the same object gives true; null or another class gives false; otherwise cast obj back to a Player and compare every field.","Numbers are compared with ==, Strings with equals(). The parameter must be Object: equals(Player other) would be an overload, not an override."],example:l("if (this == obj) return true;","if (obj == null || getClass() != obj.getClass()) return false;","Player other = (Player) obj;","return runs == other.runs && name.equals(other.name);"),lesson:{unitId:"Unit10_7",label:"Lesson 10.7 (the Object class)"}},spec:{id:"b2",kind:"type",title:"Equal when the data is equal",task:e.jsx(e.Fragment,{children:e.jsxs(T,{children:["make two players with the same name and runs count as equal with ",e.jsx("code",{children:"equals"}),", while ",e.jsx("code",{children:"=="})," still tells the two objects apart; a player with other runs, ",e.jsx("code",{children:"null"})," and a String must not be equal to p1."]})}),show:Pe,typeLines:[11,15,18,19,24],solution:Pe,tests:[{expect:l("p1 == p2: false","p1.equals(p2): true","p1.equals(p3): false","p1.equals(null): false","p1.equals(a String): false")}],requires:[x(/public\s+boolean\s+equals\s*\(\s*Object\s+\w+\s*\)/,"equals must take an Object: public boolean equals(Object obj)."),x(/\(\s*Player\s*\)\s*obj/,"Cast obj back to a Player: Player other = (Player) obj;")],hints:["Line 24 is the main method line: public static void main(String[] args) {","public boolean equals(Object obj) {  and  if (obj == null || getClass() != obj.getClass()) {","Player other = (Player) obj;  then  return runs == other.runs && name.equals(other.name);"]}},{idea:{title:"hashCode: equal players, equal hash codes",text:["HashSet and HashMap first look up an object by its hashCode(), and only then ask equals(). Object's hashCode() gives two equal players two different numbers, so a set would keep both.","The rule: if a.equals(b) is true, a.hashCode() == b.hashCode() must be true. Build hashCode from the same fields equals compares: add up the String's hash code and the numbers.","getClass().getName() tells you what an object really is, even through an Object variable."],example:l("public int hashCode() {","    return name.hashCode() + runs;","}"),lesson:{unitId:"Unit10_7",label:"Lesson 10.7 (the Object class)"}},spec:{id:"b3",kind:"type",title:"One player in the squad, not two",task:e.jsx(e.Fragment,{children:e.jsx(T,{children:"give two equal players the same hash code, so a HashSet squad keeps only one of them, and print the class of a player kept in an Object variable."})}),show:De,typeLines:[22,23,32,35],solution:De,tests:[{expect:l("Same hash code: true","Players in the squad: 1","Class: Player")}],requires:[x(/public\s+int\s+hashCode\s*\(\s*\)/,"Override public int hashCode().")],hints:["public int hashCode() {  then  return name.hashCode() + runs;","HashSet<Player> squad = new HashSet<>();",'Line 35 prints the size: System.out.println("Players in the squad: " + squad.size());']}}],LabExp5:[{idea:{title:"Way 1: extend Thread, override run(), call start()",text:["A thread is a second path through your program that runs alongside main. Way 1: write a class that extends Thread and put the thread's work in public void run().","start() makes the new thread, and the new thread calls run(). If you call run() yourself, it is an ordinary method call: it runs on main, and no new thread is made.","join() makes main wait until that thread has finished. Thread.currentThread().getName() tells you which thread is running a line."],example:l("Printer p = new Printer();",'p.start();   // new thread: run() prints "on Printer"','p.run();     // no new thread: run() prints "on main"'),lesson:{unitId:"Unit11_1",label:"Lesson 11.1 (threads and the Thread class)"}},spec:{id:"b1",kind:"type",title:"A thread of your own",task:e.jsx(e.Fragment,{children:e.jsx(T,{children:"make a Printer thread that prints three numbered lines from its own thread (named Printer), while main waits for it and then says it is back in main. The thread's name in each line proves the lines did not run on main."})}),show:ze,typeLines:[1,2,9,13,14],solution:ze,tests:[{expect:l("Thread class: 1 on Printer","Thread class: 2 on Printer","Thread class: 3 on Printer","Back in main")}],requires:[x(/extends\s+Thread\b/,"Printer extends Thread."),x(/\.start\s*\(\s*\)/,"Start the thread with start().")],forbids:[x(/\bp\s*\.\s*run\s*\(\s*\)/,"Call p.start(), not p.run(): run() would not make a new thread.")],hints:["Line 9 is the class line: public class Main {","class Printer extends Thread {  then  public void run() {","p.start();  makes the thread; p.join();  waits for it."]}},{idea:{title:"Way 2: implement Runnable and hand it to a Thread",text:["Way 2: write a class that implements Runnable. It only has the job, public void run(); it is not a thread itself.","To run the job, give it to a Thread: new Thread(job). Then start() and join() as before.","Why have two ways? A class can extend only one parent. A class that implements Runnable is still free to extend another class."],example:l("Countdown job = new Countdown();   // the job","Thread t = new Thread(job);        // the worker that runs it","t.start();"),lesson:{unitId:"Unit11_2",label:"Lesson 11.2 (Runnable, join and sleep)"}},spec:{id:"b2",kind:"type",title:"A job for a thread",task:e.jsx(e.Fragment,{children:e.jsxs(T,{children:["count down 3, 2, 1 in a thread made from a Runnable job, and print ",e.jsx("code",{children:"Countdown done"})," only after the thread has finished."]})}),show:Ne,typeLines:[1,10,12,13],solution:Ne,tests:[{expect:l("Runnable class: 3","Runnable class: 2","Runnable class: 1","Countdown done")}],requires:[x(/implements\s+Runnable\b/,"Countdown implements Runnable."),x(/new\s+Thread\s*\(\s*job\s*\)/,"Give the job to a Thread: new Thread(job).")],forbids:[x(/\bjob\s*\.\s*run\s*\(\s*\)/,"Start the Thread with t.start(); job.run() would run on main.")],hints:["Line 10 is the main method line: public static void main(String[] args) throws InterruptedException {","class Countdown implements Runnable {","Thread t = new Thread(job);  then  t.start();"]}},{idea:{title:"Two threads at once, and who goes first",text:["Start two threads and they run at the same time. Which one prints first, and whether their lines mix, is up to the scheduler, and it can change from run to run.","What stays fixed: each thread's own lines come in its own order (Up counts up, Down counts down).","Start both threads first, then join() both. Only then is main sure that both have finished."],example:l("t1.start(); t2.start();   // both running now","t1.join();  t2.join();    // main waits for both",'System.out.println("Both threads have finished.");'),lessons:[{unitId:"Unit11_2",label:"Lesson 11.2 (join)"},{unitId:"Unit11_3",label:"Lesson 11.3 (the thread life cycle)"}]},spec:{id:"b3",kind:"type",title:"Up and Down together",task:e.jsx(e.Fragment,{children:e.jsxs(T,{children:["run a Thread subclass that counts up 1 to 5 and a Runnable that counts down 5 to 1 at the same time, and print ",e.jsx("code",{children:"Both threads have finished."})," as the very last line."]})}),show:Je,typeLines:[19,20,22,24,25],solution:Je,expectNote:{sample:l("Up: 1","Up: 2","Up: 3","Up: 4","Up: 5","Down: 5","Down: 4","Down: 3","Down: 2","Down: 1","Both threads have finished."),note:"The Up and Down lines may come in another order, or mixed. Each count keeps its own order, and the last line is always last."},tests:[{label:"Both threads",check:Zt}],requires:[x(/\.join\s*\(\s*\)[\s\S]*\.join\s*\(\s*\)/,"Wait for both threads with join().")],hints:["Thread t1 = new Up();  and  Thread t2 = new Thread(new Down());","t2.start();  and later  t2.join();",'Line 25 prints the last line: System.out.println("Both threads have finished.");']}}],LabExp6:[{idea:{title:"A file keeps what memory forgets",text:["When a program ends, its variables are gone. What it wrote in a file stays, and any program can read it later.","Open a file inside try ( ... ), and Java closes it for you at the end. Closing matters: it is what puts your data safely in the file.","A file may be missing or locked, so opening one can throw an exception. Java makes you deal with it: here a catch prints the error. (import java.io.*; brings in every class of the java.io package.)"],example:l('try (PrintWriter out = new PrintWriter(new FileWriter("name.txt"))) {','    out.println("Priya Sharma");   // goes into the file, not on the screen',"}                                  // closed here"),lesson:{unitId:"Unit12_1",label:"Lesson 12.1 (writing and reading files)"}},spec:{id:"b1",kind:"type",title:"One line into a file and back",task:e.jsx(e.Fragment,{children:e.jsxs(T,{children:["store a student's name in the file ",e.jsx("code",{children:"name.txt"}),", then open the file again and show the name that was read from it."]})}),show:_e,typeLines:[3,5,6,12,13],solution:_e,tests:[{expect:l("Stored in name.txt","Read back: Priya Sharma")}],requires:[x(/new\s+FileWriter\s*\(\s*"name\.txt"\s*\)/,'Write to name.txt with new FileWriter("name.txt").'),x(/new\s+FileReader\s*\(\s*"name\.txt"\s*\)/,'Read name.txt with new FileReader("name.txt").')],hints:["Line 3 is the class line: public class Main {",'try (PrintWriter out = new PrintWriter(new FileWriter("name.txt"))) {  then  out.println("Priya Sharma");','try (BufferedReader in = new BufferedReader(new FileReader("name.txt"))) {  then  String name = in.readLine();']}},{idea:{title:"Serializable: a whole object into a file",text:["println can only write text. ObjectOutputStream writes a whole object, all its fields at once, as bytes. This is called serialization.","The object's class must say implements Serializable. It has no methods to write: it only gives permission.","serialVersionUID is the version number of the class. It is saved with the object, so that the program that reads the file can check it has the same class."],example:l("class Student implements Serializable { ... }","",'new FileOutputStream("small.dat")     // opens the file for bytes',"new ObjectOutputStream( ... )          // turns objects into bytes","out.writeObject(s);                    // saves s"),lesson:{unitId:"Unit12_5",label:"Lesson 12.5 (serialization)"}},spec:{id:"b2",kind:"type",title:"Store a student object",task:e.jsx(e.Fragment,{children:e.jsxs(T,{children:["make a student with roll number 101 and the name Priya, and store the whole object in the file ",e.jsx("code",{children:"small.dat"})," with one call."]})}),show:le,typeLines:[3,4,15,17,18],solution:le,tests:[{expect:"Student object stored in small.dat"}],requires:[x(/implements\s+Serializable\b/,"Student implements Serializable."),x(/\.writeObject\s*\(\s*s\s*\)/,"Save the object with out.writeObject(s).")],hints:["class Student implements Serializable {  then  private static final long serialVersionUID = 1L;","Line 15 is the main method line: public static void main(String[] args) {",'try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("small.dat"))) {  then  out.writeObject(s);']}},{idea:{title:"Another program reads the object back",text:["ObjectInputStream does the reverse: readObject() builds the object again from the bytes. This is deserialization.","readObject() can return an object of any class, so its type is Object. Cast it: (Student) obj.","The reading program needs the same Student class: same name, same fields, same serialVersionUID."],example:l("Object obj = in.readObject();   // some object","Student s = (Student) obj;      // I know it is a Student","s.display();"),lessons:[{unitId:"Unit12_5",label:"Lesson 12.5 (serialization)"},{unitId:"Unit10_7",label:"Lesson 10.7 (casting back from Object)"}]},spec:{id:"b3",kind:"type",title:"Read the student back",task:e.jsx(e.Fragment,{children:e.jsxs(T,{children:["this is a second program: it never makes a student itself. Read the object that program 2 stored in ",e.jsx("code",{children:"small.dat"})," and display it. (The file is put in place before each run, just as program 2 leaves it.)"]})}),show:Ue,typeLines:[21,22,23,24,25],solution:Ue,setup:{code:le},tests:[{expect:l("Student object read from small.dat","Roll No: 101","Name: Priya")},{hidden:!0,label:"Another student in the file",why:"Show what the file holds.",setup:{code:le.replace('101, "Priya"','202, "Kavin"')},expect:l("Student object read from small.dat","Roll No: 202","Name: Kavin")}],requires:[x(/\.readObject\s*\(\s*\)/,"Read the object with in.readObject()."),x(/\(\s*Student\s*\)/,"Cast it: (Student) obj.")],forbids:[x(/new\s+Student\s*\(/,"Don't make a new Student here: read it from the file.")],hints:['try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("small.dat"))) {',"Object obj = in.readObject();  then  Student s = (Student) obj;",'Line 24 prints: System.out.println("Student object read from small.dat");  and line 25 calls s.display();']}},{idea:{title:"The Enter that nextInt() leaves behind",text:["The user types 101 and presses Enter. nextInt() takes the 101 and leaves the Enter waiting.","nextLine() reads up to the next Enter. So straight after nextInt() it finds that one, and gives you an empty name.","The cure is one extra sc.nextLine(); after the number, to read the Enter away. Then nextLine() reads the whole name, spaces too."],example:l("int roll = sc.nextInt();       // takes 101, leaves Enter","sc.nextLine();                 // takes the Enter away","String name = sc.nextLine();   // Priya Sharma"),lesson:{unitId:"Unit7_0",label:"Lesson 7.0 (keyboard input with Scanner)"}},spec:{id:"b4",kind:"type",title:"A number, then a full name",task:e.jsx(e.Fragment,{children:e.jsxs(T,{children:["read a roll number, then a full name with a space in it, and print them together: ",e.jsx("code",{children:"101 is Priya Sharma"}),"."]})}),show:He,typeLines:[7,8,10,13],solution:He,tests:[{inputs:["101","Priya Sharma"],expect:l("Enter roll number: 101","Enter name: Priya Sharma","101 is Priya Sharma")},{hidden:!0,inputs:["202","Kavin Raj"],expect:l("Enter roll number: 202","Enter name: Kavin Raj","202 is Kavin Raj")}],requires:[x(/nextInt\s*\(\s*\)[\s\S]*nextLine\s*\(\s*\)[\s\S]*nextLine\s*\(\s*\)/,"Read the Enter away with one extra sc.nextLine();")],hints:["int roll = sc.nextInt();","sc.nextLine();  on a line of its own, then later  String name = sc.nextLine();","Line 13 is a closing }"]}}],LabExp7:[{idea:{title:"The race: two threads, one counter",text:["count = count + 1 is three steps: read count, add 1, write it back. If the other thread runs between the read and the write, it writes its own count, and one update is lost.","Here the three steps are written out, with Thread.yield() between the read and the write: yield() lets the other thread in, so the race shows every time. (On a multi-core computer it happens even without yield().)","Two threads each add 1 a thousand times to the same counter. You expect 2000. Run it a few times and look."],example:l("int temp = count;   // A reads 5","Thread.yield();     // B reads 5, writes 6","count = temp + 1;   // A writes 6: B's update is lost"),lesson:{unitId:"Unit11_4",label:"Lesson 11.4 (race conditions and synchronized)"}},spec:{id:"b1",kind:"type",title:"Watch updates vanish",task:e.jsx(e.Fragment,{children:e.jsx(T,{children:"let two threads add 1 to the same counter 1000 times each, with a gap between reading and writing the count, and print the count you expected (2000) and the count you got. Run it more than once: the count you get is usually less than 2000 and changes from run to run."})}),show:Me,typeLines:[5,6,7,25,35],solution:Me,expectNote:{label:"EXPECTED OUTPUT (THE SECOND NUMBER CHANGES FROM RUN TO RUN)",sample:l("Expected: 2000","Got: 1497"),note:"Any count up to 2000 passes. Below 2000 means updates were lost."},tests:[{label:"Counts",check:en}],requires:[x(/Thread\s*\.\s*yield\s*\(\s*\)/,"Call Thread.yield(); between the read and the write.")],hints:["int temp = count;  then  Thread.yield();  then  count = temp + 1;","Line 25 is the class line: public class Main {",'Line 35 prints the count: System.out.println("Got: " + c.count);']}},{idea:{title:"synchronized: one thread at a time",text:["Mark the method synchronized and each Counter object gets a lock. A thread must hold the lock to run the method; any other thread that calls a synchronized method on the same object waits.","So the read, the yield and the write happen together, and no update is lost: 2000 every time.","A synchronized block does the same for just a few lines: synchronized (this) { ... }."],example:l("synchronized void increment() {","    int temp = count;","    Thread.yield();      // the other thread waits outside","    count = temp + 1;","}"),lesson:{unitId:"Unit11_4",label:"Lesson 11.4 (race conditions and synchronized)"}},spec:{id:"b2",kind:"type",title:"Lock the counter",task:e.jsx(e.Fragment,{children:e.jsx(T,{children:"the same two threads and the same counter, but no update may be lost: the count must be exactly 2000 on every run."})}),show:qe,typeLines:[4,26,31,33,35],solution:qe,tests:[{expect:l("Expected: 2000","Got: 2000")}],requires:[x(/synchronized\s+void\s+increment/,"Mark increment() synchronized.")],hints:["synchronized void increment() {","Line 26 is the main method line: public static void main(String[] args) throws InterruptedException {",'a2.start();  and  a2.join();  then  System.out.println("Got: " + c.count);']}},{idea:{title:"One task, two threads",text:["The lab program puts the job in a class of its own: CountTask implements Runnable. It keeps the counter it is given and calls increment() in run().","Give the same task object to two threads, and both threads work on the same counter.","Counter is abstract (Lesson 9.4): runTwoThreads works for any counter, so the lab calls it once with an unsafe counter and once with a safe one."],example:l("CountTask task = new CountTask(counter);","Thread t1 = new Thread(task);","Thread t2 = new Thread(task);   // same task, same counter"),lessons:[{unitId:"Unit11_2",label:"Lesson 11.2 (Runnable)"},{unitId:"Unit9_4",label:"Lesson 9.4 (abstract classes)"}]},spec:{id:"b3",kind:"type",title:"A task shared by two threads",task:e.jsx(e.Fragment,{children:e.jsx(T,{children:"write the counting job as a Runnable class, run it on two threads that share one safe counter, and print the final count (2000) returned by a method that waits for both threads."})}),show:We,typeLines:[3,12,28,30,39],solution:We,tests:[{expect:"Final count: 2000"}],requires:[x(/class\s+CountTask\s+implements\s+Runnable\b/,"CountTask implements Runnable."),x(/new\s+Thread\s*\(\s*task\s*\)/,"Give the task to each Thread: new Thread(task).")],hints:["abstract void increment();  has no body, just a ;","class CountTask implements Runnable {  and  CountTask task = new CountTask(counter);",'Thread t2 = new Thread(task);  and line 39 prints: System.out.println("Final count: " + runTwoThreads(new SafeCounter()));']}}],LabExp8:[{idea:{title:"clone(): a real copy, not a second name",text:["same = a; does not copy anything. Now two names point to one object, and a change shows through both.","clone() makes a new object with the same values. Every class inherits it from Object, and super.clone() does the work.","The class must say implements Cloneable, or super.clone() throws CloneNotSupportedException. clone() returns an Object, so cast the result."],example:l("Address same = a;                   // one object, two names","Address copy = (Address) a.clone(); // two objects"),lessons:[{unitId:"Unit12_3",label:"Lesson 12.3 (shallow and deep cloning)"},{unitId:"Unit10_7",label:"Lesson 10.7 (the Object class)"}]},spec:{id:"b1",kind:"type",title:"Copy an address",task:e.jsx(e.Fragment,{children:e.jsxs(T,{children:["an address gets a second name (",e.jsx("code",{children:"same"}),") and a clone (",e.jsx("code",{children:"copy"}),"). Then its city changes from Trichy to Chennai. Which of the two still says Trichy?"]})}),show:$e,typeLines:[1,9,10,14,18],solution:$e,tests:[{expect:l("same: Chennai","copy: Trichy")}],requires:[x(/implements\s+Cloneable\b/,"Address implements Cloneable."),x(/super\s*\.\s*clone\s*\(\s*\)/,"clone() returns super.clone().")],hints:["class Address implements Cloneable {  and line 14 is  public class Main {","protected Object clone() throws CloneNotSupportedException {  then  return super.clone();","Address copy = (Address) a.clone();"]}},{idea:{title:"Shallow copy: the inner object is shared",text:["An Employee has an Address inside. The field address does not hold the Address itself, only a reference to it, like an arrow.","super.clone() copies every field as it is. The arrow is copied, the Address is not. So both employees point to the same Address.","Change the original's name: the copy keeps its own. Change the original's city: the copy's city changes too."],example:l("original ---> [Ravi, address] ---+","                                 +---> [Trichy]","shallow  ---> [Ravi, address] ---+"),lesson:{unitId:"Unit12_3",label:"Lesson 12.3 (shallow and deep cloning)"}},spec:{id:"b2",kind:"type",title:"One address, two employees",task:e.jsx(e.Fragment,{children:e.jsx(T,{children:"make a shallow copy of an employee, then change the original's name and city. Does the copy keep the old name? The old city?"})}),show:Ke,typeLines:[9,19,24,26,28],solution:Ke,tests:[{expect:l("Original: Kumar, Chennai","Shallow: Ravi, Chennai","Same address? true")}],requires:[x(/\(\s*Employee\s*\)\s*super\s*\.\s*clone\s*\(\s*\)/,"Return (Employee) super.clone().")],hints:["class Employee implements Cloneable {  and  return (Employee) super.clone();","Line 24 is the main method line: public static void main(String[] args) throws CloneNotSupportedException {",'Employee shallow = original.shallowClone();  and  original.address.city = "Chennai";']}},{idea:{title:"Deep copy: an address of its own",text:["Start with the shallow copy, then give the copy its own Address: a clone of the original's.","That is one more line. For it, Address must be cloneable too.","Now nothing is shared. Change the original as you like: the deep copy stays as it was."],example:l("Employee copy = (Employee) super.clone();  // shallow so far","copy.address = (Address) address.clone();  // its own Address","return copy;"),lesson:{unitId:"Unit12_3",label:"Lesson 12.3 (shallow and deep cloning)"}},spec:{id:"b3",kind:"type",title:"Two addresses, two employees",task:e.jsx(e.Fragment,{children:e.jsx(T,{children:"copy an employee so completely that changing the original's city from Trichy to Chennai leaves the copy in Trichy."})}),show:Ge,typeLines:[24,25,26,33,36],solution:Ge,tests:[{expect:l("Original: Chennai","Deep: Trichy","Same address? false")}],requires:[x(/address\s*\.\s*clone\s*\(\s*\)/,"Clone the address too: address.clone().")],hints:["Employee copy = (Employee) super.clone();","copy.address = (Address) address.clone();  then  return copy;",'Employee deep = original.deepClone();  and line 36 prints: System.out.println("Deep: " + deep.address.city);']}}],LabExp9:[{idea:{title:"A form: a grid in the middle, the result below",text:["A window is a JFrame. It has five places (BorderLayout); you will use CENTER and SOUTH. Each place holds one part.","To put several parts in the centre, put them on a JPanel first. A GridLayout(2, 2, 10, 10) makes 2 rows and 2 columns of equal cells, with gaps of 10 pixels. add fills it row by row.",'An empty JLabel("") keeps a cell free. pack() makes the frame just as big as its contents need.'],example:l("JPanel form = new JPanel(new GridLayout(2, 2, 10, 10));","frame.add(form, BorderLayout.CENTER);","frame.add(result, BorderLayout.SOUTH);"),lessons:[{unitId:"Unit13_1",label:"Lesson 13.1 (frames)"},{unitId:"Unit13_5",label:"Lesson 13.5 (layout managers)"}]},spec:{id:"b1",kind:"type",gui:!0,title:"Lay out a form",task:e.jsxs(e.Fragment,{children:[e.jsx(T,{children:"how do you place a label, a text field and a button in neat rows, with a line for the result below them?"})," (The button does nothing yet.)"]}),show:Ve,typeLines:[4,7,9,13,14,17],solution:Ve,picture:e.jsxs(X,{title:"Distance Form",width:250,height:84,children:[e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,fontSize:12.5,fontWeight:700,alignItems:"center"},children:[e.jsx("span",{children:"Kilometres:"}),e.jsx("div",{style:{...ne,height:20}}),e.jsx("span",{}),e.jsx(Se,{children:"Convert"})]}),e.jsx("div",{style:{textAlign:"center",fontSize:12.5,fontWeight:700,paddingTop:5},children:"Result will be shown here"})]}),tests:[{label:"Your window",look:'FhT.describe(f.getContentPane(), "");',expect:l("BorderLayout","  CENTER: JPanel","    GridLayout 2 x 2","      JLabel [Kilometres:]","      JTextField []","      JLabel []","      JButton [Convert]","  SOUTH: JLabel [Result will be shown here]")}],hints:["Line 4 is the class line: public class Main {","JPanel form = new JPanel(new GridLayout(2, 2, 10, 10));  and  form.add(new JTextField(10));","frame.add(form, BorderLayout.CENTER);  frame.add(result, BorderLayout.SOUTH);  and last  frame.setVisible(true);"]}},{idea:{title:"A click reads the text field",text:["The button must know whom to call. The panel implements ActionListener and signs up: button.addActionListener(this). At each click Java calls its method actionPerformed.",'getText() always gives a String. Double.parseDouble turns "2.5" into the number 2.5.',"For a text such as abc it throws a NumberFormatException. Catch it, and tell the user in red."],example:l("button.addActionListener(this);","double km = Double.parseDouble(field.getText().trim());"),lessons:[{unitId:"Unit13_6",label:"Lesson 13.6 (event handling)"},{unitId:"UnitTK_1",label:"Lesson TK.1 (parseDouble)"}]},spec:{id:"b2",kind:"type",gui:!0,title:"Kilometres to metres",task:e.jsx(e.Fragment,{children:e.jsx(T,{children:"the user types 2.5 and clicks Convert. How does your program get that number, and what does it do when the user types abc?"})}),show:Ye,typeLines:[5,14,17,19,21,24,28],solution:Ye,picture:e.jsx(X,{title:"Kilometres to metres",width:330,height:42,children:e.jsxs("div",{style:de,children:[e.jsx("span",{style:{...ne,width:70},children:"2.5"}),e.jsx(Se,{children:"Convert"}),e.jsx("span",{style:{color:"#00f"},children:"2500.0 metres"})]})}),tests:[{label:"The checker types and clicks",look:`javax.swing.JTextField t = FhT.find(f, javax.swing.JTextField.class, 1);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
for (String s : new String[] {"2.5", "abc", " 12 "}) {
t.setText(s);
FhT.button(f, "Convert").doClick();
System.out.println("[" + s + "] " + l.getText() + " (" + FhT.colour(l.getForeground()) + ")");
}`,expect:l("[2.5] 2500.0 metres (blue)","[abc] Please enter a number (red)","[ 12 ] 12000.0 metres (blue)")}],requires:[x(/addActionListener\s*\(\s*this\s*\)/,"Sign the panel up with the button: button.addActionListener(this).")],hints:["public class Main extends JPanel implements ActionListener {  and  button.addActionListener(this);","public void actionPerformed(ActionEvent e) {  and  double km = Double.parseDouble(field.getText().trim());",'result.setText(km * 1000 + " metres");  result.setText("Please enter a number");  Line 28 is the main method line.']}},{idea:{title:"A list to choose from: JComboBox",text:["A JComboBox shows one item and opens a list. You give it an array of names. It tells its listener whenever the user chooses.","getSelectedIndex() gives the place of the chosen item: 0 for the first. With the same place you can look into a second array, where the rates are.",'Two arrays that belong together place by place are called parallel arrays. String.format("%.2f", x) shows two digits after the point.'],example:l("names:     INR    USD    EUR","inRupees:  1.0    83.50  90.20","place:     0      1      2"),lessons:[{unitId:"Unit13_6",label:"Lesson 13.6 (more sources)"},{unitId:"UnitTK_2",label:"Lesson TK.2 (String.format)"}]},spec:{id:"b3",kind:"type",gui:!0,title:"The rate of the chosen currency",task:e.jsxs(e.Fragment,{children:[e.jsx(T,{children:"the user picks USD from a list. How does the program find the rate that belongs to it?"})," (The rates are sample values.)"]}),show:Xe,typeLines:[7,13,17,18,19],solution:Xe,picture:e.jsx(X,{title:"Rates",width:250,height:42,children:e.jsxs("div",{style:de,children:[e.jsx("span",{style:ne,children:"USD ▾"}),"1 USD = 83.50 INR"]})}),tests:[{label:"The checker chooses USD, EUR, INR",look:`javax.swing.JComboBox b = FhT.find(f, javax.swing.JComboBox.class, 1);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
for (int i : new int[] {1, 2, 0}) {
b.setSelectedIndex(i);
System.out.println(l.getText());
}`,expect:l("Place in the list: 1","1 USD = 83.50 INR","Place in the list: 2","1 EUR = 90.20 INR","Place in the list: 0","1 INR = 1.00 INR")}],requires:[x(/getSelectedIndex\s*\(\s*\)/,"Ask the box for the chosen place: box.getSelectedIndex().")],hints:["JComboBox<String> box = new JComboBox<>(names);","box.addActionListener(this);  and  int i = box.getSelectedIndex();",'label.setText(String.format("1 %s = %.2f INR", names[i], inRupees[i]));  then  System.out.println("Place in the list: " + i);']}}],LabExp10:[{idea:{title:"Build the style bit by bit",text:["A Font has a name, a style and a size. The style is an int: Font.PLAIN is 0, Font.BOLD is 1, Font.ITALIC is 2.","Start with PLAIN and add what the user wants. style | Font.BOLD switches bold on and leaves the rest as it is.","Then make the font and put it on the label with setFont."],example:l("int style = Font.PLAIN;","style = style | Font.BOLD;",'sample.setFont(new Font("Serif", style, 32));'),lesson:{unitId:"Unit13_2",label:"Lesson 13.2 (fonts)"}},spec:{id:"b1",kind:"type",gui:!0,title:"Bold, italic, or both",task:e.jsx(e.Fragment,{children:e.jsxs(T,{children:["two switches, ",e.jsx("code",{children:"bold"})," and ",e.jsx("code",{children:"italic"}),", can each be true or false. How do you make one style out of them, whatever they are?"]})}),show:Qe,typeLines:[4,8,10,13,16],solution:Qe,picture:e.jsx(X,{title:"Style",width:240,height:80,style:{display:"flex",alignItems:"center",justifyContent:"center"},children:e.jsx("span",{style:{fontFamily:"Georgia, serif",fontWeight:700,fontStyle:"italic",fontSize:28},children:"Java Fonts"})}),tests:[{label:"Your label",look:`javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
System.out.println(l.getText() + ": " + FhT.font(l.getFont()));`,expect:"Java Fonts: Serif bold italic 32"}],requires:[x(/style\s*(=\s*style\s*\|\s*Font\s*\.\s*BOLD|\|=\s*Font\s*\.\s*BOLD)/,"Add bold to the style with |: style = style | Font.BOLD.")],hints:["public class Main {  and  int style = Font.PLAIN;","style = style | Font.BOLD;  and  style = style | Font.ITALIC;",'sample.setFont(new Font("Serif", style, 32));']}},{idea:{title:"Choose a colour by its name",text:["The user chooses a word, Yellow. The program needs a Color. Keep two arrays in the same order, one with the names and one with the colours.","getSelectedIndex() gives the place in the first array, and colors[that place] is the colour.","A JLabel is see-through. Only after setOpaque(true) does it paint its background."],example:l("sample.setOpaque(true);","sample.setBackground(colors[box.getSelectedIndex()]);"),lessons:[{unitId:"Unit13_3",label:"Lesson 13.3 (colours)"},{unitId:"Unit13_6",label:"Lesson 13.6 (event handling)"}]},spec:{id:"b2",kind:"type",gui:!0,title:"A label that changes its background",task:e.jsx(e.Fragment,{children:e.jsx(T,{children:"the user picks Yellow or Pink from a list. How does the word become a colour behind the text?"})}),show:Ze,typeLines:[7,12,16,20,23],solution:Ze,picture:e.jsx(X,{title:"Background",width:250,height:42,children:e.jsxs("div",{style:de,children:[e.jsx("span",{style:{background:"#ff0"},children:"Look behind me"}),e.jsx("span",{style:ne,children:"Yellow ▾"})]})}),tests:[{label:"The checker chooses Yellow, Pink, White",look:`javax.swing.JComboBox b = FhT.find(f, javax.swing.JComboBox.class, 1);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
for (int i : new int[] {1, 2, 0}) {
b.setSelectedIndex(i);
System.out.println(b.getSelectedItem() + ": you see " + FhT.pixel(l, 0, 0));
}`,expect:l("Yellow: you see yellow","Pink: you see pink","White: you see white")}],hints:["Color[] colors = {Color.WHITE, Color.YELLOW, Color.PINK};  in the same order as the names","sample.setOpaque(true);  and  box.addActionListener(this);","sample.setBackground(colors[box.getSelectedIndex()]);  Line 23 is the main method line."]}},{idea:{title:"Many controls, one method",text:["With a size list, a Bold box and more, you could write a listener for each. Simpler: every control calls the same method, and that method reads all of them again.","isSelected() tells whether a check box is ticked. getSelectedItem() gives the chosen item, but as an Object, so cast it: (Integer) sizeBox.getSelectedItem().","Call the method once in the constructor too. Then the window starts out right."],example:l("sizeBox.addActionListener(this);   // both call","boldBox.addActionListener(this);   // actionPerformed","int size = (Integer) sizeBox.getSelectedItem();"),lessons:[{unitId:"Unit13_6",label:"Lesson 13.6 (more sources)"},{unitId:"Unit10_7",label:"Lesson 10.7 (casting back from Object)"}]},spec:{id:"b3",kind:"type",gui:!0,title:"Size and Bold together",task:e.jsx(e.Fragment,{children:e.jsx(T,{children:"the user changes the size or ticks Bold, in any order. How does the sample text always show both choices?"})}),show:et,typeLines:[16,22,25,26,27,31],solution:et,picture:e.jsx(X,{title:"One method for all",width:270,height:50,children:e.jsxs("div",{style:de,children:[e.jsx("span",{style:{fontFamily:"Georgia, serif",fontSize:22},children:"Sample"}),e.jsx("span",{style:ne,children:"20 ▾"}),e.jsx("span",{children:"☑ Bold"})]})}),tests:[{label:"The checker chooses 20, ticks Bold, chooses 32, clears Bold",look:`javax.swing.JComboBox b = FhT.find(f, javax.swing.JComboBox.class, 1);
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
System.out.println("Label: " + FhT.font(l.getFont()));`,expect:l("Size 12, bold false","Start: Serif plain 12","Size 20, bold false","Label: Serif plain 20","Size 20, bold true","Label: Serif bold 20","Size 32, bold true","Label: Serif bold 32","Size 32, bold false","Label: Serif plain 32")}],hints:["boldBox.addActionListener(this);  and  if (boldBox.isSelected()) {",'int size = (Integer) sizeBox.getSelectedItem();  then  sample.setFont(new Font("Serif", style, size));','System.out.println("Size " + size + ", bold " + boldBox.isSelected());  and in actionPerformed:  applyChanges();']}}]},nn=n=>tn[n]||[],sn=[{key:"aim",label:"Aim"},{key:"algorithm",label:"Algorithm"},{key:"order",label:"Test the algorithm"},{key:"build",label:"Build it up"},{key:"code",label:"Code it"},{key:"model",label:"Model program",teacher:!0}],an=12e4,on=`
  .fh-lab { --pad: clamp(16px, 3.2vw, 44px); }
  .fh-ex { display: grid; grid-template-columns: minmax(260px, 5fr) minmax(0, 7fr); gap: 22px; align-items: start; }
  .fh-two { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  .fh-lab code { font-family: ui-monospace, Consolas, monospace; font-size: .92em; background: ${t.deep}; color: ${t.orange}; padding: 1px 6px; border-radius: 4px; }
  .fh-lab button:focus-visible, .fh-lab textarea:focus-visible { outline: 2px solid ${t.amber}; outline-offset: 2px; }
  @media (max-width: 920px) { .fh-ex, .fh-two { grid-template-columns: minmax(0, 1fr); } }
`,ue={get(n){try{return JSON.parse(localStorage.getItem(n)||"null")}catch{return null}},set(n,s){try{localStorage.setItem(n,JSON.stringify(s))}catch{}}};function rn(n,s,o){const a=k.useRef(Date.now()),i=k.useRef(Date.now()),p=k.useRef(o);p.current=o,k.useEffect(()=>{const u=()=>{i.current=Date.now()},j=()=>{const E=Date.now(),F=document.visibilityState==="visible"&&E-i.current<an,d=(E-a.current)/1e3;return a.current=E,F?d:0};let r=0;const g=setInterval(()=>{r+=j()},5e3),m=()=>{var E;r+=j(),r>=1&&(W("lab_tab_time",n,{tab:s,seconds:Math.round(r)}),(E=p.current)==null||E.call(p,s,Math.round(r))),r=0},A=()=>{document.visibilityState==="hidden"?(m(),ee({beacon:!0})):(a.current=Date.now(),i.current=Date.now())};return["keydown","pointerdown","scroll","input"].forEach(E=>window.addEventListener(E,u,!0)),document.addEventListener("visibilitychange",A),a.current=Date.now(),i.current=Date.now(),()=>{clearInterval(g),m(),["keydown","pointerdown","scroll","input"].forEach(E=>window.removeEventListener(E,u,!0)),document.removeEventListener("visibilitychange",A)}},[n,s])}function ln(){return e.jsxs("svg",{width:"30",height:"30",viewBox:"0 0 30 30","aria-hidden":!0,children:[e.jsx("rect",{x:"1",y:"19",width:"9",height:"9",rx:"2.5",fill:t.navy}),e.jsx("rect",{x:"10.5",y:"10",width:"9",height:"9",rx:"2.5",fill:t.navy}),e.jsx("rect",{x:"20",y:"1",width:"9",height:"9",rx:"2.5",fill:t.amber})]})}const $=({children:n})=>e.jsx("div",{style:{fontFamily:J,fontSize:11,letterSpacing:1.6,color:t.bronze,marginBottom:4},children:n}),Q=({children:n})=>e.jsx("h2",{style:{fontSize:"clamp(22px, 2.4vw, 30px)",color:t.text,margin:"0 0 14px",fontWeight:700,letterSpacing:-.3},children:n});function un({unitId:n,student:s,challengeProgress:o=[],onUnitComplete:a}){const i=Et[n],p=Ft[n]||[],u=`fh-lab:${n}`,j=nn(n),[r,g]=k.useState(()=>({orderSolved:!1,orderTries:0,passed:[],built:[],checks:0,pastes:0,seconds:{},completeLogged:!1,...ue.get(u)||{}})),[m,A]=k.useState(()=>{const h=ue.get(u);return h!=null&&h.orderSolved?j.length&&!j.every((b,c)=>{var S;return(S=h.built)==null?void 0:S[c]})&&!(h.passed||[]).some(Boolean)?"build":"code":"aim"}),E=o.includes(n),F=At(n),d=h=>g(b=>{const c=h(b);return ue.set(u,c),c});k.useEffect(()=>{Gt(s)},[s]),k.useEffect(()=>{W("lab_open",n,{saved:E})},[n]),rn(n,m,(h,b)=>d(c=>({...c,seconds:{...c.seconds,[h]:(c.seconds[h]||0)+b}})));const f=i.parts,y=f.every((h,b)=>r.passed[b]),L=h=>{var b,c;return!!((c=(b=F.programs)==null?void 0:b[h])!=null&&c.s)},w=j.map((h,b)=>{var c;return!!((c=r.built)!=null&&c[b])||L(h.spec.id)}),R=w.every(Boolean),z=f.every((h,b)=>r.passed[b]||L(`p${b+1}`));k.useEffect(()=>{y&&!r.completeLogged&&(W("lab_complete",n,{orderTries:r.orderTries,checks:r.checks,pastes:r.pastes,seconds:r.seconds}),ee(),d(h=>({...h,completeLogged:!0})))},[y]);const M=be(),[v,C]=k.useState(null);k.useEffect(()=>{if(C(null),!M)return;let h=!0;return $t(s,n).then(b=>{h&&C(b)}),()=>{h=!1}},[M,n,s==null?void 0:s.token]);const I=M&&!!v;k.useEffect(()=>{m==="model"&&!I&&A("code")},[m,I]);const B=sn.filter(h=>h.key==="build"?j.length>0:h.key==="model"?I:!0),D=h=>B.findIndex(b=>b.key===h),q=h=>B[D(h)+1],P=!M&&!z&&(!r.orderSolved||!R),ie=h=>h==="code"&&P;k.useEffect(()=>{m==="code"&&P&&F.state!=="loading"&&A(r.orderSolved&&j.length?"build":"order")},[m,P,F.state]);const te=r.orderSolved?"Opens when every Build it up program has passed":"Opens when the steps are in the right order (Test the algorithm)",_=h=>{ie(h)||(A(h),window.scrollTo({top:0}))},U=h=>h==="order"?r.orderSolved:h==="build"?R:h==="code"?y:!1,Y={padding:"11px 20px",borderRadius:9,border:"none",background:t.navy,color:"#fff",fontWeight:700,fontSize:14.5,cursor:"pointer",fontFamily:"inherit"};return e.jsxs("div",{className:"fh-lab",style:{background:t.bg,minHeight:"100vh",fontFamily:Tt,color:t.text,paddingBottom:60},children:[e.jsx("style",{children:on}),e.jsxs("div",{style:{position:"sticky",top:0,zIndex:50,background:"rgba(255,255,255,.96)",backdropFilter:"blur(6px)",borderBottom:`1px solid ${t.border}`},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,padding:"10px var(--pad) 10px calc(var(--pad) + 44px)"},children:[e.jsx(ln,{}),e.jsxs("div",{style:{minWidth:0},children:[e.jsxs("div",{style:{fontFamily:J,fontSize:11,letterSpacing:1.4,color:t.bronze},children:["LAB › EXPERIMENT ",i.n]}),e.jsx("div",{style:{fontSize:17,fontWeight:700,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:i.title})]}),e.jsxs("div",{style:{marginLeft:"auto",textAlign:"right",fontSize:12.5,color:t.slate,whiteSpace:"nowrap"},children:[e.jsx("strong",{style:{color:t.text},children:r.passed.filter(Boolean).length})," / ",f.length," program",f.length>1?"s":""," passed"]})]}),e.jsx("div",{className:"fh-tabs",style:{display:"flex",gap:6,overflowX:"auto",padding:"8px var(--pad)"},children:B.map((h,b)=>{const c=h.key===m,S=ie(h.key);return e.jsxs("button",{disabled:S,onClick:()=>_(h.key),title:S?te:void 0,style:{flex:"0 0 auto",padding:"8px 14px",borderRadius:999,border:`1.5px solid ${c?t.navy:t.border}`,background:c?t.navy:t.card,color:c?"#fff":t.slate,fontSize:13,fontWeight:c?700:500,cursor:S?"not-allowed":"pointer",opacity:S?.5:1,fontFamily:"inherit",whiteSpace:"nowrap"},children:[S&&e.jsx("span",{style:{marginRight:4},children:"🔒"}),U(h.key)&&e.jsx("span",{style:{color:c?"#9BE3BC":t.green,marginRight:4},children:"✓"}),h.teacher&&e.jsx("span",{style:{marginRight:4},children:"🎓"}),e.jsx("span",{style:{opacity:.6,marginRight:4},children:b+1}),h.label]},h.key)})})]}),e.jsxs("div",{style:{padding:"26px var(--pad) 0"},children:[m==="aim"&&e.jsxs("div",{style:{maxWidth:"80ch"},children:[e.jsxs($,{children:["EXPERIMENT ",i.n," · AIM"]}),e.jsx(Q,{children:i.title}),e.jsxs("div",{style:{background:t.card,border:`1px solid ${t.border}`,borderLeft:`4px solid ${t.blue}`,borderRadius:10,padding:"14px 18px",fontSize:16,lineHeight:1.7,color:t.text},children:[e.jsx("strong",{children:"Aim: "}),i.aim]}),e.jsx($,{children:e.jsx("span",{style:{display:"block",marginTop:22},children:"THE IDEA"})}),e.jsx("ul",{style:{margin:"6px 0 0",paddingLeft:20,color:t.slate,fontSize:15.5,lineHeight:1.75},children:i.idea.map((h,b)=>e.jsx("li",{style:{marginBottom:6},children:h},b))})]}),m==="algorithm"&&e.jsxs("div",{style:{maxWidth:"86ch"},children:[e.jsxs($,{children:["EXPERIMENT ",i.n," · ALGORITHM"]}),e.jsx(Q,{children:"The steps"}),e.jsx("ol",{style:{listStyle:"none",padding:0,margin:0,display:"flex",flexDirection:"column",gap:8},children:i.steps.map((h,b)=>e.jsxs("li",{style:{display:"flex",gap:12,background:t.card,border:`1px solid ${t.border}`,borderRadius:10,padding:"10px 14px",fontSize:15,lineHeight:1.6,color:t.text},children:[e.jsxs("strong",{style:{fontFamily:J,color:t.bronze,minWidth:54},children:["Step ",b+1]}),e.jsx("span",{children:h})]},b))}),e.jsxs("div",{style:{marginTop:14,fontSize:14,color:t.muted},children:["Next: the same steps, jumbled. Put them back in order",j.length?", then build up the new ideas in small programs,":""," to open the Code it tab."]})]}),m==="order"&&e.jsxs(e.Fragment,{children:[e.jsxs($,{children:["EXPERIMENT ",i.n," · TEST THE ALGORITHM"]}),e.jsx(Q,{children:"Put the steps in order"}),e.jsx(Ot,{unitId:n,steps:i.steps,anyOrder:i.anyOrder,solved:r.orderSolved,onTry:({ok:h,good:b})=>{const c=r.orderTries+1;W("lab_order_try",n,{tries:c,ok:h,rightFromStart:b}),h&&W("lab_order_solved",n,{tries:c}),d(S=>({...S,orderTries:c,orderSolved:S.orderSolved||h}))}}),(r.orderSolved||M)&&e.jsxs("button",{onClick:()=>_(q("order").key),style:{...Y,marginTop:18},children:["Continue → ",q("order").label]})]}),m==="build"&&j.length>0&&e.jsxs(e.Fragment,{children:[e.jsxs($,{children:["EXPERIMENT ",i.n," · BUILD IT UP"]}),e.jsx(Q,{children:"One new idea at a time"}),e.jsx(Qt,{unitId:n,programs:j,done:w,onPass:(h,b)=>{W("lab_build_pass",n,{program:h+1,attempts:b.attempts,runs:b.runs,errors:b.errors,secs:b.secs,hints:b.hints,solution:b.solution}),d(c=>{const S=[...c.built||[]];return S[h]=!0,{...c,built:S}})},onReport:(h,b)=>W("lab_build_attempt",n,{program:h+1,checks:b.checks,runs:b.runs,errors:b.errors,secs:b.secs,hints:b.hints,lastFail:b.lastFail}),onPaste:(h,b)=>{W("lab_paste_blocked",n,{build:h+1,via:b}),d(c=>({...c,pastes:c.pastes+1}))}}),e.jsxs("div",{style:{marginTop:22,display:"flex",gap:12,alignItems:"center",flexWrap:"wrap"},children:[e.jsxs("button",{onClick:()=>_("code"),disabled:P,style:{...Y,...P?{background:t.borderStrong,cursor:"not-allowed"}:{}},children:[P?"🔒 ":"","Continue → Code it"]}),P&&e.jsxs("span",{style:{fontSize:13.5,color:t.muted},children:[te,"."]})]})]}),m==="code"&&e.jsxs(e.Fragment,{children:[e.jsxs($,{children:["EXPERIMENT ",i.n," · CODE IT"]}),e.jsx(Q,{children:"Type the program"}),f.map((h,b)=>e.jsx(Jt,{unitId:n,index:b,count:f.length,part:h,starter:p[b]||"",passed:!!r.passed[b],onPass:()=>d(c=>{const S=[...c.passed];return S[b]=!0,{...c,passed:S}}),onCheck:({ok:c,failed:S})=>{W("lab_code_check",n,{program:b+1,ok:c,failed:S,check:r.checks+1}),d(H=>({...H,checks:H.checks+1}))},onPaste:c=>{W("lab_paste_blocked",n,{program:b+1,via:c}),d(S=>({...S,pastes:S.pastes+1}))}},b)),y&&e.jsxs("div",{style:{marginTop:22,background:`linear-gradient(135deg, ${O(t.amber,"22")}, ${O(t.green,"18")})`,border:`1.5px solid ${t.amber}`,borderRadius:14,padding:"20px 22px",maxWidth:820},children:[e.jsxs("div",{style:{fontWeight:700,fontSize:19,marginBottom:6},children:["🧪 Experiment ",i.n," complete"]}),e.jsx("div",{style:{fontSize:14.5,color:t.slate,lineHeight:1.65,marginBottom:14},children:"You put the algorithm in order and typed the program yourself. Write the Result in your record: Thus the program was written, executed and the output was verified."}),E?e.jsx("div",{style:{fontWeight:700,color:t.green},children:"✓ Already in your lab record."}):e.jsx("button",{onClick:()=>a==null?void 0:a({lab:!0,orderTries:r.orderTries,checks:r.checks}),style:{padding:"11px 20px",borderRadius:9,border:"none",background:t.green,color:"#fff",fontWeight:700,fontSize:14.5,cursor:"pointer",fontFamily:"inherit"},children:"Save to my lab record ✓"})]})]}),m==="model"&&I&&e.jsxs(e.Fragment,{children:[e.jsxs($,{children:["EXPERIMENT ",i.n," · MODEL PROGRAM"]}),e.jsx(Q,{children:"The full program"}),e.jsx(Ut,{exp:i,programs:v})]}),(m==="aim"||m==="algorithm")&&e.jsxs("button",{onClick:()=>_(q(m).key),style:{...Y,marginTop:24},children:["Continue → ",q(m).label]})]})]})}export{un as L};
