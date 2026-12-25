import{j as e,r as x}from"./index-CtHOPe_a.js";import{L as v,P as p,K as g,N as A}from"./Lesson-BGwfxeQk.js";import{T as t,C as u,t as k,M as w}from"./CodeExercise-BHfcbZHA.js";import"./programs-DUjQPbDE.js";const h=(n,l=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?l:t.border}`,background:n?l:t.card,color:n?"#fff":t.slate}),I={fontFamily:u,fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:0,lineHeight:1.55,overflowX:"auto",whiteSpace:"pre"},T={Student:`class Student {
    String name;
    int age;
    void greet() {
        System.out.println("Hi, I am " + name);
    }
    int roll;
}`,Staff:`class Staff {
    String name;
    int age;
    void greet() {
        System.out.println("Hi, I am " + name);
    }
    int salary;
}`,Guest:`class Guest {
    String name;
    int age;
    void greet() {
        System.out.println("Hi, I am " + name);
    }
    String purpose;
}`},E={Person:`class Person {
    String name;
    int age;
    void greet() {
        System.out.println("Hi, I am " + name);
    }
}`,Student:`class Student extends Person {
    int roll;
}`,Staff:`class Staff extends Person {
    int salary;
}`,Guest:`class Guest extends Person {
    String purpose;
}`};function C(){const[n,l]=x.useState(!1),[i,a]=x.useState({}),d=n?E:T,o=Object.keys(d).filter(c=>d[c].includes("greet()")),s=o.filter(c=>i[c]).length,r=c=>{l(c),a({})};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>r(!1),style:h(!n,t.red),children:"Copy-paste the shared part"}),e.jsx("button",{onClick:()=>r(!0),style:h(n,t.green),children:"Write it once, extends"})]}),e.jsxs("div",{style:{fontSize:13.5,color:t.slate,marginBottom:8},children:["The principal wants greet() to say ",e.jsx("strong",{children:'"Hello, I am …"'}),". Click every class whose greet() you must edit."]}),e.jsx("div",{style:{display:"grid",gap:8,gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))"},children:Object.entries(d).map(([c,S])=>{const y=S.includes("greet()"),b=i[c];return e.jsx("div",{onClick:()=>y&&a({...i,[c]:!0}),style:{cursor:y?"pointer":"default",border:`2px solid ${b?t.green:y?t.amber:t.border}`,borderRadius:10,overflow:"hidden"},children:e.jsx("pre",{style:{...I,border:"none",borderRadius:0,background:b?k(t.green,"0A"):t.codeBg},children:b?S.replace("Hi, I am","Hello, I am"):S})},c)})}),e.jsxs("div",{style:{fontSize:14,marginTop:8,color:s===o.length?t.green:t.slate},children:["Edited ",s," / ",o.length," place",o.length>1?"s":"","."," ",s===o.length&&(n?"One edit, and Student, Staff and Guest all say Hello. They inherit it.":"Three edits for one change. Miss one and Guest still says Hi. Now try the extends version.")]})]})}const m=[["Student","Person",!0,"A student IS a person: Student extends Person."],["Car","Vehicle",!0,"A car IS a vehicle: Car extends Vehicle."],["Engine","Car",!1,"An engine is not a car. A car HAS an engine: make it a field, Engine engine;"],["SavingsAccount","Account",!0,"A savings account IS an account."],["Classroom","Student",!1,"A classroom HAS students (an array of Student), it is not one."],["Mango","Fruit",!0,"A mango IS a fruit."]];function W(){const[n,l]=x.useState({}),i=m.filter(([a,,d])=>n[a]===d).length;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[m.map(([a,d,o,s])=>{const r=n[a];return e.jsxs("div",{style:{border:`1.5px solid ${r===void 0?t.border:r===o?t.green:t.red}`,borderRadius:10,padding:"7px 12px",marginBottom:6,background:t.card},children:[e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[e.jsxs("span",{style:{flex:"1 1 220px",fontFamily:u,fontSize:14},children:["class ",a," extends ",d,"?"]}),e.jsx("button",{onClick:()=>l({...n,[a]:!0}),style:h(r===!0,t.green),children:"IS-A ✓"}),e.jsx("button",{onClick:()=>l({...n,[a]:!1}),style:h(r===!1,t.red),children:"No"})]}),r!==void 0&&e.jsxs("div",{style:{fontSize:13,color:r===o?t.green:t.red,marginTop:4},children:[r===o?"Right. ":"Not quite. ",s]})]},a)}),e.jsxs("div",{style:{fontSize:14,color:i===m.length?t.green:t.slate},children:[i," / ",m.length," correct"]})]})}const j=[["name","Person","field"],["age","Person","field"],["greet()","Person","method"],["roll","Student","field"],["study()","Student","method"]];function R(){const[n,l]=x.useState("Student"),[i,a]=x.useState(null),d=n==="Student"?["Person","Student"]:["Person"],o=s=>d.includes(s[1]);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>{l("Student"),a(null)},style:{...h(n==="Student",t.blue),fontFamily:u},children:"Student s = new Student();"}),e.jsx("button",{onClick:()=>{l("Person"),a(null)},style:{...h(n==="Person",t.blue),fontFamily:u},children:"Person p = new Person();"})]}),e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsxs("div",{style:{border:`2px solid ${t.purple}`,borderRadius:12,padding:8,background:k(t.purple,"08"),minWidth:190},children:[e.jsxs("div",{style:{fontFamily:w,fontSize:11,color:t.purple,marginBottom:4},children:["heap: ONE ",n," object"]}),d.map(s=>e.jsxs("div",{style:{border:`1.5px dashed ${s==="Person"?t.teal:t.blue}`,borderRadius:8,padding:"4px 8px",marginBottom:4,background:t.card},children:[e.jsx("div",{style:{fontFamily:w,fontSize:10.5,color:s==="Person"?t.teal:t.blue},children:s==="Person"?n==="Student"?"inherited from Person":"Person part":"added by Student"}),j.filter(r=>r[1]===s).map(r=>e.jsx("div",{style:{fontFamily:u,fontSize:13.5,color:i===r[0]?t.green:t.text,fontWeight:i===r[0]?700:400},children:r[0]},r[0]))]},s))]}),e.jsxs("div",{style:{flex:"1 1 240px"},children:[e.jsxs("div",{style:{fontSize:13.5,marginBottom:6},children:["Try a member on ",e.jsx("code",{children:n==="Student"?"s":"p"}),":"]}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:j.map(s=>e.jsxs("button",{onClick:()=>a(s[0]),style:{...h(i===s[0],o(s)?t.green:t.red),fontFamily:u},children:[n==="Student"?"s":"p",".",s[0]]},s[0]))}),i&&(()=>{const s=j.find(r=>r[0]===i);return e.jsx("div",{style:{fontSize:14,marginTop:8,color:o(s)?t.green:t.red},children:o(s)?s[1]==="Person"&&n==="Student"?`Works: ${i} was written in Person, and Student inherited it.`:`Works: ${i} belongs to ${s[1]}.`:`Compile error: ${i} is not defined for Person. Inheritance flows DOWN only: a parent knows nothing about its children's members.`})})()]})]})]})}const P=`class Person {
    String name;

    void greet() {
        System.out.println("Hi, I am " + name);
    }
}

class Student extends Person {
    int roll;
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.name = "Asha";
        s.roll = 12;
        s.greet();
        System.out.println("Roll: " + s.roll);
    }
}`,O=`class Vehicle {
    int wheels = 4;

    void start() {
        System.out.println("Engine on");
    }
}

class Bike extends Vehicle {
    void ring() {
        System.out.println("Tring tring");
    }
}

public class Main {
    public static void main(String[] args) {
        Bike b = new Bike();
        b.wheels = 2;
        b.start();
        b.ring();
        System.out.println(b.wheels);
    }
}`,M={person:{id:"person",kind:"type",title:"Your first subclass",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a ",e.jsx("code",{children:"Student"})," is a ",e.jsx("code",{children:"Person"})," with a roll number. Make ",e.jsx("code",{children:"Student"})," inherit the name and ",e.jsx("code",{children:"greet()"})," from ",e.jsx("code",{children:"Person"}),", then show a student. Type the ",e.jsx("code",{children:"extends"})," line, the class header and the calls. ",e.jsx("code",{children:"Student"})," never declares ",e.jsx("code",{children:"name"})," or ",e.jsx("code",{children:"greet()"}),", yet it can use both."]}),show:P,typeLines:[9,13,16,18],solution:P,hints:["class Student extends Person {","public class Main {",'s.name = "Asha";  then  s.greet();'],tests:[{expect:`Hi, I am Asha
Roll: 12`}],requires:[{re:/class\s+Student\s+extends\s+Person/,msg:"Write class Student extends Person {"}]},bike:{id:"bike",kind:"predict",title:"Predict: what the bike can do",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"Bike"})," extends ",e.jsx("code",{children:"Vehicle"})," and adds only ",e.jsx("code",{children:"ring()"}),". ",e.jsx("code",{children:"main"})," sets the bike's wheels, starts it and rings it. What are the three lines? What does Bike inherit?"]}),code:O,solution:`Engine on
Tring tring
2`,hints:["start() and wheels come from Vehicle.","b.wheels = 2 changes this bike's own copy of the field."]},fixStaff:{id:"fixStaff",kind:"fix",title:"Bug: the family that won't compile",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a ",e.jsx("code",{children:"Staff"})," member is a ",e.jsx("code",{children:"Person"})," with a salary: print a staff member's name and salary. It should print ",e.jsx("code",{children:"Ravi earns 30000"}),". Two bugs: one in the class header, one in ",e.jsx("code",{children:"main"}),"."]}),starter:`class Person {
    String name;
}

class Staff extend Person {
    int salary;
}

public class Main {
    public static void main(String[] args) {
        Person r = new Person();
        r.name = "Ravi";
        r.salary = 30000;
        System.out.println(r.name + " earns " + r.salary);
    }
}`,solution:`class Person {
    String name;
}

class Staff extends Person {
    int salary;
}

public class Main {
    public static void main(String[] args) {
        Staff r = new Staff();
        r.name = "Ravi";
        r.salary = 30000;
        System.out.println(r.name + " earns " + r.salary);
    }
}`,hints:["The keyword is extends, with an s.","A Person object has no salary field: salary was added by Staff.","Make r a Staff: Staff r = new Staff();"],tests:[{expect:"Ravi earns 30000"}],requires:[{re:/class\s+Staff\s+extends\s+Person/,msg:"Staff should extend Person."}]},dog:{id:"dog",kind:"make",title:"Make: Animal and Dog",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a dog is an animal that can also bark: it should eat (inherited) and bark (its own). Write ",e.jsx("code",{children:"class Dog extends Animal"})," with a method ",e.jsx("code",{children:"bark()"})," that prints ",e.jsx("code",{children:"Woof"}),". Expected: ",e.jsx("code",{children:"Eating"})," then ",e.jsx("code",{children:"Woof"}),"."]}),starter:`class Animal {
    void eat() {
        System.out.println("Eating");
    }
}

// class Dog here

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat();
        d.bark();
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

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat();
        d.bark();
    }
}`,hints:["class Dog extends Animal {",'Inside: void bark() { System.out.println("Woof"); }',"Don't write eat() again: Dog inherits it."],tests:[{expect:`Eating
Woof`}],requires:[{re:/class\s+Dog\s+extends\s+Animal/,msg:"Write class Dog extends Animal."}],forbids:[{re:/class\s+Dog[\s\S]*void\s+eat\s*\(/,msg:"Dog shouldn't write eat() again. It inherits it from Animal."}]}},f=M,N=[{label:"The Need",kicker:"WHY INHERITANCE?",title:"The same lines in three classes",blocks:[e.jsx(p,{children:"A college portal needs Student, Staff and Guest. All three have a name, an age and a greet(). Make one small change and count the edits:"}),e.jsx(C,{}),e.jsxs(g,{children:[e.jsx("strong",{children:"Inheritance"}),": write the shared part once in a parent class, and let each child class ",e.jsx("em",{children:"extend"})," it and add only what is new."]})]},{label:"IS-A",kicker:"ANATOMY",title:"class Child extends Parent",blocks:[e.jsxs(p,{children:["The parent is also called the ",e.jsx("strong",{children:"superclass"})," or base class; the child is the ",e.jsx("strong",{children:"subclass"})," or derived class. Before writing ",e.jsx("code",{children:"extends"}),`, say the sentence "a Child IS A Parent". If it sounds wrong, don't inherit.`]}),e.jsx(W,{}),e.jsxs(A,{color:t.orange,icon:"🔁",children:["C vs Java: in C you'd put one struct inside another, ",e.jsxs("code",{children:["struct Student ","{"," struct Person p; int roll; ","}"]}),", and write ",e.jsx("code",{children:"s.p.name"}),". With ",e.jsx("code",{children:"extends"}),", Java lets you write ",e.jsx("code",{children:"s.name"})," directly, and the methods come along too."]}),e.jsxs(g,{children:["IS-A → ",e.jsx("code",{children:"extends"}),". HAS-A → a field. A Car extends Vehicle but has an Engine."]})]},{label:"Inside",kicker:"SEE IT IN MEMORY",title:"One object, two parts",blocks:[e.jsxs(p,{children:[e.jsx("code",{children:"new Student()"})," makes ONE object on the heap. It carries the Person part and the Student part together. Try members on each reference:"]}),e.jsx(R,{}),e.jsx(g,{children:"A child has everything the parent has, plus its own extras. The parent never gets the child's extras."})]},{label:"Code It",kicker:"HANDS ON",title:"Write subclasses",blocks:[e.jsx(p,{children:"Type a subclass, predict an inherited call, fix a broken family, then build one yourself."}),f.person,f.bike,f.fixStaff,f.dog,e.jsxs(g,{children:["So far we set ",e.jsx("code",{children:'s.name = "Asha"'})," by hand. Lesson 9.2: a Student constructor that hands the name up to Person with ",e.jsx("code",{children:"super"}),"."]})]}],D=[{q:"Which keyword makes one class inherit from another?",options:["implements","extends","inherits","super"],answer:1,explain:"class Student extends Person. implements is for interfaces (Lesson 9.5)."},{q:"Which pair is a good IS-A relationship?",options:["Engine extends Car","Room extends House","Teacher extends Person","Wheel extends Bicycle"],answer:2,explain:"A teacher IS a person. The others are HAS-A: a car has an engine."},{q:"Staff extends Person and adds salary. Which line does NOT compile?",options:['Staff s = new Staff(); s.name = "Ravi";',"Staff s = new Staff(); s.salary = 100;","Person p = new Person(); p.salary = 100;",'Person p = new Person(); p.name = "Ravi";'],answer:2,explain:"salary was added by Staff. A plain Person object doesn't have it."},{q:"new Student() where Student extends Person creates…",options:["Two objects: a Person and a Student","One object that holds both the Person and Student parts","Only a Person object","No object until a constructor is written"],answer:1,explain:"One object, with the inherited fields and the new ones together."}];function z(n){return e.jsx(v,{...n,unitId:"Unit9_1",crumb:"MODULE 9 › LESSON 9.1",title:"Write It Once: extends",sections:N,quiz:D,next:{title:"Lesson 9.2 — Calling the Parent: super",text:"Who builds the Person part of a Student? Constructor chains, super(name), and a child that replaces a parent's method."}})}export{M as EXERCISES,z as default};
