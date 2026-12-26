import{j as e,r as h}from"./index-muF8u6X1.js";import{L as P,P as u,N as A,K as p,b as f}from"./Lesson-PmfRnOP-.js";import{T as t,C as l,t as k,M as g}from"./CodeExercise-D0OuKm7k.js";import"./programs-BUd-P_wI.js";const m=(n,o=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?o:t.border}`,background:n?o:t.card,color:n?"#fff":t.slate}),x={fontFamily:l,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"};function b({title:n,fields:o,col:s=t.purple,dim:i}){return e.jsxs("div",{style:{border:`2px solid ${s}`,borderRadius:10,padding:"6px 10px",background:k(s,"0C"),minWidth:150,opacity:i?.55:1},children:[e.jsx("div",{style:{fontFamily:g,fontSize:12,color:s,fontWeight:700},children:n}),o.map(([a,r])=>{const c=r==="null"||r===0;return e.jsxs("div",{style:{fontFamily:l,fontSize:14,color:c?t.red:t.text},children:[a," = ",e.jsx("strong",{children:r}),c&&" ⚠"]},a)})]})}const w=[["name",'"Asha"'],["age",19],["dept",'"CSE"']];function C(){const[n,o]=h.useState(!1),[s,i]=h.useState({name:!0,age:!1,dept:!0});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8},children:[e.jsx("button",{onClick:()=>o(!1),style:m(!n,t.red),children:"Fill it field by field"}),e.jsx("button",{onClick:()=>o(!0),style:m(n,t.green),children:"Use a constructor"})]}),e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsx("div",{style:{flex:"1 1 260px"},children:n?e.jsx("div",{style:x,children:'Student s = new Student("Asha", 19, "CSE");'}):e.jsxs("div",{style:{...x,whiteSpace:"normal"},children:[e.jsx("div",{children:"Student s = new Student();"}),w.map(([a,r])=>e.jsxs("label",{style:{display:"flex",gap:6,alignItems:"center",cursor:"pointer",opacity:s[a]?1:.45,textDecoration:s[a]?"none":"line-through"},children:[e.jsx("input",{type:"checkbox",checked:s[a],onChange:()=>i({...s,[a]:!s[a]}),style:{accentColor:t.navy}}),"s.",a," = ",r,";"]},a)),e.jsx("div",{style:{fontFamily:"inherit",fontSize:12,color:t.muted,marginTop:4},children:"Untick a line: that's the one you forgot."})]})}),e.jsx(b,{title:"s → Student",fields:w.map(([a,r])=>[a,n||s[a]?r:a==="age"?0:"null"])})]}),e.jsx("div",{style:{fontSize:14,marginTop:8,color:n?t.green:t.slate},children:n?"One line, and the object is born complete. Leave out an argument and the compiler stops you.":"Forget a line and Java doesn't complain: the field just stays null or 0, and the bug appears much later."})]})}const T=[["Same name as the class","class Student → Student(…). Capital S, exactly."],["No return type, not even void","Write void Student() and it becomes an ordinary method. new no longer runs it."],["Runs automatically on new","You never call it like s.Student(). new Student(…) calls it once, at birth."],["Java adds a default one only if you wrote none","Write Student(String n) and new Student() stops compiling: the free no-argument one is gone."]];function N(){const[n,o]=h.useState({}),[s,i]=h.useState(!0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"grid",gap:8,gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))"},children:T.map(([a,r],c)=>e.jsxs("div",{onClick:()=>o({...n,[c]:!n[c]}),style:{cursor:"pointer",border:`1.5px solid ${n[c]?t.blue:t.border}`,borderRadius:10,padding:"8px 12px",background:n[c]?k(t.blue,"0A"):t.card},children:[e.jsxs("div",{style:{fontWeight:700,fontSize:14},children:[c+1,". ",a]}),e.jsx("div",{style:{fontSize:13,color:n[c]?t.slate:t.muted,marginTop:3},children:n[c]?r:"Tap for the detail"})]},a))}),e.jsx("div",{style:{marginTop:12,fontWeight:700,fontSize:14},children:"Spot the difference:"}),e.jsxs("div",{style:{display:"flex",gap:6,margin:"6px 0"},children:[e.jsx("button",{onClick:()=>i(!0),style:{...m(s,t.red),fontFamily:l},children:"void Phone()"}),e.jsx("button",{onClick:()=>i(!1),style:{...m(!s,t.green),fontFamily:l},children:"Phone()"})]}),e.jsx("div",{style:x,children:`class Phone {
    String brand;
    ${s?"void Phone() {":"Phone() {     "}
        brand = "Nokia";
    }
}

public class Main {
    public static void main(String[] args) {
        Phone p = new Phone();
        System.out.println(p.brand);   // ${s?"null":"Nokia"}
    }
}`}),e.jsx("div",{style:{fontSize:14,color:s?t.red:t.green},children:s?"With void it's just a method that happens to be named Phone. new uses Java's free default constructor, which sets nothing: null.":"No return type: a real constructor. new runs it, so brand is Nokia."})]})}const S=(n,o)=>`class Student {
    String name;
    int age;

${n.map(s=>s?"    "+s:"").join(`
`)}
}

public class Main {
    public static void main(String[] args) {
${o.map(s=>"        "+s).join(`
`)}
    }
}`,j={def:{name:"Default (no-arg)",code:S(["Student() {",'    name = "New student";',"    age = 18;","}"],["Student a = new Student();"]),objs:[["a → Student",[["name",'"New student"'],["age",18]]]],say:"No parameters. Every object starts with the same sensible values. (If you write NO constructor at all, Java adds an empty one that leaves null and 0.)"},par:{name:"Parameterised",code:S(["Student(String name, int age) {","    this.name = name;","    this.age = age;","}"],['Student a = new Student("Asha", 19);','Student b = new Student("Ravi", 20);']),objs:[["a → Student",[["name",'"Asha"'],["age",19]]],["b → Student",[["name",'"Ravi"'],["age",20]]]],say:"The caller passes the values. Each object is born with its own data. this.name = name from Lesson 8.2 is in every one of these."},copy:{name:"Copy",code:S(["Student(String name, int age) {","    this.name = name;","    this.age = age;","}","","Student(Student other) {","    this.name = other.name;","    this.age = other.age;","}"],['Student a = new Student("Asha", 19);',"Student b = new Student(a);","b.age = 25;"]),objs:[["a → Student",[["name",'"Asha"'],["age",19]]],["b → Student (a NEW object)",[["name",'"Asha"'],["age",25]]]],say:"Takes an object of the same class and copies its fields into a brand-new object. Changing b leaves a alone. Compare b = a (Lesson 7.1): that makes two arrows to ONE object."}};function W(){const[n,o]=h.useState("par"),s=j[n];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8},children:Object.entries(j).map(([i,a])=>e.jsx("button",{onClick:()=>o(i),style:m(n===i,t.blue),children:a.name},i))}),e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsx("div",{style:{...x,flex:"1 1 280px",margin:0},children:s.code}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:s.objs.map(([i,a])=>e.jsx(b,{title:i,fields:a},i))})]}),e.jsx("div",{style:{fontSize:14,color:t.slate,marginTop:8},children:s.say})]})}const y=[{say:"new asks the heap for space for one Student. Every field gets its default value first.",fields:[["name","null"],["age",0]],frame:null,s:"?"},{say:"The constructor is called. Its parameters are copied in, just like a method call.",fields:[["name","null"],["age",0]],frame:[["name",'"Asha"'],["age",19]],s:"?"},{say:"this.name = name; the field takes the parameter's value.",fields:[["name",'"Asha"'],["age",0]],frame:[["name",'"Asha"'],["age",19]],s:"?"},{say:"this.age = age;",fields:[["name",'"Asha"'],["age",19]],frame:[["name",'"Asha"'],["age",19]],s:"?"},{say:"The constructor ends (its frame goes). new hands back the reference, and s points to a complete object.",fields:[["name",'"Asha"'],["age",19]],frame:null,s:"→ Student"}];function E(){const[n,o]=h.useState(0),s=y[n],i=n===y.length-1;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{fontFamily:l,fontSize:15,marginBottom:8},children:'Student s = new Student("Asha", 19);'}),e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsxs("div",{style:{border:`2px solid ${t.teal}`,borderRadius:10,padding:"6px 10px",minWidth:140},children:[e.jsx("div",{style:{fontFamily:g,fontSize:11,color:t.teal},children:"main"}),e.jsxs("div",{style:{fontFamily:l,fontSize:14},children:["s = ",e.jsx("strong",{children:s.s})]})]}),s.frame&&e.jsxs("div",{style:{border:`2px solid ${t.blue}`,borderRadius:10,padding:"6px 10px",minWidth:150},children:[e.jsx("div",{style:{fontFamily:g,fontSize:11,color:t.blue},children:"Student(…) parameters"}),s.frame.map(([a,r])=>e.jsxs("div",{style:{fontFamily:l,fontSize:14},children:[a," = ",e.jsx("strong",{children:r})]},a))]}),e.jsx(b,{title:"heap: Student",fields:s.fields})]}),e.jsx("div",{style:{fontSize:14,color:t.slate,margin:"8px 0"},children:s.say}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>o(Math.max(0,n-1)),style:f(t.card,t.navy),children:"◀ Back"}),e.jsx("button",{disabled:i,onClick:()=>o(n+1),style:f(i?t.muted:t.navy,"#fff",i),children:"Step ▶"}),e.jsxs("span",{style:{fontFamily:g,fontSize:12,color:t.muted,alignSelf:"center"},children:[n+1," / ",y.length]})]})]})}const v=`class Student {
    String name;
    int age;

    Student(String name, int age) {
        this.name = name;
        this.age = age;
    }

    void show() {
        System.out.println(name + ", " + age);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student("Asha", 19);
        Student b = new Student("Ravi", 20);
        a.show();
        b.show();
    }
}`,F=`class Phone {
    String brand;

    void Phone() {
        brand = "Nokia";
    }
}

public class Main {
    public static void main(String[] args) {
        Phone p = new Phone();
        System.out.println("Brand: " + p.brand);
    }
}`,O=`class Book {
    String title = "None";
    int pages;

    Book() {
        title = "Untitled";
        pages = 100;
    }

    Book(String t, int p) {
        title = t;
        pages = p;
    }
}

public class Main {
    public static void main(String[] args) {
        Book a = new Book();
        Book b = new Book("Java", 450);
        System.out.println(a.title + " " + a.pages);
        System.out.println(b.title + " " + b.pages);
    }
}`,R={student:{id:"student",kind:"type",title:"A parameterised constructor",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," give every ",e.jsx("code",{children:"Student"})," its name and age the moment it is created, with a parameterised constructor, then show two students. Notice: no return type, same name as the class."]}),show:v,typeLines:[5,6,7,11,17],solution:v,hints:["Student(String name, int age) {","this.name = name;  and  this.age = age;",'Student a = new Student("Asha", 19);'],tests:[{expect:`Asha, 19
Ravi, 20`}],requires:[{re:/Student\s*\(\s*String\s+\w+\s*,\s*int\s+\w+\s*\)/,msg:"Write the constructor Student(String name, int age)."}]},voidPhone:{id:"voidPhone",kind:"predict",title:"Predict: the sneaky void",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a ",e.jsx("code",{children:"Phone"})," class tries to set its brand to Nokia when it is created. What does it print? Look closely at the line that looks like a constructor."]}),code:F,solution:"Brand: null",hints:["void Phone() has a return type, so it's a method, not a constructor.","new Phone() uses Java's default constructor, which sets nothing."]},book:{id:"book",kind:"predict",title:"Predict: two constructors",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a ",e.jsx("code",{children:"Book"})," class has two constructors, and ",e.jsx("code",{children:"main"})," makes one book with each. What are the title and pages of each book? ",e.jsx("code",{children:"new"})," picks the constructor whose parameters match the arguments."]}),code:O,solution:`Untitled 100
Java 450`,hints:["new Book() matches the no-argument constructor.",'new Book("Java", 450) matches Book(String t, int p).']},fixAcc:{id:"fixAcc",kind:"fix",title:"Bug: the account that won't open",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," open a bank account with its owner and balance through a constructor, and print them. It should print ",e.jsx("code",{children:"Meena has 500"}),". Two bugs in the constructor."]}),starter:`class Account {
    String owner;
    int balance;

    void Account(String owner, int balance) {
        owner = owner;
        balance = balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account("Meena", 500);
        System.out.println(a.owner + " has " + a.balance);
    }
}`,solution:`class Account {
    String owner;
    int balance;

    Account(String owner, int balance) {
        this.owner = owner;
        this.balance = balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account("Meena", 500);
        System.out.println(a.owner + " has " + a.balance);
    }
}`,hints:["'The constructor Account(String, int) is undefined': with void it is a method, so there's no such constructor.","Delete void.","Then it prints null has 0: use this.owner = owner; and this.balance = balance;"],tests:[{expect:"Meena has 500"}],requires:[{re:/this\.owner\s*=\s*owner/,msg:"Set the field with this.owner = owner;"},{re:/this\.balance\s*=\s*balance/,msg:"Set the field with this.balance = balance;"}]},copyPoint:{id:"copyPoint",kind:"make",title:"Make: a copy constructor",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," make a second point that starts as a copy of the first, so that changing the copy leaves the first alone. Add a copy constructor ",e.jsx("code",{children:"Point(Point p)"})," so that ",e.jsx("code",{children:"b"})," is a separate copy of ",e.jsx("code",{children:"a"}),". Expected: ",e.jsx("code",{children:"a: 3,4"})," then ",e.jsx("code",{children:"b: 10,4"}),"."]}),starter:`class Point {
    int x;
    int y;

    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    // copy constructor here
}

public class Main {
    public static void main(String[] args) {
        Point a = new Point(3, 4);
        Point b = new Point(a);
        b.x = 10;
        System.out.println("a: " + a.x + "," + a.y);
        System.out.println("b: " + b.x + "," + b.y);
    }
}`,solution:`class Point {
    int x;
    int y;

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
        Point a = new Point(3, 4);
        Point b = new Point(a);
        b.x = 10;
        System.out.println("a: " + a.x + "," + a.y);
        System.out.println("b: " + b.x + "," + b.y);
    }
}`,hints:["Header: Point(Point p) {","Copy each field: this.x = p.x;  this.y = p.y;"],tests:[{expect:`a: 3,4
b: 10,4`}],requires:[{re:/Point\s*\(\s*Point\s+\w+\s*\)/,msg:"Write the copy constructor Point(Point p)."}]},threeCtors:{id:"threeCtors",kind:"make",title:"Make: all three constructors in one class",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," give one class a default, a parameterised and a copy constructor, and make an object with each (the question-bank program). In ",e.jsx("code",{children:"Student"}),", write ",e.jsx("code",{children:"Student()"})," (name ",e.jsx("code",{children:'"New student"'}),", age ",e.jsx("code",{children:"18"}),"), ",e.jsx("code",{children:"Student(String name, int age)"}),", and the copy constructor ",e.jsx("code",{children:"Student(Student other)"}),". main is written; it should print ",e.jsx("code",{children:"New student, 18"}),", ",e.jsx("code",{children:"Asha, 19"}),", ",e.jsx("code",{children:"Asha, 25"}),". The copy ",e.jsx("code",{children:"c"})," gets age 25, and ",e.jsx("code",{children:"b"})," must stay 19."]}),starter:`class Student {
    String name;
    int age;

    // 1. default constructor
    // 2. parameterised constructor
    // 3. copy constructor

    void show() {
        System.out.println(name + ", " + age);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        Student b = new Student("Asha", 19);
        Student c = new Student(b);
        c.age = 25;
        a.show();
        b.show();
        c.show();
    }
}`,solution:`class Student {
    String name;
    int age;

    Student() {
        name = "New student";
        age = 18;
    }

    Student(String name, int age) {
        this.name = name;
        this.age = age;
    }

    Student(Student other) {
        this.name = other.name;
        this.age = other.age;
    }

    void show() {
        System.out.println(name + ", " + age);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        Student b = new Student("Asha", 19);
        Student c = new Student(b);
        c.age = 25;
        a.show();
        b.show();
        c.show();
    }
}`,hints:['Student() {  name = "New student";  age = 18;  }',"Student(String name, int age) {  this.name = name;  this.age = age;  }","Student(Student other) {  this.name = other.name;  this.age = other.age;  }"],tests:[{expect:`New student, 18
Asha, 19
Asha, 25`}],requires:[{re:/Student\s*\(\s*\)\s*\{/,msg:"Write the default constructor Student()."},{re:/Student\s*\(\s*String\s+\w+\s*,\s*int\s+\w+\s*\)/,msg:"Write the constructor Student(String name, int age)."},{re:/Student\s*\(\s*Student\s+\w+\s*\)/,msg:"Write the copy constructor Student(Student other)."}]}},d=R,B=[{label:"The Need",kicker:"WHY CONSTRUCTORS?",title:"Objects that arrive half-filled",blocks:[e.jsx(u,{children:'Until now you made an object, then filled each field on its own line. Untick a line to "forget" it:'}),e.jsx(C,{}),e.jsxs(A,{color:t.orange,icon:"🔁",children:["C vs Java: in C, ",e.jsx("code",{children:"malloc"})," gives a struct full of garbage, and you must remember to call your own ",e.jsx("code",{children:"init_student(…)"})," function. In Java, ",e.jsx("code",{children:"new"})," always runs a constructor, so an object can't skip its setup."]}),e.jsxs(p,{children:["A ",e.jsx("strong",{children:"constructor"})," is a special block that runs when the object is created, to give it its starting values."]})]},{label:"Rules",kicker:"ANATOMY",title:"Four rules of a constructor",blocks:[e.jsx(u,{children:"A constructor looks like a method, with two differences that trip everyone up."}),e.jsx(N,{}),e.jsxs(p,{children:["Same name as the class, ",e.jsx("strong",{children:"no return type"}),". Put ",e.jsx("code",{children:"void"})," in front and it stops being a constructor."]})]},{label:"Three Types",kicker:"DEFAULT · PARAMETERISED · COPY",title:"The three kinds examiners ask about",blocks:[e.jsx(u,{children:"Pick each type and watch the objects it builds."}),e.jsx(W,{}),e.jsx(p,{children:"Default: same start for everyone. Parameterised: caller chooses. Copy: a new object with another object's values."})]},{label:"Trace new",kicker:"SEE IT RUN",title:"What happens inside new",blocks:[e.jsx(u,{children:"One line of code, five things happen:"}),e.jsx(E,{}),e.jsx(p,{children:"new: allocate with defaults → run the constructor → return the reference."})]},{label:"Code It",kicker:"HANDS ON",title:"Write constructors",blocks:[e.jsx(u,{children:"Parameterised, two at once, a copy constructor, the void bug, and all three kinds in one class."}),d.student,d.voidPhone,d.book,d.fixAcc,d.copyPoint,d.threeCtors,e.jsxs(p,{children:["Right now anyone can still write ",e.jsx("code",{children:"a.balance = -5000"}),". Lesson 8.4: ",e.jsx("code",{children:"private"})," locks the fields, and methods guard the door."]})]}],M=[{q:"Which is a valid constructor for class Car?",options:["void Car() { }","Car() { }","car() { }","Car void() { }"],answer:1,explain:"Same name as the class, exact case, and no return type."},{q:"A class has only Car(String model). What does new Car() do?",options:["Uses the default constructor","Compile error: no such constructor","Sets model to null","Calls Car(String) with null"],answer:1,explain:"Java adds the free default constructor only when you write none at all."},{q:"What is a copy constructor?",options:["A constructor that copies the class file","A constructor taking an object of the same class and copying its fields into a new object","b = a","A constructor with no parameters"],answer:1,explain:"e.g. Point(Point p) { x = p.x; y = p.y; } makes a separate object."},{q:"When does a constructor run?",options:["When you call obj.Student()","Once, when the object is created with new","Every time a method is called","When main ends"],answer:1,explain:"new allocates the object, then runs the constructor exactly once."}];function U(n){return e.jsx(P,{...n,unitId:"Unit8_3",crumb:"MODULE 8 › LESSON 8.3",title:"Born Ready: Constructors",sections:B,quiz:M,next:{title:"Lesson 8.4 — Lock the Fields: Access Specifiers",text:"Anyone can write a.balance = -5000. private, default, protected, public, and getters and setters that say no."}})}export{R as EXERCISES,U as default};
