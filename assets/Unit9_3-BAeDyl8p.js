import{j as e,r as f}from"./index-BBA-k3iv.js";import{L as E,P as x,K as m,N as T,b as M}from"./Lesson-D8n16b2K.js";import{T as s,C as g,t as v}from"./CodeExercise-UW3DOjoI.js";import"./programs-DqY4jRIF.js";const S=(t,l=s.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${t?l:s.border}`,background:t?l:s.card,color:t?"#fff":s.slate}),P={fontFamily:g,fontSize:13.5,background:s.codeBg,border:`1px solid ${s.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"};function W({nodes:t,edges:l,bad:n}){const d=a=>({x:a.x*360,y:a.y*200});return e.jsxs("svg",{viewBox:"0 0 360 200",style:{width:"100%",maxWidth:380,height:"auto",display:"block"},children:[e.jsxs("defs",{children:[e.jsx("marker",{id:"ah",markerWidth:"8",markerHeight:"8",refX:"7",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 z",fill:s.slate})}),e.jsx("marker",{id:"ahr",markerWidth:"8",markerHeight:"8",refX:"7",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 z",fill:s.red})})]}),l.map(([a,r],o)=>{const p=d(t[a]),u=d(t[r]),b=n&&n.includes(o);return e.jsx("line",{x1:p.x,y1:p.y-34/2,x2:u.x,y2:u.y+34/2+2,stroke:b?s.red:s.slate,strokeWidth:"2",strokeDasharray:b?"5 4":"0",markerEnd:b?"url(#ahr)":"url(#ah)"},o)}),Object.entries(t).map(([a,r])=>{const o=d(r);return e.jsxs("g",{children:[e.jsx("rect",{x:o.x-96/2,y:o.y-34/2,width:96,height:34,rx:"8",fill:r.iface?v(s.teal,"18"):s.card,stroke:r.iface?s.teal:s.purple,strokeWidth:"2",strokeDasharray:r.iface?"4 3":"0"}),e.jsx("text",{x:o.x,y:o.y+5,textAnchor:"middle",fontSize:"13",fontFamily:"ui-monospace, Consolas, monospace",fill:s.navy,children:a})]},a)})]})}const w={single:{name:"Single",ok:!0,nodes:{Person:{x:.5,y:.22},Student:{x:.5,y:.78}},edges:[["Student","Person"]],code:`class Person { }
class Student extends Person { }`,say:"One parent, one child. The simplest family."},multi:{name:"Multilevel",ok:!0,nodes:{Vehicle:{x:.5,y:.13},Car:{x:.5,y:.5},ECar:{x:.5,y:.87}},edges:[["Car","Vehicle"],["ECar","Car"]],code:`class Vehicle { }
class Car extends Vehicle { }
class ECar extends Car { }`,say:"A chain: grandparent → parent → child. ECar gets everything from Car AND Vehicle."},hier:{name:"Hierarchical",ok:!0,nodes:{Person:{x:.5,y:.22},Student:{x:.2,y:.78},Staff:{x:.8,y:.78}},edges:[["Student","Person"],["Staff","Person"]],code:`class Person { }
class Student extends Person { }
class Staff extends Person { }`,say:"One parent, many children. Student and Staff are siblings: both get Person's members, but not each other's."},multiple:{name:"Multiple",ok:!1,nodes:{Camera:{x:.2,y:.22},Music:{x:.8,y:.22},Phone:{x:.5,y:.78}},edges:[["Phone","Camera"],["Phone","Music"]],bad:[0,1],code:"class Phone extends Camera, Music { }   // ✗ compile error",say:"One child, two parent CLASSES. Java does not allow this with classes. It does allow it with interfaces (Lesson 9.5)."},hybrid:{name:"Hybrid",ok:!1,nodes:{A:{x:.5,y:.13},B:{x:.2,y:.5},C:{x:.8,y:.5},D:{x:.5,y:.87}},edges:[["B","A"],["C","A"],["D","B"],["D","C"]],bad:[2,3],code:`class B extends A { }
class C extends A { }
class D extends B, C { }   // ✗ the multiple part fails`,say:"A mix of two or more types. Any part that needs multiple class parents is not allowed in Java; build that part with interfaces."}};function A(){const[t,l]=f.useState("single"),n=w[t];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8},children:Object.entries(w).map(([c,i])=>e.jsxs("button",{onClick:()=>l(c),style:S(t===c,i.ok?s.blue:s.red),children:[i.name,i.ok?"":" ✗"]},c))}),e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("div",{style:{flex:"1 1 260px",border:`1px solid ${s.border}`,borderRadius:12,background:s.surface,padding:6},children:e.jsx(W,{nodes:n.nodes,edges:n.edges,bad:n.bad})}),e.jsxs("div",{style:{flex:"1 1 260px"},children:[e.jsx("div",{style:P,children:n.code}),e.jsx("div",{style:{fontSize:14,color:n.ok?s.slate:s.red},children:n.say})]})]}),e.jsx("div",{style:{fontSize:12.5,color:s.muted,marginTop:6},children:'Arrows point from child to parent: "extends".'})]})}function D(){const[t,l]=f.useState(null);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsx("div",{style:{...P,flex:"1 1 280px",margin:0},children:`class Camera {
    void click() { System.out.println("Photo taken"); }
}
class Music {
    void click() { System.out.println("Song paused"); }
}
class Phone extends Camera, Music { }   // imagine

new Phone().click();   // ???`}),e.jsxs("div",{style:{flex:"1 1 220px"},children:[e.jsx("div",{style:{fontSize:14,marginBottom:6},children:"You're the JVM. Which click() runs?"}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:["Photo taken","Song paused","Both"].map(n=>e.jsx("button",{onClick:()=>l(n),style:S(t===n,s.amber),children:n},n))}),t&&e.jsxs("div",{style:{fontSize:14,color:s.red,marginTop:8},children:[`There is no right answer, and that's the problem. "`,t,'" is as good a guess as any other. To avoid this ambiguity (the ',e.jsx("strong",{children:"diamond problem"}),"), Java allows only ONE parent class."]})]})]}),e.jsx(T,{color:s.orange,icon:"🔁",children:"C++ allows multiple class parents and needs extra rules (virtual inheritance) to sort out this mess. Java's designers kept it simple: one parent class, but as many interfaces as you like."})]})}const h=[{cls:"ECar",methods:["charge()"]},{cls:"Car",methods:["drive()","honk()"]},{cls:"Vehicle",methods:["start()","honk()"]}];function I(){const[t,l]=f.useState(null),[n,c]=f.useState(0),i=t?h.findIndex(a=>a.methods.includes(t)):-1,k=i===-1?h.length:i,j=a=>{l(a),c(0)},d=t&&n>=k;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{fontSize:14,marginBottom:6},children:[e.jsx("code",{children:"ECar e = new ECar();"})," Call a method:"]}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:["charge()","drive()","start()","honk()","fly()"].map(a=>e.jsxs("button",{onClick:()=>j(a),style:{...S(t===a,s.blue),fontFamily:g},children:["e.",a]},a))}),e.jsx("div",{style:{display:"flex",flexDirection:"column-reverse",gap:6,maxWidth:360},children:h.map((a,r)=>{const o=t&&r===Math.min(n,h.length-1)&&!d,p=t&&d&&r===i,u=t&&r<n&&r!==i;return e.jsxs("div",{style:{border:`2px solid ${p?s.green:o?s.amber:s.border}`,borderRadius:10,padding:"6px 12px",background:p?v(s.green,"10"):o?v(s.amber,"14"):s.card,opacity:u?.55:1},children:[e.jsx("span",{style:{fontFamily:g,fontWeight:700},children:a.cls}),r?"":" (the object's class)",e.jsx("div",{style:{fontFamily:g,fontSize:13,color:s.slate},children:a.methods.join("  ")})]},a.cls)})}),t&&e.jsxs("div",{style:{marginTop:8,display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[!d&&e.jsx("button",{onClick:()=>c(n+1),style:M(),children:"Not here, go up ▲"}),e.jsx("span",{style:{fontSize:14,color:d?i===-1?s.red:s.green:s.slate},children:d?i===-1?`Not found anywhere up the chain: compile error "The method ${t} is undefined for the type ECar".`:i===0?"Found in ECar itself.":`Found in ${h[i].cls}.${t==="honk()"?" Car's honk() overrides Vehicle's, so Vehicle's is never reached.":""}`:`Is ${t} in ${h[n].cls}?`})]})]})}const C=`class Vehicle {
    void start() {
        System.out.println("Engine on");
    }
}

class Car extends Vehicle {
    void drive() {
        System.out.println("Driving");
    }
}

class ECar extends Car {
    void charge() {
        System.out.println("Charging");
    }
}

public class Main {
    public static void main(String[] args) {
        ECar e = new ECar();
        e.start();
        e.drive();
        e.charge();
    }
}`,H=`class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    void hello() {
        System.out.println("Hello, " + name);
    }
}

class Student extends Person {
    Student(String name) {
        super(name);
    }

    void study() {
        System.out.println(name + " is studying");
    }
}

class Staff extends Person {
    Staff(String name) {
        super(name);
    }

    void teach() {
        System.out.println(name + " is teaching");
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Asha");
        Staff t = new Staff("Meena");
        s.hello();
        t.hello();
        s.study();
        t.teach();
    }
}`,V={multi:{id:"multi",kind:"type",title:"Multilevel: three generations",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," an electric car is a car, and a car is a vehicle (multilevel inheritance): make an ",e.jsx("code",{children:"ECar"})," start, drive and charge. Type both ",e.jsx("code",{children:"extends"})," lines, a ",e.jsx("code",{children:"println"})," and the calls. ",e.jsx("code",{children:"e"})," reaches methods two levels up."]}),show:C,typeLines:[3,7,13,22],solution:C,hints:['System.out.println("Engine on");',"class Car extends Vehicle {","class ECar extends Car {","e.start();"],tests:[{expect:`Engine on
Driving
Charging`}],requires:[{re:/class\s+Car\s+extends\s+Vehicle/,msg:"Car should extend Vehicle."},{re:/class\s+ECar\s+extends\s+Car/,msg:"ECar should extend Car."}]},hier:{id:"hier",kind:"predict",title:"Predict: siblings",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," Person → Student and Person → Staff (the course plan's example): two children share one parent. A student and a staff member each say hello, then do their own job. Predict all four lines."]}),code:H,solution:`Hello, Asha
Hello, Meena
Asha is studying
Meena is teaching`,hints:["Both children inherit hello() from Person.","Each child also has its own method."]},fixMultiple:{id:"fixMultiple",kind:"fix",title:"Bug: two parents",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a ",e.jsx("code",{children:"Topper"})," is a student with a rank: print the topper's name and rank. Someone tried multiple inheritance. Make ",e.jsx("code",{children:"Topper"})," extend ",e.jsx("code",{children:"Student"})," only (Student already extends Person, so Topper still gets ",e.jsx("code",{children:"name"}),"). Expected: ",e.jsx("code",{children:"Kavya"})," then ",e.jsx("code",{children:"Rank 1"}),"."]}),starter:`class Person {
    String name = "Kavya";
}

class Student extends Person {
    int rank = 1;
}

class Topper extends Student, Person {
    void show() {
        System.out.println(name);
        System.out.println("Rank " + rank);
    }
}

public class Main {
    public static void main(String[] args) {
        new Topper().show();
    }
}`,solution:`class Person {
    String name = "Kavya";
}

class Student extends Person {
    int rank = 1;
}

class Topper extends Student {
    void show() {
        System.out.println(name);
        System.out.println("Rank " + rank);
    }
}

public class Main {
    public static void main(String[] args) {
        new Topper().show();
    }
}`,hints:["A class can extend only ONE class.","Topper extends Student is enough: that's multilevel, and name comes down from Person."],tests:[{expect:`Kavya
Rank 1`}],requires:[{re:/class\s+Topper\s+extends\s+Student\s*\{/,msg:"Write class Topper extends Student {"}]},puppy:{id:"puppy",kind:"make",title:"Make: a multilevel pet",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," build a three-level family: Animal → Dog → Puppy, where a puppy can eat, bark and whimper. Write ",e.jsx("code",{children:"Dog extends Animal"})," with ",e.jsx("code",{children:"bark()"})," printing ",e.jsx("code",{children:"Woof"}),", and ",e.jsx("code",{children:"Puppy extends Dog"})," with ",e.jsx("code",{children:"weep()"})," printing ",e.jsx("code",{children:"Whimper"}),". Expected: ",e.jsx("code",{children:"Eating"}),", ",e.jsx("code",{children:"Woof"}),", ",e.jsx("code",{children:"Whimper"}),"."]}),starter:`class Animal {
    void eat() {
        System.out.println("Eating");
    }
}

// Dog and Puppy here

public class Main {
    public static void main(String[] args) {
        Puppy p = new Puppy();
        p.eat();
        p.bark();
        p.weep();
    }
}`,solution:`class Animal {
    void eat() {
        System.out.println("Eating");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Woof");
    }
}

class Puppy extends Dog {
    void weep() {
        System.out.println("Whimper");
    }
}

public class Main {
    public static void main(String[] args) {
        Puppy p = new Puppy();
        p.eat();
        p.bark();
        p.weep();
    }
}`,hints:['class Dog extends Animal { void bark() { System.out.println("Woof"); } }','class Puppy extends Dog { void weep() { System.out.println("Whimper"); } }'],tests:[{expect:`Eating
Woof
Whimper`}],requires:[{re:/class\s+Puppy\s+extends\s+Dog/,msg:"Puppy should extend Dog (multilevel)."},{re:/class\s+Dog\s+extends\s+Animal/,msg:"Dog should extend Animal."}]}},y=V,L=[{label:"Five Shapes",kicker:"TYPES OF INHERITANCE",title:"Every shape a family can take",blocks:[e.jsx(x,{children:"Textbooks list five types of inheritance. Three work with Java classes; two need help. Tap each:"}),e.jsx(A,{}),e.jsxs(m,{children:["With classes, Java supports ",e.jsx("strong",{children:"single, multilevel and hierarchical"}),". ",e.jsx("strong",{children:"Multiple"})," (and the multiple part of hybrid) needs interfaces."]})]},{label:"Diamond",kicker:"WHY NOT MULTIPLE?",title:"The diamond problem",blocks:[e.jsxs(x,{children:["Suppose Java let a Phone extend both Camera and Music, and both had a ",e.jsx("code",{children:"click()"})," method:"]}),e.jsx(D,{}),e.jsx(m,{children:'One parent class only. That rule removes the "which version?" question completely.'})]},{label:"Lookup",kicker:"SEE IT RUN",title:"Walking up the family tree",blocks:[e.jsx(x,{children:"When you call a method, Java first looks in the object's own class, then its parent, then the grandparent, until it finds it. Try each call:"}),e.jsx(I,{}),e.jsx(m,{children:"Search starts at the object's class and climbs. The first match wins, so a child's override hides the parent's version."})]},{label:"Code It",kicker:"HANDS ON",title:"Multilevel and hierarchical",blocks:[e.jsx(x,{children:"Type a three-generation chain, predict siblings, remove a second parent, then build a chain yourself."}),y.multi,y.hier,y.fixMultiple,y.puppy,e.jsx(m,{children:`Our Vehicle never really starts anything: what does a plain "vehicle" do? Lesson 9.4: abstract classes that can't be created, and final ones that can't be extended.`})]}],B=[{q:"Vehicle → Car → ECar is which type?",options:["Single","Multilevel","Hierarchical","Multiple"],answer:1,explain:"A chain of three or more generations is multilevel."},{q:"Person → Student and Person → Staff is which type?",options:["Hierarchical","Multilevel","Multiple","Hybrid"],answer:0,explain:"One parent with several children is hierarchical."},{q:"Why doesn't Java allow class C extends A, B?",options:["It's too slow","To avoid ambiguity when both parents have the same method (diamond problem)","Because C must be abstract","It is allowed"],answer:1,explain:"Two parents with the same method would leave Java guessing which one to run."},{q:"e.honk() where Car and Vehicle both define honk() and e is an ECar (ECar extends Car extends Vehicle). Which runs?",options:["Vehicle's","Car's","Both","Compile error"],answer:1,explain:"The search climbs from ECar; Car is reached first, so its honk() wins."}];function z(t){return e.jsx(E,{...t,unitId:"Unit9_3",crumb:"MODULE 9 › LESSON 9.3",title:"Types of Inheritance",sections:L,quiz:B,next:{title:"Lesson 9.4 — Abstract Classes and final",text:'What is the area of a "shape"? abstract forces every child to answer, and final says no more changes.'}})}export{V as EXERCISES,z as default};
