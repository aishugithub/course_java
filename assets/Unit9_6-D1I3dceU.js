import{j as e,r as y}from"./index-Np51j4lV.js";import{L as A,P as p,K as u,N as I,C as E,b as x}from"./Lesson-BRZbfFH9.js";import{T as t,M as f,t as v,C as w}from"./CodeExercise-CSH4zE9m.js";import"./programs-CtvFalFC.js";const G=(s,l=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?l:t.border}`,background:s?l:t.card,color:s?"#fff":t.slate}),m=[["Everyone in college has a name and can show() themselves","a parent class Person","Lesson 9.1"],['There is no such thing as a plain "person" record: each must say its role()',"abstract class + abstract method","Lesson 9.4"],["Student and Staff set their own extra field, but let Person set the name","super(name)","Lesson 9.2"],["Student and Staff both come from Person","hierarchical inheritance","Lesson 9.3"],["Only staff get paid; the payroll accepts anything with salary()","interface Payable","Lesson 9.5"],["One loop shows everyone, whatever their type","a Person[] array + for-each","Lessons 7.2, 9.4"]];function C(){const[s,l]=y.useState({}),r=Object.values(s).filter(Boolean).length;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[m.map(([i,d,g],o)=>e.jsxs("div",{onClick:()=>l({...s,[o]:!s[o]}),style:{cursor:"pointer",display:"flex",gap:10,alignItems:"flex-start",border:`1.5px solid ${s[o]?t.green:t.border}`,borderRadius:10,padding:"8px 12px",marginBottom:6,background:s[o]?v(t.green,"08"):t.card},children:[e.jsx("span",{style:{fontSize:17,color:s[o]?t.green:t.muted},children:s[o]?"☑":"☐"}),e.jsxs("div",{style:{flex:1},children:[e.jsx("div",{style:{fontSize:14.5},children:i}),s[o]?e.jsxs("div",{style:{fontSize:13,color:t.green,marginTop:2},children:["Tool: ",e.jsx("strong",{children:d})," ",e.jsx("span",{style:{fontFamily:f,fontSize:11,color:t.bronze},children:g})]}):e.jsx("div",{style:{fontSize:12,color:t.muted},children:"Which tool? Think, then tap."})]})]},o)),e.jsxs("div",{style:{fontSize:14,color:r===m.length?t.green:t.slate},children:[r," / ",m.length," tools named",r===m.length&&". You have everything. Let's build."]})]})}const b=[{name:"v1 · The family",why:"An abstract parent with the shared name and show(), and two children that each answer role().",code:`abstract class Person {
    String name;
    Person(String name) { this.name = name; }
    abstract String role();
    void show() {
        System.out.println(name + ": " + role());
    }
}

class Student extends Person {
    int roll;
    Student(String name, int roll) {
        super(name);
        this.roll = roll;
    }
    String role() { return "Student, roll " + roll; }
}

class Staff extends Person {
    Staff(String name) { super(name); }
    String role() { return "Staff"; }
}`},{name:"v2 · One loop for all",why:"A Person[] holds Students and Staff together. p.show() calls each object's own role().",code:`Person[] people = {
    new Student("Asha", 12),
    new Staff("Meena"),
    new Student("Ravi", 15)
};
for (Person p : people) {
    p.show();
}
// Asha: Student, roll 12
// Meena: Staff
// Ravi: Student, roll 15`},{name:"v3 · The pay contract",why:"Staff signs Payable. The payroll loop only sees salary(), so it can't accidentally pay a student.",code:`interface Payable {
    int salary();
}

class Staff extends Person implements Payable {
    int pay;
    Staff(String name, int pay) {
        super(name);
        this.pay = pay;
    }
    String role() { return "Staff"; }
    public int salary() { return pay; }
}

Payable[] payroll = { meena, arun };
int total = 0;
for (Payable x : payroll) {
    total = total + x.salary();
}`}];function M(){const[s,l]=y.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8},children:b.map((r,i)=>e.jsx("button",{onClick:()=>l(i),style:G(s===i,t.blue),children:r.name},r.name))}),e.jsxs("div",{style:{fontSize:14,color:t.green,marginBottom:4},children:[s>0&&"Added: ",b[s].why]}),e.jsx(E,{code:b[s].code})]})}const S={Student:[["Asha",12],["Ravi",15],["Kavya",21],["Arjun",7]],Staff:[["Meena",4e4],["Arun",35e3],["Divya",52e3]],Guest:[["Mr. Rao"],["Dr. Iyer"]]};function O(){const[s,l]=y.useState([]),[r,i]=y.useState(null),d=n=>s.filter(a=>a.type===n).length,g=n=>{const a=S[n][d(n)];a&&(l([...s,{type:n,name:a[0],x:a[1]}]),i(null))},o=n=>n.type==="Student"?`Student, roll ${n.x}`:n.type,k=()=>{const n=s.map(c=>`${c.name}: ${o(c)}`),a=s.filter(c=>c.type==="Staff").reduce((c,T)=>c+T.x,0);i([...n,`Salary bill: ${a}`])},h={Student:t.blue,Staff:t.teal,Guest:t.bronze};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:[Object.keys(S).map(n=>e.jsxs("button",{disabled:d(n)>=S[n].length,onClick:()=>g(n),style:{...x(t.card,h[n],d(n)>=S[n].length),border:`2px solid ${h[n]}`,fontFamily:w},children:["+ new ",n,"(…)"]},n)),e.jsx("button",{onClick:()=>{l([]),i(null)},style:x(t.card,t.navy),children:"Clear"})]}),e.jsx("div",{style:{fontFamily:f,fontSize:11,color:t.muted,marginBottom:4},children:"Person[] people"}),e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",minHeight:64},children:[s.length===0&&e.jsx("div",{style:{fontSize:13,color:t.muted,alignSelf:"center"},children:"Empty. Add some people."}),s.map((n,a)=>e.jsxs("div",{style:{border:`2px solid ${h[n.type]}`,borderRadius:10,padding:"5px 10px",background:v(h[n.type],"0C"),minWidth:100},children:[e.jsxs("div",{style:{fontFamily:f,fontSize:10,color:t.muted},children:["[",a,"]"]}),e.jsxs("div",{style:{fontFamily:f,fontSize:11,color:h[n.type]},children:[n.type,n.type==="Staff"&&" · Payable"]}),e.jsx("div",{style:{fontWeight:700},children:n.name})]},a))]}),e.jsx("button",{disabled:!s.length,onClick:k,style:{...x(t.navy,"#fff",!s.length),marginTop:10},children:"▶ Run the loops"}),r&&e.jsx("div",{style:{background:t.termBg,color:t.termText,fontFamily:w,fontSize:13,borderRadius:8,padding:"8px 12px",marginTop:10},children:r.map((n,a)=>e.jsx("div",{style:{color:a===r.length-1?t.termIn:t.termText},children:n},a))}),e.jsxs("div",{style:{fontSize:13.5,color:t.slate,marginTop:8},children:["Guest is a third child class: ",e.jsx("code",{children:"class Guest extends Person"})," with ",e.jsx("code",{children:"role()"}),` returning "Guest". It doesn't implement Payable, so it never reaches the salary bill. You'll write it in the last exercise.`]})]})}const j=`interface Payable {
    int salary();
}

abstract class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    abstract String role();

    void show() {
        System.out.println(name + ": " + role());
    }
}

class Student extends Person {
    int roll;

    Student(String name, int roll) {
        super(name);
        this.roll = roll;
    }

    String role() {
        return "Student, roll " + roll;
    }
}

class Staff extends Person implements Payable {
    int pay;

    Staff(String name, int pay) {
        super(name);
        this.pay = pay;
    }

    String role() {
        return "Staff";
    }

    public int salary() {
        return pay;
    }
}

public class Main {
    public static void main(String[] args) {
        Staff meena = new Staff("Meena", 40000);
        Staff arun = new Staff("Arun", 35000);
        Person[] people = { new Student("Asha", 12), meena, new Student("Ravi", 15), arun };
        for (Person p : people) {
            p.show();
        }
        Payable[] payroll = { meena, arun };
        int total = 0;
        for (Payable x : payroll) {
            total = total + x.salary();
        }
        System.out.println("Salary bill: " + total);
    }
}`,R=`abstract class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    abstract String role();

    void show() {
        System.out.println(name + ": " + role());
    }
}

class Student extends Person {
    Student(String name) {
        this.name = name;
    }

    String role() {
        return "Student";
    }
}

class Staff extends Person {
    Staff(String name) {
        super(name);
    }
}

public class Main {
    public static void main(String[] args) {
        Person[] people = { new Student("Asha"), new Staff("Meena"), new Person("Ravi") };
        for (Person p : people) {
            p.show();
        }
    }
}`,L=`abstract class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    abstract String role();

    void show() {
        System.out.println(name + ": " + role());
    }
}

class Student extends Person {
    Student(String name) {
        super(name);
    }

    String role() {
        return "Student";
    }
}

class Staff extends Person {
    Staff(String name) {
        super(name);
    }

    String role() {
        return "Staff";
    }
}

public class Main {
    public static void main(String[] args) {
        Person[] people = { new Student("Asha"), new Staff("Meena"), new Student("Ravi") };
        for (Person p : people) {
            p.show();
        }
    }
}`,z=`abstract class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    abstract String role();

    void show() {
        System.out.println(name + ": " + role());
    }
}

class Student extends Person {
    Student(String name) {
        super(name);
    }

    String role() {
        return "Student";
    }
}

// class Guest here

public class Main {
    public static void main(String[] args) {
        Person[] people = { new Student("Asha"), new Guest("Dr. Iyer", "AI") };
        for (Person p : people) {
            p.show();
        }
    }
}`,F=`abstract class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    abstract String role();

    void show() {
        System.out.println(name + ": " + role());
    }
}

class Student extends Person {
    Student(String name) {
        super(name);
    }

    String role() {
        return "Student";
    }
}

class Guest extends Person {
    String topic;

    Guest(String name, String topic) {
        super(name);
        this.topic = topic;
    }

    String role() {
        return "Guest, talk on " + topic;
    }
}

public class Main {
    public static void main(String[] args) {
        Person[] people = { new Student("Asha"), new Guest("Dr. Iyer", "AI") };
        for (Person p : people) {
            p.show();
        }
    }
}`,B={college:{id:"college",kind:"type",title:"The full college program",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," model a college: show every person with their role (students with their roll number), and add up the salary bill of the staff. The whole module in one file. Type the six key lines: the abstract parts, ",e.jsx("code",{children:"super"}),", the ",e.jsx("code",{children:"extends ... implements"})," header, ",e.jsx("code",{children:"main"}),"'s header and the call inside the loop."]}),show:j,typeLines:[5,12,23,32,50,55],solution:j,hints:["abstract class Person {","abstract String role();","super(name);","class Staff extends Person implements Payable {","public static void main(String[] args) {","p.show();"],tests:[{expect:`Asha: Student, roll 12
Meena: Staff
Ravi: Student, roll 15
Arun: Staff
Salary bill: 75000`}],requires:[{re:/abstract\s+class\s+Person/,msg:"Person should be abstract."},{re:/class\s+Staff\s+extends\s+Person\s+implements\s+Payable/,msg:"Write class Staff extends Person implements Payable {"}]},fixCollege:{id:"fixCollege",kind:"fix",title:"Bug hunt: three broken rules",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the college again: show each person's name and role. Expected: ",e.jsx("code",{children:"Asha: Student"}),", ",e.jsx("code",{children:"Meena: Staff"}),", ",e.jsx("code",{children:"Ravi: Student"}),". Three bugs: one from Lesson 9.2, two from Lesson 9.4."]}),starter:R,solution:L,hints:["Student's constructor must hand the name up: super(name);","Staff doesn't write role(), which Person says every child must.",'Person is abstract: new Person("Ravi") is not allowed. Ravi is a Student.'],tests:[{expect:`Asha: Student
Meena: Staff
Ravi: Student`}],forbids:[{re:/new\s+Person\s*\(/,msg:"Person is abstract: you can't create one."}]},guest:{id:"guest",kind:"make",title:"Make: the guest lecturer",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a guest lecturer visits the college: add a new kind of person who shows the topic of their talk. Write ",e.jsx("code",{children:"class Guest extends Person"})," with a ",e.jsx("code",{children:"topic"})," field, a constructor ",e.jsx("code",{children:"Guest(String name, String topic)"})," and ",e.jsx("code",{children:"role()"})," returning ",e.jsx("code",{children:'"Guest, talk on " + topic'}),". Expected: ",e.jsx("code",{children:"Asha: Student"})," then ",e.jsx("code",{children:"Dr. Iyer: Guest, talk on AI"}),"."]}),starter:z,solution:F,hints:["class Guest extends Person { String topic; … }","Guest(String name, String topic) { super(name); this.topic = topic; }",'String role() { return "Guest, talk on " + topic; }'],tests:[{expect:`Asha: Student
Dr. Iyer: Guest, talk on AI`}],requires:[{re:/class\s+Guest\s+extends\s+Person/,msg:"Guest should extend Person."},{re:/super\s*\(\s*name\s*\)/,msg:"Pass the name up with super(name);"}]}},P=B,N=[{label:"The Mission",kicker:"CAPSTONE",title:"Model a college",blocks:[e.jsx(p,{children:"Students, staff and visitors: one program that shows everyone and pays only the staff. For each requirement, name the tool before you tap:"}),e.jsx(C,{}),e.jsx(u,{children:"Every Module 9 idea has a job here. That's the course plan's Person, Student, Staff example, done properly."})]},{label:"Build in Steps",kicker:"ONE IDEA AT A TIME",title:"Three versions",blocks:[e.jsx(p,{children:"Build the family first, then the loop that treats them all alike, then the contract that only staff sign:"}),e.jsx(M,{}),e.jsxs(I,{color:t.purple,icon:"🔍",children:["In v2, ",e.jsx("code",{children:"p"})," is a Person reference, yet ",e.jsx("code",{children:"p.show()"}),` prints "Student, roll 12" for Asha. Java runs the object's own `,e.jsx("code",{children:"role()"}),". Syllabus Unit III gives this a name: ",e.jsx("strong",{children:"polymorphism"}),"."]}),e.jsx(u,{children:"Family (classes) → treat them alike (parent-type array) → add an ability only some have (interface)."})]},{label:"Play It",kicker:"SEE IT RUN",title:"Fill the college",blocks:[e.jsxs(p,{children:["Add people of each type to the ",e.jsx("code",{children:"Person[]"}),", then run both loops:"]}),e.jsx(O,{}),e.jsx(u,{children:"The show loop sees everyone as a Person. The payroll loop sees only Payable objects. Same people, two views."})]},{label:"Code It",kicker:"HANDS ON",title:"Build, debug, extend",blocks:[e.jsx(p,{children:"Type the whole college, hunt three bugs, then add a guest lecturer."}),P.college,P.fixCollege,P.guest,e.jsx(u,{children:"You built a class hierarchy with an abstract parent, an interface and a parent-type array. That's the design behind most real Java code."})]}],q=[{q:"Why is Person abstract in the capstone?",options:["So it can't have fields","Every person must be a Student, Staff or Guest, and each must write role()","To make it faster","Because it has a constructor"],answer:1,explain:"Abstract stops plain Person objects and forces every child to answer role()."},{q:"Which header is correct?",options:["class Staff implements Payable extends Person","class Staff extends Person implements Payable","class Staff extends Person, Payable","class Staff implements Person, Payable"],answer:1,explain:"extends (one class) first, then implements (interfaces)."},{q:"people[0] is a Student. In p.show(), which role() runs?",options:["Person's","Student's","None: role() is abstract","Compile error"],answer:1,explain:"Java runs the object's own version, even through a Person reference."},{q:"Why can't a Student be put in Payable[] payroll?",options:["Students are not Persons","Student doesn't implement Payable","Arrays can't hold objects","Payable is abstract"],answer:1,explain:"Only classes that implement Payable fit in a Payable[]."}];function _(s){return e.jsx(A,{...s,unitId:"Unit9_6",crumb:"MODULE 9 › LESSON 9.6",title:"Capstone: College People",sections:N,quiz:q,next:{title:"Theory Corner — Inheritance, Interfaces, final",text:'"Explain inheritance and its types", abstract class vs interface, and the three uses of final, as exam answers.'}})}export{B as EXERCISES,_ as default};
