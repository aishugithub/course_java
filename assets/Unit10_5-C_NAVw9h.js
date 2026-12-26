import{j as e,r as x}from"./index-muF8u6X1.js";import{L as S,P as d,K as h,N as b,b as k}from"./Lesson-PmfRnOP-.js";import{T as t,C as l,M as m,t as g}from"./CodeExercise-D0OuKm7k.js";import"./programs-BUd-P_wI.js";const p=(n,a=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?a:t.border}`,background:n?a:t.card,color:n?"#fff":t.slate}),y={fontFamily:l,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},E=n=>({background:t.termBg,color:n?t.termErr:t.termText,fontFamily:l,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"});function A(){const[n,a]=x.useState(-5),[o,i]=x.useState("silent"),s=n<0||n>120,r=o==="silent"?`void setAge(int a) {
    if (a < 0 || a > 120) {
        System.out.println("Invalid age");
        return;
    }
    age = a;
}`:`void setAge(int a) {
    if (a < 0 || a > 120) {
        throw new IllegalArgumentException("Age must be 0 to 120");
    }
    age = a;
}`,c=s?o==="silent"?`Invalid age
Ticket booked for age 0`:'Exception in thread "main" java.lang.IllegalArgumentException: Age must be 0 to 120':`Saved: ${n}
Ticket booked for age ${n}`;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>i("silent"),style:p(o==="silent",t.orange),children:"Print and return (Lesson 8.4)"}),e.jsx("button",{onClick:()=>i("throw"),style:p(o==="throw",t.green),children:"throw"})]}),e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsx("div",{style:{...y,flex:"1 1 320px"},children:r}),e.jsxs("div",{style:{flex:"1 1 240px",marginTop:8},children:[e.jsxs("div",{style:{fontFamily:l,fontSize:13},children:["p.setAge(",n,"); book(p);"]}),e.jsx("input",{type:"range",min:-10,max:130,value:n,onChange:v=>a(+v.target.value),style:{width:"100%",accentColor:t.blue}}),e.jsx("div",{style:E(s&&o==="throw"),children:c})]})]}),e.jsx("div",{style:{fontSize:14,color:s?o==="silent"?t.orange:t.green:t.slate},children:s?o==="silent"?"The setter complained, but the caller never knew. It booked a ticket for age 0 anyway. The error was printed and forgotten.":"The bad value stops the caller in its tracks. The caller can't ignore it; it must catch it or crash.":"A sensible age: both versions behave the same. Drag below 0 or above 120."})]})}const w=[{stack:["main"],at:"main",out:[],say:"main calls a.withdraw(900) inside a try."},{stack:["main","withdraw(900)"],at:"withdraw",out:[],say:"withdraw checks: 900 > balance 500."},{stack:["main","withdraw(900)"],at:"throw",out:[],say:'throw new LowBalanceException("Only 500 left"). An exception object is made on the heap and thrown.'},{stack:["main"],at:"pop",out:[],say:"withdraw has no catch, so its frame is thrown away. The rest of withdraw (balance = balance - amount) never runs."},{stack:["main"],at:"catch",out:["Refused: Only 500 left"],say:`main's try has a matching catch. It runs, with e.getMessage() = "Only 500 left". The balance is still 500.`}];function T(){const[n,a]=x.useState(0),o=w[n],i=n===w.length-1,s=n>=2;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"flex-end"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column-reverse",gap:4,minWidth:190},children:[e.jsx("div",{style:{fontFamily:m,fontSize:10.5,color:t.muted,order:-1},children:"call stack (top = running)"}),o.stack.map((r,c)=>e.jsxs("div",{style:{border:`2px solid ${c===o.stack.length-1?o.at==="throw"?t.red:t.blue:t.border}`,background:c===o.stack.length-1?g(o.at==="throw"?t.red:t.blue,"10"):t.card,borderRadius:8,padding:"4px 10px",fontFamily:l,fontSize:13},children:[r,o.at==="catch"&&r==="main"&&e.jsx("span",{style:{color:t.green},children:" ◀ catch"})]},r))]}),s&&e.jsxs("div",{style:{border:`2px solid ${t.red}`,borderRadius:10,padding:8,background:g(t.red,"08"),minWidth:190},children:[e.jsx("div",{style:{fontFamily:m,fontSize:11,color:t.red},children:"heap: exception object"}),e.jsx("div",{style:{fontFamily:l,fontSize:13},children:"LowBalanceException"}),e.jsx("div",{style:{fontFamily:l,fontSize:13},children:'message = "Only 500 left"'})]}),e.jsx("div",{style:{...E(!1),minWidth:190,minHeight:40},children:o.out.length?o.out.join(`
`):e.jsx("span",{style:{opacity:.5},children:"(no output yet)"})})]}),e.jsx("div",{style:{fontSize:14,color:t.slate,margin:"8px 0"},children:o.say}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>a(Math.max(0,n-1)),style:k(t.card,t.navy),children:"◀ Back"}),e.jsx("button",{disabled:i,onClick:()=>a(n+1),style:k(i?t.muted:t.navy,"#fff",i),children:"Step ▶"}),e.jsxs("span",{style:{fontFamily:m,fontSize:12,color:t.muted,alignSelf:"center"},children:[n+1," / ",w.length]})]})]})}const I=[["ArithmeticException","u","A bug in your logic: check the divisor first."],["IOException","c","A disk or network can fail however good your code is."],["NullPointerException","u","A bug: you forgot to create the object."],["FileNotFoundException","c","The file may simply not be there. Plan for it."],["ArrayIndexOutOfBoundsException","u","A bug: your loop went one box too far."],["InterruptedException","c","Another thread can wake you early (Module 11)."],["NumberFormatException","u","A RuntimeException child, so unchecked, even though users cause it."],["LowBalanceException extends Exception","c","Extends Exception (not RuntimeException), so it's checked."]];function M(){const[n,a]=x.useState({});return e.jsx("div",{style:{margin:"6px 0 10px",display:"grid",gap:6},children:I.map(([o,i,s])=>{const r=n[o],c=r===i;return e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${r?c?t.green:t.red:t.border}`,borderRadius:10,padding:"6px 10px",background:c?g(t.green,"08"):t.card},children:[e.jsx("span",{style:{flex:"1 1 240px",fontFamily:l,fontSize:13.5},children:o}),c?e.jsxs("span",{style:{fontSize:13,color:t.green},children:["✓ ",e.jsx("strong",{children:i==="c"?"Checked":"Unchecked"}),": ",s]}):e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:()=>a({...n,[o]:"c"}),style:p(!1,t.purple),children:"Checked"}),e.jsx("button",{onClick:()=>a({...n,[o]:"u"}),style:p(!1,t.red),children:"Unchecked"}),r&&e.jsx("span",{style:{fontSize:12.5,color:t.red},children:"Look at its family tree (Lesson 10.4)"})]})]},o)})})}function C(){const[n,a]=x.useState("throw"),i={throw:{where:"Inside a method body",what:"One exception OBJECT",when:"Actually throws it, now",ex:'throw new LowBalanceException("Only 500 left");'},throws:{where:"In the method header",what:"One or more exception CLASS names",when:"Warns callers it MIGHT throw",ex:"void withdraw(int amt) throws LowBalanceException {"}}[n];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6},children:["throw","throws"].map(s=>e.jsx("button",{onClick:()=>a(s),style:{...p(n===s,s==="throw"?t.red:t.purple),fontFamily:l},children:s},s))}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"110px 1fr",gap:"4px 10px",margin:"10px 0",fontSize:14},children:[e.jsx("span",{style:{color:t.muted},children:"Where"}),e.jsx("span",{children:i.where}),e.jsx("span",{style:{color:t.muted},children:"Followed by"}),e.jsx("span",{children:i.what}),e.jsx("span",{style:{color:t.muted},children:"Does"}),e.jsx("span",{children:i.when})]}),e.jsx("div",{style:{...y,borderLeft:`4px solid ${n==="throw"?t.red:t.purple}`},children:i.ex})]})}const f=`class LowBalanceException extends Exception {
    LowBalanceException(String msg) {
        super(msg);
    }
}

class Account {
    int balance = 500;

    void withdraw(int amount) throws LowBalanceException {
        if (amount > balance) {
            throw new LowBalanceException("Only " + balance + " left");
        }
        balance = balance - amount;
        System.out.println("Withdrew " + amount);
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        try {
            a.withdraw(200);
            a.withdraw(400);
        } catch (LowBalanceException e) {
            System.out.println("Refused: " + e.getMessage());
        }
    }
}`,L=`public class Main {
    static void inner() {
        System.out.println("inner start");
        int zero = 0;
        int x = 10 / zero;
        System.out.println("inner end");
    }

    static void outer() {
        System.out.println("outer start");
        inner();
        System.out.println("outer end");
    }

    public static void main(String[] args) {
        try {
            outer();
        } catch (ArithmeticException e) {
            System.out.println("caught in main");
        }
        System.out.println("done");
    }
}`,j=`class Result {
    int marks;

    void setMarks(int m) {
        // if m is below 0 or above 100, throw an IllegalArgumentException
        // with the message "Marks must be 0 to 100"
        marks = m;
    }
}

public class Main {
    public static void main(String[] args) {
        Result r = new Result();
        int[] tries = { 85, 120, -4, 60 };
        for (int t : tries) {
            try {
                r.setMarks(t);
                System.out.println("Saved " + t);
            } catch (IllegalArgumentException e) {
                System.out.println(t + ": " + e.getMessage());
            }
        }
    }
}`,O={bankTyped:{id:"bankTyped",kind:"type",title:"Your own exception, thrown and caught",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," refuse a withdrawal larger than the balance by throwing your own exception, ",e.jsx("code",{children:"LowBalanceException"}),", and catch it in ",e.jsx("code",{children:"main"}),". Type the new exception class's header, the ",e.jsx("code",{children:"throws"})," header, the ",e.jsx("code",{children:"throw"}),", the ",e.jsx("code",{children:"catch"}),", and the ",e.jsx("code",{children:"Main"})," class header."]}),show:f,typeLines:[1,10,12,19,25],solution:f,hints:["class LowBalanceException extends Exception {","void withdraw(int amount) throws LowBalanceException {",'throw new LowBalanceException("Only " + balance + " left");',"public class Main {","} catch (LowBalanceException e) {"],tests:[{expect:`Withdrew 200
Refused: Only 300 left`}],requires:[{re:/extends\s+Exception/,msg:"Your exception class should extend Exception."},{re:/throw\s+new\s+LowBalanceException/,msg:"Throw it with throw new LowBalanceException(...)"}]},unwind:{id:"unwind",kind:"predict",title:"Predict: who catches it?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"main"})," calls ",e.jsx("code",{children:"outer()"}),", which calls ",e.jsx("code",{children:"inner()"}),", which divides by zero. Only ",e.jsx("code",{children:"main"})," has a catch. Which lines print, and which are skipped?"]}),code:L,solution:`outer start
inner start
caught in main
done`,hints:["inner has no catch, outer has no catch: both frames are thrown away.",'So "inner end" and "outer end" never print.']},fixVote:{id:"fixVote",kind:"fix",title:"Bug: the unannounced exception",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," check whether a person may vote (18 or older), and throw an ",e.jsx("code",{children:"AgeException"})," for someone younger. It should print ",e.jsx("code",{children:"Can vote"})," then ",e.jsx("code",{children:"Too young to vote"}),". Java says the exception is unhandled inside ",e.jsx("code",{children:"check"}),". Announce it in the header."]}),starter:`class AgeException extends Exception {
    AgeException(String msg) {
        super(msg);
    }
}

public class Main {
    static void check(int age) {
        if (age < 18) {
            throw new AgeException("Too young to vote");
        }
        System.out.println("Can vote");
    }

    public static void main(String[] args) {
        try {
            check(20);
            check(15);
        } catch (AgeException e) {
            System.out.println(e.getMessage());
        }
    }
}`,solution:`class AgeException extends Exception {
    AgeException(String msg) {
        super(msg);
    }
}

public class Main {
    static void check(int age) throws AgeException {
        if (age < 18) {
            throw new AgeException("Too young to vote");
        }
        System.out.println("Can vote");
    }

    public static void main(String[] args) {
        try {
            check(20);
            check(15);
        } catch (AgeException e) {
            System.out.println(e.getMessage());
        }
    }
}`,hints:["AgeException extends Exception, so it's CHECKED: catch it or declare it.","main already catches it, so declare it on check: static void check(int age) throws AgeException {"],tests:[{expect:`Can vote
Too young to vote`}],requires:[{re:/throws\s+AgeException/,msg:"Add throws AgeException to check's header."}]},marks:{id:"marks",kind:"make",title:"Make: marks that refuse nonsense",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," save a student's marks only when they are 0 to 100, and refuse anything else with an exception. Make ",e.jsx("code",{children:"setMarks"})," throw an ",e.jsx("code",{children:"IllegalArgumentException"})," with the message ",e.jsx("code",{children:"Marks must be 0 to 100"})," for a bad value. Expected: ",e.jsx("code",{children:"Saved 85"}),", ",e.jsx("code",{children:"120: Marks must be 0 to 100"}),", ",e.jsx("code",{children:"-4: Marks must be 0 to 100"}),", ",e.jsx("code",{children:"Saved 60"}),"."]}),starter:j,solution:j.replace(`        // if m is below 0 or above 100, throw an IllegalArgumentException
        // with the message "Marks must be 0 to 100"
`,`        if (m < 0 || m > 100) {
            throw new IllegalArgumentException("Marks must be 0 to 100");
        }
`),hints:["if (m < 0 || m > 100) {",'throw new IllegalArgumentException("Marks must be 0 to 100");',"IllegalArgumentException is unchecked, so no throws is needed in the header."],tests:[{expect:`Saved 85
120: Marks must be 0 to 100
-4: Marks must be 0 to 100
Saved 60`}],requires:[{re:/throw\s+new\s+IllegalArgumentException/,msg:'Use throw new IllegalArgumentException("Marks must be 0 to 100");'}]}},u=O,B=[{label:"The Need",kicker:"WHY throw?",title:"An error the caller can't ignore",blocks:[e.jsxs(d,{children:["In Lesson 8.4 a setter refused bad values by printing a message. Drag the age and compare that with ",e.jsx("code",{children:"throw"}),":"]}),e.jsx(A,{}),e.jsxs(h,{children:[e.jsx("code",{children:'throw new SomeException("message");'})," stops the method at once and hands the problem to whoever called it."]})]},{label:"Your Own",kicker:"CUSTOM EXCEPTIONS",title:"Invent a new kind of problem",blocks:[e.jsxs(d,{children:['Java has no "low balance" exception, so make one: a class that ',e.jsx("code",{children:"extends Exception"}),". Then follow it from the ",e.jsx("code",{children:"throw"})," up the call stack to the ",e.jsx("code",{children:"catch"}),":"]}),e.jsx("div",{style:{...y},children:`class LowBalanceException extends Exception {
    LowBalanceException(String msg) {
        super(msg);          // Exception stores the message (Lesson 9.2)
    }
}`}),e.jsx(T,{}),e.jsx(b,{color:t.blue,icon:"🎈",children:"A thrown exception rises like a balloon through the call stack. Each method without a matching catch is left immediately, until one catches it. If even main doesn't, the program ends with the red trace you saw in Lesson 10.4."}),e.jsxs(h,{children:["A custom exception is a normal class extending ",e.jsx("code",{children:"Exception"}),". Its name says exactly what went wrong."]})]},{label:"Checked?",kicker:"CHECKED vs UNCHECKED",title:"Which ones must you deal with?",blocks:[e.jsxs(d,{children:[e.jsx("strong",{children:"Checked"})," exceptions (children of ",e.jsx("code",{children:"Exception"})," but not ",e.jsx("code",{children:"RuntimeException"}),") are problems outside your control. The compiler insists you ",e.jsx("em",{children:"catch"})," them or ",e.jsx("em",{children:"declare"})," them with ",e.jsx("code",{children:"throws"}),". ",e.jsx("strong",{children:"Unchecked"})," ones (",e.jsx("code",{children:"RuntimeException"})," and its children) are usually bugs; the compiler leaves them to you. Sort them:"]}),e.jsx(M,{}),e.jsx(h,{children:'Checked: "handle or declare", enforced at compile time. Unchecked: fix the bug, or catch it if you choose.'})]},{label:"throw vs throws",kicker:"COMPARE",title:"One letter, two jobs",blocks:[e.jsx(d,{children:"They look alike but sit in different places. Switch between them:"}),e.jsx(C,{}),e.jsxs(b,{color:t.purple,icon:"📢",children:[e.jsx("code",{children:"throws"}),' is the warning sign on the gate ("this method may throw LowBalanceException"); ',e.jsx("code",{children:"throw"})," is the moment it actually happens."]}),e.jsx(h,{children:"throw + object, inside the body. throws + class names, in the header."})]},{label:"Code It",kicker:"HANDS ON",title:"Throw, declare, catch",blocks:[e.jsxs(d,{children:["Type a bank with its own exception, predict how far an exception travels, fix a missing ",e.jsx("code",{children:"throws"}),", then make a setter that throws."]}),u.bankTyped,u.unwind,u.fixVote,u.marks,e.jsx(h,{children:"Overriding, overloading, throwing, catching: Lesson 10.6 puts them all in one cinema ticket counter."})]}],R=[{q:"Which line THROWS an exception?",options:["void f() throws IOException",'throw new IOException("disk");',"catch (IOException e)","import java.io.IOException;"],answer:1,explain:"throw + an exception object actually throws. throws in a header only declares."},{q:"class MyEx extends Exception { }. MyEx is…",options:["Unchecked","Checked","An Error","Not an exception"],answer:1,explain:"It extends Exception but not RuntimeException, so the compiler checks it."},{q:"A method throws a checked exception and doesn't catch it. What must it have?",options:["A finally block","throws in its header","A static modifier","Nothing"],answer:1,explain:"Handle or declare: without a catch, it must declare throws."},{q:"inner() throws; outer() called inner(); main called outer() inside try-catch. Which method's remaining lines still run?",options:["inner's","outer's","main's (after the catch)","None"],answer:2,explain:"inner and outer are abandoned as the exception rises; main catches and continues."}];function U(n){return e.jsx(S,{...n,unitId:"Unit10_5",crumb:"MODULE 10 › LESSON 10.5",title:"throw, throws and Your Own Exceptions",sections:B,quiz:R,next:{title:"Lesson 10.6 — Capstone: The Ticket Counter",text:"Adult, student and child tickets that price themselves, overloaded book() calls, and a SoldOutException when the hall is full."}})}export{O as EXERCISES,U as default};
