import{j as e,r as T}from"./index-Np51j4lV.js";import{L as y,P as d,K as h,N as E,b as w}from"./Lesson-BRZbfFH9.js";import{T as t,C as I,M as A,t as j}from"./CodeExercise-CSH4zE9m.js";import"./programs-CtvFalFC.js";const u=(s,n=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?n:t.border}`,background:s?n:t.card,color:s?"#fff":t.slate}),N={fontFamily:I,fontVariantLigatures:"none",fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},b=s=>({background:t.termBg,color:s?t.termErr:t.termText,fontFamily:I,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"}),o={NEW:{col:t.muted,java:"NEW",d:"The Thread object exists; start() not called yet."},READY:{col:t.blue,java:"RUNNABLE",d:"Started and waiting for the scheduler to give it the CPU."},RUNNING:{col:t.green,java:"RUNNABLE",d:"Running its run() method on the CPU right now."},BLOCKED:{col:t.red,java:"BLOCKED",d:"Wants a lock (a synchronized method) that another thread holds."},WAITING:{col:t.orange,java:"WAITING",d:"Waiting with no time limit: for another thread to end (join), or for notify()."},TIMED:{col:t.yellow,java:"TIMED_WAITING",d:"Waiting for a set time: sleep(ms) or join(ms)."},TERMINATED:{col:t.navy,java:"TERMINATED",d:"run() has returned (or thrown). The thread is dead and cannot be started again."}},S=[{from:"NEW",to:"READY",e:"t.start()"},{from:"READY",to:"RUNNING",e:"scheduler picks it"},{from:"RUNNING",to:"READY",e:"time slice ends / Thread.yield()"},{from:"RUNNING",to:"TIMED",e:"Thread.sleep(500)"},{from:"TIMED",to:"READY",e:"500 ms are up"},{from:"RUNNING",to:"WAITING",e:"other.join()"},{from:"WAITING",to:"READY",e:"the other thread ends"},{from:"RUNNING",to:"BLOCKED",e:"calls a synchronized method someone else is in"},{from:"BLOCKED",to:"READY",e:"the lock is free"},{from:"RUNNING",to:"TERMINATED",e:"run() returns"}],R=[["NEW","READY","RUNNING","TERMINATED"],["","BLOCKED","WAITING","TIMED"]];function W(){const[s,n]=T.useState("NEW"),[r,a]=T.useState(["NEW"]),l=i=>{n(i.to),a(c=>[...c,i.to].slice(-9))},f=()=>{n("NEW"),a(["NEW"])};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, minmax(0, 1fr))",gap:8},children:R.flat().map((i,c)=>i?e.jsxs("div",{style:{border:`2px solid ${o[i].col}`,borderRadius:10,padding:"8px 6px",textAlign:"center",background:s===i?j(o[i].col,"30"):t.card,transform:s===i?"scale(1.04)":"none",transition:"all .25s"},children:[e.jsxs("div",{style:{fontWeight:700,fontSize:13.5,color:o[i].col},children:[s===i?"🧵 ":"",i==="TIMED"?"TIMED WAITING":i]}),e.jsxs("div",{style:{fontFamily:A,fontSize:9.5,color:t.muted},children:["getState(): ",o[i].java]})]},i):e.jsx("div",{},c))}),e.jsxs("div",{style:{fontSize:14,color:t.slate,margin:"10px 0 6px"},children:[e.jsxs("strong",{children:[s,":"]})," ",o[s].d]}),e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[S.filter(i=>i.from===s).map(i=>e.jsxs("button",{onClick:()=>l(i),style:u(!1,o[i.to].col),children:[i.e," ▶"]},i.e)),s==="TERMINATED"&&e.jsx("button",{onClick:()=>a(i=>[...i,"start() again: IllegalThreadStateException"]),style:u(!1,t.red),children:"t.start() again ▶"}),e.jsx("button",{onClick:f,style:w(t.card,t.navy),children:"↺ new thread"})]}),e.jsx("div",{style:{...b(!1),marginTop:8},children:r.join("  ▶  ")})]})}const m=[{k:"sleep",code:"Thread.sleep(500);",state:"TIMED_WAITING",wake:"The clock: after 500 ms it is ready again, whatever other threads do.",life:"The milk boils: you wait exactly 5 minutes."},{k:"join",code:"other.join();",state:"WAITING",wake:"The other thread finishing its run().",life:"You wait at the gate until your friend comes out, however long it takes."},{k:"lock",code:"account.deposit(100);   // synchronized, someone else inside",state:"BLOCKED",wake:"The thread inside leaving the synchronized method.",life:"One ATM cabin, someone inside: you wait at the door (Lesson 11.4)."}];function v(){const[s,n]=T.useState(0),r=m[s];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:m.map((a,l)=>e.jsx("button",{onClick:()=>n(l),style:u(s===l,t.orange),children:a.k},a.k))}),e.jsx("div",{style:N,children:r.code}),e.jsxs("div",{style:{fontSize:14,color:t.slate},children:["State: ",e.jsx("code",{children:r.state}),". Woken by: ",r.wake,e.jsx("br",{}),"🌍 ",r.life]})]})}const g=`class Nap implements Runnable {
    public void run() {
        try {
            Thread.sleep(200);
        } catch (InterruptedException e) {
            System.out.println("Woken early");
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(new Nap(), "Napper");
        System.out.println("Made: " + t.getState());
        t.start();
        System.out.println("Started, alive: " + t.isAlive());
        t.join();
        System.out.println("After join: " + t.getState());
        System.out.println("Alive now: " + t.isAlive());
    }
}`,x=`class Bell extends Thread {
    public void run() {
        System.out.println("Ring");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Bell b = new Bell();
        b.start();
        b.join();
        b.start();
        b.join();
        System.out.println("Two rings done");
    }
}`,D=x.replace(`        b.start();
        b.join();
        System.out`,`        b = new Bell();
        b.start();
        b.join();
        System.out`),k=`class Job implements Runnable {
    public void run() {
        System.out.println("working");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(new Job(), "W");
        System.out.println(t.getName() + " " + t.getPriority() + " " + t.getState());
        t.setPriority(Thread.MAX_PRIORITY);
        t.start();
        t.join();
        System.out.println(t.getPriority() + " " + t.getState() + " " + t.isAlive());
    }
}`,M={nap:{id:"nap",kind:"type",title:"Ask a thread where it is",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," follow a thread that naps for 0.2 seconds through its life: print its state when it is just made, whether it is alive once started, its state after main has waited for it, and whether it is still alive."]}),show:g,typeLines:[4,14,15,18],solution:g,tests:[{expect:`Made: NEW
Started, alive: true
After join: TERMINATED
Alive now: false`}],requires:[{re:/getState\s*\(\s*\)/,msg:"Print the state with t.getState()."}],hints:["Thread.sleep(200);  inside the try.",'Line 14 prints the state: System.out.println("Made: " + t.getState());','t.start();  and line 18: System.out.println("After join: " + t.getState());']},fixTwice:{id:"fixTwice",kind:"fix",title:"Bug: the bell won't ring twice",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the bell must ring twice and then print ",e.jsx("code",{children:"Two rings done"}),". The second ",e.jsx("code",{children:"start()"})," stops the program with IllegalThreadStateException: a TERMINATED thread can never be started again. Ring the second time with a new Bell object."]}),starter:x,solution:D,tests:[{expect:`Ring
Ring
Two rings done`}],hints:["After the first join(), b is TERMINATED. Make a new thread object.","b = new Bell(); before the second b.start();"]},tracePrio:{id:"tracePrio",kind:"predict",title:"Predict: name, priority, state",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a thread named W is made, its priority raised to the highest, started and joined. Every thread starts with the normal priority 5; ",e.jsx("code",{children:"Thread.MAX_PRIORITY"})," is 10. What are the three lines?"]}),code:k,solution:`W 5 NEW
working
10 TERMINATED false`,hints:["Before start(): priority 5 (NORM_PRIORITY), state NEW.","After join(): the priority stays 10; the thread is TERMINATED and not alive."]}},p=M,L=[{label:"The Need",kicker:"WHERE IS MY THREAD?",title:"Started is not the same as running",blocks:[e.jsxs(d,{children:["You called ",e.jsx("code",{children:"start()"}),". Is the thread running now? Maybe, maybe not: there are more threads than CPU cores, so the ",e.jsx("strong",{children:"scheduler"})," lets them take turns. Between birth and death a thread moves through a few states. Drive one through its life:"]}),e.jsx(W,{}),e.jsx(h,{children:`NEW → (start) → RUNNABLE ⇄ BLOCKED / WAITING / TIMED_WAITING → TERMINATED. Java's RUNNABLE covers both "ready" and "running": only the scheduler knows which.`})]},{label:"Waiting",kicker:"THREE WAYS TO WAIT",title:"sleep, join and a lock",blocks:[e.jsx(d,{children:"A thread that is not running is waiting for something. What it waits for decides its state, and who wakes it:"}),e.jsx(v,{}),e.jsxs(E,{color:t.blue,icon:"🎚️",children:["Priority (1 to 10, normal 5) is only a ",e.jsx("em",{children:"hint"})," to the scheduler: ",e.jsx("code",{children:"setPriority(Thread.MAX_PRIORITY)"})," does not promise the thread goes first. Never build a program on priorities; use join() and locks."]}),e.jsx(h,{children:"sleep → TIMED_WAITING (the clock wakes it). join → WAITING (the other thread's end wakes it). A busy lock → BLOCKED (the lock's release wakes it)."})]},{label:"getState()",kicker:"ASK IT",title:"getState() and isAlive()",blocks:[e.jsxs(d,{children:["A thread can tell you where it is: ",e.jsx("code",{children:"t.getState()"})," returns a ",e.jsx("code",{children:"Thread.State"})," (NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED), and ",e.jsx("code",{children:"t.isAlive()"})," is true from start() until run() ends."]}),e.jsx("div",{style:N,children:`Thread t = new Thread(job);
t.getState();   // NEW            isAlive(): false
t.start();
t.isAlive();    // true
t.join();
t.getState();   // TERMINATED     isAlive(): false`}),e.jsx(E,{color:t.red,icon:"⚠️",children:"A state is a snapshot: by the time you print it, the thread may have moved on. That's why the program below prints the state only when it is sure: before start(), and after join()."}),e.jsx(h,{children:"NEW and TERMINATED are the two states you can be certain of. A TERMINATED thread is finished for good: start() again throws IllegalThreadStateException."})]},{label:"Code It",kicker:"HANDS ON",title:"Follow a thread's life",blocks:[e.jsx(d,{children:"Ask a thread its state, ring a bell twice without restarting a dead thread, and predict a priority."}),p.nap,p.fixTwice,p.tracePrio,e.jsx(h,{children:"The exam diagram of the life cycle is the machine in the first tab: draw the boxes, label every arrow with the call that causes it."})]}],B=[{q:"State of a thread just after new Thread(job)?",options:["RUNNABLE","NEW","WAITING","TERMINATED"],answer:1,explain:"start() has not been called yet."},{q:"A thread calls Thread.sleep(1000). Its state is…",options:["BLOCKED","WAITING","TIMED_WAITING","TERMINATED"],answer:2,explain:"A wait with a time limit is TIMED_WAITING."},{q:"A thread wants a synchronized method another thread is inside. Its state is…",options:["BLOCKED","WAITING","NEW","RUNNABLE"],answer:0,explain:"Waiting for a lock is BLOCKED."},{q:"What happens on start() of a TERMINATED thread?",options:["It runs again","Nothing","IllegalThreadStateException","It becomes NEW"],answer:2,explain:"A thread can be started only once; make a new Thread object."}];function P(s){return e.jsx(y,{...s,unitId:"Unit11_3",crumb:"MODULE 11 › LESSON 11.3",title:"A Thread's Life Cycle",sections:L,quiz:B,next:{title:"Lesson 11.4 — The Race: synchronized",text:"Two threads, one counter, 2000 additions, and the answer is 1497. Find the lost updates, then lock them out."}})}export{M as EXERCISES,P as default};
