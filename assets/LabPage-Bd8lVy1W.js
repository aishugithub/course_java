import{r as x,j as e,C as Ce,G as Q}from"./index-DQ0z3dWV.js";import{T as n,M as P,t as I,w as Se,r as Y,c as re,n as U,d as pe,p as Ee,s as Te,m as Be,o as Le,C as z,a as Re,F as Fe}from"./grade-DKN9NAdA.js";const Oe="/course_java/assets/output_shot9a-DvwjA5hY.png",Ie="/course_java/assets/output_shot9b-BfbovyMY.png",De="/course_java/assets/output_shot10a-r59tJY_R.png",Ae="/course_java/assets/output_shot10b-DaE5xwXq.png",F=(...t)=>t.join(`
`),C=(t,a)=>({re:t,msg:a}),ue=["1. Push 2. Pop 3. Display 4. Exit","Enter your choice: "];function me(t){const a=[];for(const[i,o,r]of t)a.push(ue[0],ue[1]+i),o!==void 0&&a.push("Enter the element: "+o),r&&a.push(r);return a.join(`
`)}const ye=`class Student implements java.io.Serializable {
    private static final long serialVersionUID = 1L;
    private int rollNo;
    private String name;
    private String department;
    private double cgpa;
    Student(int r, String n, String d, double c) { rollNo = r; name = n; department = d; cgpa = c; }
    public String toString() { return rollNo + " | " + name + " | " + department + " | " + cgpa; }
}`,Z=(t,a,i,o)=>({code:`${ye}
public class FhWrite {
    public static void main(String[] a) throws Exception {
        java.io.File f = new java.io.File("student.dat");
        f.delete();
        try (java.io.ObjectOutputStream o = new java.io.ObjectOutputStream(new java.io.FileOutputStream(f))) {
            o.writeObject(new Student(${t}, "${a}", "${i}", ${o}));
        }
    }
}`}),ee=t=>({code:`${ye}
public class FhRead {
    public static void main(String[] a) throws Exception {
        try (java.io.ObjectInputStream i = new java.io.ObjectInputStream(new java.io.FileInputStream("student.dat"))) {
            System.out.println(i.readObject());
        }
    }
}`,expect:t,msg:"The output looks right, but student.dat does not hold this student. Did you write the object s to the file with writeObject?"}),te={code:'public class FhClear { public static void main(String[] a) { new java.io.File("student.dat").delete(); } }'},Pe={LabExp1:{n:1,title:"Decimal to Fraction",aim:"To write a Java program that converts a floating point (decimal) number into its fractional form.",idea:["A decimal with n digits after the point is a fraction over 10 to the power n: 3.125 = 3125/1000.","Dividing the top and the bottom by their greatest common divisor (GCD) gives the lowest terms: 3125/1000 = 25/8.","Euclid's rule finds the GCD: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.","The number is read as text into a BigDecimal, because a double cannot hold values such as 0.1 exactly."],steps:["Ask for a decimal number and read it as text (a String), for example 3.125.","If the text is q, stop the program.","Make a BigDecimal from the text. Its scale n is the number of digits after the point (3.125 has n = 3).","Numerator = the number with the point moved n places to the right (3125). Denominator = 10 to the power n (1000).","Find g, the GCD of the numerator (without its sign) and the denominator, with Euclid's rule: gcd(a, 0) = a, otherwise gcd(a, b) = gcd(b, a % b).","Divide the numerator and the denominator by g, and print the fraction: 3.125 = 25/8.","If the numerator (without its sign) is bigger than the denominator, and the denominator is not 1, also print it as a mixed fraction: whole part = numerator / denominator, remainder = numerator % denominator (3 1/8).","Go back to Step 1. (If the text is not a number, print Invalid number, try again. and go back to Step 1.)"],parts:[{file:"FractionConverter.java",task:"Type the missing lines. Each ✎ line says which step it belongs to.",tests:[{inputs:["0.75","3.125","-2.5","0.333","abc","q"],expect:F("Enter a decimal number (q to quit): 0.75","0.75 = 3/4","Enter a decimal number (q to quit): 3.125","3.125 = 25/8","Mixed fraction = 3 1/8","Enter a decimal number (q to quit): -2.5","-2.5 = -5/2","Mixed fraction = -2 1/2","Enter a decimal number (q to quit): 0.333","0.333 = 333/1000","Enter a decimal number (q to quit): abc","Invalid number, try again.","Enter a decimal number (q to quit): q")},{hidden:!0,inputs:["2.5","0.04","7","Q"],expect:F("Enter a decimal number (q to quit): 2.5","2.5 = 5/2","Mixed fraction = 2 1/2","Enter a decimal number (q to quit): 0.04","0.04 = 1/25","Enter a decimal number (q to quit): 7","7 = 7/1","Enter a decimal number (q to quit): Q"),why:"A whole number such as 7 has n = 0, so its denominator is 1 and no mixed fraction is printed. Capital Q must stop too."}],requires:[C(/new\s+BigDecimal\s*\(/,"Step 3: read the number into a BigDecimal."),C(/return\s+gcd\s*\(/,"Step 5: gcd should call itself (Euclid's rule).")],hints:["value.scale() is the number of digits after the point; value.movePointRight(n) moves the point n places.","Math.pow(10, n) gives a double: cast it with (long) to use it as the denominator.","Use Math.abs(numerator) inside gcd, so -2.5 works too."]}]},LabExp2:{n:2,title:"Stack: Push and Pop",aim:"To implement the stack operations push and pop in Java.",idea:["A stack is Last In, First Out (LIFO): the element put in last is the first one taken out, like a pile of plates.","Here the stack is an array of fixed size and an int top, the index of the top element. top = -1 means the stack is empty.","Pushing onto a full stack is an overflow; popping from an empty stack is an underflow. Both are checked."],steps:["Make an int array data of size 5 (the capacity) and set top = -1: the stack is empty.","Show the menu 1. Push 2. Pop 3. Display 4. Exit, and read the choice.","Push: if top = capacity - 1, print Stack Overflow. Otherwise add 1 to top and store the value at data[top].","Pop: if top = -1, print Stack Underflow. Otherwise print data[top] and then subtract 1 from top.","Display: print data[top], data[top - 1], ... down to data[0], so the top comes first.","Repeat from Step 2 until the choice is 4 (Exit)."],anyOrder:[[3,4,5]],parts:[{file:"StackDemo.java",task:"Type the missing lines. The program is a menu: the input box below holds the choices it reads, one per line.",tests:[{inputs:["1","10","1","20","1","30","3","2","3","2","2","2","3","4"],expect:me([[1,10,"10 pushed into the stack"],[1,20,"20 pushed into the stack"],[1,30,"30 pushed into the stack"],[3,void 0,"Stack (top to bottom): 30 20 10"],[2,void 0,"30 popped from the stack"],[3,void 0,"Stack (top to bottom): 20 10"],[2,void 0,"20 popped from the stack"],[2,void 0,"10 popped from the stack"],[2,void 0,"Stack Underflow! The stack is empty"],[3,void 0,"Stack is empty"],[4,void 0,"Exiting"]])},{hidden:!0,inputs:["1","1","1","2","1","3","1","4","1","5","1","6","3","9","4"],expect:me([[1,1,"1 pushed into the stack"],[1,2,"2 pushed into the stack"],[1,3,"3 pushed into the stack"],[1,4,"4 pushed into the stack"],[1,5,"5 pushed into the stack"],[1,6,"Stack Overflow! Cannot push 6"],[3,void 0,"Stack (top to bottom): 5 4 3 2 1"],[9,void 0,"Invalid choice"],[4,void 0,"Exiting"]]),why:"A sixth push into a stack of 5 must say Stack Overflow, and the stack must not change."}],requires:[C(/data\s*\[\s*top\s*\]\s*=/,"Step 3: push stores the value at data[top].")],hints:["Full means top is the last index: data.length - 1.","Push moves top up first, then stores. Pop prints data[top] first, then moves top down.","Display counts down: for (int i = top; i >= 0; i--)."]}]},LabExp3:{n:3,title:"IntegerList: sort, max, min, sum, avg",aim:"To implement an IntegerList class in Java with the methods sort(), max(), min(), sum() and avg().",idea:["The class IntegerList keeps its numbers in an ArrayList<Integer> and offers methods that work on them.","sort() uses bubble sort: compare neighbours and swap them when they are in the wrong order; after n - 1 passes the list is sorted.","avg() casts the sum to double before dividing, so 39.5 does not become 39."],steps:["Make an empty IntegerList (it keeps the numbers in an ArrayList<Integer>).","Read n, then read n integers and add each one to the list with add().","Print the list as it was typed.","Sort the list with bubble sort (for n - 1 passes, compare each element with the next one and swap them if the first is bigger), then print it again.","Find the largest and the smallest: start with the first element, walk through the list and keep any bigger (or smaller) one. Print both.","Add up all the elements for the sum; the average is (double) sum / the number of elements. Print both, the average with 2 decimals."],parts:[{file:"IntegerListDemo.java",task:"Type the missing lines. The input box holds n on the first line and the numbers on the second.",tests:[{inputs:["6","45 12 78 34 9 56"],expect:F("Enter the number of elements: 6","Enter 6 integers: 45 12 78 34 9 56","Original list: [45, 12, 78, 34, 9, 56]","Sorted list: [9, 12, 34, 45, 56, 78]","Maximum: 78","Minimum: 9","Sum: 234","Average: 39.00")},{hidden:!0,inputs:["4","-3 10 0 7"],expect:F("Enter the number of elements: 4","Enter 4 integers: -3 10 0 7","Original list: [-3, 10, 0, 7]","Sorted list: [-3, 0, 7, 10]","Maximum: 10","Minimum: -3","Sum: 14","Average: 3.50"),why:"Check negative numbers: max and min must start from the first element, not from 0."}],forbids:[C(/Collections\s*\.\s*sort|\.sort\s*\(\s*null|Arrays\s*\.\s*sort/,"Step 4 asks for bubble sort, written yourself: no Collections.sort or Arrays.sort.")],hints:["list.get(j) reads element j; list.set(j, v) changes it.","A swap needs three lines and a temp variable.","(double) sum() / list.size() keeps the decimals."]}]},LabExp4:{n:4,title:"Cricket Player: toString and equals",aim:"To create a CricketPlayer class with the properties name, age, total runs, total boundaries and team name, and to override the toString() and equals() methods.",idea:["Every class comes from Object, which already has toString() and equals().","Object's toString() prints the class name and a hash code (CricketPlayer@1b6d3586). Overriding it prints the player in words.","Object's equals() is the same as ==: it is true only for the very same object. Overriding it compares the data.","Whenever equals() is overridden, hashCode() must be too, so that equal objects give equal hash codes."],steps:["Give CricketPlayer five private fields (name, age, totalRuns, totalBoundaries, teamName) and a constructor that copies its parameters into them.","Override toString() so it returns all five values in one readable line.","Override equals(Object obj). First: if obj is this very object, return true.","Next: if obj is null, or of a different class, return false.","Otherwise cast obj to CricketPlayer and return true only if every field matches (numbers with ==, Strings with equals()).","Override hashCode() with Objects.hash() on the same five fields.","In main, make p1 and p2 with the same data and p3 with different data. Print all three, then print p1 == p2, p1.equals(p2) and p1.equals(p3)."],anyOrder:[[2,6]],parts:[{file:"CricketPlayerDemo.java",task:"Type the missing lines, then compare == with equals() in the output.",tests:[{expect:F("Player 1: Arjun Kumar, Age 27, Runs 5420, Boundaries 610, Team Chennai Kings","Player 2: Arjun Kumar, Age 27, Runs 5420, Boundaries 610, Team Chennai Kings","Player 3: Vikram Rao, Age 31, Runs 7815, Boundaries 842, Team Mumbai Stars","p1 == p2: false","p1.equals(p2): true","p1.equals(p3): false","Same hash code: true")},{hidden:!0,label:"Hidden test: other players",why:"The checker made its own players: same data, a different team, a different age, null and a String.",checkClass:`public static void main(String[] args) {
        CricketPlayer a = new CricketPlayer("Meena", 22, 100, 9, "Kovai");
        CricketPlayer b = new CricketPlayer("Meena", 22, 100, 9, "Kovai");
        CricketPlayer c = new CricketPlayer("Meena", 22, 100, 9, "Salem");
        CricketPlayer d = new CricketPlayer("Meena", 23, 100, 9, "Kovai");
        System.out.println(a);
        System.out.println(a.equals(b) + " " + a.equals(c) + " " + a.equals(d) + " " + a.equals(null) + " " + a.equals("Meena") + " " + (a.hashCode() == b.hashCode()));
    }`,expect:F("Meena, Age 22, Runs 100, Boundaries 9, Team Kovai","true false false false false true")}],requires:[C(/public\s+boolean\s+equals\s*\(\s*Object\s+\w+\s*\)/,"Step 3: equals must take an Object: public boolean equals(Object obj). With any other parameter it does not override."),C(/public\s+int\s+hashCode\s*\(\s*\)/,"Step 6: override hashCode() too.")],hints:["Strings are compared with equals(), numbers with ==.","getClass() != obj.getClass() is true when obj is of another class.","The cast (CricketPlayer) obj lets you read other.age and the other fields."]}]},LabExp5:{n:5,title:"Two Threads: Thread and Runnable",aim:"To create one thread using the Thread class that prints the numbers from 1 to 100, and another thread using the Runnable interface that prints the numbers from 100 to 1.",idea:["A thread is a separate path of execution inside one program.","Way 1: extend Thread and override run(). Way 2: implement Runnable and hand the object to new Thread(...).","start() makes the new thread, which then calls run(). Calling run() yourself is just a normal method call: no new thread.","join() makes main wait until a thread has finished. Which thread prints first is up to the scheduler, so the order of the two counts can change from run to run."],steps:["Write a class IncreasingThread that extends Thread; its run() prints the numbers 1 to 100.","Write a class DecreasingTask that implements Runnable; its run() prints the numbers 100 down to 1.","In main, make t1 = new IncreasingThread() and t2 = new Thread(new DecreasingTask()): a Runnable needs a Thread to run it.","Start both threads with start().","Call t1.join() and t2.join(): main waits here until both threads have finished.","Print Both threads have finished."],anyOrder:[[1,2]],parts:[{file:"ThreadDemo.java",task:"Type the missing lines. The output has 201 lines; the two counts may come in either order, or mixed.",expectNote:"100 lines Thread class: 1 ... Thread class: 100, and 100 lines Runnable class: 100 ... Runnable class: 1 (the two may mix), then Both threads have finished. as the last line.",timeoutMs:1e4,tests:[{label:"Both threads",check:t=>{const a=t.replace(/\r/g,"").split(`
`).map(r=>r.trimEnd()).filter(Boolean),i=a.filter(r=>r.startsWith("Thread class: ")),o=a.filter(r=>r.startsWith("Runnable class: "));return!i.length&&!o.length?"No numbers came out. Did you start both threads with start(), and wait for them with join()?":i.length!==100||i.some((r,p)=>r!==`Thread class: ${p+1}`)?"The Thread class lines should count 1, 2, 3 ... 100, in order, 100 lines.":o.length!==100||o.some((r,p)=>r!==`Runnable class: ${100-p}`)?"The Runnable class lines should count 100, 99, 98 ... 1, in order, 100 lines.":a[a.length-1]!=="Both threads have finished."?"The last line should be Both threads have finished. Does main wait for both threads with join() first?":a.length!==201?`Expected 201 lines in all, got ${a.length}.`:null}}],requires:[C(/extends\s+Thread\b/,"Step 1: one class extends Thread."),C(/implements\s+Runnable\b/,"Step 2: one class implements Runnable."),C(/\.start\s*\(\s*\)/,"Step 4: start the threads with start()."),C(/\.join\s*\(\s*\)/,"Step 5: wait for the threads with join().")],forbids:[C(/\b\w+\s*\.\s*run\s*\(\s*\)\s*;/,"Call start(), not run(): run() would not start a new thread.")],hints:["new Thread(new DecreasingTask()) wraps the Runnable in a Thread.","start() first for both threads, then join() for both."]}]},LabExp6:{n:6,title:"Student to File and Back",aim:"To create a Student class and store its object in a file, and to write another Java program that reads the object back from the file and displays its properties.",idea:["Serialization turns an object into a stream of bytes, so it can be saved in a file. Deserialization turns the bytes back into an object.","A class whose objects are saved must implement java.io.Serializable. It has no methods: it only marks the class as allowed.","ObjectOutputStream.writeObject() writes the object; ObjectInputStream.readObject() reads it back as an Object, which is cast to Student.","serialVersionUID is the class's version number. Both programs must use the same Student class, or Java refuses to read the file.","Here the file lives in your browser, and stays there between runs, just as a file stays on a lab computer's disk."],steps:["Write the class Student (roll number, name, department, CGPA) that implements Serializable, with a display() method that prints the four values.","WriteStudent: read the roll number, name, department and CGPA, and make a Student object from them.",'WriteStudent: open an ObjectOutputStream on a new FileOutputStream("student.dat") and save the object with writeObject().',"Run WriteStudent. The file student.dat now holds the object.",'ReadStudent (a second program): open an ObjectInputStream on a FileInputStream("student.dat") and read the object back with readObject().',"ReadStudent: cast what readObject() returns to Student, then call display()."],parts:[{file:"WriteStudent.java",task:"Program 1 of 2. Type the missing lines, run it, and it stores the student in student.dat.",tests:[{setup:te,inputs:["101","Priya Sharma","CSE","8.75"],expect:F("Enter roll number: 101","Enter name: Priya Sharma","Enter department: CSE","Enter CGPA: 8.75","Student object stored in student.dat"),after:ee("101 | Priya Sharma | CSE | 8.75")},{hidden:!0,setup:te,inputs:["202","Kavin Raj","ECE","9.1"],expect:F("Enter roll number: 202","Enter name: Kavin Raj","Enter department: ECE","Enter CGPA: 9.1","Student object stored in student.dat"),after:ee("202 | Kavin Raj | ECE | 9.1"),why:"Store what the user typed, not fixed values."},{hidden:!0,label:"Example student saved",setup:te,inputs:["101","Priya Sharma","CSE","8.75"],after:ee("101 | Priya Sharma | CSE | 8.75")}],requires:[C(/implements\s+Serializable/,"Step 1: Student must implement Serializable."),C(/\.writeObject\s*\(/,"Step 3: save the object with writeObject().")],hints:["After nextInt(), call sc.nextLine() once to read away the Enter; then nextLine() reads the whole name.",'new ObjectOutputStream(new FileOutputStream("student.dat")) opens the file for objects.']},{file:"ReadStudent.java",task:"Program 2 of 2. It reads student.dat, which program 1 wrote, and displays the student. Run program 1 first.",tests:[{setup:Z(101,"Priya Sharma","CSE",8.75),expect:F("Student object read from student.dat","Roll No: 101","Name: Priya Sharma","Department: CSE","CGPA: 8.75")},{hidden:!0,setup:Z(303,"Divya N","MECH",7.4),expect:F("Student object read from student.dat","Roll No: 303","Name: Divya N","Department: MECH","CGPA: 7.4"),why:"The checker put a different student in student.dat: show what the file holds."},{hidden:!0,label:"Example student read",setup:Z(101,"Priya Sharma","CSE",8.75),expect:F("Student object read from student.dat","Roll No: 101","Name: Priya Sharma","Department: CSE","CGPA: 8.75")}],requires:[C(/\.readObject\s*\(/,"Step 5: read the object back with readObject().")],hints:["readObject() returns an Object: cast it with (Student).","If you see FileNotFoundException, run program 1 first."]}]},LabExp7:{n:7,title:"Thread Synchronisation",aim:"To write a Java program to implement synchronisation in a thread.",idea:["When two threads change the same variable at the same time, updates can be lost. This is a race condition.","count++ is really three steps: read count, add 1, write it back. If the other thread runs between the read and the write, its update is overwritten.","A synchronized method locks the object: while one thread runs it, any other thread that calls a synchronized method on the same object waits.","Here two threads each add 1 to a shared counter 10000 times. Thread.yield() between the read and the write lets the other thread in, so the race is easy to see."],steps:["Write an abstract class Counter with an int count = 0 and an abstract method increment().","UnsafeCounter: increment() copies count into temp, calls Thread.yield(), then sets count = temp + 1. It is NOT synchronized.","SafeCounter: the same three lines, but the method is declared synchronized.","runTwoThreads(counter): make one Runnable that calls counter.increment() 10000 times, start two threads with it, join() both, and return counter.count.","Print the expected count 20000, then the final count of an UnsafeCounter and of a SafeCounter."],anyOrder:[[2,3]],parts:[{file:"SynchronizationDemo.java",task:"Type the missing lines, then compare the two counts. Without synchronisation the count is less than 20000, and it can change from run to run.",expectNote:"Expected final count: 20000, then Without synchronisation: (a number below 20000), then With synchronized method: 20000.",timeoutMs:15e3,tests:[{label:"Counts",check:t=>{const a=t.replace(/\r/g,"").split(`
`).map(o=>o.trimEnd()).filter(Boolean);if(a[0]!=="Expected final count: 20000")return"Line 1 should be Expected final count: 20000";const i=(a[1]||"").match(/^Without synchronisation: (\d+)$/);return i?+i[1]>2e4?"Two threads of 10000 increments cannot give more than 20000. Check the loop.":+i[1]<1e4?`Without synchronisation gave ${i[1]}. Is each thread calling increment() 10000 times?`:a[2]!=="With synchronized method: 20000"?`Line 3 should be With synchronized method: 20000, but it is ${a[2]||"(missing)"}. Is the SafeCounter's increment() synchronized?`:null:"Line 2 should be Without synchronisation: and the count."}}],requires:[C(/synchronized\s+void\s+increment/,"Step 3: SafeCounter's increment() must be synchronized."),C(/Thread\s*\.\s*yield\s*\(\s*\)[\s\S]*Thread\s*\.\s*yield\s*\(\s*\)/,"Steps 2 and 3: both increment() methods call Thread.yield() between the read and the write."),C(/\.join\s*\(\s*\)/,"Step 4: wait for both threads with join() before reading the count.")],hints:["The unsafe and the safe increment() have the same three lines. Only the word synchronized differs.","Return counter.count only after both join() calls."]}]},LabExp8:{n:8,title:"Shallow and Deep Cloning",aim:"To write a Java program to perform shallow and deep cloning of objects.",idea:["Cloning makes a copy of an object. A class must implement Cloneable to use Object's clone(); otherwise clone() throws CloneNotSupportedException.","A shallow copy (what super.clone() does) copies each field. A field that refers to another object is copied as a reference, so the original and the copy share that inner object.","A deep copy also clones the inner objects, so the copy is fully independent: changing one does not change the other."],steps:["Write the class Address (city, pincode) that implements Cloneable and overrides clone() to return super.clone().","Write the class Employee (id, name, address) that implements Cloneable.","shallowClone(): return (Employee) super.clone(). The copy gets the same Address object as the original.","deepClone(): copy = (Employee) super.clone(); then copy.address = (Address) address.clone(), so the copy gets its own Address. Return copy.","In main, make the original Employee and its shallow and deep copies, and print all three.","Change the original's name and city, then print all three again: the shallow copy shows the new city, the deep copy keeps the old one."],parts:[{file:"CloneDemo.java",task:"Type the missing lines, then read the second block of output: which copy changed with the original?",tests:[{expect:F("Before modification","Original: Employee [id=101, name=Ravi, address=Trichy - 620015]","Shallow: Employee [id=101, name=Ravi, address=Trichy - 620015]","Deep: Employee [id=101, name=Ravi, address=Trichy - 620015]","After modifying the original","Original: Employee [id=101, name=Kumar, address=Chennai - 620015]","Shallow: Employee [id=101, name=Ravi, address=Chennai - 620015]","Deep: Employee [id=101, name=Ravi, address=Trichy - 620015]")},{hidden:!0,label:"Hidden test: shared or own Address",why:"The checker cloned its own employee and looked at the Address objects.",checkClass:`public static void main(String[] args) throws Exception {
        Employee e = new Employee(7, "Asha", new Address("Madurai", "625001"));
        Employee s = e.shallowClone();
        Employee d = e.deepClone();
        System.out.println((s != e) + " " + (s.address == e.address) + " " + (d != e) + " " + (d.address != e.address) + " " + d.address.city);
    }`,expect:"true true true true Madurai"}],requires:[C(/super\s*\.\s*clone\s*\(\s*\)/,"Steps 1, 3 and 4 use super.clone()."),C(/address\s*\.\s*clone\s*\(\s*\)/,"Step 4: the deep copy clones the address too.")],hints:["clone() returns an Object: cast it, (Employee) super.clone().","The deep copy is the shallow copy plus one more line: its own clone of the address."]}]},LabExp9:{n:9,title:"Currency Converter (GUI)",aim:"To write a GUI based Java program to convert an amount from one currency to another.",idea:["Swing builds windows from components: a JTextField for the amount, two JComboBox lists for the currencies, a JButton and a JLabel for the result.","Layout managers place them: GridLayout makes a grid of equal cells, BorderLayout puts parts at CENTER, NORTH, SOUTH and so on.","Clicking the button makes an ActionEvent. The object registered with addActionListener() handles it in actionPerformed().","Rupees are the base: result = amount x (value of 1 from-currency in INR) / (value of 1 to-currency in INR). The rates are fixed sample values, not live rates."],steps:["Make a class CurrencyConverter that extends JPanel and implements ActionListener, with a text field for the amount, two combo boxes (from and to), a Convert button and a result label.","In the constructor, lay them out: a 4 x 2 GridLayout form in the CENTER and the result label at the SOUTH (BorderLayout). Register the panel with the button: addActionListener(this).","In actionPerformed(), read the amount from the text field with Double.parseDouble().","Convert through rupees: result = amount x rate of the from currency / rate of the to currency.","Show the result in the label in green, for example 100.00 USD = 8350.00 INR. If the amount is not a number, show Please enter a valid amount in red.","In main(), make a JFrame, add the panel, pack() the frame and make it visible."],parts:[{file:"CurrencyConverter.java",gui:!0,task:"Type the missing lines and press Run: your window opens below. Try it, then Check: the checker types amounts into your panel and clicks Convert.",images:[{src:Oe,caption:"(a) The window when it opens"},{src:Ie,caption:"(b) Amount 100, from USD to INR, after Convert"}],timeoutMs:2e4,tests:[{label:"Convert 100 USD to INR, then a wrong amount",checkClass:`static String colour(java.awt.Color c) {
        if (c.equals(new java.awt.Color(0, 100, 0))) return "green";
        if (c.equals(java.awt.Color.RED)) return "red";
        return "colour " + c.getRed() + "," + c.getGreen() + "," + c.getBlue();
    }
    static void convert(CurrencyConverter c, String amount, int from, int to) {
        c.amountField.setText(amount);
        c.fromBox.setSelectedIndex(from);
        c.toBox.setSelectedIndex(to);
        c.convertButton.doClick();
        System.out.println(c.resultLabel.getText() + " (" + colour(c.resultLabel.getForeground()) + ")");
    }
    public static void main(String[] args) {
        CurrencyConverter c = new CurrencyConverter();
        System.out.println("Before: " + c.resultLabel.getText() + ", To = " + c.toBox.getSelectedItem());
        convert(c, "100", 1, 0);
        convert(c, "abc", 1, 0);
    }`,expect:F("Before: Result will be shown here, To = USD","100.00 USD = 8350.00 INR (green)","Please enter a valid amount (red)")},{hidden:!0,label:"Hidden test: other currencies",why:"The checker converted other amounts between other currencies.",checkClass:`static void convert(CurrencyConverter c, String amount, int from, int to) {
        c.amountField.setText(amount);
        c.fromBox.setSelectedIndex(from);
        c.toBox.setSelectedIndex(to);
        c.convertButton.doClick();
        System.out.println(c.resultLabel.getText());
    }
    public static void main(String[] args) {
        CurrencyConverter c = new CurrencyConverter();
        convert(c, "500", 0, 2);
        convert(c, "2", 3, 4);
        convert(c, " 12.5 ", 5, 1);
    }`,expect:F("500.00 INR = 5.54 EUR","2.00 GBP = 376.43 JPY","12.50 AED = 3.40 USD")}],requires:[C(/addActionListener\s*\(\s*this\s*\)/,"Step 2: register the panel with the button: addActionListener(this)."),C(/new\s+JFrame\s*\(/,"Step 6: main makes a JFrame."),C(/setVisible\s*\(\s*true\s*\)/,"Step 6: make the frame visible.")],hints:["IN_INR[from] is the value of one from-currency in rupees.","Double.parseDouble throws NumberFormatException for text such as abc: the catch block shows the red message.","Keep the names the starter uses (amountField, convertButton, resultLabel): the checker uses them."]}]},LabExp10:{n:10,title:"Fonts and Colours (GUI)",aim:"To write a GUI based Java program that incorporates fonts and colors in an application.",idea:['A Font has a name, a style and a size: new Font("Serif", Font.BOLD, 24). Serif, SansSerif, Monospaced and Dialog exist on every Java platform.',"Styles combine with the bitwise OR operator: Font.BOLD | Font.ITALIC.","A Color is a constant such as Color.RED, or red, green and blue values: new Color(0, 128, 0).","setFont(), setForeground() and setBackground() apply them. A JLabel shows its background only after setOpaque(true)."],steps:["Make a class FontColorDemo that extends JPanel and implements ActionListener, with a sample JLabel and lists of font names, sizes, text colours and background colours.","Put the controls on the panel (combo boxes for font, size, text colour and background; Bold and Italic check boxes), and make the label opaque with setOpaque(true).","Register the same listener (this) with every control.","applyChanges(): start with style = Font.PLAIN, and add Font.BOLD and Font.ITALIC with | when their boxes are ticked.","Make new Font(name, style, size) from the chosen items and set it on the label; set the label's text and background colours to the chosen ones.","actionPerformed() calls applyChanges(). In main(), make a JFrame, add the panel, pack() it and make it visible."],parts:[{file:"FontColorDemo.java",gui:!0,task:"Type the missing lines and press Run: your window opens below. Change the font, size and colours, then Check: the checker changes them too.",images:[{src:De,caption:"(a) The window when it opens"},{src:Ae,caption:"(b) Serif, 24, Bold and Italic, text Blue, background Yellow"}],timeoutMs:2e4,tests:[{label:"Serif 24, bold italic, blue on yellow",checkClass:`static String rgb(java.awt.Color c) { return c.getRed() + "," + c.getGreen() + "," + c.getBlue(); }
    static void show(FontColorDemo p) {
        java.awt.Font f = p.sample.getFont();
        String st = (f.isBold() ? "bold " : "") + (f.isItalic() ? "italic " : "") + (f.getStyle() == 0 ? "plain " : "");
        System.out.println(f.getName() + " " + st + f.getSize() + ", text " + rgb(p.sample.getForeground()) + ", background " + rgb(p.sample.getBackground()) + ", opaque " + p.sample.isOpaque());
    }
    public static void main(String[] args) {
        FontColorDemo p = new FontColorDemo();
        show(p);
        p.sizeBox.setSelectedIndex(3);
        p.boldBox.doClick();
        p.italicBox.doClick();
        p.colorBox.setSelectedIndex(2);
        p.bgBox.setSelectedIndex(1);
        show(p);
    }`,expect:F("Serif plain 12, text 0,0,0, background 255,255,255, opaque true","Serif bold italic 24, text 0,0,255, background 255,255,0, opaque true")},{hidden:!0,label:"Hidden test: other choices",why:"The checker chose Monospaced 32 in green on pink, then took Bold off again.",checkClass:`static String rgb(java.awt.Color c) { return c.getRed() + "," + c.getGreen() + "," + c.getBlue(); }
    static void show(FontColorDemo p) {
        java.awt.Font f = p.sample.getFont();
        String st = (f.isBold() ? "bold " : "") + (f.isItalic() ? "italic " : "") + (f.getStyle() == 0 ? "plain " : "");
        System.out.println(f.getName() + " " + st + f.getSize() + ", text " + rgb(p.sample.getForeground()) + ", background " + rgb(p.sample.getBackground()));
    }
    public static void main(String[] args) {
        FontColorDemo p = new FontColorDemo();
        p.fontBox.setSelectedIndex(2);
        p.sizeBox.setSelectedIndex(4);
        p.boldBox.doClick();
        p.colorBox.setSelectedIndex(3);
        p.bgBox.setSelectedIndex(4);
        show(p);
        p.boldBox.doClick();
        show(p);
    }`,expect:F("Monospaced bold 32, text 0,128,0, background 255,175,175","Monospaced plain 32, text 0,128,0, background 255,175,175")}],requires:[C(/setOpaque\s*\(\s*true\s*\)/,"Step 2: the label needs setOpaque(true) to show its background."),C(/new\s+Font\s*\(/,"Step 5: make a new Font(name, style, size)."),C(/new\s+JFrame\s*\(/,"Step 6: main makes a JFrame.")],hints:["style = style | Font.BOLD adds bold to whatever style already has.","getSelectedItem() returns an Object: cast it with (String) or (Integer).","Keep the names the starter uses (sample, fontBox, sizeBox, colorBox, bgBox, boldBox, italicBox): the checker uses them."]}]}},Ne={LabExp1:[`import java.math.BigDecimal;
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
}`]};function ze(t){let a=2166136261;for(const i of t)a=Math.imul(a^i.charCodeAt(0),16777619);return()=>{a+=1831565813;let i=a;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function qe(t,a){const i=ze(a);for(let o=0;o<50;o++){const r=[...Array(t).keys()];for(let p=t-1;p>0;p--){const l=Math.floor(i()*(p+1));[r[p],r[l]]=[r[l],r[p]]}if(r.some((p,l)=>p!==l)&&r[0]!==0)return r}return[...Array(t).keys()].reverse()}function ge(t,a=[]){const i={};a.forEach((o,r)=>o.forEach(p=>{i[p-1]=r}));for(let o=0;o<t.length;o++)if(t[o]!==o&&!(i[o]!==void 0&&i[t[o]]===i[o]))return o;return t.length}function Je({unitId:t,steps:a,anyOrder:i,solved:o,onTry:r}){const p=x.useMemo(()=>qe(a.length,t),[a.length,t]),[l,m]=x.useState(()=>o?[...a.keys()]:[]),[c,j]=x.useState(o?{ok:!0}:null),[w,T]=x.useState(null),b=p.filter(f=>!l.includes(f)),h=l.length===a.length,s=!!(c!=null&&c.ok),y=f=>{m(f),j(null)},S=(f,k=l.length)=>{s||y([...l.slice(0,k),f,...l.slice(k)].filter((O,L,D)=>D.indexOf(O)===L))},E=f=>{s||y(l.filter(k=>k!==f))},d=(f,k)=>{const O=f+k;if(s||O<0||O>=l.length)return;const L=[...l];[L[f],L[O]]=[L[O],L[f]],y(L)},u=f=>{if(!w||s)return;const k=w.step,O=l.filter(D=>D!==k),L=w.from==="placed"&&l.indexOf(k)<f?f-1:f;y([...O.slice(0,L),k,...O.slice(L)]),T(null)},v=()=>{const f=ge(l,i)===a.length,k=ge(l,i);j({ok:f,good:k}),r==null||r({ok:f,good:k})},B=(f,k)=>({display:"flex",alignItems:"flex-start",gap:10,padding:"10px 12px",borderRadius:10,background:f,border:`1.5px solid ${k}`,fontSize:14.5,lineHeight:1.55,color:n.text,textAlign:"left",width:"100%",fontFamily:"inherit",cursor:s?"default":"pointer"});return e.jsxs("div",{className:"fh-two",style:{alignItems:"start"},children:[e.jsxs("div",{children:[e.jsx("div",{style:{fontFamily:P,fontSize:11,letterSpacing:1.3,color:n.bronze,marginBottom:8},children:"THE STEPS, JUMBLED: TAP ONE TO PLACE IT NEXT"}),b.length===0&&e.jsx("div",{style:{color:n.muted,fontSize:14,padding:"10px 0"},children:"Every step is placed. Check your order, or tap a placed step to take it back."}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:b.map(f=>e.jsxs("button",{draggable:!s,onDragStart:()=>T({from:"pool",step:f}),onDragEnd:()=>T(null),onClick:()=>S(f),style:B(n.card,n.border),children:[e.jsx("span",{style:{color:n.muted},children:"＋"}),e.jsx("span",{children:a[f]})]},f))})]}),e.jsxs("div",{children:[e.jsx("div",{style:{fontFamily:P,fontSize:11,letterSpacing:1.3,color:n.bronze,marginBottom:8},children:"YOUR ORDER"}),e.jsxs("div",{onDragOver:f=>f.preventDefault(),onDrop:()=>u(l.length),style:{display:"flex",flexDirection:"column",gap:8,minHeight:120,padding:10,borderRadius:12,border:`1.5px dashed ${n.borderStrong}`,background:n.surface},children:[l.length===0&&e.jsx("div",{style:{color:n.muted,fontSize:14,padding:8},children:"Step 1 goes here. Tap the step that comes first, or drag it here."}),l.map((f,k)=>{const O=c&&!c.ok&&k<c.good,L=c&&!c.ok&&k===c.good,D=c!=null&&c.ok||O?n.green:L?n.red:n.border,G=c!=null&&c.ok||O?I(n.green,"10"):L?I(n.red,"10"):n.card;return e.jsxs("div",{draggable:!s,onDragStart:()=>T({from:"placed",step:f}),onDragEnd:()=>T(null),onDragOver:N=>N.preventDefault(),onDrop:N=>{N.stopPropagation(),u(k)},style:{display:"flex",gap:6,alignItems:"stretch"},children:[e.jsxs("button",{onClick:()=>E(f),title:s?void 0:"Tap to take this step back",style:{...B(G,D),flex:1},children:[e.jsxs("strong",{style:{fontFamily:P,color:D===n.border?n.bronze:D,minWidth:22},children:[k+1,"."]}),e.jsx("span",{children:a[f]})]}),!s&&e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[e.jsx("button",{"aria-label":"Move up",onClick:()=>d(k,-1),disabled:k===0,style:{flex:1,border:`1px solid ${n.border}`,background:n.card,borderRadius:6,cursor:"pointer",color:n.slate},children:"▲"}),e.jsx("button",{"aria-label":"Move down",onClick:()=>d(k,1),disabled:k===l.length-1,style:{flex:1,border:`1px solid ${n.border}`,background:n.card,borderRadius:6,cursor:"pointer",color:n.slate},children:"▼"})]})]},f)})]}),e.jsxs("div",{style:{marginTop:12,display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"},children:[!s&&e.jsx("button",{onClick:v,disabled:!h,style:{padding:"10px 18px",borderRadius:8,border:"none",background:h?n.green:n.borderStrong,color:"#fff",fontWeight:700,fontSize:14,cursor:h?"pointer":"not-allowed",fontFamily:"inherit"},children:"✓ Check my order"}),!s&&l.length>0&&e.jsx("button",{onClick:()=>y([]),style:{padding:"10px 14px",borderRadius:8,border:`1px solid ${n.border}`,background:"transparent",color:n.slate,fontWeight:600,fontSize:14,cursor:"pointer",fontFamily:"inherit"},children:"↺ Start again"}),!h&&!s&&e.jsxs("span",{style:{fontSize:13,color:n.muted},children:[a.length-l.length," step",a.length-l.length===1?"":"s"," still to place"]})]}),c&&e.jsx("div",{style:{marginTop:10,padding:"10px 14px",borderRadius:10,fontSize:14,lineHeight:1.55,background:c.ok?I(n.green,"14"):I(n.red,"0E"),border:`1.5px solid ${c.ok?n.green:I(n.red,"55")}`,color:c.ok?n.green:n.slate},children:c.ok?e.jsx("strong",{children:"✓ The right order. The Code it tab is open."}):c.good===0?e.jsx(e.Fragment,{children:"Step 1 is not what comes first. Which step does the program do before anything else?"}):e.jsxs(e.Fragment,{children:["The first ",c.good===1?"step is":`${c.good} steps are`," in the right order (green). Step ",c.good+1," (red) is not what comes next."]})})]})]})}let A=null,ne=null;function xe(){let t=document.getElementById("fh-lab-display-holder");return t||(t=document.createElement("div"),t.id="fh-lab-display-holder",t.style.cssText="position:fixed;left:-10000px;top:0;width:560px;height:380px;overflow:hidden;",document.body.appendChild(t)),t}function we(){return ne||(ne=(async()=>{await Se(),A=document.createElement("div"),A.className="fh-lab-display",A.style.cssText="width:560px;height:380px;max-width:100%;",xe().appendChild(A),window.cheerpjCreateDisplay(-1,-1,A)})()),ne}async function Me(t){await we(),t&&A.parentNode!==t&&t.appendChild(A)}function We(t){A&&t&&A.parentNode===t&&xe().appendChild(A)}const $e="public class FhClose { public static void main(String[] a) { for (java.awt.Window w : java.awt.Window.getWindows()) w.dispose(); } }",He=()=>Y($e,{timeoutMs:4e3}),Ue=`class FhLab {
    static void join(Thread t) throws InterruptedException {
        while (t.getState() != Thread.State.NEW && t.getState() != Thread.State.TERMINATED) {
            Thread.sleep(1);
        }
    }
}`,Ge=/(^|[;{}\s])([A-Za-z_][\w]*(?:\[[^\]\n]*\])?(?:\.[A-Za-z_]\w*(?:\[[^\]\n]*\])?)*)\.join\(\s*\)\s*;/gm;function _e(t){if(!/\.join\(\s*\)/.test(t)||!/Thread/.test(t))return{src:t,extraFrom:null};const a=t.split(`
`).length;return{src:t.replace(Ge,(o,r,p)=>`${r}FhLab.join(${p});`)+`
`+Ue,extraFrom:a+1}}function Ke(t,a){const i=Be(t),o=t.lastIndexOf("}");if(!i||o<0)return null;const r=t.slice(0,o),p=r.split(`
`).length+1;return{src:`${r}
public static class FhCheck {
${a}
}
${t.slice(o)}`,extraFrom:p,mainClass:`${i}$FhCheck`}}async function ve(t,{inputs:a=[],timeoutMs:i=6e3,checkClass:o,gui:r,onPhase:p}={}){var T,b,h;r&&(await we(),o||await He());let l=t,m=null,c;if(o){const s=Ke(t,o);s&&({src:l,extraFrom:m,mainClass:c}=s)}const j=_e(l);j.extraFrom&&(l=j.src,m=m||j.extraFrom);const w=await Y(l,{inputs:a,timeoutMs:i,onPhase:p,mainClass:c});if(((T=w.error)==null?void 0:T.type)==="CompileError"&&m){const s=w.compileErrors.filter(S=>!S.line||S.line<m),y=w.compileErrors.filter(S=>S.line&&S.line>=m);return!s.length&&y.length?{...w,error:{type:"HarnessError",msg:y[0].msg},compileErrors:[],harnessErrors:y}:{...w,compileErrors:s,error:{...w.error,line:(b=s[0])==null?void 0:b.line,msg:(h=s[0])==null?void 0:h.msg},harnessErrors:y}}return w}const Ye=(t,a,i,o)=>ve(t,{inputs:i.inputs||[],timeoutMs:a.timeoutMs||6e3,checkClass:i.checkClass,gui:a.gui,onPhase:o});async function Ve(t,a,{onPhase:i}={}){var c,j,w,T,b;const o=(c=t.tests)!=null&&c.length?t.tests:[{inputs:[]}],r=[];let p=null,l=null,m=!1;for(let h=0;h<o.length;h++){const s=o[h];if(s.hidden&&m)continue;const y=s.label||(s.hidden?`Hidden test ${h+1}`:o.length>1?`Test ${h+1}`:"Output");s.setup&&await Y(s.setup.code,{inputs:s.setup.inputs||[],timeoutMs:6e3});const S=await Ye(a,t,s,i);if(!p&&!s.checkClass&&(p=S),((j=S.error)==null?void 0:j.type)==="CompileError"){p=S,l=re(S.error,a);const d=S.compileErrors.length;r.push({ok:!1,label:"Compiles",msg:`Java found ${d} problem${d>1?"s":""} before running anything.`});break}if(((w=S.error)==null?void 0:w.type)==="HarnessError"){r.push({ok:!1,label:y,msg:`The checker could not use your class (${S.error.msg}). Keep the class, field and method names the starter gave you.`}),m||(m=!s.hidden);continue}if(((T=S.error)==null?void 0:T.type)==="NeedsInput"){const d=(s.inputs||[]).length;r.push({ok:!1,label:y,msg:`Your program asked for more input than the test types in (${d} line${d===1?"":"s"}). Does it read the same things, in the same order?`}),m||(m=!s.hidden);continue}if(S.error){l=re(S.error,a),r.push({ok:!1,label:y,msg:`Stopped with ${S.error.type}.${s.hidden&&s.why?" "+s.why:""}`}),p||(p=S);break}let E=null;if(s.expect!==void 0&&U(S.stdout)!==U(s.expect)&&(E=s.hidden?`Works for the example, but not ${(b=s.inputs)!=null&&b.length?`when the user types ${s.inputs.map(d=>`"${d}"`).join(", ")}`:"with other data"}. ${s.why||"Is something hard-coded?"}`:s.checkClass?`${s.why||"The checker tried your class with its own data."} ${pe(S.stdout,s.expect)}`:pe(S.stdout,s.expect)),!E&&s.check&&(E=s.check(Ee(S.stdout),S,a)),!E&&s.after){const d=await Y(s.after.code,{timeoutMs:6e3});(d.error||U(d.stdout)!==U(s.after.expect))&&(E=s.after.msg)}r.push({ok:!E,label:y,msg:E}),E&&!s.hidden&&(m=!0)}return Te(t,a).forEach(h=>r.push({ok:!1,label:"Rule",msg:h})),{ok:r.length>0&&r.every(h=>h.ok),items:r,coach:l,first:p}}const fe={get(t){try{return localStorage.getItem(t)}catch{return null}},set(t,a){try{localStorage.setItem(t,a)}catch{}}},Xe=new Set(["insertFromPaste","insertFromPasteAsQuotation","insertFromDrop","insertFromYank"]);function Qe({onBlocked:t,...a}){const i=x.useRef(null),[o,r]=x.useState(""),p=x.useRef(t);return p.current=t,x.useEffect(()=>{const l=i.current;let m=null;const c=(h,s)=>{var y;h.preventDefault(),h.stopPropagation(),r("Pasting is switched off in the lab. Type the code yourself: that is how your fingers learn Java."),clearTimeout(m),m=setTimeout(()=>r(""),3500),(y=p.current)==null||y.call(p,s)},j=h=>{var y;const s=(y=h.key)==null?void 0:y.toLowerCase();((h.ctrlKey||h.metaKey)&&!h.altKey&&s==="v"||h.shiftKey&&h.key==="Insert")&&c(h,"keys")},w=h=>c(h,"paste"),T=h=>c(h,"drop"),b=h=>{Xe.has(h.inputType)&&c(h,h.inputType)};return l.addEventListener("keydown",j,!0),l.addEventListener("paste",w,!0),l.addEventListener("drop",T,!0),l.addEventListener("beforeinput",b,!0),()=>{clearTimeout(m),l.removeEventListener("keydown",j,!0),l.removeEventListener("paste",w,!0),l.removeEventListener("drop",T,!0),l.removeEventListener("beforeinput",b,!0)}},[]),e.jsxs("div",{ref:i,style:{position:"relative"},"data-lab-editor":!0,children:[e.jsx(Re,{...a,allowPaste:!1}),o&&e.jsxs("div",{role:"status",style:{marginTop:8,background:n.navy,color:"#fff",padding:"8px 12px",borderRadius:8,fontSize:13,lineHeight:1.5},children:["✋ ",o]})]})}function Ze({run:t}){if(!t)return e.jsx("div",{style:{color:"#8EA0BF",fontFamily:z,fontSize:13},children:"Output appears here when you press ▶ Run."});const a=t.error;return e.jsxs(e.Fragment,{children:[t.stdout&&e.jsx("pre",{style:{margin:0,fontFamily:z,fontSize:13.5,lineHeight:1.55,whiteSpace:"pre-wrap",color:n.termText},children:t.stdout}),!t.stdout&&!a&&e.jsx("div",{style:{color:"#8EA0BF",fontFamily:z,fontSize:13},children:t.gui?"(your window is in the box below)":"(the program ran but printed nothing)"}),a&&e.jsx("pre",{style:{margin:t.stdout?"8px 0 0":0,fontFamily:z,fontSize:13,whiteSpace:"pre-wrap",color:n.termErr},children:a.type==="CompileError"?t.compileErrors.map(i=>`${t.className}.java:${i.line}: error: ${i.msg}`).join(`
`):a.type==="HarnessError"?`The lab's checker could not use your class: ${a.msg}`:t.trace||`Exception in thread "main" ${a.type}${a.line?` (line ${a.line})`:""}`})]})}function be({c:t}){return e.jsxs("div",{style:{background:I(n.red,"10"),border:`1px solid ${I(n.red,"44")}`,borderRadius:10,padding:"12px 14px"},children:[e.jsxs("div",{style:{color:n.red,fontWeight:700,fontSize:14,marginBottom:4},children:["🩺 ",t.title]}),t.src&&e.jsxs("div",{style:{fontFamily:z,fontSize:13,background:n.card,border:`1px solid ${n.border}`,borderRadius:6,padding:"4px 8px",margin:"6px 0",color:n.text},children:[e.jsxs("span",{style:{color:n.muted},children:["line ",t.line,": "]}),t.src]}),e.jsx("div",{style:{color:n.slate,fontSize:13.5,lineHeight:1.6},children:t.body}),t.tip&&e.jsxs("div",{style:{color:n.text,fontSize:13.5,marginTop:6},children:["👉 ",t.tip]})]})}const $=t=>e.jsx("div",{style:{fontFamily:P,fontSize:10.5,letterSpacing:1.2,color:n.bronze,margin:"14px 0 4px"},children:t});function et({unitId:t,index:a,count:i,part:o,starter:r,passed:p,onPass:l,onCheck:m,onPaste:c}){var le,de,ce;const j=`fh-lab-code:${t}:${a}`,[w,T]=x.useState(()=>fe.get(j)??r),b=x.useMemo(()=>(o.tests||[]).find(g=>!g.hidden)||{},[o]),[h,s]=x.useState(()=>(b.inputs||[]).join(`
`)),[y,S]=x.useState("idle"),[E,d]=x.useState(null),[u,v]=x.useState(null),[B,f]=x.useState(null),[k,O]=x.useState(0),[L,D]=x.useState(0),G=x.useRef(null),N=o.hints||[],ke=(b.inputs||[]).length>0;x.useEffect(()=>(Se(),Le(S)),[]),x.useEffect(()=>{fe.set(j,w)},[j,w]),x.useEffect(()=>{if(!o.gui)return;const g=G.current;return Me(g),()=>We(g)},[o.gui]);const se=async()=>{if(E)return;d("run"),f(null);const g=h.replace(/\r/g,"").split(`
`);for(;g.length&&g[g.length-1]==="";)g.pop();const R=await ve(w,{inputs:g,timeoutMs:o.timeoutMs||6e3,gui:o.gui});v({...R,gui:o.gui}),d(null)},je=async()=>{if(E)return;d("check");const g=await Ve(o,w);v(g.first?{...g.first,gui:o.gui}:null),f(g),d(null),m==null||m({ok:g.ok,failed:g.items.filter(R=>!R.ok).map(R=>R.label).slice(0,6)}),g.ok?p||l==null||l():(O(R=>R+1),D(R=>Math.min(N.length,Math.max(R,k))))},ie=x.useMemo(()=>u!=null&&u.error&&!B&&u.error.type!=="HarnessError"?re(u.error,w):null,[u,B]),X=(g,R="#fff",he=!1)=>({padding:"10px 18px",borderRadius:8,border:"none",background:he?n.borderStrong:g,color:R,fontWeight:700,fontSize:14,cursor:he?"not-allowed":"pointer",fontFamily:"inherit"}),_=(o.tests||[]).find(g=>!g.hidden&&g.expect!==void 0);return e.jsx("div",{style:{background:n.card,border:`1.5px solid ${p?I(n.green,"66"):n.border}`,borderRadius:14,padding:18,marginTop:18},children:e.jsxs("div",{className:"fh-ex",children:[e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"},children:[e.jsxs("span",{style:{fontFamily:P,fontSize:11,letterSpacing:1.2,fontWeight:700,color:"#fff",background:n.blue,padding:"3px 8px",borderRadius:5},children:["CODE IT",i>1?` · PROGRAM ${a+1} OF ${i}`:""]}),p&&e.jsx("span",{style:{fontSize:12,fontWeight:700,color:n.green},children:"✓ Passed"})]}),e.jsx("div",{style:{fontSize:17,fontWeight:700,color:n.text,fontFamily:z},children:o.file}),e.jsx("div",{style:{fontSize:14.5,color:n.slate,lineHeight:1.65,marginTop:6},children:o.task}),e.jsx("div",{style:{fontSize:13,color:n.muted,lineHeight:1.6,marginTop:8},children:"The // Step comments are your algorithm. Type each ✎ line yourself (the first key you type replaces the ✎ note). Pasting is switched off."}),_&&e.jsxs(e.Fragment,{children:[$(_.checkClass?`WHAT THE CHECKER SHOULD SEE: ${((le=_.label)==null?void 0:le.toUpperCase())||""}`:`EXPECTED OUTPUT${(de=b.inputs)!=null&&de.length?" (with the input in the box)":""}`),e.jsx("pre",{style:{margin:0,fontFamily:z,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,background:n.termBg,color:n.termText,borderRadius:8,padding:"10px 12px",whiteSpace:"pre-wrap",maxHeight:300,overflow:"auto"},children:U(_.expect)})]}),o.expectNote&&e.jsxs(e.Fragment,{children:[$("EXPECTED OUTPUT"),e.jsx("div",{style:{fontSize:14,color:n.slate,lineHeight:1.6,background:n.surface,border:`1px solid ${n.border}`,borderRadius:8,padding:"10px 12px"},children:o.expectNote})]}),((ce=o.images)==null?void 0:ce.length)>0&&e.jsxs(e.Fragment,{children:[$("WHAT YOUR WINDOW SHOULD LOOK LIKE"),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:o.images.map(g=>e.jsxs("figure",{style:{margin:0},children:[e.jsx("img",{src:g.src,alt:g.caption,style:{maxWidth:"100%",border:`1px solid ${n.border}`,borderRadius:8,display:"block"}}),e.jsx("figcaption",{style:{fontSize:12.5,color:n.muted,marginTop:4},children:g.caption})]},g.src))})]}),N.length>0&&e.jsxs("div",{style:{marginTop:14},children:[N.slice(0,L).map((g,R)=>e.jsxs("div",{style:{background:I(n.amber,"1A"),border:`1px solid ${I(n.amber,"66")}`,borderRadius:8,padding:"8px 12px",fontSize:13.5,color:n.text,marginBottom:6,lineHeight:1.55},children:["💡 ",e.jsxs("strong",{children:["Hint ",R+1,":"]})," ",g]},R)),L<N.length&&e.jsx("button",{onClick:()=>D(g=>g+1),disabled:k===0&&!u,style:{background:"none",border:"none",color:k===0&&!u?n.muted:n.bronze,fontWeight:700,fontSize:13,cursor:"pointer",padding:0,fontFamily:"inherit"},children:k===0&&!u?"💡 Hints unlock after your first Run or Check":`💡 I'm stuck: show hint ${L+1}`})]})]}),e.jsxs("div",{style:{minWidth:0},children:[e.jsx(Qe,{value:w,onChange:T,onRun:se,minLines:18,label:o.file,onBlocked:g=>c==null?void 0:c(g)}),ke&&e.jsxs(e.Fragment,{children:[$("INPUT FOR ▶ RUN: ONE LINE PER VALUE THE PROGRAM READS"),e.jsx("textarea",{value:h,onChange:g=>s(g.target.value),rows:Math.min(6,Math.max(3,h.split(`
`).length)),spellCheck:!1,"aria-label":"Program input, one line per value",style:{width:"100%",boxSizing:"border-box",fontFamily:z,fontSize:13.5,lineHeight:1.5,padding:"8px 10px",borderRadius:8,border:`1.5px solid ${n.borderStrong}`,background:n.codeBg,color:n.text,resize:"vertical"}})]}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:10,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("button",{onClick:se,disabled:!!E||y==="failed",style:X(n.navy,"#fff",!!E),children:E==="run"?"Running…":"▶ Run"}),e.jsx("button",{onClick:je,disabled:!!E||y==="failed",style:X(n.green,"#fff",!!E),children:E==="check"?"Checking…":"✓ Check my program"}),w!==r&&e.jsx("button",{onClick:()=>{window.confirm("Start again from the half-filled program? What you typed in this program is lost.")&&(T(r),v(null),f(null))},style:{...X("transparent",n.slate),border:`1px solid ${n.border}`,fontWeight:600},children:"↺ Reset"}),e.jsxs("span",{style:{fontSize:12,color:n.muted,marginLeft:"auto"},children:[y==="loading"&&!E&&"⏳ Starting Java (the first visit takes about 30 s)…",E&&y!=="ready"&&"⏳ Waiting for Java to start…",E&&y==="ready"&&o.gui&&"⏳ Windows take a few seconds (longer the first time)…",y==="failed"&&e.jsx("span",{style:{color:n.red},children:"Java couldn't start. Check your internet and reload."})]})]}),e.jsxs("div",{style:{marginTop:10,background:n.termBg,borderRadius:10,padding:"10px 14px",minHeight:70,maxHeight:340,overflow:"auto"},children:[e.jsx("div",{style:{fontFamily:P,fontSize:10,letterSpacing:1.4,color:"#8EA0BF",marginBottom:6},children:"OUTPUT"}),e.jsx(Ze,{run:u})]}),o.gui&&e.jsxs(e.Fragment,{children:[$("YOUR WINDOW (PRESS ▶ RUN, THEN USE IT HERE)"),e.jsx("div",{ref:G,style:{border:`1.5px solid ${n.borderStrong}`,borderRadius:10,overflow:"hidden",background:"#eee",minHeight:380,maxWidth:560}})]}),ie&&e.jsx("div",{style:{marginTop:10},children:e.jsx(be,{c:ie})}),B&&e.jsx("div",{style:{marginTop:10},children:B.ok?e.jsx("div",{style:{background:I(n.green,"14"),border:`1.5px solid ${n.green}`,borderRadius:10,padding:"12px 14px",color:n.green,fontWeight:700,fontSize:14.5},children:"🎉 Every check passed."}):e.jsxs(e.Fragment,{children:[B.coach&&e.jsx(be,{c:B.coach}),e.jsx("div",{style:{marginTop:B.coach?8:0,background:n.surface,border:`1px solid ${n.border}`,borderRadius:10,padding:"10px 14px"},children:B.items.map((g,R)=>e.jsxs("div",{style:{fontSize:13.5,color:g.ok?n.green:n.red,padding:"3px 0",lineHeight:1.55},children:[g.ok?"✓":"✗"," ",e.jsx("strong",{children:g.label}),g.msg?e.jsxs("span",{style:{color:n.slate},children:[" — ",g.msg]}):""]},R))})]})})]})]})})}let M=[],V=null,J=null;const tt=()=>{try{return localStorage.getItem("foothold_anon_id")||""}catch{return""}};function nt(t){J=t||null}function q(t,a,i={}){M.push({at:new Date().toISOString(),anonId:tt(),userId:(J==null?void 0:J.rollNo)||"",eventType:t,courseId:Ce.courseId,unitId:a,detail:JSON.stringify(i)}),M.length>=20?W():V||(V=setTimeout(W,8e3))}function at(){const t=M;return M=[],clearTimeout(V),V=null,JSON.stringify({action:"logLabEvents",token:(J==null?void 0:J.token)||"",events:t})}function W({beacon:t=!1}={}){if(!M.length||!Q){M=[];return}try{const a=at();t&&navigator.sendBeacon?navigator.sendBeacon(Q,a):fetch(Q,{method:"POST",body:a,keepalive:!0}).catch(()=>{})}catch{}}typeof window<"u"&&(window.addEventListener("pagehide",()=>W({beacon:!0})),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&W({beacon:!0})}));const ae=[{key:"aim",label:"Aim"},{key:"algorithm",label:"Algorithm"},{key:"order",label:"Test the algorithm"},{key:"code",label:"Code it"}],ot=12e4,rt=`
  .fh-lab { --pad: clamp(16px, 3.2vw, 44px); }
  .fh-ex { display: grid; grid-template-columns: minmax(260px, 5fr) minmax(0, 7fr); gap: 22px; align-items: start; }
  .fh-two { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  .fh-lab .fh-tabs::-webkit-scrollbar { display: none; }
  .fh-lab code { font-family: ui-monospace, Consolas, monospace; font-size: .92em; background: ${n.deep}; color: ${n.orange}; padding: 1px 6px; border-radius: 4px; }
  .fh-lab button:focus-visible, .fh-lab textarea:focus-visible { outline: 2px solid ${n.amber}; outline-offset: 2px; }
  @media (max-width: 920px) { .fh-ex, .fh-two { grid-template-columns: 1fr; } }
`,oe={get(t){try{return JSON.parse(localStorage.getItem(t)||"null")}catch{return null}},set(t,a){try{localStorage.setItem(t,JSON.stringify(a))}catch{}}};function st(t,a,i){const o=x.useRef(Date.now()),r=x.useRef(Date.now()),p=x.useRef(i);p.current=i,x.useEffect(()=>{const l=()=>{r.current=Date.now()},m=()=>{const b=Date.now(),h=document.visibilityState==="visible"&&b-r.current<ot,s=(b-o.current)/1e3;return o.current=b,h?s:0};let c=0;const j=setInterval(()=>{c+=m()},5e3),w=()=>{var b;c+=m(),c>=1&&(q("lab_tab_time",t,{tab:a,seconds:Math.round(c)}),(b=p.current)==null||b.call(p,a,Math.round(c))),c=0},T=()=>{document.visibilityState==="hidden"?(w(),W({beacon:!0})):(o.current=Date.now(),r.current=Date.now())};return["keydown","pointerdown","scroll","input"].forEach(b=>window.addEventListener(b,l,!0)),document.addEventListener("visibilitychange",T),o.current=Date.now(),r.current=Date.now(),()=>{clearInterval(j),w(),["keydown","pointerdown","scroll","input"].forEach(b=>window.removeEventListener(b,l,!0)),document.removeEventListener("visibilitychange",T)}},[t,a])}function it(){return e.jsxs("svg",{width:"30",height:"30",viewBox:"0 0 30 30","aria-hidden":!0,children:[e.jsx("rect",{x:"1",y:"19",width:"9",height:"9",rx:"2.5",fill:n.navy}),e.jsx("rect",{x:"10.5",y:"10",width:"9",height:"9",rx:"2.5",fill:n.navy}),e.jsx("rect",{x:"20",y:"1",width:"9",height:"9",rx:"2.5",fill:n.amber})]})}const H=({children:t})=>e.jsx("div",{style:{fontFamily:P,fontSize:11,letterSpacing:1.6,color:n.bronze,marginBottom:4},children:t}),K=({children:t})=>e.jsx("h2",{style:{fontSize:"clamp(22px, 2.4vw, 30px)",color:n.text,margin:"0 0 14px",fontWeight:700,letterSpacing:-.3},children:t});function ct({unitId:t,student:a,challengeProgress:i=[],onUnitComplete:o}){const r=Pe[t],p=Ne[t]||[],l=`fh-lab:${t}`,[m,c]=x.useState(()=>({orderSolved:!1,orderTries:0,passed:[],checks:0,pastes:0,seconds:{},completeLogged:!1,...oe.get(l)||{}})),[j,w]=x.useState(()=>{var d;return(d=oe.get(l))!=null&&d.orderSolved?3:0}),T=i.includes(t),b=d=>c(u=>{const v=d(u);return oe.set(l,v),v});x.useEffect(()=>{nt(a)},[a]),x.useEffect(()=>{q("lab_open",t,{saved:T})},[t]),st(t,ae[j].key,(d,u)=>b(v=>({...v,seconds:{...v.seconds,[d]:(v.seconds[d]||0)+u}})));const h=r.parts,s=h.every((d,u)=>m.passed[u]);x.useEffect(()=>{s&&!m.completeLogged&&(q("lab_complete",t,{orderTries:m.orderTries,checks:m.checks,pastes:m.pastes,seconds:m.seconds}),W(),b(d=>({...d,completeLogged:!0})))},[s]);const y=d=>{d===3&&!m.orderSolved||(w(d),window.scrollTo({top:0}))},S=d=>d===3&&!m.orderSolved,E=d=>d===2?m.orderSolved:d===3?s:!1;return e.jsxs("div",{className:"fh-lab",style:{background:n.bg,minHeight:"100vh",fontFamily:Fe,color:n.text,paddingBottom:60},children:[e.jsx("style",{children:rt}),e.jsxs("div",{style:{position:"sticky",top:0,zIndex:50,background:"rgba(255,255,255,.96)",backdropFilter:"blur(6px)",borderBottom:`1px solid ${n.border}`},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,padding:"10px var(--pad) 10px calc(var(--pad) + 44px)"},children:[e.jsx(it,{}),e.jsxs("div",{style:{minWidth:0},children:[e.jsxs("div",{style:{fontFamily:P,fontSize:11,letterSpacing:1.4,color:n.bronze},children:["LAB › EXPERIMENT ",r.n]}),e.jsx("div",{style:{fontSize:17,fontWeight:700,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:r.title})]}),e.jsxs("div",{style:{marginLeft:"auto",textAlign:"right",fontSize:12.5,color:n.slate,whiteSpace:"nowrap"},children:[e.jsx("strong",{style:{color:n.text},children:m.passed.filter(Boolean).length})," / ",h.length," program",h.length>1?"s":""," passed"]})]}),e.jsx("div",{className:"fh-tabs",style:{display:"flex",gap:6,overflowX:"auto",padding:"8px var(--pad)",scrollbarWidth:"none"},children:ae.map((d,u)=>{const v=u===j;return e.jsxs("button",{disabled:S(u),onClick:()=>y(u),title:S(u)?"Opens when the steps are in the right order (Test the algorithm)":void 0,style:{flex:"0 0 auto",padding:"8px 14px",borderRadius:999,border:`1.5px solid ${v?n.navy:n.border}`,background:v?n.navy:n.card,color:v?"#fff":n.slate,fontSize:13,fontWeight:v?700:500,cursor:S(u)?"not-allowed":"pointer",opacity:S(u)?.5:1,fontFamily:"inherit",whiteSpace:"nowrap"},children:[S(u)&&e.jsx("span",{style:{marginRight:4},children:"🔒"}),E(u)&&e.jsx("span",{style:{color:v?"#9BE3BC":n.green,marginRight:4},children:"✓"}),e.jsx("span",{style:{opacity:.6,marginRight:4},children:u+1}),d.label]},d.key)})})]}),e.jsxs("div",{style:{padding:"26px var(--pad) 0"},children:[j===0&&e.jsxs("div",{style:{maxWidth:"80ch"},children:[e.jsxs(H,{children:["EXPERIMENT ",r.n," · AIM"]}),e.jsx(K,{children:r.title}),e.jsxs("div",{style:{background:n.card,border:`1px solid ${n.border}`,borderLeft:`4px solid ${n.blue}`,borderRadius:10,padding:"14px 18px",fontSize:16,lineHeight:1.7,color:n.text},children:[e.jsx("strong",{children:"Aim: "}),r.aim]}),e.jsx(H,{children:e.jsx("span",{style:{display:"block",marginTop:22},children:"THE IDEA"})}),e.jsx("ul",{style:{margin:"6px 0 0",paddingLeft:20,color:n.slate,fontSize:15.5,lineHeight:1.75},children:r.idea.map((d,u)=>e.jsx("li",{style:{marginBottom:6},children:d},u))})]}),j===1&&e.jsxs("div",{style:{maxWidth:"86ch"},children:[e.jsxs(H,{children:["EXPERIMENT ",r.n," · ALGORITHM"]}),e.jsx(K,{children:"The steps"}),e.jsx("ol",{style:{listStyle:"none",padding:0,margin:0,display:"flex",flexDirection:"column",gap:8},children:r.steps.map((d,u)=>e.jsxs("li",{style:{display:"flex",gap:12,background:n.card,border:`1px solid ${n.border}`,borderRadius:10,padding:"10px 14px",fontSize:15,lineHeight:1.6,color:n.text},children:[e.jsxs("strong",{style:{fontFamily:P,color:n.bronze,minWidth:54},children:["Step ",u+1]}),e.jsx("span",{children:d})]},u))}),e.jsx("div",{style:{marginTop:14,fontSize:14,color:n.muted},children:"Next: the same steps, jumbled. Put them back in order to open the Code it tab."})]}),j===2&&e.jsxs(e.Fragment,{children:[e.jsxs(H,{children:["EXPERIMENT ",r.n," · TEST THE ALGORITHM"]}),e.jsx(K,{children:"Put the steps in order"}),e.jsx(Je,{unitId:t,steps:r.steps,anyOrder:r.anyOrder,solved:m.orderSolved,onTry:({ok:d,good:u})=>{const v=m.orderTries+1;q("lab_order_try",t,{tries:v,ok:d,rightFromStart:u}),d&&q("lab_order_solved",t,{tries:v}),b(B=>({...B,orderTries:v,orderSolved:B.orderSolved||d}))}}),m.orderSolved&&e.jsx("button",{onClick:()=>y(3),style:{marginTop:18,padding:"11px 20px",borderRadius:9,border:"none",background:n.navy,color:"#fff",fontWeight:700,fontSize:14.5,cursor:"pointer",fontFamily:"inherit"},children:"Continue → Code it"})]}),j===3&&e.jsxs(e.Fragment,{children:[e.jsxs(H,{children:["EXPERIMENT ",r.n," · CODE IT"]}),e.jsx(K,{children:"Type the program"}),h.map((d,u)=>e.jsx(et,{unitId:t,index:u,count:h.length,part:d,starter:p[u]||"",passed:!!m.passed[u],onPass:()=>b(v=>{const B=[...v.passed];return B[u]=!0,{...v,passed:B}}),onCheck:({ok:v,failed:B})=>{q("lab_code_check",t,{program:u+1,ok:v,failed:B,check:m.checks+1}),b(f=>({...f,checks:f.checks+1}))},onPaste:v=>{q("lab_paste_blocked",t,{program:u+1,via:v}),b(B=>({...B,pastes:B.pastes+1}))}},u)),s&&e.jsxs("div",{style:{marginTop:22,background:`linear-gradient(135deg, ${I(n.amber,"22")}, ${I(n.green,"18")})`,border:`1.5px solid ${n.amber}`,borderRadius:14,padding:"20px 22px",maxWidth:820},children:[e.jsxs("div",{style:{fontWeight:700,fontSize:19,marginBottom:6},children:["🧪 Experiment ",r.n," complete"]}),e.jsx("div",{style:{fontSize:14.5,color:n.slate,lineHeight:1.65,marginBottom:14},children:"You put the algorithm in order and typed the program yourself. Write the Result in your record: Thus the program was written, executed and the output was verified."}),T?e.jsx("div",{style:{fontWeight:700,color:n.green},children:"✓ Already in your lab record."}):e.jsx("button",{onClick:()=>o==null?void 0:o({lab:!0,orderTries:m.orderTries,checks:m.checks}),style:{padding:"11px 20px",borderRadius:9,border:"none",background:n.green,color:"#fff",fontWeight:700,fontSize:14.5,cursor:"pointer",fontFamily:"inherit"},children:"Save to my lab record ✓"})]})]}),j<2&&e.jsxs("button",{onClick:()=>y(j+1),style:{marginTop:24,padding:"11px 20px",borderRadius:9,border:"none",background:n.navy,color:"#fff",fontWeight:700,fontSize:14.5,cursor:"pointer",fontFamily:"inherit"},children:["Continue → ",ae[j+1].label]})]})]})}export{ct as L};
