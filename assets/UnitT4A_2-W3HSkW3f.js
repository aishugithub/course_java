import{j as e}from"./index-DLTcaOo9.js";import{A as s}from"./AssignmentShell-Jggpc7u6.js";import"./Lesson-BsT-9G_Z.js";import"./CodeExercise-Cat7_EQq.js";import"./programs-B0BxXokt.js";import"./TestShell-j3ewzphX.js";const t=({children:i})=>e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",i]}),n=[{q:"What does this print? (The code stands in main, which throws IOException. The file starts empty.)",code:`try (FileWriter w = new FileWriter("a.txt")) { w.write("one "); }
try (FileWriter w = new FileWriter("a.txt")) { w.write("two "); }
try (FileWriter w = new FileWriter("a.txt", true)) { w.write("three"); }
try (BufferedReader in = new BufferedReader(new FileReader("a.txt"))) {
    System.out.println(in.readLine());
}`,options:["two three","one two three","three","one three"],answer:0,hints:["Look at each new FileWriter. Which of the three lines keeps the text that is already in the file?","The second line opens the file without true, so one is wiped. Only the third line has true."],explain:"The second FileWriter starts the file again, so only two is left. The third one has true, so three goes after it: two three."},{q:"t.txt holds three lines: A, B and C. What does this print?",code:`try (PrintWriter out = new PrintWriter(new FileWriter("t.txt"))) {
    out.println("A"); out.println("B"); out.println("C");
}
try (BufferedReader in = new BufferedReader(new FileReader("t.txt"))) {
    while (in.readLine() != null) {
        System.out.print(in.readLine() + " ");
    }
}`,options:["B null","A B C","B","A C"],answer:0,hints:["Every call of readLine() uses up one line of the file. How many calls are there in one round?","The test of the loop reads A and drops it; the print reads B. The next test reads C and drops it. What is left for the print?"],explain:"Two calls in one round: the test eats A and C, and the print gets B and then null, because no line is left. Save the line in the test: while ((line = in.readLine()) != null)."},{q:"What does this print?",code:`String line = "Asha,91,Chennai";
String[] part = line.split(",");
int next = Integer.parseInt(part[1]) + 1;
System.out.println(part.length + " " + part[2] + " " + next);`,options:["3 Chennai 92","3 91 92","3 Chennai 911","2 Chennai 92"],answer:0,hints:['split(",") cuts the text at every comma. How many pieces are there, and which number has the first one?',"The pieces are numbered from 0: part[1] is the text 91. parseInt turns it into the number 91 before 1 is added."],explain:"There are three pieces: part[0] Asha, part[1] 91 and part[2] Chennai. parseInt gives the number 91, so next is 92. Without parseInt, + would join the texts."},{q:"What does this print?",code:`class Bag implements Cloneable {
    int books = 2;
    int[] pens = {5};
    Bag copy() throws CloneNotSupportedException { return (Bag) super.clone(); }
}
// in main:
Bag a = new Bag();
Bag b = a.copy();
b.books = 9;
b.pens[0] = 7;
System.out.println(a.books + " " + a.pens[0]);`,options:["2 7","2 5","9 7","9 5"],answer:0,hints:["super.clone() makes a shallow copy. Which field holds its value itself, and which holds only a reference?","books is an int, so each bag has its own. pens is a reference to an array, and both bags point to the same array."],explain:"books is copied by value, so a keeps 2. The array is shared by both bags, so b.pens[0] = 7 is seen through a as well. A deep copy would need pens.clone()."},{q:"What does this print?",code:`class Home { String city; Home(String c) { city = c; } }
class Man implements Cloneable {
    Home home = new Home("Salem");
    Man deep() throws CloneNotSupportedException {
        Man m = (Man) super.clone();
        m.home = new Home(home.city);
        return m;
    }
}
// in main:
Man a = new Man();
Man b = a.deep();
a.home.city = "Erode";
System.out.println(a.home.city + " " + b.home.city);`,options:["Erode Salem","Erode Erode","Salem Salem","Salem Erode"],answer:0,hints:["deep() does one thing after super.clone(). What does that line give to m?","m gets a new Home of its own, with the city as it was at the moment of copying."],explain:"The copy has its own Home object, so the change in a's home does not reach b. b still says Salem. That is a deep copy."},{q:"What does this print?",code:`class Toy { }
class Car extends Toy { public void go() { } public void stop() { } }
// in main:
Toy t = new Car();
Class<?> c = t.getClass();
System.out.println(c.getSimpleName() + " " + c.getSuperclass().getSimpleName() + " " + c.getDeclaredMethods().length);`,options:["Car Toy 2","Toy Object 0","Car Object 2","Toy Car 2"],answer:0,hints:["getClass() describes the object. Look at what stands after new, not at the type of the variable.","The object is a Car. Its parent stands after extends, and getDeclaredMethods() lists the methods written in Car."],explain:"The object is a Car, its parent is Toy, and Car declares two methods, go and stop. The type of the variable t plays no part."},{q:"What does this print?",code:`class Safe { private int code = 100; int code() { return code; } }
// in main:
Safe s = new Safe();
java.lang.reflect.Field f = s.getClass().getDeclaredField("code");
f.setAccessible(true);
f.setInt(s, f.getInt(s) + 23);
System.out.println(s.code());`,options:["123","100","23","It stops with IllegalAccessException"],answer:0,hints:["The field is private. Which line opens it for reflection?","setAccessible(true) opens it. Then getInt reads 100, and setInt stores a new value in the same object."],explain:"After setAccessible(true) the private field can be read and changed: 100 + 23 = 123. Without that line Java would throw IllegalAccessException."},{q:"What does this print?",code:`class Pass implements Serializable {
    String name = "Ravi";
    transient int days = 30;
    transient String type = "gold";
}
// in main:
try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("p.dat"))) { out.writeObject(new Pass()); }
try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("p.dat"))) {
    Pass p = (Pass) in.readObject();
    System.out.println(p.name + " " + p.days + " " + p.type);
}`,options:["Ravi 0 null","Ravi 30 gold","null 0 null","Ravi 30 null"],answer:0,hints:["Two of the three fields carry the word transient. Are they in the file?",'transient fields are not saved, and the lines days = 30 and type = "gold" are not run again. What are the default values of an int and a String?'],explain:"Only name is saved. A transient field gets its default value when the object is read back: 0 for an int and null for a String."},{q:"What does this print?",code:`class Pair<A, B> {
    A one; B two;
    Pair(A one, B two) { this.one = one; this.two = two; }
    Pair<B, A> turn() { return new Pair<>(two, one); }
}
// in main:
Pair<String, Integer> p = new Pair<>("Row", 7);
System.out.println(p.turn().one + 1);`,options:["8","71","Row1","7"],answer:0,hints:["turn() makes a new pair with the two values changed round. What is its field one?","It is 7, and its type is Integer. So is + here an addition, or does it join texts?"],explain:"In the turned pair, one is the Integer 7. Java knows its type from the generics, so + adds: 8. No cast is needed."},{q:"What does this print?",code:`class Tool {
    static <T extends Comparable<T>> T pick(T a, T b) {
        return a.compareTo(b) < 0 ? a : b;
    }
}
// in main:
System.out.println(Tool.pick(12, 7) + " " + Tool.pick("mango", "apple"));`,options:["7 apple","12 mango","7 mango","12 apple"],answer:0,hints:["a.compareTo(b) is negative when a comes before b. Which of the two does pick return then?","pick returns the smaller one. For Strings, smaller means earlier in the dictionary."],explain:"pick returns the smaller of the two: 7 is less than 12, and apple comes before mango. One generic method does both."},{q:"Program: Who has passed?",program:{kind:"write",id:"t4Pass",title:"Who has passed?",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["read three results typed as ",e.jsx("code",{children:"name,mark"}),", keep them in ",e.jsx("code",{children:"result.txt"}),", then read the file and print the names of those with 40 or more, and how many passed."]})," Ask with ",e.jsx("code",{children:"Result: "})," three times. Print ",e.jsx("code",{children:"Pass: ..."})," for each one who passed and ",e.jsx("code",{children:"Passed: ..."})," at the end."]}),hints:['Writing: a for loop that runs three times, with out.println(sc.nextLine()); inside. Reading: line.split(",") gives the name and the mark.',"int mark = Integer.parseInt(part[1]); then if (mark >= 40) print part[0] and add 1 to the counter."],tests:[{inputs:["Asha,91","Ravi,35","Meena,40"],expect:`Result: Asha,91
Result: Ravi,35
Result: Meena,40
Pass: Asha
Pass: Meena
Passed: 2`},{inputs:["Bala,12","Devi,39","Kumar,20"],expect:`Result: Bala,12
Result: Devi,39
Result: Kumar,20
Passed: 0`,hidden:!0,why:"Nobody has passed: the count is 0."},{inputs:["Anu,100","Joe,41","Sam,0"],expect:`Result: Anu,100
Result: Joe,41
Result: Sam,0
Pass: Anu
Pass: Joe
Passed: 2`,hidden:!0,why:"Other names and marks."}],requires:[{re:/new\s+FileWriter\s*\(/,msg:"Keep the results in a file."},{re:/new\s+File(Reader)?\s*\(/,msg:"Read the results back from the file."},{re:/\.\s*split\s*\(/,msg:'Cut each line at the comma with split(",").'}],solution:`// Everything for files and streams is in the package java.io; the * brings in all of it.
import java.io.*;
import java.util.Scanner;

public class Main {
    // main starts the program. IOException: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);
        // Open the file for writing. PrintWriter gives println; the file is closed by itself at the end of the block.
        try (PrintWriter out = new PrintWriter(new FileWriter("result.txt"))) {
            // Three results, one line of the file for each.
            for (int i = 1; i <= 3; i++) {
                System.out.print("Result: ");
                // What the user types goes straight into the file.
                out.println(sc.nextLine());
            }
        }
        int passed = 0;
        // Open the file for reading. BufferedReader gives readLine(); the file is closed by itself at the end.
        try (BufferedReader in = new BufferedReader(new FileReader("result.txt"))) {
            // Holds one line of the file at a time.
            String line;
            // Read a line into line, and go on as long as there was one. null means the end of the file.
            while ((line = in.readLine()) != null) {
                // part[0] is the name, part[1] is the mark (still text).
                String[] part = line.split(",");
                // Turn the text into a number before comparing it.
                int mark = Integer.parseInt(part[1]);
                // 40 itself is a pass.
                if (mark >= 40) {
                    System.out.println("Pass: " + part[0]);
                    // One more student has passed.
                    passed++;
                }
            }
        }
        System.out.println("Passed: " + passed);
    }
}`}},{q:"Program: Search the phone book",program:{kind:"write",id:"t4Phone",title:"Search the phone book",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["the file ",e.jsx("code",{children:"phone.txt"})," holds three lines: ",e.jsx("code",{children:"Asha 101"}),", ",e.jsx("code",{children:"Ravi 205"})," and ",e.jsx("code",{children:"Meena 330"}),". The user types a name: find the number in the file, or say that it is not there."]})," Write the three lines to the file first. Ask with ",e.jsx("code",{children:"Name: "}),". Print, for example, ",e.jsx("code",{children:"Ravi: 205"}),", or ",e.jsx("code",{children:"Kumar is not in the book"}),"."]}),hints:['Keep String number = ""; before the loop. For each line, cut it at the space and compare the first piece with the name, using equals.',"Decide only after the loop: if number is still empty, the name was not in the file. Inside the loop you have not seen all the lines yet."],tests:[{inputs:["Ravi"],expect:`Name: Ravi
Ravi: 205`},{inputs:["Asha"],expect:`Name: Asha
Asha: 101`,hidden:!0,why:"The first line of the file."},{inputs:["Meena"],expect:`Name: Meena
Meena: 330`,hidden:!0,why:"The last line of the file."},{inputs:["Kumar"],expect:`Name: Kumar
Kumar is not in the book`,hidden:!0,why:"A name that is not in the file."}],requires:[{re:/new\s+FileWriter\s*\(/,msg:"Write the three lines to phone.txt."},{re:/new\s+File(Reader)?\s*\(/,msg:"Look for the name in the file."},{re:/\.\s*(equals|equalsIgnoreCase|startsWith)\s*\(/,msg:"Compare the names with equals."}],solution:`// Everything for files and streams is in the package java.io; the * brings in all of it.
import java.io.*;
import java.util.Scanner;

public class Main {
    // main starts the program. IOException: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws IOException {
        // Open the file for writing. PrintWriter gives println; the file is closed by itself at the end of the block.
        try (PrintWriter out = new PrintWriter(new FileWriter("phone.txt"))) {
            // One person on each line: the name, a space, the number.
            out.println("Asha 101");
            // The second person.
            out.println("Ravi 205");
            // The third person.
            out.println("Meena 330");
        }
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        // nextLine() reads the whole line the user types; it is stored in name.
        String name = sc.nextLine();
        // Empty means: not found so far.
        String number = "";
        // Open the file for reading. BufferedReader gives readLine(); the file is closed by itself at the end.
        try (BufferedReader in = new BufferedReader(new FileReader("phone.txt"))) {
            // Holds one line of the file at a time.
            String line;
            // Read a line into line, and go on as long as there was one. null means the end of the file.
            while ((line = in.readLine()) != null) {
                // Cut the line at the space: name and number.
                String[] part = line.split(" ");
                // The right line? Remember its number.
                if (part[0].equals(name)) number = part[1];
            }
        }
        // Only now have we seen every line of the file.
        if (number.equals("")) {
            System.out.println(name + " is not in the book");
        } else {
            System.out.println(name + ": " + number);
        }
    }
}`}},{q:"Program: A copy in capitals",program:{kind:"write",id:"t4Upper",title:"A copy in capitals",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write two lines typed by the user to ",e.jsx("code",{children:"draft.txt"}),". Then read ",e.jsx("code",{children:"draft.txt"})," and write every line in capital letters to ",e.jsx("code",{children:"final.txt"}),". Print ",e.jsx("code",{children:"final.txt"})," at the end."]})," Ask with ",e.jsx("code",{children:"Line 1: "})," and ",e.jsx("code",{children:"Line 2: "}),". Put ",e.jsx("code",{children:"1. "})," and ",e.jsx("code",{children:"2. "})," in front of the lines in final.txt."]}),hints:["Two files can be open together: try (reader for draft.txt; writer for final.txt) { ... } with a semicolon between them.",'For each line: n++; and out.println(n + ". " + line.toUpperCase()); Then open final.txt with a third try and print its lines.'],tests:[{inputs:["exam on monday","bring your id"],expect:`Line 1: exam on monday
Line 2: bring your id
1. EXAM ON MONDAY
2. BRING YOUR ID`},{inputs:["Hello","World 7"],expect:`Line 1: Hello
Line 2: World 7
1. HELLO
2. WORLD 7`,hidden:!0,why:"Other lines must work too."}],requires:[{re:/new\s+File(Reader)?\s*\(\s*"draft\.txt"/,msg:"Read draft.txt."},{re:/new\s+FileWriter\s*\(\s*"final\.txt"/,msg:"Write the capitals to final.txt."},{re:/new\s+File(Reader)?\s*\(\s*"final\.txt"/,msg:"Print what is in final.txt."},{re:/toUpperCase\s*\(\s*\)/,msg:"Use toUpperCase()."}],solution:`// Everything for files and streams is in the package java.io; the * brings in all of it.
import java.io.*;
import java.util.Scanner;

public class Main {
    // main starts the program. IOException: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);
        // Open the file for writing. PrintWriter gives println; the file is closed by itself at the end of the block.
        try (PrintWriter out = new PrintWriter(new FileWriter("draft.txt"))) {
            System.out.print("Line 1: ");
            // The first line goes into draft.txt.
            out.println(sc.nextLine());
            System.out.print("Line 2: ");
            // The second line goes after it.
            out.println(sc.nextLine());
        }
        int n = 0;
        // Two files in one try: the first is read. A semicolon separates them.
        try (BufferedReader in = new BufferedReader(new FileReader("draft.txt"));
             // The second is written. Both are closed at the end.
             PrintWriter out = new PrintWriter(new FileWriter("final.txt"))) {
            // Holds one line of the file at a time.
            String line;
            // Read a line into line, and go on as long as there was one. null means the end of the file.
            while ((line = in.readLine()) != null) {
                // The number of this line.
                n++;
                // toUpperCase() gives the text in capital letters.
                out.println(n + ". " + line.toUpperCase());
            }
        }
        // Open the file for reading. BufferedReader gives readLine(); the file is closed by itself at the end.
        try (BufferedReader in = new BufferedReader(new FileReader("final.txt"))) {
            // Holds one line of the file at a time.
            String line;
            // Read a line into line, and go on as long as there was one. null means the end of the file.
            while ((line = in.readLine()) != null) {
                System.out.println(line);
            }
        }
    }
}`}},{q:"Program: Copy byte by byte",program:{kind:"write",id:"t4Bytes",title:"Copy byte by byte",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write a text typed by the user to ",e.jsx("code",{children:"one.txt"}),", then copy the file to ",e.jsx("code",{children:"two.txt"})," byte by byte, as you would copy a photo. Count the bytes and the letters a."]})," Ask with ",e.jsx("code",{children:"Text: "}),". The letter a is stored as the number 97, which you can write as ",e.jsx("code",{children:"'a'"}),". Print ",e.jsx("code",{children:"Bytes: ..."}),", ",e.jsx("code",{children:"Letters a: ..."})," and ",e.jsx("code",{children:"Size of the copy: ..."}),"."]}),hints:["FileInputStream reads one byte: in.read() gives a number, or -1 at the end. The loop is while ((b = in.read()) != -1).",`In the loop: out.write(b); then add 1 to bytes, and if (b == 'a') add 1 to the letters. At the end new File("two.txt").length() is the size.`],tests:[{inputs:["banana"],expect:`Text: banana
Bytes: 6
Letters a: 3
Size of the copy: 6`},{inputs:["Java class"],expect:`Text: Java class
Bytes: 10
Letters a: 3
Size of the copy: 10`,hidden:!0,why:"A space is a byte too, and J is not a."},{inputs:["sky"],expect:`Text: sky
Bytes: 3
Letters a: 0
Size of the copy: 3`,hidden:!0,why:"No letter a at all."}],requires:[{re:/FileInputStream\s*\(/,msg:"Read with a FileInputStream: byte by byte."},{re:/FileOutputStream\s*\(/,msg:"Write with a FileOutputStream."},{re:/!=\s*-\s*1/,msg:"Stop when read() gives -1."}],solution:`// Everything for files and streams is in the package java.io; the * brings in all of it.
import java.io.*;
import java.util.Scanner;

public class Main {
    // main starts the program. IOException: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Text: ");
        // nextLine() reads the whole line the user types; it is stored in text.
        String text = sc.nextLine();
        // The file that will be copied.
        try (FileWriter w = new FileWriter("one.txt")) {
            // write() adds no new line at the end.
            w.write(text);
        }
        int bytes = 0;
        int letters = 0;
        // A byte stream carries any file: text, a photo, a song.
        try (FileInputStream in = new FileInputStream("one.txt");
             // The copy goes here.
             FileOutputStream out = new FileOutputStream("two.txt")) {
            // read() gives each byte as a number.
            int b;
            // Take one byte and stop when read() gives -1: the end of the file.
            while ((b = in.read()) != -1) {
                // Put the same byte into the copy.
                out.write(b);
                // One more byte copied.
                bytes++;
                // 'a' is the number 97, so it can be compared with b.
                if (b == 'a') letters++;
            }
        }
        System.out.println("Bytes: " + bytes);
        System.out.println("Letters a: " + letters);
        // Ask the disk for the size of the new file.
        System.out.println("Size of the copy: " + new File("two.txt").length());
    }
}`}},{q:"Program: Two phones, one battery?",program:{kind:"write",id:"t4Battery",title:"Two phones, one battery?",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write ",e.jsx("code",{children:"Phone"})," with a method ",e.jsx("code",{children:"shallow()"})," and a method ",e.jsx("code",{children:"deep()"}),". Main copies a phone both ways and then changes the charge of the first phone: only the deep copy keeps the old charge."]})," The class Battery is ready. Phone has a Battery ",e.jsx("code",{children:"battery"})," and a constructor for it. Both methods return a Phone."]}),hints:["shallow() is one line: return (Phone) super.clone(); Both phones then point to the same Battery.","deep() starts the same way, Phone p = (Phone) super.clone(); and then gives p a battery of its own: p.battery = battery.copy(); and return p;"],tests:[{inputs:["20"],expect:`New charge: 20
First: 20
Shallow: 20
Deep: 80`},{inputs:["5"],expect:`New charge: 5
First: 5
Shallow: 5
Deep: 80`,hidden:!0,why:"The new charge comes from the user."}],requires:[{re:/class\s+Phone\s+implements\s+Cloneable\b/,msg:"Phone must implement Cloneable."},{re:/super\s*\.\s*clone\s*\([\s\S]*super\s*\.\s*clone\s*\([\s\S]*super\s*\.\s*clone\s*\(/,msg:"Both methods of Phone start with super.clone()."},{re:/battery\s*\.\s*copy\s*\(\s*\)|new\s+Battery\s*\([^()]*battery\s*\.\s*charge/,msg:"The deep copy needs its own battery: battery.copy()."}],starter:`import java.util.Scanner;

class Battery implements Cloneable {
    int charge;

    Battery(int charge) {
        this.charge = charge;
    }

    Battery copy() throws CloneNotSupportedException {
        return (Battery) super.clone();
    }
}

// Write the class Phone here.


public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("New charge: ");
        int charge = sc.nextInt();
        Phone first = new Phone(new Battery(80));
        Phone s = first.shallow();
        Phone d = first.deep();
        first.battery.charge = charge;
        System.out.println("First: " + first.battery.charge);
        System.out.println("Shallow: " + s.battery.charge);
        System.out.println("Deep: " + d.battery.charge);
    }
}`,solution:`import java.util.Scanner;

// Cloneable: a battery may be copied.
class Battery implements Cloneable {
    // A field of type int: every object has its own charge.
    int charge;

    // The constructor of Battery: it fills the fields when an object is made.
    Battery(int charge) {
        // this.charge is the field; charge alone is the parameter.
        this.charge = charge;
    }

    // Copies one battery.
    Battery copy() throws CloneNotSupportedException {
        // An int field is copied by value: nothing more to do.
        return (Battery) super.clone();
    }
}

// Cloneable: a phone may be copied too.
class Phone implements Cloneable {
    // An object inside the object: a field that holds a reference.
    Battery battery;

    // The constructor of Phone: it fills the fields when an object is made.
    Phone(Battery battery) {
        // this.battery is the field; battery alone is the parameter.
        this.battery = battery;
    }

    // Copies the fields as they are: the battery is shared.
    Phone shallow() throws CloneNotSupportedException {
        // One new phone, but no new battery.
        return (Phone) super.clone();
    }

    // Copies the phone and the battery inside it.
    Phone deep() throws CloneNotSupportedException {
        // Start with a shallow copy.
        Phone p = (Phone) super.clone();
        // Then give it a battery of its own.
        p.battery = battery.copy();
        // Phone and battery are both new now.
        return p;
    }
}

public class Main {
    // main starts the program. CloneNotSupportedException: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws CloneNotSupportedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("New charge: ");
        int charge = sc.nextInt();
        // The first phone starts with a charge of 80.
        Phone first = new Phone(new Battery(80));
        // Shares the battery of the first phone.
        Phone s = first.shallow();
        // Has a battery of its own, with 80.
        Phone d = first.deep();
        // Change the battery of the first phone.
        first.battery.charge = charge;
        System.out.println("First: " + first.battery.charge);
        System.out.println("Shallow: " + s.battery.charge);
        System.out.println("Deep: " + d.battery.charge);
    }
}`}},{q:"Program: Add up the hidden numbers",program:{kind:"write",id:"t4Secret",title:"Add up the hidden numbers",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write the method ",e.jsx("code",{children:"total(Object o)"})," in a class ",e.jsx("code",{children:"Adder"}),": it adds up all the int fields of any object, private ones too, without knowing the class."]})," The classes Bill and Player are ready. A field that is not an int must be left out. Main prints the two totals."]}),hints:["Go through the fields with for (Field f : o.getClass().getDeclaredFields()). A private field must be opened first: f.setAccessible(true);","if (f.getType() == int.class) sum = sum + f.getInt(o); The type test leaves out the String fields."],tests:[{inputs:[],expect:`Bill: 88
Player: 50`}],requires:[{re:/class\s+Adder\b/,msg:"Write the class Adder."},{re:/getDeclaredFields\s*\(\s*\)/,msg:"Ask the class for its fields: getDeclaredFields()."},{re:/setAccessible\s*\(\s*true\s*\)/,msg:"Open the private fields with setAccessible(true)."}],forbids:[{re:/\b(88|50)\b/,msg:"Let Java add the fields: do not type the totals yourself."}],starter:`import java.lang.reflect.Field;

class Bill {
    private int rice = 60;
    private String shop = "Anbu Stores";
    private int milk = 28;
}

class Player {
    private String name = "Devi";
    private int runs = 45;
    private int catches = 2;
    private int wickets = 3;
}

// Write the class Adder here.


public class Main {
    public static void main(String[] args) throws Exception {
        System.out.println("Bill: " + Adder.total(new Bill()));
        System.out.println("Player: " + Adder.total(new Player()));
    }
}`,solution:`// Field is in the package java.lang.reflect.
import java.lang.reflect.Field;

// The class Bill.
class Bill {
    // A private field of type int with its value.
    private int rice = 60;
    // A private field of type String with its value.
    private String shop = "Anbu Stores";
    // A private field of type int with its value.
    private int milk = 28;
}

// The class Player.
class Player {
    // A private field of type String with its value.
    private String name = "Devi";
    // A private field of type int with its value.
    private int runs = 45;
    // A private field of type int with its value.
    private int catches = 2;
    // A private field of type int with its value.
    private int wickets = 3;
}

// The class Adder.
class Adder {
    // Object: any class may come in. Reflection can throw exceptions.
    static int total(Object o) throws Exception {
        int sum = 0;
        // Every field written in the object's class, one by one.
        for (Field f : o.getClass().getDeclaredFields()) {
            // Only the int fields: a String cannot be added up.
            if (f.getType() == int.class) {
                // Open the private field.
                f.setAccessible(true);
                // getInt(o) reads this field in the object o.
                sum = sum + f.getInt(o);
            }
        }
        // All int fields have been added.
        return sum;
    }
}

public class Main {
    // main starts the program. Exception: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws Exception {
        System.out.println("Bill: " + Adder.total(new Bill()));
        System.out.println("Player: " + Adder.total(new Player()));
    }
}`}},{q:"Program: Type the name of the method",program:{kind:"write",id:"t4Calc",title:"Type the name of the method",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["the class ",e.jsx("code",{children:"Calc"})," has the methods ",e.jsx("code",{children:"add"}),", ",e.jsx("code",{children:"subtract"})," and ",e.jsx("code",{children:"multiply"}),", each for two whole numbers. The user types a method's name and two numbers: call that method by its name, with no if and no switch."]})," Print ",e.jsx("code",{children:"Answer: ..."}),", or, for a name that is not in Calc, ",e.jsx("code",{children:"Calc cannot ..."})," with the name."]}),hints:["getMethod needs the name and the types of the parameters: Calc.class.getMethod(name, int.class, int.class)","Object answer = m.invoke(new Calc(), a, b); calls it. A wrong name throws NoSuchMethodException in getMethod: catch it and print the message."],tests:[{inputs:["add","12","30"],expect:`Method: add
a: 12
b: 30
Answer: 42`},{inputs:["multiply","6","7"],expect:`Method: multiply
a: 6
b: 7
Answer: 42`,hidden:!0,why:"Every method of Calc can be called by its name."},{inputs:["subtract","5","9"],expect:`Method: subtract
a: 5
b: 9
Answer: -4`,hidden:!0,why:"The order of the two numbers matters."},{inputs:["divide","8","2"],expect:`Method: divide
a: 8
b: 2
Calc cannot divide`,hidden:!0,why:"There is no method divide: catch NoSuchMethodException."}],requires:[{re:/getMethod\s*\(/,msg:"Find the method by its name with getMethod."},{re:/\.\s*invoke\s*\(/,msg:"Call the method with invoke."}],forbids:[{re:/\bif\s*\(|\bswitch\s*\(/,msg:"Do it without if and switch: reflection finds the method."}],starter:`import java.lang.reflect.Method;
import java.util.Scanner;

class Calc {
    public int add(int a, int b) {
        return a + b;
    }

    public int subtract(int a, int b) {
        return a - b;
    }

    public int multiply(int a, int b) {
        return a * b;
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        System.out.print("Method: ");
        String name = sc.nextLine();
        System.out.print("a: ");
        int a = sc.nextInt();
        System.out.print("b: ");
        int b = sc.nextInt();
        // find the method by its name, call it, and print the answer

    }
}`,solution:`// Method is in the package java.lang.reflect.
import java.lang.reflect.Method;
import java.util.Scanner;

// The class Calc.
class Calc {
    // public: getMethod finds only public methods.
    public int add(int a, int b) {
        // The sum goes back to the caller.
        return a + b;
    }

    // Takes b away from a.
    public int subtract(int a, int b) {
        // The order matters: a first.
        return a - b;
    }

    // Multiplies the two numbers.
    public int multiply(int a, int b) {
        // The product goes back to the caller.
        return a * b;
    }
}

public class Main {
    // main starts the program. Exception: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        System.out.print("Method: ");
        // nextLine() reads the whole line the user types; it is stored in name.
        String name = sc.nextLine();
        System.out.print("a: ");
        int a = sc.nextInt();
        System.out.print("b: ");
        int b = sc.nextInt();
        // The search below may fail, so it stands in a try.
        try {
            // Look for a method with this name and two int parameters.
            Method m = Calc.class.getMethod(name, int.class, int.class);
            // Call it on a new Calc object with a and b.
            Object answer = m.invoke(new Calc(), a, b);
            System.out.println("Answer: " + answer);
        // Java jumps here when Calc has no such method.
        } catch (NoSuchMethodException e) {
            System.out.println("Calc cannot " + name);
        }
    }
}`}},{q:"Program: The shop that remembers its bills",program:{kind:"write",id:"t4Bills",title:"The shop that remembers its bills",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["save a list of bills in ",e.jsx("code",{children:"bills.dat"})," with one call, forget the list, load it again, and print the number of bills, their total and the largest."]})," Write a class ",e.jsx("code",{children:"Bill"})," with a String ",e.jsx("code",{children:"item"})," and an int ",e.jsx("code",{children:"price"}),". The list has ",e.jsx("code",{children:"Rice"})," 60, ",e.jsx("code",{children:"Oil"})," 140 and a third bill typed by the user: ask with ",e.jsx("code",{children:"Item: "})," and ",e.jsx("code",{children:"Price: "}),". Print ",e.jsx("code",{children:"Bills: ..."}),", ",e.jsx("code",{children:"Total: ..."})," and ",e.jsx("code",{children:"Largest: ..."})," (the item)."]}),hints:["Bill must implement Serializable. An ArrayList is one object, so out.writeObject(list); saves every bill in it.","ArrayList<Bill> loaded = (ArrayList<Bill>) in.readObject(); Then go through loaded: add up the prices, and keep the bill with the largest price so far."],tests:[{inputs:["Sugar","45"],expect:`Item: Sugar
Price: 45
Bills: 3
Total: 245
Largest: Oil`},{inputs:["Ghee","300"],expect:`Item: Ghee
Price: 300
Bills: 3
Total: 500
Largest: Ghee`,hidden:!0,why:"The typed bill can be the largest."},{inputs:["Salt","0"],expect:`Item: Salt
Price: 0
Bills: 3
Total: 200
Largest: Oil`,hidden:!0,why:"A bill of 0 still counts as a bill."}],requires:[{re:/class\s+Bill\s+implements\s+(java\.io\.)?Serializable\b/,msg:"Bill must implement Serializable."},{re:/writeObject\s*\(/,msg:"Save the list with writeObject."},{re:/readObject\s*\(/,msg:"Load the list with readObject."}],solution:`// Everything for files and streams is in the package java.io; the * brings in all of it.
import java.io.*;
// ArrayList is in the package java.util.
import java.util.ArrayList;
import java.util.Scanner;

// Every object in the list must be Serializable.
class Bill implements Serializable {
    // A field of type String: every object has its own item.
    String item;
    // A field of type int: every object has its own price.
    int price;

    // The constructor of Bill: it fills the fields when an object is made.
    Bill(String item, int price) {
        // this.item is the field; item alone is the parameter.
        this.item = item;
        // this.price is the field; price alone is the parameter.
        this.price = price;
    }
}

public class Main {
    // Tells the compiler that we know about the cast to ArrayList<Bill>.
    @SuppressWarnings("unchecked")
    // main starts the program. IOException, ClassNotFoundException: checked exceptions that main passes on instead of catching.
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Item: ");
        // nextLine() reads the whole line the user types; it is stored in item.
        String item = sc.nextLine();
        System.out.print("Price: ");
        int price = sc.nextInt();
        // A list that takes only Bill objects.
        ArrayList<Bill> list = new ArrayList<>();
        // The first bill.
        list.add(new Bill("Rice", 60));
        // The second bill.
        list.add(new Bill("Oil", 140));
        // The bill the user typed.
        list.add(new Bill(item, price));
        // An ObjectOutputStream turns an object into bytes; the FileOutputStream puts them in the file.
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("bills.dat"))) {
            // One call saves the list and every bill in it.
            out.writeObject(list);
        }
        // Forget the list: from here on it is only in the file.
        list = null;
        // The way back: bytes from the file, and an object out of the ObjectInputStream.
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("bills.dat"))) {
            // The cast says what kind of object was saved.
            list = (ArrayList<Bill>) in.readObject();
        }
        int total = 0;
        // Start with the first bill as the largest so far.
        Bill best = list.get(0);
        // Look at every bill in the loaded list.
        for (Bill b : list) {
            // Add its price to the total.
            total += b.price;
            // A larger price? Then this is the new largest bill.
            if (b.price > best.price) best = b;
        }
        System.out.println("Bills: " + list.size());
        System.out.println("Total: " + total);
        System.out.println("Largest: " + best.item);
    }
}`}},{q:"Program: A pile of anything",program:{kind:"write",id:"t4Pile",title:"A pile of anything",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write a generic class ",e.jsx("code",{children:"Pile<T>"}),": what is put on last comes off first, like plates. Main uses it to print three words backwards and to take a number off another pile."]})," Pile has a method ",e.jsx("code",{children:"put(T item)"}),", a method ",e.jsx("code",{children:"take()"})," that removes the top item and returns it, and a method ",e.jsx("code",{children:"isEmpty()"}),". Keep the items in an ArrayList."]}),hints:["class Pile<T> { ArrayList<T> items = new ArrayList<>(); ... } The top of the pile is the end of the list: number items.size() - 1.","T take() { return items.remove(items.size() - 1); }  remove(position) takes the item out and also gives it back. isEmpty() is return items.isEmpty();"],tests:[{inputs:["one","two","three"],expect:`Word: one
Word: two
Word: three
three two one
Double of the top: 50`},{inputs:["Asha","Ravi","Meena"],expect:`Word: Asha
Word: Ravi
Word: Meena
Meena Ravi Asha
Double of the top: 50`,hidden:!0,why:"Other words must come out backwards too."}],requires:[{re:/class\s+Pile\s*<\s*[A-Z]\w*\s*>/,msg:"Give Pile a type parameter: class Pile<T>."},{re:/ArrayList\s*<\s*[A-Z]\w*\s*>/,msg:"Keep the items in an ArrayList<T>."}],starter:`import java.util.ArrayList;
import java.util.Scanner;

// Write the class Pile here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Pile<String> words = new Pile<>();
        for (int i = 1; i <= 3; i++) {
            System.out.print("Word: ");
            words.put(sc.nextLine());
        }
        while (!words.isEmpty()) {
            System.out.print(words.take() + " ");
        }
        System.out.println();
        Pile<Integer> plates = new Pile<>();
        plates.put(10);
        plates.put(25);
        int top = plates.take() * 2;
        System.out.println("Double of the top: " + top);
    }
}`,solution:`// ArrayList is in the package java.util.
import java.util.ArrayList;
import java.util.Scanner;

// T is the type of the things on this pile.
class Pile<T> {
    // The end of the list is the top of the pile.
    ArrayList<T> items = new ArrayList<>();

    // Puts one item on the top.
    void put(T item) {
        // add() puts it at the end of the list.
        items.add(item);
    }

    // Takes the top item off and gives it back.
    T take() {
        // remove(position) removes the item and returns it.
        return items.remove(items.size() - 1);
    }

    // Is there nothing left?
    boolean isEmpty() {
        // The list knows whether it is empty.
        return items.isEmpty();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // A pile of Strings.
        Pile<String> words = new Pile<>();
        // Read three words and pile them up.
        for (int i = 1; i <= 3; i++) {
            System.out.print("Word: ");
            // The newest word lies on the top.
            words.put(sc.nextLine());
        }
        // Take words off until the pile is empty.
        while (!words.isEmpty()) {
            // The last word comes out first.
            System.out.print(words.take() + " ");
        }
        System.out.println();
        // The same class, now for whole numbers.
        Pile<Integer> plates = new Pile<>();
        // The lower number.
        plates.put(10);
        // The upper number.
        plates.put(25);
        // take() gives an Integer, so no cast is needed.
        int top = plates.take() * 2;
        System.out.println("Double of the top: " + top);
    }
}`}},{q:"Program: Above the average, for any numbers",program:{kind:"write",id:"t4Above",title:"Above the average, for any numbers",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write two generic methods in a class ",e.jsx("code",{children:"Stats"}),", for arrays of any kind of number: ",e.jsx("code",{children:"average"})," gives the average, and ",e.jsx("code",{children:"above"})," counts the numbers larger than the average."]})," Both work only for numbers: use the bounded type ",e.jsx("code",{children:"<T extends Number>"}),". Main sends them whole-number marks and decimal heights."]}),hints:["static <T extends Number> double average(T[] items) A plain T has no arithmetic, but every Number has doubleValue().","average: add up x.doubleValue() in a loop and divide by items.length. above: first double avg = average(items); then count the items with x.doubleValue() > avg."],tests:[{inputs:["90"],expect:`Last mark: 90
Average mark: 75.0
Above it: 2
Heights above average: 1`},{inputs:["10"],expect:`Last mark: 10
Average mark: 55.0
Above it: 3
Heights above average: 1`,hidden:!0,why:"The last mark changes the average and the count."}],requires:[{re:/<\s*[A-Z]\w*\s+extends\s+Number\s*>[\s\S]*<\s*[A-Z]\w*\s+extends\s+Number\s*>/,msg:"Give both methods the bounded type <T extends Number>."},{re:/doubleValue\s*\(\s*\)/,msg:"Turn each item into a double with doubleValue()."}],starter:`import java.util.Scanner;

// Write the class Stats here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Last mark: ");
        int last = sc.nextInt();
        Integer[] marks = {60, 70, 80, last};
        Double[] heights = {1.5, 1.5, 1.8};
        System.out.println("Average mark: " + Stats.average(marks));
        System.out.println("Above it: " + Stats.above(marks));
        System.out.println("Heights above average: " + Stats.above(heights));
    }
}`,solution:`import java.util.Scanner;

// A class for the two methods.
class Stats {
    // T may be Integer, Double or any other child of Number.
    static <T extends Number> double average(T[] items) {
        // A double, so that decimals are kept.
        double sum = 0;
        // Add up every item.
        for (T x : items) {
            // Every Number has doubleValue(): that is what the bound gives us.
            sum = sum + x.doubleValue();
        }
        // The sum divided by how many there are.
        return sum / items.length;
    }

    // Counts the items above the average.
    static <T extends Number> int above(T[] items) {
        // Work out the average once, before the loop.
        double avg = average(items);
        int n = 0;
        // Compare every item with it.
        for (T x : items) {
            // Larger than the average, not equal to it.
            if (x.doubleValue() > avg) n++;
        }
        // How many were above.
        return n;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Last mark: ");
        int last = sc.nextInt();
        // Integer, not int: T must be a class.
        Integer[] marks = {60, 70, 80, last};
        // The same methods work for decimals.
        Double[] heights = {1.5, 1.5, 1.8};
        System.out.println("Average mark: " + Stats.average(marks));
        System.out.println("Above it: " + Stats.above(marks));
        System.out.println("Heights above average: " + Stats.above(heights));
    }
}`}}];function c(i){return e.jsx(s,{...i,unitId:"UnitT4A_2",crumb:"UNIT IV › ASSIGNMENT 2",title:"Assignment 2: Logic and Coding",about:"Syllabus Unit IV: trace programs with files, copies, reflection, saved objects and generics, then write ten programs that think. In a traced program, the lines under // in main: are inside main.",minutes:120,quiz:n})}const p=n,m=Object.fromEntries(n.filter(i=>i.program).map(i=>[i.program.id,i.program]));export{m as EXERCISES,p as QUESTIONS,c as default};
