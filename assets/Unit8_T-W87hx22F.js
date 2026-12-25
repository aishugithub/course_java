import{j as e,r as p}from"./index-BBA-k3iv.js";import{L as j,P as u,K as m,N as A}from"./Lesson-D8n16b2K.js";import{E as C}from"./ExamAnswer-Ds95nD8f.js";import{T as t,C as y,t as g,M}from"./CodeExercise-UW3DOjoI.js";import"./programs-DqY4jRIF.js";const b=(a,l=t.navy)=>({padding:"6px 12px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13,border:`1.5px solid ${a?l:t.border}`,background:a?l:t.card,color:a?"#fff":t.slate}),v=[["Method",t.blue,"A named block of code inside a class that performs a task; it may take parameters and return a value.","A recipe you can follow again and again","int square(int n) { return n * n; }"],["Scope",t.teal,"The region of the program where a variable can be used: from its declaration to the end of its block.","Which rooms of the house can use the TV","a loop variable is visible only in its loop"],["Lifetime",t.teal,"How long a variable exists in memory: locals for one method call, fields as long as their object.","How long the guest stays","local dies when the method returns"],["Constructor",t.purple,"A special member with the class's name and no return type, run automatically by new to initialise an object.","Setting up a new phone before first use","Student(String n) { name = n; }"],["this",t.purple,"A reference to the current object, used to reach its fields when a parameter has the same name.",'Saying "my" name',"this.name = name;"],["Access specifier",t.red,"A keyword (private, default, protected, public) that controls where a member can be used.","Locks on doors of a house","private int balance;"],["Static method",t.amber,"A method that belongs to the class, not an object; called as ClassName.method() and cannot use instance fields directly.","A shared office calculator","Math.sqrt(16)"],["Factory method",t.green,"A static method that creates and returns an object of its class, often with a private constructor.","Ordering by menu name instead of listing ingredients","Pizza.margherita()"]];function w(){const[a,l]=p.useState({});return e.jsx("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",margin:"6px 0 10px"},children:v.map(([o,r,i,c,n],s)=>e.jsx("div",{onClick:()=>l({...a,[s]:!a[s]}),style:{cursor:"pointer",minHeight:150,border:`2px solid ${r}`,borderRadius:14,padding:"12px 14px",background:a[s]?g(r,"0C"):t.card},children:a[s]?e.jsxs("div",{style:{fontSize:13.5,color:t.slate,lineHeight:1.55},children:[e.jsx("div",{style:{fontWeight:700,color:r,marginBottom:3},children:o}),i,e.jsxs("div",{style:{marginTop:6},children:["🌍 ",c]}),e.jsx("div",{style:{marginTop:6,fontFamily:y,fontSize:12.5,color:t.navy,background:t.codeBg,borderRadius:6,padding:"3px 7px"},children:n})]}):e.jsxs("div",{style:{height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",gap:6},children:[e.jsx("div",{style:{fontSize:18,fontWeight:700,color:r,textAlign:"center"},children:o}),e.jsx("div",{style:{fontSize:12,color:t.muted},children:"Say the definition aloud, then tap"})]})},o))})}const f={cm:{a:"Constructor",b:"Method",rows:[["Same name as the class","a"],["Any name (a verb)","b"],["No return type, not even void","a"],["Has a return type or void","b"],["Runs automatically once, on new","a"],["Runs whenever it is called","b"],["Initialises a new object","a"],["Performs a task on an object","b"]]},si:{a:"Static method",b:"Instance method",rows:[["Belongs to the class","a"],["Belongs to each object","b"],["Called as ClassName.m()","a"],["Called as object.m()","b"],["Cannot use instance fields or this directly","a"],["Can use instance and static fields","b"],["Math.max(a, b)","a"],["acc.deposit(500)","b"]]},lv:{a:"Local variable",b:"Instance variable",rows:[["Declared inside a method or block","a"],["Declared in the class, outside methods","b"],["Scope: its block only","a"],["Scope: the whole class","b"],["Lives for one method call (stack)","a"],["Lives as long as its object (heap)","b"],["No default value: must be set before use","a"],["Gets a default value (0, null, false)","b"]]},pp:{a:"private",b:"public",rows:[["Visible only inside its own class","a"],["Visible to every class, any package","b"],["Used for fields (data hiding)","a"],["Used for services the outside world needs","b"],["private int balance;","a"],["public int getBalance()","b"]]}};function x(){const[a,l]=p.useState("cm"),[o,r]=p.useState({}),i=f[a],c=n=>i.rows.filter(([s,d])=>o[a+s]===n&&d===n).map(([s])=>s);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:Object.entries(f).map(([n,s])=>e.jsxs("button",{onClick:()=>l(n),style:b(a===n),children:[s.a," vs ",s.b]},n))}),e.jsx("div",{style:{display:"grid",gap:6},children:i.rows.map(([n,s])=>{const d=o[a+n];return d===s?null:e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${d?t.red:t.border}`,borderRadius:10,padding:"6px 10px",background:t.card},children:[e.jsx("span",{style:{flex:"1 1 240px",fontSize:14},children:n}),e.jsxs("button",{onClick:()=>r({...o,[a+n]:"a"}),style:b(!1,t.purple),children:["← ",i.a]}),e.jsxs("button",{onClick:()=>r({...o,[a+n]:"b"}),style:b(!1,t.teal),children:[i.b," →"]}),d&&e.jsx("span",{style:{fontSize:12.5,color:t.red},children:"Not that one"})]},n)})}),e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",marginTop:12,fontSize:14},children:[e.jsx("thead",{children:e.jsx("tr",{children:[i.a,i.b].map((n,s)=>e.jsx("th",{style:{textAlign:"left",padding:"8px 10px",background:g(s?t.teal:t.purple,"14"),color:s?t.teal:t.purple,border:`1px solid ${t.border}`},children:n},n))})}),e.jsx("tbody",{children:Array.from({length:i.rows.length/2}).map((n,s)=>e.jsx("tr",{children:["a","b"].map(d=>e.jsx("td",{style:{padding:"7px 10px",border:`1px solid ${t.border}`,color:t.slate,background:t.card,height:22},children:c(d)[s]||""},d))},s))})]}),e.jsx("div",{style:{fontSize:13,color:t.muted,marginTop:6},children:"Sort every statement; the exam-ready table fills itself in."})]})}const h="LIKELY EXAM QUESTION · SYLLABUS UNIT II",R=`class Student {
    String name;
    int age;

    Student() {                          // default (no-argument)
        name = "New student";
        age = 18;
    }

    Student(String name, int age) {      // parameterised
        this.name = name;
        this.age = age;
    }

    Student(Student s) {                 // copy
        this.name = s.name;
        this.age = s.age;
    }

    void display() {
        System.out.println(name + " " + age);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        Student b = new Student("Asha", 19);
        Student c = new Student(b);
        a.display();
        b.display();
        c.display();
    }
}`,T=`class Student {
    String name;
    int marks;

    void display() {
        System.out.println(name + " scored " + marks);
    }

    char grade() {
        if (marks >= 90) {
            return 'A';
        } else if (marks >= 75) {
            return 'B';
        } else {
            return 'C';
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.name = "Asha";
        s.marks = 82;
        s.display();
        System.out.println("Grade: " + s.grade());
    }
}`,z=`class Visits {
    int field = 0;

    void visit() {
        int local = 0;
        local++;
        field++;
        System.out.println(local + " " + field);
    }
}

public class Main {
    public static void main(String[] args) {
        Visits v = new Visits();
        v.visit();
        v.visit();
        v.visit();
    }
}`,N=`class Student {
    static int count = 0;
    String name;

    Student(String name) {
        this.name = name;
        count++;
    }

    static int getCount() {
        return count;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(Student.getCount());
        Student a = new Student("Asha");
        Student b = new Student("Ravi");
        System.out.println(Student.getCount());
        System.out.println(a.name + " " + b.name);
    }
}`,I=`class Pizza {
    private static int nextNo = 101;
    private int no;
    private String name;
    private int size;

    private Pizza(String name, int size) {
        this.no = nextNo++;
        this.name = name;
        this.size = size;
    }

    static Pizza margherita() {
        return new Pizza("Margherita", 10);
    }

    static Pizza farmhouse() {
        return new Pizza("Farmhouse", 12);
    }

    void show() {
        System.out.println(no + " " + name + " " + size);
    }
}

public class Main {
    public static void main(String[] args) {
        Pizza a = Pizza.margherita();
        Pizza b = Pizza.farmhouse();
        a.show();
        b.show();
    }
}`,E=[{id:"methods",tab:"Classes and methods",source:h,marks:"5 or 14 marks",q:"Explain classes and methods in Java with an example.",three:"A class is a blueprint that groups data (fields) and behaviour (methods); an object is made from it with `new`. A method is a named block of code inside a class that does a task; it has a return type, a name, parameters and a body.",parts:[{h:"Class",core:["A **class** is a **blueprint** (template) that describes what its objects **have** (fields, also called instance variables) and what they **do** (methods). An **object** is a real instance of the class, created with `new`.",{code:`class Student {
    String name;          // field
    int marks;            // field

    void display() {      // method
        System.out.println(name + " scored " + marks);
    }
}`}],more:["Real-life example: the architect's plan of a house is the class; every house built from it is an object. One plan, many houses, each with its own colour and owner.","Creating and using an object: `Student s = new Student();` makes the object on the heap; `s` holds its reference; `s.name` and `s.display()` reach its field and method with the dot operator."]},{h:"Method",core:["A **method** is a named block of code inside a class that performs **one task**. It is written once and can be **called many times**.","Five parts: **access modifier** (optional), **return type**, **name**, **parameter list**, **body**.",{code:`public int square(int n) {
    return n * n;
}`}],more:["Here `public` is the access modifier, `int` the return type, `square` the name, `(int n)` the parameter list and the part in braces the body."]},{h:"Kinds of method",core:["**void method**: does a job and returns nothing, e.g. `void display()`.","**Returning method**: sends one value back with `return`, e.g. `char grade()`; the caller stores or prints it.","**Parameterised method**: receives values through parameters, e.g. `int square(int n)`.","**Instance method** is called on an object (`s.display()`); a **static method** is called on the class (`Math.sqrt(16)`)."]},{h:"Calling a method: arguments are copied",core:["The values given in the call are **arguments**; they are **copied** into the parameters (pass by value). Changing a parameter inside the method does not change the caller's variable."],more:[{code:`class Box {
    void addTen(int x) {
        x = x + 10;
        System.out.println("inside: " + x);
    }
}

public class Main {
    public static void main(String[] args) {
        Box b = new Box();
        int n = 5;
        b.addTen(n);
        System.out.println("outside: " + n);
    }
}`,out:`inside: 15
outside: 5`},"Each call gets its own **stack frame** for its parameters and locals; when the method returns, the frame is removed and control goes back to the line after the call."]},{h:"Example program with output",core:[{code:T,out:`Asha scored 82
Grade: B`}]},{h:"Advantages of methods",full:!0,core:["**Reuse** (write once, call many times), **modularity** (a big program split into small tasks), **readability** (a good name explains the code), **easy testing and correction** (a fix in one method fixes every call)."],more:['Common mistakes: a non-void method with no `return` ("missing return statement"), a call whose arguments do not match the parameters, and ignoring a returned value.']},{h:"Conclusion",core:["A class bundles data and the methods that work on it; objects made from the class carry their own data, and methods give them behaviour."]}],check:{short:"class and object defined, the five parts of a method, void vs returning, one program with output.",full:"the house-plan analogy, pass by value with the Box program, stack frames, advantages and common mistakes."}},{id:"scope",tab:"Scope and lifetime",source:h,marks:"5 or 14 marks",q:"Explain the scope and lifetime of variables in Java with an example.",three:"Scope is the part of the program where a variable can be used; lifetime is how long it stays in memory. Locals live for one method call, instance variables as long as their object, static variables for the whole run.",parts:[{h:"Definitions",core:["**Scope**: the region of the program where a variable **can be used**, from its declaration to the end of the block `{ }` it is declared in.","**Lifetime**: how **long** the variable **exists in memory**."],more:["Real-life example: a hotel guest's room key works only on their own floor (scope) and only until check-out (lifetime)."]},{h:"Local variables",core:["Declared **inside a method or block** (parameters too). Scope: that method or block only. Lifetime: **one method call**; created when the call starts and destroyed when it returns. Stored on the **stack**. **No default value**: must be given a value before use."]},{h:"Instance variables",core:["Declared **inside the class, outside every method**, without `static`. Scope: every instance method of the class. Lifetime: **as long as the object** exists. Stored in the object on the **heap**. Get **default values** (0, false, null)."]},{h:"Static (class) variables",core:["Declared with **`static`** inside the class. **One copy** shared by every object. Lifetime: from when the class is loaded until the program ends. Used as `ClassName.variable`."]},{h:"Block scope",core:["A variable declared in a loop or `if` block cannot be used after the block ends.",{code:`for (int i = 0; i < 3; i++) {
    System.out.println(i);
}
System.out.println(i);   // i is out of scope`,out:"error: cannot find symbol",noRun:!0}]},{h:"Summary table",core:[{table:[["Variable","Declared","Scope","Lifetime","Memory","Default value"],["Local","Inside a method or block","That block","One method call","Stack","None"],["Instance","In the class, no static","Whole class (instance methods)","As long as the object","Heap (in the object)","Yes"],["Static","In the class, with static","Whole class","Whole program run","Class area","Yes"]]}]},{h:"Example program with output",core:[{code:z,out:`1 1
1 2
1 3`},"`local` is created fresh on every call, so it is always 1; `field` lives in the object, so it keeps counting."]},{h:"Shadowing and this",full:!0,core:["When a parameter has the same name as a field, the parameter **hides** (shadows) the field inside the method. `this.name` means the object's field.",{code:`class Student {
    String name = "Unknown";

    void rename(String name) {
        name = name;
    }

    void rename2(String name) {
        this.name = name;
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.rename("Asha");
        System.out.println(s.name);
        s.rename2("Ravi");
        System.out.println(s.name);
    }
}`,out:`Unknown
Ravi`}],more:['`name = name;` only copies the parameter onto itself, so the field stays "Unknown". This is a favourite predict-the-output question.']},{h:"Conclusion",core:["Declare a variable in the smallest scope that needs it: locals for temporary work, instance variables for an object's data, static variables for data shared by the whole class."]}],check:{short:"scope and lifetime defined, local / instance / static each with scope and lifetime, the table, one program with output.",full:"the hotel-key analogy, block scope error, stack vs heap, shadowing and this with output."}}],P=[{id:"static",tab:"Static and factory methods",source:h,marks:"5 or 14 marks",q:"Explain static methods and factory methods with an example.",three:"A static method belongs to the class, not to an object, and is called as `ClassName.method()`; it cannot use instance fields or `this` directly. A factory method is a static method that creates and returns an object of its class, often with a private constructor.",parts:[{h:"Static members",core:["A member declared with **`static`** belongs to the **class**, not to any one object. A static variable has **one copy shared by all objects**; a static method is called **without an object**: `ClassName.method()`."],more:["Real-life example: the classroom wall clock is shared by every student (static); each student's own watch is an instance member."]},{h:"Rules of a static method",core:["Called using the **class name**, no object needed. Can use **static fields and static methods** directly. **Cannot** use instance fields, instance methods or **`this`** directly, because no object is involved. `main` is static so that the JVM can call it before any object exists."],more:[{code:`public class Main {
    int square(int n) {
        return n * n;
    }
    public static void main(String[] args) {
        System.out.println(square(9));
    }
}`,out:"error: non-static method square(int) cannot be referenced from a static context",noRun:!0}]},{h:"Example: counting objects",core:[{code:N,out:`0
2
Asha Ravi`},"`count` is shared, so every constructor call adds to the same copy; `getCount()` is called on the class."]},{h:"Utility classes",full:!0,core:["A class of only static methods is a **utility class**: `Math.sqrt()`, `Math.max()`, `Arrays.sort()`.",{code:`class MathUtil {
    static int cube(int n) {
        return n * n * n;
    }

    static boolean isEven(int n) {
        return n % 2 == 0;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(MathUtil.cube(3));
        System.out.println(MathUtil.isEven(7));
    }
}`,out:`27
false`}]},{h:"Static vs instance method",core:[{table:[["Point","Static method","Instance method"],["Belongs to","The class","An object"],["Called as","`ClassName.m()`","`obj.m()`"],["Uses `this`","No","Yes"],["Instance fields","Not directly","Yes"],["Example","`Math.sqrt(16)`","`s.display()`"]]}]},{h:"Factory method",core:["A **factory method** is a **static method that creates and returns an object** of its class. The constructor is often made **private**, so the factory method is the only way to get an object.",{code:I,out:`101 Margherita 10
102 Farmhouse 12`}],more:['Real-life example: ordering "one Margherita" by its menu name instead of listing every ingredient yourself.']},{h:"Why use factory methods",core:['**Meaningful names** (`Pizza.margherita()` says more than `new Pizza("Margherita", 10)`); **control over creation** (check values, number objects, refuse bad requests); the class can **hide its constructor**.'],more:["Factory methods in Java's own library: `Integer.valueOf(5)`, `List.of(1, 2, 3)`, `LocalDate.of(2026, 12, 20)`."]},{h:"Conclusion",core:["Use static members for data and work that belong to the whole class, and factory methods when object creation needs a name or needs control."]}],check:{short:"static defined, rules of a static method, counter program with output, static vs instance table, factory method defined with an example.",full:"the wall-clock analogy, the static-context error, a utility class, why factory methods are used and library examples."}}],L=[...E,{id:"ctor",tab:"Constructors",source:h,marks:"5 or 14 marks",q:"Explain constructors and their types with an example.",three:"A constructor is a special member with the same name as the class and no return type. It runs automatically when an object is created with `new` and initialises the object. Types: default (no-argument), parameterised and copy constructors.",parts:[{h:"Definition",core:["A **constructor** is a special member of a class that is **called automatically when an object is created** with `new`. Its job is to **initialise** the object's fields."],more:["Real-life example: a new phone is switched on with factory settings already in place; a student filling the admission form gives their own details at the start. Constructors do the same for objects.","Without a constructor, every new object starts with default values (0, null) and the fields must be set one by one afterwards."]},{h:"Rules of a constructor",core:["It has the **same name as the class**; it has **no return type**, not even `void`; it can take parameters; it runs **once per object**; it can be overloaded; if no constructor is written, the compiler supplies a default one."],more:["Common mistake: writing `void Student() { }` makes it an ordinary method, not a constructor, so it does not run on `new`."]},{h:"Type 1: default (no-argument) constructor",core:["Takes **no parameters** and gives every object the same starting values.",{code:`Student() {
    name = "New student";
    age = 18;
}`}],more:["If the class has no constructor at all, the compiler adds an invisible default constructor that leaves the fields at their default values:",{code:`class Student {
    String name;
    int age;
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        System.out.println(s.name + " " + s.age);
    }
}`,out:"null 0"},"Once you write any constructor yourself, the compiler no longer adds the default one, so `new Student()` becomes a compile error unless you write it too."]},{h:"Type 2: parameterised constructor",core:["Takes **parameters**, so each object can start with **different values**.",{code:`Student(String name, int age) {
    this.name = name;
    this.age = age;
}`}],more:["`this.name` is the object's field; `name` alone is the parameter. `this` removes the confusion when both have the same name.",'Called as `new Student("Asha", 19)`: the arguments must match the parameters in number, type and order.']},{h:"Type 3: copy constructor",core:["Takes **an object of the same class** and copies its fields into a **new, separate** object.",{code:`Student(Student s) {
    this.name = s.name;
    this.age = s.age;
}`}],more:["The copy is independent: changing it does not change the original.",{code:`class Point {
    int x, y;
    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }
    Point(Point p) {
        this.x = p.x;
        this.y = p.y;
    }
}

public class Main {
    public static void main(String[] args) {
        Point a = new Point(2, 3);
        Point b = new Point(a);
        b.x = 10;
        System.out.println("a = " + a.x + ", " + a.y);
        System.out.println("b = " + b.x + ", " + b.y);
    }
}`,out:`a = 2, 3
b = 10, 3`},"Java has no built-in copy constructor as C++ does; we write it ourselves."]},{h:"Example program with output",core:[{code:R,out:`New student 18
Asha 19
Asha 19`}],more:["Having several constructors with different parameters in one class is **constructor overloading**; `new` picks the one whose parameters match the arguments."]},{h:"Constructor vs method",core:[{table:[["Point","Constructor","Method"],["Name","Same as the class","Any name"],["Return type","None, not even `void`","Must have one (or `void`)"],["Called","Automatically by `new`","Explicitly: `obj.display()`"],["How many times","Once per object","Any number of times"],["Purpose","Initialise the object","Perform a task"],["Inherited","No","Yes"]]}]},{h:"Conclusion",core:["Constructors make sure every object starts in a valid state. Use a default constructor for common starting values, a parameterised one for individual values, and a copy constructor to duplicate an object."]}],check:{short:"definition, rules, the three types each with code, one program with output, constructor vs method table.",full:"real-life examples, the compiler's default constructor, the role of `this`, the independent-copy program, constructor overloading."}},{id:"access",tab:"Access specifiers",source:h,marks:"5 or 14 marks",q:"Explain access specifiers in Java.",three:"Access specifiers set which code can use a class member: `private` (same class only), default (same package), `protected` (same package and subclasses) and `public` (everywhere).",parts:[{h:"Definition",core:["**Access specifiers** (access modifiers) are keywords that set the **visibility** of classes, fields, methods and constructors, that is, which other code may use them. Java has four levels: `private`, default, `protected`, `public`."],more:["Real-life example: in a house, your diary is private, the family photo album is for the household (default), the family recipe is passed on to the children even when they move away (protected), and the name plate on the gate is public."]},{h:"private",core:["Accessible **only within the same class**. Used to hide data (encapsulation).",{code:"private int balance;"}],more:["Other classes can reach a private field only through public methods (getters and setters), which can check every change."]},{h:"default (no keyword)",core:["When no specifier is written, the member is accessible **within the same package only**. Also called package-private.",{code:"int count;   // default access"}]},{h:"protected",core:["Accessible **within the same package and in subclasses**, even subclasses in other packages.",{code:"protected String name;"}],more:["Used for members a parent class wants to share with its children but not with unrelated classes."]},{h:"public",core:["Accessible **from every class in every package**.",{code:`public int getBalance() {
    return balance;
}`}]},{h:"Access table",core:[{table:[["Specifier","Same class","Same package","Subclass (other package)","Other package"],["private","Yes","No","No","No"],["default","Yes","Yes","No","No"],["protected","Yes","Yes","Yes","No"],["public","Yes","Yes","Yes","Yes"]]},'Memory trick: the number of "Yes" grows 1, 2, 3, 4 from private to public.']},{h:"Example program with output",core:[{code:`class Account {
    private int balance;
    public void deposit(int amount) {
        if (amount > 0) {
            balance += amount;
        } else {
            System.out.println("Invalid amount");
        }
    }
    public int getBalance() {
        return balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        a.deposit(500);
        a.deposit(-100);
        System.out.println("Balance = " + a.getBalance());
    }
}`,out:`Invalid amount
Balance = 500`}],more:["Trying `a.balance = 1000000;` in `Main` is stopped by the compiler:",{code:"a.balance = 1000000;",out:"error: balance has private access in Account",noRun:!0},"The private field plus public methods is how Java achieves **encapsulation**: data is safe, and the setter rejects bad values."]},{h:"Rules for classes",full:!0,core:["A top-level class can only be `public` or default (not private or protected). A file can have only one public class, and the file name must match it (`Main.java` for `public class Main`). Constructors can be private too, to stop other classes creating objects."]},{h:"Conclusion",core:["Access specifiers control visibility: keep data `private`, share with children through `protected`, and expose only the methods others need as `public`."]}],check:{short:"definition, the four specifiers each with its scope and a code line, the access table, one program with output.",full:"the house analogy, the private-access compile error, encapsulation link, the rules for classes and files."}},...P],S=[["Student class with methods","fields + void display() + a method that returns","Lesson 8.1"],["Area and perimeter of a rectangle","int area() { return length * width; }","Lesson 8.1"],["Local vs instance variable demo","local resets each call, field keeps counting","Lesson 8.2"],["Default, parameterised, copy constructors","three constructors, this.x = x, Point(Point p)","Lesson 8.3"],["Getters and setters with validation","private field; setter checks range first","Lesson 8.4"],["Count objects created","static int count; count++ in the constructor","Lesson 8.5"],["Utility class (static methods)","MathUtil.cube(3), no object","Lesson 8.5"],["Bank account","private balance, withdraw returns boolean, factory open()","Lesson 8.6"]];function k(){const[a,l]=p.useState(null);return e.jsx("div",{style:{display:"grid",gap:6,gridTemplateColumns:"repeat(auto-fit, minmax(230px, 1fr))",margin:"6px 0 10px"},children:S.map(([o,r,i],c)=>e.jsxs("div",{onClick:()=>l(a===c?null:c),style:{cursor:"pointer",border:`1.5px solid ${a===c?t.green:t.border}`,borderRadius:10,padding:"8px 12px",background:a===c?g(t.green,"08"):t.card},children:[e.jsx("div",{style:{fontWeight:700,fontSize:14},children:o}),a===c?e.jsxs("div",{style:{fontSize:13,marginTop:4},children:[e.jsx("span",{style:{fontFamily:y,color:t.green},children:r}),e.jsx("br",{}),e.jsx("span",{style:{fontFamily:M,fontSize:11,color:t.bronze},children:i})]}):e.jsx("div",{style:{fontSize:12,color:t.muted},children:"Name the key idea, then tap"})]},o))})}w.print=()=>({cards:v});x.print=()=>({diffs:f});k.print=()=>({programs:S});const O=[{label:"Flashcards",kicker:"DEFINITIONS",title:"Eight terms, one line each",blocks:[e.jsx(u,{children:"Every syllabus Unit II answer about classes is built from these words. Say each definition aloud before you flip the card."}),e.jsx(w,{}),e.jsx(m,{children:"Method does, constructor sets up, specifier guards, static shares."})]},{label:"Differences",kicker:"DIFFERENTIATE",title:"Four pairs examiners love",blocks:[e.jsx(u,{children:"Sort the statements; the answer table builds itself."}),e.jsx(x,{}),e.jsxs(m,{children:["Write differences as a two-column table, each row comparing the ",e.jsx("em",{children:"same"})," aspect, with an example row at the end."]})]},{label:"Long Answer",kicker:"LONG ANSWER",title:"Methods · Scope · Constructors · Access · Static",blocks:[e.jsxs(u,{children:["The five long-answer questions on building classes (syllabus Unit II). Pick a question, write your answer on paper, then compare. ",e.jsx("strong",{children:"Key points only"})," is the short, to-the-point answer; ",e.jsx("strong",{children:"Full answer"})," adds the extra programs and rules."]}),e.jsx(C,{answers:L}),e.jsxs(A,{color:t.purple,icon:"💡",children:["Memory trick for constructors: ",e.jsx("strong",{children:'"Same name, No type, Runs on new"'}),". For access specifiers, the count of ✓ grows ",e.jsx("strong",{children:"1, 2, 3, 4"})," from private to public."]}),e.jsx(m,{children:"Definition + rules + types with examples + a program with output = a complete answer."})]},{label:"Programs",kicker:"PROGRAM QUESTIONS",title:"Eight programs, one key idea each",blocks:[e.jsx(u,{children:"The class programs from the course plan (sessions 15 to 20). Before tapping, say the one idea that cracks it:"}),e.jsx(k,{}),e.jsx(m,{children:"In the exam, write the key idea as a comment above your code. If the program has a small slip, the examiner can still see you knew the method."})]}],F=[{q:"Which statement about constructors is FALSE?",options:["They have the class's name","They have no return type","They can be called like obj.Student()","Java supplies a default one if none is written"],answer:2,explain:"A constructor runs only through new; it is never called on an object like a method."},{q:"Which variable gets a default value automatically?",options:["A local variable","A method parameter","An instance variable","A loop variable"],answer:2,explain:"Fields get 0, null or false. Locals must be assigned before use."},{q:"Which access level is visible in the same package but not in a subclass in another package?",options:["private","default","protected","public"],answer:1,explain:"default is package-only; protected adds subclasses in other packages."},{q:"A factory method is usually…",options:["An instance method returning void","A static method that returns a new object of its class","A constructor with parameters","A private field"],answer:1,explain:'e.g. static Pizza margherita() { return new Pizza("Margherita", 10); }'}];function Y(a){return e.jsx(j,{...a,unitId:"Unit8_T",crumb:"MODULE 8 › THEORY CORNER",title:"Theory Corner: Classes, Constructors and Access",sections:O,quiz:F,next:{title:"Module 8 complete! Next: Module 9 — Inheritance",text:"Person, Student, Staff: write the shared parts once and pass them down. Types of inheritance, interfaces, final and abstract classes."}})}export{L as ANSWERS,Y as default};
