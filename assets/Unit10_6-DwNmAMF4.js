import{j as e,r as c}from"./index-BBA-k3iv.js";import{L as N,P as g,K as m,N as v,C as q,b as E}from"./Lesson-D8n16b2K.js";import{T as t,M as z,t as R,C as O}from"./CodeExercise-UW3DOjoI.js";import"./programs-DqY4jRIF.js";const b=(o,l=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${o?l:t.border}`,background:o?l:t.card,color:o?"#fff":t.slate}),y=[["Adult, student and child tickets each know their own price","overriding price() in child classes","Lesson 10.3"],["One booking method works for any kind of ticket","a parent-type parameter: book(Ticket t)","Lesson 10.3"],["book(t) for one ticket, book(t, 3) for a group, without repeating code","method overloading, one calling the other","Lesson 10.1"],["Booking more seats than are left must be refused, loudly","a custom SoldOutException + throw","Lesson 10.5"],["The counter must not crash: tell the customer and carry on","try-catch","Lesson 10.4"],["The day's takings print whether or not a booking failed","finally","Lesson 10.4"]];function M(){const[o,l]=c.useState({}),s=Object.values(o).filter(Boolean).length;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[y.map(([d,u,p],i)=>e.jsxs("div",{onClick:()=>l({...o,[i]:!o[i]}),style:{cursor:"pointer",display:"flex",gap:10,alignItems:"flex-start",border:`1.5px solid ${o[i]?t.green:t.border}`,borderRadius:10,padding:"8px 12px",marginBottom:6,background:o[i]?R(t.green,"08"):t.card},children:[e.jsx("span",{style:{fontSize:17,color:o[i]?t.green:t.muted},children:o[i]?"☑":"☐"}),e.jsxs("div",{style:{flex:1},children:[e.jsx("div",{style:{fontSize:14.5},children:d}),o[i]?e.jsxs("div",{style:{fontSize:13,color:t.green,marginTop:2},children:["Tool: ",e.jsx("strong",{children:u})," ",e.jsx("span",{style:{fontFamily:z,fontSize:11,color:t.bronze},children:p})]}):e.jsx("div",{style:{fontSize:12,color:t.muted},children:"Which tool? Think, then tap."})]})]},i)),e.jsxs("div",{style:{fontSize:14,color:s===y.length?t.green:t.slate},children:[s," / ",y.length," tools named",s===y.length&&". You have everything. Let's build."]})]})}const f=[{name:"v1 · Tickets price themselves",why:"A parent Ticket and two children that override price() and kind().",code:`class Ticket {
    int price() { return 200; }
    String kind() { return "Adult"; }
}

class StudentTicket extends Ticket {
    @Override int price() { return 120; }
    @Override String kind() { return "Student"; }
}

class ChildTicket extends Ticket {
    @Override int price() { return 80; }
    @Override String kind() { return "Child"; }
}`},{name:"v2 · Overloaded book()",why:"book(t, count) does the work; book(t) is a one-ticket shortcut that calls it.",code:`class Counter {
    int seats = 5;
    int earned = 0;

    void book(Ticket t) {
        book(t, 1);
    }

    void book(Ticket t, int count) {
        seats = seats - count;
        earned = earned + t.price() * count;   // the object picks its price
        System.out.println(count + " " + t.kind() + ": " + t.price() * count);
    }
}`},{name:"v3 · Sold out!",why:"Without a check, seats goes negative. A custom checked exception refuses the booking; main catches it, and finally prints the takings.",code:`class SoldOutException extends Exception {
    SoldOutException(String msg) { super(msg); }
}

void book(Ticket t, int count) throws SoldOutException {
    if (count > seats) {
        throw new SoldOutException("Only " + seats + " seats left");
    }
    ...
}

try {
    c.book(new ChildTicket(), 3);
} catch (SoldOutException e) {
    System.out.println("Sorry: " + e.getMessage());
} finally {
    System.out.println("Earned: " + c.earned);
}`}];function F(){const[o,l]=c.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8},children:f.map((s,d)=>e.jsx("button",{onClick:()=>l(d),style:b(o===d,t.blue),children:s.name},s.name))}),e.jsxs("div",{style:{fontSize:14,color:t.green,marginBottom:4},children:[o>0&&"Added: ",f[o].why]}),e.jsx(q,{code:f[o].code})]})}const h={Ticket:{kind:"Adult",price:200,col:t.navy},StudentTicket:{kind:"Student",price:120,col:t.blue},ChildTicket:{kind:"Child",price:80,col:t.teal}};function D(){const[o,l]=c.useState(5),[s,d]=c.useState(5),[u,p]=c.useState(0),[i,L]=c.useState("Ticket"),[r,W]=c.useState(1),[k,S]=c.useState([]),[T,w]=c.useState(null),x=h[i],B=r===1?`c.book(new ${i}())`:`c.book(new ${i}(), ${r})`,$=()=>{const n=[];r===1?n.push("book(Ticket t) runs, and calls book(t, 1)"):n.push("book(Ticket t, int count) runs directly"),r>s?(n.push(`${r} > ${s}: throw new SoldOutException`),n.push("caught in main; seats and earned unchanged"),S([...k,{t:`Sorry: Only ${s} seats left`,err:!0}])):(n.push(`t.price() on a ${i} object: ${i==="Ticket"?"Ticket's own":i+"'s override"}, ${x.price}`),d(s-r),p(u+x.price*r),S([...k,{t:`${r} ${x.kind}: ${x.price*r}`}])),w(n)},j=(n=o)=>{l(n),d(n),p(0),S([]),w(null)};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginBottom:8,fontSize:14},children:[e.jsx("span",{children:"Hall size:"}),[5,8,12].map(n=>e.jsxs("button",{onClick:()=>j(n),style:b(o===n,t.purple),children:[n," seats"]},n))]}),e.jsxs("div",{style:{display:"flex",gap:4,flexWrap:"wrap",margin:"6px 0 10px"},children:[Array.from({length:o}).map((n,a)=>e.jsx("div",{style:{width:26,height:22,borderRadius:"6px 6px 3px 3px",background:a<o-s?t.amber:R(t.green,"25"),border:`1.5px solid ${a<o-s?t.bronze:t.green}`}},a)),e.jsxs("span",{style:{fontSize:13,color:t.muted,marginLeft:6,alignSelf:"center"},children:[s," left"]})]}),e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[Object.keys(h).map(n=>e.jsxs("button",{onClick:()=>L(n),style:b(i===n,h[n].col),children:[h[n].kind," (",h[n].price,")"]},n)),e.jsx("span",{style:{width:8}}),[1,2,3,4].map(n=>e.jsxs("button",{onClick:()=>W(n),style:b(r===n,t.bronze),children:["× ",n]},n))]}),e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",margin:"10px 0"},children:[e.jsxs("code",{style:{fontFamily:O,fontSize:14,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:8,padding:"6px 10px"},children:[B,";"]}),e.jsx("button",{onClick:$,style:E(t.navy,"#fff"),children:"Book ▶"}),e.jsx("button",{onClick:()=>j(),style:E(t.card,t.navy),children:"New show"})]}),e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsxs("div",{style:{background:t.termBg,color:t.termText,fontFamily:O,fontSize:13,borderRadius:8,padding:"8px 12px",minWidth:230,minHeight:60,flex:"1 1 230px"},children:[k.length?k.map((n,a)=>e.jsx("div",{style:{color:n.err?t.termErr:t.termText},children:n.t},a)):e.jsx("span",{style:{opacity:.5},children:"(no bookings yet)"}),e.jsxs("div",{style:{color:t.termIn,marginTop:4},children:["Earned: ",u]})]}),T&&e.jsxs("div",{style:{flex:"1 1 240px",fontSize:13.5,color:t.slate},children:[e.jsx("div",{style:{fontFamily:z,fontSize:11,color:t.bronze,marginBottom:4},children:"WHAT JAVA DID"}),T.map((n,a)=>e.jsxs("div",{children:[a+1,". ",n]},a))]})]})]})}const C=`class SoldOutException extends Exception {
    SoldOutException(String msg) {
        super(msg);
    }
}

class Ticket {
    int price() {
        return 200;
    }

    String kind() {
        return "Adult";
    }
}

class StudentTicket extends Ticket {
    @Override
    int price() {
        return 120;
    }

    @Override
    String kind() {
        return "Student";
    }
}

class ChildTicket extends Ticket {
    @Override
    int price() {
        return 80;
    }

    @Override
    String kind() {
        return "Child";
    }
}

class Counter {
    int seats = 5;
    int earned = 0;

    void book(Ticket t) throws SoldOutException {
        book(t, 1);
    }

    void book(Ticket t, int count) throws SoldOutException {
        if (count > seats) {
            throw new SoldOutException("Only " + seats + " seats left");
        }
        seats = seats - count;
        earned = earned + t.price() * count;
        System.out.println(count + " " + t.kind() + ": " + t.price() * count);
    }
}

public class Main {
    public static void main(String[] args) {
        Counter c = new Counter();
        try {
            c.book(new Ticket(), 2);
            c.book(new StudentTicket());
            c.book(new ChildTicket(), 3);
        } catch (SoldOutException e) {
            System.out.println("Sorry: " + e.getMessage());
        } finally {
            System.out.println("Earned: " + c.earned);
        }
    }
}`,A=`class Ticket {
    int price() {
        return 200;
    }

    String kind() {
        return "Adult";
    }
}

// write class SeniorTicket here

public class Main {
    public static void main(String[] args) {
        Ticket[] queue = { new Ticket(), new SeniorTicket(), new Ticket() };
        int total = 0;
        for (Ticket t : queue) {
            System.out.println(t.kind() + " " + t.price());
            total = total + t.price();
        }
        System.out.println("Total: " + total);
    }
}`,H={counterTyped:{id:"counterTyped",kind:"type",title:"The Ticket Counter",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," run a ticket counter with 5 seats: book adult, student and child tickets at their own prices, refuse a booking when there are not enough seats left, and print what was earned. Most of the counter is written. Type the five lines that make it work: an override, the overload that calls its twin, the ",e.jsx("code",{children:"throw"}),", ",e.jsx("code",{children:"main"}),"'s header and the ",e.jsx("code",{children:"catch"}),"."]}),show:C,typeLines:[19,46,51,60,66],solution:C,hints:["int price() {   (StudentTicket's override)","book(t, 1);",'throw new SoldOutException("Only " + seats + " seats left");',"public static void main(String[] args) {","} catch (SoldOutException e) {"],tests:[{expect:`2 Adult: 400
1 Student: 120
Sorry: Only 2 seats left
Earned: 520`}],requires:[{re:/book\s*\(\s*t\s*,\s*1\s*\)/,msg:"book(Ticket t) should call the other version: book(t, 1);"},{re:/throw\s+new\s+SoldOutException/,msg:"Refuse the booking with throw new SoldOutException(...)"}]},senior:{id:"senior",kind:"make",title:"Make: a senior citizen ticket",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," add a senior citizen ticket to the counter: it costs 100 and says ",e.jsx("code",{children:"Senior"}),", and the counter must work with it without any change. Write ",e.jsx("code",{children:"class SeniorTicket"})," that extends ",e.jsx("code",{children:"Ticket"})," and overrides both methods: price ",e.jsx("code",{children:"100"}),", kind ",e.jsx("code",{children:"Senior"}),". Don't touch ",e.jsx("code",{children:"main"}),". Expected: ",e.jsx("code",{children:"Adult 200"}),", ",e.jsx("code",{children:"Senior 100"}),", ",e.jsx("code",{children:"Adult 200"}),", ",e.jsx("code",{children:"Total: 500"}),"."]}),starter:A,solution:A.replace("// write class SeniorTicket here",`class SeniorTicket extends Ticket {
    @Override
    int price() {
        return 100;
    }

    @Override
    String kind() {
        return "Senior";
    }
}`),hints:["class SeniorTicket extends Ticket {","@Override int price() { return 100; }",'@Override String kind() { return "Senior"; }'],tests:[{expect:`Adult 200
Senior 100
Adult 200
Total: 500`}],requires:[{re:/class\s+SeniorTicket\s+extends\s+Ticket/,msg:"Start with class SeniorTicket extends Ticket {"}]}},I=H,K=[{label:"The Mission",kicker:"THE BRIEF",title:"A cinema ticket counter",blocks:[e.jsx(g,{children:"A small cinema hall sells adult (200), student (120) and child (80) tickets, one at a time or in groups. When the hall is full it must say so politely and keep selling to others. Name the tool for each need:"}),e.jsx(M,{}),e.jsx(m,{children:"Every line of this program uses something from Module 10. Nothing new: just putting it together."})]},{label:"Build in Steps",kicker:"THREE VERSIONS",title:"One idea at a time",blocks:[e.jsx(g,{children:"Each version adds exactly one idea. Read them in order:"}),e.jsx(F,{}),e.jsxs(v,{color:t.purple,icon:"🧩",children:["Notice that ",e.jsx("code",{children:"book()"}),' never asks "is this a student ticket?". It calls ',e.jsx("code",{children:"t.price()"})," and lets the object answer. That's polymorphism doing the work an if-else ladder would have done."]}),e.jsx(m,{children:'Overriding for "each kind does it its own way", overloading for "same job, different inputs", exceptions for "this must not happen quietly".'})]},{label:"Play It",kicker:"TRY TO BREAK IT",title:"Run the counter",blocks:[e.jsxs(g,{children:["Pick a ticket type and how many, then book. Try to overbook the hall. Watch which ",e.jsx("code",{children:"book()"})," runs and whose ",e.jsx("code",{children:"price()"})," answers:"]}),e.jsx(D,{}),e.jsx(m,{children:"A failed booking changes nothing: the throw happens before seats or earned are touched. Check first, then change."})]},{label:"Code It",kicker:"THE FULL PROGRAM",title:"Type it, then extend it",blocks:[e.jsxs(g,{children:["Type the key lines of the whole counter, then add a new ticket type without changing a single line of ",e.jsx("code",{children:"main"}),"'s loop."]}),I.counterTyped,I.senior,e.jsxs(v,{color:t.amber,icon:"🚀",children:["Challenge upgrades (on paper or in your own editor): a ",e.jsx("code",{children:"book(Ticket[] group)"})," overload for a mixed family; an ",e.jsx("code",{children:"InvalidCountException"})," for 0 or negative counts; a ",e.jsx("code",{children:"SeniorTicket"})," that is cheaper only before 6 pm."]}),e.jsx(m,{children:"A new ticket type was one new class. The counter and the loop didn't change. That is what polymorphism buys you."})]}],P=[{q:"c.book(new ChildTicket()) is called. Which book() runs first?",options:["book(Ticket t, int count)","book(Ticket t)","Both at once","A compile error: no book(ChildTicket)"],answer:1,explain:"One argument matches book(Ticket t) (a ChildTicket IS-A Ticket); it then calls book(t, 1)."},{q:"Inside book, t.price() is called on a StudentTicket object. It returns…",options:["200","120","80","0"],answer:1,explain:"Dynamic dispatch: the object's own override runs."},{q:"Why must book() declare throws SoldOutException?",options:["All methods must","SoldOutException extends Exception, so it's checked","Because it's overloaded","It doesn't need to"],answer:1,explain:"Checked exceptions must be caught or declared."},{q:"5 seats; bookings: 2 adults, 1 student, 3 children. What does finally print?",options:["Earned: 760","Earned: 520","Earned: 0","Nothing"],answer:1,explain:"400 + 120 = 520. The child booking threw before earned changed, and finally always runs."}];function G(o){return e.jsx(N,{...o,unitId:"Unit10_6",crumb:"MODULE 10 › LESSON 10.6",title:"Capstone: The Ticket Counter",sections:K,quiz:P,next:{title:"Lesson 10.7 — The Object Class: Every Class's Parent",text:"Where Student@1b6d3586 comes from, and how toString, equals and hashCode make your objects print and compare properly."}})}export{H as EXERCISES,G as default};
