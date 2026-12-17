import{r as k,j as e,u as ye,T as Be,C as Le,G as ee}from"./index-I19aSFRo.js";import{T as t,M as P,t as I,w as xe,r as Y,c as ie,n as U,d as ue,p as Re,s as Fe,m as Oe,o as Ie,C as z,a as we,F as De}from"./grade-CEM76cGD.js";const Ae="/course_java/assets/output_shot9a-DvwjA5hY.png",Pe="/course_java/assets/output_shot9b-BfbovyMY.png",Ne="/course_java/assets/output_shot10a-r59tJY_R.png",ze="/course_java/assets/output_shot10b-DaE5xwXq.png",F=(...n)=>n.join(`
`),E=(n,a)=>({re:n,msg:a}),me=["1. Push 2. Pop 3. Display 4. Exit","Enter your choice: "];function ge(n){const a=[];for(const[i,o,r]of n)a.push(me[0],me[1]+i),o!==void 0&&a.push("Enter the element: "+o),r&&a.push(r);return a.join(`
`)}const ve=`class Student implements java.io.Serializable {
    private static final long serialVersionUID = 1L;
    private int rollNo;
    private String name;
    private String department;
    private double cgpa;
    Student(int r, String n, String d, double c) { rollNo = r; name = n; department = d; cgpa = c; }
    public String toString() { return rollNo + " | " + name + " | " + department + " | " + cgpa; }
}`,te=(n,a,i,o)=>({code:`${ve}
public class FhWrite {
    public static void main(String[] a) throws Exception {
        java.io.File f = new java.io.File("student.dat");
        f.delete();
        try (java.io.ObjectOutputStream o = new java.io.ObjectOutputStream(new java.io.FileOutputStream(f))) {
            o.writeObject(new Student(${n}, "${a}", "${i}", ${o}));
        }
    }
}`}),ne=n=>({code:`${ve}
public class FhRead {
    public static void main(String[] a) throws Exception {
        try (java.io.ObjectInputStream i = new java.io.ObjectInputStream(new java.io.FileInputStream("student.dat"))) {
            System.out.println(i.readObject());
        }
    }
}`,expect:n,msg:"The output looks right, but student.dat does not hold this student. Did you write the object s to the file with writeObject?"}),ae={code:'public class FhClear { public static void main(String[] a) { new java.io.File("student.dat").delete(); } }'},qe={LabExp1:{n:1,title:"Decimal to Fraction",aim:"To write a Java program that converts a floating point (decimal) number into its fractional form.",idea:["A decimal with n digits after the point is a fraction over 10 to the power n: 3.125 = 3125/1000.","Dividing the top and the bottom by their greatest common divisor (GCD) gives the lowest terms: 3125/1000 = 25/8.","Euclid's rule finds the GCD: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.","The number is read as text into a BigDecimal, because a double cannot hold values such as 0.1 exactly."],steps:["Ask for a decimal number and read it as text (a String), for example 3.125.","If the text is q, stop the program.","Make a BigDecimal from the text. Its scale n is the number of digits after the point (3.125 has n = 3).","Numerator = the number with the point moved n places to the right (3125). Denominator = 10 to the power n (1000).","Find g, the GCD of the numerator (without its sign) and the denominator, with Euclid's rule: gcd(a, 0) = a, otherwise gcd(a, b) = gcd(b, a % b).","Divide the numerator and the denominator by g, and print the fraction: 3.125 = 25/8.","If the numerator (without its sign) is bigger than the denominator, and the denominator is not 1, also print it as a mixed fraction: whole part = numerator / denominator, remainder = numerator % denominator (3 1/8).","Go back to Step 1. (If the text is not a number, print Invalid number, try again. and go back to Step 1.)"],parts:[{file:"FractionConverter.java",task:"Type the missing lines. Each ✎ line says which step it belongs to.",tests:[{inputs:["0.75","3.125","-2.5","0.333","abc","q"],expect:F("Enter a decimal number (q to quit): 0.75","0.75 = 3/4","Enter a decimal number (q to quit): 3.125","3.125 = 25/8","Mixed fraction = 3 1/8","Enter a decimal number (q to quit): -2.5","-2.5 = -5/2","Mixed fraction = -2 1/2","Enter a decimal number (q to quit): 0.333","0.333 = 333/1000","Enter a decimal number (q to quit): abc","Invalid number, try again.","Enter a decimal number (q to quit): q")},{hidden:!0,inputs:["2.5","0.04","7","Q"],expect:F("Enter a decimal number (q to quit): 2.5","2.5 = 5/2","Mixed fraction = 2 1/2","Enter a decimal number (q to quit): 0.04","0.04 = 1/25","Enter a decimal number (q to quit): 7","7 = 7/1","Enter a decimal number (q to quit): Q"),why:"A whole number such as 7 has n = 0, so its denominator is 1 and no mixed fraction is printed. Capital Q must stop too."}],requires:[E(/new\s+BigDecimal\s*\(/,"Step 3: read the number into a BigDecimal."),E(/return\s+gcd\s*\(/,"Step 5: gcd should call itself (Euclid's rule).")],hints:["value.scale() is the number of digits after the point; value.movePointRight(n) moves the point n places.","Math.pow(10, n) gives a double: cast it with (long) to use it as the denominator.","Use Math.abs(numerator) inside gcd, so -2.5 works too."]}]},LabExp2:{n:2,title:"Stack: Push and Pop",aim:"To implement the stack operations push and pop in Java.",idea:["A stack is Last In, First Out (LIFO): the element put in last is the first one taken out, like a pile of plates.","Here the stack is an array of fixed size and an int top, the index of the top element. top = -1 means the stack is empty.","Pushing onto a full stack is an overflow; popping from an empty stack is an underflow. Both are checked."],steps:["Make an int array data of size 5 (the capacity) and set top = -1: the stack is empty.","Show the menu 1. Push 2. Pop 3. Display 4. Exit, and read the choice.","Push: if top = capacity - 1, print Stack Overflow. Otherwise add 1 to top and store the value at data[top].","Pop: if top = -1, print Stack Underflow. Otherwise print data[top] and then subtract 1 from top.","Display: print data[top], data[top - 1], ... down to data[0], so the top comes first.","Repeat from Step 2 until the choice is 4 (Exit)."],anyOrder:[[3,4,5]],parts:[{file:"StackDemo.java",task:"Type the missing lines. The program is a menu: the input box below holds the choices it reads, one per line.",tests:[{inputs:["1","10","1","20","1","30","3","2","3","2","2","2","3","4"],expect:ge([[1,10,"10 pushed into the stack"],[1,20,"20 pushed into the stack"],[1,30,"30 pushed into the stack"],[3,void 0,"Stack (top to bottom): 30 20 10"],[2,void 0,"30 popped from the stack"],[3,void 0,"Stack (top to bottom): 20 10"],[2,void 0,"20 popped from the stack"],[2,void 0,"10 popped from the stack"],[2,void 0,"Stack Underflow! The stack is empty"],[3,void 0,"Stack is empty"],[4,void 0,"Exiting"]])},{hidden:!0,inputs:["1","1","1","2","1","3","1","4","1","5","1","6","3","9","4"],expect:ge([[1,1,"1 pushed into the stack"],[1,2,"2 pushed into the stack"],[1,3,"3 pushed into the stack"],[1,4,"4 pushed into the stack"],[1,5,"5 pushed into the stack"],[1,6,"Stack Overflow! Cannot push 6"],[3,void 0,"Stack (top to bottom): 5 4 3 2 1"],[9,void 0,"Invalid choice"],[4,void 0,"Exiting"]]),why:"A sixth push into a stack of 5 must say Stack Overflow, and the stack must not change."}],requires:[E(/data\s*\[\s*top\s*\]\s*=/,"Step 3: push stores the value at data[top].")],hints:["Full means top is the last index: data.length - 1.","Push moves top up first, then stores. Pop prints data[top] first, then moves top down.","Display counts down: for (int i = top; i >= 0; i--)."]}]},LabExp3:{n:3,title:"IntegerList: sort, max, min, sum, avg",aim:"To implement an IntegerList class in Java with the methods sort(), max(), min(), sum() and avg().",idea:["The class IntegerList keeps its numbers in an ArrayList<Integer> and offers methods that work on them.","sort() uses bubble sort: compare neighbours and swap them when they are in the wrong order; after n - 1 passes the list is sorted.","avg() casts the sum to double before dividing, so 39.5 does not become 39."],steps:["Make an empty IntegerList (it keeps the numbers in an ArrayList<Integer>).","Read n, then read n integers and add each one to the list with add().","Print the list as it was typed.","Sort the list with bubble sort (for n - 1 passes, compare each element with the next one and swap them if the first is bigger), then print it again.","Find the largest and the smallest: start with the first element, walk through the list and keep any bigger (or smaller) one. Print both.","Add up all the elements for the sum; the average is (double) sum / the number of elements. Print both, the average with 2 decimals."],parts:[{file:"IntegerListDemo.java",task:"Type the missing lines. The input box holds n on the first line and the numbers on the second.",tests:[{inputs:["6","45 12 78 34 9 56"],expect:F("Enter the number of elements: 6","Enter 6 integers: 45 12 78 34 9 56","Original list: [45, 12, 78, 34, 9, 56]","Sorted list: [9, 12, 34, 45, 56, 78]","Maximum: 78","Minimum: 9","Sum: 234","Average: 39.00")},{hidden:!0,inputs:["4","-3 10 0 7"],expect:F("Enter the number of elements: 4","Enter 4 integers: -3 10 0 7","Original list: [-3, 10, 0, 7]","Sorted list: [-3, 0, 7, 10]","Maximum: 10","Minimum: -3","Sum: 14","Average: 3.50"),why:"Check negative numbers: max and min must start from the first element, not from 0."}],forbids:[E(/Collections\s*\.\s*sort|\.sort\s*\(\s*null|Arrays\s*\.\s*sort/,"Step 4 asks for bubble sort, written yourself: no Collections.sort or Arrays.sort.")],hints:["list.get(j) reads element j; list.set(j, v) changes it.","A swap needs three lines and a temp variable.","(double) sum() / list.size() keeps the decimals."]}]},LabExp4:{n:4,title:"Cricket Player: toString and equals",aim:"To create a CricketPlayer class with the properties name, age, total runs, total boundaries and team name, and to override the toString() and equals() methods.",idea:["Every class comes from Object, which already has toString() and equals().","Object's toString() prints the class name and a hash code (CricketPlayer@1b6d3586). Overriding it prints the player in words.","Object's equals() is the same as ==: it is true only for the very same object. Overriding it compares the data.","Whenever equals() is overridden, hashCode() must be too, so that equal objects give equal hash codes."],steps:["Give CricketPlayer five private fields (name, age, totalRuns, totalBoundaries, teamName) and a constructor that copies its parameters into them.","Override toString() so it returns all five values in one readable line.","Override equals(Object obj). First: if obj is this very object, return true.","Next: if obj is null, or of a different class, return false.","Otherwise cast obj to CricketPlayer and return true only if every field matches (numbers with ==, Strings with equals()).","Override hashCode() with Objects.hash() on the same five fields.","In main, make p1 and p2 with the same data and p3 with different data. Print all three, then print p1 == p2, p1.equals(p2) and p1.equals(p3)."],anyOrder:[[2,6]],parts:[{file:"CricketPlayerDemo.java",task:"Type the missing lines, then compare == with equals() in the output.",tests:[{expect:F("Player 1: Arjun Kumar, Age 27, Runs 5420, Boundaries 610, Team Chennai Kings","Player 2: Arjun Kumar, Age 27, Runs 5420, Boundaries 610, Team Chennai Kings","Player 3: Vikram Rao, Age 31, Runs 7815, Boundaries 842, Team Mumbai Stars","p1 == p2: false","p1.equals(p2): true","p1.equals(p3): false","Same hash code: true")},{hidden:!0,label:"Hidden test: other players",why:"The checker made its own players: same data, a different team, a different age, null and a String.",checkClass:`public static void main(String[] args) {
        CricketPlayer a = new CricketPlayer("Meena", 22, 100, 9, "Kovai");
        CricketPlayer b = new CricketPlayer("Meena", 22, 100, 9, "Kovai");
        CricketPlayer c = new CricketPlayer("Meena", 22, 100, 9, "Salem");
        CricketPlayer d = new CricketPlayer("Meena", 23, 100, 9, "Kovai");
        System.out.println(a);
        System.out.println(a.equals(b) + " " + a.equals(c) + " " + a.equals(d) + " " + a.equals(null) + " " + a.equals("Meena") + " " + (a.hashCode() == b.hashCode()));
    }`,expect:F("Meena, Age 22, Runs 100, Boundaries 9, Team Kovai","true false false false false true")}],requires:[E(/public\s+boolean\s+equals\s*\(\s*Object\s+\w+\s*\)/,"Step 3: equals must take an Object: public boolean equals(Object obj). With any other parameter it does not override."),E(/public\s+int\s+hashCode\s*\(\s*\)/,"Step 6: override hashCode() too.")],hints:["Strings are compared with equals(), numbers with ==.","getClass() != obj.getClass() is true when obj is of another class.","The cast (CricketPlayer) obj lets you read other.age and the other fields."]}]},LabExp5:{n:5,title:"Two Threads: Thread and Runnable",aim:"To create one thread using the Thread class that prints the numbers from 1 to 100, and another thread using the Runnable interface that prints the numbers from 100 to 1.",idea:["A thread is a separate path of execution inside one program.","Way 1: extend Thread and override run(). Way 2: implement Runnable and hand the object to new Thread(...).","start() makes the new thread, which then calls run(). Calling run() yourself is just a normal method call: no new thread.","join() makes main wait until a thread has finished. Which thread prints first is up to the scheduler, so the order of the two counts can change from run to run."],steps:["Write a class IncreasingThread that extends Thread; its run() prints the numbers 1 to 100.","Write a class DecreasingTask that implements Runnable; its run() prints the numbers 100 down to 1.","In main, make t1 = new IncreasingThread() and t2 = new Thread(new DecreasingTask()): a Runnable needs a Thread to run it.","Start both threads with start().","Call t1.join() and t2.join(): main waits here until both threads have finished.","Print Both threads have finished."],anyOrder:[[1,2]],parts:[{file:"ThreadDemo.java",task:"Type the missing lines. The output has 201 lines; the two counts may come in either order, or mixed.",expectNote:"100 lines Thread class: 1 ... Thread class: 100, and 100 lines Runnable class: 100 ... Runnable class: 1 (the two may mix), then Both threads have finished. as the last line.",timeoutMs:1e4,tests:[{label:"Both threads",check:n=>{const a=n.replace(/\r/g,"").split(`
`).map(r=>r.trimEnd()).filter(Boolean),i=a.filter(r=>r.startsWith("Thread class: ")),o=a.filter(r=>r.startsWith("Runnable class: "));return!i.length&&!o.length?"No numbers came out. Did you start both threads with start(), and wait for them with join()?":i.length!==100||i.some((r,u)=>r!==`Thread class: ${u+1}`)?"The Thread class lines should count 1, 2, 3 ... 100, in order, 100 lines.":o.length!==100||o.some((r,u)=>r!==`Runnable class: ${100-u}`)?"The Runnable class lines should count 100, 99, 98 ... 1, in order, 100 lines.":a[a.length-1]!=="Both threads have finished."?"The last line should be Both threads have finished. Does main wait for both threads with join() first?":a.length!==201?`Expected 201 lines in all, got ${a.length}.`:null}}],requires:[E(/extends\s+Thread\b/,"Step 1: one class extends Thread."),E(/implements\s+Runnable\b/,"Step 2: one class implements Runnable."),E(/\.start\s*\(\s*\)/,"Step 4: start the threads with start()."),E(/\.join\s*\(\s*\)/,"Step 5: wait for the threads with join().")],forbids:[E(/\b\w+\s*\.\s*run\s*\(\s*\)\s*;/,"Call start(), not run(): run() would not start a new thread.")],hints:["new Thread(new DecreasingTask()) wraps the Runnable in a Thread.","start() first for both threads, then join() for both."]}]},LabExp6:{n:6,title:"Student to File and Back",aim:"To create a Student class and store its object in a file, and to write another Java program that reads the object back from the file and displays its properties.",idea:["Serialization turns an object into a stream of bytes, so it can be saved in a file. Deserialization turns the bytes back into an object.","A class whose objects are saved must implement java.io.Serializable. It has no methods: it only marks the class as allowed.","ObjectOutputStream.writeObject() writes the object; ObjectInputStream.readObject() reads it back as an Object, which is cast to Student.","serialVersionUID is the class's version number. Both programs must use the same Student class, or Java refuses to read the file.","Here the file lives in your browser, and stays there between runs, just as a file stays on a lab computer's disk."],steps:["Write the class Student (roll number, name, department, CGPA) that implements Serializable, with a display() method that prints the four values.","WriteStudent: read the roll number, name, department and CGPA, and make a Student object from them.",'WriteStudent: open an ObjectOutputStream on a new FileOutputStream("student.dat") and save the object with writeObject().',"Run WriteStudent. The file student.dat now holds the object.",'ReadStudent (a second program): open an ObjectInputStream on a FileInputStream("student.dat") and read the object back with readObject().',"ReadStudent: cast what readObject() returns to Student, then call display()."],parts:[{file:"WriteStudent.java",task:"Program 1 of 2. Type the missing lines, run it, and it stores the student in student.dat.",tests:[{setup:ae,inputs:["101","Priya Sharma","CSE","8.75"],expect:F("Enter roll number: 101","Enter name: Priya Sharma","Enter department: CSE","Enter CGPA: 8.75","Student object stored in student.dat"),after:ne("101 | Priya Sharma | CSE | 8.75")},{hidden:!0,setup:ae,inputs:["202","Kavin Raj","ECE","9.1"],expect:F("Enter roll number: 202","Enter name: Kavin Raj","Enter department: ECE","Enter CGPA: 9.1","Student object stored in student.dat"),after:ne("202 | Kavin Raj | ECE | 9.1"),why:"Store what the user typed, not fixed values."},{hidden:!0,label:"Example student saved",setup:ae,inputs:["101","Priya Sharma","CSE","8.75"],after:ne("101 | Priya Sharma | CSE | 8.75")}],requires:[E(/implements\s+Serializable/,"Step 1: Student must implement Serializable."),E(/\.writeObject\s*\(/,"Step 3: save the object with writeObject().")],hints:["After nextInt(), call sc.nextLine() once to read away the Enter; then nextLine() reads the whole name.",'new ObjectOutputStream(new FileOutputStream("student.dat")) opens the file for objects.']},{file:"ReadStudent.java",task:"Program 2 of 2. It reads student.dat, which program 1 wrote, and displays the student. Run program 1 first.",tests:[{setup:te(101,"Priya Sharma","CSE",8.75),expect:F("Student object read from student.dat","Roll No: 101","Name: Priya Sharma","Department: CSE","CGPA: 8.75")},{hidden:!0,setup:te(303,"Divya N","MECH",7.4),expect:F("Student object read from student.dat","Roll No: 303","Name: Divya N","Department: MECH","CGPA: 7.4"),why:"The checker put a different student in student.dat: show what the file holds."},{hidden:!0,label:"Example student read",setup:te(101,"Priya Sharma","CSE",8.75),expect:F("Student object read from student.dat","Roll No: 101","Name: Priya Sharma","Department: CSE","CGPA: 8.75")}],requires:[E(/\.readObject\s*\(/,"Step 5: read the object back with readObject().")],hints:["readObject() returns an Object: cast it with (Student).","If you see FileNotFoundException, run program 1 first."]}]},LabExp7:{n:7,title:"Thread Synchronisation",aim:"To write a Java program to implement synchronisation in a thread.",idea:["When two threads change the same variable at the same time, updates can be lost. This is a race condition.","count++ is really three steps: read count, add 1, write it back. If the other thread runs between the read and the write, its update is overwritten.","A synchronized method locks the object: while one thread runs it, any other thread that calls a synchronized method on the same object waits.","Here two threads each add 1 to a shared counter 10000 times. Thread.yield() between the read and the write lets the other thread in, so the race is easy to see."],steps:["Write an abstract class Counter with an int count = 0 and an abstract method increment().","UnsafeCounter: increment() copies count into temp, calls Thread.yield(), then sets count = temp + 1. It is NOT synchronized.","SafeCounter: the same three lines, but the method is declared synchronized.","runTwoThreads(counter): make one Runnable that calls counter.increment() 10000 times, start two threads with it, join() both, and return counter.count.","Print the expected count 20000, then the final count of an UnsafeCounter and of a SafeCounter."],anyOrder:[[2,3]],parts:[{file:"SynchronizationDemo.java",task:"Type the missing lines, then compare the two counts. Without synchronisation the count is less than 20000, and it can change from run to run.",expectNote:"Expected final count: 20000, then Without synchronisation: (a number below 20000), then With synchronized method: 20000.",timeoutMs:15e3,tests:[{label:"Counts",check:n=>{const a=n.replace(/\r/g,"").split(`
`).map(o=>o.trimEnd()).filter(Boolean);if(a[0]!=="Expected final count: 20000")return"Line 1 should be Expected final count: 20000";const i=(a[1]||"").match(/^Without synchronisation: (\d+)$/);return i?+i[1]>2e4?"Two threads of 10000 increments cannot give more than 20000. Check the loop.":+i[1]<1e4?`Without synchronisation gave ${i[1]}. Is each thread calling increment() 10000 times?`:a[2]!=="With synchronized method: 20000"?`Line 3 should be With synchronized method: 20000, but it is ${a[2]||"(missing)"}. Is the SafeCounter's increment() synchronized?`:null:"Line 2 should be Without synchronisation: and the count."}}],requires:[E(/synchronized\s+void\s+increment/,"Step 3: SafeCounter's increment() must be synchronized."),E(/Thread\s*\.\s*yield\s*\(\s*\)[\s\S]*Thread\s*\.\s*yield\s*\(\s*\)/,"Steps 2 and 3: both increment() methods call Thread.yield() between the read and the write."),E(/\.join\s*\(\s*\)/,"Step 4: wait for both threads with join() before reading the count.")],hints:["The unsafe and the safe increment() have the same three lines. Only the word synchronized differs.","Return counter.count only after both join() calls."]}]},LabExp8:{n:8,title:"Shallow and Deep Cloning",aim:"To write a Java program to perform shallow and deep cloning of objects.",idea:["Cloning makes a copy of an object. A class must implement Cloneable to use Object's clone(); otherwise clone() throws CloneNotSupportedException.","A shallow copy (what super.clone() does) copies each field. A field that refers to another object is copied as a reference, so the original and the copy share that inner object.","A deep copy also clones the inner objects, so the copy is fully independent: changing one does not change the other."],steps:["Write the class Address (city, pincode) that implements Cloneable and overrides clone() to return super.clone().","Write the class Employee (id, name, address) that implements Cloneable.","shallowClone(): return (Employee) super.clone(). The copy gets the same Address object as the original.","deepClone(): copy = (Employee) super.clone(); then copy.address = (Address) address.clone(), so the copy gets its own Address. Return copy.","In main, make the original Employee and its shallow and deep copies, and print all three.","Change the original's name and city, then print all three again: the shallow copy shows the new city, the deep copy keeps the old one."],parts:[{file:"CloneDemo.java",task:"Type the missing lines, then read the second block of output: which copy changed with the original?",tests:[{expect:F("Before modification","Original: Employee [id=101, name=Ravi, address=Trichy - 620015]","Shallow: Employee [id=101, name=Ravi, address=Trichy - 620015]","Deep: Employee [id=101, name=Ravi, address=Trichy - 620015]","After modifying the original","Original: Employee [id=101, name=Kumar, address=Chennai - 620015]","Shallow: Employee [id=101, name=Ravi, address=Chennai - 620015]","Deep: Employee [id=101, name=Ravi, address=Trichy - 620015]")},{hidden:!0,label:"Hidden test: shared or own Address",why:"The checker cloned its own employee and looked at the Address objects.",checkClass:`public static void main(String[] args) throws Exception {
        Employee e = new Employee(7, "Asha", new Address("Madurai", "625001"));
        Employee s = e.shallowClone();
        Employee d = e.deepClone();
        System.out.println((s != e) + " " + (s.address == e.address) + " " + (d != e) + " " + (d.address != e.address) + " " + d.address.city);
    }`,expect:"true true true true Madurai"}],requires:[E(/super\s*\.\s*clone\s*\(\s*\)/,"Steps 1, 3 and 4 use super.clone()."),E(/address\s*\.\s*clone\s*\(\s*\)/,"Step 4: the deep copy clones the address too.")],hints:["clone() returns an Object: cast it, (Employee) super.clone().","The deep copy is the shallow copy plus one more line: its own clone of the address."]}]},LabExp9:{n:9,title:"Currency Converter (GUI)",aim:"To write a GUI based Java program to convert an amount from one currency to another.",idea:["Swing builds windows from components: a JTextField for the amount, two JComboBox lists for the currencies, a JButton and a JLabel for the result.","Layout managers place them: GridLayout makes a grid of equal cells, BorderLayout puts parts at CENTER, NORTH, SOUTH and so on.","Clicking the button makes an ActionEvent. The object registered with addActionListener() handles it in actionPerformed().","Rupees are the base: result = amount x (value of 1 from-currency in INR) / (value of 1 to-currency in INR). The rates are fixed sample values, not live rates."],steps:["Make a class CurrencyConverter that extends JPanel and implements ActionListener, with a text field for the amount, two combo boxes (from and to), a Convert button and a result label.","In the constructor, lay them out: a 4 x 2 GridLayout form in the CENTER and the result label at the SOUTH (BorderLayout). Register the panel with the button: addActionListener(this).","In actionPerformed(), read the amount from the text field with Double.parseDouble().","Convert through rupees: result = amount x rate of the from currency / rate of the to currency.","Show the result in the label in green, for example 100.00 USD = 8350.00 INR. If the amount is not a number, show Please enter a valid amount in red.","In main(), make a JFrame, add the panel, pack() the frame and make it visible."],parts:[{file:"CurrencyConverter.java",gui:!0,task:"Type the missing lines and press Run: your window opens below. Try it, then Check: the checker types amounts into your panel and clicks Convert.",images:[{src:Ae,caption:"(a) The window when it opens"},{src:Pe,caption:"(b) Amount 100, from USD to INR, after Convert"}],timeoutMs:2e4,tests:[{label:"Convert 100 USD to INR, then a wrong amount",checkClass:`static String colour(java.awt.Color c) {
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
    }`,expect:F("500.00 INR = 5.54 EUR","2.00 GBP = 376.43 JPY","12.50 AED = 3.40 USD")}],requires:[E(/addActionListener\s*\(\s*this\s*\)/,"Step 2: register the panel with the button: addActionListener(this)."),E(/new\s+JFrame\s*\(/,"Step 6: main makes a JFrame."),E(/setVisible\s*\(\s*true\s*\)/,"Step 6: make the frame visible.")],hints:["IN_INR[from] is the value of one from-currency in rupees.","Double.parseDouble throws NumberFormatException for text such as abc: the catch block shows the red message.","Keep the names the starter uses (amountField, convertButton, resultLabel): the checker uses them."]}]},LabExp10:{n:10,title:"Fonts and Colours (GUI)",aim:"To write a GUI based Java program that incorporates fonts and colors in an application.",idea:['A Font has a name, a style and a size: new Font("Serif", Font.BOLD, 24). Serif, SansSerif, Monospaced and Dialog exist on every Java platform.',"Styles combine with the bitwise OR operator: Font.BOLD | Font.ITALIC.","A Color is a constant such as Color.RED, or red, green and blue values: new Color(0, 128, 0).","setFont(), setForeground() and setBackground() apply them. A JLabel shows its background only after setOpaque(true)."],steps:["Make a class FontColorDemo that extends JPanel and implements ActionListener, with a sample JLabel and lists of font names, sizes, text colours and background colours.","Put the controls on the panel (combo boxes for font, size, text colour and background; Bold and Italic check boxes), and make the label opaque with setOpaque(true).","Register the same listener (this) with every control.","applyChanges(): start with style = Font.PLAIN, and add Font.BOLD and Font.ITALIC with | when their boxes are ticked.","Make new Font(name, style, size) from the chosen items and set it on the label; set the label's text and background colours to the chosen ones.","actionPerformed() calls applyChanges(). In main(), make a JFrame, add the panel, pack() it and make it visible."],parts:[{file:"FontColorDemo.java",gui:!0,task:"Type the missing lines and press Run: your window opens below. Change the font, size and colours, then Check: the checker changes them too.",images:[{src:Ne,caption:"(a) The window when it opens"},{src:ze,caption:"(b) Serif, 24, Bold and Italic, text Blue, background Yellow"}],timeoutMs:2e4,tests:[{label:"Serif 24, bold italic, blue on yellow",checkClass:`static String rgb(java.awt.Color c) { return c.getRed() + "," + c.getGreen() + "," + c.getBlue(); }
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
    }`,expect:F("Monospaced bold 32, text 0,128,0, background 255,175,175","Monospaced plain 32, text 0,128,0, background 255,175,175")}],requires:[E(/setOpaque\s*\(\s*true\s*\)/,"Step 2: the label needs setOpaque(true) to show its background."),E(/new\s+Font\s*\(/,"Step 5: make a new Font(name, style, size)."),E(/new\s+JFrame\s*\(/,"Step 6: main makes a JFrame.")],hints:["style = style | Font.BOLD adds bold to whatever style already has.","getSelectedItem() returns an Object: cast it with (String) or (Integer).","Keep the names the starter uses (sample, fontBox, sizeBox, colorBox, bgBox, boldBox, italicBox): the checker uses them."]}]}},Je={LabExp1:[`import java.math.BigDecimal;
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
}`]};function Me(n){let a=2166136261;for(const i of n)a=Math.imul(a^i.charCodeAt(0),16777619);return()=>{a+=1831565813;let i=a;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function We(n,a){const i=Me(a);for(let o=0;o<50;o++){const r=[...Array(n).keys()];for(let u=n-1;u>0;u--){const l=Math.floor(i()*(u+1));[r[u],r[l]]=[r[l],r[u]]}if(r.some((u,l)=>u!==l)&&r[0]!==0)return r}return[...Array(n).keys()].reverse()}function fe(n,a=[]){const i={};a.forEach((o,r)=>o.forEach(u=>{i[u-1]=r}));for(let o=0;o<n.length;o++)if(n[o]!==o&&!(i[o]!==void 0&&i[n[o]]===i[o]))return o;return n.length}function $e({unitId:n,steps:a,anyOrder:i,solved:o,onTry:r}){const u=k.useMemo(()=>We(a.length,n),[a.length,n]),[l,m]=k.useState(()=>o?[...a.keys()]:[]),[d,j]=k.useState(o?{ok:!0}:null),[w,T]=k.useState(null),y=u.filter(h=>!l.includes(h)),c=l.length===a.length,s=!!(d!=null&&d.ok),v=h=>{m(h),j(null)},S=(h,x=l.length)=>{s||v([...l.slice(0,x),h,...l.slice(x)].filter((O,L,D)=>D.indexOf(O)===L))},C=h=>{s||v(l.filter(x=>x!==h))},B=(h,x)=>{const O=h+x;if(s||O<0||O>=l.length)return;const L=[...l];[L[h],L[O]]=[L[O],L[h]],v(L)},p=h=>{if(!w||s)return;const x=w.step,O=l.filter(D=>D!==x),L=w.from==="placed"&&l.indexOf(x)<h?h-1:h;v([...O.slice(0,L),x,...O.slice(L)]),T(null)},f=()=>{const h=fe(l,i)===a.length,x=fe(l,i);j({ok:h,good:x}),r==null||r({ok:h,good:x})},b=(h,x)=>({display:"flex",alignItems:"flex-start",gap:10,padding:"10px 12px",borderRadius:10,background:h,border:`1.5px solid ${x}`,fontSize:14.5,lineHeight:1.55,color:t.text,textAlign:"left",width:"100%",fontFamily:"inherit",cursor:s?"default":"pointer"});return e.jsxs("div",{className:"fh-two",style:{alignItems:"start"},children:[e.jsxs("div",{children:[e.jsx("div",{style:{fontFamily:P,fontSize:11,letterSpacing:1.3,color:t.bronze,marginBottom:8},children:"THE STEPS, JUMBLED: TAP ONE TO PLACE IT NEXT"}),y.length===0&&e.jsx("div",{style:{color:t.muted,fontSize:14,padding:"10px 0"},children:"Every step is placed. Check your order, or tap a placed step to take it back."}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:y.map(h=>e.jsxs("button",{draggable:!s,onDragStart:()=>T({from:"pool",step:h}),onDragEnd:()=>T(null),onClick:()=>S(h),style:b(t.card,t.border),children:[e.jsx("span",{style:{color:t.muted},children:"＋"}),e.jsx("span",{children:a[h]})]},h))})]}),e.jsxs("div",{children:[e.jsx("div",{style:{fontFamily:P,fontSize:11,letterSpacing:1.3,color:t.bronze,marginBottom:8},children:"YOUR ORDER"}),e.jsxs("div",{onDragOver:h=>h.preventDefault(),onDrop:()=>p(l.length),style:{display:"flex",flexDirection:"column",gap:8,minHeight:120,padding:10,borderRadius:12,border:`1.5px dashed ${t.borderStrong}`,background:t.surface},children:[l.length===0&&e.jsx("div",{style:{color:t.muted,fontSize:14,padding:8},children:"Step 1 goes here. Tap the step that comes first, or drag it here."}),l.map((h,x)=>{const O=d&&!d.ok&&x<d.good,L=d&&!d.ok&&x===d.good,D=d!=null&&d.ok||O?t.green:L?t.red:t.border,G=d!=null&&d.ok||O?I(t.green,"10"):L?I(t.red,"10"):t.card;return e.jsxs("div",{draggable:!s,onDragStart:()=>T({from:"placed",step:h}),onDragEnd:()=>T(null),onDragOver:N=>N.preventDefault(),onDrop:N=>{N.stopPropagation(),p(x)},style:{display:"flex",gap:6,alignItems:"stretch"},children:[e.jsxs("button",{onClick:()=>C(h),title:s?void 0:"Tap to take this step back",style:{...b(G,D),flex:1},children:[e.jsxs("strong",{style:{fontFamily:P,color:D===t.border?t.bronze:D,minWidth:22},children:[x+1,"."]}),e.jsx("span",{children:a[h]})]}),!s&&e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[e.jsx("button",{"aria-label":"Move up",onClick:()=>B(x,-1),disabled:x===0,style:{flex:1,border:`1px solid ${t.border}`,background:t.card,borderRadius:6,cursor:"pointer",color:t.slate},children:"▲"}),e.jsx("button",{"aria-label":"Move down",onClick:()=>B(x,1),disabled:x===l.length-1,style:{flex:1,border:`1px solid ${t.border}`,background:t.card,borderRadius:6,cursor:"pointer",color:t.slate},children:"▼"})]})]},h)})]}),e.jsxs("div",{style:{marginTop:12,display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"},children:[!s&&e.jsx("button",{onClick:f,disabled:!c,style:{padding:"10px 18px",borderRadius:8,border:"none",background:c?t.green:t.borderStrong,color:"#fff",fontWeight:700,fontSize:14,cursor:c?"pointer":"not-allowed",fontFamily:"inherit"},children:"✓ Check my order"}),!s&&l.length>0&&e.jsx("button",{onClick:()=>v([]),style:{padding:"10px 14px",borderRadius:8,border:`1px solid ${t.border}`,background:"transparent",color:t.slate,fontWeight:600,fontSize:14,cursor:"pointer",fontFamily:"inherit"},children:"↺ Start again"}),!c&&!s&&e.jsxs("span",{style:{fontSize:13,color:t.muted},children:[a.length-l.length," step",a.length-l.length===1?"":"s"," still to place"]})]}),d&&e.jsx("div",{style:{marginTop:10,padding:"10px 14px",borderRadius:10,fontSize:14,lineHeight:1.55,background:d.ok?I(t.green,"14"):I(t.red,"0E"),border:`1.5px solid ${d.ok?t.green:I(t.red,"55")}`,color:d.ok?t.green:t.slate},children:d.ok?e.jsx("strong",{children:"✓ The right order. The Code it tab is open."}):d.good===0?e.jsx(e.Fragment,{children:"Step 1 is not what comes first. Which step does the program do before anything else?"}):e.jsxs(e.Fragment,{children:["The first ",d.good===1?"step is":`${d.good} steps are`," in the right order (green). Step ",d.good+1," (red) is not what comes next."]})})]})]})}let A=null,oe=null;function ke(){let n=document.getElementById("fh-lab-display-holder");return n||(n=document.createElement("div"),n.id="fh-lab-display-holder",n.style.cssText="position:fixed;left:-10000px;top:0;width:560px;height:380px;overflow:hidden;",document.body.appendChild(n)),n}function je(){return oe||(oe=(async()=>{await xe(),A=document.createElement("div"),A.className="fh-lab-display",A.style.cssText="width:560px;height:380px;max-width:100%;",ke().appendChild(A),window.cheerpjCreateDisplay(-1,-1,A)})()),oe}async function He(n){await je(),n&&A.parentNode!==n&&n.appendChild(A)}function Ue(n){A&&n&&A.parentNode===n&&ke().appendChild(A)}const Ge="public class FhClose { public static void main(String[] a) { for (java.awt.Window w : java.awt.Window.getWindows()) w.dispose(); } }",_e=()=>Y(Ge,{timeoutMs:4e3}),Ke=`class FhLab {
    static void join(Thread t) throws InterruptedException {
        while (t.getState() != Thread.State.NEW && t.getState() != Thread.State.TERMINATED) {
            Thread.sleep(1);
        }
    }
}`,Ye=/(^|[;{}\s])([A-Za-z_][\w]*(?:\[[^\]\n]*\])?(?:\.[A-Za-z_]\w*(?:\[[^\]\n]*\])?)*)\.join\(\s*\)\s*;/gm;function Ve(n){if(!/\.join\(\s*\)/.test(n)||!/Thread/.test(n))return{src:n,extraFrom:null};const a=n.split(`
`).length;return{src:n.replace(Ye,(o,r,u)=>`${r}FhLab.join(${u});`)+`
`+Ke,extraFrom:a+1}}function Xe(n,a){const i=Oe(n),o=n.lastIndexOf("}");if(!i||o<0)return null;const r=n.slice(0,o),u=r.split(`
`).length+1;return{src:`${r}
public static class FhCheck {
${a}
}
${n.slice(o)}`,extraFrom:u,mainClass:`${i}$FhCheck`}}async function Ce(n,{inputs:a=[],timeoutMs:i=6e3,checkClass:o,gui:r,onPhase:u}={}){var T,y,c;r&&(await je(),o||await _e());let l=n,m=null,d;if(o){const s=Xe(n,o);s&&({src:l,extraFrom:m,mainClass:d}=s)}const j=Ve(l);j.extraFrom&&(l=j.src,m=m||j.extraFrom);const w=await Y(l,{inputs:a,timeoutMs:i,onPhase:u,mainClass:d});if(((T=w.error)==null?void 0:T.type)==="CompileError"&&m){const s=w.compileErrors.filter(S=>!S.line||S.line<m),v=w.compileErrors.filter(S=>S.line&&S.line>=m);return!s.length&&v.length?{...w,error:{type:"HarnessError",msg:v[0].msg},compileErrors:[],harnessErrors:v}:{...w,compileErrors:s,error:{...w.error,line:(y=s[0])==null?void 0:y.line,msg:(c=s[0])==null?void 0:c.msg},harnessErrors:v}}return w}const Qe=(n,a,i,o)=>Ce(n,{inputs:i.inputs||[],timeoutMs:a.timeoutMs||6e3,checkClass:i.checkClass,gui:a.gui,onPhase:o});async function Ze(n,a,{onPhase:i}={}){var d,j,w,T,y;const o=(d=n.tests)!=null&&d.length?n.tests:[{inputs:[]}],r=[];let u=null,l=null,m=!1;for(let c=0;c<o.length;c++){const s=o[c];if(s.hidden&&m)continue;const v=s.label||(s.hidden?`Hidden test ${c+1}`:o.length>1?`Test ${c+1}`:"Output");s.setup&&await Y(s.setup.code,{inputs:s.setup.inputs||[],timeoutMs:6e3});const S=await Qe(a,n,s,i);if(!u&&!s.checkClass&&(u=S),((j=S.error)==null?void 0:j.type)==="CompileError"){u=S,l=ie(S.error,a);const B=S.compileErrors.length;r.push({ok:!1,label:"Compiles",msg:`Java found ${B} problem${B>1?"s":""} before running anything.`});break}if(((w=S.error)==null?void 0:w.type)==="HarnessError"){r.push({ok:!1,label:v,msg:`The checker could not use your class (${S.error.msg}). Keep the class, field and method names the starter gave you.`}),m||(m=!s.hidden);continue}if(((T=S.error)==null?void 0:T.type)==="NeedsInput"){const B=(s.inputs||[]).length;r.push({ok:!1,label:v,msg:`Your program asked for more input than the test types in (${B} line${B===1?"":"s"}). Does it read the same things, in the same order?`}),m||(m=!s.hidden);continue}if(S.error){l=ie(S.error,a),r.push({ok:!1,label:v,msg:`Stopped with ${S.error.type}.${s.hidden&&s.why?" "+s.why:""}`}),u||(u=S);break}let C=null;if(s.expect!==void 0&&U(S.stdout)!==U(s.expect)&&(C=s.hidden?`Works for the example, but not ${(y=s.inputs)!=null&&y.length?`when the user types ${s.inputs.map(B=>`"${B}"`).join(", ")}`:"with other data"}. ${s.why||"Is something hard-coded?"}`:s.checkClass?`${s.why||"The checker tried your class with its own data."} ${ue(S.stdout,s.expect)}`:ue(S.stdout,s.expect)),!C&&s.check&&(C=s.check(Re(S.stdout),S,a)),!C&&s.after){const B=await Y(s.after.code,{timeoutMs:6e3});(B.error||U(B.stdout)!==U(s.after.expect))&&(C=s.after.msg)}r.push({ok:!C,label:v,msg:C}),C&&!s.hidden&&(m=!0)}return Fe(n,a).forEach(c=>r.push({ok:!1,label:"Rule",msg:c})),{ok:r.length>0&&r.every(c=>c.ok),items:r,coach:l,first:u}}const be={get(n){try{return localStorage.getItem(n)}catch{return null}},set(n,a){try{localStorage.setItem(n,a)}catch{}}},et=new Set(["insertFromPaste","insertFromPasteAsQuotation","insertFromDrop","insertFromYank"]);function tt({onBlocked:n,...a}){const i=k.useRef(null),[o,r]=k.useState(""),u=k.useRef(n);return u.current=n,k.useEffect(()=>{const l=i.current;let m=null;const d=(c,s)=>{var v;c.preventDefault(),c.stopPropagation(),r("Pasting is switched off in the lab. Type the code yourself: that is how your fingers learn Java."),clearTimeout(m),m=setTimeout(()=>r(""),3500),(v=u.current)==null||v.call(u,s)},j=c=>{var v;const s=(v=c.key)==null?void 0:v.toLowerCase();((c.ctrlKey||c.metaKey)&&!c.altKey&&s==="v"||c.shiftKey&&c.key==="Insert")&&d(c,"keys")},w=c=>d(c,"paste"),T=c=>d(c,"drop"),y=c=>{et.has(c.inputType)&&d(c,c.inputType)};return l.addEventListener("keydown",j,!0),l.addEventListener("paste",w,!0),l.addEventListener("drop",T,!0),l.addEventListener("beforeinput",y,!0),()=>{clearTimeout(m),l.removeEventListener("keydown",j,!0),l.removeEventListener("paste",w,!0),l.removeEventListener("drop",T,!0),l.removeEventListener("beforeinput",y,!0)}},[]),e.jsxs("div",{ref:i,style:{position:"relative"},"data-lab-editor":!0,children:[e.jsx(we,{...a,allowPaste:!1}),o&&e.jsxs("div",{role:"status",style:{marginTop:8,background:t.navy,color:"#fff",padding:"8px 12px",borderRadius:8,fontSize:13,lineHeight:1.5},children:["✋ ",o]})]})}function nt({run:n}){if(!n)return e.jsx("div",{style:{color:"#8EA0BF",fontFamily:z,fontSize:13},children:"Output appears here when you press ▶ Run."});const a=n.error;return e.jsxs(e.Fragment,{children:[n.stdout&&e.jsx("pre",{style:{margin:0,fontFamily:z,fontSize:13.5,lineHeight:1.55,whiteSpace:"pre-wrap",color:t.termText},children:n.stdout}),!n.stdout&&!a&&e.jsx("div",{style:{color:"#8EA0BF",fontFamily:z,fontSize:13},children:n.gui?"(your window is in the box below)":"(the program ran but printed nothing)"}),a&&e.jsx("pre",{style:{margin:n.stdout?"8px 0 0":0,fontFamily:z,fontSize:13,whiteSpace:"pre-wrap",color:t.termErr},children:a.type==="CompileError"?n.compileErrors.map(i=>`${n.className}.java:${i.line}: error: ${i.msg}`).join(`
`):a.type==="HarnessError"?`The lab's checker could not use your class: ${a.msg}`:n.trace||`Exception in thread "main" ${a.type}${a.line?` (line ${a.line})`:""}`})]})}function Se({c:n}){return e.jsxs("div",{style:{background:I(t.red,"10"),border:`1px solid ${I(t.red,"44")}`,borderRadius:10,padding:"12px 14px"},children:[e.jsxs("div",{style:{color:t.red,fontWeight:700,fontSize:14,marginBottom:4},children:["🩺 ",n.title]}),n.src&&e.jsxs("div",{style:{fontFamily:z,fontSize:13,background:t.card,border:`1px solid ${t.border}`,borderRadius:6,padding:"4px 8px",margin:"6px 0",color:t.text},children:[e.jsxs("span",{style:{color:t.muted},children:["line ",n.line,": "]}),n.src]}),e.jsx("div",{style:{color:t.slate,fontSize:13.5,lineHeight:1.6},children:n.body}),n.tip&&e.jsxs("div",{style:{color:t.text,fontSize:13.5,marginTop:6},children:["👉 ",n.tip]})]})}const $=n=>e.jsx("div",{style:{fontFamily:P,fontSize:10.5,letterSpacing:1.2,color:t.bronze,margin:"14px 0 4px"},children:n});function at({unitId:n,index:a,count:i,part:o,starter:r,passed:u,onPass:l,onCheck:m,onPaste:d}){var de,ce,he;const j=`fh-lab-code:${n}:${a}`,[w,T]=k.useState(()=>be.get(j)??r),y=k.useMemo(()=>(o.tests||[]).find(g=>!g.hidden)||{},[o]),[c,s]=k.useState(()=>(y.inputs||[]).join(`
`)),[v,S]=k.useState("idle"),[C,B]=k.useState(null),[p,f]=k.useState(null),[b,h]=k.useState(null),[x,O]=k.useState(0),[L,D]=k.useState(0),G=k.useRef(null),N=o.hints||[],Ee=(y.inputs||[]).length>0,X=ye();k.useEffect(()=>(xe(),Ie(S)),[]),k.useEffect(()=>{be.set(j,w)},[j,w]),k.useEffect(()=>{if(!o.gui)return;const g=G.current;return He(g),()=>Ue(g)},[o.gui]);const Q=async()=>{if(C)return;B("run"),h(null);const g=c.replace(/\r/g,"").split(`
`);for(;g.length&&g[g.length-1]==="";)g.pop();const R=await Ce(w,{inputs:g,timeoutMs:o.timeoutMs||6e3,gui:o.gui});f({...R,gui:o.gui}),B(null)},Te=async()=>{if(C)return;B("check");const g=await Ze(o,w);f(g.first?{...g.first,gui:o.gui}:null),h(g),B(null),m==null||m({ok:g.ok,failed:g.items.filter(R=>!R.ok).map(R=>R.label).slice(0,6)}),g.ok?u||l==null||l():(O(R=>R+1),D(R=>Math.min(N.length,Math.max(R,x))))},le=k.useMemo(()=>p!=null&&p.error&&!b&&p.error.type!=="HarnessError"?ie(p.error,w):null,[p,b]),Z=(g,R="#fff",pe=!1)=>({padding:"10px 18px",borderRadius:8,border:"none",background:pe?t.borderStrong:g,color:R,fontWeight:700,fontSize:14,cursor:pe?"not-allowed":"pointer",fontFamily:"inherit"}),_=(o.tests||[]).find(g=>!g.hidden&&g.expect!==void 0);return e.jsx("div",{style:{background:t.card,border:`1.5px solid ${u?I(t.green,"66"):t.border}`,borderRadius:14,padding:18,marginTop:18},children:e.jsxs("div",{className:"fh-ex",children:[e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"},children:[e.jsxs("span",{style:{fontFamily:P,fontSize:11,letterSpacing:1.2,fontWeight:700,color:"#fff",background:t.blue,padding:"3px 8px",borderRadius:5},children:["CODE IT",i>1?` · PROGRAM ${a+1} OF ${i}`:""]}),u&&e.jsx("span",{style:{fontSize:12,fontWeight:700,color:t.green},children:"✓ Passed"})]}),e.jsx("div",{style:{fontSize:17,fontWeight:700,color:t.text,fontFamily:z},children:o.file}),e.jsx("div",{style:{fontSize:14.5,color:t.slate,lineHeight:1.65,marginTop:6},children:o.task}),e.jsxs("div",{style:{fontSize:13,color:t.muted,lineHeight:1.6,marginTop:8},children:["The // Step comments are your algorithm. Type each ✎ line yourself (the first key you type replaces the ✎ note).",X?"":" Pasting is switched off."]}),X&&e.jsxs("div",{style:{fontSize:13,color:t.slate,lineHeight:1.6,marginTop:8},children:[e.jsx(Be,{children:"Pasting is on because this is a teacher account"})," ","The full lab programs are not published with the site, so there is no solution to show here."]}),_&&e.jsxs(e.Fragment,{children:[$(_.checkClass?`WHAT THE CHECKER SHOULD SEE: ${((de=_.label)==null?void 0:de.toUpperCase())||""}`:`EXPECTED OUTPUT${(ce=y.inputs)!=null&&ce.length?" (with the input in the box)":""}`),e.jsx("pre",{style:{margin:0,fontFamily:z,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,background:t.termBg,color:t.termText,borderRadius:8,padding:"10px 12px",whiteSpace:"pre-wrap",maxHeight:300,overflow:"auto"},children:U(_.expect)})]}),o.expectNote&&e.jsxs(e.Fragment,{children:[$("EXPECTED OUTPUT"),e.jsx("div",{style:{fontSize:14,color:t.slate,lineHeight:1.6,background:t.surface,border:`1px solid ${t.border}`,borderRadius:8,padding:"10px 12px"},children:o.expectNote})]}),((he=o.images)==null?void 0:he.length)>0&&e.jsxs(e.Fragment,{children:[$("WHAT YOUR WINDOW SHOULD LOOK LIKE"),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:o.images.map(g=>e.jsxs("figure",{style:{margin:0},children:[e.jsx("img",{src:g.src,alt:g.caption,style:{maxWidth:"100%",border:`1px solid ${t.border}`,borderRadius:8,display:"block"}}),e.jsx("figcaption",{style:{fontSize:12.5,color:t.muted,marginTop:4},children:g.caption})]},g.src))})]}),N.length>0&&e.jsxs("div",{style:{marginTop:14},children:[N.slice(0,L).map((g,R)=>e.jsxs("div",{style:{background:I(t.amber,"1A"),border:`1px solid ${I(t.amber,"66")}`,borderRadius:8,padding:"8px 12px",fontSize:13.5,color:t.text,marginBottom:6,lineHeight:1.55},children:["💡 ",e.jsxs("strong",{children:["Hint ",R+1,":"]})," ",g]},R)),L<N.length&&e.jsx("button",{onClick:()=>D(g=>g+1),disabled:x===0&&!p,style:{background:"none",border:"none",color:x===0&&!p?t.muted:t.bronze,fontWeight:700,fontSize:13,cursor:"pointer",padding:0,fontFamily:"inherit"},children:x===0&&!p?"💡 Hints unlock after your first Run or Check":`💡 I'm stuck: show hint ${L+1}`})]})]}),e.jsxs("div",{style:{minWidth:0},children:[X?e.jsx(we,{value:w,onChange:T,onRun:Q,minLines:18,label:o.file,allowPaste:!0}):e.jsx(tt,{value:w,onChange:T,onRun:Q,minLines:18,label:o.file,onBlocked:g=>d==null?void 0:d(g)}),Ee&&e.jsxs(e.Fragment,{children:[$("INPUT FOR ▶ RUN: ONE LINE PER VALUE THE PROGRAM READS"),e.jsx("textarea",{value:c,onChange:g=>s(g.target.value),rows:Math.min(6,Math.max(3,c.split(`
`).length)),spellCheck:!1,"aria-label":"Program input, one line per value",style:{width:"100%",boxSizing:"border-box",fontFamily:z,fontSize:13.5,lineHeight:1.5,padding:"8px 10px",borderRadius:8,border:`1.5px solid ${t.borderStrong}`,background:t.codeBg,color:t.text,resize:"vertical"}})]}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:10,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("button",{onClick:Q,disabled:!!C||v==="failed",style:Z(t.navy,"#fff",!!C),children:C==="run"?"Running…":"▶ Run"}),e.jsx("button",{onClick:Te,disabled:!!C||v==="failed",style:Z(t.green,"#fff",!!C),children:C==="check"?"Checking…":"✓ Check my program"}),w!==r&&e.jsx("button",{onClick:()=>{window.confirm("Start again from the half-filled program? What you typed in this program is lost.")&&(T(r),f(null),h(null))},style:{...Z("transparent",t.slate),border:`1px solid ${t.border}`,fontWeight:600},children:"↺ Reset"}),e.jsxs("span",{style:{fontSize:12,color:t.muted,marginLeft:"auto"},children:[v==="loading"&&!C&&"⏳ Starting Java (the first visit takes about 30 s)…",C&&v!=="ready"&&"⏳ Waiting for Java to start…",C&&v==="ready"&&o.gui&&"⏳ Windows take a few seconds (longer the first time)…",v==="failed"&&e.jsx("span",{style:{color:t.red},children:"Java couldn't start. Check your internet and reload."})]})]}),e.jsxs("div",{style:{marginTop:10,background:t.termBg,borderRadius:10,padding:"10px 14px",minHeight:70,maxHeight:340,overflow:"auto"},children:[e.jsx("div",{style:{fontFamily:P,fontSize:10,letterSpacing:1.4,color:"#8EA0BF",marginBottom:6},children:"OUTPUT"}),e.jsx(nt,{run:p})]}),o.gui&&e.jsxs(e.Fragment,{children:[$("YOUR WINDOW (PRESS ▶ RUN, THEN USE IT HERE)"),e.jsx("div",{ref:G,style:{border:`1.5px solid ${t.borderStrong}`,borderRadius:10,overflow:"hidden",background:"#eee",minHeight:380,maxWidth:560}})]}),le&&e.jsx("div",{style:{marginTop:10},children:e.jsx(Se,{c:le})}),b&&e.jsx("div",{style:{marginTop:10},children:b.ok?e.jsx("div",{style:{background:I(t.green,"14"),border:`1.5px solid ${t.green}`,borderRadius:10,padding:"12px 14px",color:t.green,fontWeight:700,fontSize:14.5},children:"🎉 Every check passed."}):e.jsxs(e.Fragment,{children:[b.coach&&e.jsx(Se,{c:b.coach}),e.jsx("div",{style:{marginTop:b.coach?8:0,background:t.surface,border:`1px solid ${t.border}`,borderRadius:10,padding:"10px 14px"},children:b.items.map((g,R)=>e.jsxs("div",{style:{fontSize:13.5,color:g.ok?t.green:t.red,padding:"3px 0",lineHeight:1.55},children:[g.ok?"✓":"✗"," ",e.jsx("strong",{children:g.label}),g.msg?e.jsxs("span",{style:{color:t.slate},children:[" — ",g.msg]}):""]},R))})]})})]})]})})}let M=[],V=null,J=null;const ot=()=>{try{return localStorage.getItem("foothold_anon_id")||""}catch{return""}};function rt(n){J=n||null}function q(n,a,i={}){M.push({at:new Date().toISOString(),anonId:ot(),userId:(J==null?void 0:J.rollNo)||"",eventType:n,courseId:Le.courseId,unitId:a,detail:JSON.stringify(i)}),M.length>=20?W():V||(V=setTimeout(W,8e3))}function st(){const n=M;return M=[],clearTimeout(V),V=null,JSON.stringify({action:"logLabEvents",token:(J==null?void 0:J.token)||"",events:n})}function W({beacon:n=!1}={}){if(!M.length||!ee){M=[];return}try{const a=st();n&&navigator.sendBeacon?navigator.sendBeacon(ee,a):fetch(ee,{method:"POST",body:a,keepalive:!0}).catch(()=>{})}catch{}}typeof window<"u"&&(window.addEventListener("pagehide",()=>W({beacon:!0})),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&W({beacon:!0})}));const re=[{key:"aim",label:"Aim"},{key:"algorithm",label:"Algorithm"},{key:"order",label:"Test the algorithm"},{key:"code",label:"Code it"}],it=12e4,lt=`
  .fh-lab { --pad: clamp(16px, 3.2vw, 44px); }
  .fh-ex { display: grid; grid-template-columns: minmax(260px, 5fr) minmax(0, 7fr); gap: 22px; align-items: start; }
  .fh-two { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  .fh-lab .fh-tabs::-webkit-scrollbar { display: none; }
  .fh-lab code { font-family: ui-monospace, Consolas, monospace; font-size: .92em; background: ${t.deep}; color: ${t.orange}; padding: 1px 6px; border-radius: 4px; }
  .fh-lab button:focus-visible, .fh-lab textarea:focus-visible { outline: 2px solid ${t.amber}; outline-offset: 2px; }
  @media (max-width: 920px) { .fh-ex, .fh-two { grid-template-columns: 1fr; } }
`,se={get(n){try{return JSON.parse(localStorage.getItem(n)||"null")}catch{return null}},set(n,a){try{localStorage.setItem(n,JSON.stringify(a))}catch{}}};function dt(n,a,i){const o=k.useRef(Date.now()),r=k.useRef(Date.now()),u=k.useRef(i);u.current=i,k.useEffect(()=>{const l=()=>{r.current=Date.now()},m=()=>{const y=Date.now(),c=document.visibilityState==="visible"&&y-r.current<it,s=(y-o.current)/1e3;return o.current=y,c?s:0};let d=0;const j=setInterval(()=>{d+=m()},5e3),w=()=>{var y;d+=m(),d>=1&&(q("lab_tab_time",n,{tab:a,seconds:Math.round(d)}),(y=u.current)==null||y.call(u,a,Math.round(d))),d=0},T=()=>{document.visibilityState==="hidden"?(w(),W({beacon:!0})):(o.current=Date.now(),r.current=Date.now())};return["keydown","pointerdown","scroll","input"].forEach(y=>window.addEventListener(y,l,!0)),document.addEventListener("visibilitychange",T),o.current=Date.now(),r.current=Date.now(),()=>{clearInterval(j),w(),["keydown","pointerdown","scroll","input"].forEach(y=>window.removeEventListener(y,l,!0)),document.removeEventListener("visibilitychange",T)}},[n,a])}function ct(){return e.jsxs("svg",{width:"30",height:"30",viewBox:"0 0 30 30","aria-hidden":!0,children:[e.jsx("rect",{x:"1",y:"19",width:"9",height:"9",rx:"2.5",fill:t.navy}),e.jsx("rect",{x:"10.5",y:"10",width:"9",height:"9",rx:"2.5",fill:t.navy}),e.jsx("rect",{x:"20",y:"1",width:"9",height:"9",rx:"2.5",fill:t.amber})]})}const H=({children:n})=>e.jsx("div",{style:{fontFamily:P,fontSize:11,letterSpacing:1.6,color:t.bronze,marginBottom:4},children:n}),K=({children:n})=>e.jsx("h2",{style:{fontSize:"clamp(22px, 2.4vw, 30px)",color:t.text,margin:"0 0 14px",fontWeight:700,letterSpacing:-.3},children:n});function ut({unitId:n,student:a,challengeProgress:i=[],onUnitComplete:o}){const r=qe[n],u=Je[n]||[],l=`fh-lab:${n}`,[m,d]=k.useState(()=>({orderSolved:!1,orderTries:0,passed:[],checks:0,pastes:0,seconds:{},completeLogged:!1,...se.get(l)||{}})),[j,w]=k.useState(()=>{var p;return(p=se.get(l))!=null&&p.orderSolved?3:0}),T=i.includes(n),y=p=>d(f=>{const b=p(f);return se.set(l,b),b});k.useEffect(()=>{rt(a)},[a]),k.useEffect(()=>{q("lab_open",n,{saved:T})},[n]),dt(n,re[j].key,(p,f)=>y(b=>({...b,seconds:{...b.seconds,[p]:(b.seconds[p]||0)+f}})));const c=r.parts,s=c.every((p,f)=>m.passed[f]);k.useEffect(()=>{s&&!m.completeLogged&&(q("lab_complete",n,{orderTries:m.orderTries,checks:m.checks,pastes:m.pastes,seconds:m.seconds}),W(),y(p=>({...p,completeLogged:!0})))},[s]);const v=ye(),S=p=>!v&&p===3&&!m.orderSolved,C=p=>{S(p)||(w(p),window.scrollTo({top:0}))},B=p=>p===2?m.orderSolved:p===3?s:!1;return e.jsxs("div",{className:"fh-lab",style:{background:t.bg,minHeight:"100vh",fontFamily:De,color:t.text,paddingBottom:60},children:[e.jsx("style",{children:lt}),e.jsxs("div",{style:{position:"sticky",top:0,zIndex:50,background:"rgba(255,255,255,.96)",backdropFilter:"blur(6px)",borderBottom:`1px solid ${t.border}`},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,padding:"10px var(--pad) 10px calc(var(--pad) + 44px)"},children:[e.jsx(ct,{}),e.jsxs("div",{style:{minWidth:0},children:[e.jsxs("div",{style:{fontFamily:P,fontSize:11,letterSpacing:1.4,color:t.bronze},children:["LAB › EXPERIMENT ",r.n]}),e.jsx("div",{style:{fontSize:17,fontWeight:700,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:r.title})]}),e.jsxs("div",{style:{marginLeft:"auto",textAlign:"right",fontSize:12.5,color:t.slate,whiteSpace:"nowrap"},children:[e.jsx("strong",{style:{color:t.text},children:m.passed.filter(Boolean).length})," / ",c.length," program",c.length>1?"s":""," passed"]})]}),e.jsx("div",{className:"fh-tabs",style:{display:"flex",gap:6,overflowX:"auto",padding:"8px var(--pad)",scrollbarWidth:"none"},children:re.map((p,f)=>{const b=f===j;return e.jsxs("button",{disabled:S(f),onClick:()=>C(f),title:S(f)?"Opens when the steps are in the right order (Test the algorithm)":void 0,style:{flex:"0 0 auto",padding:"8px 14px",borderRadius:999,border:`1.5px solid ${b?t.navy:t.border}`,background:b?t.navy:t.card,color:b?"#fff":t.slate,fontSize:13,fontWeight:b?700:500,cursor:S(f)?"not-allowed":"pointer",opacity:S(f)?.5:1,fontFamily:"inherit",whiteSpace:"nowrap"},children:[S(f)&&e.jsx("span",{style:{marginRight:4},children:"🔒"}),B(f)&&e.jsx("span",{style:{color:b?"#9BE3BC":t.green,marginRight:4},children:"✓"}),e.jsx("span",{style:{opacity:.6,marginRight:4},children:f+1}),p.label]},p.key)})})]}),e.jsxs("div",{style:{padding:"26px var(--pad) 0"},children:[j===0&&e.jsxs("div",{style:{maxWidth:"80ch"},children:[e.jsxs(H,{children:["EXPERIMENT ",r.n," · AIM"]}),e.jsx(K,{children:r.title}),e.jsxs("div",{style:{background:t.card,border:`1px solid ${t.border}`,borderLeft:`4px solid ${t.blue}`,borderRadius:10,padding:"14px 18px",fontSize:16,lineHeight:1.7,color:t.text},children:[e.jsx("strong",{children:"Aim: "}),r.aim]}),e.jsx(H,{children:e.jsx("span",{style:{display:"block",marginTop:22},children:"THE IDEA"})}),e.jsx("ul",{style:{margin:"6px 0 0",paddingLeft:20,color:t.slate,fontSize:15.5,lineHeight:1.75},children:r.idea.map((p,f)=>e.jsx("li",{style:{marginBottom:6},children:p},f))})]}),j===1&&e.jsxs("div",{style:{maxWidth:"86ch"},children:[e.jsxs(H,{children:["EXPERIMENT ",r.n," · ALGORITHM"]}),e.jsx(K,{children:"The steps"}),e.jsx("ol",{style:{listStyle:"none",padding:0,margin:0,display:"flex",flexDirection:"column",gap:8},children:r.steps.map((p,f)=>e.jsxs("li",{style:{display:"flex",gap:12,background:t.card,border:`1px solid ${t.border}`,borderRadius:10,padding:"10px 14px",fontSize:15,lineHeight:1.6,color:t.text},children:[e.jsxs("strong",{style:{fontFamily:P,color:t.bronze,minWidth:54},children:["Step ",f+1]}),e.jsx("span",{children:p})]},f))}),e.jsx("div",{style:{marginTop:14,fontSize:14,color:t.muted},children:"Next: the same steps, jumbled. Put them back in order to open the Code it tab."})]}),j===2&&e.jsxs(e.Fragment,{children:[e.jsxs(H,{children:["EXPERIMENT ",r.n," · TEST THE ALGORITHM"]}),e.jsx(K,{children:"Put the steps in order"}),e.jsx($e,{unitId:n,steps:r.steps,anyOrder:r.anyOrder,solved:m.orderSolved,onTry:({ok:p,good:f})=>{const b=m.orderTries+1;q("lab_order_try",n,{tries:b,ok:p,rightFromStart:f}),p&&q("lab_order_solved",n,{tries:b}),y(h=>({...h,orderTries:b,orderSolved:h.orderSolved||p}))}}),(m.orderSolved||v)&&e.jsx("button",{onClick:()=>C(3),style:{marginTop:18,padding:"11px 20px",borderRadius:9,border:"none",background:t.navy,color:"#fff",fontWeight:700,fontSize:14.5,cursor:"pointer",fontFamily:"inherit"},children:"Continue → Code it"})]}),j===3&&e.jsxs(e.Fragment,{children:[e.jsxs(H,{children:["EXPERIMENT ",r.n," · CODE IT"]}),e.jsx(K,{children:"Type the program"}),c.map((p,f)=>e.jsx(at,{unitId:n,index:f,count:c.length,part:p,starter:u[f]||"",passed:!!m.passed[f],onPass:()=>y(b=>{const h=[...b.passed];return h[f]=!0,{...b,passed:h}}),onCheck:({ok:b,failed:h})=>{q("lab_code_check",n,{program:f+1,ok:b,failed:h,check:m.checks+1}),y(x=>({...x,checks:x.checks+1}))},onPaste:b=>{q("lab_paste_blocked",n,{program:f+1,via:b}),y(h=>({...h,pastes:h.pastes+1}))}},f)),s&&e.jsxs("div",{style:{marginTop:22,background:`linear-gradient(135deg, ${I(t.amber,"22")}, ${I(t.green,"18")})`,border:`1.5px solid ${t.amber}`,borderRadius:14,padding:"20px 22px",maxWidth:820},children:[e.jsxs("div",{style:{fontWeight:700,fontSize:19,marginBottom:6},children:["🧪 Experiment ",r.n," complete"]}),e.jsx("div",{style:{fontSize:14.5,color:t.slate,lineHeight:1.65,marginBottom:14},children:"You put the algorithm in order and typed the program yourself. Write the Result in your record: Thus the program was written, executed and the output was verified."}),T?e.jsx("div",{style:{fontWeight:700,color:t.green},children:"✓ Already in your lab record."}):e.jsx("button",{onClick:()=>o==null?void 0:o({lab:!0,orderTries:m.orderTries,checks:m.checks}),style:{padding:"11px 20px",borderRadius:9,border:"none",background:t.green,color:"#fff",fontWeight:700,fontSize:14.5,cursor:"pointer",fontFamily:"inherit"},children:"Save to my lab record ✓"})]})]}),j<2&&e.jsxs("button",{onClick:()=>C(j+1),style:{marginTop:24,padding:"11px 20px",borderRadius:9,border:"none",background:t.navy,color:"#fff",fontWeight:700,fontSize:14.5,cursor:"pointer",fontFamily:"inherit"},children:["Continue → ",re[j+1].label]})]})]})}export{ut as L};
