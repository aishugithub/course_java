import{j as e,r as h}from"./index-Np51j4lV.js";import{L as T,P as p,N as A,K as u,b as m}from"./Lesson-BRZbfFH9.js";import{T as i,t as x,C as l,M as w}from"./CodeExercise-CSH4zE9m.js";import"./programs-CtvFalFC.js";const b=(n,o=i.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?o:i.border}`,background:n?o:i.card,color:n?"#fff":i.slate}),j={fontFamily:l,fontSize:13.5,background:i.codeBg,border:`1px solid ${i.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},g=["Dog","Cat","Cow","Duck"],S={Dog:"Woof",Cat:"Meow",Cow:"Moo",Duck:"Quack"};function O(){const[n,o]=h.useState(2),[s,r]=h.useState("c"),d=g.slice(0,n),c=`// C: a type tag and a switch
switch (a.type) {
${d.map(t=>`    case ${t.toUpperCase()}: printf("${S[t]}\\n"); break;`).join(`
`)}
}`;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("button",{onClick:()=>r("c"),style:b(s==="c",i.orange),children:"C way"}),e.jsx("button",{onClick:()=>r("j"),style:b(s==="j",i.green),children:"Java way"}),e.jsx("span",{style:{width:10}}),e.jsx("button",{disabled:n>=g.length,onClick:()=>o(n+1),style:m(n>=g.length?i.muted:i.amber,i.navy,n>=g.length),children:"+ add a new animal"}),e.jsx("button",{onClick:()=>o(2),style:m(i.card,i.navy),children:"Reset"})]}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",margin:"8px 0"},children:d.map(t=>e.jsx("span",{style:{padding:"4px 10px",borderRadius:999,background:x(i.teal,"14"),color:i.teal,fontSize:13},children:t},t))}),e.jsx("div",{style:{...j,borderLeft:`4px solid ${s==="c"?i.orange:i.green}`},children:s==="c"?c:`// Java: each class knows its own sound
for (Animal a : zoo) {
    a.sound();
}`}),e.jsx("div",{style:{fontSize:14,color:s==="c"?i.orange:i.green},children:s==="c"?`${n} animals, ${n} cases. Every new animal means editing this switch, and every other switch like it.`:`${n} animals, still 3 lines. A new animal is a new class with its own sound(); this loop never changes.`})]})}const D=["Animal","Dog"],R=["Animal","Dog","Cat"];function z(n,o,s){return n==="Dog"&&o!=="Dog"?{err:`Type mismatch: cannot convert from ${o} to Dog`,why:`A Dog variable can only point at a Dog. ${o==="Animal"?"Not every Animal is a Dog.":"A Cat is not a Dog."}`}:s==="fetch()"&&n==="Animal"?{err:"The method fetch() is undefined for the type Animal",why:"The VARIABLE's type decides what you may call. Animal has no fetch(), even if the object is a Dog."}:s==="fetch()"?{out:"Fetching the ball",why:"Dog variable, Dog object: Dog's own extra method is allowed."}:{out:o==="Animal"?"Some sound":S[o],why:o===n?`${o} object, ${o}'s sound().`:`The variable says ${n}, but the OBJECT is a ${o}. The object's own sound() runs.`}}function F(){const[n,o]=h.useState("Animal"),[s,r]=h.useState("Dog"),[d,c]=h.useState("sound()"),a=z(n,s,d);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",fontFamily:l,fontSize:15},children:[e.jsx("select",{value:n,onChange:t=>o(t.target.value),style:{fontFamily:l,fontSize:14,padding:4,borderRadius:6,border:`1.5px solid ${i.blue}`},children:D.map(t=>e.jsx("option",{children:t},t))}),e.jsx("span",{children:"a = new"}),e.jsx("select",{value:s,onChange:t=>r(t.target.value),style:{fontFamily:l,fontSize:14,padding:4,borderRadius:6,border:`1.5px solid ${i.purple}`},children:R.map(t=>e.jsx("option",{children:t},t))}),e.jsx("span",{children:"(); a."}),e.jsxs("select",{value:d,onChange:t=>c(t.target.value),style:{fontFamily:l,fontSize:14,padding:4,borderRadius:6,border:`1.5px solid ${i.border}`},children:[e.jsx("option",{children:"sound()"}),e.jsx("option",{children:"fetch()"})]}),e.jsx("span",{children:";"})]}),e.jsxs("div",{style:{display:"flex",gap:16,alignItems:"center",flexWrap:"wrap",margin:"14px 0"},children:[e.jsxs("div",{style:{border:`2px solid ${i.blue}`,borderRadius:10,padding:"8px 12px",minWidth:110},children:[e.jsx("div",{style:{fontFamily:w,fontSize:10.5,color:i.blue},children:"stack: variable"}),e.jsxs("div",{style:{fontFamily:l},children:[n," a"]})]}),e.jsx("div",{style:{fontSize:22,color:a.err?i.red:i.muted},children:a.err&&n==="Dog"&&s!=="Dog"?"✗":"──▶"}),e.jsxs("div",{style:{border:`2px solid ${i.purple}`,borderRadius:10,padding:"8px 12px",minWidth:120,background:x(i.purple,"08")},children:[e.jsx("div",{style:{fontFamily:w,fontSize:10.5,color:i.purple},children:"heap: object"}),e.jsx("div",{style:{fontFamily:l},children:s})]}),e.jsx("div",{style:{background:i.termBg,color:a.err?i.termErr:i.termText,fontFamily:l,fontSize:13,borderRadius:8,padding:"8px 12px",minWidth:160},children:a.err||a.out||"(compile error above)"})]}),e.jsx("div",{style:{fontSize:14,color:a.err?i.red:i.slate},children:a.why}),e.jsx("div",{style:{fontSize:12.5,color:i.muted,marginTop:6},children:"Dog adds fetch(); Dog and Cat override sound()."})]})}const v=["Dog","Cat","Animal","Cow"],f={Animal:["sound()"],Dog:["sound()","fetch()"],Cat:["sound()"],Cow:[]};function E(){const[n,o]=h.useState(0),s=v[n],r=f[s].includes("sound()")?s:"Animal",d=v.slice(0,n+1).map(a=>f[a].includes("sound()")&&a!=="Animal"?S[a]:"Some sound"),c=n===v.length-1;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{...j,marginTop:0},children:`Animal[] zoo = { new Dog(), new Cat(), new Animal(), new Cow() };
for (Animal a : zoo) {
    a.sound();          // which sound()? decided now, at run time
}`}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:v.map((a,t)=>e.jsxs("span",{style:{padding:"5px 11px",borderRadius:8,fontFamily:l,fontSize:13,border:`2px solid ${t===n?i.amber:i.border}`,background:t===n?x(i.amber,"20"):i.card},children:["zoo[",t,"]: ",a]},t))}),e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,minWidth:220},children:[e.jsx("div",{style:{fontFamily:w,fontSize:10.5,color:i.muted},children:"JVM looks up sound(), starting at the object's class"}),(s==="Animal"?["Animal"]:[s,"Animal"]).map(a=>e.jsxs("div",{style:{border:`2px solid ${a===r?i.green:i.border}`,borderRadius:8,padding:"5px 10px",fontFamily:l,fontSize:13,background:a===r?x(i.green,"12"):i.card},children:["class ",a,": ",f[a].includes("sound()")?"has sound() ":"no sound() here, go up ",a===r&&e.jsx("span",{style:{color:i.green},children:"✓ run this"})]},a))]}),e.jsx("div",{style:{background:i.termBg,color:i.termText,fontFamily:l,fontSize:13,borderRadius:8,padding:"8px 12px",minWidth:150},children:d.map((a,t)=>e.jsx("div",{children:a},t))})]}),e.jsx("div",{style:{fontSize:14,color:i.slate,margin:"8px 0"},children:s==="Cow"?"Cow didn't override sound(), so the lookup climbs to Animal (the same walk up the family tree as Lesson 9.3).":s==="Animal"?"A plain Animal object: Animal's own sound().":`The object is a ${s}, and ${s} overrides sound(). Its version wins.`}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>o(Math.max(0,n-1)),style:m(i.card,i.navy),children:"◀ Back"}),e.jsx("button",{disabled:c,onClick:()=>o(n+1),style:m(c?i.muted:i.navy,"#fff",c),children:"Next animal ▶"})]})]})}const M=[["Same name, DIFFERENT parameters","lo"],["Same name, SAME parameters","ri"],["Usually inside one class","lo"],["Needs a parent and a child class","ri"],["Chosen at compile time","lo"],["Chosen at run time, by the object","ri"],["Compile-time (static) polymorphism","lo"],["Runtime (dynamic) polymorphism","ri"],["add(int, int) and add(double, double)","lo"],["Dog's sound() replaces Animal's sound()","ri"]];function W(){const[n,o]=h.useState({});return e.jsx("div",{style:{margin:"6px 0 10px",display:"grid",gap:6},children:M.map(([s,r])=>{const d=n[s],c=d===r;return e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${d?c?i.green:i.red:i.border}`,borderRadius:10,padding:"6px 10px",background:c?x(i.green,"08"):i.card},children:[e.jsx("span",{style:{flex:"1 1 240px",fontSize:14},children:s}),c?e.jsxs("span",{style:{fontSize:13,color:i.green,fontWeight:700},children:["✓ ",r==="lo"?"Overloading":"Overriding"]}):e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:()=>o({...n,[s]:"lo"}),style:b(!1,i.blue),children:"Overloading"}),e.jsx("button",{onClick:()=>o({...n,[s]:"ri"}),style:b(!1,i.purple),children:"Overriding"}),d&&e.jsx("span",{style:{fontSize:12.5,color:i.red},children:"Not that one"})]})]},s)})})}const $=[{code:`class Account {
    public void show() { }
}
class Savings extends Account {
    void show() { }
}`,err:"Cannot reduce the visibility of the inherited method from Account",fix:"An override may keep or widen access (Lesson 8.4), never narrow it. Write public void show()."},{code:`class Animal {
    final void breathe() { }
}
class Fish extends Animal {
    void breathe() { }
}`,err:"Cannot override the final method from Animal",fix:"final methods are sealed (Lesson 9.4)."},{code:`class Animal {
    static void info() { }
}
class Dog extends Animal {
    static void info() { }
}`,err:"(compiles, but it is NOT overriding)",fix:"Static methods belong to the class, not the object, so there's no runtime choice. This is called method hiding."}];function I(){const[n,o]=h.useState({});return e.jsx("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",margin:"6px 0 10px"},children:$.map((s,r)=>e.jsxs("div",{style:{border:`1.5px solid ${n[r]?i.red:i.border}`,borderRadius:10,padding:10,background:i.card},children:[e.jsx("div",{style:{...j,margin:0,fontSize:12.5},children:s.code}),n[r]?e.jsxs("div",{style:{marginTop:8},children:[e.jsx("div",{style:{background:i.termBg,color:i.termErr,fontFamily:l,fontSize:12,borderRadius:6,padding:"6px 9px"},children:s.err}),e.jsx("div",{style:{fontSize:13.5,color:i.slate,marginTop:6},children:s.fix})]}):e.jsx("button",{onClick:()=>o({...n,[r]:!0}),style:{...m(i.amber,i.navy),marginTop:8},children:"Compile it"})]},r))})}const C=`class Animal {
    void sound() {
        System.out.println("Some sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Woof");
    }
}

class Cat extends Animal {
    @Override
    void sound() {
        System.out.println("Meow");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal[] pets = { new Dog(), new Cat(), new Animal() };
        for (Animal a : pets) {
            a.sound();
        }
    }
}`,N=`class Parent {
    void hello() {
        System.out.println("Parent hello");
    }
}

class Child extends Parent {
    @Override
    void hello() {
        System.out.println("Child hello");
    }
}

public class Main {
    public static void main(String[] args) {
        Parent p = new Child();
        p.hello();
        p = new Parent();
        p.hello();
        Child c = new Child();
        c.hello();
    }
}`,k=`class Shape {
    double area() {
        return 0;
    }
}

class Square extends Shape {
    double side;

    Square(double side) {
        this.side = side;
    }

    // override area() here
}

class Rect extends Shape {
    double w;
    double h;

    Rect(double w, double h) {
        this.w = w;
        this.h = h;
    }

    // override area() here
}

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Square(3), new Rect(2, 5) };
        double total = 0;
        for (Shape s : shapes) {
            total = total + s.area();
        }
        System.out.println("Total area: " + total);
    }
}`,L={zooTyped:{id:"zooTyped",kind:"type",title:"One loop, many sounds",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," keep a dog, a cat and a plain animal in one array and make each one give its own sound with one loop. Type an override header, a ",e.jsx("code",{children:"println"}),", the mixed array and the one call that does it all."]}),show:C,typeLines:[9,17,23,25],solution:C,hints:["void sound() {",'System.out.println("Meow");',"Animal[] pets = { new Dog(), new Cat(), new Animal() };","a.sound();"],tests:[{expect:`Woof
Meow
Some sound`}],requires:[{re:/Animal\s*\[\s*\]\s*pets/,msg:"Keep the array type Animal[] so it can hold every kind of animal."}]},parent:{id:"parent",kind:"predict",title:"Predict: the variable or the object?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"Child"})," overrides ",e.jsx("code",{children:"Parent"}),"'s ",e.jsx("code",{children:"hello()"}),". The same variable ",e.jsx("code",{children:"p"})," points first at a Child, then at a Parent, and then a Child variable calls it too. Which ",e.jsx("code",{children:"hello()"})," runs each time? Three lines."]}),code:N,solution:`Child hello
Parent hello
Child hello`,hints:["For an overridden method, ignore the variable's type. Ask: what object is it pointing at right now?","First a Child object, then a Parent object, then c is a Child."]},fixAccess:{id:"fixAccess",kind:"fix",title:"Bug: the shy override",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a savings account overrides ",e.jsx("code",{children:"show()"})," so that it describes itself. It should print ",e.jsx("code",{children:"Savings account"}),". The override won't compile. Fix it with one word."]}),starter:`class Account {
    public void show() {
        System.out.println("Account");
    }
}

class Savings extends Account {
    @Override
    void show() {
        System.out.println("Savings account");
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Savings();
        a.show();
    }
}`,solution:`class Account {
    public void show() {
        System.out.println("Account");
    }
}

class Savings extends Account {
    @Override
    public void show() {
        System.out.println("Savings account");
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Savings();
        a.show();
    }
}`,hints:["'Cannot reduce the visibility of the inherited method'.","The parent's show() is public, so the override must be public too."],tests:[{expect:"Savings account"}]},shapes:{id:"shapes",kind:"make",title:"Make: the right area for every shape",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," add up the areas of a mixed list of shapes, where each shape works out its own area. Right now every shape says area 0. Override ",e.jsx("code",{children:"area()"})," in ",e.jsx("code",{children:"Square"})," (side x side) and ",e.jsx("code",{children:"Rect"})," (w x h). Expected: ",e.jsx("code",{children:"Total area: 19.0"}),"."]}),starter:k,solution:k.replace(`    // override area() here
}

class Rect`,`    @Override
    double area() {
        return side * side;
    }
}

class Rect`).replace(`    // override area() here
}`,`    @Override
    double area() {
        return w * h;
    }
}`),hints:["In Square: @Override double area() { return side * side; }","In Rect: @Override double area() { return w * h; }","Leave main alone: s.area() already picks the right version."],tests:[{expect:"Total area: 19.0"}],requires:[{re:/side\s*\*\s*side/,msg:"Square's area() should return side * side."},{re:/w\s*\*\s*h/,msg:"Rect's area() should return w * h."}]}},y=L,P=[{label:"The Need",kicker:"WHY POLYMORPHISM?",title:"Every new animal breaks the switch",blocks:[e.jsx(p,{children:"A zoo program prints each animal's sound. In C you'd store a type tag and switch on it. Add animals and watch both versions:"}),e.jsx(O,{}),e.jsx(A,{color:i.purple,icon:"📺",children:"Like a TV remote's power button: the same press turns off any brand of TV, and each TV does it its own way. The remote doesn't need a switch for brands."}),e.jsxs(u,{children:[e.jsx("strong",{children:"Polymorphism"}),' ("many forms"): one call, ',e.jsx("code",{children:"a.sound()"}),", behaves differently depending on the object."]})]},{label:"Variable vs Object",kicker:"UPCASTING",title:"Animal a = new Dog();",blocks:[e.jsx(p,{children:"A parent-type variable may point at a child object (a Dog IS-A Animal, Lesson 9.1). Change the variable type, the object, and the call:"}),e.jsx(F,{}),e.jsxs(u,{children:["The ",e.jsx("strong",{children:"variable's type"})," decides WHAT you may call (checked at compile time). The ",e.jsx("strong",{children:"object's type"})," decides WHICH version runs (at run time)."]})]},{label:"Dispatch",kicker:"SEE IT RUN",title:"Looking up sound() at run time",blocks:[e.jsxs(p,{children:["One line, ",e.jsx("code",{children:"a.sound()"}),", runs four times. Each time, the JVM looks at the actual object and starts searching in its class:"]}),e.jsx(E,{}),e.jsxs(A,{color:i.blue,icon:"🔎",children:["This run-time lookup is called ",e.jsx("strong",{children:"dynamic method dispatch"}),". It's the reason overriding is called ",e.jsx("strong",{children:"runtime polymorphism"}),", while overloading (Lesson 10.1) is compile-time."]}),e.jsx(u,{children:"Overriding + a parent-type variable = one call that adapts to whatever object it meets."})]},{label:"Overload vs Override",kicker:"COMPARE",title:"Two kinds of polymorphism",blocks:[e.jsx(p,{children:"Exams love this pair. Sort each statement:"}),e.jsx(W,{}),e.jsx(p,{children:"Three rules of overriding, each a compile error (or a surprise) waiting to happen:"}),e.jsx(I,{}),e.jsx(u,{children:"Overloading: same name, new parameters, compile time. Overriding: same signature in a child, chosen by the object at run time."})]},{label:"Code It",kicker:"HANDS ON",title:"Make one call do many things",blocks:[e.jsx(p,{children:"Type a polymorphic zoo, predict which hello() runs, fix an override, then give every shape its own area."}),y.zooTyped,y.parent,y.fixAccess,y.shapes,e.jsx(u,{children:"So far every program worked. Lesson 10.4: what happens when one goes wrong (divide by zero, a missing box) and how Java lets you recover."})]}],q=[{q:"Animal a = new Cat(); a.sound(); — Cat overrides sound(). Which version runs?",options:["Animal's","Cat's","Both","Compile error"],answer:1,explain:"For overridden methods, the object (a Cat) decides, at run time."},{q:"Animal a = new Dog(); a.fetch(); — only Dog has fetch(). Result?",options:["Dog's fetch() runs","Compile error","Runtime error","Animal's fetch() runs"],answer:1,explain:"The variable's type, Animal, has no fetch(), so the compiler refuses."},{q:"Which is runtime polymorphism?",options:["Method overloading","Constructor overloading","Method overriding","Type casting"],answer:2,explain:"Overriding is resolved by dynamic method dispatch while the program runs."},{q:"Parent has public void show(). Which child version compiles as an override?",options:["void show()","private void show()","public void show()","protected void show()"],answer:2,explain:"An override can't reduce access; from public, only public is allowed."}];function V(n){return e.jsx(T,{...n,unitId:"Unit10_3",crumb:"MODULE 10 › LESSON 10.3",title:"Overriding: One Call, Many Behaviours",sections:P,quiz:q,next:{title:"Lesson 10.4 — When Things Go Wrong: try and catch",text:"Divide by zero and your program dies. Unless you catch it."}})}export{L as EXERCISES,V as default};
