import{j as e,r as b}from"./index-CtHOPe_a.js";import{L as M,P as x,K as y,C,N as B}from"./Lesson-BGwfxeQk.js";import{T as t,M as S,C as m,t as g}from"./CodeExercise-BHfcbZHA.js";import"./programs-DUjQPbDE.js";const f=(s,r=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?r:t.border}`,background:s?r:t.card,color:s?"#fff":t.slate}),v=["name","dept","phone","blood"];function F(){const[s,r]=b.useState(3),[a,c]=b.useState(2),i=[];for(let l=1;l<=Math.min(s,4);l++)v.slice(0,a).forEach(p=>i.push(`${p}${l}`));return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:18,flexWrap:"wrap",alignItems:"center",marginBottom:12},children:[e.jsxs("label",{style:{fontSize:14,color:t.slate},children:["Students in the class: ",e.jsx("strong",{style:{color:t.navy},children:s}),e.jsx("input",{type:"range",min:1,max:60,value:s,onChange:l=>r(+l.target.value),style:{display:"block",width:240,accentColor:t.blue}})]}),e.jsx("button",{onClick:()=>c(a<4?a+1:2),style:f(!1),children:a<4?`➕ Principal wants "${v[a]}" too`:"↺ Back to 2 details"})]}),e.jsxs("div",{className:"fh-two",children:[e.jsxs("div",{style:{border:`1.5px solid ${t.orange}`,borderRadius:12,background:g(t.orange,"0A"),padding:"12px 14px"},children:[e.jsx("div",{style:{fontFamily:S,fontSize:11,letterSpacing:1.2,color:t.orange,fontWeight:700},children:"LOOSE VARIABLES"}),e.jsxs("div",{style:{fontFamily:m,fontSize:12.5,color:t.slate,margin:"8px 0",lineHeight:1.7},children:[i.join("  "),s>4&&"  …"]}),e.jsx("div",{style:{fontSize:26,fontWeight:700,color:t.orange},children:s*a}),e.jsxs("div",{style:{fontSize:13,color:t.slate},children:["separate variables to keep track of. Each new detail means writing ",e.jsx("strong",{children:s})," more."]})]}),e.jsxs("div",{style:{border:`1.5px solid ${t.green}`,borderRadius:12,background:g(t.green,"0A"),padding:"12px 14px"},children:[e.jsx("div",{style:{fontFamily:S,fontSize:11,letterSpacing:1.2,color:t.green,fontWeight:700},children:"ONE BLUEPRINT"}),e.jsxs("div",{style:{fontFamily:m,fontSize:12.5,color:t.slate,margin:"8px 0",lineHeight:1.7},children:["Student = ","{ ",v.slice(0,a).join(", ")," }"]}),e.jsx("div",{style:{fontSize:26,fontWeight:700,color:t.green},children:"1"}),e.jsxs("div",{style:{fontSize:13,color:t.slate},children:["plan to change, and ",e.jsx("strong",{children:s})," student",s>1?"s":""," made from it. A new detail? Edit the plan once."]})]})]}),e.jsx("div",{style:{fontSize:13,color:t.muted,marginTop:8},children:'Try it: slide to 60 students, then add "phone" and "blood".'})]})}const k=[["Car","class","A general idea. Any car fits it."],["Your uncle's white Swift, TN 09 AB 1234","object","One real car with its own number plate."],["Student","class","The plan that says every student has a name, a roll number…"],["Asha, roll no. 21, CSE-A","object","One real student, with real values."],["Priya's phone, 34% battery","object","A particular phone in a particular state."],["Mobile phone","class","The kind of thing, not any one handset."]];function P(){const[s,r]=b.useState({}),a=k.filter((c,i)=>s[i]===c[1]).length;return e.jsxs("div",{style:{margin:"6px 0 10px",display:"grid",gap:8},children:[k.map(([c,i,l],p)=>{const u=s[p],n=u?u===i?t.green:t.red:t.border;return e.jsxs("div",{style:{border:`1.5px solid ${n}`,borderRadius:10,background:t.card,padding:"9px 12px"},children:[e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("span",{style:{flex:"1 1 220px",fontSize:14.5},children:c}),["class","object"].map(o=>e.jsx("button",{onClick:()=>r({...s,[p]:o}),style:f(u===o,o==="class"?t.purple:t.teal),children:o==="class"?"📐 Class":"🧱 Object"},o))]}),u&&e.jsxs("div",{style:{fontSize:13,color:u===i?t.green:t.red,marginTop:5},children:[u===i?"✓ ":"✗ It's an "+i+". ",l]})]},p)}),e.jsxs("div",{style:{fontSize:13,color:t.muted},children:[a," / ",k.length," right"]})]})}const N=[["Asha","CSE"],["Ravi","ECE"],["Meena","MECH"],["Arjun","IT"]],E=["a","b","c","d"];function $(){const[s,r]=b.useState([]),[a,c]=b.useState("Asha"),[i,l]=b.useState("CSE"),[p,u]=b.useState([]),[n,o]=b.useState(null),j=s.length>=4,R=()=>{if(j)return;const h=[...s,{name:a.trim()||"?",dept:i.trim()||"?",addr:`@${(418+s.length*24).toString(16)}`}];r(h);const d=N[h.length]||["",""];c(d[0]),l(d[1])},A=(h,d,z)=>e.jsxs("label",{style:{fontSize:12.5,color:t.slate},children:[z,e.jsx("input",{value:h,onChange:H=>d(H.target.value.slice(0,12)),style:{display:"block",marginTop:3,padding:"6px 9px",width:110,fontFamily:m,fontSize:14,border:`1.5px solid ${t.border}`,borderRadius:8,background:t.codeBg,color:t.text}})]});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-end",marginBottom:12},children:[e.jsxs("div",{style:{border:`2px dashed ${t.purple}`,borderRadius:12,padding:"10px 14px",background:g(t.purple,"08"),fontFamily:m,fontSize:13.5,lineHeight:1.6},children:[e.jsx("div",{style:{fontFamily:S,fontSize:10.5,color:t.purple,letterSpacing:1.2},children:"📐 CLASS (the blueprint)"}),"class Student ","{",e.jsx("br",{}),"  name",e.jsx("br",{}),"  dept",e.jsx("br",{}),"  introduce()",e.jsx("br",{}),"}"]}),A(a,c,"name"),A(i,l,"dept"),e.jsx("button",{onClick:R,disabled:j,style:{...f(!0,j?t.muted:t.blue),padding:"9px 16px",fontFamily:m},children:j?"heap full for this demo":`Student ${E[s.length]} = new Student();`}),s.length>0&&e.jsx("button",{onClick:()=>{r([]),u([]),c("Asha"),l("CSE")},style:f(!1),children:"↺ Reset"})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"minmax(120px, 160px) 1fr",gap:10},children:[e.jsxs("div",{style:{border:`1.5px solid ${t.teal}`,borderRadius:12,padding:"10px 12px",background:g(t.teal,"08")},children:[e.jsx("div",{style:{fontFamily:S,fontSize:10.5,color:t.teal,letterSpacing:1.2,marginBottom:6},children:"STACK (main)"}),s.length===0&&e.jsx("div",{style:{fontSize:12.5,color:t.muted},children:"no variables yet"}),s.map((h,d)=>e.jsxs("div",{onMouseEnter:()=>o(d),onMouseLeave:()=>o(null),style:{fontFamily:m,fontSize:13.5,padding:"4px 6px",borderRadius:6,marginBottom:4,background:n===d?g(t.amber,"33"):t.card,border:`1px solid ${t.border}`},children:[E[d]," ──▶ ",e.jsx("span",{style:{color:t.blue},children:h.addr})]},d))]}),e.jsxs("div",{style:{border:`1.5px solid ${t.blue}`,borderRadius:12,padding:"10px 12px",background:g(t.blue,"06")},children:[e.jsx("div",{style:{fontFamily:S,fontSize:10.5,color:t.blue,letterSpacing:1.2,marginBottom:6},children:"HEAP (where objects live)"}),s.length===0&&e.jsx("div",{style:{fontSize:12.5,color:t.muted},children:"empty: a class alone makes no objects. Press the blue button."}),e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:s.map((h,d)=>e.jsxs("div",{onMouseEnter:()=>o(d),onMouseLeave:()=>o(null),style:{border:`1.5px solid ${n===d?t.amber:t.blue}`,borderRadius:10,background:t.card,padding:"8px 10px",minWidth:130,fontFamily:m,fontSize:13},children:[e.jsxs("div",{style:{color:t.blue,fontSize:11.5},children:[h.addr," · Student"]}),e.jsxs("div",{children:["name = ",e.jsxs("span",{style:{color:t.str},children:['"',h.name,'"']})]}),e.jsxs("div",{children:["dept = ",e.jsxs("span",{style:{color:t.str},children:['"',h.dept,'"']})]}),e.jsxs("button",{onClick:()=>u([...p,`Hi, I am ${h.name} from ${h.dept}`].slice(-4)),style:{marginTop:6,fontFamily:m,fontSize:12,padding:"3px 8px",borderRadius:6,border:`1px solid ${t.green}`,background:g(t.green,"10"),color:t.green,cursor:"pointer"},children:[E[d],".introduce()"]})]},d))})]})]}),p.length>0&&e.jsx("div",{style:{marginTop:8,background:t.termBg,color:t.termText,fontFamily:m,fontSize:13,borderRadius:10,padding:"10px 12px",whiteSpace:"pre"},children:p.join(`
`)}),e.jsxs("div",{style:{marginTop:8,fontSize:13,color:t.slate},children:["Classes: ",e.jsx("strong",{children:"1"})," · Objects: ",e.jsx("strong",{children:s.length})," ",s.length>1&&"· Same blueprint, different values. Hover a variable to find its object."]})]})}const T={phone:{n:"📱 Phone",cls:"Phone",has:["brand","colour","owner"],does:["call","sendMessage","takePhoto"]},bank:{n:"🏦 Bank account",cls:"BankAccount",has:["holderName","accountNo","branch"],does:["deposit","withdraw","showBalance"]},player:{n:"🏏 Cricketer",cls:"Cricketer",has:["name","team","role"],does:["bat","bowl","field"]},order:{n:"🍛 Food order",cls:"Order",has:["dish","restaurant","address"],does:["place","track","cancel"]}};function W(){const[s,r]=b.useState("phone"),[a,c]=b.useState({}),i=T[s],l=[...i.has,...i.does].sort(),p=l.every(n=>a[s+n]),u=n=>i.has.includes(n)?"has":"does";return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:Object.entries(T).map(([n,o])=>e.jsx("button",{onClick:()=>r(n),style:f(s===n),children:o.n},n))}),e.jsx("div",{style:{display:"grid",gap:6,gridTemplateColumns:"repeat(auto-fit, minmax(230px, 1fr))"},children:l.map(n=>{const o=a[s+n],j=o?o===u(n)?t.green:t.red:t.border;return e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,border:`1.5px solid ${j}`,borderRadius:10,padding:"6px 10px",background:t.card},children:[e.jsx("span",{style:{flex:1,fontFamily:m,fontSize:14},children:n}),e.jsx("button",{onClick:()=>c({...a,[s+n]:"has"}),style:{...f(o==="has",t.teal),padding:"4px 10px",fontSize:12.5},children:"HAS"}),e.jsx("button",{onClick:()=>c({...a,[s+n]:"does"}),style:{...f(o==="does",t.green),padding:"4px 10px",fontSize:12.5},children:"DOES"})]},n)})}),p?e.jsxs("div",{className:"fh-two",style:{marginTop:12},children:[e.jsx(C,{title:`${i.cls}.java (the shape)`,code:`class ${i.cls} {
${i.has.map(n=>`    String ${n};`).join(`
`)}

${i.does.map(n=>`    void ${n}() {
        // the steps of ${n} go here
    }`).join(`
`)}
}`}),e.jsxs("div",{style:{fontSize:14,color:t.slate,lineHeight:1.65,alignSelf:"center"},children:["What it ",e.jsx("strong",{style:{color:t.teal},children:"HAS"})," becomes ",e.jsx("strong",{children:"fields"})," (variables inside the class).",e.jsx("br",{}),"What it ",e.jsx("strong",{style:{color:t.green},children:"DOES"})," becomes ",e.jsx("strong",{children:"methods"})," (actions, with ",e.jsx("code",{children:"()"}),")."]})]}):e.jsx("div",{style:{fontSize:13,color:t.muted,marginTop:8},children:"Sort all six to see the Java class it turns into."})]})}const D=`#include <stdio.h>

struct Student {
    char name[20];
    char dept[10];
};

/* the action lives OUTSIDE */
void introduce(struct Student s) {
    printf("Hi, I am %s from %s\\n",
           s.name, s.dept);
}

int main() {
    struct Student a = {"Asha", "CSE"};
    introduce(a);
    return 0;
}`,L=`class Student {
    String name;
    String dept;

    // the action lives INSIDE
    void introduce() {
        System.out.println("Hi, I am "
            + name + " from " + dept);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        a.name = "Asha";
        a.dept = "CSE";
        a.introduce();
    }
}`,I=`class Student {
    String name;
    String dept;

    void introduce() {
        System.out.println("Hi, I am " + name + " from " + dept);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        a.name = "Asha";
        a.dept = "CSE";

        Student b = new Student();
        b.name = "Ravi";
        b.dept = "ECE";

        a.introduce();
        b.introduce();
    }
}`,q=`class Student {
    String name;
    String dept;

    void introduce() {
        System.out.println("Hi, I am " + name + " from " + dept);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        a.name = "Asha";
        a.dept = "CSE";

        Student b = new Student();
        b.name = "Ravi";
        b.dept = "ECE";

        b.introduce();
        a.dept = "IT";
        a.introduce();
    }
}`,O=`class Student {
    String name;
    String dept;

    void introduce() {
        System.out.println("Hi, I am " + name + " from " + dept);
    }
}
`,J={two:{id:"two",kind:"type",title:"One class, two students",task:e.jsxs(e.Fragment,{children:["Type this program, then press ▶ Run. One blueprint (",e.jsx("code",{children:"Student"}),"), two objects (",e.jsx("code",{children:"a"})," and ",e.jsx("code",{children:"b"}),")."]}),show:I,typeLines:[1,5,12,13,20],solution:I,hints:["Write class Student first: two fields, then the introduce() method.","Then public class Main with main. Each object needs: Student x = new Student(); and two lines setting its fields.","The + sign joins pieces of text together."],tests:[{expect:`Hi, I am Asha from CSE
Hi, I am Ravi from ECE`}],requires:[{re:/new\s+Student\s*\(\s*\)[\s\S]*new\s+Student\s*\(\s*\)/,msg:"Make two objects, each with new Student()."}]},predict:{id:"predict",kind:"predict",title:"Predict: who changed?",task:e.jsxs(e.Fragment,{children:["Don't run it in your head line by line too fast. ",e.jsx("code",{children:'a.dept = "IT";'})," changes which object? Type exactly what Java prints."]}),code:q,solution:`Hi, I am Ravi from ECE
Hi, I am Asha from IT`,hints:["b introduces first.","Changing a.dept touches only the object a points to. b is a different object."]},fixNew:{id:"fixNew",kind:"fix",title:"Bug: a variable with no object",task:e.jsxs(e.Fragment,{children:["It should print ",e.jsx("code",{children:"Hi, I am Meena from MECH"}),". javac complains about ",e.jsx("code",{children:"m"}),". What is missing?"]}),starter:`${O}
public class Main {
    public static void main(String[] args) {
        Student m;
        m.name = "Meena";
        m.dept = "MECH";
        m.introduce();
    }
}`,solution:`${O}
public class Main {
    public static void main(String[] args) {
        Student m = new Student();
        m.name = "Meena";
        m.dept = "MECH";
        m.introduce();
    }
}`,hints:["Student m; makes a variable (a label on the stack), but no object in the heap.","Only new Student() builds an object. Write: Student m = new Student();"],tests:[{expect:"Hi, I am Meena from MECH"}],requires:[{re:/new\s+Student\s*\(\s*\)/,msg:"Build the object with new Student()."}]},myClass:{id:"myClass",kind:"make",title:"Your own class",task:e.jsxs(e.Fragment,{children:["Pick a real thing: a phone, a movie, a cricket player, a food order. Write a class for it with ",e.jsx("strong",{children:"at least two"})," ",e.jsx("code",{children:"String"})," fields and ",e.jsx("strong",{children:"one method"})," that prints them. In ",e.jsx("code",{children:"main"}),", make ",e.jsx("strong",{children:"two objects"})," with different values and call the method on both."]}),starter:`class Phone {
    // fields here

    // a method here
}

public class Main {
    public static void main(String[] args) {
        // two objects here
    }
}`,solution:`class Phone {
    String brand;
    String owner;

    void show() {
        System.out.println(owner + "'s phone is a " + brand);
    }
}

public class Main {
    public static void main(String[] args) {
        Phone p = new Phone();
        p.brand = "Redmi";
        p.owner = "Priya";

        Phone q = new Phone();
        q.brand = "iPhone";
        q.owner = "Karthik";

        p.show();
        q.show();
    }
}`,hints:["Fields look like: String brand;","A method looks like: void show() { System.out.println(...); }",'In main: Phone p = new Phone(); p.brand = "Redmi"; … then p.show();'],requires:[{re:/\bclass\s+(?!Main\b)[A-Z]\w*\s*\{[\s\S]*String\s+\w+\s*;[\s\S]*String\s+\w+\s*;/,msg:"Your class (not Main) needs at least two String fields, like String brand;"},{re:/void\s+\w+\s*\(\s*\)\s*\{/,msg:"Add a method inside your class, like void show() { … }"},{re:/new\s+([A-Z]\w*)\s*\(\s*\)[\s\S]*new\s+\1\s*\(\s*\)/,msg:"Make two objects of your class with new."}],tests:[{check:s=>{const r=s.replace(/\r/g,"").split(`
`).map(a=>a.trim()).filter(Boolean);return r.length<2?"Call the method on both objects, so at least two lines print.":r[0]===r[1]?"Both lines are the same. Give the two objects different values.":/null/.test(s)?"Something printed null: a field was never given a value.":null}}],success:"Your first blueprint, and two real things built from it."}},w=J,Y=[{label:"The Need",kicker:"WHY OBJECTS?",title:"60 students, 4 details each",blocks:[e.jsx(x,{children:"Your class teacher wants a program that remembers every student's name and department. With only what you know so far, every detail is its own loose variable. Watch what happens as the class grows:"}),e.jsx(F,{}),e.jsxs(y,{children:["Real things come as bundles: a student ",e.jsx("em",{children:"has"})," a name, a dept, a phone. Java lets you describe the bundle once (a ",e.jsx("strong",{children:"class"}),") and make as many as you need (",e.jsx("strong",{children:"objects"}),")."]})]},{label:"Blueprint vs Thing",kicker:"THE BIG IDEA",title:"A class is the plan. An object is the thing.",blocks:[e.jsxs(x,{children:["An architect draws one plan for a flat; the builder builds a hundred flats from it. Every flat has the same rooms, but different families, different curtains. The plan is the ",e.jsx("strong",{children:"class"}),"; each flat is an ",e.jsx("strong",{children:"object"}),". Sort these:"]}),e.jsx(P,{}),e.jsxs(x,{children:["Now build some. Every press of the blue button runs ",e.jsx("code",{children:"new Student()"}),": Java copies the blueprint into the ",e.jsx("strong",{children:"heap"})," (the memory area from Lesson 2.3) and puts a label (a ",e.jsx("strong",{children:"reference"}),") on the stack that points to it."]}),e.jsx($,{}),e.jsxs(y,{children:["One class, many objects. Each object has its own copy of the fields, so changing Asha never changes Ravi. ",e.jsx("code",{children:"new"})," is the word that actually builds one."]})]},{label:"Has & Does",kicker:"PROPERTIES AND ACTIONS",title:"What it has, what it does",blocks:[e.jsxs(x,{children:["Every real object has two kinds of things: what it ",e.jsx("strong",{children:"has"})," (properties) and what it ",e.jsx("strong",{children:"does"})," (actions). Sort each one:"]}),e.jsx(W,{}),e.jsxs(x,{children:["C, which you used last semester, can bundle the ",e.jsx("em",{children:"data"})," in a ",e.jsx("code",{children:"struct"}),", but the actions stay outside as separate functions. A Java class keeps both together:"]}),e.jsxs("div",{className:"fh-two",children:[e.jsx(C,{title:"C: struct + separate function",code:D}),e.jsx(C,{title:"Java: one class",code:L})]}),e.jsxs(B,{color:t.blue,icon:"ℹ️",children:["Remember ",e.jsx("code",{children:"static"})," on main in Lesson 2.1? ",e.jsx("code",{children:"introduce()"})," has no ",e.jsx("code",{children:"static"}),": it belongs to each object, so you call it on one: ",e.jsx("code",{children:"a.introduce()"}),". For now every field is a ",e.jsx("code",{children:"String"}),"; Module 4 brings numbers and the other types."]}),e.jsxs(y,{children:["Properties become ",e.jsx("strong",{children:"fields"}),". Actions become ",e.jsx("strong",{children:"methods"}),". The dot reaches inside one object: ",e.jsx("code",{children:"a.name"}),", ",e.jsx("code",{children:"a.introduce()"}),"."]})]},{label:"Code It",kicker:"HANDS ON",title:"Your first class and objects",blocks:[e.jsxs(x,{children:["Everything from the widgets, in real Java: a class, two objects built with ",e.jsx("code",{children:"new"}),", fields set with the dot, a method called on each."]}),w.two,w.predict,w.fixNew,e.jsx(x,{children:"Your turn, from a blank blueprint:"}),w.myClass,e.jsx(y,{children:"That is the whole idea of object-oriented programming in miniature. Next: the four big ideas (pillars) built on top of it, shown with things you use every day."})]}],U=[{q:"Which is an OBJECT, not a class?",options:["Car","Student","Asha, roll no. 21, CSE-A","BankAccount"],answer:2,explain:"Car, Student and BankAccount describe a kind of thing. Asha is one real student with real values: an object."},{q:"You write class Student { … } but never write new Student(). How many Student objects exist?",options:["0","1","60","As many as there are fields"],answer:0,explain:"A class is only the plan. No new, no object, just like a building plan with no flats built yet."},{q:"A bank account's balance and its withdraw action become, in Java…",options:["Both fields","Both methods","balance → field, withdraw → method","balance → method, withdraw → field"],answer:2,explain:"What it HAS becomes a field; what it DOES becomes a method."},{q:'a and b are two Student objects. After a.dept = "IT"; what is b.dept?',options:['"IT"',"Whatever b.dept was before","null","A compile error"],answer:1,explain:"Each object has its own copy of the fields. Changing a's dept doesn't touch b."}];function Z(s){return e.jsx(M,{...s,unitId:"Unit3_1",crumb:"MODULE 3 › LESSON 3.1",title:"Blueprint vs Thing",sections:Y,quiz:U,next:{title:"Lesson 3.2 — The Four Pillars in Real Life",text:"An ATM that guards your balance, a car that hides its engine, a family of animals that each speak differently. Four big OOP words, all things you already use."}})}export{J as EXERCISES,Z as default};
