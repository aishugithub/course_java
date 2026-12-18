import{r as y,j as e,u as fe,T as Se,G as q,C as Ee}from"./index-CQy8KTPz.js";import{T as t,M as N,t as B,w as be,r as Z,c as ae,n as G,d as he,p as Ce,s as Te,m as Le,o as Re,C as A,a as ye,S as Be,R as Fe,F as ze}from"./ResumeLater-DbvznJMR.js";import{EXPERIMENTS as Oe}from"./experiments-CGUh1xOF.js";import{u as Ae}from"./programs-BTxbqVPe.js";const Ne={LabExp1:[`import java.math.BigDecimal;
import java.util.Scanner;

// ✎ the class line: public class FractionConverter, then {

    // Step 5: Euclid's rule: gcd(a, 0) = a, and gcd(a, b) = gcd(b, a % b)
    static long gcd(long a, long b) {
        if (b == 0) {
            // ✎ Step 5: when b is 0, the answer is a
        }
        // ✎ Step 5: otherwise call gcd again with b and a % b
    }

    public static void main(String[] args) {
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
}`],LabExp2:[`import java.util.Scanner;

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
import java.util.Scanner;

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
}`],LabExp4:[`import java.util.Objects;

class CricketPlayer {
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

    // Step 6: equal players must give equal hash codes
    @Override
    public int hashCode() {
        // ✎ Step 6: return Objects.hash of the five fields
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
import java.util.Scanner;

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

public class SynchronizationDemo {
    // Step 4: two threads each call increment() 10000 times on the same counter
    static int runTwoThreads(Counter counter) throws InterruptedException {
        Runnable task = () -> {
            for (int i = 0; i < 10000; i++) {
                // ✎ Step 4: one increment of the shared counter
            }
        };
        // ✎ Step 4: t1 = a new Thread running task
        // ✎ Step 4: t2 = a new Thread running the same task
        // ✎ Step 4: start t1
        // ✎ Step 4: start t2
        // ✎ Step 4: wait for t1
        // ✎ Step 4: wait for t2
        // ✎ Step 4: return the final count
    }

    public static void main(String[] args) throws InterruptedException {
        // Step 5: compare both counters with 20000
        // ✎ Step 5: print Expected final count: 20000
        System.out.println("Without synchronisation: " + runTwoThreads(new UnsafeCounter()));
        // ✎ Step 5: print With synchronized method: and the count of a new SafeCounter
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
        SwingUtilities.invokeLater(() -> {
            JFrame frame = new JFrame("Currency Converter");
            // ✎ Step 6: add a new CurrencyConverter to the frame
            frame.pack();
            frame.setLocationRelativeTo(null);
            frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            // ✎ Step 6: make the frame visible
        });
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
        SwingUtilities.invokeLater(() -> {
            JFrame frame = new JFrame("Fonts and Colors");
            frame.add(new FontColorDemo());
            // ✎ Step 6: pack the frame to fit its contents
            frame.setLocationRelativeTo(null);
            frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            frame.setVisible(true);
        });
    }
}`]};function De(n){let o=2166136261;for(const l of n)o=Math.imul(o^l.charCodeAt(0),16777619);return()=>{o+=1831565813;let l=o;return l=Math.imul(l^l>>>15,l|1),l^=l+Math.imul(l^l>>>7,l|61),((l^l>>>14)>>>0)/4294967296}}function Ie(n,o){const l=De(o);for(let r=0;r<50;r++){const a=[...Array(n).keys()];for(let c=n-1;c>0;c--){const s=Math.floor(l()*(c+1));[a[c],a[s]]=[a[s],a[c]]}if(a.some((c,s)=>c!==s)&&a[0]!==0)return a}return[...Array(n).keys()].reverse()}function ue(n,o=[]){const l={};o.forEach((r,a)=>r.forEach(c=>{l[c-1]=a}));for(let r=0;r<n.length;r++)if(n[r]!==r&&!(l[r]!==void 0&&l[n[r]]===l[r]))return r;return n.length}function Pe({unitId:n,steps:o,anyOrder:l,solved:r,onTry:a}){const c=y.useMemo(()=>Ie(o.length,n),[o.length,n]),[s,g]=y.useState(()=>r?[...o.keys()]:[]),[h,u]=y.useState(r?{ok:!0}:null),[f,T]=y.useState(null),j=c.filter(i=>!s.includes(i)),m=s.length===o.length,d=!!(h!=null&&h.ok),v=i=>{g(i),u(null)},x=(i,p=s.length)=>{d||v([...s.slice(0,p),i,...s.slice(p)].filter((b,C,F)=>F.indexOf(b)===C))},w=i=>{d||v(s.filter(p=>p!==i))},k=(i,p)=>{const b=i+p;if(d||b<0||b>=s.length)return;const C=[...s];[C[i],C[b]]=[C[b],C[i]],v(C)},E=i=>{if(!f||d)return;const p=f.step,b=s.filter(F=>F!==p),C=f.from==="placed"&&s.indexOf(p)<i?i-1:i;v([...b.slice(0,C),p,...b.slice(C)]),T(null)},z=()=>{const i=ue(s,l)===o.length,p=ue(s,l);u({ok:i,good:p}),a==null||a({ok:i,good:p})},L=(i,p)=>({display:"flex",alignItems:"flex-start",gap:10,padding:"10px 12px",borderRadius:10,background:i,border:`1.5px solid ${p}`,fontSize:14.5,lineHeight:1.55,color:t.text,textAlign:"left",width:"100%",fontFamily:"inherit",cursor:d?"default":"pointer"});return e.jsxs("div",{className:"fh-two",style:{alignItems:"start"},children:[e.jsxs("div",{children:[e.jsx("div",{style:{fontFamily:N,fontSize:11,letterSpacing:1.3,color:t.bronze,marginBottom:8},children:"THE STEPS, JUMBLED: TAP ONE TO PLACE IT NEXT"}),j.length===0&&e.jsx("div",{style:{color:t.muted,fontSize:14,padding:"10px 0"},children:"Every step is placed. Check your order, or tap a placed step to take it back."}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:j.map(i=>e.jsxs("button",{draggable:!d,onDragStart:()=>T({from:"pool",step:i}),onDragEnd:()=>T(null),onClick:()=>x(i),style:L(t.card,t.border),children:[e.jsx("span",{style:{color:t.muted},children:"＋"}),e.jsx("span",{children:o[i]})]},i))})]}),e.jsxs("div",{children:[e.jsx("div",{style:{fontFamily:N,fontSize:11,letterSpacing:1.3,color:t.bronze,marginBottom:8},children:"YOUR ORDER"}),e.jsxs("div",{onDragOver:i=>i.preventDefault(),onDrop:()=>E(s.length),style:{display:"flex",flexDirection:"column",gap:8,minHeight:120,padding:10,borderRadius:12,border:`1.5px dashed ${t.borderStrong}`,background:t.surface},children:[s.length===0&&e.jsx("div",{style:{color:t.muted,fontSize:14,padding:8},children:"Step 1 goes here. Tap the step that comes first, or drag it here."}),s.map((i,p)=>{const b=h&&!h.ok&&p<h.good,C=h&&!h.ok&&p===h.good,F=h!=null&&h.ok||b?t.green:C?t.red:t.border,K=h!=null&&h.ok||b?B(t.green,"10"):C?B(t.red,"10"):t.card;return e.jsxs("div",{draggable:!d,onDragStart:()=>T({from:"placed",step:i}),onDragEnd:()=>T(null),onDragOver:D=>D.preventDefault(),onDrop:D=>{D.stopPropagation(),E(p)},style:{display:"flex",gap:6,alignItems:"stretch"},children:[e.jsxs("button",{onClick:()=>w(i),title:d?void 0:"Tap to take this step back",style:{...L(K,F),flex:1},children:[e.jsxs("strong",{style:{fontFamily:N,color:F===t.border?t.bronze:F,minWidth:22},children:[p+1,"."]}),e.jsx("span",{children:o[i]})]}),!d&&e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[e.jsx("button",{"aria-label":"Move up",onClick:()=>k(p,-1),disabled:p===0,style:{flex:1,border:`1px solid ${t.border}`,background:t.card,borderRadius:6,cursor:"pointer",color:t.slate},children:"▲"}),e.jsx("button",{"aria-label":"Move down",onClick:()=>k(p,1),disabled:p===s.length-1,style:{flex:1,border:`1px solid ${t.border}`,background:t.card,borderRadius:6,cursor:"pointer",color:t.slate},children:"▼"})]})]},i)})]}),e.jsxs("div",{style:{marginTop:12,display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"},children:[!d&&e.jsx("button",{onClick:z,disabled:!m,style:{padding:"10px 18px",borderRadius:8,border:"none",background:m?t.green:t.borderStrong,color:"#fff",fontWeight:700,fontSize:14,cursor:m?"pointer":"not-allowed",fontFamily:"inherit"},children:"✓ Check my order"}),!d&&s.length>0&&e.jsx("button",{onClick:()=>v([]),style:{padding:"10px 14px",borderRadius:8,border:`1px solid ${t.border}`,background:"transparent",color:t.slate,fontWeight:600,fontSize:14,cursor:"pointer",fontFamily:"inherit"},children:"↺ Start again"}),!m&&!d&&e.jsxs("span",{style:{fontSize:13,color:t.muted},children:[o.length-s.length," step",o.length-s.length===1?"":"s"," still to place"]})]}),h&&e.jsx("div",{style:{marginTop:10,padding:"10px 14px",borderRadius:10,fontSize:14,lineHeight:1.55,background:h.ok?B(t.green,"14"):B(t.red,"0E"),border:`1.5px solid ${h.ok?t.green:B(t.red,"55")}`,color:h.ok?t.green:t.slate},children:h.ok?e.jsx("strong",{children:"✓ The right order. The Code it tab is open."}):h.good===0?e.jsx(e.Fragment,{children:"Step 1 is not what comes first. Which step does the program do before anything else?"}):e.jsxs(e.Fragment,{children:["The first ",h.good===1?"step is":`${h.good} steps are`," in the right order (green). Step ",h.good+1," (red) is not what comes next."]})})]})]})}let O=null,oe=null;function xe(){let n=document.getElementById("fh-lab-display-holder");return n||(n=document.createElement("div"),n.id="fh-lab-display-holder",n.style.cssText="position:fixed;left:-10000px;top:0;width:560px;height:380px;overflow:hidden;",document.body.appendChild(n)),n}function ve(){return oe||(oe=(async()=>{await be(),O=document.createElement("div"),O.className="fh-lab-display",O.style.cssText="width:560px;height:380px;max-width:100%;",xe().appendChild(O),window.cheerpjCreateDisplay(-1,-1,O)})()),oe}async function $e(n){await ve(),n&&O.parentNode!==n&&n.appendChild(O)}function Me(n){O&&n&&O.parentNode===n&&xe().appendChild(O)}const We="public class FhClose { public static void main(String[] a) { for (java.awt.Window w : java.awt.Window.getWindows()) w.dispose(); } }",Je=()=>Z(We,{timeoutMs:4e3}),He=`class FhLab {
    static void join(Thread t) throws InterruptedException {
        while (t.getState() != Thread.State.NEW && t.getState() != Thread.State.TERMINATED) {
            Thread.sleep(1);
        }
    }
}`,_e=/(^|[;{}\s])([A-Za-z_][\w]*(?:\[[^\]\n]*\])?(?:\.[A-Za-z_]\w*(?:\[[^\]\n]*\])?)*)\.join\(\s*\)\s*;/gm;function Ue(n){if(!/\.join\(\s*\)/.test(n)||!/Thread/.test(n))return{src:n,extraFrom:null};const o=n.split(`
`).length;return{src:n.replace(_e,(r,a,c)=>`${a}FhLab.join(${c});`)+`
`+He,extraFrom:o+1}}function Ge(n,o){const l=Le(n),r=n.lastIndexOf("}");if(!l||r<0)return null;const a=n.slice(0,r),c=a.split(`
`).length+1;return{src:`${a}
public static class FhCheck {
${o}
}
${n.slice(r)}`,extraFrom:c,mainClass:`${l}$FhCheck`}}async function we(n,{inputs:o=[],timeoutMs:l=6e3,checkClass:r,gui:a,onPhase:c}={}){var T,j,m;a&&(await ve(),r||await Je());let s=n,g=null,h;if(r){const d=Ge(n,r);d&&({src:s,extraFrom:g,mainClass:h}=d)}const u=Ue(s);u.extraFrom&&(s=u.src,g=g||u.extraFrom);const f=await Z(s,{inputs:o,timeoutMs:l,onPhase:c,mainClass:h});if(((T=f.error)==null?void 0:T.type)==="CompileError"&&g){const d=f.compileErrors.filter(x=>!x.line||x.line<g),v=f.compileErrors.filter(x=>x.line&&x.line>=g);return!d.length&&v.length?{...f,error:{type:"HarnessError",msg:v[0].msg},compileErrors:[],harnessErrors:v}:{...f,compileErrors:d,error:{...f.error,line:(j=d[0])==null?void 0:j.line,msg:(m=d[0])==null?void 0:m.msg},harnessErrors:v}}return f}const qe=(n,o,l,r)=>we(n,{inputs:l.inputs||[],timeoutMs:o.timeoutMs||6e3,checkClass:l.checkClass,gui:o.gui,onPhase:r});async function Ke(n,o,{onPhase:l}={}){var h,u,f,T,j;const r=(h=n.tests)!=null&&h.length?n.tests:[{inputs:[]}],a=[];let c=null,s=null,g=!1;for(let m=0;m<r.length;m++){const d=r[m];if(d.hidden&&g)continue;const v=d.label||(d.hidden?`Hidden test ${m+1}`:r.length>1?`Test ${m+1}`:"Output");d.setup&&await Z(d.setup.code,{inputs:d.setup.inputs||[],timeoutMs:6e3});const x=await qe(o,n,d,l);if(!c&&!d.checkClass&&(c=x),((u=x.error)==null?void 0:u.type)==="CompileError"){c=x,s=ae(x.error,o);const k=x.compileErrors.length;a.push({ok:!1,label:"Compiles",msg:`Java found ${k} problem${k>1?"s":""} before running anything.`});break}if(((f=x.error)==null?void 0:f.type)==="HarnessError"){a.push({ok:!1,label:v,msg:`The checker could not use your class (${x.error.msg}). Keep the class, field and method names the starter gave you.`}),g||(g=!d.hidden);continue}if(((T=x.error)==null?void 0:T.type)==="NeedsInput"){const k=(d.inputs||[]).length;a.push({ok:!1,label:v,msg:`Your program asked for more input than the test types in (${k} line${k===1?"":"s"}). Does it read the same things, in the same order?`}),g||(g=!d.hidden);continue}if(x.error){s=ae(x.error,o),a.push({ok:!1,label:v,msg:`Stopped with ${x.error.type}.${d.hidden&&d.why?" "+d.why:""}`}),c||(c=x);break}let w=null;if(d.expect!==void 0&&G(x.stdout)!==G(d.expect)&&(w=d.hidden?`Works for the example, but not ${(j=d.inputs)!=null&&j.length?`when the user types ${d.inputs.map(k=>`"${k}"`).join(", ")}`:"with other data"}. ${d.why||"Is something hard-coded?"}`:d.checkClass?`${d.why||"The checker tried your class with its own data."} ${he(x.stdout,d.expect)}`:he(x.stdout,d.expect)),!w&&d.check&&(w=d.check(Ce(x.stdout),x,o)),!w&&d.after){const k=await Z(d.after.code,{timeoutMs:6e3});(k.error||G(k.stdout)!==G(d.after.expect))&&(w=d.after.msg)}a.push({ok:!w,label:v,msg:w}),w&&!d.hidden&&(g=!0)}return Te(n,o).forEach(m=>a.push({ok:!1,label:"Rule",msg:m})),{ok:a.length>0&&a.every(m=>m.ok),items:a,coach:s,first:c}}const Ye=new Set(["insertFromPaste","insertFromPasteAsQuotation","insertFromDrop","insertFromYank"]);function Xe({onBlocked:n,...o}){const l=y.useRef(null),[r,a]=y.useState(""),c=y.useRef(n);return c.current=n,y.useEffect(()=>{const s=l.current;let g=null;const h=(m,d)=>{var v;m.preventDefault(),m.stopPropagation(),a("Pasting is switched off in the lab. Type the code yourself: that is how your fingers learn Java."),clearTimeout(g),g=setTimeout(()=>a(""),3500),(v=c.current)==null||v.call(c,d)},u=m=>{var v;const d=(v=m.key)==null?void 0:v.toLowerCase();((m.ctrlKey||m.metaKey)&&!m.altKey&&d==="v"||m.shiftKey&&m.key==="Insert")&&h(m,"keys")},f=m=>h(m,"paste"),T=m=>h(m,"drop"),j=m=>{Ye.has(m.inputType)&&h(m,m.inputType)};return s.addEventListener("keydown",u,!0),s.addEventListener("paste",f,!0),s.addEventListener("drop",T,!0),s.addEventListener("beforeinput",j,!0),()=>{clearTimeout(g),s.removeEventListener("keydown",u,!0),s.removeEventListener("paste",f,!0),s.removeEventListener("drop",T,!0),s.removeEventListener("beforeinput",j,!0)}},[]),e.jsxs("div",{ref:l,style:{position:"relative"},"data-lab-editor":!0,children:[e.jsx(ye,{...o,allowPaste:!1}),r&&e.jsxs("div",{role:"status",style:{marginTop:8,background:t.navy,color:"#fff",padding:"8px 12px",borderRadius:8,fontSize:13,lineHeight:1.5},children:["✋ ",r]})]})}function Ve({run:n}){if(!n)return e.jsx("div",{style:{color:"#8EA0BF",fontFamily:A,fontSize:13},children:"Output appears here when you press ▶ Run."});const o=n.error;return e.jsxs(e.Fragment,{children:[n.stdout&&e.jsx("pre",{style:{margin:0,fontFamily:A,fontSize:13.5,lineHeight:1.55,whiteSpace:"pre-wrap",color:t.termText},children:n.stdout}),!n.stdout&&!o&&e.jsx("div",{style:{color:"#8EA0BF",fontFamily:A,fontSize:13},children:n.gui?"(your window is in the box below)":"(the program ran but printed nothing)"}),o&&e.jsx("pre",{style:{margin:n.stdout?"8px 0 0":0,fontFamily:A,fontSize:13,whiteSpace:"pre-wrap",color:t.termErr},children:o.type==="CompileError"?n.compileErrors.map(l=>`${n.className}.java:${l.line}: error: ${l.msg}`).join(`
`):o.type==="HarnessError"?`The lab's checker could not use your class: ${o.msg}`:n.trace||`Exception in thread "main" ${o.type}${o.line?` (line ${o.line})`:""}`})]})}function me({c:n}){return e.jsxs("div",{style:{background:B(t.red,"10"),border:`1px solid ${B(t.red,"44")}`,borderRadius:10,padding:"12px 14px"},children:[e.jsxs("div",{style:{color:t.red,fontWeight:700,fontSize:14,marginBottom:4},children:["🩺 ",n.title]}),n.src&&e.jsxs("div",{style:{fontFamily:A,fontSize:13,background:t.card,border:`1px solid ${t.border}`,borderRadius:6,padding:"4px 8px",margin:"6px 0",color:t.text},children:[e.jsxs("span",{style:{color:t.muted},children:["line ",n.line,": "]}),n.src]}),e.jsx("div",{style:{color:t.slate,fontSize:13.5,lineHeight:1.6},children:n.body}),n.tip&&e.jsxs("div",{style:{color:t.text,fontSize:13.5,marginTop:6},children:["👉 ",n.tip]})]})}const _=n=>e.jsx("div",{style:{fontFamily:N,fontSize:10.5,letterSpacing:1.2,color:t.bronze,margin:"14px 0 4px"},children:n});function Ze({unitId:n,index:o,count:l,part:r,starter:a,passed:c,onPass:s,onCheck:g,onPaste:h}){var le,de,ce;const u=Ae({unitId:n,progId:`p${o+1}`,starter:a,solved:c,oldKey:`fh-lab-code:${n}:${o}`}),{code:f,setCode:T}=u,j=y.useMemo(()=>(r.tests||[]).find(S=>!S.hidden)||{},[r]),[m,d]=y.useState(()=>(j.inputs||[]).join(`
`)),[v,x]=y.useState("idle"),[w,k]=y.useState(null),[E,z]=y.useState(null),[L,i]=y.useState(null),[p,b]=y.useState(0),[C,F]=y.useState(0),K=y.useRef(null),D=r.hints||[],je=(j.inputs||[]).length>0,ee=fe();y.useEffect(()=>(be(),Re(x)),[]),y.useEffect(()=>{if(!r.gui)return;const S=K.current;return $e(S),()=>Me(S)},[r.gui]);const te=async()=>{if(w)return;k("run"),i(null);const S=m.replace(/\r/g,"").split(`
`);for(;S.length&&S[S.length-1]==="";)S.pop();const R=await we(f,{inputs:S,timeoutMs:r.timeoutMs||6e3,gui:r.gui});z({...R,gui:r.gui}),k(null)},ke=async()=>{if(w)return;k("check");const S=await Ke(r,f);z(S.first?{...S.first,gui:r.gui}:null),i(S),k(null),g==null||g({ok:S.ok,failed:S.items.filter(R=>!R.ok).map(R=>R.label).slice(0,6)}),S.ok?(c||s==null||s(),u.saveSolved(f)):(b(R=>R+1),F(R=>Math.min(D.length,Math.max(R,p))))},se=y.useMemo(()=>E!=null&&E.error&&!L&&E.error.type!=="HarnessError"?ae(E.error,f):null,[E,L]),ne=(S,R="#fff",pe=!1)=>({padding:"10px 18px",borderRadius:8,border:"none",background:pe?t.borderStrong:S,color:R,fontWeight:700,fontSize:14,cursor:pe?"not-allowed":"pointer",fontFamily:"inherit"}),Y=(r.tests||[]).find(S=>!S.hidden&&S.expect!==void 0);return e.jsx("div",{style:{background:t.card,border:`1.5px solid ${c?B(t.green,"66"):t.border}`,borderRadius:14,padding:18,marginTop:18},children:e.jsxs("div",{className:"fh-ex",children:[e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"},children:[e.jsxs("span",{style:{fontFamily:N,fontSize:11,letterSpacing:1.2,fontWeight:700,color:"#fff",background:t.blue,padding:"3px 8px",borderRadius:5},children:["CODE IT",l>1?` · PROGRAM ${o+1} OF ${l}`:""]}),c&&e.jsx("span",{style:{fontSize:12,fontWeight:700,color:t.green},children:"✓ Passed"})]}),e.jsx("div",{style:{fontSize:17,fontWeight:700,color:t.text,fontFamily:A},children:r.file}),e.jsx("div",{style:{fontSize:14.5,color:t.slate,lineHeight:1.65,marginTop:6},children:r.task}),e.jsxs("div",{style:{fontSize:13,color:t.muted,lineHeight:1.6,marginTop:8},children:["The // Step comments are your algorithm. Type each ✎ line yourself (the first key you type replaces the ✎ note).",ee?"":" Pasting is switched off."]}),ee&&e.jsxs("div",{style:{fontSize:13,color:t.slate,lineHeight:1.6,marginTop:8},children:[e.jsx(Se,{children:"Pasting is on because this is a teacher account"})," ","The full program is in the Model program tab (sent by the backend to teacher accounts only; it is not in the published site)."]}),Y&&e.jsxs(e.Fragment,{children:[_(Y.checkClass?`WHAT THE CHECKER SHOULD SEE: ${((le=Y.label)==null?void 0:le.toUpperCase())||""}`:`EXPECTED OUTPUT${(de=j.inputs)!=null&&de.length?" (with the input in the box)":""}`),e.jsx("pre",{style:{margin:0,fontFamily:A,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,background:t.termBg,color:t.termText,borderRadius:8,padding:"10px 12px",whiteSpace:"pre-wrap",maxHeight:300,overflow:"auto"},children:G(Y.expect)})]}),r.expectNote&&e.jsxs(e.Fragment,{children:[_("EXPECTED OUTPUT"),e.jsx("div",{style:{fontSize:14,color:t.slate,lineHeight:1.6,background:t.surface,border:`1px solid ${t.border}`,borderRadius:8,padding:"10px 12px"},children:r.expectNote})]}),((ce=r.images)==null?void 0:ce.length)>0&&e.jsxs(e.Fragment,{children:[_("WHAT YOUR WINDOW SHOULD LOOK LIKE"),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:r.images.map(S=>e.jsxs("figure",{style:{margin:0},children:[e.jsx("img",{src:S.src,alt:S.caption,style:{maxWidth:"100%",border:`1px solid ${t.border}`,borderRadius:8,display:"block"}}),e.jsx("figcaption",{style:{fontSize:12.5,color:t.muted,marginTop:4},children:S.caption})]},S.src))})]}),D.length>0&&e.jsxs("div",{style:{marginTop:14},children:[D.slice(0,C).map((S,R)=>e.jsxs("div",{style:{background:B(t.amber,"1A"),border:`1px solid ${B(t.amber,"66")}`,borderRadius:8,padding:"8px 12px",fontSize:13.5,color:t.text,marginBottom:6,lineHeight:1.55},children:["💡 ",e.jsxs("strong",{children:["Hint ",R+1,":"]})," ",S]},R)),C<D.length&&e.jsx("button",{onClick:()=>F(S=>S+1),disabled:p===0&&!E,style:{background:"none",border:"none",color:p===0&&!E?t.muted:t.bronze,fontWeight:700,fontSize:13,cursor:"pointer",padding:0,fontFamily:"inherit"},children:p===0&&!E?"💡 Hints unlock after your first Run or Check":`💡 I'm stuck: show hint ${C+1}`})]})]}),e.jsxs("div",{style:{minWidth:0},children:[ee?e.jsx(ye,{value:f,onChange:T,onRun:te,minLines:18,label:r.file,allowPaste:!0}):e.jsx(Xe,{value:f,onChange:T,onRun:te,minLines:18,label:r.file,onBlocked:S=>h==null?void 0:h(S)}),je&&e.jsxs(e.Fragment,{children:[_("INPUT FOR ▶ RUN: ONE LINE PER VALUE THE PROGRAM READS"),e.jsx("textarea",{value:m,onChange:S=>d(S.target.value),rows:Math.min(6,Math.max(3,m.split(`
`).length)),spellCheck:!1,"aria-label":"Program input, one line per value",style:{width:"100%",boxSizing:"border-box",fontFamily:A,fontSize:13.5,lineHeight:1.5,padding:"8px 10px",borderRadius:8,border:`1.5px solid ${t.borderStrong}`,background:t.codeBg,color:t.text,resize:"vertical"}})]}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:10,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("button",{onClick:te,disabled:!!w||v==="failed",style:ne(t.navy,"#fff",!!w),children:w==="run"?"Running…":"▶ Run"}),e.jsx("button",{onClick:ke,disabled:!!w||v==="failed",style:ne(t.green,"#fff",!!w),children:w==="check"?"Checking…":"✓ Check my program"}),f!==a&&e.jsx("button",{onClick:()=>{window.confirm("Start again from the half-filled program? What you typed in this program is lost.")&&(T(a),z(null),i(null))},style:{...ne("transparent",t.slate),border:`1px solid ${t.border}`,fontWeight:600},children:"↺ Reset"}),e.jsxs("span",{style:{fontSize:12,color:t.muted,marginLeft:"auto"},children:[v==="loading"&&!w&&"⏳ Starting Java (the first visit takes about 30 s)…",w&&v!=="ready"&&"⏳ Waiting for Java to start…",w&&v==="ready"&&r.gui&&"⏳ Windows take a few seconds (longer the first time)…",v==="failed"&&e.jsx("span",{style:{color:t.red},children:"Java couldn't start. Check your internet and reload."})]})]}),e.jsxs("div",{style:{marginTop:10,background:t.termBg,borderRadius:10,padding:"10px 14px",minHeight:70,maxHeight:340,overflow:"auto"},children:[e.jsx("div",{style:{fontFamily:N,fontSize:10,letterSpacing:1.4,color:"#8EA0BF",marginBottom:6},children:"OUTPUT"}),e.jsx(Ve,{run:E})]}),r.gui&&e.jsxs(e.Fragment,{children:[_("YOUR WINDOW (PRESS ▶ RUN, THEN USE IT HERE)"),e.jsx("div",{ref:K,style:{border:`1.5px solid ${t.borderStrong}`,borderRadius:10,overflow:"hidden",background:"#eee",minHeight:380,maxWidth:560}})]}),se&&e.jsx("div",{style:{marginTop:10},children:e.jsx(me,{c:se})}),L&&e.jsx("div",{style:{marginTop:10},children:L.ok?e.jsxs("div",{style:{background:B(t.green,"14"),border:`1.5px solid ${t.green}`,borderRadius:10,padding:"12px 14px",color:t.green,fontWeight:700,fontSize:14.5},children:["🎉 Every check passed.",u.available&&u.accountSolved&&e.jsx(Be,{style:{marginTop:6}})]}):e.jsxs(e.Fragment,{children:[L.coach&&e.jsx(me,{c:L.coach}),e.jsx("div",{style:{marginTop:L.coach?8:0,background:t.surface,border:`1px solid ${t.border}`,borderRadius:10,padding:"10px 14px"},children:L.items.map((S,R)=>e.jsxs("div",{style:{fontSize:13.5,color:S.ok?t.green:t.red,padding:"3px 0",lineHeight:1.55},children:[S.ok?"✓":"✗"," ",e.jsx("strong",{children:S.label}),S.msg?e.jsxs("span",{style:{color:t.slate},children:[" — ",S.msg]}):""]},R))})]})}),!(L!=null&&L.ok)&&e.jsx(Fe,{prog:u,passed:c&&(!u.available||u.accountSolved),where:"experiment"})]})]})})}const I=[15,17,19,22,26,30],ge="fh-lab-model-size",P={text:"#10203D",kw:"#6A2C8E",str:"#17663F",num:"#9A5414",fn:"#22509E",com:"#56657C"},Qe=new Set("abstract assert boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new package private protected public return short static super switch synchronized this throw throws try var void while true false null".split(" ")),et=new Set("System String Scanner Math Integer Double Character Boolean Object Thread Runnable out in println print printf nextInt nextLine nextDouble next length charAt equals main args".split(" "));function tt(n){const o=/(\/\/[^\n]*|\/\*.*?(?:\*\/|$))|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?)|(\b\d+(?:\.\d+)?[LlFfDd]?\b)|([A-Za-z_]\w*)|(\s+|.)/g,l=[];let r,a=0;for(;r=o.exec(n);){const[c,s,g,h,u]=r;let f={color:P.text};s?f={color:P.com,fontStyle:"italic"}:g?f={color:P.str}:h?f={color:P.num}:u&&Qe.has(u)?f={color:P.kw,fontWeight:700}:u&&et.has(u)&&(f={color:P.fn}),l.push(e.jsx("span",{style:f,children:c},a++))}return l}async function nt(n){try{return await navigator.clipboard.writeText(n),!0}catch{}try{const o=document.createElement("textarea");o.value=n,o.setAttribute("readonly",""),o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select();const l=document.execCommand("copy");return o.remove(),l}catch{return!1}}const X=(n,o,l)=>({padding:"7px 13px",borderRadius:8,border:`1.5px solid ${l||n}`,background:n,color:o,fontWeight:700,fontSize:13.5,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap"});function ot({code:n,part:o,index:l,count:r,size:a,setSize:c}){const s=y.useRef(null),[g,h]=y.useState(""),[u,f]=y.useState(!1),T=y.useRef(!1);y.useEffect(()=>{const w=()=>{const E=document.fullscreenElement===s.current;T.current&&!E&&f(!1),T.current=E},k=E=>{E.key==="Escape"&&f(!1)};return document.addEventListener("fullscreenchange",w),u&&window.addEventListener("keydown",k),()=>{document.removeEventListener("fullscreenchange",w),window.removeEventListener("keydown",k)}},[u]);const j=n.split(`
`),m=u?Math.max(a,24):a,d=()=>{var w,k,E,z;if(u)f(!1),document.fullscreenElement&&((w=document.exitFullscreen)==null||w.call(document).catch(()=>{}));else{f(!0);try{(z=(E=(k=s.current)==null?void 0:k.requestFullscreen)==null?void 0:E.call(k))==null||z.catch(()=>{})}catch{}}},v=async()=>{const w=await nt(n);h(w?"Copied ✓":"Copy did not work: select the code and press Ctrl+C"),setTimeout(()=>h(""),2500)},x=I.indexOf(a);return e.jsxs("div",{ref:s,"data-model-program":!0,style:{background:t.card,border:`1.5px solid ${t.amber}`,borderRadius:14,padding:u?"18px 26px":18,marginTop:18,...u?{position:"fixed",inset:0,zIndex:3e3,overflow:"auto",boxSizing:"border-box",borderRadius:0,marginTop:0,border:"none"}:{}},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:10},children:[e.jsxs("span",{style:{fontFamily:N,fontSize:11,letterSpacing:1.2,fontWeight:700,color:"#fff",background:t.navy,padding:"3px 8px",borderRadius:5},children:["MODEL PROGRAM",r>1?` · PROGRAM ${l+1} OF ${r}`:""]}),e.jsx("span",{style:{fontSize:u?22:17,fontWeight:700,color:t.text,fontFamily:A,fontVariantLigatures:"none"},children:o==null?void 0:o.file}),e.jsx(Se,{}),e.jsxs("span",{style:{marginLeft:"auto",display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>c(I[Math.max(0,x-1)]),disabled:x<=0,"aria-label":"Smaller code",style:{...X(t.card,t.text,t.border),opacity:x<=0?.45:1},children:"A−"}),e.jsx("button",{onClick:()=>c(I[Math.min(I.length-1,x+1)]),disabled:x>=I.length-1,"aria-label":"Larger code",style:{...X(t.card,t.text,t.border),opacity:x>=I.length-1?.45:1},children:"A+"}),e.jsx("button",{onClick:v,style:X(t.green,"#fff"),children:"📋 Copy"}),e.jsx("button",{onClick:d,style:X(t.navy,"#fff"),children:u?"✕ Leave projector view":"⛶ Projector view"})]})]}),g&&e.jsx("div",{role:"status",style:{fontSize:13,fontWeight:700,color:g.startsWith("Copied")?t.green:t.red,marginBottom:8},children:g}),e.jsx("div",{style:{background:t.codeBg,border:`1px solid ${t.borderStrong}`,borderRadius:10,overflow:"auto",...u?{}:{maxHeight:"78vh"}},children:e.jsx("pre",{"data-model-code":!0,style:{margin:0,padding:"12px 0",fontFamily:A,fontVariantLigatures:"none",fontFeatureSettings:'"liga" 0, "calt" 0',fontSize:m,lineHeight:1.5,color:P.text,display:"table",minWidth:"100%",tabSize:4},children:j.map((w,k)=>e.jsxs("div",{style:{display:"table-row"},children:[e.jsx("span",{"aria-hidden":!0,style:{display:"table-cell",textAlign:"right",padding:"0 14px 0 14px",color:t.muted,background:t.gutter,userSelect:"none",fontSize:"0.8em",verticalAlign:"top",borderRight:`1px solid ${t.border}`},children:k+1}),e.jsx("span",{style:{display:"table-cell",padding:"0 18px 0 14px",whiteSpace:"pre"},children:w?tt(w):" "})]},k))})})]})}function rt({exp:n,programs:o}){const[l,r]=y.useState(()=>{const c=Number(localStorage.getItem(ge));return I.includes(c)?c:19}),a=c=>{r(c);try{localStorage.setItem(ge,String(c))}catch{}};return e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:14.5,color:t.slate,lineHeight:1.65,maxWidth:"86ch",background:B(t.amber,"14"),border:`1px solid ${B(t.amber,"55")}`,borderRadius:10,padding:"10px 14px"},children:["The full program for Experiment ",n.n,", to project in class or to help a student who is stuck. Students never see this tab: the programs are kept in the backend and sent only to a teacher account."]}),o.map((c,s)=>e.jsx(ot,{code:c,part:n.parts[s],index:s,count:o.length,size:l,setSize:a},s))]})}const V=new Map;async function it(n,o){const l=new AbortController,r=setTimeout(()=>l.abort(),15e3);try{const c=await(await fetch(q,{method:"POST",body:JSON.stringify({action:"getLabSolutions",token:n,unitId:o}),signal:l.signal})).json(),s=c&&c.success&&c.programs?c.programs[o]:null;return Array.isArray(s)&&s.length&&s.every(g=>typeof g=="string")?s:null}catch{return null}finally{clearTimeout(r)}}function at(n,o){const l=n&&n.token;if(!l||!q)return Promise.resolve(null);const r=`${l}|${o}`;if(!V.has(r)){const a=it(l,o);V.set(r,a),a.then(c=>{c||V.delete(r)})}return V.get(r)}let J=[],Q=null,M=null;const st=()=>{try{return localStorage.getItem("foothold_anon_id")||""}catch{return""}};function lt(n){M=n||null}function $(n,o,l={}){J.push({at:new Date().toISOString(),anonId:st(),userId:(M==null?void 0:M.rollNo)||"",eventType:n,courseId:Ee.courseId,unitId:o,detail:JSON.stringify(l)}),J.length>=20?H():Q||(Q=setTimeout(H,8e3))}function dt(){const n=J;return J=[],clearTimeout(Q),Q=null,JSON.stringify({action:"logLabEvents",token:(M==null?void 0:M.token)||"",events:n})}function H({beacon:n=!1}={}){if(!J.length||!q){J=[];return}try{const o=dt();n&&navigator.sendBeacon?navigator.sendBeacon(q,o):fetch(q,{method:"POST",body:o,keepalive:!0}).catch(()=>{})}catch{}}typeof window<"u"&&(window.addEventListener("pagehide",()=>H({beacon:!0})),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&H({beacon:!0})}));const re=[{key:"aim",label:"Aim"},{key:"algorithm",label:"Algorithm"},{key:"order",label:"Test the algorithm"},{key:"code",label:"Code it"},{key:"model",label:"Model program",teacher:!0}],ct=12e4,pt=`
  .fh-lab { --pad: clamp(16px, 3.2vw, 44px); }
  .fh-ex { display: grid; grid-template-columns: minmax(260px, 5fr) minmax(0, 7fr); gap: 22px; align-items: start; }
  .fh-two { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  .fh-lab .fh-tabs::-webkit-scrollbar { display: none; }
  .fh-lab code { font-family: ui-monospace, Consolas, monospace; font-size: .92em; background: ${t.deep}; color: ${t.orange}; padding: 1px 6px; border-radius: 4px; }
  .fh-lab button:focus-visible, .fh-lab textarea:focus-visible { outline: 2px solid ${t.amber}; outline-offset: 2px; }
  @media (max-width: 920px) { .fh-ex, .fh-two { grid-template-columns: 1fr; } }
`,ie={get(n){try{return JSON.parse(localStorage.getItem(n)||"null")}catch{return null}},set(n,o){try{localStorage.setItem(n,JSON.stringify(o))}catch{}}};function ht(n,o,l){const r=y.useRef(Date.now()),a=y.useRef(Date.now()),c=y.useRef(l);c.current=l,y.useEffect(()=>{const s=()=>{a.current=Date.now()},g=()=>{const j=Date.now(),m=document.visibilityState==="visible"&&j-a.current<ct,d=(j-r.current)/1e3;return r.current=j,m?d:0};let h=0;const u=setInterval(()=>{h+=g()},5e3),f=()=>{var j;h+=g(),h>=1&&($("lab_tab_time",n,{tab:o,seconds:Math.round(h)}),(j=c.current)==null||j.call(c,o,Math.round(h))),h=0},T=()=>{document.visibilityState==="hidden"?(f(),H({beacon:!0})):(r.current=Date.now(),a.current=Date.now())};return["keydown","pointerdown","scroll","input"].forEach(j=>window.addEventListener(j,s,!0)),document.addEventListener("visibilitychange",T),r.current=Date.now(),a.current=Date.now(),()=>{clearInterval(u),f(),["keydown","pointerdown","scroll","input"].forEach(j=>window.removeEventListener(j,s,!0)),document.removeEventListener("visibilitychange",T)}},[n,o])}function ut(){return e.jsxs("svg",{width:"30",height:"30",viewBox:"0 0 30 30","aria-hidden":!0,children:[e.jsx("rect",{x:"1",y:"19",width:"9",height:"9",rx:"2.5",fill:t.navy}),e.jsx("rect",{x:"10.5",y:"10",width:"9",height:"9",rx:"2.5",fill:t.navy}),e.jsx("rect",{x:"20",y:"1",width:"9",height:"9",rx:"2.5",fill:t.amber})]})}const W=({children:n})=>e.jsx("div",{style:{fontFamily:N,fontSize:11,letterSpacing:1.6,color:t.bronze,marginBottom:4},children:n}),U=({children:n})=>e.jsx("h2",{style:{fontSize:"clamp(22px, 2.4vw, 30px)",color:t.text,margin:"0 0 14px",fontWeight:700,letterSpacing:-.3},children:n});function bt({unitId:n,student:o,challengeProgress:l=[],onUnitComplete:r}){const a=Oe[n],c=Ne[n]||[],s=`fh-lab:${n}`,[g,h]=y.useState(()=>({orderSolved:!1,orderTries:0,passed:[],checks:0,pastes:0,seconds:{},completeLogged:!1,...ie.get(s)||{}})),[u,f]=y.useState(()=>{var i;return(i=ie.get(s))!=null&&i.orderSolved?3:0}),T=l.includes(n),j=i=>h(p=>{const b=i(p);return ie.set(s,b),b});y.useEffect(()=>{lt(o)},[o]),y.useEffect(()=>{$("lab_open",n,{saved:T})},[n]),ht(n,re[u].key,(i,p)=>j(b=>({...b,seconds:{...b.seconds,[i]:(b.seconds[i]||0)+p}})));const m=a.parts,d=m.every((i,p)=>g.passed[p]);y.useEffect(()=>{d&&!g.completeLogged&&($("lab_complete",n,{orderTries:g.orderTries,checks:g.checks,pastes:g.pastes,seconds:g.seconds}),H(),j(i=>({...i,completeLogged:!0})))},[d]);const v=fe(),[x,w]=y.useState(null);y.useEffect(()=>{if(w(null),!v)return;let i=!0;return at(o,n).then(p=>{i&&w(p)}),()=>{i=!1}},[v,n,o==null?void 0:o.token]);const k=v&&!!x;y.useEffect(()=>{u===4&&!k&&f(3)},[u,k]);const E=i=>!v&&i===3&&!g.orderSolved,z=i=>{E(i)||(f(i),window.scrollTo({top:0}))},L=i=>i===2?g.orderSolved:i===3?d:!1;return e.jsxs("div",{className:"fh-lab",style:{background:t.bg,minHeight:"100vh",fontFamily:ze,color:t.text,paddingBottom:60},children:[e.jsx("style",{children:pt}),e.jsxs("div",{style:{position:"sticky",top:0,zIndex:50,background:"rgba(255,255,255,.96)",backdropFilter:"blur(6px)",borderBottom:`1px solid ${t.border}`},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,padding:"10px var(--pad) 10px calc(var(--pad) + 44px)"},children:[e.jsx(ut,{}),e.jsxs("div",{style:{minWidth:0},children:[e.jsxs("div",{style:{fontFamily:N,fontSize:11,letterSpacing:1.4,color:t.bronze},children:["LAB › EXPERIMENT ",a.n]}),e.jsx("div",{style:{fontSize:17,fontWeight:700,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:a.title})]}),e.jsxs("div",{style:{marginLeft:"auto",textAlign:"right",fontSize:12.5,color:t.slate,whiteSpace:"nowrap"},children:[e.jsx("strong",{style:{color:t.text},children:g.passed.filter(Boolean).length})," / ",m.length," program",m.length>1?"s":""," passed"]})]}),e.jsx("div",{className:"fh-tabs",style:{display:"flex",gap:6,overflowX:"auto",padding:"8px var(--pad)",scrollbarWidth:"none"},children:re.map((i,p)=>{if(i.teacher&&!k)return null;const b=p===u;return e.jsxs("button",{disabled:E(p),onClick:()=>z(p),title:E(p)?"Opens when the steps are in the right order (Test the algorithm)":void 0,style:{flex:"0 0 auto",padding:"8px 14px",borderRadius:999,border:`1.5px solid ${b?t.navy:t.border}`,background:b?t.navy:t.card,color:b?"#fff":t.slate,fontSize:13,fontWeight:b?700:500,cursor:E(p)?"not-allowed":"pointer",opacity:E(p)?.5:1,fontFamily:"inherit",whiteSpace:"nowrap"},children:[E(p)&&e.jsx("span",{style:{marginRight:4},children:"🔒"}),L(p)&&e.jsx("span",{style:{color:b?"#9BE3BC":t.green,marginRight:4},children:"✓"}),i.teacher&&e.jsx("span",{style:{marginRight:4},children:"🎓"}),e.jsx("span",{style:{opacity:.6,marginRight:4},children:p+1}),i.label]},i.key)})})]}),e.jsxs("div",{style:{padding:"26px var(--pad) 0"},children:[u===0&&e.jsxs("div",{style:{maxWidth:"80ch"},children:[e.jsxs(W,{children:["EXPERIMENT ",a.n," · AIM"]}),e.jsx(U,{children:a.title}),e.jsxs("div",{style:{background:t.card,border:`1px solid ${t.border}`,borderLeft:`4px solid ${t.blue}`,borderRadius:10,padding:"14px 18px",fontSize:16,lineHeight:1.7,color:t.text},children:[e.jsx("strong",{children:"Aim: "}),a.aim]}),e.jsx(W,{children:e.jsx("span",{style:{display:"block",marginTop:22},children:"THE IDEA"})}),e.jsx("ul",{style:{margin:"6px 0 0",paddingLeft:20,color:t.slate,fontSize:15.5,lineHeight:1.75},children:a.idea.map((i,p)=>e.jsx("li",{style:{marginBottom:6},children:i},p))})]}),u===1&&e.jsxs("div",{style:{maxWidth:"86ch"},children:[e.jsxs(W,{children:["EXPERIMENT ",a.n," · ALGORITHM"]}),e.jsx(U,{children:"The steps"}),e.jsx("ol",{style:{listStyle:"none",padding:0,margin:0,display:"flex",flexDirection:"column",gap:8},children:a.steps.map((i,p)=>e.jsxs("li",{style:{display:"flex",gap:12,background:t.card,border:`1px solid ${t.border}`,borderRadius:10,padding:"10px 14px",fontSize:15,lineHeight:1.6,color:t.text},children:[e.jsxs("strong",{style:{fontFamily:N,color:t.bronze,minWidth:54},children:["Step ",p+1]}),e.jsx("span",{children:i})]},p))}),e.jsx("div",{style:{marginTop:14,fontSize:14,color:t.muted},children:"Next: the same steps, jumbled. Put them back in order to open the Code it tab."})]}),u===2&&e.jsxs(e.Fragment,{children:[e.jsxs(W,{children:["EXPERIMENT ",a.n," · TEST THE ALGORITHM"]}),e.jsx(U,{children:"Put the steps in order"}),e.jsx(Pe,{unitId:n,steps:a.steps,anyOrder:a.anyOrder,solved:g.orderSolved,onTry:({ok:i,good:p})=>{const b=g.orderTries+1;$("lab_order_try",n,{tries:b,ok:i,rightFromStart:p}),i&&$("lab_order_solved",n,{tries:b}),j(C=>({...C,orderTries:b,orderSolved:C.orderSolved||i}))}}),(g.orderSolved||v)&&e.jsx("button",{onClick:()=>z(3),style:{marginTop:18,padding:"11px 20px",borderRadius:9,border:"none",background:t.navy,color:"#fff",fontWeight:700,fontSize:14.5,cursor:"pointer",fontFamily:"inherit"},children:"Continue → Code it"})]}),u===3&&e.jsxs(e.Fragment,{children:[e.jsxs(W,{children:["EXPERIMENT ",a.n," · CODE IT"]}),e.jsx(U,{children:"Type the program"}),m.map((i,p)=>e.jsx(Ze,{unitId:n,index:p,count:m.length,part:i,starter:c[p]||"",passed:!!g.passed[p],onPass:()=>j(b=>{const C=[...b.passed];return C[p]=!0,{...b,passed:C}}),onCheck:({ok:b,failed:C})=>{$("lab_code_check",n,{program:p+1,ok:b,failed:C,check:g.checks+1}),j(F=>({...F,checks:F.checks+1}))},onPaste:b=>{$("lab_paste_blocked",n,{program:p+1,via:b}),j(C=>({...C,pastes:C.pastes+1}))}},p)),d&&e.jsxs("div",{style:{marginTop:22,background:`linear-gradient(135deg, ${B(t.amber,"22")}, ${B(t.green,"18")})`,border:`1.5px solid ${t.amber}`,borderRadius:14,padding:"20px 22px",maxWidth:820},children:[e.jsxs("div",{style:{fontWeight:700,fontSize:19,marginBottom:6},children:["🧪 Experiment ",a.n," complete"]}),e.jsx("div",{style:{fontSize:14.5,color:t.slate,lineHeight:1.65,marginBottom:14},children:"You put the algorithm in order and typed the program yourself. Write the Result in your record: Thus the program was written, executed and the output was verified."}),T?e.jsx("div",{style:{fontWeight:700,color:t.green},children:"✓ Already in your lab record."}):e.jsx("button",{onClick:()=>r==null?void 0:r({lab:!0,orderTries:g.orderTries,checks:g.checks}),style:{padding:"11px 20px",borderRadius:9,border:"none",background:t.green,color:"#fff",fontWeight:700,fontSize:14.5,cursor:"pointer",fontFamily:"inherit"},children:"Save to my lab record ✓"})]})]}),u===4&&k&&e.jsxs(e.Fragment,{children:[e.jsxs(W,{children:["EXPERIMENT ",a.n," · MODEL PROGRAM"]}),e.jsx(U,{children:"The full program"}),e.jsx(rt,{exp:a,programs:x})]}),u<2&&e.jsxs("button",{onClick:()=>z(u+1),style:{marginTop:24,padding:"11px 20px",borderRadius:9,border:"none",background:t.navy,color:"#fff",fontWeight:700,fontSize:14.5,cursor:"pointer",fontFamily:"inherit"},children:["Continue → ",re[u+1].label]})]})]})}export{bt as L};
