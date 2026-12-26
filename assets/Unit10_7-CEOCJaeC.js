import{j as e,r as c}from"./index-C9e7-0AG.js";import{L as C,P as b,K as p,N as S,b as w}from"./Lesson-B6_0f_-C.js";import{T as t,C as j,M as v,t as m}from"./CodeExercise-CvzUjZnk.js";import"./programs-CdkkHBfw.js";const o=(s,r=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?r:t.border}`,background:s?r:t.card,color:s?"#fff":t.slate}),x={fontFamily:j,fontVariantLigatures:"none",fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},y=s=>({background:t.termBg,color:s?t.termErr:t.termText,fontFamily:j,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"}),g=[{m:"toString()",d:"Returns the object as text. Object's version: the class name, @, and the hash code in hex.",out:"Student@1b6d3586"},{m:"equals(Object obj)",d:`Is obj "equal" to this one? Object's version is the same as ==: only the very same object.`,out:"false (two objects, same data)"},{m:"hashCode()",d:"A number for the object, used by HashSet and HashMap to find it fast. Object's version: based on where the object lives.",out:"459296537"},{m:"getClass()",d:"Which class the object really is, at run time. getClass().getName() gives its name as text.",out:"Student"}];function T(){const[s,r]=c.useState(0),a=({name:l,col:n,children:h})=>e.jsxs("div",{style:{border:`2px solid ${n}`,borderRadius:10,padding:"6px 12px",background:m(n,"0C"),fontFamily:j,fontWeight:700,textAlign:"center"},children:[l,h]});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:6},children:[e.jsx(a,{name:"Object",col:t.purple,children:e.jsx("div",{style:{fontSize:11,fontWeight:400,color:t.purple},children:"java.lang.Object: the root of every class"})}),e.jsx("div",{style:{color:t.muted},children:"▲ extends (written for you)"}),e.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",justifyContent:"center"},children:[e.jsx(a,{name:"String",col:t.blue}),e.jsx(a,{name:"Integer",col:t.blue}),e.jsx(a,{name:"Person",col:t.teal}),e.jsx(a,{name:"Student",col:t.teal})]})]}),e.jsx("div",{style:{...x,marginTop:14},children:`class Student { }             // what you write
class Student extends Object { }   // what Java reads`}),e.jsx("div",{style:{fontFamily:v,fontSize:11,color:t.bronze,letterSpacing:1.2,marginTop:6},children:"EVERY OBJECT INHERITS THESE: CLICK ONE"}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",margin:"8px 0"},children:g.map((l,n)=>e.jsx("button",{onClick:()=>r(n),style:o(s===n,t.purple),children:l.m},l.m))}),e.jsx("div",{style:{fontSize:14,color:t.slate},children:g[s].d}),e.jsx("div",{style:{...y(!1),marginTop:6},children:g[s].out})]})}function E(){const[s,r]=c.useState(!1),a=s?"Student Asha, roll 12":"Student@1b6d3586";return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>r(!1),style:o(!s,t.red),children:"Object's toString"}),e.jsx("button",{onClick:()=>r(!0),style:o(s,t.green),children:"my override"})]}),e.jsx("div",{style:x,children:`class Student {
    String name = "Asha";
    int roll = 12;
${s?`
    @Override
    public String toString() {
        return "Student " + name + ", roll " + roll;
    }
`:`    // no toString here: Object's is used
`}}

Student s = new Student();
System.out.println(s);
System.out.println("Topper: " + s);`}),e.jsx("div",{style:y(!1),children:`${a}
Topper: ${a}`}),e.jsx("div",{style:{fontSize:14,color:s?t.green:t.red,marginTop:6},children:s?`println(s) and "Topper: " + s both call s.toString() for you, and now it's yours.`:"That number changes from run to run. It tells you nothing about Asha."})]})}const A=["public boolean equals(Object obj) {","    if (this == obj) {","        return true;","    }","    if (obj == null || getClass() != obj.getClass()) {","        return false;","    }","    Student other = (Student) obj;","    return roll == other.roll && name.equals(other.name);","}"],k=[{label:"a.equals(a)",path:[1,2],res:"true",why:"The very same object: no need to look further."},{label:"a.equals(null)",path:[1,4,5],res:"false",why:"Nothing to compare with. Checking null first also stops a NullPointerException later."},{label:'a.equals("Asha")',path:[1,4,5],res:"false",why:"A String is not a Student: getClass() differs. Without this check the cast would throw ClassCastException."},{label:'a.equals(new Student("Asha", 12))',path:[1,4,7,8],res:"true",why:"Same class, so cast obj back to Student and compare each field: numbers with ==, Strings with equals."},{label:'a.equals(new Student("Asha", 13))',path:[1,4,7,8],res:"false",why:"Same name, different roll: not equal."}];function P(){const[s,r]=c.useState(3),[a,l]=c.useState(0),n=k[s],h=n.path[Math.min(a,n.path.length-1)],i=a>=n.path.length-1;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{fontSize:13.5,color:t.slate,marginBottom:6},children:[e.jsx("code",{children:'Student a = new Student("Asha", 12);'})," Pick what a is compared with:"]}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:k.map((u,d)=>e.jsx("button",{onClick:()=>{r(d),l(0)},style:o(s===d,t.blue),children:u.label},d))}),e.jsx("div",{style:x,children:A.map((u,d)=>e.jsx("div",{style:{background:d===h?m(t.amber,"35"):n.path.slice(0,a+1).includes(d)?m(t.amber,"12"):"transparent"},children:u},d))}),e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>l(Math.max(0,a-1)),style:w(t.card,t.navy),children:"◀ Back"}),e.jsx("button",{disabled:i,onClick:()=>l(a+1),style:w(i?t.muted:t.navy,"#fff",i),children:"Next line ▶"}),i&&e.jsxs("span",{style:{...y(!1),color:n.res==="true"?"#9BE7B5":t.termErr},children:["returns ",n.res]})]}),i&&e.jsx("div",{style:{fontSize:14,color:t.slate,marginTop:8},children:n.why})]})}function I(){const[s,r]=c.useState("cast"),[a,l]=c.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>r("up"),style:o(s==="up",t.red),children:"o.name"}),e.jsx("button",{onClick:()=>r("cast"),style:o(s==="cast",t.green),children:"((Student) o).name"}),e.jsx("button",{onClick:()=>r("bad"),style:o(s==="bad",t.red),children:"(Student) text"})]}),e.jsx("div",{style:x,children:s==="bad"?`Object text = "Asha";
Student s = (Student) text;`:`Object o = new Student("Asha", 12);   // upcast: always allowed
${s==="up"?"System.out.println(o.name);":`Student s = (Student) o;             // cast back down
System.out.println(s.name);`}`}),e.jsx("div",{style:y(s!=="cast"),children:s==="up"?"error: cannot find symbol: variable name, location: variable o of type Object":s==="cast"?"Asha":'Exception in thread "main" java.lang.ClassCastException: class java.lang.String cannot be cast to class Student'}),e.jsx("div",{style:{fontSize:14,color:t.slate,margin:"6px 0 16px"},children:s==="up"?"Same rule as Lesson 10.3: the variable's type (Object) decides what you may use, and Object has no name.":s==="cast"?"The cast says: I know this Object is really a Student. Now its fields are visible. That's what equals does with other.":"A wrong cast compiles but fails when it runs. That's why equals checks getClass() before casting."}),e.jsx("div",{style:{fontFamily:v,fontSize:11,color:t.bronze,letterSpacing:1.2},children:"A HASHSET OF STUDENTS: ADD TWO EQUAL ONES"}),e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",margin:"8px 0"},children:[e.jsx("button",{onClick:()=>l(!1),style:o(!a,t.red),children:"equals only"}),e.jsx("button",{onClick:()=>l(!0),style:o(a,t.green),children:"equals + hashCode"})]}),e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[0,1,2,3].map(n=>{const h=a?n===2?["Asha 12"]:[]:n===0?["Asha 12"]:n===3?["Asha 12"]:[];return e.jsxs("div",{style:{border:`1.5px dashed ${t.borderStrong}`,borderRadius:8,padding:6,minWidth:90,minHeight:56},children:[e.jsxs("div",{style:{fontFamily:v,fontSize:10,color:t.muted},children:["bucket ",n]}),h.map((i,u)=>e.jsx("div",{style:{fontFamily:j,fontSize:12,border:`1.5px solid ${t.teal}`,borderRadius:4,padding:"2px 6px",marginTop:4,background:m(t.teal,"12")},children:i},u))]},n)})}),e.jsx("div",{style:{fontSize:14,color:a?t.green:t.red,marginTop:8},children:a?"Equal objects give the same hashCode, so the set looks in one bucket, finds an equal Student and keeps just one. size() is 1.":"Two equal Students, two different Object hash codes, two different buckets: the set never even calls equals, and keeps both. size() is 2."})]})}const q=`class Student {
    String name;
    int roll;

    Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
    }

    @Override
    public String toString() {
        return "Student " + name + ", roll " + roll;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) {
            return true;
        }
        if (obj == null || getClass() != obj.getClass()) {
            return false;
        }
        Student other = (Student) obj;
        return roll == other.roll && name.equals(other.name);
    }

    @Override
    public int hashCode() {
        return name.hashCode() + roll;
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student("Asha", 12);
        Student b = new Student("Asha", 12);
        System.out.println(a);
        System.out.println(a == b);
        System.out.println(a.equals(b));
        System.out.println(a.equals("Asha"));
        System.out.println(a.hashCode() == b.hashCode());
        System.out.println(a.getClass().getName());
    }
}`,B=`class Pen {
    String colour;

    Pen(String colour) {
        this.colour = colour;
    }
}

class Book {
    String title;

    Book(String title) {
        this.title = title;
    }

    public boolean equals(Book other) {
        return title.equals(other.title);
    }

    public String toString() {
        return "Book: " + title;
    }
}

public class Main {
    public static void main(String[] args) {
        Pen p = new Pen("blue");
        Pen q = new Pen("blue");
        System.out.println(p.equals(q));
        Pen r = p;
        System.out.println(p.equals(r));
        Book x = new Book("Java");
        Book y = new Book("Java");
        System.out.println(x.equals(y));
        Object z = y;
        System.out.println(x.equals(z));
        System.out.println("I read " + x);
    }
}`,O=`import java.util.ArrayList;

class Player {
    String name;

    Player(String name) {
        this.name = name;
    }

    public boolean equals(Player other) {
        return name.equals(other.name);
    }
}

public class Main {
    public static void main(String[] args) {
        ArrayList<Player> team = new ArrayList<>();
        team.add(new Player("Arjun"));
        team.add(new Player("Vikram"));
        System.out.println("Arjun in the team? " + team.contains(new Player("Arjun")));
        System.out.println("Ravi in the team? " + team.contains(new Player("Ravi")));
    }
}`,L=O.replace(`    public boolean equals(Player other) {
        return name.equals(other.name);
    }`,`    @Override
    public boolean equals(Object obj) {
        if (obj == null || getClass() != obj.getClass()) {
            return false;
        }
        Player other = (Player) obj;
        return name.equals(other.name);
    }`),R={objTyped:{id:"objTyped",kind:"type",title:"A Student that prints, compares and hashes itself",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," make a Student print as ",e.jsx("code",{children:"Student Asha, roll 12"}),", and make two Students with the same name and roll count as equal (with equal hash codes), while == still tells the two objects apart. Then ask an object its class."]}),show:q,typeLines:[12,16,20,23,24,29,37],solution:q,hints:['return "Student " + name + ", roll " + roll;',"public boolean equals(Object obj) {  takes an Object, or it doesn't override.","if (obj == null || getClass() != obj.getClass()) {  then  Student other = (Student) obj;","return name.hashCode() + roll;  and line 37 prints a: System.out.println(a);"],tests:[{expect:`Student Asha, roll 12
false
true
false
true
Student`}],requires:[{re:/public\s+boolean\s+equals\s*\(\s*Object\s+\w+\s*\)/,msg:"equals must take an Object: public boolean equals(Object obj)."},{re:/\(\s*Student\s*\)\s*obj/,msg:"Cast obj back to a Student: (Student) obj."}]},objPredict:{id:"objPredict",kind:"predict",title:"Predict: which equals runs?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," Pen has no equals of its own. Book has an equals that takes a Book (not an Object) and a toString. Two pens and two books are compared, one book through an Object variable, and a book is printed. What are the five lines?"]}),code:B,solution:`false
true
true
false
I read Book: Java`,hints:["Pen uses Object's equals, which is ==: two pens, false; the same pen through r, true.","Book's equals(Book) is an OVERLOAD, not an override (Lesson 10.1). With a Book argument it runs: true. With an Object argument Java picks Object's equals(Object), which is ==: false."]},fixTeam:{id:"fixTeam",kind:"fix",title:"Bug: the team can't find Arjun",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a team list should say whether a player is in it: ",e.jsx("code",{children:"Arjun in the team? true"}),", ",e.jsx("code",{children:"Ravi in the team? false"}),". ArrayList's contains asks each element ",e.jsx("code",{children:"equals(Object)"}),", but Player's equals takes a Player, so it is never called. Make it a real override."]}),starter:O,solution:L,hints:["Write @Override above it: the compiler then tells you it doesn't override anything.","public boolean equals(Object obj): check null and getClass(), then Player other = (Player) obj;"],tests:[{expect:`Arjun in the team? true
Ravi in the team? false`}],requires:[{re:/public\s+boolean\s+equals\s*\(\s*Object\s+\w+\s*\)/,msg:"Override equals(Object obj), the version contains calls."}]}},f=R,W=[{label:"The Need",kicker:"WHERE DID IT COME FROM?",title:"Student@1b6d3586",blocks:[e.jsxs(b,{children:["Print a Student you made in Module 8 and Java prints something like ",e.jsx("code",{children:"Student@1b6d3586"}),". You never wrote a method that does that. It comes from the very top of the family tree (Lesson 9.3): every class extends ",e.jsx("code",{children:"Object"}),", even when you don't write ",e.jsx("code",{children:"extends"}),"."]}),e.jsx(T,{}),e.jsxs(p,{children:[e.jsx("code",{children:"java.lang.Object"})," is the parent of every class. Its methods (toString, equals, hashCode, getClass) are inherited by every object, and you override them (Lesson 10.3) to make them useful."]})]},{label:"toString",kicker:"OVERRIDE IT",title:"Teach an object to describe itself",blocks:[e.jsxs(b,{children:[e.jsx("code",{children:"println(s)"})," and ",e.jsx("code",{children:'"text" + s'})," both quietly call ",e.jsx("code",{children:"s.toString()"}),". Switch between Object's version and an override:"]}),e.jsx(E,{}),e.jsxs(S,{color:t.blue,icon:"🏷️",children:["The header must match Object's exactly: ",e.jsx("code",{children:"public String toString()"}),". Put ",e.jsx("code",{children:"@Override"})," above it so the compiler checks that for you."]}),e.jsxs(p,{children:["Override ",e.jsx("code",{children:"toString()"})," and every print of the object shows real data. That's Lab Experiment 4's first job."]})]},{label:"equals",kicker:"TRACE IT",title:"Same data, equal objects",blocks:[e.jsxs(b,{children:["Two Students made with the same name and roll are two objects, so ",e.jsx("code",{children:"=="})," says false (Lesson TK.2 met the same trap with Strings). Object's ",e.jsx("code",{children:"equals"})," does exactly what == does. Override it with four checks, and trace them with different arguments:"]}),e.jsx(P,{}),e.jsxs(S,{color:t.red,icon:"⚠️",children:["The parameter must be ",e.jsx("code",{children:"Object"}),". ",e.jsx("code",{children:"equals(Student other)"})," compiles, but it is an ",e.jsx("strong",{children:"overload"})," (Lesson 10.1), not an override, and lists and sets never call it."]}),e.jsx(p,{children:"The pattern: same object → true; null or another class → false; cast back and compare every field (numbers with ==, Strings with equals)."})]},{label:"Cast & hashCode",kicker:"THE LAST TWO",title:"Casting back, and equal hash codes",blocks:[e.jsxs(b,{children:["Inside equals, ",e.jsx("code",{children:"obj"})," arrives as a plain Object: to read its fields you cast it back. And once equals changes, hashCode must follow, or sets and maps break. Try both:"]}),e.jsx(I,{}),e.jsxs(S,{color:t.purple,icon:"📜",children:["The rule: if ",e.jsx("code",{children:"a.equals(b)"})," is true, then ",e.jsx("code",{children:"a.hashCode() == b.hashCode()"})," must be true. A simple way: add up the hash codes of the fields equals compares, e.g. ",e.jsx("code",{children:"name.hashCode() + roll"}),". (Unequal objects may still share a hash code; that only slows a set down a little.)"]}),e.jsxs(p,{children:["Override ",e.jsx("code",{children:"equals"})," and ",e.jsx("code",{children:"hashCode"})," together, built from the same fields. ",e.jsx("code",{children:"getClass()"})," tells you what an object really is."]})]},{label:"Code It",kicker:"HANDS ON",title:"Objects that know themselves",blocks:[e.jsx(b,{children:"Type a Student with all three overrides, predict which equals runs, and fix a team list that can't find its own player."}),f.objTyped,f.objPredict,f.fixTeam,e.jsx(p,{children:"Lab Experiment 4 (the cricket player) is exactly this lesson: toString, equals and hashCode for a class with five fields."})]}],z=[{q:"A class written without extends has which parent?",options:["None","Object","String","Main"],answer:1,explain:"Every class that names no parent extends java.lang.Object."},{q:"Why does System.out.println(s) print Student@1b6d3586?",options:["s is null","Student didn't override toString(), so Object's version runs","println can't print objects","The JVM crashed"],answer:1,explain:"Object's toString gives the class name, @, and the hash code in hex."},{q:"Which header really overrides equals?",options:["public boolean equals(Student s)","public boolean equals(Object obj)","public int equals(Object obj)","boolean equal(Object obj)"],answer:1,explain:"It must match Object's method exactly: public boolean equals(Object obj)."},{q:"a.equals(b) is true. What must be true as well?",options:["a == b","a.hashCode() == b.hashCode()",'a.toString() is "true"',"a.getClass() is Object"],answer:1,explain:"Equal objects must give equal hash codes, or HashSet and HashMap break."}];function D(s){return e.jsx(C,{...s,unitId:"Unit10_7",crumb:"MODULE 10 › LESSON 10.7",title:"The Object Class: Every Class's Parent",sections:W,quiz:z,next:{title:"Theory Corner — Polymorphism and Exceptions",text:"Overloading vs overriding, checked vs unchecked, throw vs throws: the exam answers, part by part."}})}export{R as EXERCISES,D as default};
