import{j as e,r as m}from"./index-Np51j4lV.js";import{L as A,P as h,K as p,N as P}from"./Lesson-BRZbfFH9.js";import{E as C}from"./ExamAnswer-BnvUpYJx.js";import{T as n,C as g,t as y,M as I}from"./CodeExercise-CSH4zE9m.js";import"./programs-CtvFalFC.js";const b=(a,c=n.navy)=>({padding:"6px 12px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13,border:`1.5px solid ${a?c:n.border}`,background:a?c:n.card,color:a?"#fff":n.slate}),v=[["Inheritance",n.blue,"The mechanism by which one class (subclass) acquires the fields and methods of another class (superclass), so common code is written once and reused.","A child inherits features from a parent","class Student extends Person { }"],["Superclass / Subclass",n.blue,"The class being inherited from is the superclass (parent, base); the class that inherits is the subclass (child, derived).","Parent and child","Person is the superclass of Student"],["super",n.purple,"A keyword referring to the parent: super(…) calls the parent's constructor (first line only); super.m() calls the parent's version of a method.","Asking your parent to do their part","super(name);  super.show();"],["Method overriding",n.purple,"A subclass gives its own body to an inherited method with the same name and parameters, replacing the parent's version for its objects.","Same recipe name, your own way of cooking",'@Override void show() { System.out.println("Child"); }'],["Abstract class",n.orange,"A class declared abstract that cannot be instantiated; it may contain abstract and concrete methods, fields and constructors.","A building plan, not a building","abstract class Shape { abstract int area(); }"],["Abstract method",n.orange,"A method declared without a body; every concrete subclass must implement it.","A blank on a form every child must fill","abstract int area();"],["Interface",n.teal,"A reference type that lists methods a class promises to provide; methods are public abstract by default and fields are public static final.","A plug shape: anything with the plug fits","interface Payable { void pay(int a); }"],["final",n.red,"A modifier meaning 'no further change': final variable = constant, final method = cannot be overridden, final class = cannot be extended.","A sealed envelope","final class String"]];function w(){const[a,c]=m.useState({});return e.jsx("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",margin:"6px 0 10px"},children:v.map(([i,o,r,l,s],t)=>e.jsx("div",{onClick:()=>c({...a,[t]:!a[t]}),style:{cursor:"pointer",minHeight:150,border:`2px solid ${o}`,borderRadius:14,padding:"12px 14px",background:a[t]?y(o,"0C"):n.card},children:a[t]?e.jsxs("div",{style:{fontSize:13.5,color:n.slate,lineHeight:1.55},children:[e.jsx("div",{style:{fontWeight:700,color:o,marginBottom:3},children:i}),r,e.jsxs("div",{style:{marginTop:6},children:["🌍 ",l]}),e.jsx("div",{style:{marginTop:6,fontFamily:g,fontSize:12.5,color:n.navy,background:n.codeBg,borderRadius:6,padding:"3px 7px"},children:s})]}):e.jsxs("div",{style:{height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",gap:6},children:[e.jsx("div",{style:{fontSize:18,fontWeight:700,color:o,textAlign:"center"},children:i}),e.jsx("div",{style:{fontSize:12,color:n.muted},children:"Say the definition aloud, then tap"})]})},i))})}const f={ai:{a:"Abstract class",b:"Interface",rows:[["Declared with abstract class","a"],["Declared with interface","b"],["A class extends only one","a"],["A class can implement many","b"],["Can have constructors","a"],["Has no constructors","b"],["Can have instance variables","a"],["Variables are public static final","b"],["Methods can have any access level","a"],["Methods are public","b"]]},ei:{a:"extends",b:"implements",rows:[["Class inherits from a class","a"],["Class signs an interface","b"],["Only one name may follow it","a"],["Many names may follow it, comma-separated","b"],["Child gets the parent's code","a"],["Class must write the interface's methods","b"]]},fa:{a:"final",b:"abstract",rows:[["final class cannot be extended","a"],["abstract class must be extended to be used","b"],["final method cannot be overridden","a"],["abstract method must be overridden","b"],["Can create objects of a final class","a"],["Cannot create objects of an abstract class","b"]]},ov:{a:"this",b:"super",rows:[["Refers to the current object","a"],["Refers to the parent part of the current object","b"],["this(…) calls another constructor of the same class","a"],["super(…) calls the parent's constructor","b"],["this.name: this object's field","a"],["super.show(): the parent's version of show()","b"]]}};function S(){const[a,c]=m.useState("ai"),[i,o]=m.useState({}),r=f[a],l=s=>r.rows.filter(([t,d])=>i[a+t]===s&&d===s).map(([t])=>t);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:Object.entries(f).map(([s,t])=>e.jsxs("button",{onClick:()=>c(s),style:b(a===s),children:[t.a," vs ",t.b]},s))}),e.jsx("div",{style:{display:"grid",gap:6},children:r.rows.map(([s,t])=>{const d=i[a+s];return d===t?null:e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${d?n.red:n.border}`,borderRadius:10,padding:"6px 10px",background:n.card},children:[e.jsx("span",{style:{flex:"1 1 240px",fontSize:14},children:s}),e.jsxs("button",{onClick:()=>o({...i,[a+s]:"a"}),style:b(!1,n.purple),children:["← ",r.a]}),e.jsxs("button",{onClick:()=>o({...i,[a+s]:"b"}),style:b(!1,n.teal),children:[r.b," →"]}),d&&e.jsx("span",{style:{fontSize:12.5,color:n.red},children:"Not that one"})]},s)})}),e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",marginTop:12,fontSize:14},children:[e.jsx("thead",{children:e.jsx("tr",{children:[r.a,r.b].map((s,t)=>e.jsx("th",{style:{textAlign:"left",padding:"8px 10px",background:y(t?n.teal:n.purple,"14"),color:t?n.teal:n.purple,border:`1px solid ${n.border}`},children:s},s))})}),e.jsx("tbody",{children:Array.from({length:r.rows.length/2}).map((s,t)=>e.jsx("tr",{children:["a","b"].map(d=>e.jsx("td",{style:{padding:"7px 10px",border:`1px solid ${n.border}`,color:n.slate,background:n.card,height:22},children:l(d)[t]||""},d))},t))})]}),e.jsx("div",{style:{fontSize:13,color:n.muted,marginTop:6},children:"Sort every statement; the exam-ready table fills itself in."})]})}const u="LIKELY EXAM QUESTION · SYLLABUS UNIT II",j=`class Person {                          // superclass
    String name;
    Person(String name) {
        this.name = name;
    }
    void greet() {
        System.out.println("Hi, I am " + name);
    }
}

class Student extends Person {          // single
    int roll;
    Student(String name, int roll) {
        super(name);
        this.roll = roll;
    }
}

class Staff extends Person {            // hierarchical (with Student)
    Staff(String name) {
        super(name);
    }
}

class HOD extends Staff {               // multilevel: Person -> Staff -> HOD
    HOD(String name) {
        super(name);
    }
    @Override
    void greet() {
        super.greet();
        System.out.println("I head the department");
    }
}

public class Main {
    public static void main(String[] args) {
        new Student("Asha", 12).greet();
        new Staff("Meena").greet();
        new HOD("Dr. Rao").greet();
    }
}`,M=`interface Payable {
    void pay(int amount);
}

class Upi implements Payable {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " by UPI");
    }
}

class Card implements Payable {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " by card");
    }
}

public class Main {
    public static void main(String[] args) {
        Payable a = new Upi();
        Payable b = new Card();
        a.pay(250);
        b.pay(999);
    }
}`,E={id:"iface",tab:"Interfaces",source:u,marks:"5 or 14 marks",q:"What is an interface? Explain with an example.",three:"An interface is a contract: a reference type that lists methods a class promises to provide. Its methods are public abstract and its fields public static final. A class implements it with `implements`, and one class can implement many interfaces.",parts:[{h:"Definition",core:["An **interface** is a **contract**: a reference type, declared with **`interface`**, that lists the methods a class **must** provide, without saying how. A class **signs** the contract with **`implements`** and gives every method a body."],more:["Real-life example: a phone charger socket. Any plug of the right shape fits, whatever company made it. The checkout counter does not care whether you pay by UPI or card; it only needs something that can `pay`."]},{h:"Syntax",core:[{code:`interface Payable {
    void pay(int amount);
}

class Upi implements Payable {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " by UPI");
    }
}`}]},{h:"Rules of an interface",core:["Methods are **`public abstract`** by default. Fields are **`public static final`** (constants). **No constructors**, and **no object** of an interface can be created. A class that implements it must give a **`public`** body to **every** method, or be declared `abstract`. A class can implement **many** interfaces; an interface can **extend** other interfaces."]},{h:"Example program with output",core:[{code:M,out:`Paid 250 by UPI
Paid 999 by card`},"An interface **reference** (`Payable a`) can hold an object of any class that implements it; the call `a.pay(250)` runs that object's own version."]},{h:"Multiple inheritance through interfaces",core:["A class can extend only one class, but it can implement **several interfaces**, so Java gets multiple inheritance of type without the diamond problem.",{code:`interface Camera {
    void click();
}

interface MusicPlayer {
    void play();
}

class Phone implements Camera, MusicPlayer {
    public void click() {
        System.out.println("Photo taken");
    }
    public void play() {
        System.out.println("Song playing");
    }
}

public class Main {
    public static void main(String[] args) {
        Phone p = new Phone();
        p.click();
        p.play();
    }
}`,out:`Photo taken
Song playing`}]},{h:"default and static methods (Java 8)",full:!0,core:["Since Java 8 an interface may also have **`default`** methods (with a body, inherited by every implementing class) and **`static`** methods (called on the interface name).",{code:`interface Greeter {
    void hello();

    default void bye() {
        System.out.println("Bye");
    }

    static void info() {
        System.out.println("Greeter v1");
    }
}

class Desk implements Greeter {
    public void hello() {
        System.out.println("Hello");
    }
}

public class Main {
    public static void main(String[] args) {
        Desk d = new Desk();
        d.hello();
        d.bye();
        Greeter.info();
    }
}`,out:`Hello
Bye
Greeter v1`}]},{h:"Common errors",full:!0,core:["Leaving out `public` on the implementing method:",{code:`class Upi implements Payable {
    void pay(int amount) { }
}`,out:`error: pay(int) in Upi cannot implement pay(int) in Payable
  attempting to assign weaker access privileges; was public`,noRun:!0},"Writing `new Payable()` fails too: an interface is abstract and cannot be instantiated."]},{h:"Uses",core:["Define a **common ability** for unrelated classes (Payable, Comparable, Runnable); achieve **multiple inheritance**; write code that works with **any** implementing class (**loose coupling**); full **abstraction**: what, not how."]},{h:"Conclusion",core:["An interface says what a class must do; each implementing class decides how. It is Java's way to share a contract among unrelated classes and to inherit from more than one type."]}],check:{short:"definition, syntax, rules (public abstract methods, constants, no constructor), one program with output, multiple inheritance with interfaces.",full:"the plug analogy, interface references, default and static methods, the weaker-access error, uses."}},R=[{id:"inh",tab:"Inheritance and its types",source:u,marks:"5 or 14 marks",q:"What is inheritance? Explain its types with examples.",three:"Inheritance is the mechanism by which a subclass acquires the fields and methods of a superclass using `extends` (an IS-A relationship). Types: single, multilevel and hierarchical; multiple and hybrid only through interfaces.",parts:[{h:"Definition",core:["**Inheritance** is the process by which one class **acquires the properties (fields) and behaviour (methods) of another class**. It gives **code reuse** and models an **IS-A** relationship: a Student IS-A Person."],more:["Real-life example: a child inherits features such as eye colour from the parents, and also has features of its own.","Without inheritance, Student, Staff and HOD classes would each repeat the same `name` field and `greet()` method."]},{h:"Terms and syntax",core:["The class that is inherited from is the **superclass** (parent, base class); the class that inherits is the **subclass** (child, derived class).",{code:`class Subclass extends Superclass {
    // new fields and methods
}`}],more:["The subclass gets every non-private member of the superclass, can **add** new members, and can **override** inherited methods. Constructors are not inherited; the subclass calls the parent's with `super(...)`."]},{h:"Single inheritance",core:["**One subclass inherits from one superclass.**",{pre:`  Person
    |
  Student`}],more:[{code:`class Person {
    String name = "Asha";
    void greet() {
        System.out.println("Hi, I am " + name);
    }
}

class Student extends Person {
    int roll = 12;
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.greet();
        System.out.println("Roll " + s.roll);
    }
}`,out:`Hi, I am Asha
Roll 12`}]},{h:"Multilevel inheritance",core:["**A chain**: a class inherits from a class that itself inherits from another.",{pre:`  Vehicle
     |
    Car
     |
   ECar`}],more:[{code:`class Vehicle {
    void move() {
        System.out.println("Vehicle moves");
    }
}

class Car extends Vehicle {
    void honk() {
        System.out.println("Car honks");
    }
}

class ECar extends Car {
    void charge() {
        System.out.println("ECar charges");
    }
}

public class Main {
    public static void main(String[] args) {
        ECar e = new ECar();
        e.move();
        e.honk();
        e.charge();
    }
}`,out:`Vehicle moves
Car honks
ECar charges`},"Real-life example: grandparent, parent, child."]},{h:"Hierarchical inheritance",core:["**Several subclasses inherit from one superclass.**",{pre:`        Person
       /      \\
  Student    Staff`}],more:["Real-life example: one parent with several children. In the full program below, Student and Staff both extend Person."]},{h:"Multiple and hybrid inheritance",core:["**Multiple**: one class with two parent classes. **Not supported with classes** in Java because of the **diamond problem**; it is achieved with **interfaces**. **Hybrid** is a mix of types; its multiple part again needs interfaces.",{pre:`        A
       / \\
      B   C     both B and C override show()
       \\ /
        D       D.show(): B's or C's?  (ambiguous)`,title:"The diamond problem"}],more:[{code:`interface Camera {
    void click();
}

interface MusicPlayer {
    void play();
}

class Phone implements Camera, MusicPlayer {
    public void click() {
        System.out.println("Photo taken");
    }
    public void play() {
        System.out.println("Song playing");
    }
}

public class Main {
    public static void main(String[] args) {
        Phone p = new Phone();
        p.click();
        p.play();
    }
}`,out:`Photo taken
Song playing`},"Interfaces avoid the diamond problem because they carry no method bodies to clash (the class writes its own)."]},{h:"The super keyword",full:!0,core:["`super(...)` calls the parent's constructor (it must be the first line); `super.method()` calls the parent's version of an overridden method. The parent part of an object is always built first.",{code:`class Person {
    String name;
    Person(String name) {
        this.name = name;
        System.out.println("Person constructor");
    }
}

class Student extends Person {
    Student(String name) {
        super(name);
        System.out.println("Student constructor");
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Asha");
        System.out.println(s.name);
    }
}`,out:`Person constructor
Student constructor
Asha`}]},{h:"Advantages",core:["**Code reuse**, less duplication, easier maintenance (fix once in the parent), **method overriding** (runtime polymorphism), and a natural model of real-world hierarchies."]},{h:"One program, three types",full:!0,core:[{code:j,out:`Hi, I am Asha
Hi, I am Meena
Hi, I am Dr. Rao
I head the department`}]},{h:"Conclusion",core:["Inheritance lets new classes be built from existing ones. Java supports single, multilevel and hierarchical inheritance with classes, and multiple and hybrid inheritance through interfaces."]}],check:{short:"definition, terms and syntax, each type with a diagram, why multiple inheritance needs interfaces (diamond problem), advantages.",full:"a program with output for each type, the super keyword and constructor order, real-life examples, one program showing three types."}},E,{id:"absint",tab:"Abstract class vs interface",source:u,marks:"5 or 14 marks",q:"Differentiate between an abstract class and an interface with an example.",three:"An abstract class (declared `abstract`) can have abstract and normal methods, fields and constructors; a class extends only one. An interface is a contract of public abstract methods and constants; a class can implement many interfaces.",parts:[{h:"Abstract class",core:["A class declared with **`abstract`**. It **cannot be instantiated**; it may contain **abstract methods** (no body) as well as normal methods, fields and constructors. A subclass must override every abstract method.",{code:`abstract class Shape {
    abstract int area();
    void show() {
        System.out.println("Area: " + area());
    }
}

class Square extends Shape {
    int side = 4;
    int area() {
        return side * side;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Square();
        s.show();
    }
}`,out:"Area: 16"}],more:['`new Shape()` is a compile error: "Shape is abstract; cannot be instantiated".','Real-life example: "Shape" is an idea; you can draw a square or a circle, but not a plain "shape". Abstract classes give 0 to 100 percent abstraction.']},{h:"Interface",core:["A **contract** declared with **`interface`**. Its methods are `public abstract` by default (Java 8 allows `default` and `static` methods with bodies), and its fields are `public static final` constants. A class **implements** it.",{code:`interface Payable {
    int FEE = 10;
    void pay(int amount);
}

class Upi implements Payable {
    public void pay(int amount) {
        System.out.println("Paid " + (amount + FEE) + " by UPI");
    }
}

class Card implements Payable {
    public void pay(int amount) {
        System.out.println("Paid " + (amount + FEE) + " by card");
    }
}

public class Main {
    public static void main(String[] args) {
        Payable[] ways = { new Upi(), new Card() };
        for (Payable p : ways) {
            p.pay(500);
        }
    }
}`,out:`Paid 510 by UPI
Paid 510 by card`}],more:['The implementing method must be `public`; leaving it out is an error ("attempting to assign weaker access privileges").',"Real-life example: a power socket is an interface. Any plug that follows the shape works, whatever the appliance."]},{h:"Differences",core:[{table:[["Point","Abstract class","Interface"],["Keyword","`abstract class`","`interface`"],["Used with","`extends` (only one)","`implements` (many)"],["Methods","Abstract and normal","Abstract (plus `default`, `static`)"],["Variables","Any kind (instance, static)","Only `public static final` constants"],["Constructors","Yes","No"],["Access of members","Any (private, protected...)","Public"],["Multiple inheritance","Not possible","Possible"],["Abstraction","0 to 100 percent","100 percent (before Java 8)"],["Best for","Related classes sharing code","Unrelated classes sharing an ability"]]}]},{h:"Using both together",full:!0,core:["A class can extend one abstract class and implement interfaces at the same time.",{code:`interface Drawable {
    void draw();
}

abstract class Shape implements Drawable {
    String color = "red";
    abstract double area();
}

class Circle extends Shape {
    double r = 1;
    double area() {
        return 3.14 * r * r;
    }
    public void draw() {
        System.out.println("Drawing a " + color + " circle of area " + area());
    }
}

public class Main {
    public static void main(String[] args) {
        new Circle().draw();
    }
}`,out:"Drawing a red circle of area 3.14"}]},{h:"When to use which",core:["Use an **abstract class** for closely related classes that share code and state (Shape, Square, Circle). Use an **interface** when unrelated classes share a capability (Payable for UPI and Card), or when a class needs several types."]},{h:"Conclusion",core:["Both provide abstraction and cannot be instantiated. An abstract class is a partly built parent; an interface is a pure contract that any class can sign, any number of times."]}],check:{short:"a definition of each, one program each with output, the difference table.",full:"real-life examples, the instantiation and weaker-access errors, a class using both, when to use which."}},{id:"fin",tab:"The final keyword",source:u,marks:"3 or 5 marks",q:"Explain the uses of the final keyword in Java.",three:'`final` means "cannot be changed": a final variable is a constant, a final method cannot be overridden, and a final class cannot be extended.',parts:[{h:"Definition",core:["`final` is a **non-access modifier** meaning the item **cannot be changed** after it is defined. It can be applied to **variables, methods and classes**."]},{h:"final variable",core:["Its value **cannot be changed** once assigned: it is a **constant**. Constants are written in UPPER_CASE.",{code:`final int MAX_SEATS = 60;
final double PI = 3.14159;
System.out.println("Seats: " + MAX_SEATS);
System.out.println("PI: " + PI);`,out:`Seats: 60
PI: 3.14159`}],more:[{code:"MAX_SEATS = 70;",out:"error: cannot assign a value to final variable MAX_SEATS",noRun:!0},"A **blank final** instance variable is given its value once, in the constructor, so every object can have its own unchangeable value:",{code:`class Student {
    final int roll;
    Student(int roll) {
        this.roll = roll;
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student(1);
        Student b = new Student(2);
        System.out.println(a.roll + " " + b.roll);
    }
}`,out:"1 2"}]},{h:"final method",core:["**Cannot be overridden** by a subclass. It is still inherited and can be called. Used to protect behaviour that must not change.",{code:`class Bank {
    final double interestRate() {
        return 7.5;
    }
}

class MyBank extends Bank {
}

public class Main {
    public static void main(String[] args) {
        MyBank b = new MyBank();
        System.out.println("Rate: " + b.interestRate());
    }
}`,out:"Rate: 7.5"}],more:[{code:`class MyBank extends Bank {
    double interestRate() {
        return 12.0;
    }
}`,out:`error: interestRate() in MyBank cannot override interestRate() in Bank
  overridden method is final`,noRun:!0}]},{h:"final class",core:["**Cannot be extended** (no subclass). Example: `java.lang.String` is final. Used for security and to stop behaviour being changed.",{code:`final class Config { }
class MyConfig extends Config { }`,out:"error: cannot inherit from final Config",noRun:!0}]},{h:"Summary table",core:[{table:[["Applied to","Meaning","Example"],["Variable","Value cannot change (constant)","`final int MAX = 60;`"],["Method","Cannot be overridden","`final void show()`"],["Class","Cannot be extended","`final class String`"]]}],more:["`final` and `abstract` together is a compile error: `abstract` needs a subclass to complete it, while `final` forbids one."]},{h:"Conclusion",core:["`final` locks a value, a method or a whole class, which protects constants, important behaviour and security-sensitive classes from change."]}],check:{short:"definition, final variable, method and class each with an example, the summary table.",full:"the compile errors for each, blank final variables, final vs abstract."}}],x=[["Single inheritance: Person and Student","class Student extends Person; call inherited greet()","Lesson 9.1"],["Constructor chaining with super","super(name) first line; parent constructor runs first","Lesson 9.2"],["Method overriding with super.method()","@Override void show() { super.show(); System.out.println(roll); }","Lesson 9.2"],["Multilevel: Vehicle, Car, ECar","ECar extends Car extends Vehicle; e.start() climbs two levels","Lesson 9.3"],["Hierarchical: Person, Student, Staff","two subclasses of one parent","Lesson 9.3"],["Abstract Shape with area()","abstract int area(); Square and Rect implement it","Lesson 9.4"],["Payment interface","interface Payable; Upi and Card implement pay()","Lesson 9.5"],["Multiple inheritance using interfaces","class Phone implements Camera, MusicPlayer","Lesson 9.5"]];function k(){const[a,c]=m.useState(null);return e.jsx("div",{style:{display:"grid",gap:6,gridTemplateColumns:"repeat(auto-fit, minmax(230px, 1fr))",margin:"6px 0 10px"},children:x.map(([i,o,r],l)=>e.jsxs("div",{onClick:()=>c(a===l?null:l),style:{cursor:"pointer",border:`1.5px solid ${a===l?n.green:n.border}`,borderRadius:10,padding:"8px 12px",background:a===l?y(n.green,"08"):n.card},children:[e.jsx("div",{style:{fontWeight:700,fontSize:14},children:i}),a===l?e.jsxs("div",{style:{fontSize:13,marginTop:4},children:[e.jsx("span",{style:{fontFamily:g,color:n.green},children:o}),e.jsx("br",{}),e.jsx("span",{style:{fontFamily:I,fontSize:11,color:n.bronze},children:r})]}):e.jsx("div",{style:{fontSize:12,color:n.muted},children:"Name the key idea, then tap"})]},i))})}w.print=()=>({cards:v});S.print=()=>({diffs:f});k.print=()=>({programs:x});const T=[{label:"Flashcards",kicker:"DEFINITIONS",title:"Eight terms, one line each",blocks:[e.jsx(h,{children:"Every syllabus Unit II answer about inheritance is built from these words. Say each definition aloud before you flip the card."}),e.jsx(w,{}),e.jsx(p,{children:"extends passes code down, super reaches up, abstract demands, interface promises, final forbids."})]},{label:"Differences",kicker:"DIFFERENTIATE",title:"Four pairs examiners love",blocks:[e.jsx(h,{children:"Sort the statements; the answer table builds itself."}),e.jsx(S,{}),e.jsxs(p,{children:["Write differences as a two-column table, each row comparing the ",e.jsx("em",{children:"same"})," aspect, with an example row at the end."]})]},{label:"Long Answer",kicker:"LONG ANSWER",title:"Inheritance · Interfaces · Abstract vs interface · final",blocks:[e.jsxs(h,{children:["The four long-answer questions on inheritance and interfaces (syllabus Unit II). Pick a question, write your answer on paper, then compare. ",e.jsx("strong",{children:"Key points only"})," is the short, to-the-point answer; ",e.jsx("strong",{children:"Full answer"})," adds a program for every type and the compile errors examiners ask about."]}),e.jsx(C,{answers:R}),e.jsxs(P,{color:n.purple,icon:"💡",children:["Memory trick for the types: ",e.jsx("strong",{children:'"S-M-H work, M-H need help"'}),": Single, Multilevel, Hierarchical work with classes; Multiple and Hybrid need interfaces."]}),e.jsx(p,{children:"Definition + syntax + each type with a diagram and a line of code + a program with output = a complete answer."})]},{label:"Programs",kicker:"PROGRAM QUESTIONS",title:"Eight programs, one key idea each",blocks:[e.jsx(h,{children:"The inheritance programs from the course plan (sessions 21 to 24). Before tapping, say the one idea that cracks it:"}),e.jsx(k,{}),e.jsx(p,{children:"In the exam, write the key idea as a comment above your code. If the program has a small slip, the examiner can still see you knew the method."})]}],D=[{q:"Which type of inheritance does Java NOT support with classes?",options:["Single","Multilevel","Hierarchical","Multiple"],answer:3,explain:"A class can extend only one class; multiple inheritance is done with interfaces."},{q:"Which statement about interfaces is FALSE?",options:["A class can implement several","Fields are public static final","They can have constructors","Methods are public by default"],answer:2,explain:"Interfaces have no constructors; you can't create an object of one."},{q:"Which combination is a compile error?",options:["abstract class with a normal method","final class with a final method","abstract final class","class extends one class and implements two interfaces"],answer:2,explain:"abstract needs a subclass; final forbids one."},{q:"super(…) in a constructor must be…",options:["The last statement","The first statement","Inside a method","Static"],answer:1,explain:"The parent part is built before the child's code runs."}];function B(a){return e.jsx(A,{...a,unitId:"Unit9_T",crumb:"MODULE 9 › THEORY CORNER",title:"Theory Corner: Inheritance, Interfaces and final",sections:T,quiz:D,next:{title:"Module 9 complete! Next: Module 10 — Polymorphism and Exceptions",text:"One call, many behaviours: overloading, overriding, how Java picks which version runs, and programs that survive errors. Syllabus Unit III begins."}})}export{R as ANSWERS,B as default};
