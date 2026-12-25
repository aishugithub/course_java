import{j as e,r as p}from"./index-BBA-k3iv.js";import{L as E,P as b,N as w,K as f,b as x}from"./Lesson-D8n16b2K.js";import{T as t,C as d,M as C,t as j}from"./CodeExercise-UW3DOjoI.js";import"./programs-DqY4jRIF.js";const k=(s,r=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?r:t.border}`,background:s?r:t.card,color:s?"#fff":t.slate}),F={fontFamily:d,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"};function I(){const[s,r]=p.useState(!1),[n,l]=p.useState(1e3),[o,a]=p.useState(""),i=()=>{s?a("error: balance has private access in Account. The line doesn't even compile."):(l(-5e3),a("Accepted. The bank now owes nobody anything, and you owe 5000."))};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8},children:[e.jsx("button",{onClick:()=>{r(!1),a("")},style:{...k(!s,t.red),fontFamily:d},children:"int balance;"}),e.jsx("button",{onClick:()=>{r(!0),a(""),l(1e3)},style:{...k(s,t.green),fontFamily:d},children:"private int balance;"})]}),e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"center"},children:[e.jsxs("div",{style:{border:`2px solid ${n<0?t.red:t.purple}`,borderRadius:12,padding:"8px 14px",background:j(n<0?t.red:t.purple,"0C")},children:[e.jsx("div",{style:{fontFamily:C,fontSize:11,color:t.purple},children:"Account (Asha)"}),e.jsxs("div",{style:{fontFamily:d,fontSize:20,fontWeight:700,color:n<0?t.red:t.text},children:["balance = ",n]})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6},children:[e.jsx("span",{style:{fontSize:13,color:t.muted},children:"Some other class, written by someone else:"}),e.jsx("button",{onClick:i,style:{...x(t.red),fontFamily:d},children:"a.balance = -5000;"}),e.jsx("button",{onClick:()=>{l(1e3),a("")},style:x(t.card,t.navy),children:"Reset"})]})]}),o&&e.jsx("div",{style:{fontSize:14,marginTop:8,color:s?t.green:t.red,fontFamily:s?d:"inherit"},children:o})]})}const B=["Same class","Same package","Subclass, other package","Any class, other package"],A=[["private",[1,0,0,0]],["default (no word)",[1,1,0,0]],["protected",[1,1,1,0]],["public",[1,1,1,1]]];function O(){const[s,r]=p.useState({}),[n,l]=p.useState(!1),o=i=>{l(!1),r({...s,[i]:s[i]===1?0:1})},a=A.reduce((i,[,h],y)=>i+h.filter((g,m)=>s[y+"-"+m]===g).length,0);return e.jsxs("div",{style:{margin:"6px 0 10px",overflowX:"auto"},children:[e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginBottom:6},children:"Tap each cell: ✓ = can access, ✗ = can't. Then check."}),e.jsxs("table",{style:{borderCollapse:"collapse",fontSize:13.5,minWidth:520},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{}),B.map(i=>e.jsx("th",{style:{padding:"6px 8px",fontSize:12.5,color:t.slate,border:`1px solid ${t.border}`,background:t.deep},children:i},i))]})}),e.jsx("tbody",{children:A.map(([i,h],y)=>e.jsxs("tr",{children:[e.jsx("td",{style:{padding:"6px 10px",fontFamily:d,fontWeight:700,border:`1px solid ${t.border}`,background:t.card},children:i}),h.map((g,m)=>{const c=y+"-"+m,u=s[c],M=n&&u===g,S=n&&u!==g;return e.jsxs("td",{onClick:()=>o(c),style:{cursor:"pointer",textAlign:"center",fontSize:18,padding:6,border:`1px solid ${t.border}`,background:M?j(t.green,"1A"):S?j(t.red,"1A"):t.card,color:u===1?t.green:u===0?t.red:t.muted},children:[u===1?"✓":u===0?"✗":"?",S&&e.jsxs("span",{style:{fontSize:11,display:"block",color:t.red},children:["should be ",g?"✓":"✗"]})]},m)})]},i))})]}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:8,alignItems:"center"},children:[e.jsx("button",{onClick:()=>l(!0),style:x(),children:"Check"}),e.jsx("button",{onClick:()=>{r({}),l(!1)},style:x(t.card,t.navy),children:"Clear"}),n&&e.jsxs("span",{style:{fontSize:14,color:a===16?t.green:t.slate},children:[a," / 16 right",a===16&&" ✓ exam-ready"]})]})]})}function z(){const[s,r]=p.useState(1e3),[n,l]=p.useState(300),[o,a]=p.useState([]),[i,h]=p.useState(null),y=()=>{n>0&&n<=s?(r(s-n),h("ok"),a([`withdraw(${n}) → true`,...o].slice(0,5))):(h("no"),a([`withdraw(${n}) → false (refused)`,...o].slice(0,5)))},g=()=>{n>0?(r(s+n),a([`deposit(${n}) ✓`,...o].slice(0,5))):a([`deposit(${n}) ignored`,...o].slice(0,5)),h(null)},m=c=>({background:i===c?j(c==="ok"?t.green:t.red,"2A"):"transparent",borderRadius:4});return e.jsxs("div",{style:{margin:"6px 0 10px",display:"flex",gap:14,flexWrap:"wrap"},children:[e.jsxs("div",{style:{...F,flex:"1 1 300px",margin:0,whiteSpace:"normal"},children:[e.jsx("div",{style:{whiteSpace:"pre"},children:`private int balance;

public int getBalance() {
    return balance;
}

public boolean withdraw(int amount) {`}),e.jsx("div",{style:{whiteSpace:"pre",...m("ok")},children:`    if (amount > 0 && amount <= balance) {
        balance = balance - amount;
        return true;
    }`}),e.jsx("div",{style:{whiteSpace:"pre",...m("no")},children:"    return false;"}),e.jsx("div",{children:"}"})]}),e.jsxs("div",{style:{flex:"1 1 220px"},children:[e.jsx("div",{style:{fontFamily:C,fontSize:11,color:t.bronze},children:"getBalance()"}),e.jsx("div",{style:{fontFamily:d,fontSize:24,fontWeight:700},children:s}),e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",margin:"8px 0",flexWrap:"wrap"},children:[e.jsx("span",{style:{fontSize:13},children:"amount"}),[300,800,5e3,-200].map(c=>e.jsx("button",{onClick:()=>l(c),style:{...k(n===c,t.amber),fontFamily:d},children:c},c))]}),e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{onClick:y,style:x(),children:"withdraw"}),e.jsx("button",{onClick:g,style:x(t.green),children:"deposit"}),e.jsx("button",{onClick:()=>{r(1e3),a([]),h(null)},style:x(t.card,t.navy),children:"Reset"})]}),e.jsx("div",{style:{fontFamily:d,fontSize:12.5,color:t.slate,marginTop:8},children:o.map((c,u)=>e.jsx("div",{children:c},u))})]})]})}const L=[["int balance","private","Data: only the class's own methods may change it."],["int pin","private","Never let outsiders read or write a PIN."],["void deposit(int amt)","public","A service the outside world needs."],["int getBalance()","public","A read-only window onto the private field."],["boolean pinMatches(int p)","private","A helper only withdraw() uses. Outsiders don't need it."]];function N(){const[s,r]=p.useState({});return e.jsx("div",{style:{margin:"6px 0 10px",display:"grid",gap:6},children:L.map(([n,l,o],a)=>e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${s[a]?s[a]===l?t.green:t.red:t.border}`,borderRadius:10,padding:"6px 10px",background:t.card},children:[e.jsx("span",{style:{flex:"1 1 200px",fontFamily:d,fontSize:14},children:n}),["private","public"].map(i=>e.jsx("button",{onClick:()=>r({...s,[a]:i}),style:{...k(s[a]===i,i==="private"?t.purple:t.blue),fontFamily:d},children:i},i)),s[a]&&e.jsxs("div",{style:{flexBasis:"100%",fontSize:13,color:s[a]===l?t.green:t.red},children:[s[a]===l?"✓ ":`✗ It should be ${l}. `,o]})]},n))})}const T=`class Account {
    private int balance;

    public void deposit(int amount) {
        if (amount > 0) {
            balance = balance + amount;
        }
    }

    public int getBalance() {
        return balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        a.deposit(500);
        a.deposit(-200);
        System.out.println("Balance: " + a.getBalance());
    }
}`,P=`class Thermostat {
    private int temp = 24;

    public void setTemp(int t) {
        if (t >= 16 && t <= 30) {
            temp = t;
        }
    }

    public int getTemp() {
        return temp;
    }
}

public class Main {
    public static void main(String[] args) {
        Thermostat th = new Thermostat();
        th.setTemp(10);
        System.out.println(th.getTemp());
        th.setTemp(18);
        System.out.println(th.getTemp());
        th.setTemp(45);
        System.out.println(th.getTemp());
    }
}`,W={account:{id:"account",kind:"type",title:"A guarded balance",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," keep a bank balance safe: deposits of a negative amount are refused, and the balance can only be read through a method. The field is ",e.jsx("code",{children:"private"}),"; the only ways in are ",e.jsx("code",{children:"deposit"})," (which refuses negatives) and ",e.jsx("code",{children:"getBalance"}),"."]}),show:T,typeLines:[2,5,10,11,22],solution:T,hints:["private int balance;","if (amount > 0) {","public int getBalance() {  then  return balance;"],tests:[{expect:"Balance: 500"}],requires:[{re:/private\s+int\s+balance/,msg:"Make the field private."}]},thermo:{id:"thermo",kind:"predict",title:"Predict: the setter says no",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a thermostat starts at 24 and only accepts 16 to 30 degrees. ",e.jsx("code",{children:"main"})," asks for 10, then 18, then 45, and prints the temperature after each. What are the three lines?"]}),code:P,solution:`24
18
18`,hints:["10 is refused, so temp stays 24.","18 is accepted. 45 is refused, so it stays 18."]},fixGet:{id:"fixGet",kind:"fix",title:"Bug: reaching into private fields",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," print a student's name and mark from a class whose fields are private. It should print ",e.jsx("code",{children:"Kavya scored 88"}),", without making the fields public. Add what's missing and use getters."]}),starter:`class Student {
    private String name;
    private int marks;

    public Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }

    public String getName() {
        return name;
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Kavya", 88);
        System.out.println(s.name + " scored " + s.marks);
    }
}`,solution:`class Student {
    private String name;
    private int marks;

    public Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }

    public String getName() {
        return name;
    }

    public int getMarks() {
        return marks;
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Kavya", 88);
        System.out.println(s.getName() + " scored " + s.getMarks());
    }
}`,hints:["'The field Student.name is not visible': Main can't touch private fields.","Add public int getMarks() { return marks; }","In main use s.getName() and s.getMarks()."],tests:[{expect:"Kavya scored 88"}],requires:[{re:/int\s+getMarks\s*\(\s*\)/,msg:"Add a getter: public int getMarks()."},{re:/private\s+int\s+marks/,msg:"Keep marks private."},{re:/private\s+String\s+name/,msg:"Keep name private."}]},player:{id:"player",kind:"make",title:"Make: a setter that checks",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," keep a player's age sensible: only ages 10 to 60 may be stored. Write ",e.jsx("code",{children:"setAge(int a)"})," and ",e.jsx("code",{children:"getAge()"})," for ",e.jsx("code",{children:"Player"}),". Ages 10 to 60 are accepted; anything else prints ",e.jsx("code",{children:"Invalid age: "})," and the value, and leaves age unchanged. Expected output: ",e.jsx("code",{children:"Invalid age: 5"})," then ",e.jsx("code",{children:"Age: 25"}),"."]}),starter:`class Player {
    private int age;

    // setAge and getAge
}

public class Main {
    public static void main(String[] args) {
        Player p = new Player();
        p.setAge(25);
        p.setAge(5);
        System.out.println("Age: " + p.getAge());
    }
}`,solution:`class Player {
    private int age;

    public void setAge(int a) {
        if (a >= 10 && a <= 60) {
            age = a;
        } else {
            System.out.println("Invalid age: " + a);
        }
    }

    public int getAge() {
        return age;
    }
}

public class Main {
    public static void main(String[] args) {
        Player p = new Player();
        p.setAge(25);
        p.setAge(5);
        System.out.println("Age: " + p.getAge());
    }
}`,hints:["public void setAge(int a) { if (a >= 10 && a <= 60) … else … }",'In the else: System.out.println("Invalid age: " + a);',"public int getAge() { return age; }"],tests:[{expect:`Invalid age: 5
Age: 25`}],requires:[{re:/private\s+int\s+age/,msg:"Keep age private."},{re:/void\s+setAge\s*\(\s*int/,msg:"Write void setAge(int a)."},{re:/int\s+getAge\s*\(\s*\)/,msg:"Write int getAge()."}]}},v=W,R=[{label:"The Need",kicker:"WHY HIDE DATA?",title:"Anyone can write balance = -5000",blocks:[e.jsxs(b,{children:["Your ",e.jsx("code",{children:"Account"})," from Lesson 8.3 has a perfect constructor. But any other class can still change its fields directly. Try it:"]}),e.jsx(I,{}),e.jsxs(w,{color:t.orange,icon:"🔁",children:["C vs Java: every member of a C ",e.jsx("code",{children:"struct"})," is open to the whole program. Java lets the class decide, field by field, who may touch what."]}),e.jsxs(f,{children:["An ",e.jsx("strong",{children:"access specifier"})," (",e.jsx("code",{children:"private"}),", ",e.jsx("code",{children:"public"}),", …) in front of a field or method says who may use it."]})]},{label:"Four Levels",kicker:"PRIVATE · DEFAULT · PROTECTED · PUBLIC",title:"Who can see what",blocks:[e.jsxs(b,{children:["A ",e.jsx("strong",{children:"package"})," is a folder of related classes (like ",e.jsx("code",{children:"java.util"}),"). A ",e.jsx("strong",{children:"subclass"})," is a child class (Module 9). From tightest to widest:"]}),e.jsx(O,{}),e.jsxs(w,{color:t.purple,icon:"🏠",children:["House analogy. ",e.jsx("strong",{children:"private"}),": your diary, only you. ",e.jsx("strong",{children:"default"}),": things in the house, the whole family (package). ",e.jsx("strong",{children:"protected"}),": the family plus your children who moved out (subclasses elsewhere). ",e.jsx("strong",{children:"public"}),": the notice on the gate, anyone."]}),e.jsx(f,{children:"Each step down the table opens one more column: private → default → protected → public."})]},{label:"Get & Set",kicker:"THE CONTROLLED DOOR",title:"Getters and setters",blocks:[e.jsxs(b,{children:["Make the field ",e.jsx("code",{children:"private"}),", then offer ",e.jsx("code",{children:"public"})," methods that check every request. Try withdrawing too much, or a negative amount:"]}),e.jsx(z,{}),e.jsxs(f,{children:["Getter: ",e.jsx("code",{children:"getX()"})," returns the field. Setter or action method: checks the value first, then changes the field."]})]},{label:"Encapsulation",kicker:"PILLAR 1, IN CODE",title:"Private data, public services",blocks:[e.jsx(b,{children:"This is the encapsulation pillar from Lesson 3.2, now in real code. Decide for each member of a bank account:"}),e.jsx(N,{}),e.jsxs(f,{children:[e.jsx("strong",{children:"Encapsulation"})," = bundle the data and its methods in one class, make the data private, and allow changes only through checked public methods."]})]},{label:"Code It",kicker:"HANDS ON",title:"Lock it, then open a door",blocks:[e.jsx(b,{children:"Private fields, getters, and setters that say no."}),v.account,v.thermo,v.fixGet,v.player,e.jsxs(f,{children:["Every method so far needs an object: ",e.jsx("code",{children:"a.deposit(…)"}),". But ",e.jsx("code",{children:"Math.sqrt(16)"})," doesn't. Lesson 8.5: static methods, and factory methods that build objects for you."]})]}],q=[{q:"Which access specifier allows use only inside the same class?",options:["public","protected","default","private"],answer:3,explain:"private is the tightest: only the class's own code."},{q:"A field has no access specifier written. Who can use it?",options:["Only the class","Classes in the same package","Everyone","Only subclasses"],answer:1,explain:"No word means default (package-private): the same package only."},{q:"Why make balance private and give withdraw() a check?",options:["To make the program faster","So every change goes through code that can refuse bad values","Because Java requires it","To save memory"],answer:1,explain:"That's encapsulation: the class protects its own data."},{q:"Main writes s.marks where marks is private in Student. What happens?",options:["It prints 0","Compile error: marks is not visible","Run-time exception","It works if Main is public"],answer:1,explain:"Access is checked by the compiler. Use a getter like s.getMarks()."}];function H(s){return e.jsx(E,{...s,unitId:"Unit8_4",crumb:"MODULE 8 › LESSON 8.4",title:"Lock the Fields: Access Specifiers",sections:R,quiz:q,next:{title:"Lesson 8.5 — No Object Needed: Static and Factory Methods",text:"Math.sqrt without a Math object, a counter every student shares, and methods that build objects with a name that says what you get."}})}export{W as EXERCISES,H as default};
