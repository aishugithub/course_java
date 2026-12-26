import{j as e,r as u}from"./index-BbVPAbyE.js";import{L as T,P as p,K as m,N as C}from"./Lesson-oks5YP7e.js";import{E as O}from"./ExamAnswer-CsmfTb_q.js";import{T as t,C as w,t as y,M as F}from"./CodeExercise-BXF8UIzw.js";import"./programs-DixL9Ug8.js";const b=(a,c=t.navy)=>({padding:"6px 12px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13,border:`1.5px solid ${a?c:t.border}`,background:a?c:t.card,color:a?"#fff":t.slate}),x=[["Stream",t.blue,"A flow of data between a program and a source or destination such as a file. Character streams (Reader, Writer) carry text; byte streams (InputStream, OutputStream) carry raw bytes.","Water in a pipe",'new FileReader("marks.txt")'],["try-with-resources",t.blue,"A try statement that opens a resource in its ( ) and closes it automatically at the end, even after an exception.","A door that closes itself",'try (FileWriter w = new FileWriter("a.txt")) { ... }'],["Shallow copy",t.orange,"A new object whose fields are copied as they are, so the inner objects are shared by the original and the copy. This is what super.clone() makes.","Two people with keys to one house","return (Student) super.clone();"],["Deep copy",t.green,"A new object whose inner objects are copied too, so the original and the copy share nothing that can change.","Two people, two houses","copy.home = (Address) home.clone();"],["Reflection",t.purple,"The ability of a running program to examine and use classes, fields, methods and constructors through the Class object and the package java.lang.reflect.","Looking in a mirror","Class<?> c = obj.getClass();"],["Serialization",t.teal,"Converting the state of an object into a stream of bytes so that it can be saved in a file or sent over a network. The reverse is deserialization.","Freezing food, and thawing it later","out.writeObject(s);"],["transient",t.red,"A keyword for a field that must not be serialized. After deserialization it has the default value: 0, false or null.","A page left out of the photocopy","transient String password;"],["Generics",t.purple,"Classes, interfaces and methods with type parameters, so that the same code works for many types and the compiler checks the type.","A box whose label says what may go in","class Box<T> { T item; }"]];function S(){const[a,c]=u.useState({});return e.jsx("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",margin:"6px 0 10px"},children:x.map(([n,i,o,l,s],r)=>e.jsx("div",{onClick:()=>c({...a,[r]:!a[r]}),style:{cursor:"pointer",minHeight:150,border:`2px solid ${i}`,borderRadius:14,padding:"12px 14px",background:a[r]?y(i,"0C"):t.card},children:a[r]?e.jsxs("div",{style:{fontSize:13.5,color:t.slate,lineHeight:1.55},children:[e.jsx("div",{style:{fontWeight:700,color:i,marginBottom:3},children:n}),o,e.jsxs("div",{style:{marginTop:6},children:["🌍 ",l]}),e.jsx("div",{style:{marginTop:6,fontFamily:w,fontSize:12.5,color:t.navy,background:t.codeBg,borderRadius:6,padding:"3px 7px"},children:s})]}):e.jsxs("div",{style:{height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",gap:6},children:[e.jsx("div",{style:{fontSize:18,fontWeight:700,color:i,textAlign:"center"},children:n}),e.jsx("div",{style:{fontSize:12,color:t.muted},children:"Say the definition aloud, then tap"})]})},n))})}const f={sd:{a:"Shallow copy",b:"Deep copy",rows:[["Copies the fields only; inner objects are shared","a"],["Copies the inner objects as well","b"],["A change inside a shared object shows in both","a"],["A change in one never shows in the other","b"],["super.clone() alone is enough","a"],["super.clone() plus a clone of each inner object","b"],["Faster, uses less memory","a"],["Slower, uses more memory","b"]]},cb:{a:"Character stream",b:"Byte stream",rows:[["Carries 16-bit characters","a"],["Carries 8-bit bytes","b"],["Parent classes Reader and Writer","a"],["Parent classes InputStream and OutputStream","b"],["For text files","a"],["For images, audio and saved objects","b"],["FileReader, FileWriter","a"],["FileInputStream, FileOutputStream","b"]]},ds:{a:"Serialization",b:"Deserialization",rows:[["Object to bytes","a"],["Bytes to object","b"],["ObjectOutputStream, writeObject()","a"],["ObjectInputStream, readObject()","b"],["May throw NotSerializableException","a"],["May throw ClassNotFoundException","b"],["Skips transient and static fields","a"],["Gives transient fields their default value","b"]]},sc:{a:"Serializable",b:"Cloneable",rows:[["In the package java.io","a"],["In the package java.lang","b"],["Allows an object to be written to a stream","a"],["Allows Object's clone() to copy the object","b"],["Missing: NotSerializableException","a"],["Missing: CloneNotSupportedException","b"],["Inner objects are saved automatically","a"],["Inner objects are shared unless cloned by hand","b"]]},rg:{a:"Raw ArrayList",b:"ArrayList<String>",rows:[["Holds objects of any type","a"],["Holds only Strings","b"],["get() returns Object: a cast is needed","a"],["get() returns String: no cast","b"],["Wrong type found at run time: ClassCastException","a"],["Wrong type found at compile time","b"],["Style before Java 5","a"],["Generics, since Java 5 (2004)","b"]]}};function j(){const[a,c]=u.useState("sd"),[n,i]=u.useState({}),o=f[a],l=s=>o.rows.filter(([r,d])=>n[a+r]===s&&d===s).map(([r])=>r);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:Object.entries(f).map(([s,r])=>e.jsxs("button",{onClick:()=>c(s),style:b(a===s),children:[r.a," vs ",r.b]},s))}),e.jsx("div",{style:{display:"grid",gap:6},children:o.rows.map(([s,r])=>{const d=n[a+s];return d===r?null:e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${d?t.red:t.border}`,borderRadius:10,padding:"6px 10px",background:t.card},children:[e.jsx("span",{style:{flex:"1 1 240px",fontSize:14},children:s}),e.jsxs("button",{onClick:()=>i({...n,[a+s]:"a"}),style:b(!1,t.purple),children:["← ",o.a]}),e.jsxs("button",{onClick:()=>i({...n,[a+s]:"b"}),style:b(!1,t.teal),children:[o.b," →"]}),d&&e.jsx("span",{style:{fontSize:12.5,color:t.red},children:"Not that one"})]},s)})}),e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",marginTop:12,fontSize:14},children:[e.jsx("thead",{children:e.jsx("tr",{children:[o.a,o.b].map((s,r)=>e.jsx("th",{style:{textAlign:"left",padding:"8px 10px",background:y(r?t.teal:t.purple,"14"),color:r?t.teal:t.purple,border:`1px solid ${t.border}`},children:s},s))})}),e.jsx("tbody",{children:Array.from({length:o.rows.length/2}).map((s,r)=>e.jsx("tr",{children:["a","b"].map(d=>e.jsx("td",{style:{padding:"7px 10px",border:`1px solid ${t.border}`,color:t.slate,background:t.card,height:22},children:l(d)[r]||""},d))},r))})]}),e.jsx("div",{style:{fontSize:13,color:t.muted,marginTop:6},children:"Sort every statement; the exam-ready table fills itself in."})]})}const h="LIKELY EXAM QUESTION · SYLLABUS UNIT IV",g=`java.io
|
+-- Character streams (text)
|     Reader  <-- InputStreamReader <-- FileReader,   BufferedReader
|     Writer  <-- OutputStreamWriter <-- FileWriter,  PrintWriter
|
+-- Byte streams (any data)
      InputStream   <-- FileInputStream,   ObjectInputStream
      OutputStream  <-- FileOutputStream,  ObjectOutputStream`,I=`import java.io.*;

public class Main {
    public static void main(String[] args) {
        try (PrintWriter out = new PrintWriter(new FileWriter("marks.txt"))) {
            out.println("Asha,91");
            out.println("Ravi,78");
        } catch (IOException e) {
            System.out.println("Cannot write: " + e.getMessage());
        }

        int total = 0;
        try (BufferedReader in = new BufferedReader(new FileReader("marks.txt"))) {
            String line;
            while ((line = in.readLine()) != null) {
                String[] part = line.split(",");
                System.out.println(part[0] + " scored " + part[1]);
                total = total + Integer.parseInt(part[1]);
            }
            System.out.println("Total = " + total);
        } catch (FileNotFoundException e) {
            System.out.println("marks.txt is missing");
        } catch (IOException e) {
            System.out.println("Cannot read: " + e.getMessage());
        }
    }
}`,A=`import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        try (FileOutputStream first = new FileOutputStream("a.bin")) {
            first.write(65);
            first.write(200);
        }
        try (FileInputStream in = new FileInputStream("a.bin");
             FileOutputStream out = new FileOutputStream("b.bin")) {
            int b;
            while ((b = in.read()) != -1) {
                out.write(b);
            }
        }
        System.out.println("Copied " + new File("b.bin").length() + " bytes");
    }
}`,R=`Shallow copy                        Deep copy

original --> [Employee]             original --> [Employee] --> [Address: Trichy]
                  |
                  v
             [Address]
                  ^
                  |
copy -----> [Employee]              copy ------> [Employee] --> [Address: Trichy]

one Address, shared                 two Addresses, separate`,E=`class Address implements Cloneable {
    String city;

    Address(String city) {
        this.city = city;
    }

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

    Employee shallowClone() throws CloneNotSupportedException {
        return (Employee) super.clone();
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
        Employee shallow = original.shallowClone();
        Employee deep = original.deepClone();
        original.address.city = "Chennai";
        System.out.println("Original: " + original.address.city);
        System.out.println("Shallow : " + shallow.address.city);
        System.out.println("Deep    : " + deep.address.city);
    }
}`,N=`import java.lang.reflect.*;

class Student {
    private String name = "Asha";
    private int marks = 91;

    public void show() {
        System.out.println(name + " " + marks);
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Class<?> c = Class.forName("Student");
        System.out.println("Class: " + c.getName());
        for (Field f : c.getDeclaredFields()) {
            System.out.println("Field: " + f.getName());
        }
        for (Method m : c.getDeclaredMethods()) {
            System.out.println("Method: " + m.getName());
        }
        Object s = c.getDeclaredConstructor().newInstance();
        Field f = c.getDeclaredField("marks");
        f.setAccessible(true);
        f.set(s, 95);
        c.getMethod("show").invoke(s);
    }
}`,L=`                 writeObject()                      readObject()
  Student   ----------------------->  student.dat  ----------------------->  Student
  object      ObjectOutputStream        (bytes)       ObjectInputStream     new object
              + FileOutputStream                      + FileInputStream`,W=`import java.io.*;

class Student implements Serializable {
    private static final long serialVersionUID = 1L;
    int rollNo;
    String name;
    transient String password;

    Student(int rollNo, String name, String password) {
        this.rollNo = rollNo;
        this.name = name;
        this.password = password;
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student(101, "Asha", "tiger");
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("student.dat"))) {
            out.writeObject(s);
            System.out.println("Object saved");
        } catch (IOException e) {
            System.out.println("Error: " + e);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("student.dat"))) {
            Student t = (Student) in.readObject();
            System.out.println(t.rollNo + " " + t.name + " " + t.password);
        } catch (IOException | ClassNotFoundException e) {
            System.out.println("Error: " + e);
        }
    }
}`,z=`class Box<T> {
    private T item;

    void put(T item) {
        this.item = item;
    }

    T get() {
        return item;
    }
}

public class Main {
    public static void main(String[] args) {
        Box<String> name = new Box<>();
        name.put("Asha");
        Box<Integer> mark = new Box<>();
        mark.put(91);
        String s = name.get();
        int m = mark.get();
        System.out.println(s + " " + (m + 4));
    }
}`,M=`public class Main {
    static <T> void printAll(T[] items) {
        for (T x : items) {
            System.out.print(x + " ");
        }
        System.out.println();
    }

    static <T extends Comparable<T>> T largest(T[] items) {
        T best = items[0];
        for (T x : items) {
            if (x.compareTo(best) > 0) {
                best = x;
            }
        }
        return best;
    }

    public static void main(String[] args) {
        Integer[] marks = {78, 91, 86};
        String[] names = {"Ravi", "Asha"};
        printAll(marks);
        System.out.println(largest(marks) + " " + largest(names));
    }
}`,D=`import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        try (FileWriter w = new FileWriter("word.txt")) {
            w.write("Java");
        }

        try (FileReader r = new FileReader("word.txt")) {
            int c;
            while ((c = r.read()) != -1) {
                System.out.print((char) c + " ");
            }
        }
        System.out.println("<- characters");

        try (FileInputStream in = new FileInputStream("word.txt")) {
            int b;
            while ((b = in.read()) != -1) {
                System.out.print(b + " ");
            }
        }
        System.out.println("<- bytes");
    }
}`,B=`import java.util.*;

public class Main {
    static <T extends Number> double half(T n) {
        return n.doubleValue() / 2;
    }

    static void show(List<?> list) {
        System.out.println(list.size() + " items: " + list);
    }

    static double total(List<? extends Number> list) {
        double sum = 0;
        for (Number n : list) {
            sum = sum + n.doubleValue();
        }
        return sum;
    }

    static void addMarks(List<? super Integer> list) {
        list.add(78);
        list.add(91);
    }

    public static void main(String[] args) {
        System.out.println("Half = " + half(91));
        List<Number> marks = new ArrayList<>();
        addMarks(marks);
        marks.add(80.5);
        show(marks);
        System.out.println("Total = " + total(marks));
    }
}`,P=[{id:"files",tab:"File handling",source:h,marks:"5 or 14 marks",q:"Explain file handling in Java. Write a program to write data to a file and read it back.",three:"File handling means storing data in a file and reading it back, so that it remains after the program ends. Java does it with the streams of java.io: character streams (FileReader, FileWriter) for text and byte streams (FileInputStream, FileOutputStream) for any data. A file must be closed after use, best with try-with-resources.",parts:[{h:"Definition and need",core:["**File handling** is creating, writing, reading, updating and deleting **files** from a program. Variables are kept in memory and are lost when the program ends; data in a file stays on the disk (**persistent** data).","The classes are in the package **java.io**."],more:["Real-life example: a class register. The marks must be there tomorrow, and another program (the office's) must be able to read them."]},{h:"Streams",core:["A **stream** is a flow of data between the program and the file. **Character streams** (Reader, Writer) carry text; **byte streams** (InputStream, OutputStream) carry raw bytes such as images and objects.",{pre:g,title:"Main stream classes of java.io"}]},{h:"The File class",core:["An object of **File** represents the **name (path)** of a file or folder, not its contents."],more:[{table:[["Method","Use"],["exists()","is there such a file?"],["createNewFile()","makes an empty file"],["length()","size in bytes"],["getName()","name without the folders"],["isDirectory()","is it a folder?"],["renameTo(File)","renames it"],["delete()","deletes it"]]}]},{h:"Writing to a file",core:['**FileWriter** opens the file for text; **PrintWriter** round it gives println(). `new FileWriter("a.txt")` starts with an **empty** file; `new FileWriter("a.txt", true)` **appends** at the end. The text waits in a **buffer** until the writer is flushed or closed.']},{h:"Reading from a file",core:["**BufferedReader** round a **FileReader** reads line by line: `readLine()` returns **null** at the end. A **Scanner** on a File can also be used: `hasNextLine()` and `nextLine()`. A FileInputStream reads one byte at a time: `read()` returns **-1** at the end."]},{h:"Exceptions and closing",core:["File operations throw the checked **IOException**; opening a missing file for reading throws its child **FileNotFoundException**. **try-with-resources**, `try (FileReader r = ...) { }`, closes the file automatically, even after an exception."]},{h:"Program",core:[{code:I,out:`Asha scored 91
Ravi scored 78
Total = 169`}]},{h:"Program: copying a file byte by byte",full:!0,core:["Byte streams copy any file, a photo or a song too, without change.",{code:A,out:"Copied 2 bytes"}]},{h:"Conclusion",core:["File handling makes data permanent: open a stream, write or read in a loop until the end, and close it. Use character streams for text and byte streams for everything else."]}],check:{short:"definition and need, two kinds of stream, FileWriter and append, BufferedReader until null, IOException, a program with output.",full:"the stream tree, the File methods table, buffer, the byte-copy program."}},{id:"streams",tab:"Byte vs character streams",source:h,marks:"5 or 14 marks",q:"Explain byte streams and character streams in Java with examples.",three:"A stream is a flow of data between a program and a source or destination such as a file. Byte streams (InputStream, OutputStream) carry 8-bit bytes and suit any data: images, audio, saved objects. Character streams (Reader, Writer) carry 16-bit characters and suit text.",parts:[{h:"Definition of a stream",core:["A **stream** is a **flow of data** between a program and a source or destination, such as a file. An **input stream** brings data into the program; an **output stream** takes data out. The classes are in the package **java.io**."],more:["Real-life example: a water pipe. The water flows one way, in order, and the tap must be closed at the end."]},{h:"Diagram",core:[{pre:g,title:"Main stream classes of java.io"}]},{h:"Byte streams",core:["Carry data as **8-bit bytes**. The parent classes are the abstract classes **InputStream** and **OutputStream**. `read()` returns one byte as an int from 0 to 255, or **-1** at the end. They suit **any file**: images, audio, video and saved objects.",{code:`FileInputStream in = new FileInputStream("photo.jpg");
FileOutputStream out = new FileOutputStream("copy.jpg");`,noRun:!0}]},{h:"Character streams",core:["Carry data as **16-bit Unicode characters**. The parent classes are the abstract classes **Reader** and **Writer**. `read()` returns one character as an int, or **-1** at the end. They suit **text files**, because they change bytes to characters and back.",{code:`FileReader r = new FileReader("notes.txt");
FileWriter w = new FileWriter("notes.txt", true);     // true: append`,noRun:!0}]},{h:"Program: one file, read both ways",core:[{code:D,out:`J a v a <- characters
74 97 118 97 <- bytes`},"The character stream gives the letters; the byte stream gives the numbers stored in the file: J is stored as 74."]},{h:"Byte stream versus character stream",core:[{table:[["Point","Byte stream","Character stream"],["Unit of data","8-bit byte","16-bit character"],["Parent classes","InputStream, OutputStream","Reader, Writer"],["File classes","FileInputStream, FileOutputStream","FileReader, FileWriter"],["Used for","Any data: images, audio, objects","Text"],["Changes bytes to characters","No","Yes"]]}]},{h:"Buffered and bridge streams",full:!0,core:["**BufferedReader** and **BufferedInputStream** read a large piece at a time and keep it in memory, so the disk is used less often. BufferedReader also gives **readLine()**.","**InputStreamReader** is the bridge from bytes to characters: `new BufferedReader(new InputStreamReader(System.in))` reads lines from the keyboard."]},{h:"Conclusion",core:["Use a character stream for text and a byte stream for everything else, and close every stream, best with **try-with-resources**."]}],check:{short:"definition of a stream, both kinds with parent classes and file classes, a program with output, the comparison table.",full:"the stream tree, the water-pipe example, buffered streams, InputStreamReader."}},{id:"clone",tab:"Shallow vs deep cloning",source:h,marks:"5 or 14 marks",q:"What is cloning? Explain shallow and deep cloning with a diagram and a program.",three:"Cloning creates a copy of an object with the clone() method of Object; the class must implement Cloneable. A shallow copy copies the fields only, so inner objects are shared by both. A deep copy clones the inner objects too, so the two are fully independent.",parts:[{h:"Definition",core:["**Cloning** is making an exact copy of an existing object. It is done with the protected method **clone()** of the class Object, called as `super.clone()`. No constructor is run.","`b = a` is not cloning: it copies only the **reference**, and both names refer to one object."]},{h:"Rules for cloning",core:["The class must implement the **marker interface Cloneable** (no methods); otherwise clone() throws the checked **CloneNotSupportedException**. clone() returns **Object**, so the result is **cast** to the class."]},{h:"Shallow cloning",core:["`super.clone()` copies every field as it is. Primitive values are copied; for an object field only the **reference** is copied. So the original and the copy **share** the inner object, and a change inside it is seen through both."]},{h:"Deep cloning",core:["After `super.clone()`, every inner object that can change is **cloned as well** and put into the copy. The original and the copy are then **independent**."]},{h:"Diagram",core:[{pre:R,title:"Memory after cloning (draw both)"}]},{h:"Program",core:[{code:E,out:`Original: Chennai
Shallow : Chennai
Deep    : Trichy`},"The original's city was changed after cloning. The **shallow copy shows the change**, because the Address is shared; the **deep copy does not**."]},{h:"Shallow versus deep",core:[{table:[["Point","Shallow copy","Deep copy"],["Inner objects","Shared","Copied"],["Change in one","Seen in the other","Not seen"],["How","super.clone()","super.clone() + clone of inner objects"],["Speed and memory","Fast, little","Slower, more"],["Use when","Fields are primitives or Strings","Fields are arrays, lists or other objects"]]}]},{h:"Other ways to copy",full:!0,core:["A **copy constructor**, `Student(Student other)`; arrays have their own public `clone()`; a list is copied with `new ArrayList<>(list)`; **serialization** (write the object and read it back) gives a deep copy.","Strings are **immutable**, so sharing a String field is safe even in a deep copy.","Real-life example: a shallow copy is a second key to the same house; a deep copy is a second house."]},{h:"Conclusion",core:["Shallow cloning is quick but shares inner objects; deep cloning costs more and gives a separate object. Choose deep cloning whenever the inner objects can change."]}],check:{short:"definition, Cloneable and the exception, both kinds with the shared or separate inner object, diagram, program with output.",full:"the comparison table, copy constructor, arrays, Strings are safe to share, the key-and-house example."}},{id:"reflect",tab:"Reflection",source:h,marks:"5 or 14 marks",q:"What is reflection in Java? Explain the Class object and how fields and methods are examined, with a program.",three:'Reflection lets a running program examine and use classes, fields, methods and constructors that need not be known at compile time. It starts from the Class object, got by obj.getClass(), Student.class or Class.forName("Student"), and uses the package java.lang.reflect.',parts:[{h:"Definition",core:["**Reflection** is the ability of a program to **examine and use classes at run time**: their names, fields, methods and constructors. The classes are **java.lang.Class** and those of the package **java.lang.reflect** (Field, Method, Constructor, Modifier)."],more:["Real-life example: a mirror. The program looks at itself and sees which parts it has."]},{h:"The Class object",core:["For every loaded class the JVM keeps **one object of type Class**. Three ways to get it:",{code:`Class<?> a = Student.class;                // the class is known
Class<?> b = s.getClass();                // from an object
Class<?> c = Class.forName("Student");    // from its name as text`}],more:["`Class.forName()` throws the checked **ClassNotFoundException** when there is no such class."]},{h:"Important methods",core:[{table:[["Method","Gives"],["getName(), getSimpleName()","name of the class"],["getSuperclass()","the parent class"],["getDeclaredFields()","all its fields, private too"],["getDeclaredMethods()","all its methods, private too"],["getMethod(name, types)","one public method"],["getDeclaredConstructor(types)","one constructor"]]}]},{h:"Using what was found",core:["**newInstance()** makes an object, **invoke(obj, args)** calls a method, **get(obj)** and **set(obj, value)** read and change a field. For a private member **setAccessible(true)** must be called first, or **IllegalAccessException** is thrown."]},{h:"Program",core:[{code:N,out:`Class: Student
Field: name
Field: marks
Method: show
Asha 95`}]},{h:"Uses",core:["**JUnit** finds and runs test methods; **Spring** and other frameworks create objects from class names; **debuggers and IDEs** show the fields and methods of an object; **serialization** reads an object's fields."]},{h:"Disadvantages",core:["Slower than a direct call; **no compile-time check** of names, so mistakes appear only at run time; it can break **encapsulation** by opening private members."]},{h:"Conclusion",core:["Reflection gives flexibility to tools and frameworks that work with classes they do not know. In ordinary programs a direct call is simpler, faster and safer."]}],check:{short:"definition, three ways to get the Class object, the main methods, a program with output, uses.",full:"mirror example, the exceptions, setAccessible, disadvantages."}},{id:"serial",tab:"Serialization",source:h,marks:"5 or 14 marks",q:"What is serialization? Explain serialization and deserialization with a program to store a Student object in a file and read it back.",three:"Serialization converts an object into a stream of bytes that can be stored in a file or sent over a network; deserialization rebuilds the object from the bytes. The class must implement Serializable. ObjectOutputStream.writeObject() saves, ObjectInputStream.readObject() reads. transient fields are not saved.",parts:[{h:"Definition",core:["**Serialization** is converting the **state of an object into a stream of bytes**, to save it in a file or send it over a network. **Deserialization** is the reverse: building the object again from the bytes."]},{h:"Diagram",core:[{pre:L,title:"Object to file and back"}]},{h:"The Serializable interface",core:["The class must implement **java.io.Serializable**, a **marker interface**: it has no methods and only marks the class as allowed. Otherwise writeObject() throws **NotSerializableException**. Every object **inside** the object must be serializable too."]},{h:"Steps",core:["To save: (1) open an **ObjectOutputStream** round a FileOutputStream; (2) call **writeObject(obj)**; (3) close it.","To read: (1) open an **ObjectInputStream** round a FileInputStream; (2) call **readObject()** and **cast** the result; (3) close it. readObject() may throw **ClassNotFoundException**."]},{h:"Program",core:[{code:W,out:`Object saved
101 Asha null`}]},{h:"transient and static",core:["A **transient** field is not saved, for example a password; after reading it has the default value (null, 0 or false). A **static** field belongs to the class and is not saved either."]},{h:"serialVersionUID",core:["The **version number** of the class, saved with the object. If the class now has another number, readObject() throws **InvalidClassException**. Declare it: `private static final long serialVersionUID = 1L;`"]},{h:"Points to remember",full:!0,core:["The class's constructor is **not** called during deserialization.","A whole **ArrayList** of objects can be saved with one writeObject(), because ArrayList is Serializable.","The file is not encrypted, and data from an unknown source must never be deserialized.","Real-life example: freezing food and thawing it later; or saving a game and continuing the next day."]},{h:"Uses and conclusion",core:["Used to save the state of a program, to send objects between computers, and to make deep copies. One call saves a complete object, and one call brings it back."]}],check:{short:"both definitions, Serializable, steps with the two object streams, program with output, transient.",full:"diagram, static, serialVersionUID, constructor not called, saving a list, security."}},{id:"generics",tab:"Generics",source:h,marks:"5 or 14 marks",q:"What are generics? Explain generic classes, generic methods and bounded types with examples.",three:"Generics allow a class, interface or method to have type parameters, such as Box<T>, so that one piece of code works for many types while the compiler checks the types. They prevent ClassCastException and remove casts. A bounded type, <T extends Comparable<T>>, restricts which types are allowed.",parts:[{h:"Definition",core:["**Generics** (since **Java 5**) allow classes, interfaces and methods to take **types as parameters**. The type parameter is written in angle brackets, `<T>`, and is replaced by a real type when it is used: `Box<String>`."]},{h:"Need",core:["Without generics a list holds Objects: any type can be added, and a wrong cast fails at **run time**. With generics the compiler refuses the wrong type.",{code:`ArrayList old = new ArrayList();
old.add("Asha");
Integer n = (Integer) old.get(0);     // ClassCastException at run time

ArrayList<Integer> list = new ArrayList<>();
list.add("Asha");                     // compile-time error`,noRun:!0}]},{h:"Generic class",core:["The type parameter follows the **class name** and can be used for fields, parameters and return types.",{code:z,out:"Asha 95"}],more:["There can be more than one: `class Pair<K, V>`. Usual names: **T** type, **E** element, **K** key, **V** value."]},{h:"Generic method and bounded type",core:["In a generic method `<T>` stands **before the return type**; the compiler finds the type from the arguments. A **bounded type** `<T extends Comparable<T>>` accepts only types that can be compared, so **compareTo()** may be called.",{code:M,out:`78 91 86 
91 Ravi`}]},{h:"Wildcards",full:!0,core:["`?` stands for an unknown type. `List<?>`: a list of any type. `List<? extends Number>`: Number or a subclass (**upper bound**). `List<? super Integer>`: Integer or a parent class (**lower bound**)."]},{h:"Limits and type erasure",full:!0,core:["Primitive types are not allowed: use `Box<Integer>`, not `Box<int>`.","**Type erasure**: the compiler checks the types and then removes them, so at run time Box<String> and Box<Integer> are the same class Box. For this reason `new T()` and `new T[10]` are not allowed."]},{h:"Advantages",core:["**Type safety** at compile time; **no casts**; **reuse**: one class for all types; clearer code. The whole **Collections framework** (ArrayList, HashSet, HashMap) is generic."]},{h:"Conclusion",core:["Generics combine the flexibility of Object with the safety of a fixed type: write the class once, choose the type when you use it."]}],check:{short:"definition, need with ClassCastException, generic class program, generic method, bounded type, advantages.",full:"two type parameters, wildcards, no primitives, type erasure."}},{id:"bounds",tab:"Bounded types and wildcards",source:h,marks:"5 or 14 marks",q:"Explain bounded types and wildcards in generics with examples.",three:"A bounded type limits a type parameter: <T extends Number> accepts only Number and its subclasses, so Number's methods can be called. A wildcard ? stands for an unknown type: List<?> is a list of any type, List<? extends Number> has an upper bound, and List<? super Integer> has a lower bound.",parts:[{h:"Need",core:["In a plain `<T>` the compiler knows nothing about T, so only the methods of **Object** can be called. A **bound** tells the compiler what T can do, and refuses the wrong types."]},{h:"Bounded type parameter",core:["Written `<T extends Parent>`. T may be **Parent or any subclass of it**, and the parent's methods can be used on T. The word **extends** is used for an interface too.",{code:`static <T extends Number> double half(T n) {
    return n.doubleValue() / 2;
}

half(91);          // allowed: Integer is a Number
half("Asha");      // compile-time error: String is not a Number`,noRun:!0}],more:["More than one bound is joined with `&`, the class first: `<T extends Number & Comparable<T>>`.","`<T extends Comparable<T>>` accepts every type that can be compared, so a method that finds the largest item may call compareTo()."]},{h:"Wildcard",core:["The question mark **?** is the **wildcard**: it stands for an **unknown type**. It is used where a generic type is **used**, mostly in a method's parameter, not where a class or method declares its type parameter.","It is needed because `List<Integer>` is **not** a `List<Number>`, although Integer is a subclass of Number."]},{h:"Three kinds of wildcard",core:[{table:[["Kind","Written","Accepts","What it allows"],["Unbounded","`List<?>`","A list of any type","Read the items as Object"],["Upper bound","`List<? extends Number>`","Number or a subclass","Read the items as Number; no adding"],["Lower bound","`List<? super Integer>`","Integer or a parent class","Add Integers; read as Object"]]}]},{h:"Program",core:[{code:B,out:`Half = 45.5
3 items: [78, 91, 80.5]
Total = 249.5`}],more:["The one list is a `List<Number>`. It passes as `List<? super Integer>` (Number is a parent of Integer), as `List<?>` and as `List<? extends Number>`."]},{h:"Which bound to choose",full:!0,core:["Remember **PECS: Producer Extends, Consumer Super**. A list that **gives** you items takes `? extends`; a list that **receives** items takes `? super`.","Real-life example: a fruit seller's basket you only take from may hold any one kind of fruit (extends); a basket you put apples into must accept apples: an apple basket or a fruit basket (super)."]},{h:"Conclusion",core:["Bounded types and wildcards keep generic code flexible and safe: the bound says which types are allowed, and the compiler checks it."]}],check:{short:"why a bound is needed, <T extends Number> with an example, the wildcard, the three kinds in a table, a program with output.",full:"more than one bound, List<Integer> is not a List<Number>, PECS."}}],v=[["Write lines to a file and read them back","PrintWriter(new FileWriter(f)), Scanner(new File(f))","Lesson 12.1"],["Add a line to an existing file","new FileWriter(name, true)","Lesson 12.2"],["Count lines and words in a file",'readLine() until null, split(" ").length',"Lesson 12.2"],["Average and topper from a marks file",'split(","), Integer.parseInt',"Lesson 12.2"],["Shallow and deep clone of an object","super.clone(); then clone the inner object","Lesson 12.3, Lab Exp 8"],["Deep clone of an object that holds a list","new ArrayList<>(list) inside clone()","Lesson 12.3"],["List the fields and methods of a class","getDeclaredFields(), getDeclaredMethods()","Lesson 12.4"],["Call a method whose name is typed in","getMethod(name).invoke(obj)","Lesson 12.4"],["Read a private field","getDeclaredField, setAccessible(true), get(obj)","Lesson 12.4"],["Store a Student object in a file, read it back","implements Serializable, writeObject, readObject","Lesson 12.5, Lab Exp 6"],["Save a whole list of students","one writeObject(list), then a cast on readObject()","Lesson 12.5"],["Generic class for any type","class Box<T> with put and get","Lesson 12.6"],["Largest item of any array","<T extends Comparable<T>>, compareTo","Lesson 12.6"]];function k(){const[a,c]=u.useState(null);return e.jsx("div",{style:{display:"grid",gap:6,gridTemplateColumns:"repeat(auto-fit, minmax(230px, 1fr))",margin:"6px 0 10px"},children:v.map(([n,i,o],l)=>e.jsxs("div",{onClick:()=>c(a===l?null:l),style:{cursor:"pointer",border:`1.5px solid ${a===l?t.green:t.border}`,borderRadius:10,padding:"8px 12px",background:a===l?y(t.green,"08"):t.card},children:[e.jsx("div",{style:{fontWeight:700,fontSize:14},children:n}),a===l?e.jsxs("div",{style:{fontSize:13,marginTop:4},children:[e.jsx("span",{style:{fontFamily:w,color:t.green},children:i}),e.jsx("br",{}),e.jsx("span",{style:{fontFamily:F,fontSize:11,color:t.bronze},children:o})]}):e.jsx("div",{style:{fontSize:12,color:t.muted},children:"Name the key idea, then tap"})]},n))})}S.print=()=>({cards:x});j.print=()=>({diffs:f});k.print=()=>({programs:v});const U=[{label:"Flashcards",kicker:"DEFINITIONS",title:"Eight terms, one line each",blocks:[e.jsx(p,{children:"Every syllabus Unit IV answer is built from these words. Say each definition aloud before you flip the card."}),e.jsx(S,{}),e.jsx(m,{children:"A stream carries data; cloning copies an object; reflection examines a class; serialization freezes an object; generics leave the type open."})]},{label:"Differences",kicker:"DIFFERENTIATE",title:"Five pairs examiners love",blocks:[e.jsx(p,{children:"Sort the statements; the answer table builds itself."}),e.jsx(j,{}),e.jsxs(m,{children:["Write differences as a two-column table, each row comparing the ",e.jsx("em",{children:"same"})," aspect, with an example row at the end."]})]},{label:"Long Answer",kicker:"LONG ANSWER",title:"Files · Streams · Cloning · Reflection · Serialization · Generics",blocks:[e.jsxs(p,{children:["The seven long-answer questions of the question bank (syllabus Unit IV). Pick a question, write your answer on paper, then compare. ",e.jsx("strong",{children:"Key points only"})," is the short, to-the-point answer; ",e.jsx("strong",{children:"Full answer"})," adds the extra programs, diagrams and tables."]}),e.jsx(O,{answers:P}),e.jsxs(C,{color:t.purple,icon:"💡",children:["Three marker-like words are easy to mix up: ",e.jsx("strong",{children:"Cloneable"})," allows copying, ",e.jsx("strong",{children:"Serializable"})," allows saving, ",e.jsx("strong",{children:"Comparable"})," has a method to write (compareTo)."]}),e.jsx(m,{children:"Definition + diagram + each part with a code line + a program with output = a complete answer."})]},{label:"Programs",kicker:"PROGRAM QUESTIONS",title:"Thirteen programs, one key idea each",blocks:[e.jsx(p,{children:"The main programs of the question bank for sessions 32 to 37, and the lab. Before tapping, say the one idea that cracks it:"}),e.jsx(k,{}),e.jsx(m,{children:"In a file program, always show the exception handling: a try-with-resources with catch (IOException e), or throws IOException on main."})]}],G=[{q:"Which class is used to write a whole object to a file?",options:["PrintWriter","ObjectOutputStream","FileReader","BufferedReader"],answer:1,explain:"Its method writeObject() saves the object; a FileOutputStream carries the bytes."},{q:"Cloneable and Serializable are called marker interfaces because they…",options:["Have no methods and only mark the class","Mark errors in the class","Have only static methods","Are used only in the exam"],answer:0,explain:"They only tell Java that cloning, or saving, is allowed."},{q:"Which statement about a shallow copy is true?",options:["No new object is made","Inner objects are copied too","The original is deleted","Inner objects are shared with the original"],answer:3,explain:"Only the references to the inner objects are copied."},{q:"At run time, Box<String> and Box<Integer> are the same class because of…",options:["Reflection","Serialization","Type erasure","Overloading"],answer:2,explain:"The compiler checks the type parameters and then removes them."}];function K(a){return e.jsx(T,{...a,unitId:"Unit12_T",crumb:"MODULE 12 › THEORY CORNER",title:"Theory Corner: Files, Cloning, Reflection, Serialization and Generics",sections:U,quiz:G,next:{title:"Module 12 complete! Next: Module 13 — Windows, Colours and Clicks",text:"Programs with a face: frames, fonts, colours and shapes, layouts, and buttons that answer."}})}export{P as ANSWERS,K as default};
