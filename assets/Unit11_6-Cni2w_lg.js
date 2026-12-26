import{j as e,r as p}from"./index-muF8u6X1.js";import{L as w,P as r,K as o,N as b}from"./Lesson-PmfRnOP-.js";import{T as n,C as c,t as g}from"./CodeExercise-D0OuKm7k.js";import"./programs-BUd-P_wI.js";const d=(s,t=n.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?t:n.border}`,background:s?t:n.card,color:s?"#fff":n.slate}),m={fontFamily:c,fontVariantLigatures:"none",fontSize:13,background:n.codeBg,border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},k=s=>({background:n.termBg,color:s?n.termErr:n.termText,fontFamily:c,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"});function T(){const[s,t]=p.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>t(!1),style:d(!s,n.red),children:"Teller outside Bank"}),e.jsx("button",{onClick:()=>t(!0),style:d(s,n.green),children:"Teller inside Bank"})]}),e.jsx("div",{style:m,children:s?`class Bank {
    private int balance = 0;

    class Teller implements Runnable {      // an inner class
        public void run() {
            balance = balance + 100;          // sees Bank's private field
        }
    }
}`:`class Bank {
    private int balance = 0;
}

class Teller implements Runnable {
    Bank bank;
    public void run() {
        bank.balance = bank.balance + 100;
    }
}`}),e.jsx("div",{style:k(!s),children:s?"Compiles. The Teller belongs to its Bank and may use everything inside it.":"error: The field Bank.balance is not visible"}),e.jsx("div",{style:{fontSize:14,color:n.slate,marginTop:6},children:s?"Teller is only ever used by Bank, so it lives inside Bank: grouped, hidden, and with the key to Bank's private fields.":"balance is private (Lesson 8.4): an outside class can't touch it. You'd need a public setter that anyone could call."})]})}const u=[{k:"static nested",code:`class Bank {
    static class Receipt {
        void print() { ... }
    }
}
Bank.Receipt r = new Bank.Receipt();`,outer:"No: made on its own, like any class.",sees:"Only Bank's static members.",use:"A helper that belongs with Bank but needs no particular bank."},{k:"inner",code:`class Bank {
    private int balance;
    class Teller {
        void pay() { balance += 100; }
    }
}
Bank b = new Bank();
Bank.Teller t = b.new Teller();`,outer:"Yes: every Teller is tied to one Bank object (b.new Teller()).",sees:"Everything in its Bank object, private fields too.",use:"A helper that works on one outer object's data, like a Runnable for that object."},{k:"local",code:`void openBranch() {
    class Clerk {
        void hello() { System.out.println("Hi"); }
    }
    new Clerk().hello();
}`,outer:"Declared inside a method; exists only there.",sees:"The outer object, and the method's local variables if they never change.",use:"A class needed in just one method."},{k:"anonymous",code:`Runnable job = new Runnable() {
    public void run() {
        System.out.println("Ringing");
    }
};
new Thread(job).start();`,outer:"No name: declared and made in one expression.",sees:"Like a local class.",use:"A one-off Runnable or listener. (A lambda, () -> ..., is a shorter form you will meet later.)"}];function f(){const[s,t]=p.useState(1),a=u[s];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:u.map((i,l)=>e.jsx("button",{onClick:()=>t(l),style:d(s===l,n.purple),children:i.k},i.k))}),e.jsx("div",{style:m,children:a.code}),e.jsxs("div",{style:{fontSize:14,color:n.slate,lineHeight:1.6},children:[e.jsxs("div",{children:[e.jsx("strong",{children:"Needs an outer object?"})," ",a.outer]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Can use:"})," ",a.sees]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Use it for:"})," ",a.use]})]})]})}function y(){const[s,t]=p.useState(0),a=[{name:"b1",bal:500},{name:"b2",bal:900}];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{fontSize:13.5,color:n.slate},children:"Which bank is the Teller made from?"}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",margin:"6px 0"},children:a.map((i,l)=>e.jsxs("button",{onClick:()=>t(l),style:d(s===l,n.teal),children:[i.name,".new Teller()"]},i.name))}),e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"center"},children:[a.map((i,l)=>e.jsxs("div",{style:{border:`2px solid ${s===l?n.teal:n.border}`,borderRadius:10,padding:"6px 12px",fontFamily:c,fontSize:13,background:s===l?g(n.teal,"10"):n.card},children:["Bank ",i.name,e.jsx("br",{}),"balance = ",i.bal]},i.name)),e.jsxs("div",{style:{border:`2px solid ${n.purple}`,borderRadius:10,padding:"6px 12px",fontFamily:c,fontSize:13},children:["Teller",e.jsx("br",{}),e.jsxs("span",{style:{color:n.purple},children:["Bank.this ➜ ",a[s].name]})]})]}),e.jsx("div",{style:{...k(!1),marginTop:8},children:`teller.show();   // prints balance ${a[s].bal}`}),e.jsxs("div",{style:{fontSize:14,color:n.slate,marginTop:6},children:["An inner object carries a hidden reference to the object it was made from, written ",e.jsx("code",{children:"Bank.this"}),". When Teller says ",e.jsx("code",{children:"balance"}),", Java reads ",e.jsx("code",{children:"Bank.this.balance"}),"."]})]})}const x=`class Bank {
    private int balance = 0;

    synchronized void deposit(int amount) {
        balance = balance + amount;
    }

    int getBalance() {
        return balance;
    }

    class Teller implements Runnable {
        public void run() {
            for (int i = 0; i < 5; i++) {
                deposit(100);
            }
        }
    }

    static class Receipt {
        static void print(int amount) {
            System.out.println("Receipt: balance " + amount);
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Bank bank = new Bank();
        Thread t1 = new Thread(bank.new Teller(), "Teller 1");
        Thread t2 = new Thread(bank.new Teller(), "Teller 2");
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        Bank.Receipt.print(bank.getBalance());
    }
}`,j=`class School {
    private String name = "Green Valley School";

    static class Bell implements Runnable {
        public void run() {
            System.out.println("Bell rings at " + name);
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        School s = new School();
        Thread t = new Thread(new School.Bell());
        t.start();
        t.join();
    }
}`,v=j.replace("    static class Bell","    class Bell").replace("new Thread(new School.Bell())","new Thread(s.new Bell())"),B=`class Outer {
    int x = 1;

    class Inner {
        int x = 2;

        void show(int x) {
            System.out.println(x + " " + this.x + " " + Outer.this.x);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Outer o = new Outer();
        Outer.Inner in = o.new Inner();
        in.show(3);
        o.x = 10;
        in.show(4);
    }
}`,S={tellers:{id:"tellers",kind:"type",title:"Tellers inside the bank",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," two teller threads each pay 100 rupees five times into one bank's private balance, using an inner class that implements Runnable; then a static nested Receipt class prints the final balance (1000)."]}),show:x,typeLines:[12,20,28,30,36],solution:x,tests:[{expect:"Receipt: balance 1000"}],requires:[{re:/bank\s*\.\s*new\s+Teller\s*\(/,msg:"An inner object is made from its outer object: bank.new Teller()."},{re:/static\s+class\s+Receipt/,msg:"Receipt is a static nested class."}],hints:["class Teller implements Runnable {  and  static class Receipt {","Line 28 is the main method line: public static void main(String[] args) throws InterruptedException {",'Thread t1 = new Thread(bank.new Teller(), "Teller 1");  and  Bank.Receipt.print(bank.getBalance());']},fixBell:{id:"fixBell",kind:"fix",title:"Bug: the static bell can't see the school",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the bell thread must print ",e.jsx("code",{children:"Bell rings at Green Valley School"}),", the name of its own School object. It doesn't compile: a ",e.jsx("em",{children:"static"})," nested class has no School object, so it has no ",e.jsx("code",{children:"name"}),". Make Bell an inner class and make it from the school ",e.jsx("code",{children:"s"}),"."]}),starter:j,solution:v,tests:[{expect:"Bell rings at Green Valley School"}],requires:[{re:/\bs\s*\.\s*new\s+Bell\s*\(/,msg:"Make the inner Bell from the school: s.new Bell()."}],hints:["Remove the word static from class Bell.","An inner class needs its outer object: new Thread(s.new Bell())"]},traceShadow:{id:"traceShadow",kind:"predict",title:"Predict: three x's",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a parameter, the Inner object and the Outer object each have an ",e.jsx("code",{children:"x"}),". ",e.jsx("code",{children:"this.x"})," is Inner's; ",e.jsx("code",{children:"Outer.this.x"})," is the outer object's. show is called, the outer x changes to 10, and show is called again. What are the two lines?"]}),code:B,solution:`3 2 1
4 2 10`,hints:["Plain x is the nearest one: the parameter.","Outer.this is the very object o, so after o.x = 10 it reads 10."]}},h=S,R=[{label:"The Need",kicker:"A CLASS THAT BELONGS TO ANOTHER",title:"A Runnable that needs private data",blocks:[e.jsx(r,{children:"A thread's job often works on one object's data: a Teller pays into one Bank. As a separate class it can't touch Bank's private fields. Move it inside:"}),e.jsx(T,{}),e.jsxs(o,{children:["A class declared inside another class is a ",e.jsx("strong",{children:"nested class"}),". It groups a helper with the only class that uses it, and can reach that class's private members."]})]},{label:"Four Kinds",kicker:"NESTED VS INNER",title:"static nested, inner, local, anonymous",blocks:[e.jsxs(r,{children:["Nested classes come in two families. ",e.jsx("strong",{children:"Static nested"})," classes are marked ",e.jsx("code",{children:"static"})," and stand alone. ",e.jsx("strong",{children:"Inner"})," classes (no static) belong to an object of the outer class; local and anonymous classes are special inner classes. Compare:"]}),e.jsx(f,{}),e.jsxs(b,{color:n.purple,icon:"📜",children:["The rule in one line: a static nested class is like a ",e.jsx("code",{children:"static"})," method (no outer object, only static members); an inner class is like an instance method (it has an outer object and sees its fields)."]}),e.jsxs(o,{children:["Static nested: ",e.jsx("code",{children:"new Outer.Nested()"}),", no outer object. Inner: ",e.jsx("code",{children:"outer.new Inner()"}),", tied to that outer object."]})]},{label:"Outer.this",kicker:"THE HIDDEN LINK",title:"Which outer object?",blocks:[e.jsx(r,{children:"Two banks, one Teller class. Which balance does a Teller use? The one of the bank it was made from:"}),e.jsx(y,{}),e.jsxs(b,{color:n.blue,icon:"🧵",children:["That's why an inner class makes a good Runnable: ",e.jsx("code",{children:"new Thread(bank.new Teller())"})," gives the thread a job that already knows its bank. An anonymous ",e.jsxs("code",{children:["new Runnable() ","{ ... }"]})," does the same in one go."]}),e.jsx(o,{children:"Every inner object keeps a link to its outer object, Outer.this. A static nested object has none."})]},{label:"Code It",kicker:"HANDS ON",title:"Classes inside classes",blocks:[e.jsx(r,{children:"Type tellers as an inner class beside a static nested receipt, fix a static class that needs an object, and trace three x's."}),h.tellers,h.fixBell,h.traceShadow,e.jsx(o,{children:"Exam answers on nested vs inner classes: definition, the two kinds with code, how each is created, and what each can access."})]}],I=[{q:"How is an inner (non-static) class Teller of Bank created?",options:["new Bank.Teller()","bank.new Teller()","Teller.new Bank()","new Teller(Bank)"],answer:1,explain:"An inner object needs its outer object: outerObject.new Inner()."},{q:"A static nested class can use the outer class's…",options:["instance fields","static members only","everything","nothing"],answer:1,explain:"It has no outer object, so only static members are reachable."},{q:"Inside an inner class, Outer.this means…",options:["The inner object","The outer object this inner object belongs to","The Outer class itself","A new Outer object"],answer:1,explain:"It is the hidden link to the enclosing object."},{q:"new Runnable() { public void run() { ... } } is…",options:["An error: interfaces can't be created","An anonymous class","A static nested class","A lambda"],answer:1,explain:"A class with no name, declared and created in one expression."}];function C(s){return e.jsx(w,{...s,unitId:"Unit11_6",crumb:"MODULE 11 › LESSON 11.6",title:"Classes Inside Classes: Nested and Inner",sections:R,quiz:I,next:{title:"Lesson 11.7 — Capstone: The Ticket Rush",text:"Three booking windows, one hall, a race that oversells it, and the locks that make every ticket count."}})}export{S as EXERCISES,C as default};
