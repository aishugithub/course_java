import{j as e,r as m}from"./index-CtHOPe_a.js";import{L as I,P as d,K as u,N as v}from"./Lesson-BGwfxeQk.js";import{E as A}from"./ExamAnswer-CK3L1AxA.js";import{T as t,C as k,t as f,M as R}from"./CodeExercise-BHfcbZHA.js";import"./programs-DUjQPbDE.js";const b=(a,l=t.navy)=>({padding:"6px 12px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13,border:`1.5px solid ${a?l:t.border}`,background:a?l:t.card,color:a?"#fff":t.slate}),y=[["Thread",t.blue,"The smallest unit of execution: one independent path of execution inside a program, with its own call stack, sharing the program's memory with other threads.","One cook in a kitchen","class Worker extends Thread { public void run() { ... } }"],["Multithreading",t.blue,"Running two or more threads of one program at the same time, so that several tasks progress together and the CPU is used better.","Printing tickets while answering the window","t1.start(); t2.start();"],["Runnable",t.purple,"A functional interface in java.lang with one method, public void run(); an object that implements it is a task a Thread can execute.","A job card handed to a worker","new Thread(new Countdown()).start();"],["Thread life cycle",t.purple,"The states a thread passes through: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING and TERMINATED (Thread.State).","Born, waits its turn, works, waits, finishes","t.getState()   // NEW ... TERMINATED"],["Race condition",t.red,"A situation in which the result depends on the order in which threads access shared data, so updates can be lost.","Two clerks updating one register at once","count++ from two threads"],["Synchronization",t.green,"Controlling access of several threads to a shared resource so that only one thread at a time runs the critical section, using the object's lock (monitor).","One ATM cabin, one person inside","synchronized void deposit(int amt) { ... }"],["Deadlock",t.red,"A state in which two or more threads wait for ever, each holding a lock that another one needs.","Two friends: one has the pen, one the book","A locks x then y; B locks y then x"],["ReentrantLock",t.teal,"A lock class in java.util.concurrent.locks with explicit lock() and unlock(), tryLock() and fairness; the holding thread may lock it again (reentrant).","A key you hold and must hand back","lock.lock(); try { ... } finally { lock.unlock(); }"]];function g(){const[a,l]=m.useState({});return e.jsx("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",margin:"6px 0 10px"},children:y.map(([s,i,o,c,r],n)=>e.jsx("div",{onClick:()=>l({...a,[n]:!a[n]}),style:{cursor:"pointer",minHeight:150,border:`2px solid ${i}`,borderRadius:14,padding:"12px 14px",background:a[n]?f(i,"0C"):t.card},children:a[n]?e.jsxs("div",{style:{fontSize:13.5,color:t.slate,lineHeight:1.55},children:[e.jsx("div",{style:{fontWeight:700,color:i,marginBottom:3},children:s}),o,e.jsxs("div",{style:{marginTop:6},children:["🌍 ",c]}),e.jsx("div",{style:{marginTop:6,fontFamily:k,fontSize:12.5,color:t.navy,background:t.codeBg,borderRadius:6,padding:"3px 7px"},children:r})]}):e.jsxs("div",{style:{height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",gap:6},children:[e.jsx("div",{style:{fontSize:18,fontWeight:700,color:i,textAlign:"center"},children:s}),e.jsx("div",{style:{fontSize:12,color:t.muted},children:"Say the definition aloud, then tap"})]})},s))})}const w={tr:{a:"extends Thread",b:"implements Runnable",rows:[["Thread is a class: the class extends it","a"],["Runnable is an interface: the class implements it","b"],["The class cannot extend any other class","a"],["The class can still extend another class","b"],["Each object is itself a thread","a"],["The object is a task; pass it to new Thread(task)","b"],["Start: new Worker().start()","a"],["Start: new Thread(new Task()).start()","b"],["One object per thread: data not shared by default","a"],["One task object can be shared by many threads","b"]]},sr:{a:"start()",b:"run()",rows:[["Creates a new thread","a"],["Creates no new thread","b"],["The new thread calls run()","a"],["Runs on the calling thread, like any method","b"],["Can be called only once per thread object","a"],["Can be called any number of times","b"],["Defined in Thread","a"],["Declared in Runnable, overridden with the work","b"]]},pt:{a:"Process",b:"Thread",rows:[["A program in execution","a"],["A path of execution inside a process","b"],["Has its own memory space","a"],["Shares the memory of its process","b"],["Heavyweight: costly to create and switch","a"],["Lightweight: cheap to create and switch","b"],["Talks to other processes through the operating system","a"],["Talks to other threads through shared objects","b"]]},sl:{a:"synchronized",b:"ReentrantLock",rows:[["A keyword","a"],["A class in java.util.concurrent.locks","b"],["Lock taken and released automatically","a"],["lock() and unlock() called by the programmer","b"],["A waiting thread waits as long as it takes","a"],["tryLock() gives up at once or after a time limit","b"],["No fairness option","a"],["new ReentrantLock(true) serves threads in order","b"],["Cannot be forgotten","a"],["unlock() must be in finally","b"]]},ni:{a:"Static nested class",b:"Inner class",rows:[["Declared with static inside another class","a"],["Declared without static inside another class","b"],["No object of the outer class needed","a"],["Tied to one object of the outer class","b"],["Uses only the outer class's static members","a"],["Uses all members of its outer object, private too","b"],["new Outer.Nested()","a"],["outer.new Inner()","b"]]}};function x(){const[a,l]=m.useState("tr"),[s,i]=m.useState({}),o=w[a],c=r=>o.rows.filter(([n,h])=>s[a+n]===r&&h===r).map(([n])=>n);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:Object.entries(w).map(([r,n])=>e.jsxs("button",{onClick:()=>l(r),style:b(a===r),children:[n.a," vs ",n.b]},r))}),e.jsx("div",{style:{display:"grid",gap:6},children:o.rows.map(([r,n])=>{const h=s[a+r];return h===n?null:e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${h?t.red:t.border}`,borderRadius:10,padding:"6px 10px",background:t.card},children:[e.jsx("span",{style:{flex:"1 1 240px",fontSize:14},children:r}),e.jsxs("button",{onClick:()=>i({...s,[a+r]:"a"}),style:b(!1,t.purple),children:["← ",o.a]}),e.jsxs("button",{onClick:()=>i({...s,[a+r]:"b"}),style:b(!1,t.teal),children:[o.b," →"]}),h&&e.jsx("span",{style:{fontSize:12.5,color:t.red},children:"Not that one"})]},r)})}),e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",marginTop:12,fontSize:14},children:[e.jsx("thead",{children:e.jsx("tr",{children:[o.a,o.b].map((r,n)=>e.jsx("th",{style:{textAlign:"left",padding:"8px 10px",background:f(n?t.teal:t.purple,"14"),color:n?t.teal:t.purple,border:`1px solid ${t.border}`},children:r},r))})}),e.jsx("tbody",{children:Array.from({length:o.rows.length/2}).map((r,n)=>e.jsx("tr",{children:["a","b"].map(h=>e.jsx("td",{style:{padding:"7px 10px",border:`1px solid ${t.border}`,color:t.slate,background:t.card,height:22},children:c(h)[n]||""},h))},n))})]}),e.jsx("div",{style:{fontSize:13,color:t.muted,marginTop:6},children:"Sort every statement; the exam-ready table fills itself in."})]})}const p="LIKELY EXAM QUESTION · SYLLABUS UNIT III",E=`            start()                        run() ends
   NEW  ---------------->  RUNNABLE  ---------------->  TERMINATED
                       (ready <-> running)
                          |          ^
   lock busy              |          |  lock is free
   join() / wait()        |          |  other thread ends / notify()
   sleep(ms) / join(ms)   v          |  time is up
            BLOCKED  /  WAITING  /  TIMED_WAITING`,N=`class Nap implements Runnable {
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
    }
}`,S=`class Printer extends Thread {
    public void run() {
        for (int i = 1; i <= 3; i++) {
            System.out.println("Printing page " + i);
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Printer p = new Printer();
        p.start();
        p.join();
        System.out.println("Printing finished");
    }
}`,L=`class Countdown implements Runnable {
    public void run() {
        for (int i = 3; i >= 1; i--) {
            System.out.println(Thread.currentThread().getName() + ": " + i);
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(new Countdown(), "Rocket");
        t.start();
        t.join();
        System.out.println("Lift off!");
    }
}`,B=`class Account {
    int balance = 0;

    synchronized void deposit(int amount) {
        balance = balance + amount;
    }
}

class Depositor implements Runnable {
    Account acc;

    Depositor(Account acc) {
        this.acc = acc;
    }

    public void run() {
        for (int i = 0; i < 1000; i++) {
            acc.deposit(1);
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Account acc = new Account();
        Thread t1 = new Thread(new Depositor(acc));
        Thread t2 = new Thread(new Depositor(acc));
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        System.out.println("Balance = " + acc.balance);
    }
}`,D=`import java.util.concurrent.locks.ReentrantLock;

class Counter {
    private int count = 0;
    private final ReentrantLock lock = new ReentrantLock();

    void increment() {
        lock.lock();
        try {
            count++;
        } finally {
            lock.unlock();
        }
    }

    int get() {
        return count;
    }
}`,C=`class Bank {
    private int balance = 500;
    private static String branch = "City Branch";

    class Teller {
        void deposit(int amount) {
            balance = balance + amount;
            System.out.println("Balance = " + balance);
        }
    }

    static class Info {
        void show() {
            System.out.println("Branch: " + branch);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Bank.Info info = new Bank.Info();
        info.show();

        Bank b = new Bank();
        Bank.Teller t = b.new Teller();
        t.deposit(100);
    }
}`,W=[{id:"life",tab:"Thread life cycle",source:p,marks:"5 or 14 marks",q:"What is a thread? Explain the life cycle of a thread with a neat diagram.",three:"A thread is an independent path of execution inside a program. During its life it is NEW (created), RUNNABLE (after start(), ready or running), BLOCKED / WAITING / TIMED_WAITING (waiting for a lock, another thread or a time), and TERMINATED (run() has ended).",parts:[{h:"Definition",core:["A **thread** is the **smallest unit of execution**: an independent path of execution inside a program, with its own call stack, sharing the program's memory with other threads. Running several threads at once is **multithreading**.","The states are defined in the enum **Thread.State** and can be read with `t.getState()`."],more:["Real-life example: a cinema has one hall (the process) and several booking windows (threads) that serve customers at the same time from the same seats.","Every Java program has at least one thread, the **main thread**, which runs `main()`."]},{h:"Diagram",core:[{pre:E,title:"Life cycle of a thread (draw it, label every arrow)"}]},{h:"NEW",core:["The thread object has been created with `new Thread(...)` but **start() has not been called**. No thread is running yet."]},{h:"RUNNABLE",core:["After **start()** the thread is runnable: it is either **ready** (waiting for the scheduler to give it the CPU) or **running** (executing run()). Java uses one state, RUNNABLE, for both."],more:["The **thread scheduler** of the JVM and the operating system decides which ready thread runs; `Thread.yield()` offers the CPU to others; `setPriority(1..10)` is only a hint."]},{h:"BLOCKED, WAITING, TIMED_WAITING",core:["**BLOCKED**: waiting to get a **lock** (a synchronized method or block that another thread holds).","**WAITING**: waiting with no time limit for another thread: `join()` or `wait()`, until that thread ends or calls `notify()`.","**TIMED_WAITING**: waiting for a set time: `sleep(ms)`, `join(ms)`, `wait(ms)`. It becomes runnable again when the time is up."]},{h:"TERMINATED",core:["When **run() returns** (or throws an uncaught exception) the thread is **dead**. It cannot be started again: a second `start()` throws **IllegalThreadStateException**."]},{h:"Program",core:[{code:N,out:`Made: NEW
Started, alive: true
After join: TERMINATED`}],more:["While the thread sleeps its state is TIMED_WAITING, and main, waiting in join(), is WAITING."]},{h:"Methods that change the state",core:[{table:[["Method","Effect"],["start()","NEW → RUNNABLE"],["sleep(ms)","RUNNABLE → TIMED_WAITING for ms milliseconds"],["join()","caller WAITING until the thread ends"],["yield()","running → ready, lets another thread run"],["synchronized (busy)","RUNNABLE → BLOCKED until the lock is free"],["isAlive()","true between start() and the end of run()"],["getState()","returns the current Thread.State"]]}]},{h:"Conclusion",core:["A thread moves from NEW to RUNNABLE with start(), between RUNNABLE and the three waiting states as it waits for locks, other threads or time, and ends in TERMINATED when run() finishes."]}],check:{short:"definition, the labelled diagram, the six states with what causes each change.",full:"real-life example, the main thread, scheduler and priority, the getState program with output, the methods table."}},{id:"create",tab:"Creating threads",source:p,marks:"5 or 14 marks",q:"What are the two ways of creating a thread in Java? Explain each with an example.",three:"A thread is created either by extending the Thread class and overriding run(), or by implementing the Runnable interface and passing the object to a Thread. In both cases start() begins the new thread, which calls run().",parts:[{h:"Introduction",core:["A **thread** is an independent path of execution. Java supports **multithreading** through the class `java.lang.Thread` and the interface `java.lang.Runnable`. The work of a thread is written in **public void run()**."]},{h:"Way 1: extending the Thread class",core:["Steps: (1) write a class that **extends Thread**; (2) **override run()** with the work; (3) create an object and call **start()**.",{code:S,out:`Printing page 1
Printing page 2
Printing page 3
Printing finished`}]},{h:"Way 2: implementing the Runnable interface",core:['Steps: (1) write a class that **implements Runnable** and defines run(); (2) pass an object of it to the **Thread constructor**, `new Thread(task)` or `new Thread(task, "name")`; (3) call **start()** on the Thread.',{code:L,out:`Rocket: 3
Rocket: 2
Rocket: 1
Lift off!`}]},{h:"start() versus run()",core:["**start()** creates a new thread with its own stack, which then calls run(). Calling **run()** directly is an ordinary method call on the current thread: no new thread is created. A thread can be started only once."]},{h:"Thread versus Runnable",core:[{table:[["Point","extends Thread","implements Runnable"],["Type","Class","Interface"],["Other parent class","Not possible","Possible"],["Object is","A thread","A task for a thread"],["Sharing","One object per thread","One task, many threads"],["Preferred","Simple cases","Usually (more flexible)"]]}]},{h:"join() and sleep()",more:["`t.join()` makes the calling thread wait until t ends, so results are complete before they are used. `Thread.sleep(ms)` pauses the current thread. Both throw the checked **InterruptedException**; inside run() it must be caught with try/catch, because run() cannot declare it.","Real-life example: Runnable is a job card; the Thread is the worker who carries it out. Many workers can be given the same card."]},{h:"Advantages of multithreading",core:["Better use of the CPU, a program that stays responsive (one thread waits while others work), tasks that run in parallel, and threads that are lighter than processes because they share memory."]},{h:"Conclusion",core:["Extend Thread for a quick thread; implement Runnable when the class must extend another class or a task is shared. In both, start() creates the thread."]}],check:{short:"both ways with steps and a program each, start() vs run().",full:"the comparison table, join and sleep with InterruptedException, the job-card example, advantages."}},{id:"sync",tab:"Synchronization",source:p,marks:"5 or 14 marks",q:"What is synchronization? Explain synchronized methods, synchronized blocks and ReentrantLock with examples. What is a deadlock?",three:"Synchronization lets only one thread at a time run code that uses shared data, so updates are not lost (race condition). It is done with a synchronized method, a synchronized block or a ReentrantLock (lock() / unlock()). A deadlock is when threads wait for ever for each other's locks.",parts:[{h:"Need: the race condition",core:["When two threads update the same data, the result can depend on timing: this is a **race condition**. `count++` is really **read, add, write**; if another thread runs between the read and the write, one update is **lost**."],more:[{code:`Thread A: reads count = 5
Thread B: reads count = 5
Thread B: writes 6
Thread A: writes 6      // two increments, count is 6, not 7`,noRun:!0}]},{h:"Definition",core:["**Synchronization** is the control of access of multiple threads to a shared resource so that **only one thread at a time** executes the **critical section**. Every object has a **lock (monitor)**; a synchronized section runs only while holding it, and other threads are **BLOCKED** until it is released."]},{h:"Synchronized method",core:["Declared with the keyword **synchronized**; the thread takes the object's lock for the whole method.",{code:B,out:"Balance = 2000"}],more:["A **static synchronized** method locks the class object, shared by all instances."]},{h:"Synchronized block",core:["Locks only the critical lines, on a chosen object: less waiting than locking the whole method.",{code:`void book() {
    System.out.println("At the counter");
    synchronized (this) {
        if (seatsLeft > 0) {
            seatsLeft--;
        }
    }
}`}]},{h:"ReentrantLock",core:["Class `java.util.concurrent.locks.ReentrantLock`: the programmer calls **lock()** before and **unlock()** after the critical section, with unlock() in **finally** so the lock is always released. **Reentrant**: the holding thread may lock it again (getHoldCount() counts).",{code:D}],more:["**tryLock()** returns false at once if the lock is busy (no waiting); `tryLock(1, TimeUnit.SECONDS)` waits at most a time; `new ReentrantLock(true)` is **fair** (first come, first served)."]},{h:"synchronized versus ReentrantLock",core:[{table:[["Point","synchronized","ReentrantLock"],["Form","Keyword","Class (object)"],["Lock / unlock","Automatic","lock() / unlock() by the programmer"],["Try without waiting","No","tryLock()"],["Time limit","No","tryLock(time, unit)"],["Fairness","No","Optional"],["Risk","None of forgetting","Must unlock in finally"]]}]},{h:"Deadlock",core:["A **deadlock** is a situation where two or more threads **wait for ever**, each holding a lock the other needs. Example: thread A locks the pen and waits for the book; thread B locks the book and waits for the pen."],more:[{pre:`Thread A: holds PEN  --- waits for --->  BOOK
     ^                                       |
     |                                       v
     +--- waits for ---  Thread B: holds BOOK`,title:"Circular wait"},"Four conditions together cause it: mutual exclusion, hold and wait, no pre-emption, circular wait. **Prevention**: take locks in **one fixed order**, hold locks for a short time, or use **tryLock()** with a time limit and give up."]},{h:"Conclusion",core:["Synchronization prevents race conditions by letting one thread at a time into the critical section: synchronized methods and blocks lock automatically, ReentrantLock gives explicit and flexible control, and a fixed lock order prevents deadlock."]}],check:{short:"race condition, definition with the lock, synchronized method program, synchronized block, ReentrantLock with finally, deadlock.",full:"the lost-update trace, static synchronized, tryLock and fairness, the comparison table, deadlock conditions and prevention."}},{id:"nested",tab:"Nested vs inner class",source:p,marks:"5 or 14 marks",q:"Differentiate between a nested class and an inner class with an example.",three:"A class written inside another class is a nested class. If it is static (static nested class) it needs no outer object and can use only the outer class's static members directly. If it is not static it is an inner class: it belongs to one outer object and can use all its members, even private ones.",parts:[{h:"Definition",core:["A **nested class** is a class **declared inside another class** (the outer class). A nested class declared with **static** is a **static nested class**; one declared **without static** is an **inner class**. So every inner class is a nested class, but not every nested class is an inner class."],more:["Real-life example: a bank's printed information leaflet is about the bank as a whole (static nested class); a teller works at the counter of one particular branch and handles its cash (inner class)."]},{h:"Types of nested classes",core:[{pre:`                 Nested class
                /            \\
   static nested class     inner class (non-static)
                          /        |         \\
                    member       local     anonymous
                 (in a class) (in a method) (no name)`,title:"Draw this tree"}]},{h:"Static nested class",core:["Made **without an object of the outer class**: `new Outer.Nested()`. It can use the outer class's **static members** directly, private ones too, but **not its instance fields**.",{code:"Bank.Info info = new Bank.Info();"}]},{h:"Inner class",core:["Made **from an object of the outer class**: `outer.new Inner()`. It can use **all the members** of that outer object, **including private** ones.",{code:`Bank b = new Bank();
Bank.Teller t = b.new Teller();`}],more:["The inner object keeps a hidden reference to its outer object, written `Outer.this`. When Teller says `balance`, Java reads `Bank.this.balance`."]},{h:"Program with both",core:[{code:C,out:`Branch: City Branch
Balance = 600`}],more:["`Info` is static, so it is made with no Bank object. `Teller` needs the object `b`, and changes `b`'s private balance. If Info tried to use `balance`, the program would not compile."]},{h:"Static nested class vs inner class",core:[{table:[["Point","Static nested class","Inner class"],["Declared","With `static`","Without `static`"],["Outer object","Not needed","Needed"],["Creating an object","`new Bank.Info()`","`b.new Teller()`"],["Can use directly","Only static members of the outer class","All members of the outer object"],["Link to an outer object","None","`Outer.this`"],["Use it for","A helper that needs no particular outer object","A helper that works on one outer object's data"]]}]},{h:"Local and anonymous classes",full:!0,core:["A **local class** is declared inside a method and can be used only there. An **anonymous class** has no name: it is declared and created in one expression, often for a Runnable.",{code:`public class Main {
    public static void main(String[] args) throws InterruptedException {
        Runnable job = new Runnable() {
            public void run() {
                System.out.println("Bell rings");
            }
        };
        Thread t = new Thread(job);
        t.start();
        t.join();
    }
}`,out:"Bell rings"}]},{h:"Advantages",core:["Classes that belong together stay together, a helper class is hidden from the rest of the program, and an inner class can work on private data without public setters."]},{h:"Conclusion",core:["Use a static nested class when the helper needs no particular outer object, and an inner class when it must work with one outer object's data."]}],check:{short:"definition, the types tree, how each object is made, one program with both and its output, the comparison table.",full:"the bank example, Outer.this, how the program runs, local and anonymous classes."}}],T=[["Thread by extending Thread","class X extends Thread, override run(), start()","Lesson 11.1"],["Thread by implementing Runnable",'new Thread(new Task(), "name").start()',"Lesson 11.2"],["Two threads: count up and count down","one Thread subclass, one Runnable, join() both","Lab Exp 5"],["Show a thread's states","getState() before start and after join, isAlive()","Lesson 11.3"],["Race on a shared counter","two threads, read-yield-write, total less than expected","Lesson 11.4"],["Synchronized counter / bank deposit","synchronized method, total always right","Lesson 11.4, Lab Exp 7"],["Booking hall with a synchronized block","check and update the seats inside synchronized (this) { ... }","Lesson 11.4"],["Deadlock and its fix","two locks taken in opposite orders; fix: same order","Lesson 11.5"],["ReentrantLock counter","lock(); try { ... } finally { unlock(); }","Lesson 11.5"],["Inner class as a Runnable","outer.new Inner(), uses the outer object's fields","Lesson 11.6"],["Ticket booking with threads","threads share a hall; locked book(); join; report","Lesson 11.7"]];function j(){const[a,l]=m.useState(null);return e.jsx("div",{style:{display:"grid",gap:6,gridTemplateColumns:"repeat(auto-fit, minmax(230px, 1fr))",margin:"6px 0 10px"},children:T.map(([s,i,o],c)=>e.jsxs("div",{onClick:()=>l(a===c?null:c),style:{cursor:"pointer",border:`1.5px solid ${a===c?t.green:t.border}`,borderRadius:10,padding:"8px 12px",background:a===c?f(t.green,"08"):t.card},children:[e.jsx("div",{style:{fontWeight:700,fontSize:14},children:s}),a===c?e.jsxs("div",{style:{fontSize:13,marginTop:4},children:[e.jsx("span",{style:{fontFamily:k,color:t.green},children:i}),e.jsx("br",{}),e.jsx("span",{style:{fontFamily:R,fontSize:11,color:t.bronze},children:o})]}):e.jsx("div",{style:{fontSize:12,color:t.muted},children:"Name the key idea, then tap"})]},s))})}g.print=()=>({cards:y});x.print=()=>({diffs:w});j.print=()=>({programs:T});const M=[{label:"Flashcards",kicker:"DEFINITIONS",title:"Eight terms, one line each",blocks:[e.jsx(d,{children:"Every syllabus Unit III answer on threads is built from these words. Say each definition aloud before you flip the card."}),e.jsx(g,{}),e.jsx(u,{children:"Thread = a path; Runnable = a job; start() makes the thread; synchronized and ReentrantLock let one thread at a time into shared data; deadlock = waiting in a circle."})]},{label:"Differences",kicker:"DIFFERENTIATE",title:"Five pairs examiners love",blocks:[e.jsx(d,{children:"Sort the statements; the answer table builds itself."}),e.jsx(x,{}),e.jsxs(u,{children:["Write differences as a two-column table, each row comparing the ",e.jsx("em",{children:"same"})," aspect, with an example row at the end."]})]},{label:"Long Answer",kicker:"LONG ANSWER",title:"Life cycle · Creating threads · Synchronization · Nested classes",blocks:[e.jsxs(d,{children:["The four long-answer questions on threads and nested classes (question bank, syllabus Unit III). Pick a question, write your answer on paper, then compare. ",e.jsx("strong",{children:"Key points only"})," is the short, to-the-point answer; ",e.jsx("strong",{children:"Full answer"})," adds the extra programs, diagrams and tables."]}),e.jsx(A,{answers:W}),e.jsxs(v,{color:t.purple,icon:"💡",children:["Memory trick for the states: ",e.jsx("strong",{children:'"New Runners Block, Wait, Time-out, Terminate"'}),": NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED."]}),e.jsx(u,{children:"Definition + diagram + each part with a code line + a program with output = a complete answer."})]},{label:"Programs",kicker:"PROGRAM QUESTIONS",title:"Eleven programs, one key idea each",blocks:[e.jsx(d,{children:"The programs of the question bank for sessions 29 to 31, and the lab. Before tapping, say the one idea that cracks it:"}),e.jsx(j,{}),e.jsx(u,{children:`In a thread program the output order can change. In the exam, say so under the output: "the order of the two threads' lines may vary".`})]}],O=[{q:"Which method of Thread begins a new thread of execution?",options:["run()","start()","begin()","init()"],answer:1,explain:"start() creates the thread, which then calls run()."},{q:"A thread inside Thread.sleep(500) is in which state?",options:["BLOCKED","WAITING","TIMED_WAITING","TERMINATED"],answer:2,explain:"A wait with a time limit is TIMED_WAITING."},{q:"Which is true of ReentrantLock?",options:["It is a keyword","unlock() is called automatically","tryLock() can return without waiting","It cannot be locked twice by the same thread"],answer:2,explain:"tryLock returns false at once if the lock is busy; the holder may lock it again."},{q:"Two threads each hold one lock and wait for the other's. This is…",options:["A race condition","Starvation","A deadlock","Synchronization"],answer:2,explain:"A circular wait that never ends is a deadlock."}];function _(a){return e.jsx(I,{...a,unitId:"Unit11_T",crumb:"MODULE 11 › THEORY CORNER",title:"Theory Corner: Threads and Synchronization",sections:M,quiz:O,next:{title:"Module 11 complete! Next: Module 12 — Files, Cloning and Generics",text:"Save a Student to a file and read it back, copy objects shallow and deep, and classes that work for any type."}})}export{W as ANSWERS,_ as default};
