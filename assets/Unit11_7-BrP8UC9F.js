import{j as e,r as c}from"./index-Np51j4lV.js";import{L as b,P as w,K as u,N as k,b as j}from"./Lesson-BRZbfFH9.js";import{T as t,C as m,M as v,t as T}from"./CodeExercise-CSH4zE9m.js";import"./programs-CtvFalFC.js";const p=(n,a=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?a:t.border}`,background:n?a:t.card,color:n?"#fff":t.slate}),S={fontFamily:m,fontVariantLigatures:"none",fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},g=n=>({background:t.termBg,color:n?t.termErr:t.termText,fontFamily:m,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"}),W=[["Three windows selling at the same time","threads, start()","11.1"],["One job (serve my queue) given to each window","Runnable, new Thread(job, name)","11.2"],["Report only after every window has closed","join()","11.2"],["Never sell a seat twice, never more than 50","a lock around the seat check","11.4, 11.5"],["The lock always given back","lock() ... finally unlock()","11.5"],["Each window's job works on its own hall","inner class Window, hall.new Window(...)","11.6"]];function R(){const[n,a]=c.useState({});return e.jsxs("div",{style:{display:"grid",gap:6,margin:"6px 0 10px"},children:[W.map(([l,d,o],i)=>e.jsxs("div",{onClick:()=>a({...n,[i]:!n[i]}),style:{cursor:"pointer",display:"flex",gap:10,alignItems:"center",border:`1.5px solid ${n[i]?t.green:t.border}`,borderRadius:10,padding:"8px 12px",background:n[i]?T(t.green,"0A"):t.card},children:[e.jsx("span",{style:{fontSize:18},children:n[i]?"✅":"⬜"}),e.jsx("span",{style:{flex:1,fontSize:14},children:l}),n[i]&&e.jsx("span",{style:{fontFamily:m,fontSize:12.5,color:t.green},children:d}),e.jsx("span",{style:{fontFamily:v,fontSize:11,color:t.bronze},children:o})]},l)),e.jsx("div",{style:{fontSize:13,color:t.muted},children:"Name the tool for each need, then tap to check."})]})}const y=[{t:"v1: one window, no threads",why:"Works, but customers at windows 2 and 3 wait for window 1's whole queue.",code:`for (int i = 0; i < 60; i++) {
    hall.book();
}`,out:`Sold: 50
Refused: 10`},{t:"v2: three window threads, no lock",why:"Fast, and wrong: windows read the same seat count and overwrite each other. The hall sells seats it doesn't have.",code:`Thread w1 = new Thread(hall.new Window(20), "Window 1");
Thread w2 = new Thread(hall.new Window(20), "Window 2");
Thread w3 = new Thread(hall.new Window(20), "Window 3");
w1.start(); w2.start(); w3.start();
w1.join();  w2.join();  w3.join();`,out:`Sold: 58
Refused: 2   (50 seats!)`},{t:"v3: three threads, book() locked",why:"The check (seats left?) and the update happen with no other window in between: exactly 50 sold.",code:`void book() {
    lock.lock();
    try {
        if (seatsLeft > 0) { ... sell ... } else { refused++; }
    } finally {
        lock.unlock();
    }
}`,out:`Sold: 50
Refused: 10`}];function L(){const[n,a]=c.useState(0),l=y[n];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:y.map((d,o)=>e.jsx("button",{onClick:()=>a(o),style:p(n===o,o===1?t.red:t.blue),children:d.t},d.t))}),e.jsx("div",{style:S,children:l.code}),e.jsx("div",{style:g(n===1),children:l.out}),e.jsx("div",{style:{fontSize:14,color:t.slate,marginTop:6},children:l.why})]})}function E(n,a,l){const d=a.map((i,r)=>({name:`Window ${r+1}`,left:i,sold:0,refused:0,temp:null}));let o=l;for(let i=0;i<1e4&&d.some(r=>r.left>0||r.temp!==null);i++){const r=d.filter(h=>h.left>0||h.temp!==null),s=r[Math.floor(Math.random()*r.length)];if(s.temp!==null){o=s.temp-1,s.sold++,s.temp=null;continue}s.left--,o>0?n?(o--,s.sold++):s.temp=o:s.refused++}return{w:d,seatsLeft:o}}function z(){const[n,a]=c.useState(!1),[l,d]=c.useState(3),[o,i]=c.useState(null),r=o?o.w.reduce((s,h)=>s+h.sold,0):0;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("button",{onClick:()=>{a(!1),i(null)},style:p(!n,t.red),children:"no lock"}),e.jsx("button",{onClick:()=>{a(!0),i(null)},style:p(n,t.green),children:"lock in book()"}),e.jsx("span",{style:{fontSize:13.5,color:t.slate,marginLeft:8},children:"windows:"}),[2,3,4].map(s=>e.jsx("button",{onClick:()=>{d(s),i(null)},style:p(l===s,t.blue),children:s},s)),e.jsx("button",{onClick:()=>i(E(n,Array(l).fill(20),50)),style:j(t.navy,"#fff"),children:"▶ Open the booking"})]}),e.jsx("div",{style:{fontSize:13,color:t.muted,marginTop:4},children:"50 seats, 20 customers at each window."}),o&&e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginTop:10},children:o.w.map(s=>e.jsxs("div",{style:{border:`1.5px solid ${t.blue}`,borderRadius:10,padding:"6px 10px",fontSize:13,background:t.card},children:[e.jsx("strong",{children:s.name}),e.jsx("br",{}),"sold ",s.sold," · refused ",s.refused]},s.name))}),e.jsx("div",{style:{...g(r>50),marginTop:8},children:`Booking closed
Sold: ${r}
Refused: ${o.w.reduce((s,h)=>s+h.refused,0)}
Seats left: ${o.seatsLeft}`}),e.jsx("div",{style:{fontSize:14,color:r>50?t.red:t.green,marginTop:6},children:r>50?`${r-50} customers hold tickets for seats that don't exist. Press again: the number changes every time.`:"Exactly 50 sold, however the windows take turns. Which window sold how many still changes from run to run."})]})]})}const f=`import java.util.concurrent.locks.ReentrantLock;

class Hall {
    private int seatsLeft;
    private int sold = 0;
    private int refused = 0;
    private final ReentrantLock lock = new ReentrantLock();

    Hall(int seats) {
        seatsLeft = seats;
    }

    void book() {
        lock.lock();
        try {
            if (seatsLeft > 0) {
                int left = seatsLeft;
                Thread.yield();
                seatsLeft = left - 1;
                sold++;
            } else {
                refused++;
            }
        } finally {
            lock.unlock();
        }
    }

    void report() {
        System.out.println("Sold: " + sold);
        System.out.println("Refused: " + refused);
        System.out.println("Seats left: " + seatsLeft);
    }

    class Window implements Runnable {
        int customers;

        Window(int customers) {
            this.customers = customers;
        }

        public void run() {
            for (int i = 0; i < customers; i++) {
                book();
            }
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Hall hall = new Hall(50);
        Thread w1 = new Thread(hall.new Window(20), "Window 1");
        Thread w2 = new Thread(hall.new Window(20), "Window 2");
        Thread w3 = new Thread(hall.new Window(20), "Window 3");
        w1.start();
        w2.start();
        w3.start();
        w1.join();
        w2.join();
        w3.join();
        System.out.println("Booking closed");
        hall.report();
    }
}`,O=f.replace(`        Thread w3 = new Thread(hall.new Window(20), "Window 3");
        w1.start();
        w2.start();
        w3.start();
        w1.join();
        w2.join();
        w3.join();`,`        Thread w3 = new Thread(hall.new Window(20), "Window 3");
        Thread w4 = new Thread(hall.new Window(30), "Window 4");
        w1.start();
        w2.start();
        w3.start();
        w4.start();
        w1.join();
        w2.join();
        w3.join();
        w4.join();`),N={rush:{id:"rush",kind:"type",title:"The Ticket Rush",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," three booking windows (threads), 20 customers each, sell from one hall of 50 seats at the same time. No seat may be sold twice: the report must say 50 sold, 10 refused, 0 left, every run, and it must come only after all windows have closed."]}),show:f,typeLines:[14,25,35,53,61,62],solution:f,tests:[{expect:`Booking closed
Sold: 50
Refused: 10
Seats left: 0`}],requires:[{re:/finally\s*\{\s*lock\s*\.\s*unlock\s*\(\s*\)/,msg:"Give the lock back in finally."},{re:/hall\s*\.\s*new\s+Window\s*\(/,msg:"Make each Window from the hall: hall.new Window(20)."}],timeoutMs:8e3,hints:["lock.lock();  at the top of book(), and  lock.unlock();  in finally.",'class Window implements Runnable {  and  Thread w1 = new Thread(hall.new Window(20), "Window 1");','w3.join();  then line 62: System.out.println("Booking closed");']},rush4:{id:"rush4",kind:"modify",title:"Open a fourth window",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the queue is long: open a fourth window, named Window 4, with 30 customers. The hall still has 50 seats, so the report must say ",e.jsx("code",{children:"Sold: 50"}),", ",e.jsx("code",{children:"Refused: 40"}),", ",e.jsx("code",{children:"Seats left: 0"}),", after all four windows have closed."]}),starter:f,solution:O,tests:[{expect:`Booking closed
Sold: 50
Refused: 40
Seats left: 0`}],requires:[{re:/new\s+Window\s*\(\s*30\s*\)/,msg:"Window 4 has 30 customers: hall.new Window(30)."},{re:/w4\s*\.\s*join\s*\(\s*\)/,msg:"Wait for the fourth window too: w4.join();"}],timeoutMs:8e3,hints:["Three lines to add: make w4, start it, join it.",'Thread w4 = new Thread(hall.new Window(30), "Window 4");']}},x=N,q=[{label:"The Mission",kicker:"CAPSTONE",title:"Fifty seats, three windows, one rush",blocks:[e.jsx(w,{children:"A new film opens. The hall has 50 seats. Three booking windows open at the same moment, with 20 customers at each. Your program sells the tickets: fast (all windows at once) and right (never seat 51). Here's what it needs and where you learned it:"}),e.jsx(R,{}),e.jsx(u,{children:"Threads give speed; locks give correctness; join gives a report you can trust."})]},{label:"Build in Steps",kicker:"ONE IDEA AT A TIME",title:"One window, three windows, three locked windows",blocks:[e.jsx(w,{children:"Three versions, each adding one idea. Look at v2's output closely:"}),e.jsx(L,{}),e.jsx(u,{children:"The bug in v2 is not in any single line: every line is right on its own. It is in the timing between threads, which is why races are found by thinking, not by reading."})]},{label:"Play It",kicker:"OPEN THE BOOKING",title:"Run the rush",blocks:[e.jsx(w,{children:"A simulation of the same program: each press shuffles the order in which windows take turns. Run it a few times without the lock, then with it, and with more windows:"}),e.jsx(z,{}),e.jsx(k,{color:t.blue,icon:"📊",children:"With the lock, the totals never change, but how many each window sold does. That's normal: the scheduler decides who serves the next customer. A thread program must be right in every order."}),e.jsx(u,{children:"Test a thread program more than once. A race that hides in one run shows up in the next."})]},{label:"Code It",kicker:"THE FULL PROGRAM",title:"Sell every seat once",blocks:[e.jsx(w,{children:"Type the full booking system, then open a fourth window. Module 11 in one program: Runnable, inner class, threads, join, ReentrantLock."}),x.rush,x.rush4,e.jsxs(k,{color:t.purple,icon:"🚀",children:["Upgrades to try on your own: give book() a window name and print who sold the last seat; use ",e.jsx("code",{children:"lock.tryLock()"})," so a window that finds the lock busy serves a waiting snack queue instead; replace the ReentrantLock with a ",e.jsx("code",{children:"synchronized"})," book() and check the totals are the same."]}),e.jsx(u,{children:"Lab Experiments 5 and 7 are smaller versions of this: threads that count, and a counter that must not lose updates."})]}],I=[{q:"Without the lock, the hall sold 58 tickets for 50 seats. Why?",options:["Too many customers","Windows read the same seatsLeft and overwrote each other's update","join() was missing","The threads had low priority"],answer:1,explain:"A race on the shared seat count: lost updates."},{q:"Why does main call join() on every window before report()?",options:["To start them","So the report is printed only after every window has finished","To lock the hall","It is optional"],answer:1,explain:"Without join, main could print while windows are still selling."},{q:"Why is unlock() in finally?",options:["It is faster","So the lock is given back even if book() throws","finally runs first","Java requires it"],answer:1,explain:"A lock that is never returned blocks every other window for ever."},{q:"With the lock, run twice: what can change between runs?",options:["The total sold","How many each window sold","Seats left","Nothing at all"],answer:1,explain:"Totals are fixed; the order of turns is the scheduler's."}];function H(n){return e.jsx(b,{...n,unitId:"Unit11_7",crumb:"MODULE 11 › LESSON 11.7",title:"Capstone: The Ticket Rush",sections:q,quiz:I,next:{title:"Theory Corner — Threads and Synchronization",text:"The thread life cycle, two ways to make a thread, synchronization and ReentrantLock: exam answers, part by part."}})}export{N as EXERCISES,H as default};
