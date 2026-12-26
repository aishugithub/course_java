import{j as e,r as h}from"./index-muF8u6X1.js";import{L as T,P as i,K as d,N as b,b as f}from"./Lesson-PmfRnOP-.js";import{T as t,C as k,M as L,t as S}from"./CodeExercise-D0OuKm7k.js";import"./programs-BUd-P_wI.js";const a=(s,o=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?o:t.border}`,background:s?o:t.card,color:s?"#fff":t.slate}),m={fontFamily:k,fontVariantLigatures:"none",fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},A=[{who:"A",act:"reads count into temp",a:5,b:null,c:5},{who:"B",act:"reads count into temp",a:5,b:5,c:5},{who:"B",act:"writes temp + 1",a:5,b:5,c:6},{who:"A",act:"writes temp + 1",a:5,b:5,c:6}],z=[{who:"A",act:"takes the lock, reads count",a:5,b:null,c:5,lock:"A"},{who:"B",act:"wants the lock: BLOCKED",a:5,b:null,c:5,lock:"A",wait:!0},{who:"A",act:"writes temp + 1, gives the lock back",a:5,b:null,c:6,lock:null},{who:"B",act:"takes the lock, reads count",a:5,b:6,c:6,lock:"B"},{who:"B",act:"writes temp + 1, gives the lock back",a:5,b:6,c:7,lock:null}];function E(){const[s,o]=h.useState(!1),[r,l]=h.useState(0),u=s?z:A,n=u[Math.min(r,u.length)-1],c=r>=u.length,p=({label:g,v,col:w})=>e.jsxs("div",{style:{border:`2px solid ${w}`,borderRadius:10,padding:"6px 12px",minWidth:96,textAlign:"center",background:S(w,"0C")},children:[e.jsx("div",{style:{fontFamily:L,fontSize:10.5,color:w},children:g}),e.jsx("div",{style:{fontFamily:k,fontSize:20,fontWeight:700},children:v??"-"})]});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>{o(!1),l(0)},style:a(!s,t.red),children:"no lock"}),e.jsx("button",{onClick:()=>{o(!0),l(0)},style:a(s,t.green),children:"synchronized"})]}),e.jsx("div",{style:m,children:`${s?"synchronized ":""}void increment() {
    int temp = count;     // 1. read
    count = temp + 1;     // 2. add and write back
}`}),e.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"},children:[e.jsx(p,{label:"A's temp",v:n==null?void 0:n.a,col:t.blue}),e.jsx(p,{label:"count (shared)",v:n?n.c:5,col:t.teal}),e.jsx(p,{label:"B's temp",v:n==null?void 0:n.b,col:t.purple}),s&&e.jsxs("div",{style:{fontSize:13.5,color:t.slate},children:["🔒 lock: ",e.jsx("strong",{children:(n==null?void 0:n.lock)||"free"})]})]}),e.jsx("div",{style:{fontSize:14,color:n!=null&&n.wait?t.red:t.slate,margin:"8px 0"},children:n?`Step ${r}: thread ${n.who} ${n.act}.`:"count starts at 5. Threads A and B each add 1. Press Next."}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>l(0),style:f(t.card,t.navy),children:"↺"}),e.jsx("button",{disabled:c,onClick:()=>l(r+1),style:f(c?t.muted:t.navy,"#fff",c),children:"Next ▶"})]}),c&&e.jsx("div",{style:{fontSize:14,marginTop:8,color:s?t.green:t.red},children:s?"Two increments, count is 7. B could not read until A had written.":"Two increments, but count is 6: B's update was overwritten. A lost update."})]})}function B(){const[s,o]=h.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("button",{onClick:()=>o(!s),style:a(s,t.orange),children:[s?"hide":"show"," the bytecode of count++"]}),s&&e.jsx("div",{style:m,children:`count++;              // one line of Java ...

aload_0               // ... is several bytecode instructions (Lesson 2.2)
getfield count        // 1. READ count
iconst_1
iadd                  // 2. ADD 1
putfield count        // 3. WRITE it back`}),e.jsx("div",{style:{fontSize:14,color:t.slate},children:"The scheduler may switch threads between any two instructions. A switch between the READ and the WRITE is all it takes."})]})}function W(){const[s,o]=h.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>o(!1),style:a(!s,t.blue),children:"synchronized method"}),e.jsx("button",{onClick:()=>o(!0),style:a(s,t.purple),children:"synchronized block"})]}),e.jsx("div",{style:m,children:s?`void book(String name) {
    System.out.println(name + " is at the counter");   // anyone, any time
    synchronized (this) {                              // one thread at a time
        if (seatsLeft > 0) {
            seatsLeft = seatsLeft - 1;
        }
    }
}`:`synchronized void book(String name) {                 // the whole method is locked
    System.out.println(name + " is at the counter");
    if (seatsLeft > 0) {
        seatsLeft = seatsLeft - 1;
    }
}`}),e.jsx("div",{style:{fontSize:14,color:t.slate},children:s?"Only the lines that touch the shared seats are locked; the greeting runs freely. synchronized (x) names the object whose lock is used: this, or any shared object.":"The thread takes this object's lock when the method starts and gives it back when it returns, even if it throws."})]})}const x=`class Account {
    int balance = 0;

    synchronized void deposit(int amount) {
        int old = balance;
        Thread.yield();
        balance = old + amount;
    }
}

class Depositor implements Runnable {
    Account acc;

    Depositor(Account acc) {
        this.acc = acc;
    }

    public void run() {
        for (int i = 0; i < 100; i++) {
            acc.deposit(10);
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Account acc = new Account();
        Thread dad = new Thread(new Depositor(acc), "Dad");
        Thread mom = new Thread(new Depositor(acc), "Mom");
        dad.start();
        mom.start();
        dad.join();
        mom.join();
        System.out.println("Balance: " + acc.balance);
    }
}`,j=`class Hall {
    int seatsLeft = 100;
    int sold = 0;

    void book() {
        if (seatsLeft > 0) {
            int left = seatsLeft;
            Thread.yield();
            seatsLeft = left - 1;
            sold = sold + 1;
        }
    }
}

class Window implements Runnable {
    Hall hall;

    Window(Hall hall) {
        this.hall = hall;
    }

    public void run() {
        for (int i = 0; i < 80; i++) {
            hall.book();
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Hall hall = new Hall();
        Thread w1 = new Thread(new Window(hall), "Window 1");
        Thread w2 = new Thread(new Window(hall), "Window 2");
        w1.start();
        w2.start();
        w1.join();
        w2.join();
        System.out.println("Tickets sold: " + hall.sold);
        System.out.println("Seats left: " + hall.seatsLeft);
    }
}`,D=j.replace(`    void book() {
        if (seatsLeft > 0) {
            int left = seatsLeft;
            Thread.yield();
            seatsLeft = left - 1;
            sold = sold + 1;
        }
    }`,`    void book() {
        synchronized (this) {
            if (seatsLeft > 0) {
                int left = seatsLeft;
                Thread.yield();
                seatsLeft = left - 1;
                sold = sold + 1;
            }
        }
    }`),R={bank:{id:"bank",kind:"type",title:"Two depositors, one account",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," Dad and Mom each deposit 10 rupees a hundred times, at the same time, into the same account. No deposit may be lost: the balance must be exactly 2000."]}),show:x,typeLines:[4,9,20,29,33],solution:x,tests:[{expect:"Balance: 2000"}],requires:[{re:/synchronized\s+void\s+deposit/,msg:"Mark deposit synchronized."}],hints:["synchronized void deposit(int amount) {","Line 9 is the closing } of class Account.",'acc.deposit(10);  then  Thread mom = new Thread(new Depositor(acc), "Mom");  and  mom.join();']},fixHall:{id:"fixHall",kind:"fix",title:"Bug: more tickets than seats",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," two booking windows sell from one hall of 100 seats, 80 tries each. The hall must end with ",e.jsx("code",{children:"Tickets sold: 100"})," and ",e.jsx("code",{children:"Seats left: 0"}),". Run it: it sells more tickets than there are seats, because the windows overwrite each other's seat count. Put the body of book() in a synchronized block."]}),starter:j,solution:D,tests:[{expect:`Tickets sold: 100
Seats left: 0`}],requires:[{re:/synchronized/,msg:"Lock the seat check and update: synchronized (this) { ... }."}],hints:["The check (seatsLeft > 0) and the update must happen with no other window in between.","Inside book(): synchronized (this) { ...the whole if... }"]}},y=R,O=[{label:"The Race",kicker:"LOST UPDATES",title:"Two threads, one counter",blocks:[e.jsx(i,{children:"Two threads each add 1 to the same counter. You'd expect the counter to grow by 2. Step through what can happen when the scheduler switches threads at the wrong moment:"}),e.jsx(E,{}),e.jsxs(i,{children:["This is a ",e.jsx("strong",{children:"race condition"}),": the result depends on who runs when. The lines that read and change shared data are the ",e.jsx("strong",{children:"critical section"}),"."]}),e.jsx(d,{children:"Threads share objects. When two of them read-then-write the same field, one can overwrite the other's work, and the bug appears only sometimes."})]},{label:"count++",kicker:"LOWER LEVEL",title:"Why count++ is not safe",blocks:[e.jsx(i,{children:"It looks like one step. To the JVM it is three:"}),e.jsx(B,{}),e.jsxs(b,{color:t.orange,icon:"🧪",children:["On a multi-core computer, a plain ",e.jsx("code",{children:"count++"})," from two threads loses updates on its own. In this browser threads take turns only when one sleeps, yields or waits, so the programs here write the three steps out and put ",e.jsx("code",{children:"Thread.yield()"})," between the read and the write. That opens the same gap every time, so you can see the race on every run."]}),e.jsx(d,{children:"Any read-change-write of shared data from more than one thread needs protection, even when it is a single line."})]},{label:"synchronized",kicker:"ONE AT A TIME",title:"synchronized methods and blocks",blocks:[e.jsxs(i,{children:["Every object has one ",e.jsx("strong",{children:"lock"})," (a monitor). ",e.jsx("code",{children:"synchronized"})," code runs only while holding it, so a second thread that arrives is BLOCKED (Lesson 11.3) until the first leaves. 🌍 One ATM cabin, one person inside: the queue waits at the door."]}),e.jsx(W,{}),e.jsxs(b,{color:t.purple,icon:"🔒",children:["The lock belongs to the ",e.jsx("em",{children:"object"}),": two threads booking in two different Hall objects never wait for each other. A ",e.jsx("code",{children:"static synchronized"})," method locks the class itself, shared by all objects."]}),e.jsxs(d,{children:["synchronized method = lock the whole method on this. synchronized (obj) ","{ }"," = lock just the critical section on obj. Keep locked code short."]})]},{label:"Code It",kicker:"HANDS ON",title:"Lock the shared data",blocks:[e.jsx(i,{children:"Type a safe bank account, then stop a booking hall from selling seats it doesn't have."}),y.bank,y.fixHall,e.jsx(d,{children:"Lab Experiment 7 is this lesson: the same counter with and without synchronized, 20000 expected."})]}],C=[{q:"What is a race condition?",options:["Two threads with the same priority","A result that depends on the order in which threads happen to run","A thread that runs too fast","A deadlock"],answer:1,explain:"Shared data plus unlucky timing gives a different result from run to run."},{q:"Why can count++ lose updates with two threads?",options:["++ is slow","It is read, add and write: another thread can run in between","int cannot be shared","It throws an exception"],answer:1,explain:"A switch between the read and the write overwrites the other thread's update."},{q:"Thread A is inside a synchronized method of object x. Thread B calls another synchronized method of x. B…",options:["Runs at once","Waits (BLOCKED) until A leaves","Throws an exception","Stops A"],answer:1,explain:"Both methods need x's lock, and A holds it."},{q:"Which locks only a part of a method?",options:["synchronized void m()","static synchronized void m()","synchronized (this) { ... }","volatile"],answer:2,explain:"A synchronized block locks just its own lines."}];function q(s){return e.jsx(T,{...s,unitId:"Unit11_4",crumb:"MODULE 11 › LESSON 11.4",title:"The Race: synchronized",sections:O,quiz:C,next:{title:"Lesson 11.5 — Deadlock and ReentrantLock",text:"Two friends, one pen, one book, and nobody lets go. Then a lock you can try, time and unlock yourself."}})}export{R as EXERCISES,q as default};
