import{j as e,r as u}from"./index-BbVPAbyE.js";import{L as w,P as l,K as d,N as y,b as x}from"./Lesson-oks5YP7e.js";import{T as t,C as a,M as p,t as g}from"./CodeExercise-BXF8UIzw.js";import"./programs-DixL9Ug8.js";const v=(n,i=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?i:t.border}`,background:n?i:t.card,color:n?"#fff":t.slate}),h={fontFamily:a,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},f={direct:{label:"this.name = name;",col:t.red,code:`class Person {
    private String name;
    Person(String name) { this.name = name; }
}

class Student extends Person {
    int roll;
    Student(String name, int roll) {
        this.name = name;      // ✗
        this.roll = roll;
    }
}`,say:"Two errors. name is private to Person, so Student can't touch it. And Person has no no-argument constructor for Java to call silently."},sup:{label:"super(name);",col:t.green,code:`class Person {
    private String name;
    Person(String name) { this.name = name; }
}

class Student extends Person {
    int roll;
    Student(String name, int roll) {
        super(name);           // ✓ Person sets its own name
        this.roll = roll;
    }
}`,say:"super(name) calls Person's constructor. The parent sets up its own part; the child sets up only what it added."}};function P(){const[n,i]=u.useState("direct"),s=f[n];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(f).map(([r,o])=>e.jsx("button",{onClick:()=>i(r),style:{...v(n===r,o.col),fontFamily:a},children:o.label},r))}),e.jsx("div",{style:h,children:s.code}),e.jsx("div",{style:{fontSize:14,color:s.col},children:s.say})]})}const m=[{stack:["main"],part:[],out:[],say:'main runs: new Student("Asha", 12). Memory for ONE object is made; name = null, roll = 0.'},{stack:["main",'Student("Asha", 12)'],part:[],out:[],say:"The Student constructor starts. Its very first line is super(name)…"},{stack:["main",'Student("Asha", 12)','Person("Asha")'],part:["Person"],out:[],say:`…so Person's constructor runs first: this.name = "Asha". The Person part is ready.`},{stack:["main",'Student("Asha", 12)','Person("Asha")'],part:["Person"],out:["Person part ready"],say:"Person's constructor prints its line, then returns."},{stack:["main",'Student("Asha", 12)'],part:["Person","Student"],out:["Person part ready"],say:"Back in Student: this.roll = 12. The Student part is ready."},{stack:["main",'Student("Asha", 12)'],part:["Person","Student"],out:["Person part ready","Student part ready"],say:"Student's constructor prints its line."},{stack:["main"],part:["Person","Student"],out:["Person part ready","Student part ready"],say:"Both frames are gone. s points to a complete object. Parent first, child second, always."}];function k(){const[n,i]=u.useState(0),s=m[n],r=n===m.length-1;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"flex-end"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column-reverse",gap:4,minWidth:190},children:[e.jsx("div",{style:{fontFamily:p,fontSize:10.5,color:t.muted,order:-1},children:"call stack (top = running)"}),s.stack.map((o,S)=>e.jsx("div",{style:{border:`2px solid ${S===s.stack.length-1?t.blue:t.border}`,background:S===s.stack.length-1?g(t.blue,"10"):t.card,borderRadius:8,padding:"4px 10px",fontFamily:a,fontSize:13},children:o},o))]}),e.jsxs("div",{style:{border:`2px solid ${t.purple}`,borderRadius:10,padding:8,minWidth:170,background:g(t.purple,"08")},children:[e.jsx("div",{style:{fontFamily:p,fontSize:11,color:t.purple},children:"heap: Student object"}),e.jsxs("div",{style:{fontFamily:a,fontSize:14,color:s.part.includes("Person")?t.green:t.red},children:["name = ",s.part.includes("Person")?'"Asha"':"null"]}),e.jsxs("div",{style:{fontFamily:a,fontSize:14,color:s.part.includes("Student")?t.green:t.red},children:["roll = ",s.part.includes("Student")?12:0]})]}),e.jsx("div",{style:{background:t.termBg,color:t.termText,fontFamily:a,fontSize:13,borderRadius:8,padding:"8px 12px",minWidth:180,minHeight:46},children:s.out.length?s.out.map(o=>e.jsx("div",{children:o},o)):e.jsx("span",{style:{opacity:.5},children:"(no output yet)"})})]}),e.jsx("div",{style:{fontSize:14,color:t.slate,margin:"8px 0"},children:s.say}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>i(Math.max(0,n-1)),style:x(t.card,t.navy),children:"◀ Back"}),e.jsx("button",{disabled:r,onClick:()=>i(n+1),style:x(r?t.muted:t.navy,"#fff",r),children:"Step ▶"}),e.jsxs("span",{style:{fontFamily:p,fontSize:12,color:t.muted,alignSelf:"center"},children:[n+1," / ",m.length]})]})]})}const b={none:{label:"No show() in Student",out:["Name: Asha"],code:`class Student extends Person {
    int roll;
    // no show() here: inherits Person's
}`,say:"Student uses Person's show(). The roll number never prints."},over:{label:"Override show()",out:["Roll: 12"],code:`class Student extends Person {
    int roll;
    @Override
    void show() {
        System.out.println("Roll: " + roll);
    }
}`,say:"Same name, same parameters: Student's show() REPLACES Person's for Student objects. But now the name is lost."},sup:{label:"Override + super.show()",out:["Name: Asha","Roll: 12"],code:`class Student extends Person {
    int roll;
    @Override
    void show() {
        super.show();
        System.out.println("Roll: " + roll);
    }
}`,say:"super.show() runs the parent's version first, then the child adds its line. Reuse plus extend."}};function T(){const[n,i]=u.useState("none"),s=b[n];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{...h,marginTop:0},children:`class Person {
    String name = "Asha";
    void show() {
        System.out.println("Name: " + name);
    }
}`}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(b).map(([r,o])=>e.jsx("button",{onClick:()=>i(r),style:v(n===r,t.blue),children:o.label},r))}),e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsx("div",{style:{...h,flex:"1 1 280px"},children:s.code}),e.jsxs("div",{style:{flex:"0 1 220px",marginTop:8},children:[e.jsx("div",{style:{fontFamily:a,fontSize:13,marginBottom:4},children:"new Student().show();"}),e.jsx("div",{style:{background:t.termBg,color:t.termText,fontFamily:a,fontSize:13,borderRadius:8,padding:"8px 12px"},children:s.out.map(r=>e.jsx("div",{children:r},r))})]})]}),e.jsx("div",{style:{fontSize:14,color:t.slate},children:s.say})]})}const C=[{code:`Student(String n, int r) {
    this.roll = r;
    super(n);
}`,err:"Constructor call must be the first statement in a constructor",fix:"super(n) must be the very first line. The parent is built before anything else."},{code:`class Person {
    Person(String n) { }
}
class Student extends Person {
    Student() { }
}`,err:"Implicit super constructor Person() is undefined",fix:'With no super(...) line, Java secretly adds super(). Person has no empty constructor, so it fails. Write super("some name");'},{code:`@Override
void shwo() {
    System.out.println("Roll");
}`,err:"The method shwo() of type Student must override or implement a supertype method",fix:"A typo made a brand-new method instead of overriding show(). @Override caught it at compile time."}];function A(){const[n,i]=u.useState({});return e.jsx("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",margin:"6px 0 10px"},children:C.map((s,r)=>e.jsxs("div",{style:{border:`1.5px solid ${n[r]?t.red:t.border}`,borderRadius:10,padding:10,background:t.card},children:[e.jsx("div",{style:{...h,margin:0,fontSize:12.5},children:s.code}),n[r]?e.jsxs("div",{style:{marginTop:8},children:[e.jsx("div",{style:{background:t.termBg,color:t.termErr,fontFamily:a,fontSize:12,borderRadius:6,padding:"6px 9px"},children:s.err}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginTop:6},children:s.fix})]}):e.jsx("button",{onClick:()=>i({...n,[r]:!0}),style:{...x(t.amber,t.navy),marginTop:8},children:"Compile it"})]},r))})}const j=`class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    void show() {
        System.out.println("Name: " + name);
    }
}

class Student extends Person {
    int roll;

    Student(String name, int roll) {
        super(name);
        this.roll = roll;
    }

    @Override
    void show() {
        super.show();
        System.out.println("Roll: " + roll);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Asha", 12);
        s.show();
    }
}`,O=`class A {
    A() {
        System.out.println("A");
    }
}

class B extends A {
    B() {
        System.out.println("B");
    }
}

class C extends B {
    C() {
        System.out.println("C");
    }
}

public class Main {
    public static void main(String[] args) {
        new C();
    }
}`,R={superTyped:{id:"superTyped",kind:"type",title:"super in a constructor and a method",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a ",e.jsx("code",{children:"Student"})," gets its name set by the parent's constructor, and its ",e.jsx("code",{children:"show()"})," prints the parent's lines first, then the roll number. Type the two ",e.jsx("code",{children:"super"})," lines, the child's constructor header and ",e.jsx("code",{children:"main"}),"'s header."]}),show:j,typeLines:[16,17,23,29],solution:j,hints:["Student(String name, int roll) {","super(name);  must be the first line","super.show();  runs Person's version","public static void main(String[] args) {"],tests:[{expect:`Name: Asha
Roll: 12`}],requires:[{re:/super\s*\(\s*name\s*\)/,msg:"Call the parent constructor with super(name);"},{re:/super\s*\.\s*show\s*\(\s*\)/,msg:"Call the parent's show() with super.show();"}]},order:{id:"order",kind:"predict",title:"Predict: three generations",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," C extends B extends A, and each constructor prints its own letter. Only ",e.jsx("code",{children:"new C()"})," is written. What prints, and in which order?"]}),code:O,solution:`A
B
C`,hints:["Each constructor secretly starts with super();","So C's constructor calls B's, which calls A's, before printing anything."]},fixTeacher:{id:"fixTeacher",kind:"fix",title:"Bug: the teacher who won't be born",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a ",e.jsx("code",{children:"Teacher"})," is a ",e.jsx("code",{children:"Person"})," with a subject; create one and print who teaches what. It should print ",e.jsx("code",{children:"Meena teaches Java"}),". The constructor has two problems."]}),starter:`class Person {
    String name;

    Person(String name) {
        this.name = name;
    }
}

class Teacher extends Person {
    String subject;

    Teacher(String name, String subject) {
        this.subject = subject;
    }
}

public class Main {
    public static void main(String[] args) {
        Teacher t = new Teacher("Meena", "Java");
        System.out.println(t.name + " teaches " + t.subject);
    }
}`,solution:`class Person {
    String name;

    Person(String name) {
        this.name = name;
    }
}

class Teacher extends Person {
    String subject;

    Teacher(String name, String subject) {
        super(name);
        this.subject = subject;
    }
}

public class Main {
    public static void main(String[] args) {
        Teacher t = new Teacher("Meena", "Java");
        System.out.println(t.name + " teaches " + t.subject);
    }
}`,hints:["'Implicit super constructor Person() is undefined': Person has no empty constructor.","Pass the name up: add super(name); as the FIRST line of Teacher's constructor."],tests:[{expect:"Meena teaches Java"}],requires:[{re:/super\s*\(\s*name\s*\)/,msg:"Hand the name to Person with super(name);"}]},phone:{id:"phone",kind:"make",title:"Make: a smarter phone",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a smartphone shows everything a phone shows, plus its camera. Override ",e.jsx("code",{children:"info()"})," in ",e.jsx("code",{children:"SmartPhone"})," so it first runs the parent's ",e.jsx("code",{children:"info()"}),", then prints ",e.jsx("code",{children:"Camera: 50 MP"}),". Expected: ",e.jsx("code",{children:"Brand: Nokia"})," then ",e.jsx("code",{children:"Camera: 50 MP"}),"."]}),starter:`class Phone {
    String brand;

    Phone(String brand) {
        this.brand = brand;
    }

    void info() {
        System.out.println("Brand: " + brand);
    }
}

class SmartPhone extends Phone {
    int camera;

    SmartPhone(String brand, int camera) {
        super(brand);
        this.camera = camera;
    }

    // override info() here
}

public class Main {
    public static void main(String[] args) {
        SmartPhone p = new SmartPhone("Nokia", 50);
        p.info();
    }
}`,solution:`class Phone {
    String brand;

    Phone(String brand) {
        this.brand = brand;
    }

    void info() {
        System.out.println("Brand: " + brand);
    }
}

class SmartPhone extends Phone {
    int camera;

    SmartPhone(String brand, int camera) {
        super(brand);
        this.camera = camera;
    }

    @Override
    void info() {
        super.info();
        System.out.println("Camera: " + camera + " MP");
    }
}

public class Main {
    public static void main(String[] args) {
        SmartPhone p = new SmartPhone("Nokia", 50);
        p.info();
    }
}`,hints:["@Override then void info() {","First line inside: super.info();",'Then System.out.println("Camera: " + camera + " MP");'],tests:[{expect:`Brand: Nokia
Camera: 50 MP`}],requires:[{re:/super\s*\.\s*info\s*\(\s*\)/,msg:"Reuse the parent's version with super.info();"}]}},c=R,B=[{label:"The Need",kicker:"WHY super?",title:"Who sets the Person part?",blocks:[e.jsxs(l,{children:["Person keeps ",e.jsx("code",{children:"name"})," private (Lesson 8.4) and sets it in its own constructor. A Student constructor needs a name too. Compare:"]}),e.jsx(P,{}),e.jsxs(d,{children:[e.jsx("code",{children:"super(…)"})," calls the parent's constructor. Each class sets up its own fields; the child doesn't reach into the parent's."]})]},{label:"Chain",kicker:"SEE IT RUN",title:"Parents are built first",blocks:[e.jsxs(l,{children:["Each constructor prints a line. Step through ",e.jsx("code",{children:'new Student("Asha", 12)'})," and watch the stack and the object:"]}),e.jsx(k,{}),e.jsxs(y,{color:t.purple,icon:"🏗️",children:["Like a building: the ground floor (Person) is finished before the first floor (Student) goes on top. If you don't write ",e.jsx("code",{children:"super(…)"}),", Java quietly adds ",e.jsx("code",{children:"super();"})," for you."]}),e.jsx(d,{children:"Constructors run top-down: the oldest ancestor first, the class you called new on last."})]},{label:"Override",kicker:"super.method()",title:"Replacing a parent's method",blocks:[e.jsxs(l,{children:["A child can write its own version of an inherited method: same name, same parameters. That's ",e.jsx("strong",{children:"overriding"}),". Switch between the three versions:"]}),e.jsx(T,{}),e.jsxs(y,{color:t.blue,icon:"🏷️",children:[e.jsx("code",{children:"@Override"})," is optional, but it asks the compiler to check that you really are replacing a parent method. Overriding comes back in a big way in syllabus Unit III (polymorphism)."]}),e.jsxs(d,{children:[e.jsx("code",{children:"super(…)"})," = parent's constructor. ",e.jsx("code",{children:"super.method()"})," = parent's version of a method you overrode."]})]},{label:"Gotchas",kicker:"ERROR SPOTTING",title:"Three compile errors you will meet",blocks:[e.jsx(l,{children:"Guess what's wrong with each snippet, then compile it:"}),e.jsx(A,{}),e.jsx(d,{children:"super(…) goes first. No super line means super() with no arguments. @Override catches typos."})]},{label:"Code It",kicker:"HANDS ON",title:"Chain constructors, extend methods",blocks:[e.jsx(l,{children:"Type both uses of super, predict a three-level chain, fix a constructor, then override a method yourself."}),c.superTyped,c.order,c.fixTeacher,c.phone,e.jsx(d,{children:"A → B → C was a chain of three. Lesson 9.3 names every shape a family can take, and the one Java forbids."})]}],E=[{q:"Where must super(name) appear in a constructor?",options:["Anywhere","The last line","The first line","Outside the constructor"],answer:2,explain:"The parent part is built before the child's code runs, so super(...) must come first."},{q:"C extends B, B extends A. Each constructor prints its letter. new C() prints…",options:["C B A","A B C","C only","A C"],answer:1,explain:"Every constructor first calls its parent's, so the oldest ancestor finishes first."},{q:"What does super.show() do inside Student's show()?",options:["Calls Student's show() again","Calls Person's version of show()","Creates a Person object","Makes show() static"],answer:1,explain:"super. reaches the parent's version of an overridden method."},{q:"Person only has Person(String n). Student's constructor has no super line. Result?",options:["Compiles; name is null","Compile error: implicit super constructor Person() is undefined","Runtime error","Java calls Person(String) with null"],answer:1,explain:"Java inserts super(); but Person has no empty constructor to call."}];function z(n){return e.jsx(w,{...n,unitId:"Unit9_2",crumb:"MODULE 9 › LESSON 9.2",title:"Calling the Parent: super",sections:B,quiz:E,next:{title:"Lesson 9.3 — Types of Inheritance",text:"Single, multilevel, hierarchical, multiple, hybrid. And why Java refuses class C extends A, B."}})}export{R as EXERCISES,z as default};
