import{j as e,r as d}from"./index-CtHOPe_a.js";import{L as I,P as m,K as b,N as F,C as W,b as w}from"./Lesson-BGwfxeQk.js";import{T as n,M as B,t as T,C as g}from"./CodeExercise-BHfcbZHA.js";import"./programs-DUjQPbDE.js";const N=(t,c=n.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${t?c:n.border}`,background:t?c:n.card,color:t?"#fff":n.slate}),x=[["Each account has a number, an owner and a balance, hidden from other classes","private fields","Lesson 8.4"],["Account numbers 1001, 1002, … handed out automatically","a static counter","Lessons 4.4, 8.5"],['Accounts are opened only through Account.open("Asha")',"private constructor + factory method","Lessons 8.3, 8.5"],["The constructor's parameters have the same names as the fields","this.owner = owner","Lesson 8.2"],["withdraw refuses overdrafts and tells the caller","a method returning boolean","Lessons 8.1, 8.4"],["deposit ignores zero or negative amounts","a checking method","Lesson 8.4"]];function z(){const[t,c]=d.useState({}),i=Object.values(t).filter(Boolean).length;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[x.map(([l,a,y],s)=>e.jsxs("div",{onClick:()=>c({...t,[s]:!t[s]}),style:{cursor:"pointer",display:"flex",gap:10,alignItems:"flex-start",border:`1.5px solid ${t[s]?n.green:n.border}`,borderRadius:10,padding:"8px 12px",marginBottom:6,background:t[s]?T(n.green,"08"):n.card},children:[e.jsx("span",{style:{fontSize:17,color:t[s]?n.green:n.muted},children:t[s]?"☑":"☐"}),e.jsxs("div",{style:{flex:1},children:[e.jsx("div",{style:{fontSize:14.5},children:l}),t[s]?e.jsxs("div",{style:{fontSize:13,color:n.green,marginTop:2},children:["Tool: ",e.jsx("strong",{children:a})," ",e.jsx("span",{style:{fontFamily:B,fontSize:11,color:n.bronze},children:y})]}):e.jsx("div",{style:{fontSize:12,color:n.muted},children:"Which tool? Think, then tap."})]})]},s)),e.jsxs("div",{style:{fontSize:14,color:i===x.length?n.green:n.slate},children:[i," / ",x.length," tools named",i===x.length&&". You have everything. Let's build."]})]})}const f=[{name:"v1 · The shape",why:"Private fields and a constructor. Already no other class can write balance = -5000.",code:`class Account {
    private int number;
    private String owner;
    private int balance;

    Account(int number, String owner) {
        this.number = number;
        this.owner = owner;
    }

    void show() {
        System.out.println(number + " " + owner + " " + balance);
    }
}

// main: Account a = new Account(1001, "Asha");`},{name:"v2 · Guarded doors",why:"deposit and withdraw check every amount. withdraw returns true or false so the caller knows what happened.",code:`    void deposit(int amount) {
        if (amount > 0) {
            balance = balance + amount;
        }
    }

    boolean withdraw(int amount) {
        if (amount > 0 && amount <= balance) {
            balance = balance - amount;
            return true;
        }
        return false;
    }`},{name:"v3 · Numbers and a front door",why:"The caller no longer picks the number (two accounts could both be 1001!). A static counter numbers them, and the private constructor means Account.open is the only way in.",code:`    private static int nextNo = 1001;

    private Account(String owner, int balance) {
        this.number = nextNo;
        nextNo++;
        this.owner = owner;
        this.balance = balance;
    }

    static Account open(String owner) {
        return new Account(owner, 0);
    }

// main: Account a = Account.open("Asha");`}];function O(){const[t,c]=d.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8},children:f.map((i,l)=>e.jsx("button",{onClick:()=>c(l),style:N(t===l,n.blue),children:i.name},i.name))}),e.jsxs("div",{style:{fontSize:14,color:n.green,marginBottom:4},children:[t>0&&"Added: ",f[t].why]}),e.jsx(W,{code:f[t].code})]})}function R(){const[t,c]=d.useState([]),[i,l]=d.useState(0),[a,y]=d.useState(500),[s,k]=d.useState([]),p=["Asha","Ravi","Kavya","Arjun"],j=o=>k([o,...s].slice(0,6)),C=()=>{if(t.length>=p.length)return;const o={no:1001+t.length,owner:p[t.length],bal:0};c([...t,o]),l(t.length),j(`Account.open("${o.owner}") → ${o.no}`)},A=o=>{if(!t[i])return;let h;const E=t.map((r,M)=>M!==i?r:o==="dep"?a>0?(h=`${r.no}.deposit(${a}) ✓`,{...r,bal:r.bal+a}):(h=`${r.no}.deposit(${a}) ignored`,r):a>0&&a<=r.bal?(h=`${r.no}.withdraw(${a}) → true`,{...r,bal:r.bal-a}):(h=`${r.no}.withdraw(${a}) → false`,r));c(E),j(h)};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"stretch"},children:[t.map((o,u)=>e.jsxs("div",{onClick:()=>l(u),style:{cursor:"pointer",border:`2px solid ${i===u?n.purple:n.border}`,borderRadius:12,padding:"8px 12px",background:i===u?T(n.purple,"0E"):n.card,minWidth:120},children:[e.jsx("div",{style:{fontFamily:B,fontSize:11,color:n.purple},children:o.no}),e.jsx("div",{style:{fontWeight:700},children:o.owner}),e.jsx("div",{style:{fontFamily:g,fontSize:18},children:o.bal})]},o.no)),e.jsx("button",{onClick:C,disabled:t.length>=p.length,style:{...w(n.amber,n.navy,t.length>=p.length),minWidth:120},children:"+ Account.open()"})]}),e.jsxs("div",{style:{border:`1.5px dashed ${n.amber}`,borderRadius:10,padding:"6px 12px",display:"inline-block",margin:"10px 0",fontFamily:g,fontSize:13.5},children:["static nextNo = ",1001+t.length]}),t.length>0&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:13},children:"amount"}),[500,200,1500,0,-100].map(o=>e.jsx("button",{onClick:()=>y(o),style:{...N(a===o,n.amber),fontFamily:g},children:o},o))]}),e.jsxs("div",{style:{display:"flex",gap:6,marginTop:8},children:[e.jsx("button",{onClick:()=>A("dep"),style:w(n.green),children:"deposit"}),e.jsx("button",{onClick:()=>A("wd"),style:w(),children:"withdraw"}),e.jsx("button",{onClick:()=>{c([]),k([]),l(0)},style:w(n.card,n.navy),children:"Close the bank"})]})]}),e.jsx("div",{style:{background:n.termBg,color:n.termText,fontFamily:g,fontSize:13,borderRadius:8,padding:"8px 12px",marginTop:10,minHeight:40},children:s.length?s.map((o,u)=>e.jsx("div",{style:{opacity:u?.7:1},children:o},u)):"Open an account to start."})]})}const S=`class Account {
    private static int nextNo = 1001;
    private int number;
    private String owner;
    private int balance;

    private Account(String owner, int balance) {
        this.number = nextNo;
        nextNo++;
        this.owner = owner;
        this.balance = balance;
    }

    static Account open(String owner) {
        return new Account(owner, 0);
    }

    boolean withdraw(int amount) {
        if (amount > 0 && amount <= balance) {
            balance = balance - amount;
            return true;
        }
        return false;
    }

    void deposit(int amount) {
        if (amount > 0) {
            balance = balance + amount;
        }
    }

    void show() {
        System.out.println(number + " " + owner + " " + balance);
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = Account.open("Asha");
        Account b = Account.open("Ravi");
        a.deposit(1000);
        b.deposit(300);
        boolean ok = b.withdraw(500);
        System.out.println("Ravi withdraw 500: " + ok);
        a.withdraw(250);
        a.show();
        b.show();
    }
}`,L={bank:{id:"bank",kind:"type",title:"The bank, full program",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a small bank: every account gets the next account number automatically, accounts are opened only through a factory method, and a withdrawal larger than the balance is refused. Most of the program is here. Type the key lines: the shared counter, the private constructor, the factory, and the withdraw check."]}),show:S,typeLines:[2,7,14,15,19,38],solution:S,hints:["private static int nextNo = 1001;","private Account(String owner, int balance) {","static Account open(String owner) {  then  return new Account(owner, 0);","if (amount > 0 && amount <= balance) {"],tests:[{expect:`Ravi withdraw 500: false
1001 Asha 750
1002 Ravi 300`}],requires:[{re:/static\s+int\s+nextNo/,msg:"nextNo must be static."},{re:/static\s+Account\s+open\s*\(/,msg:"Write the factory method open."}]},fixBank:{id:"fixBank",kind:"fix",title:"Bug hunt: three bugs in the bank",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the same bank: numbered accounts, deposits, and a withdrawal that is refused when the balance is too low. Expected: ",e.jsx("code",{children:"Arjun withdraw 100: false"}),", ",e.jsx("code",{children:"1001 Meena 200"}),", ",e.jsx("code",{children:"1002 Arjun 0"}),". Run it, read the output, fix one bug at a time."]}),starter:`class Account {
    private int nextNo = 1001;
    private int number;
    private String owner;
    private int balance;

    Account(String owner) {
        number = nextNo;
        nextNo++;
        owner = owner;
    }

    boolean withdraw(int amount) {
        balance = balance - amount;
        return true;
    }

    void deposit(int amount) {
        if (amount > 0) {
            balance = balance + amount;
        }
    }

    void show() {
        System.out.println(number + " " + owner + " " + balance);
    }
}

public class Main {
    public static void main(String[] args) {
        Account m = new Account("Meena");
        Account r = new Account("Arjun");
        m.deposit(500);
        m.withdraw(300);
        System.out.println("Arjun withdraw 100: " + r.withdraw(100));
        m.show();
        r.show();
    }
}`,solution:`class Account {
    private static int nextNo = 1001;
    private int number;
    private String owner;
    private int balance;

    Account(String owner) {
        number = nextNo;
        nextNo++;
        this.owner = owner;
    }

    boolean withdraw(int amount) {
        if (amount > 0 && amount <= balance) {
            balance = balance - amount;
            return true;
        }
        return false;
    }

    void deposit(int amount) {
        if (amount > 0) {
            balance = balance + amount;
        }
    }

    void show() {
        System.out.println(number + " " + owner + " " + balance);
    }
}

public class Main {
    public static void main(String[] args) {
        Account m = new Account("Meena");
        Account r = new Account("Arjun");
        m.deposit(500);
        m.withdraw(300);
        System.out.println("Arjun withdraw 100: " + r.withdraw(100));
        m.show();
        r.show();
    }
}`,hints:["Both accounts are 1001: each object has its own nextNo. Make it static so there's one shared counter.","Owner prints null: owner = owner copies the parameter to itself. Use this.owner.","Arjun's balance goes to -100: withdraw must check amount <= balance and return false otherwise."],tests:[{expect:`Arjun withdraw 100: false
1001 Meena 200
1002 Arjun 0`}],requires:[{re:/static\s+int\s+nextNo/,msg:"One shared counter: static."}]},library:{id:"library",kind:"make",title:"Make: the library book",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," model a library book that can be issued and given back, and count how many books were made. Write class ",e.jsx("code",{children:"Book"})," so main works: private ",e.jsx("code",{children:"title"})," and ",e.jsx("code",{children:"issued"})," (boolean) fields; a constructor taking the title; ",e.jsx("code",{children:"boolean issue()"})," that returns false if already issued, else marks it issued and returns true; ",e.jsx("code",{children:"void giveBack()"}),"; getters ",e.jsx("code",{children:"getTitle()"})," and ",e.jsx("code",{children:"isIssued()"}),"; and a static count of books made, read by ",e.jsx("code",{children:"static int getCount()"}),"."]}),starter:`class Book {
    // fields, constructor, issue, giveBack, getters, static count
}

public class Main {
    public static void main(String[] args) {
        Book a = new Book("Wings of Fire");
        Book b = new Book("Godan");
        System.out.println(a.issue());
        System.out.println(a.issue());
        a.giveBack();
        System.out.println(a.issue());
        System.out.println(b.getTitle() + " issued: " + b.isIssued());
        System.out.println("Books: " + Book.getCount());
    }
}`,solution:`class Book {
    private static int count = 0;
    private String title;
    private boolean issued;

    Book(String title) {
        this.title = title;
        count++;
    }

    boolean issue() {
        if (issued) {
            return false;
        }
        issued = true;
        return true;
    }

    void giveBack() {
        issued = false;
    }

    String getTitle() {
        return title;
    }

    boolean isIssued() {
        return issued;
    }

    static int getCount() {
        return count;
    }
}

public class Main {
    public static void main(String[] args) {
        Book a = new Book("Wings of Fire");
        Book b = new Book("Godan");
        System.out.println(a.issue());
        System.out.println(a.issue());
        a.giveBack();
        System.out.println(a.issue());
        System.out.println(b.getTitle() + " issued: " + b.isIssued());
        System.out.println("Books: " + Book.getCount());
    }
}`,hints:["Fields: private static int count = 0; private String title; private boolean issued;","Constructor: this.title = title; count++;","issue(): if (issued) return false; then issued = true; return true;","static int getCount() { return count; }"],tests:[{expect:`true
false
true
Godan issued: false
Books: 2`}],requires:[{re:/private\s+String\s+title/,msg:"title should be a private field."},{re:/private\s+boolean\s+issued/,msg:"issued should be a private boolean field."},{re:/static\s+int\s+getCount\s*\(\s*\)/,msg:"Write static int getCount()."}]}},v=L,$=[{label:"The Mission",kicker:"CAPSTONE",title:"A tiny bank that can't be cheated",blocks:[e.jsxs(m,{children:["Build an ",e.jsx("code",{children:"Account"})," class that a careless (or sneaky) programmer can't break. For each requirement, name the tool before you tap:"]}),e.jsx(z,{}),e.jsx(b,{children:"Every line of the bank uses a Module 8 idea. That's what a well-designed class looks like."})]},{label:"Build in Steps",kicker:"ONE IDEA AT A TIME",title:"Three versions",blocks:[e.jsx(m,{children:"Professionals don't write a class top to bottom in one go. They add one idea, run it, then add the next:"}),e.jsx(O,{}),e.jsx(b,{children:"Shape first (fields + constructor), then behaviour (checked methods), then the class-level extras (static counter, factory)."})]},{label:"Play It",kicker:"THE FINISHED PROGRAM",title:"Run the bank",blocks:[e.jsx(m,{children:"Open accounts through the factory, then try to break them: overdraw, deposit 0, withdraw a negative amount."}),e.jsx(R,{}),e.jsxs(F,{color:n.purple,icon:"🔍",children:["Watch ",e.jsx("code",{children:"nextNo"}),": it lives on the class, so it keeps counting no matter which account you're using."]}),e.jsx(b,{children:"The objects protect themselves. No outside code can make a balance negative or reuse an account number."})]},{label:"Code It",kicker:"BUILD IT",title:"Write the bank, then a library",blocks:[e.jsx(m,{children:"Type the full bank, hunt three bugs, then build a library book class on your own."}),v.bank,v.fixBank,v.library,e.jsxs(b,{children:["Challenge: add ",e.jsx("code",{children:"transfer(Account to, int amount)"})," that uses ",e.jsx("code",{children:"withdraw"})," and ",e.jsx("code",{children:"deposit"}),", and only deposits if the withdraw returned true."]})]}],q=[{q:"Why is the Account constructor private in v3?",options:["To make it faster","So accounts can be made only through the factory Account.open","Constructors must be private","So it can return a value"],answer:1,explain:"A private constructor forces every caller through the factory, which numbers and sets up each account."},{q:"If nextNo were NOT static, the second account's number would be…",options:["1002","1001","0","A compile error"],answer:1,explain:"Each object would get its own nextNo starting at 1001. Static gives one shared counter."},{q:"Why does withdraw return boolean instead of void?",options:["Java requires it","So the caller knows whether the money actually came out","To store the balance","It doesn't matter"],answer:1,explain:"A refused withdrawal should be visible to the caller: true means done, false means refused."},{q:"Which line could another class still compile?",options:["a.balance = 100;",'new Account("X", 0);','Account.open("X");',"a.nextNo = 5;"],answer:2,explain:"Only the factory is open. Fields and the constructor are private."}];function U(t){return e.jsx(I,{...t,unitId:"Unit8_6",crumb:"MODULE 8 › LESSON 8.6",title:"Capstone: The Bank",sections:$,quiz:q,next:{title:"Module 8 Theory Corner",text:"Constructors and their types, static vs instance, access specifiers, scope and lifetime: the exam answers, part by part."}})}export{L as EXERCISES,U as default};
