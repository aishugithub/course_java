import{j as e,r as u}from"./index-BBA-k3iv.js";import{L as w,P as h,K as m,N as v}from"./Lesson-D8n16b2K.js";import{E as S}from"./ExamAnswer-Ds95nD8f.js";import{T as a,C as j,t as g}from"./CodeExercise-UW3DOjoI.js";import"./programs-DqY4jRIF.js";const p=(s,c=a.navy)=>({padding:"6px 12px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13,border:`1.5px solid ${s?c:a.border}`,background:s?c:a.card,color:s?"#fff":a.slate}),f=[["Class",a.purple,"A blueprint that defines the fields (data) and methods (behaviour) its objects will have.","Student: every student has a name and can introduce()","class Student { String name; }"],["Object",a.teal,"An instance of a class: a real thing in memory with its own values for the fields.","Asha, CSE, roll no. 21","Student a = new Student();"],["Encapsulation",a.green,"Wrapping data and the methods that use it into one unit, and hiding the data from outside access.","ATM: you can't touch the balance, only withdraw() through checks","private int balance;"],["Abstraction",a.blue,"Showing only the essential features and hiding the implementation details.","Car: steering and pedals, not the fuel-injection system","abstract class / interface (syllabus Unit II)"],["Inheritance",a.orange,"One class acquiring the fields and methods of another (IS-A relationship); promotes reuse.","Dog IS AN Animal: gets eat() and sleep() free","class Dog extends Animal { }"],["Polymorphism",a.red,"One name, many forms: the same method call behaves differently depending on the object.","makeSound(): Woof, Meow, Moo","overriding, overloading (syllabus Unit III)"]];function y(){const[s,c]=u.useState({});return e.jsx("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",margin:"6px 0 10px"},children:f.map(([o,l,i,d,t],n)=>e.jsx("div",{onClick:()=>c({...s,[n]:!s[n]}),style:{cursor:"pointer",minHeight:150,border:`2px solid ${l}`,borderRadius:14,padding:"12px 14px",background:s[n]?g(l,"0C"):a.card,transition:"background .2s"},children:s[n]?e.jsxs("div",{style:{fontSize:13.5,color:a.slate,lineHeight:1.55},children:[e.jsx("div",{style:{fontWeight:700,color:l,marginBottom:3},children:o}),i,e.jsxs("div",{style:{marginTop:6},children:["🌍 ",d]}),e.jsx("div",{style:{marginTop:6,fontFamily:j,fontSize:12.5,color:a.navy,background:a.codeBg,borderRadius:6,padding:"3px 7px"},children:t})]}):e.jsxs("div",{style:{height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",gap:6},children:[e.jsx("div",{style:{fontSize:20,fontWeight:700,color:l},children:o}),e.jsx("div",{style:{fontSize:12,color:a.muted},children:"Say the definition aloud, then tap"})]})},o))})}const b={co:{a:"Class",b:"Object",rows:[["A blueprint or template","a"],["An instance: a real thing","b"],["Logical entity: takes no heap memory by itself","a"],["Physical entity: occupies memory on the heap","b"],["Declared once, with the class keyword","a"],["Created many times, with new","b"]]},ea:{a:"Encapsulation",b:"Abstraction",rows:[["Hides the DATA","a"],["Hides the COMPLEXITY (how it works)","b"],["Achieved with private fields + methods","a"],["Achieved with abstract classes and interfaces","b"],["ATM guarding the balance","a"],["Car pedals hiding the engine","b"]]},ih:{a:"IS-A (inheritance)",b:"HAS-A (a part)",rows:[["Dog and Animal","a"],["Car and Engine","b"],["Uses extends","a"],["One object stored as a field inside another","b"]]}};function x(){const[s,c]=u.useState("co"),[o,l]=u.useState({}),i=b[s],d=t=>i.rows.filter(([n,r])=>o[s+n]===t&&r===t).map(([n])=>n);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:Object.entries(b).map(([t,n])=>e.jsxs("button",{onClick:()=>c(t),style:p(s===t),children:[n.a," vs ",n.b]},t))}),e.jsx("div",{style:{display:"grid",gap:6},children:i.rows.map(([t,n])=>{const r=o[s+t];return r===n?null:e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${r?a.red:a.border}`,borderRadius:10,padding:"6px 10px",background:a.card},children:[e.jsx("span",{style:{flex:"1 1 240px",fontSize:14},children:t}),e.jsxs("button",{onClick:()=>l({...o,[s+t]:"a"}),style:p(!1,a.purple),children:["← ",i.a]}),e.jsxs("button",{onClick:()=>l({...o,[s+t]:"b"}),style:p(!1,a.teal),children:[i.b," →"]}),r&&e.jsx("span",{style:{fontSize:12.5,color:a.red},children:"Not that one"})]},t)})}),e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",marginTop:12,fontSize:14},children:[e.jsx("thead",{children:e.jsx("tr",{children:[i.a,i.b].map((t,n)=>e.jsx("th",{style:{textAlign:"left",padding:"8px 10px",background:g(n?a.teal:a.purple,"14"),color:n?a.teal:a.purple,border:`1px solid ${a.border}`},children:t},t))})}),e.jsx("tbody",{children:Array.from({length:i.rows.length/2}).map((t,n)=>e.jsx("tr",{children:["a","b"].map(r=>e.jsx("td",{style:{padding:"7px 10px",border:`1px solid ${a.border}`,color:a.slate,background:a.card,height:22},children:d(r)[n]||""},r))},n))})]}),e.jsx("div",{style:{fontSize:13,color:a.muted,marginTop:6},children:"Sort every statement; the exam-ready table fills itself in."})]})}const A=`abstract class Animal {                    // abstraction
    private String name;                   // encapsulation
    Animal(String name) {
        this.name = name;
    }
    String getName() {
        return name;
    }
    abstract void makeSound();
}

class Dog extends Animal {                 // inheritance
    Dog(String name) {
        super(name);
    }
    void makeSound() {                     // polymorphism (overriding)
        System.out.println(getName() + " says Woof");
    }
}

class Cat extends Animal {
    Cat(String name) {
        super(name);
    }
    void makeSound() {
        System.out.println(getName() + " says Meow");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal[] pets = { new Dog("Tommy"), new Cat("Kitty") };   // objects
        for (Animal a : pets) {
            a.makeSound();
        }
    }
}`,k=[{id:"oop",tab:"OOP concepts",source:"QUESTION BANK · SYLLABUS UNIT I",marks:"5 or 14 marks",q:"Explain in detail about the various object-oriented programming concepts with an example.",three:"OOP builds programs from objects that hold data and methods together. Its concepts are class, object, encapsulation (hiding data), abstraction (hiding complexity), inheritance (reusing a parent class) and polymorphism (one name, many forms).",parts:[{h:"Introduction",core:["**Object-oriented programming (OOP)** organises a program around **objects**, which combine data (fields) and behaviour (methods), instead of around functions alone as in C. Java is an object-oriented language: every program is built from classes."],more:["Real-life view: a college has students, teachers and courses. In OOP each of these becomes a class, and each real student becomes an object with its own name and marks.",{table:[["Procedural (C)","Object-oriented (Java)"],["Program = functions","Program = objects"],["Data and functions are separate","Data and methods are bundled in a class"],["Data is open to every function","Data can be hidden with `private`"],["Hard to reuse and extend","Reuse through inheritance"]]}]},{h:"Class and object",core:["A **class** is a blueprint (template) that defines fields and methods. An **object** is an instance of a class, created with `new`; it has its own copy of the fields.",{code:`class Student {
    String name;
    int marks;
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();   // s1 is an object
    }
}`}],more:["Real-life example: a house plan is the class; each house built from it is an object. One class can make any number of objects.",{code:`class Student {
    String name;
    int marks;
    void show() {
        System.out.println(name + " scored " + marks);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.name = "Asha";
        s1.marks = 92;
        Student s2 = new Student();
        s2.name = "Ravi";
        s2.marks = 85;
        s1.show();
        s2.show();
    }
}`,out:`Asha scored 92
Ravi scored 85`}]},{h:"Encapsulation",core:["Encapsulation **wraps data and methods into one unit** (a class) and **hides the data** with `private`, so it can be reached only through methods. Advantage: data security and control.","Real-life example: a capsule hides the medicine inside; a bank hides your balance, which changes only through deposit and withdraw."],more:[{code:`class Account {
    private int balance = 1000;
    public void withdraw(int amount) {
        if (amount <= balance) {
            balance = balance - amount;
            System.out.println("Withdrawn " + amount);
        } else {
            System.out.println("Insufficient balance");
        }
    }
    public int getBalance() {
        return balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Account acc = new Account();
        acc.withdraw(300);
        acc.withdraw(5000);
        System.out.println("Balance = " + acc.getBalance());
    }
}`,out:`Withdrawn 300
Insufficient balance
Balance = 700`},"Writing `acc.balance = 99999;` in `Main` gives a compile error, because `balance` is private. The method checks every change."]},{h:"Abstraction",core:["Abstraction **shows only the essential features and hides the implementation details**. In Java it is achieved with **abstract classes** and **interfaces**. Advantage: reduces complexity.","Real-life example: a driver uses the steering wheel and pedals without knowing how the engine works."],more:[{code:`abstract class Shape {
    abstract double area();
}

class Circle extends Shape {
    double r = 2;
    double area() {
        return 3.14 * r * r;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Circle();
        System.out.println("Area = " + s.area());
    }
}`,out:"Area = 12.56"},"The user of `Shape` only knows that every shape has an `area()`; how it is calculated is hidden inside each subclass.","Encapsulation vs abstraction: encapsulation hides the **data**; abstraction hides the **complexity**."]},{h:"Inheritance",core:["Inheritance lets a **child class acquire the fields and methods of a parent class** using `extends`. It models an **IS-A** relationship (a Dog is an Animal). Advantage: code reusability.",{code:`class Animal {
    void eat() {
        System.out.println("Animal eats");
    }
}

class Dog extends Animal {   // Dog gets eat() from Animal
}`}],more:[{code:`class Animal {
    void eat() {
        System.out.println("Animal eats");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Dog barks");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat();
        d.bark();
    }
}`,out:`Animal eats
Dog barks`},{pre:`        Animal
       /      \\
     Dog      Cat`,title:"Draw the family tree"},"Real-life example: a child inherits features from the parents and also has features of its own. Types: single, multilevel, hierarchical (and multiple through interfaces)."]},{h:"Polymorphism",core:["Polymorphism means **one name, many forms**. **Compile-time** polymorphism is method **overloading** (same name, different parameters); **runtime** polymorphism is method **overriding** (a child redefines a parent's method). Advantage: flexibility.","Real-life example: one person is a student in class, a customer in a shop and a son or daughter at home."],more:[{code:`class Calc {
    int add(int a, int b) {
        return a + b;
    }
    int add(int a, int b, int c) {
        return a + b + c;
    }
}

public class Main {
    public static void main(String[] args) {
        Calc c = new Calc();
        System.out.println(c.add(2, 3));
        System.out.println(c.add(2, 3, 4));
    }
}`,out:`5
9`},"Overriding is shown in the full program below: the same call `a.makeSound()` prints Woof for a Dog and Meow for a Cat."]},{h:"One program, all the concepts",full:!0,core:[{code:A,out:`Tommy says Woof
Kitty says Meow`}]},{h:"Conclusion",core:["Together, class, object and the four pillars make Java programs **modular, secure, reusable and easy to maintain**, which is why Java is used for large real-world systems."]}],check:{short:"introduction, class and object, each pillar with a definition, a real-life example and its advantage, a small code line each, conclusion.",full:"procedural vs OOP table, a program with output for every concept, the family-tree diagram, one program using all four."}}];y.print=()=>({cards:f});x.print=()=>({diffs:b});const O=[{label:"Flashcards",kicker:"DEFINITIONS",title:"Six terms, one line each",blocks:[e.jsx(h,{children:"Every OOP answer is built from these six definitions. Say each one aloud before you flip the card."}),e.jsx(y,{}),e.jsxs(m,{children:["A good definition has three parts: ",e.jsx("strong",{children:"what it is"}),", a ",e.jsx("strong",{children:"real-world example"}),", and the ",e.jsx("strong",{children:"Java keyword"})," that does it."]})]},{label:"Differences",kicker:"DIFFERENTIATE",title:'The "differentiate" questions',blocks:[e.jsx(h,{children:'Examiners love "differentiate X and Y". Sort the statements; the answer table builds itself.'}),e.jsx(x,{}),e.jsxs(v,{color:a.purple,icon:"💡",children:["Encapsulation vs abstraction is the most-confused pair. Shortcut: encapsulation hides the ",e.jsx("strong",{children:"data"}),"; abstraction hides the ",e.jsx("strong",{children:"complexity"}),"."]}),e.jsxs(m,{children:["Write differences as a two-column table with at least four rows, each row comparing the ",e.jsx("em",{children:"same"})," aspect."]})]},{label:"Long Answer",kicker:"THE BIG QUESTION",title:"Explain the OOP concepts with an example",blocks:[e.jsxs(h,{children:["The question bank's big theory question on OOP (syllabus Unit I). Write your answer on paper first, then compare. ",e.jsx("strong",{children:"Key points only"})," is the short, to-the-point answer; ",e.jsx("strong",{children:"Full answer"})," adds a program with output for every concept."]}),e.jsx(S,{answers:k}),e.jsx(m,{children:"Structure wins marks: a heading per concept, definition → example → advantage, and one small code snippet. Add a diagram (the Animal family tree) if you have time."})]}],I=[{q:"Which statement about a class is TRUE?",options:["It occupies heap memory as soon as it is written","It is a blueprint; objects are created from it with new","A program can have only one object per class","It is the same thing as an object"],answer:1,explain:"A class is the blueprint. Memory for an object is allocated on the heap only when new runs, and you can make as many objects as you like."},{q:'"Hides the implementation and shows only the essential features" defines…',options:["Encapsulation","Abstraction","Inheritance","Polymorphism"],answer:1,explain:"Abstraction hides complexity. Encapsulation is about hiding the data inside a class."},{q:"The advantage most associated with inheritance is…",options:["Data security","Code reusability","Faster compilation","Smaller .class files"],answer:1,explain:"The child reuses the parent's fields and methods instead of rewriting them."},{q:"In a 'differentiate' answer, the best format is…",options:["One long paragraph","A two-column table comparing the same aspect in each row","Only code","Only a diagram"],answer:1,explain:"Examiners scan for point-by-point comparison. A table with matched rows makes every difference easy to mark."}];function R(s){return e.jsx(w,{...s,unitId:"Unit3_T",crumb:"MODULE 3 › THEORY CORNER",title:"Theory Corner: OOP Concepts",sections:O,quiz:I,next:{title:"Module 3 complete! Next: Module 4 — Data",text:"Your objects can only hold text so far. Next: the eight primitive types, casting, variables and constants, so they can hold marks, prices and more."}})}export{k as ANSWERS,R as default};
