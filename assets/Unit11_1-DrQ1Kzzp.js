import{j as e,r as u}from"./index-BBA-k3iv.js";import{L as v,P as l,K as c,N as f}from"./Lesson-D8n16b2K.js";import{T as t,t as w,M as b,C as m}from"./CodeExercise-UW3DOjoI.js";import"./programs-DqY4jRIF.js";const i=(n,a=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?a:t.border}`,background:n?a:t.card,color:n?"#fff":t.slate}),T={fontFamily:m,fontVariantLigatures:"none",fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},S=n=>({background:t.termBg,color:n?t.termErr:t.termText,fontFamily:m,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"}),N={fontFamily:b,fontSize:11,color:t.bronze,letterSpacing:1.2},p=[{name:"Print 300 hall tickets",secs:6,col:t.blue},{name:"Answer a student at the window",secs:1,col:t.green}];function C(){const[n,a]=u.useState(!1),r=n?Math.max(...p.map(s=>s.secs)):p.reduce((s,o)=>s+o.secs,0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>a(!1),style:i(!n,t.orange),children:"one thread (main only)"}),e.jsx("button",{onClick:()=>a(!0),style:i(n,t.green),children:"two threads"})]}),e.jsx("div",{style:{marginTop:10,display:"grid",gap:6},children:p.map((s,o)=>{const x=n?0:p.slice(0,o).reduce((d,h)=>d+h.secs,0);return e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:13,color:t.slate},children:[n?`Thread ${o+1}: `:"main: ",s.name]}),e.jsx("div",{style:{position:"relative",height:22,background:t.deep,borderRadius:6},children:e.jsx("div",{style:{position:"absolute",left:`${x/7*100}%`,width:`${s.secs/7*100}%`,top:0,bottom:0,background:w(s.col,"55"),border:`1.5px solid ${s.col}`,borderRadius:6,transition:"left .4s"}})})]},s.name)})}),e.jsxs("div",{style:{fontFamily:b,fontSize:11,color:t.muted,marginTop:4},children:["0 s ","·".repeat(3)," 7 s"]}),e.jsx("div",{style:{fontSize:14,color:n?t.green:t.red,marginTop:6},children:n?`Both done in ${r} s. The student at the window is answered at once, while the printing goes on.`:`Done in ${r} s, and the student at the window waits 6 s for an answer: main is busy printing.`})]})}function R(){const[n,a]=u.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:10,flexWrap:"wrap"},children:e.jsxs("div",{style:{flex:"1 1 260px",border:`2px solid ${t.teal}`,borderRadius:12,padding:10,background:w(t.teal,"08")},children:[e.jsx("div",{style:{fontWeight:700,color:t.teal},children:"Process = the kitchen"}),e.jsx("div",{style:{fontSize:13.5,color:t.slate},children:"A running program, with its own memory (the fridge, the shelves). Two programs are two kitchens: they share nothing."}),e.jsx("div",{style:{display:"flex",gap:6,marginTop:8,flexWrap:"wrap"},children:["main","Thread-A","Thread-B"].map(r=>e.jsxs("span",{style:{fontFamily:m,fontSize:12,border:`1.5px solid ${t.blue}`,borderRadius:6,padding:"2px 8px",background:t.card},children:["👩‍🍳 ",r]},r))}),e.jsxs("div",{style:{fontSize:13.5,color:t.slate,marginTop:6},children:[e.jsx("strong",{children:"Threads = the cooks."})," Each has its own steps (its own call stack); all share the same fridge (the heap, the objects)."]})]})}),e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginTop:10},children:[e.jsx("button",{onClick:()=>a(!0),style:i(n,t.orange),children:"threads in C"}),e.jsx("button",{onClick:()=>a(!1),style:i(!n,t.blue),children:"threads in Java"})]}),e.jsx("div",{style:T,children:n?`#include <pthread.h>      /* a library, and Windows has its own */

void *work(void *arg) { printf("hello\\n"); return NULL; }

pthread_t t;
pthread_create(&t, NULL, work, NULL);
pthread_join(t, NULL);`:`class Worker extends Thread {      // threads are part of Java itself
    public void run() { System.out.println("hello"); }
}

Worker t = new Worker();
t.start();
t.join();`}),e.jsx("div",{style:{fontSize:14,color:t.slate},children:n?"C has no threads of its own: you call an operating-system library, and the code changes from Linux to Windows.":'Java had threads from version 1.0 ("multithreaded" was one of its buzzwords, Lesson 1.5). The same program runs on every JVM.'})]})}function A(){const[n,a]=u.useState("start"),r=n==="start",s=({name:o,frames:x,col:d})=>e.jsxs("div",{style:{flex:"1 1 160px",border:`2px solid ${d}`,borderRadius:10,padding:8,background:w(d,"08")},children:[e.jsxs("div",{style:{fontFamily:b,fontSize:11,color:d,letterSpacing:1},children:[o,"'S STACK"]}),e.jsx("div",{style:{display:"flex",flexDirection:"column-reverse",gap:4,marginTop:6},children:x.map(h=>e.jsx("div",{style:{fontFamily:m,fontSize:12.5,background:t.card,border:`1px solid ${t.border}`,borderRadius:6,padding:"3px 8px"},children:h},h))})]});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>a("start"),style:i(r,t.green),children:"p.start()"}),e.jsx("button",{onClick:()=>a("run"),style:i(!r,t.red),children:"p.run()"})]}),e.jsx("div",{style:T,children:`class Printer extends Thread {
    public void run() {
        System.out.println("run() on " + Thread.currentThread().getName());
    }
}

Printer p = new Printer();
p.setName("Printer");
p.${r?"start":"run"}();`}),e.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap"},children:[e.jsx(s,{name:"MAIN",col:t.navy,frames:r?["main()"]:["main()","run()"]}),r&&e.jsx(s,{name:"PRINTER",col:t.green,frames:["run()"]})]}),e.jsx("div",{style:{...S(!1),marginTop:8},children:r?"run() on Printer":"run() on main"}),e.jsx("div",{style:{fontSize:14,color:r?t.green:t.red,marginTop:6},children:r?"start() asks the JVM for a new thread with its own stack. The new thread calls run(). main goes straight on to its next line.":"run() is just a method. main calls it, waits for it to return, and no second thread is ever made."})]})}const j=[{k:"extends Thread",d:"Your class is a Thread: it inherits start(), join(), getName(), setName() and the rest (Lesson 9.1)."},{k:"public void run()",d:"The thread's work. Override run() (Lesson 10.3): the new thread runs this method and ends when it returns."},{k:"start()",d:"Makes the new thread and has it call run(). Call it once per thread object: a second start() throws IllegalThreadStateException."},{k:"join()",d:"main waits here until that thread has finished. It may throw InterruptedException, so main says throws InterruptedException."}];function E(){const[n,a]=u.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:N,children:"CLICK EACH PART"}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",margin:"8px 0"},children:j.map((r,s)=>e.jsx("button",{onClick:()=>a(s),style:i(n===s,t.blue),children:r.k},r.k))}),e.jsx("div",{style:{fontSize:14,color:t.slate,minHeight:40},children:j[n].d})]})}const y=`public class Main {
    public static void main(String[] args) throws InterruptedException {
        Bell b = new Bell();
        b.setName("Bell");
        System.out.println("Class starts");
        b.start();
        b.join();
        System.out.println("Class ends");
    }
}

class Bell extends Thread {
    public void run() {
        for (int i = 1; i <= 3; i++) {
            System.out.println("Ring " + i + " from " + Thread.currentThread().getName());
        }
    }
}`,k=`class Download extends Thread {
    public void run() {
        System.out.println("Downloading on " + Thread.currentThread().getName());
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Download d = new Download();
        d.setName("Downloader");
        d.run();
        d.join();
        System.out.println("Done on " + Thread.currentThread().getName());
    }
}`,B=k.replace("d.run();","d.start();"),L=`class Greeter extends Thread {
    public void run() {
        System.out.println("Hello from " + getName());
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Greeter g = new Greeter();
        g.setName("G1");
        System.out.println("A");
        g.run();
        System.out.println("B");
        g.start();
        g.join();
        System.out.println("C " + g.isAlive());
    }
}`,I={bell:{id:"bell",kind:"type",title:"The bell thread",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," make a Bell thread that rings three times, each ring saying it came from the thread named Bell, while main says when class starts and, only after the bell has finished, when class ends."]}),show:y,typeLines:[1,6,7,12,13],solution:y,tests:[{expect:`Class starts
Ring 1 from Bell
Ring 2 from Bell
Ring 3 from Bell
Class ends`}],requires:[{re:/extends\s+Thread\b/,msg:"Bell extends Thread."},{re:/\bb\s*\.\s*start\s*\(\s*\)/,msg:"Start the thread with b.start()."}],forbids:[{re:/\bb\s*\.\s*run\s*\(\s*\)/,msg:"b.run() runs on main: call b.start()."}],hints:["Line 1 is the class line: public class Main {","class Bell extends Thread {  then  public void run() {","b.start();  then  b.join();"]},fixRun:{id:"fixRun",kind:"fix",title:"Bug: the download runs on main",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the download should happen on its own thread, so the program must print ",e.jsx("code",{children:"Downloading on Downloader"}),", then ",e.jsx("code",{children:"Done on main"}),". It prints ",e.jsx("code",{children:"Downloading on main"}),": no new thread was made. Find the one word to change."]}),starter:k,solution:B,tests:[{expect:`Downloading on Downloader
Done on main`}],forbids:[{re:/\bd\s*\.\s*run\s*\(\s*\)/,msg:"d.run() is an ordinary call on main."}],hints:["Which call makes a new thread: run() or start()?","d.start(); then d.join(); as before."]},traceRun:{id:"traceRun",kind:"predict",title:"Predict: run() first, then start()",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the same Greeter is first called with ",e.jsx("code",{children:"run()"}),", then started with ",e.jsx("code",{children:"start()"})," and joined. getName() is the thread object's name (G1) either way. What are the four lines?"]}),code:L,solution:`A
Hello from G1
B
Hello from G1
C false`,hints:["g.run() is a plain method call: it prints at once, before B.","After join() the thread has finished, so isAlive() is false."]}},g=I,W=[{label:"The Need",kicker:"ONE THING AT A TIME?",title:"main can do only one thing at a time",blocks:[e.jsx(l,{children:"Every program you have written runs on one path: main, line after line. While main prints 300 hall tickets, nothing else can happen, not even answering a student at the window. Compare one path with two:"}),e.jsx(C,{}),e.jsxs(l,{children:["A ",e.jsx("strong",{children:"thread"})," is one path of execution inside a running program. main is a thread; you can start more, and they run at the same time."]}),e.jsx(R,{}),e.jsx(c,{children:"A process is a running program with its own memory. Threads are paths inside one process: each has its own stack, all share the same objects. More threads = more things at once."})]},{label:"Thread class",kicker:"WAY 1",title:"extends Thread, run(), start()",blocks:[e.jsxs(l,{children:["The first way to make a thread: a class that ",e.jsx("code",{children:"extends Thread"})," and overrides ",e.jsx("code",{children:"run()"}),". Then make an object and call ",e.jsx("code",{children:"start()"}),"."]}),e.jsx(E,{}),e.jsxs(f,{color:t.blue,icon:"🏷️",children:["Give your threads names with ",e.jsx("code",{children:'setName("Bell")'})," (or the constructor ",e.jsx("code",{children:'super("Bell")'}),"). ",e.jsx("code",{children:"Thread.currentThread()"})," is the thread running the current line, and its ",e.jsx("code",{children:"getName()"})," tells you which path you are on. main's thread is called ",e.jsx("code",{children:"main"}),"."]}),e.jsx(c,{children:"extends Thread → override run() → start(). run() is the work; start() is what makes it a new thread."})]},{label:"start vs run",kicker:"THE CLASSIC MISTAKE",title:"start() makes a thread, run() does not",blocks:[e.jsxs(l,{children:["Calling ",e.jsx("code",{children:"run()"})," compiles and prints the same text, so the mistake hides. The thread's name gives it away. Switch between the two calls:"]}),e.jsx(A,{}),e.jsxs(f,{color:t.red,icon:"⚠️",children:["A thread object can be started only once. A second ",e.jsx("code",{children:"start()"})," on the same object throws ",e.jsx("code",{children:"IllegalThreadStateException"}),". To do the job again, make a new thread object."]}),e.jsx(c,{children:"Never call run() yourself. Call start(): the JVM makes a new thread with its own stack, and that thread calls run()."})]},{label:"Code It",kicker:"HANDS ON",title:"Your first threads",blocks:[e.jsx(l,{children:"Type a thread, catch a run() that should be start(), and trace a program that does both."}),g.bell,g.fixRun,g.traceRun,e.jsx(c,{children:"Lab Experiment 5 begins exactly here: a class that extends Thread and prints 1 to 100 from its own run()."})]}],z=[{q:"What is a thread?",options:["A separate program with its own memory","One path of execution inside a running program","A kind of loop","A class that cannot be extended"],answer:1,explain:"Threads are paths inside one process; they share its objects."},{q:"Which call makes a new thread?",options:["t.run()","t.start()","new Thread()","t.join()"],answer:1,explain:"new Thread() only makes the object; start() makes the thread, which then calls run()."},{q:"Printer p extends Thread. main calls p.run(). Which thread runs run()?",options:["A new thread named Printer","main","No thread: it is an error","Both"],answer:1,explain:"run() is an ordinary method call, so it runs on main."},{q:"What does t.join() do?",options:["Starts t","Joins two threads into one","Makes the calling thread wait until t has finished","Stops t at once"],answer:2,explain:"join() waits for the thread to end."}];function $(n){return e.jsx(v,{...n,unitId:"Unit11_1",crumb:"MODULE 11 › LESSON 11.1",title:"Two Things at Once: Threads and the Thread Class",sections:W,quiz:z,next:{title:"Lesson 11.2 — Runnable, join() and sleep()",text:"The job without the worker: implement Runnable, share one job between threads, and make them wait and pause."}})}export{I as EXERCISES,$ as default};
