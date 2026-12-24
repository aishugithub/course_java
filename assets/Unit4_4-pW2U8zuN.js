import{j as e,r as u}from"./index-Np51j4lV.js";import{L as C,P as m,K as x,C as S,N as B}from"./Lesson-BRZbfFH9.js";import{T as t,C as h,t as v,M as T}from"./CodeExercise-CSH4zE9m.js";import"./programs-CtvFalFC.js";const d=(s,o=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?o:t.border}`,background:s?o:t.card,color:s?"#fff":t.slate});function D(){const[s,o]=u.useState(!1),[n,r]=u.useState("ABC"),[c,i]=u.useState(0),a=60,l=()=>{r("ABC University"),i(s?a:0)},p=()=>i(Math.min(a,c+1)),g=()=>{r("ABC"),i(0)};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:[e.jsx("button",{onClick:()=>{o(!1),g()},style:d(!s,t.orange),children:"college in every object"}),e.jsx("button",{onClick:()=>{o(!0),g()},style:d(s,t.green),children:"static college (one shared copy)"})]}),e.jsx("div",{style:{display:"flex",gap:3,flexWrap:"wrap",maxWidth:640},children:Array.from({length:a}).map((f,b)=>{const w=n!=="ABC"&&b<c;return e.jsx("div",{title:w?n:"ABC",style:{width:18,height:18,borderRadius:4,background:n==="ABC"?t.deep:w?t.green:t.red}},b)})}),e.jsx("div",{style:{display:"flex",gap:8,marginTop:10,flexWrap:"wrap",alignItems:"center"},children:n==="ABC"?e.jsx("button",{onClick:l,style:d(!0,t.blue),children:'The college is renamed "ABC University"'}):e.jsxs(e.Fragment,{children:[!s&&c<a&&e.jsxs("button",{onClick:p,style:d(!0,t.orange),children:["Update student ",c+1,"…"]}),e.jsx("button",{onClick:g,style:d(!1),children:"↺ Reset"})]})}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginTop:8},children:n==="ABC"?"60 student objects, each showing the college name. Press the blue button.":s?"One change to the one shared copy: all 60 students see the new name at once.":`${c} of ${a} updated. Each object has its own copy, so you must change every single one. Miss one, and that student is still at "ABC".`})]})}const k=[{line:0,note:"Before main runs, the class is loaded. Its static variable is made ONCE, in the class's own area.",cls:"ABC",objs:[],local:null,out:[]},{line:1,note:"new Student() builds an object. Its instance variables get default values: null for String, 0 for int.",cls:"ABC",objs:[{name:null,age:0}],local:null,out:[]},{line:2,note:"s1's own copies are filled in.",cls:"ABC",objs:[{name:"Arun",age:20}],local:null,out:[]},{line:3,note:"A second object, with its own name and age. Still only one college.",cls:"ABC",objs:[{name:"Arun",age:20},{name:"Priya",age:21}],local:null,out:[]},{line:4,note:"showDetails() starts running on s1. Its local variable marks is born on the stack.",cls:"ABC",objs:[{name:"Arun",age:20},{name:"Priya",age:21}],local:{who:"s1",marks:90},out:["Arun, 20, ABC, 90"]},{line:5,note:"The method ends. marks is gone. Locals live only while their method runs.",cls:"ABC",objs:[{name:"Arun",age:20},{name:"Priya",age:21}],local:null,out:["Arun, 20, ABC, 90"]},{line:6,note:"Change the static variable once…",cls:"XYZ",objs:[{name:"Arun",age:20},{name:"Priya",age:21}],local:null,out:["Arun, 20, ABC, 90"]},{line:7,note:"…and every object sees it. A brand-new marks is born for this call.",cls:"XYZ",objs:[{name:"Arun",age:20},{name:"Priya",age:21}],local:{who:"s2",marks:90},out:["Arun, 20, ABC, 90","Priya, 21, XYZ, 90"]}],N=["// class Student is loaded","Student s1 = new Student();",'s1.name = "Arun"; s1.age = 20;',"Student s2 = new Student(); // Priya, 21","s1.showDetails();","// showDetails() returns",'Student.college = "XYZ";',"s2.showDetails();"];function E(){const[s,o]=u.useState(0),n=k[s],r=(i,a,l)=>e.jsxs("div",{style:{border:`1.5px solid ${a}`,borderRadius:12,padding:"8px 10px",background:v(a,"08"),minHeight:92},children:[e.jsx("div",{style:{fontFamily:T,fontSize:10.5,color:a,letterSpacing:1.2,marginBottom:6},children:i}),l]}),c=i=>i===null?e.jsx("span",{style:{color:t.muted},children:"null"}):typeof i=="string"?e.jsxs("span",{style:{color:t.str},children:['"',i,'"']}):i;return e.jsx("div",{style:{margin:"6px 0 10px"},children:e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"minmax(250px, 1fr) minmax(280px, 1.3fr)",gap:14},children:[e.jsxs("div",{children:[e.jsx("div",{style:{border:`1px solid ${t.border}`,borderRadius:10,background:t.codeBg,padding:"8px 0",fontFamily:h,fontSize:13.5},children:N.map((i,a)=>e.jsx("div",{style:{padding:"3px 12px",background:a===n.line?v(t.amber,"33"):"transparent",color:a>n.line?t.muted:t.text},children:i},a))}),e.jsxs("div",{style:{display:"flex",gap:6,marginTop:8},children:[e.jsx("button",{onClick:()=>o(Math.max(0,s-1)),style:d(!1),children:"◀ Back"}),e.jsx("button",{onClick:()=>o(Math.min(k.length-1,s+1)),style:d(!0,t.blue),children:"Next ▶"})]}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginTop:8},children:n.note})]}),e.jsxs("div",{style:{display:"grid",gap:8},children:[r("CLASS AREA: static (one copy)",t.purple,e.jsxs("div",{style:{fontFamily:h,fontSize:14},children:["college = ",c(n.cls)]})),r("HEAP: instance (one copy per object)",t.blue,e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[n.objs.length===0&&e.jsx("span",{style:{fontSize:12.5,color:t.muted},children:"no objects yet"}),n.objs.map((i,a)=>e.jsxs("div",{style:{border:`1px solid ${t.blue}`,borderRadius:8,background:t.card,padding:"5px 9px",fontFamily:h,fontSize:13},children:[e.jsxs("div",{style:{color:t.blue,fontSize:11},children:["s",a+1]}),"name = ",c(i.name),e.jsx("br",{}),"age = ",i.age]},a))]})),r("STACK: local (only while the method runs)",t.teal,n.local?e.jsxs("div",{style:{fontFamily:h,fontSize:13.5},children:["showDetails() on ",n.local.who,": marks = ",n.local.marks]}):e.jsx("span",{style:{fontSize:12.5,color:t.muted},children:"no method running"})),n.out.length>0&&e.jsx("div",{style:{background:t.termBg,color:t.termText,fontFamily:h,fontSize:12.5,borderRadius:8,padding:"7px 10px",whiteSpace:"pre"},children:n.out.join(`
`)})]})]})})}const I=[["int","0"],["double","0.0"],["boolean","false"],["char","'\\u0000' (an invisible blank)"],["String","null"]];function L(){const[s,o]=u.useState("field");return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("button",{onClick:()=>o("field"),style:d(s==="field",t.blue),children:"declared as an instance / static field"}),e.jsx("button",{onClick:()=>o("local"),style:d(s==="local",t.teal),children:"declared as a local variable"})]}),e.jsx("div",{style:{display:"grid",gap:6,gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))"},children:I.map(([n,r])=>e.jsxs("div",{style:{border:`1.5px solid ${s==="field"?t.green:t.red}`,borderRadius:10,background:t.card,padding:"8px 12px",fontFamily:h,fontSize:13.5},children:[e.jsxs("div",{children:[n," x;  ",e.jsx("span",{style:{color:t.com},children:"// never assigned"})]}),e.jsx("div",{style:{marginTop:4,color:s==="field"?t.green:t.red},children:s==="field"?`println(x) → ${r}`:"✗ variable x might not have been initialized"})]},n))})]})}const y=[{id:"count",ans:"static",why:"Declared with static: one copy for the whole class."},{id:"name",ans:"instance",why:"Inside the class, outside every method, no static: each object has its own."},{id:"fare",ans:"instance",why:"Same as name: one per object."},{id:"discount",ans:"local",why:"Declared inside a method: it lives only while printTicket() runs."},{id:"pay",ans:"local",why:"Also inside the method: local."}],M={local:t.teal,instance:t.blue,static:t.purple};function P(){const[s,o]=u.useState("count"),[n,r]=u.useState({}),c=l=>{const p=n[l],g=y.find(b=>b.id===l),f=p?p===g.ans?t.green:t.red:t.blue;return e.jsx("span",{onClick:()=>o(l),style:{cursor:"pointer",borderBottom:`2px solid ${f}`,background:s===l?v(t.amber,"33"):"transparent",borderRadius:3,padding:"0 2px"},children:l})},i=y.find(l=>l.id===s),a=n[s];return e.jsxs("div",{style:{margin:"6px 0 10px",display:"grid",gridTemplateColumns:"minmax(280px, 1.2fr) minmax(220px, 1fr)",gap:14},children:[e.jsxs("pre",{style:{margin:0,border:`1px solid ${t.border}`,borderRadius:10,background:t.codeBg,padding:"10px 14px",fontFamily:h,fontSize:14,lineHeight:1.65},children:["class BusPass ","{",`
`,"    ","static int ",c("count")," = 0;",`
`,"    ","String ",c("name"),";",`
`,"    ","double ",c("fare"),";",`

`,"    ","void printTicket() ","{",`
`,"        ","double ",c("discount")," = 0.5;",`
`,"        ","double ",c("pay")," = fare * discount;",`
`,"        ",'System.out.println(name + ": " + pay);',`
`,"    ","}",`
`,"}"]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:14,color:t.slate,marginBottom:8},children:["Click a variable in the code, then choose. Now: ",e.jsx("strong",{style:{fontFamily:h,color:t.navy},children:s})]}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:["local","instance","static"].map(l=>e.jsx("button",{onClick:()=>r({...n,[s]:l}),style:d(a===l,M[l]),children:l},l))}),a&&e.jsxs("div",{style:{fontSize:13.5,marginTop:8,color:a===i.ans?t.green:t.red},children:[a===i.ans?"✓ ":`✗ It's ${i.ans}. `,i.why]}),e.jsxs("div",{style:{fontSize:12.5,color:t.muted,marginTop:8},children:[y.filter(l=>n[l.id]===l.ans).length," / ",y.length," right"]})]})]})}const A=`class Student {
    String name;
    int age;
    static String college = "ABC";

    void showDetails() {
        int marks = 90;
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("College: " + college);
        System.out.println("Marks: " + marks);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.name = "Arun";
        s1.age = 20;

        Student s2 = new Student();
        s2.name = "Priya";
        s2.age = 21;

        s1.showDetails();
        s2.showDetails();
    }
}`,R=`class Bus {
    static int boarded = 0;
    int trips = 0;
    String who;

    void ride() {
        boarded = boarded + 1;
        trips = trips + 1;
        System.out.println(who + " " + trips + " " + boarded);
    }
}

public class Main {
    public static void main(String[] args) {
        Bus a = new Bus();
        a.who = "Asha";
        Bus b = new Bus();
        b.who = "Ravi";
        a.ride();
        b.ride();
        a.ride();
    }
}`,F={student:{id:"student",kind:"type",title:"All three kinds in one class",task:e.jsx(e.Fragment,{children:"This is the classic syllabus example. Type it and press ▶ Run. Spot the instance variables, the static one and the local one as you type."}),show:A,typeLines:[2,4,7,12],solution:A,hints:["Instance: String name; int age; (no static).",'Static: static String college = "ABC";',"Local: int marks = 90; inside showDetails()."],tests:[{expect:`Name: Arun
Age: 20
College: ABC
Marks: 90
Name: Priya
Age: 21
College: ABC
Marks: 90`}],requires:[{re:/static\s+String\s+college/,msg:"college must be static."},{re:/void\s+showDetails\s*\(\s*\)\s*\{[^}]*int\s+marks\s*=/,msg:"marks is a local variable inside showDetails()."}]},predict:{id:"predict",kind:"predict",title:"Predict: shared or own?",task:e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"boarded"})," is static; ",e.jsx("code",{children:"trips"})," is an instance variable. Each line prints the name, that person's trips, and the total boarded. Type exactly what Java prints."]}),code:R,solution:`Asha 1 1
Ravi 1 2
Asha 2 3`,hints:["boarded is ONE shared counter: it goes 1, 2, 3 whatever object rides.","trips belongs to each object: Asha's and Ravi's are separate."]},fixStatic:{id:"fixStatic",kind:"fix",title:"Bug: the college that didn't change",task:e.jsxs(e.Fragment,{children:["The college is renamed once, through ",e.jsx("code",{children:"s1"}),", and ",e.jsx("em",{children:"both"})," students should show it: ",e.jsx("code",{children:"Arun: XYZ"})," and ",e.jsx("code",{children:"Priya: XYZ"}),". Right now Priya still shows ABC. Fix the class with one word (don't add a line for s2)."]}),starter:`class Student {
    String name;
    String college = "ABC";
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.name = "Arun";
        Student s2 = new Student();
        s2.name = "Priya";

        s1.college = "XYZ";

        System.out.println(s1.name + ": " + s1.college);
        System.out.println(s2.name + ": " + s2.college);
    }
}`,solution:`class Student {
    String name;
    static String college = "ABC";
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.name = "Arun";
        Student s2 = new Student();
        s2.name = "Priya";

        s1.college = "XYZ";

        System.out.println(s1.name + ": " + s1.college);
        System.out.println(s2.name + ": " + s2.college);
    }
}`,hints:["Each object has its own college right now.","One shared copy for the whole class is a static variable."],tests:[{expect:`Arun: XYZ
Priya: XYZ`}],requires:[{re:/static\s+String\s+college/,msg:"Make college shared by the whole class."}],forbids:[{re:/s2\.college\s*=/,msg:"Don't set s2's college separately. Make the variable shared instead."}]},myCounter:{id:"myCounter",kind:"make",title:"Your own counter class",task:e.jsxs(e.Fragment,{children:["Write a class (a library book, a cinema ticket, a hostel room…) with ",e.jsx("strong",{children:"one static"})," variable shared by all objects, ",e.jsx("strong",{children:"one instance"})," variable, and a method that uses ",e.jsx("strong",{children:"one local"})," variable. Make two objects in ",e.jsx("code",{children:"main"}),", call the method on both, and print something that shows the static variable is shared."]}),starter:`class Ticket {
    // a static variable

    // an instance variable

    void show() {
        // a local variable, then print
    }
}

public class Main {
    public static void main(String[] args) {
        // two objects, call show() on both
    }
}`,solution:`class Ticket {
    static int sold = 0;
    String movie;

    void show() {
        sold = sold + 1;
        int seat = sold * 2;
        System.out.println(movie + " seat " + seat + ", tickets sold: " + sold);
    }
}

public class Main {
    public static void main(String[] args) {
        Ticket a = new Ticket();
        a.movie = "Leo";
        Ticket b = new Ticket();
        b.movie = "Jailer";
        a.show();
        b.show();
    }
}`,hints:["static int sold = 0;  (shared)","String movie;  (one per object)","Inside the method: int seat = sold * 2;  (local)"],validate:s=>{const o=s.replace(/\/\/.*$/gm,"").match(/\bclass\s+(?!Main\b)\w+\s*\{([^(]*)/);if(!o)return"Write your own class (not Main).";const n=o[1].split(";").slice(0,-1).map(r=>r.trim());return n.some(r=>/^static\s+\w+\s+\w+/.test(r))?n.some(r=>/^\w+\s+\w+/.test(r)&&!/\bstatic\b/.test(r))?null:"Add an instance variable (no static) to your class, before the method.":"Add a static variable to your class, before the method."},requires:[{re:/void\s+\w+\s*\(\s*\)\s*\{[^}]*\b(int|double|String|char|boolean|long)\s+\w+\s*=/,msg:"Declare a local variable inside your method."},{re:/new\s+([A-Z]\w*)\s*\(\s*\)[\s\S]*new\s+\1\s*\(\s*\)/,msg:"Make two objects of your class."}],tests:[{check:s=>s.replace(/\r/g,"").split(`
`).map(n=>n.trim()).filter(Boolean).length<2?"Call the method on both objects, so at least two lines print.":/null/.test(s)?"Something printed null: give each object's instance variable a value.":null}],success:"Shared, per-object and temporary: three homes for three kinds of data."}},j=F,O=[{label:"The Need",kicker:"WHY THREE KINDS?",title:"60 students, one college",blocks:[e.jsx(m,{children:"In Lesson 3.1 every field belonged to one object. That's right for a name, but what about the college name, which is the same for every student? Try renaming the college both ways:"}),e.jsx(D,{}),e.jsxs(x,{children:["Some data belongs to ",e.jsx("strong",{children:"each object"})," (name, age), some to the ",e.jsx("strong",{children:"whole class"})," (college), and some is just a ",e.jsx("strong",{children:"scratch value"})," inside one method (marks). Java has a kind of variable for each."]})]},{label:"Three Homes",kicker:"LOCAL · INSTANCE · STATIC",title:"Where each variable lives",blocks:[e.jsx(m,{children:"Step through the syllabus example and watch three memory areas. Notice which boxes appear once, which once per object, and which come and go."}),e.jsx(E,{}),e.jsxs("div",{className:"fh-two",children:[e.jsx(S,{title:"Where you declare it decides its kind",code:`class Student {
    String name;                  // instance
    static String college = "ABC"; // static

    void showDetails() {
        int marks = 90;           // local
    }
}`}),e.jsx(S,{title:"Lifetime",code:`local    → born when the method starts,
           gone when it returns
instance → born with new, lives as
           long as its object
static   → born when the class loads,
           one copy for the program`})]}),e.jsxs(x,{children:[e.jsx("strong",{children:"Local"}),": inside a method, gone when it ends. ",e.jsx("strong",{children:"Instance"}),": in the class, one per object. ",e.jsx("strong",{children:"Static"}),": in the class with ",e.jsx("code",{children:"static"}),", one shared by all objects."]})]},{label:"Defaults",kicker:"WHAT'S IN AN EMPTY BOX?",title:"Default values",blocks:[e.jsxs(m,{children:["Remember the ",e.jsx("code",{children:"null"})," you saw in Lesson 3.1 when a field was never set? Fields get a default value automatically. Local variables don't. Switch between the two:"]}),e.jsx(L,{}),e.jsx(B,{color:t.orange,icon:"🔧",children:"In C, a local variable you forget to set holds leftover garbage, and the program uses it silently. Java gives fields a safe default and stops the compile if a local is read before it is set. No garbage either way."}),e.jsx(m,{children:"Now classify every variable in this class:"}),e.jsx(P,{}),e.jsxs(x,{children:["Only ",e.jsx("strong",{children:"local"})," variables must be initialised before use. Instance and static variables start at ",e.jsx("code",{children:"0"}),", ",e.jsx("code",{children:"0.0"}),", ",e.jsx("code",{children:"false"})," or ",e.jsx("code",{children:"null"}),"."]})]},{label:"Code It",kicker:"HANDS ON",title:"Shared, own, temporary",blocks:[e.jsx(m,{children:"The syllabus example in real Java, then a shared counter."}),j.student,j.predict,j.fixStatic,e.jsx(m,{children:"Your turn:"}),j.myCounter,e.jsx(x,{children:"Next: a variable that is not allowed to vary. Values like a maximum mark or the number of days in a week should never change, and Java can enforce that."})]}],z=[{q:"A variable declared inside a method is a…",options:["static variable","instance variable","local variable","constant"],answer:2,explain:"Declared inside a method (or block) = local. It exists only while that method runs."},{q:"100 Student objects exist. How many copies of a static variable college are there?",options:["0","1","100","101"],answer:1,explain:"A static variable belongs to the class, not to any object. One copy, shared by all 100."},{q:"An instance variable int age; is never assigned. What does printing it show?",options:["Garbage","0","null","A compile error"],answer:1,explain:"Instance (and static) variables get default values: 0 for int. Only local variables have no default."},{q:"Which variable is created fresh every time a method is called?",options:["Static","Instance","Local","All three"],answer:2,explain:"Each call makes a new stack frame with new local variables, and they vanish when the call returns."}];function Z(s){return e.jsx(C,{...s,unitId:"Unit4_4",crumb:"MODULE 4 › LESSON 4.4",title:"Local, Instance, Static",sections:O,quiz:z,next:{title:"Lesson 4.5 — Locked Boxes: Constants",text:"Some values must never change. One keyword, final, turns a variable into a constant, and javac guards it for you."}})}export{F as EXERCISES,Z as default};
