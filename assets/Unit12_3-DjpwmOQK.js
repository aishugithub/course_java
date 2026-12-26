import{j as e,r as m}from"./index-muF8u6X1.js";import{L as P,P as p,K as x,N as T,b as C}from"./Lesson-PmfRnOP-.js";import{T as t,C as c,M}from"./CodeExercise-D0OuKm7k.js";import"./programs-BUd-P_wI.js";const S=(s,o=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?o:t.border}`,background:s?o:t.card,color:s?"#fff":t.slate}),k={fontFamily:c,fontVariantLigatures:"none",fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},D=s=>({background:t.termBg,color:s?t.termErr:t.termText,fontFamily:c,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"}),F={fontFamily:M,fontSize:11,color:t.bronze,letterSpacing:1.2},A={ref:{name:"b = a",col:t.red,code:"Student b = a;",why:"No copy at all: a second name for the same object. Every change shows through both names."},shallow:{name:"shallow copy",col:t.orange,code:"Student b = a.shallowClone();",why:"A new Student, but the arrow to the Address was copied, not the Address. Both students share one home."},deep:{name:"deep copy",col:t.green,code:"Student b = a.deepClone();",why:"A new Student with a new Address of its own. Nothing is shared."}},h=({d:s,col:o})=>e.jsx("path",{d:s,fill:"none",stroke:o,strokeWidth:"2",markerEnd:"url(#fh-ar123)"});function b({x:s,y:o,col:n,title:a,rows:i}){return e.jsxs("g",{children:[e.jsx("rect",{x:s,y:o,width:"132",height:24+i.length*19,rx:"8",fill:t.card,stroke:n,strokeWidth:"2"}),e.jsx("text",{x:s+9,y:o+17,fontSize:"12",fontWeight:"700",fill:n,children:a}),i.map((r,d)=>e.jsx("text",{x:s+9,y:o+36+d*19,fontSize:"12.5",fontFamily:c,fill:r.hot?t.red:t.text,children:r.t},d))]})}function W({modes:s=["ref","shallow","deep"],first:o="ref"}){const[n,a]=m.useState(o),[i,r]=m.useState(!1),[d,v]=m.useState(!1),E=l=>{a(l),r(!1),v(!1)},u=A[n],y=n==="ref"&&i?"Ravi":"Asha",f=i?"Ravi":"Asha",g=n!=="deep"&&d?"Chennai":"Trichy",j=d?"Chennai":"Trichy";return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:s.map(l=>e.jsx("button",{onClick:()=>E(l),style:S(n===l,A[l].col),children:A[l].name},l))}),e.jsx("div",{style:k,children:`${u.code}${i?`
b.name = "Ravi";`:""}${d?`
b.home.city = "Chennai";`:""}`}),e.jsxs("svg",{viewBox:"0 0 470 200",style:{width:"100%",maxWidth:620,background:t.surface,border:`1px solid ${t.border}`,borderRadius:10},role:"img","aria-label":`Memory picture of ${u.name}`,children:[e.jsx("defs",{children:e.jsx("marker",{id:"fh-ar123",viewBox:"0 0 10 10",refX:"9",refY:"5",markerWidth:"7",markerHeight:"7",orient:"auto-start-reverse",children:e.jsx("path",{d:"M0,0 L10,5 L0,10 z",fill:t.slate})})}),e.jsx("text",{x:"22",y:"52",fontSize:"17",fontWeight:"700",fontFamily:c,fill:t.navy,children:"a"}),e.jsx("text",{x:"22",y:"152",fontSize:"17",fontWeight:"700",fontFamily:c,fill:t.navy,children:"b"}),e.jsx(h,{d:"M40,46 L96,46",col:t.slate}),e.jsx(b,{x:100,y:16,col:t.blue,title:"Student",rows:[{t:`name = "${y}"`,hot:y!=="Asha"},{t:"home = •"}]}),e.jsx(h,{d:"M232,66 L306,46",col:t.slate}),e.jsx(b,{x:310,y:16,col:t.teal,title:"Address",rows:[{t:`city = "${g}"`,hot:g!=="Trichy"}]}),n==="ref"?e.jsx(h,{d:"M40,146 L96,72",col:t.red}):e.jsxs(e.Fragment,{children:[e.jsx(h,{d:"M40,146 L96,146",col:t.slate}),e.jsx(b,{x:100,y:116,col:t.blue,title:"Student (copy)",rows:[{t:`name = "${f}"`,hot:f!=="Asha"},{t:"home = •"}]}),n==="shallow"?e.jsx(h,{d:"M232,164 L330,64",col:t.orange}):e.jsxs(e.Fragment,{children:[e.jsx(h,{d:"M232,164 L306,146",col:t.green}),e.jsx(b,{x:310,y:116,col:t.teal,title:"Address (copy)",rows:[{t:`city = "${j}"`,hot:j!=="Trichy"}]})]})]})]}),e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginTop:8},children:[e.jsx("button",{onClick:()=>r(!0),style:C(t.navy,"#fff"),children:'b.name = "Ravi"'}),e.jsx("button",{onClick:()=>v(!0),style:C(t.navy,"#fff"),children:'b.home.city = "Chennai"'}),e.jsx("button",{onClick:()=>E(n),style:C(t.deep,t.navy),children:"Undo"})]}),e.jsx("div",{style:{...D(y!=="Asha"||g!=="Trichy"),marginTop:8},children:`a: ${y}, ${g}
b: ${f}, ${j}`}),e.jsx("div",{style:{fontSize:14,color:u.col,marginTop:6},children:u.why})]})}const L=[{k:"implements Cloneable",d:"Your permission slip. Cloneable has no methods: it only tells Java that copying this class is allowed. Without it, super.clone() throws CloneNotSupportedException."},{k:"super.clone()",d:"Object's clone() makes a new object and copies every field as it is: numbers as numbers, arrows as arrows. No constructor runs."},{k:"(Student)",d:"clone() is declared to return Object, so cast the result back to your class (Lesson 10.7)."},{k:"throws CloneNotSupportedException",d:"A checked exception (Lesson 10.5). Declare it or catch it."}];function z(){const[s,o]=m.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:k,children:`class Student implements Cloneable {
    String name;
    Address home;

    Student shallowClone() throws CloneNotSupportedException {
        return (Student) super.clone();
    }
}`}),e.jsx("div",{style:F,children:"CLICK EACH PART"}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",margin:"8px 0"},children:L.map((n,a)=>e.jsx("button",{onClick:()=>o(a),style:{...S(s===a,t.blue),fontFamily:c,fontSize:12.5},children:n.k},n.k))}),e.jsx("div",{style:{fontSize:14,color:t.slate,minHeight:40},children:L[s].d})]})}const $=[["int age",!1,"A number: super.clone() has already copied the value."],["String name",!1,"A String can never change, so sharing it does no harm."],["int[] marks",!0,"An array is an object. Shared, a new mark in the copy lands in the original too: marks.clone()."],["Address home",!0,"An object with fields that can change: home.clone()."],["ArrayList<String> songs",!0,"The list can change: new ArrayList<>(songs) makes a new one with the same items."]];function I(){const[s,o]=m.useState({});return e.jsx("div",{style:{display:"grid",gap:6,margin:"6px 0 10px"},children:$.map(([n,a,i])=>{const r=s[n];return e.jsxs("div",{style:{border:`1.5px solid ${r===void 0?t.border:r===a?t.green:t.red}`,borderRadius:10,padding:"8px 12px",background:t.card},children:[e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:c,fontSize:13.5,flex:"1 1 180px"},children:n}),e.jsx("button",{onClick:()=>o({...s,[n]:!1}),style:S(r===!1,t.blue),children:"already fine"}),e.jsx("button",{onClick:()=>o({...s,[n]:!0}),style:S(r===!0,t.green),children:"needs its own copy"})]}),r!==void 0&&e.jsxs("div",{style:{fontSize:13.5,color:r===a?t.green:t.red,marginTop:4},children:[r===a?"Yes. ":"Look again. ",i]})]},n)})})}const N=`import java.util.Arrays;

class Student implements Cloneable {
    String name;
    int[] marks;

    Student(String name, int[] marks) {
        this.name = name;
        this.marks = marks;
    }

    Student shallowClone() throws CloneNotSupportedException {
        return (Student) super.clone();
    }

    Student deepClone() throws CloneNotSupportedException {
        Student copy = (Student) super.clone();
        copy.marks = marks.clone();
        return copy;
    }

    public String toString() {
        return name + " " + Arrays.toString(marks);
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Student asha = new Student("Asha", new int[] {91, 84});
        Student shallow = asha.shallowClone();
        Student deep = asha.deepClone();
        asha.marks[0] = 50;
        System.out.println("Original: " + asha);
        System.out.println("Shallow: " + shallow);
        System.out.println("Deep: " + deep);
    }
}`,q=`class Address implements Cloneable {
    String city;

    Address(String city) {
        this.city = city;
    }

    Address copy() throws CloneNotSupportedException {
        return (Address) super.clone();
    }
}

class Student implements Cloneable {
    String name;
    Address home;

    Student(String name, Address home) {
        this.name = name;
        this.home = home;
    }

    Student copy() throws CloneNotSupportedException {
        return (Student) super.clone();
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Student a = new Student("Asha", new Address("Trichy"));
        Student b = a.copy();
        b.name = "Ravi";
        b.home.city = "Chennai";
        System.out.println(a.name + " " + a.home.city);
        b.home = a.home.copy();
        b.home.city = "Madurai";
        System.out.println(a.name + " " + a.home.city);
        System.out.println(a == b);
    }
}`,O=`class Address implements Cloneable {
    String city;

    Address(String city) {
        this.city = city;
    }

    Address copy() throws CloneNotSupportedException {
        return (Address) super.clone();
    }
}

class Order implements Cloneable {
    String item;
    Address to;

    Order(String item, Address to) {
        this.item = item;
        this.to = to;
    }

    Order orderAgain() throws CloneNotSupportedException {
        Order again = (Order) super.clone();
        return again;
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Order first = new Order("Saree", new Address("Trichy"));
        Order gift = first.orderAgain();
        gift.to.city = "Delhi";
        System.out.println("First order goes to " + first.to.city);
        System.out.println("Gift goes to " + gift.to.city);
    }
}`,Y=O.replace("        return again;",`        again.to = to.copy();
        return again;`),R=`import java.util.ArrayList;

class Playlist implements Cloneable {
    String name;
    ArrayList<String> songs = new ArrayList<>();

    Playlist(String name) {
        this.name = name;
    }

    Playlist deepClone() throws CloneNotSupportedException {
        Playlist copy = (Playlist) super.clone();
        copy.songs = new ArrayList<>(songs);
        return copy;
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Playlist mine = new Playlist("Mine");
        mine.songs.add("Vaseegara");
        mine.songs.add("Munbe Vaa");

        Playlist yours = mine.deepClone();
        yours.name = "Yours";
        yours.songs.add("Naan Pogiren");

        System.out.println(mine.name + " " + mine.songs.size());
        System.out.println(yours.name + " " + yours.songs.size());
    }
}`,B=R.replace("class Playlist implements Cloneable {","class Playlist {").replace(`        Playlist copy = (Playlist) super.clone();
        copy.songs = new ArrayList<>(songs);
        return copy;`,`        // make a deep copy: a new Playlist with its own list of songs
        return this;`),H={marksClone:{id:"marksClone",kind:"type",title:"One mark changes: who notices?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," Asha's record is copied twice, once shallow and once deep. Then her first mark is corrected from 91 to 50. Which copy still shows 91?"]}),show:N,typeLines:[3,13,18,32,34],solution:N,tests:[{expect:`Original: Asha [50, 84]
Shallow: Asha [50, 84]
Deep: Asha [91, 84]`}],requires:[{re:/implements\s+Cloneable\b/,msg:"Student implements Cloneable."},{re:/marks\s*\.\s*clone\s*\(\s*\)/,msg:"The deep copy needs its own array: marks.clone()."}],hints:["class Student implements Cloneable {  and  return (Student) super.clone();","copy.marks = marks.clone();","Line 32 changes the original's mark: asha.marks[0] = 50;  and line 34 prints the shallow copy."]},traceCopy:{id:"traceCopy",kind:"predict",title:"Predict: whose city is it?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," b is a shallow copy of a. Later b gets an Address of its own. What are the three lines?"]}),code:q,solution:`Asha Chennai
Asha Chennai
false`,hints:["Draw the arrows: after a.copy(), a.home and b.home point to the same Address.","After b.home = a.home.copy(), a change to b's city no longer reaches a."]},fixOrder:{id:"fixOrder",kind:"fix",title:"Bug: the saree went to Delhi",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a customer orders the same saree again as a gift to Delhi. The first order must still go to Trichy, but now both go to Delhi. Repair ",e.jsx("code",{children:"orderAgain()"})," so that the copy has its own address."]}),starter:O,solution:Y,tests:[{expect:`First order goes to Trichy
Gift goes to Delhi`}],requires:[{re:/to\s*\.\s*copy\s*\(\s*\)|new\s+Address\s*\(\s*(this\s*\.\s*)?to\s*\.\s*city\s*\)/,msg:"Give the new order its own Address: a copy of to."},{re:/gift\s*\.\s*to\s*\.\s*city\s*=/,msg:"Leave main as it is: repair orderAgain()."}],hints:["super.clone() copied the arrow to the Address, not the Address.","One line before return again;","again.to = to.copy();"]},playlist:{id:"playlist",kind:"make",title:"Your friend's playlist",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a friend wants a copy of your playlist, to add songs of their own. Your list must stay at 2 songs while theirs grows to 3. Make Playlist cloneable and write ",e.jsx("code",{children:"deepClone()"}),"."]}),starter:B,solution:R,tests:[{expect:`Mine 2
Yours 3`}],requires:[{re:/implements\s+Cloneable\b/,msg:"Playlist must implement Cloneable."},{re:/super\s*\.\s*clone\s*\(\s*\)/,msg:"Start the copy with super.clone()."}],hints:["class Playlist implements Cloneable {","Playlist copy = (Playlist) super.clone();  then give copy its own list, then return copy;","copy.songs = new ArrayList<>(songs);"]}},w=H,U=[{label:"Three Copies",kicker:"SHARED OR SEPARATE?",title:"= is not a copy",blocks:[e.jsx(p,{children:"You want a copy of a student to try out some changes. There are three things you could write, and only one is a fully separate copy. Change b and watch a:"}),e.jsx(W,{}),e.jsx(x,{children:"Shallow copy: new outer object, shared inner objects. Deep copy: new outer object and new inner objects."})]},{label:"Shallow",kicker:"SUPER.CLONE()",title:"Java makes the shallow copy for you",blocks:[e.jsxs(p,{children:["Every class inherits ",e.jsx("code",{children:"clone()"})," from Object (Lesson 10.7), but it is protected and locked. Four small parts unlock it:"]}),e.jsx(z,{}),e.jsxs(T,{color:t.blue,icon:"📌",children:["Arrays are cloneable already: ",e.jsx("code",{children:"int[] b = a.clone();"})," gives a new array with the same numbers."]}),e.jsx(x,{children:"implements Cloneable + super.clone() = a shallow copy. If all the fields are numbers and Strings, that is all you need."})]},{label:"Deep",kicker:"ONE MORE LINE EACH",title:"Clone what is inside, too",blocks:[e.jsx(p,{children:"A deep copy begins as a shallow one. Then every field that points to a changeable object gets a copy of its own:"}),e.jsx("div",{style:k,children:`Student deepClone() throws CloneNotSupportedException {
    Student copy = (Student) super.clone();   // shallow so far
    copy.home = (Address) home.clone();       // now its own Address
    return copy;
}`}),e.jsx(p,{children:"Which fields need that extra line? Decide for each:"}),e.jsx(I,{}),e.jsxs(T,{color:t.purple,icon:"🧭",children:["There are other ways to copy: a copy constructor, ",e.jsx("code",{children:"new Student(asha)"})," (Lesson 8.3), or saving the object and reading it back (Lesson 12.5). The question is always the same: what is shared afterwards?"]}),e.jsx(x,{children:"Deep copy = super.clone() + one line for each array, list or object that can change."})]},{label:"Code It",kicker:"HANDS ON",title:"Copy, change, compare",blocks:[e.jsx(p,{children:"In each program, draw the arrows first. Then the output is no surprise."}),w.marksClone,w.traceCopy,w.fixOrder,w.playlist,e.jsx(x,{children:"Lab Experiment 8 is this lesson with an Employee and an Address: change the original, and see which copy follows."})]}],G=[{q:'Student b = a; then b.name = "Ravi"; What is a.name?',options:["Unchanged","null",'"Ravi": a and b are the same object',"A compile error"],answer:2,explain:"= copies the reference. There is still only one Student."},{q:"What does super.clone() copy for a field that points to another object?",options:["The reference, so both share that object","The whole inner object","Nothing: it becomes null","Only its int fields"],answer:0,explain:"It copies each field as it is. For an object field, that is the reference: a shallow copy."},{q:"A class calls super.clone() but does not implement Cloneable. What happens?",options:["A shallow copy is made","A deep copy is made","It returns null","CloneNotSupportedException"],answer:3,explain:"Cloneable is the permission. Without it, Object's clone() refuses."},{q:"A Student has int age, String name and int[] marks. Which needs its own line in deepClone()?",options:["age","marks","name","All three"],answer:1,explain:"An array is a changeable object. The int is copied by value, and a String never changes."}];function V(s){return e.jsx(P,{...s,unitId:"Unit12_3",crumb:"MODULE 12 › LESSON 12.3",title:"Copy That! Shallow and Deep Cloning",sections:U,quiz:G,next:{title:"Lesson 12.4 — Reflection",text:"Java looks in the mirror: ask any object for its class, its fields and its methods, while the program runs."}})}export{H as EXERCISES,V as default};
