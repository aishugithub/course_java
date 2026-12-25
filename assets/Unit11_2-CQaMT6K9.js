import{j as e,r as x}from"./index-BBA-k3iv.js";import{L as v,P as h,K as c,N as j}from"./Lesson-D8n16b2K.js";import{T as n,C as o,t as g}from"./CodeExercise-UW3DOjoI.js";import"./programs-DqY4jRIF.js";const l=(t,s=n.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${t?s:n.border}`,background:t?s:n.card,color:t?"#fff":n.slate}),p={fontFamily:o,fontVariantLigatures:"none",fontSize:13,background:n.codeBg,border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},y=t=>({background:n.termBg,color:t?n.termErr:n.termText,fontFamily:o,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"});function S(){const[t,s]=x.useState("thread"),r=t==="thread";return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>s("thread"),style:l(r,n.red),children:"extends Device, Thread"}),e.jsx("button",{onClick:()=>s("run"),style:l(!r,n.green),children:"extends Device implements Runnable"})]}),e.jsx("div",{style:p,children:r?`class Alarm extends Device, Thread {     // an alarm IS a Device...
    public void run() { ring(); }
}`:`class Alarm extends Device implements Runnable {
    public void run() { ring(); }
}

Thread t = new Thread(new Alarm());      // a Thread runs the job
t.start();`}),e.jsx("div",{style:y(r),children:r?'error: Syntax error on token ",": a class extends only ONE class':"Compiles. Alarm keeps its parent Device and still has a job a thread can run."}),e.jsx("div",{style:{fontSize:14,color:n.slate,marginTop:6},children:r?"Java has single inheritance (Lesson 9.3). A class that already extends something cannot extend Thread too.":"Runnable is an interface (Lesson 9.5) with one method, run(). A class can implement it whatever it extends."})]})}function R(){const[t,s]=x.useState(2),r=["Counter A","Counter B","Counter C"].slice(0,t);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:13.5,color:n.slate},children:"Threads given the same job:"}),[1,2,3].map(a=>e.jsx("button",{onClick:()=>s(a),style:l(t===a,n.blue),children:a},a))]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",marginTop:10},children:[e.jsxs("div",{style:{border:`2px solid ${n.purple}`,borderRadius:10,padding:"8px 12px",background:g(n.purple,"0C"),fontFamily:o,fontSize:13},children:["📋 SellTickets job",e.jsx("br",{}),e.jsx("span",{style:{fontSize:11.5,color:n.purple},children:"implements Runnable"})]}),e.jsx("div",{style:{color:n.muted},children:"given to ▶"}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:r.map(a=>e.jsxs("div",{style:{border:`2px solid ${n.blue}`,borderRadius:10,padding:"8px 12px",fontFamily:o,fontSize:13,background:n.card},children:["👷 ",a]},a))})]}),e.jsx("div",{style:p,children:`SellTickets job = new SellTickets();
${r.map((a,i)=>`Thread t${i+1} = new Thread(job, "${a}");`).join(`
`)}
${r.map((a,i)=>`t${i+1}.start();`).join(" ")}`}),e.jsxs("div",{style:{fontSize:14,color:n.slate},children:["One job object, ",t," worker",t>1?"s":"",". All of them run the same run() on the same object, so they share its fields. That's useful (one pile of tickets) and dangerous (Lesson 11.4)."]})]})}function E(){const[t,s]=x.useState(!1),r=t?["Worker: packing 1","Worker: packing 2","Worker: packing 3","main: all 3 boxes packed"]:["main: all 0 boxes packed","Worker: packing 1","Worker: packing 2","Worker: packing 3"];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>s(!1),style:l(!t,n.red),children:"no join()"}),e.jsx("button",{onClick:()=>s(!0),style:l(t,n.green),children:"w.join()"})]}),e.jsx("div",{style:p,children:`w.start();${t?`
w.join();                     // main waits here`:""}
System.out.println("main: all " + job.packed + " boxes packed");`}),e.jsx("div",{style:{display:"grid",gap:4},children:[["main",n.navy,t?[[0,8,"waits"],[80,100,"prints"]]:[[0,15,"prints"]]],["Worker",n.green,[[5,80,"packs, sleep(200) between boxes"]]]].map(([a,i,u])=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsx("div",{style:{width:60,fontFamily:o,fontSize:12},children:a}),e.jsx("div",{style:{position:"relative",flex:1,height:22,background:n.deep,borderRadius:6},children:u.map(([b,k,d])=>e.jsx("div",{style:{position:"absolute",left:`${b}%`,width:`${k-b}%`,top:0,bottom:0,background:g(d==="waits"?n.muted:i,"40"),border:`1.5px solid ${d==="waits"?n.muted:i}`,borderRadius:6,fontSize:11,padding:"2px 6px",overflow:"hidden",whiteSpace:"nowrap"},children:d},d))})]},a))}),e.jsx("div",{style:{...y(!1),marginTop:8},children:r.join(`
`)}),e.jsx("div",{style:{fontSize:14,color:t?n.green:n.red,marginTop:6},children:t?"join() holds main until the worker's run() has returned, so the count is complete.":"main goes on at once and reads the count before the worker has packed anything."})]})}const w=`class Countdown implements Runnable {
    public void run() {
        for (int i = 3; i >= 1; i--) {
            System.out.println(Thread.currentThread().getName() + ": " + i);
            try {
                Thread.sleep(100);
            } catch (InterruptedException e) {
                System.out.println("Interrupted");
            }
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Countdown job = new Countdown();
        Thread t = new Thread(job, "Rocket");
        t.start();
        t.join();
        System.out.println("Lift off!");
    }
}`,T=`class Adder implements Runnable {
    int sum = 0;

    public void run() {
        for (int i = 1; i <= 100; i++) {
            sum = sum + i;
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Adder job = new Adder();
        Thread t = new Thread(job, "Adder");
        t.start();
        System.out.println("Sum of 1 to 100 = " + job.sum);
    }
}`,A=T.replace(`        t.start();
`,`        t.start();
        t.join();
`),f=`class Greeting implements Runnable {
    public void run() {
        String me = Thread.currentThread().getName();
        for (int i = 1; i <= 3; i++) {
            System.out.println(me + " says hello " + i);
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Greeting job = new Greeting();
        Thread a = new Thread(job, "Asha");
        Thread b = new Thread(job, "Ravi");
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("Both said hello");
    }
}`,I=t=>t.replace(/\r/g,"").split(`
`).map(s=>s.trimEnd()).filter(Boolean),C=t=>{const s=I(t);for(const r of["Asha","Ravi"]){const a=s.filter(i=>i.startsWith(r+" "));if(a.length!==3||a.some((i,u)=>i!==`${r} says hello ${u+1}`))return`${r} should say hello 1, 2, 3, in that order. Is the thread named "${r}" and started?`}return s[s.length-1]!=="Both said hello"?"The last line should be Both said hello: join() both threads before it.":s.length!==7?`Expected 7 lines, got ${s.length}.`:null},W={timer:{id:"timer",kind:"type",title:"A countdown job",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," count down 3, 2, 1 on a thread named Rocket, pausing a tenth of a second between numbers, and print ",e.jsx("code",{children:"Lift off!"})," only once the countdown has finished."]}),show:w,typeLines:[1,6,15,17,19],solution:w,tests:[{expect:`Rocket: 3
Rocket: 2
Rocket: 1
Lift off!`}],requires:[{re:/implements\s+Runnable\b/,msg:"Countdown implements Runnable."},{re:/Thread\s*\.\s*sleep\s*\(/,msg:"Pause with Thread.sleep(100);"}],hints:["Line 15 is the main method line: public static void main(String[] args) throws InterruptedException {","class Countdown implements Runnable {  and  Thread.sleep(100);",'Thread t = new Thread(job, "Rocket");  then  t.join();']},fixSum:{id:"fixSum",kind:"fix",title:"Bug: the sum is 0",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a thread adds up 1 to 100, and main must print ",e.jsx("code",{children:"Sum of 1 to 100 = 5050"}),". It prints 0: main reads the sum before the thread has done its work. Make main wait."]}),starter:T,solution:A,tests:[{expect:"Sum of 1 to 100 = 5050"}],requires:[{re:/\bt\s*\.\s*join\s*\(\s*\)/,msg:"Wait for the thread with t.join(); before printing."}],hints:["Which call makes main wait for a thread?","t.join(); right after t.start();"]},twoHello:{id:"twoHello",kind:"type",title:"One job, two threads",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," give one Greeting job to two threads, Asha and Ravi, so each says hello three times, and print ",e.jsx("code",{children:"Both said hello"})," after both have finished. Their lines may come in either order, or mixed."]}),show:f,typeLines:[3,13,14,16,18],solution:f,expectNote:{sample:`Asha says hello 1
Asha says hello 2
Asha says hello 3
Ravi says hello 1
Ravi says hello 2
Ravi says hello 3
Both said hello`,note:"Asha's and Ravi's lines may change places or mix. Each keeps 1, 2, 3 in order, and the last line is always last."},tests:[{label:"Both threads",check:C}],requires:[{re:/new\s+Thread\s*\(\s*job\s*,\s*"Ravi"\s*\)/,msg:`Give the same job to Ravi's thread: new Thread(job, "Ravi").`}],hints:["String me = Thread.currentThread().getName();",'Thread a = new Thread(job, "Asha");  and  Thread b = new Thread(job, "Ravi");',"b.start();  and  b.join();"]}},m=W,L=[{label:"The Need",kicker:"WAY 2",title:"When your class already has a parent",blocks:[e.jsxs(h,{children:["Lesson 11.1's way needs ",e.jsx("code",{children:"extends Thread"}),". But an Alarm is a Device first. Try giving it two parents:"]}),e.jsx(S,{}),e.jsxs(c,{children:["Runnable separates the ",e.jsx("em",{children:"job"})," (run()) from the ",e.jsx("em",{children:"worker"})," (the Thread). implement Runnable, then pass the job to ",e.jsx("code",{children:"new Thread(job)"}),"."]})]},{label:"Job & Workers",kicker:"ONE JOB, MANY THREADS",title:'new Thread(job, "name")',blocks:[e.jsx(h,{children:"A Runnable is not a thread. It is a job card. Hand the same card to as many threads as you like:"}),e.jsx(R,{}),e.jsx("div",{style:{...p,whiteSpace:"pre-wrap"},children:`new Thread(job)            // name chosen by Java: Thread-0, Thread-1, ...
new Thread(job, "Asha")    // your own name`}),e.jsxs(j,{color:n.blue,icon:"📊",children:["Extend Thread or implement Runnable? Prefer ",e.jsx("strong",{children:"Runnable"}),": your class stays free to extend another class, and one job can be shared by many threads. Extend Thread only for a quick thread that needs nothing else."]}),e.jsx(c,{children:"Every thread made from the same Runnable object runs the same run() on the same fields."})]},{label:"join & sleep",kicker:"WAIT AND PAUSE",title:"join() waits, sleep() pauses",blocks:[e.jsxs(h,{children:[e.jsx("code",{children:"t.join()"})," makes the ",e.jsx("em",{children:"calling"})," thread wait for t to finish. ",e.jsx("code",{children:"Thread.sleep(200)"})," pauses the ",e.jsx("em",{children:"current"})," thread for 200 milliseconds and lets others run. Switch join on and off:"]}),e.jsx(E,{}),e.jsxs(j,{color:n.red,icon:"⚠️",children:["Both may throw ",e.jsx("code",{children:"InterruptedException"})," (a checked exception, Lesson 10.5). main can say ",e.jsx("code",{children:"throws InterruptedException"}),", but ",e.jsx("code",{children:"run()"})," cannot add a throws clause (it overrides Runnable's run(), which throws nothing), so inside run() use ",e.jsxs("code",{children:["try ","{"," Thread.sleep(100); ","}"," catch (InterruptedException e) ","{"," ... ","}"]}),"."]}),e.jsx(c,{children:"Start the threads first, then join() them. sleep() is for pauses, never for waiting on another thread: only join() is sure."})]},{label:"Code It",kicker:"HANDS ON",title:"Jobs, workers and waiting",blocks:[e.jsx(h,{children:"Type a countdown job, make main wait for a sum, and share one job between two threads."}),m.timer,m.fixSum,m.twoHello,e.jsxs(c,{children:["Lab Experiment 5's second thread is exactly this: a class that implements Runnable, given to ",e.jsx("code",{children:"new Thread(...)"}),"."]})]}],N=[{q:"Why is implementing Runnable often better than extending Thread?",options:["Runnable threads are faster","The class can still extend another class","Runnable needs no run() method","Thread is deprecated"],answer:1,explain:"Java allows one parent class; an interface leaves that slot free."},{q:"Countdown implements Runnable. How do you run it on a new thread?",options:["new Countdown().start()","new Thread(new Countdown()).start()","new Countdown().run()","Thread.run(new Countdown())"],answer:1,explain:"A Runnable has no start(): give it to a Thread and start the Thread."},{q:"Inside run(), Thread.sleep(100) needs…",options:["throws InterruptedException on run()","a try/catch for InterruptedException","nothing","a synchronized block"],answer:1,explain:"run() overrides a method with no throws clause, so it must catch the checked exception."},{q:"main calls t.start() and then prints a field t's job fills in. To be sure the field is complete, main must first call…",options:["t.sleep()","t.run()","t.join()","Thread.yield()"],answer:2,explain:"join() waits until the thread has finished its run()."}];function O(t){return e.jsx(v,{...t,unitId:"Unit11_2",crumb:"MODULE 11 › LESSON 11.2",title:"Runnable, join() and sleep()",sections:L,quiz:N,next:{title:"Lesson 11.3 — A Thread's Life Cycle",text:"NEW, RUNNABLE, BLOCKED, WAITING, TERMINATED: follow one thread from birth to end, and ask it where it is."}})}export{W as EXERCISES,O as default};
