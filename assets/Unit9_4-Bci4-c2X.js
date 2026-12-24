import{j as e,r as d}from"./index-Np51j4lV.js";import{L as g,P as p,K as u,N as y,b as v}from"./Lesson-BRZbfFH9.js";import{T as a,C as b}from"./CodeExercise-CSH4zE9m.js";import"./programs-CtvFalFC.js";const h=(t,i=a.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${t?i:a.border}`,background:t?i:a.card,color:t?"#fff":a.slate}),x={fontFamily:b,fontSize:13.5,background:a.codeBg,border:`1px solid ${a.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"};function j(){const[t,i]=d.useState(!1),[l,n]=d.useState(!0),r=t?`abstract class Shape {
    abstract int area();
}`:`class Shape {
    int area() {
        return 0;     // a "dummy" answer
    }
}`,s=l?`class Square extends Shape {
    int side = 5;
    // forgot area()!
}`:`class Square extends Shape {
    int side = 5;
    int area() {
        return side * side;
    }
}`,o=l?t?{col:a.green,err:"The type Square must implement the inherited abstract method Shape.area()",say:"The compiler refuses to build Square until it gives a real area(). The bug can't reach your users."}:{col:a.red,out:"Area: 0",say:"It compiles and runs, and silently prints 0. Nobody notices until the bill for 0 square metres of tiles arrives."}:{col:a.green,out:"Area: 25",say:"The override is there, so both versions work."};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>i(!1),style:h(!t,a.red),children:"Shape with a dummy area()"}),e.jsx("button",{onClick:()=>i(!0),style:h(t,a.green),children:"abstract Shape"}),e.jsx("span",{style:{width:12}}),e.jsxs("label",{style:{display:"flex",gap:6,alignItems:"center",fontSize:13.5,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:l,onChange:()=>n(!l),style:{accentColor:a.red}})," Square forgets to override area()"]})]}),e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap"},children:[e.jsx("div",{style:{...x,flex:"1 1 230px"},children:r}),e.jsx("div",{style:{...x,flex:"1 1 230px"},children:s})]}),e.jsx("div",{style:{fontFamily:b,fontSize:13,marginBottom:4},children:'System.out.println("Area: " + new Square().area());'}),e.jsx("div",{style:{background:a.termBg,color:o.err?a.termErr:a.termText,fontFamily:b,fontSize:13,borderRadius:8,padding:"8px 12px"},children:o.err||o.out}),e.jsx("div",{style:{fontSize:14,color:o.col,marginTop:6},children:o.say})]})}const m=[{code:`abstract class Shape {
    abstract int area();
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Shape();
    }
}`,ok:!1,why:"Cannot instantiate the type Shape. An abstract class is a plan, not a thing: you can't new it."},{code:`abstract class Shape {
    abstract int area() {
        return 0;
    }
}`,ok:!1,why:"An abstract method has NO body: end it with a semicolon. abstract int area();"},{code:`class Shape {
    abstract int area();
}`,ok:!1,why:"A class with an abstract method must itself be marked abstract."},{code:`abstract class Shape {
    String name = "shape";
    abstract int area();
    void hello() {
        System.out.println("I am a " + name);
    }
}`,ok:!0,why:"Fine. An abstract class can have fields, constructors and normal methods too, alongside abstract ones."},{code:`abstract class Shape {
    abstract int area();
}
class Circle extends Shape {
}`,ok:!1,why:"Circle must implement area(), or be declared abstract itself."},{code:`abstract class Shape {
    abstract int area();
}
class Square extends Shape {
    int area() {
        return 16;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Square();
    }
}`,ok:!0,why:"Fine. A Shape reference can point to a Square object (Square extends Shape and has area())."}];function w(){const[t,i]=d.useState({}),l=m.filter((n,r)=>t[r]===n.ok).length;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit, minmax(250px, 1fr))"},children:m.map((n,r)=>{const s=t[r];return e.jsxs("div",{style:{border:`1.5px solid ${s===void 0?a.border:s===n.ok?a.green:a.red}`,borderRadius:10,padding:10,background:a.card},children:[e.jsx("div",{style:{...x,margin:0,fontSize:12.5},children:n.code}),e.jsxs("div",{style:{display:"flex",gap:6,marginTop:8},children:[e.jsx("button",{onClick:()=>i({...t,[r]:!0}),style:h(s===!0,a.green),children:"Compiles"}),e.jsx("button",{onClick:()=>i({...t,[r]:!1}),style:h(s===!1,a.red),children:"Error"})]}),s!==void 0&&e.jsxs("div",{style:{fontSize:13,color:s===n.ok?a.green:a.red,marginTop:6},children:[s===n.ok?"✓ ":"✗ ",n.why]})]},r)})}),e.jsxs("div",{style:{fontSize:14,marginTop:8,color:l===m.length?a.green:a.slate},children:[l," / ",m.length," spotted"]})]})}const S={v:{label:"final variable",code:`final int MAX_SEATS = 60;
MAX_SEATS = 70;`,err:"The final local variable MAX_SEATS cannot be assigned",say:"A constant: set once, never changed. You met this in Lesson 4.5."},m:{label:"final method",code:`class Account {
    final void showRules() {
        System.out.println("Minimum balance 1000");
    }
}

class Savings extends Account {
    void showRules() {   // try to override
        System.out.println("No minimum balance");
    }
}`,err:"Cannot override the final method from Account",say:"Children inherit it and can call it, but can't replace it. Use it for rules that must never change."},c:{label:"final class",code:`final class Aadhaar {
    String number;
}

class FakeAadhaar extends Aadhaar { }`,err:"The type FakeAadhaar cannot subclass the final class Aadhaar",say:"No one can extend it. Java's own String class is final, so nobody can make a sneaky String that behaves differently."}};function k(){const[t,i]=d.useState("v"),[l,n]=d.useState(!1),r=S[t];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(S).map(([s,o])=>e.jsx("button",{onClick:()=>{i(s),n(!1)},style:h(t===s,a.blue),children:o.label},s))}),e.jsx("div",{style:x,children:r.code}),l?e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{background:a.termBg,color:a.termErr,fontFamily:b,fontSize:13,borderRadius:8,padding:"8px 12px"},children:r.err}),e.jsx("div",{style:{fontSize:14,color:a.slate,marginTop:6},children:r.say})]}):e.jsx("button",{onClick:()=>n(!0),style:v(a.amber,a.navy),children:"Compile"})]})}const f=`abstract class Shape {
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

class Rect extends Shape {
    int w = 5;
    int h = 3;

    int area() {
        return w * h;
    }
}

public class Main {
    public static void main(String[] args) {
        Square s = new Square();
        Rect r = new Rect();
        s.show();
        r.show();
    }
}`,A=`abstract class Animal {
    String name;

    Animal(String name) {
        this.name = name;
    }

    abstract String sound();

    void speak() {
        System.out.println(name + " says " + sound());
    }
}

class Cat extends Animal {
    Cat() {
        super("Cat");
    }

    String sound() {
        return "Meow";
    }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Cat();
        a.speak();
    }
}`,E={shapes:{id:"shapes",kind:"type",title:"An abstract Shape",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," every shape can show its area, but each kind works it out its own way: print the area of a square and of a rectangle. Type the abstract class header, the abstract method, one override and a closing brace. ",e.jsx("code",{children:"show()"})," in Shape calls an ",e.jsx("code",{children:"area()"})," that only the children write."]}),show:f,typeLines:[1,2,12,15],solution:f,hints:["abstract class Shape {","abstract int area();   (no body, just a semicolon)","int area() {","}  closes class Square"],tests:[{expect:`Area: 16
Area: 15`}],requires:[{re:/abstract\s+class\s+Shape/,msg:"Mark Shape abstract."},{re:/abstract\s+int\s+area\s*\(\s*\)\s*;/,msg:"Declare abstract int area(); with no body."}]},cat:{id:"cat",kind:"predict",title:"Predict: who makes the sound?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," Animal's ",e.jsx("code",{children:"speak()"})," calls ",e.jsx("code",{children:"sound()"}),", which Animal never writes; only ",e.jsx("code",{children:"Cat"})," does. What does ",e.jsx("code",{children:"a.speak()"})," print?"]}),code:A,solution:"Cat says Meow",hints:['super("Cat") sets name.',"sound() runs Cat's version: Meow."]},fixShape:{id:"fixShape",kind:"fix",title:"Bug: two abstract mistakes",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," work out the area of a triangle (base 6, height 4) through an abstract ",e.jsx("code",{children:"Shape"}),". It should print ",e.jsx("code",{children:"Area: 12"}),". One bug is in Shape, one in ",e.jsx("code",{children:"main"}),"."]}),starter:`abstract class Shape {
    abstract int area() {
        return 0;
    }
}

class Tri extends Shape {
    int b = 6;
    int h = 4;

    int area() {
        return b * h / 2;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Shape();
        System.out.println("Area: " + s.area());
    }
}`,solution:`abstract class Shape {
    abstract int area();
}

class Tri extends Shape {
    int b = 6;
    int h = 4;

    int area() {
        return b * h / 2;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Tri();
        System.out.println("Area: " + s.area());
    }
}`,hints:["'Abstract methods do not specify a body': end it with ; instead of { }.","'Cannot instantiate the type Shape': make a Tri instead. Shape s = new Tri();"],tests:[{expect:"Area: 12"}],requires:[{re:/abstract\s+int\s+area\s*\(\s*\)\s*;/,msg:"The abstract method has no body: abstract int area();"}],forbids:[{re:/new\s+Shape\s*\(/,msg:"You can't create a Shape: it's abstract."}]},employee:{id:"employee",kind:"make",title:"Make: abstract Employee",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," every employee gets paid, but a clerk and a manager are paid differently, and there is no such thing as a plain employee. Make ",e.jsx("code",{children:"Employee"})," abstract with ",e.jsx("code",{children:"abstract int pay();"}),". Write ",e.jsx("code",{children:"Clerk extends Employee"})," whose ",e.jsx("code",{children:"pay()"})," returns ",e.jsx("code",{children:"20000"}),", and ",e.jsx("code",{children:"Manager extends Employee"})," returning ",e.jsx("code",{children:"50000"}),". Expected: ",e.jsx("code",{children:"20000"})," then ",e.jsx("code",{children:"50000"}),"."]}),starter:`class Employee {
    // make this class abstract, add abstract int pay();
}

// Clerk and Manager here

public class Main {
    public static void main(String[] args) {
        Employee a = new Clerk();
        Employee b = new Manager();
        System.out.println(a.pay());
        System.out.println(b.pay());
    }
}`,solution:`abstract class Employee {
    abstract int pay();
}

class Clerk extends Employee {
    int pay() {
        return 20000;
    }
}

class Manager extends Employee {
    int pay() {
        return 50000;
    }
}

public class Main {
    public static void main(String[] args) {
        Employee a = new Clerk();
        Employee b = new Manager();
        System.out.println(a.pay());
        System.out.println(b.pay());
    }
}`,hints:["abstract class Employee { abstract int pay(); }","class Clerk extends Employee { int pay() { return 20000; } }","Manager is the same with 50000."],tests:[{expect:`20000
50000`}],requires:[{re:/abstract\s+class\s+Employee/,msg:"Make Employee abstract."},{re:/abstract\s+int\s+pay\s*\(\s*\)\s*;/,msg:"Declare abstract int pay();"}]},fixFinal:{id:"fixFinal",kind:"fix",title:"Bug: three final rules broken",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," print the exam rules, the lab venue and a student's seat, in a program that uses ",e.jsx("code",{children:"final"})," three ways. It should print ",e.jsx("code",{children:"Pass mark: 40 of 100"}),", ",e.jsx("code",{children:"Venue: Lab 3"}),", ",e.jsx("code",{children:"Roll 12: Hall A"}),". It has three compile errors: a final variable is changed, a final method is overridden, a final class is extended. Find each one and remove what breaks the rule. Keep every ",e.jsx("code",{children:"final"}),"."]}),starter:`class Exam {
    final int MAX_MARKS = 100;

    final void rules() {
        System.out.println("Pass mark: 40 of " + MAX_MARKS);
    }
}

class LabExam extends Exam {
    void rules() {
        System.out.println("Pass mark: 20 of " + MAX_MARKS);
    }

    void venue() {
        System.out.println("Venue: Lab 3");
    }
}

final class Hall {
    void seat(int roll) {
        System.out.println("Roll " + roll + ": Hall A");
    }
}

class BigHall extends Hall {
}

public class Main {
    public static void main(String[] args) {
        LabExam lab = new LabExam();
        lab.MAX_MARKS = 50;
        lab.rules();
        lab.venue();
        Hall h = new Hall();
        h.seat(12);
    }
}`,solution:`class Exam {
    final int MAX_MARKS = 100;

    final void rules() {
        System.out.println("Pass mark: 40 of " + MAX_MARKS);
    }
}

class LabExam extends Exam {
    void venue() {
        System.out.println("Venue: Lab 3");
    }
}

final class Hall {
    void seat(int roll) {
        System.out.println("Roll " + roll + ": Hall A");
    }
}

public class Main {
    public static void main(String[] args) {
        LabExam lab = new LabExam();
        lab.rules();
        lab.venue();
        Hall h = new Hall();
        h.seat(12);
    }
}`,hints:["The final variable cannot be assigned: MAX_MARKS is 100 for ever, so delete lab.MAX_MARKS = 50;","Cannot override the final method from Exam: delete the rules() method inside LabExam. lab.rules() then runs Exam's version.","The type BigHall cannot subclass the final class Hall: delete class BigHall (nothing uses it)."],tests:[{expect:`Pass mark: 40 of 100
Venue: Lab 3
Roll 12: Hall A`}],requires:[{re:/final\s+int\s+MAX_MARKS\s*=\s*100/,msg:"Keep MAX_MARKS final."},{re:/final\s+void\s+rules\s*\(/,msg:"Keep rules() final."},{re:/final\s+class\s+Hall/,msg:"Keep Hall final."}]}},c=E,C=[{label:"The Need",kicker:"WHY ABSTRACT?",title:'What is the area of a "shape"?',blocks:[e.jsxs(p,{children:['Every shape has an area, but "shape" alone has no formula. A dummy ',e.jsx("code",{children:"return 0;"})," in the parent is a trap. Toggle both switches:"]}),e.jsx(j,{}),e.jsxs(u,{children:["An ",e.jsx("strong",{children:"abstract method"}),' says "every child MUST write this". An ',e.jsx("strong",{children:"abstract class"})," is an incomplete plan that you can't create objects of."]})]},{label:"Rules",kicker:"ERROR IDENTIFICATION",title:"Compiles or error?",blocks:[e.jsx(p,{children:'Decide for each snippet, then read why. These are the exact mistakes examiners put in "find the error" questions.'}),e.jsx(w,{}),e.jsx(y,{color:a.orange,icon:"🔁",children:`C vs Java: C has no way to say "every struct of this kind must supply this function"; a missing function pointer is just NULL and crashes at run time. Java's abstract turns that into a compile-time check.`}),e.jsxs(u,{children:["Abstract method: no body, ends with ",e.jsx("code",{children:";"}),". Abstract class: can't ",e.jsx("code",{children:"new"})," it; may still have fields, constructors and normal methods."]})]},{label:"final",kicker:"THE OPPOSITE OF ABSTRACT",title:"final: no more changes",blocks:[e.jsxs(p,{children:['abstract says "a child must finish this". ',e.jsx("code",{children:"final"}),` says the opposite: "this is finished, don't touch it". It works at three levels:`]}),e.jsx(k,{}),e.jsxs(y,{color:a.purple,icon:"🧩",children:["That's why ",e.jsx("code",{children:"abstract final class"})," is a compile error: abstract needs a child, final forbids one."]}),e.jsx(u,{children:"final variable = constant. final method = can't override. final class = can't extend."})]},{label:"Code It",kicker:"HANDS ON",title:"Write abstract classes, respect final",blocks:[e.jsxs(p,{children:["Type an abstract Shape, predict a call into the child, fix two abstract mistakes, design an Employee family, then find three broken ",e.jsx("code",{children:"final"})," rules."]}),c.shapes,c.cat,c.fixShape,c.employee,c.fixFinal,e.jsxs(u,{children:["Shape was a parent with nothing but abstract methods. When a class is ",e.jsx("em",{children:"only"})," a promise, Java has a cleaner tool: the interface, in Lesson 9.5."]})]}],M=[{q:"Which is a correct abstract method?",options:["abstract int area() { }","abstract int area();","int abstract area();","abstract area();"],answer:1,explain:"No body, just a semicolon, with a return type."},{q:"Shape is abstract. Which line is an error?",options:["Shape s = new Square();","Shape s;","Shape s = new Shape();","Square q = new Square();"],answer:2,explain:"You cannot create an object of an abstract class."},{q:"Circle extends abstract Shape but doesn't write area(). What happens?",options:["area() returns 0","Compile error unless Circle is also abstract","Runtime error when area() is called","Nothing"],answer:1,explain:"A concrete child must implement every inherited abstract method."},{q:"A final method…",options:["Can't be called","Can't be overridden","Can't be inherited","Must be static"],answer:1,explain:"Children inherit and can call it, but cannot replace it."}];function H(t){return e.jsx(g,{...t,unitId:"Unit9_4",crumb:"MODULE 9 › LESSON 9.4",title:"Abstract Classes and final",sections:C,quiz:M,next:{title:"Lesson 9.5 — Interfaces: Sign the Contract",text:"UPI, card, cash: the checkout only needs pay(). implements, many interfaces at once, and abstract class vs interface."}})}export{E as EXERCISES,H as default};
