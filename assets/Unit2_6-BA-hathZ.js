import{j as e,r as g}from"./index-C9e7-0AG.js";import{L as b,P as h,K as d,N as S}from"./Lesson-B6_0f_-C.js";import{T as t,M as y,t as u,C as p}from"./CodeExercise-CvzUjZnk.js";import"./programs-CdkkHBfw.js";const m=[["Class + main skeleton; file name = class name","Lesson 2.1"],["javac → Main.class → java Main; compile-time vs run-time errors","Lesson 2.2"],["Loader → verifier → interpreter + JIT → GC","Lesson 2.3"],["You need the JDK to write it; any JVM runs it","Lesson 2.4"],["Same bytecode keeps running on newer JVMs","Lesson 2.5"]];function f(){const[n,i]=g.useState([]);return e.jsxs("div",{style:{display:"grid",gap:6,maxWidth:720,margin:"6px 0 18px"},children:[m.map(([s,a],r)=>{const l=n.includes(r);return e.jsxs("button",{onClick:()=>i(l?n.filter(x=>x!==r):[...n,r]),style:{display:"flex",alignItems:"center",gap:10,textAlign:"left",cursor:"pointer",fontFamily:"inherit",padding:"9px 12px",borderRadius:10,border:`1.5px solid ${l?t.green:t.border}`,background:l?u(t.green,"10"):t.card,color:t.text,fontSize:14},children:[e.jsx("span",{style:{width:18,color:t.green,fontWeight:700},children:l?"✓":"○"}),e.jsx("span",{style:{flex:1},children:s}),e.jsx("span",{style:{fontFamily:y,fontSize:11,color:t.bronze},children:a})]},r)}),e.jsxs("div",{style:{fontSize:13,color:t.muted},children:["Tick what you could explain to a friend (",n.length,"/",m.length,")."]})]})}const j=[{n:"Lab PC",os:"Windows 11 · x86-64",jvm:"JVM for Windows x86-64"},{n:"Your phone",os:"Android · ARM64",jvm:"ART (Android's runtime) — after a conversion step"},{n:"Cloud server",os:"Linux · x86-64",jvm:"JVM for Linux x86-64"},{n:"Friend's MacBook",os:"macOS · ARM64",jvm:"JVM for macOS ARM64"}];function M(){const[n,i]=g.useState([]);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap",marginBottom:10},children:[e.jsx("div",{style:{fontFamily:p,padding:"8px 12px",borderRadius:8,border:`1.5px solid ${t.blue}`,background:u(t.blue,"10")},children:"📦 Main.class (compiled once)"}),e.jsx("span",{style:{fontSize:13,color:t.muted},children:"Click a machine to send it there →"})]}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(190px, 1fr))",gap:8},children:j.map((s,a)=>{const r=n.includes(a);return e.jsxs("button",{onClick:()=>i(r?n:[...n,a]),style:{textAlign:"left",cursor:"pointer",fontFamily:"inherit",borderRadius:10,padding:"10px 12px",border:`1.5px solid ${r?t.green:t.border}`,background:r?u(t.green,"0E"):t.card,color:t.text},children:[e.jsxs("div",{style:{fontWeight:700},children:[r?"✅":"💻"," ",s.n]}),e.jsx("div",{style:{fontFamily:y,fontSize:11,color:t.muted},children:s.os}),r&&e.jsxs("div",{style:{fontSize:13,color:t.slate,marginTop:6,lineHeight:1.5},children:["Runs on: ",s.jvm,".",e.jsx("br",{}),e.jsx("span",{style:{fontFamily:p,color:t.green},children:"Same output, no recompiling."})]})]},a)})}),n.length===4&&e.jsx("div",{style:{marginTop:8,fontSize:14,color:t.green,fontWeight:700},children:"One compile, four machines. That's Module 2 in one picture."})]})}const c=`public class Main {
    public static void main(String[] args) {
        System.out.println("STUDENT ID CARD");
        System.out.println("JAVA COMMUNITY");
        System.out.println("Name: Priya Raman");
        System.out.println("Roll No: 24CSE107");
        System.out.println("Branch: B.Tech CSE");
        System.out.println("Valid: 2024 - 2028");
    }
}`,v=`STUDENT ID CARD
JAVA COMMUNITY
Name: Priya Raman
Roll No: 24CSE107
Branch: B.Tech CSE
Valid: 2024 - 2028`,k={idCard:{id:"idCard",kind:"type",title:"Step 1 · Type the ID card",task:e.jsx(e.Fragment,{children:"Type this student ID card and run it. Watch the capitals and the colons."}),show:c,typeLines:[2,5,6],solution:c,hints:["6 println lines inside main.",'Each label is followed by a colon and one space: "Name: ".'],tests:[{expect:v}]},myId:{id:"myId",kind:"modify",title:"Step 2 · Make it yours",task:e.jsxs(e.Fragment,{children:["Change the card to ",e.jsx("strong",{children:"your"})," name, roll number and branch. Keep the layout: 6 lines, the ",e.jsx("code",{children:"STUDENT ID CARD"})," title, the ",e.jsx("code",{children:"JAVA COMMUNITY"})," line, and the four labels ",e.jsx("code",{children:"Name"}),", ",e.jsx("code",{children:"Roll No"}),", ",e.jsx("code",{children:"Branch"}),", ",e.jsx("code",{children:"Valid"}),"."]}),starter:c,solution:c.replace("Priya Raman","Arjun K").replace("24CSE107","24ECE042").replace("B.Tech CSE","B.Tech ECE"),hints:["Only change the text inside the quotes.",'Keep the label part ("Name: ") and change what comes after it.'],tests:[{check:n=>{const i=n.replace(/\r/g,"").split(`
`).filter(s=>s.trim()!=="");if(i.length!==6)return`Keep 6 lines (you have ${i.length}).`;if(!/ID CARD/i.test(i[0]))return"Line 1 should be the title: STUDENT ID CARD";for(const[s,a]of[[2,"Name"],[3,"Roll No"],[4,"Branch"],[5,"Valid"]])if(!i[s].startsWith(a))return`Line ${s+1} should start with "${a}".`;return i[2].includes("Priya Raman")&&i[3].includes("24CSE107")?"Now put YOUR name and roll number in.":null}}]},bug1:{id:"bug1",kind:"fix",title:"Bug 1 · Wrong class name",task:e.jsxs(e.Fragment,{children:["The editor saves this as ",e.jsx("strong",{children:"Main.java"}),". Fix the program so it compiles and prints ",e.jsx("code",{children:"Roll No: 24CSE107"}),"."]}),starter:`public class IdCard {
    public static void main(String[] args) {
        System.out.println("Roll No: 24CSE107");
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        System.out.println("Roll No: 24CSE107");
    }
}`,hints:["Lesson 2.1: file name = public class name.","public class Main"],tests:[{expect:"Roll No: 24CSE107"}],requires:[{re:/public\s+class\s+Main\b/,msg:"The file is Main.java, so the class must be called Main."}]},bug2:{id:"bug2",kind:"fix",title:"Bug 2 · Single quotes",task:e.jsxs(e.Fragment,{children:["A habit from C (where 'A' is one character). Fix it so it prints ",e.jsx("code",{children:"Branch: B.Tech CSE"}),"."]}),starter:`public class Main {
    public static void main(String[] args) {
        System.out.println('Branch: B.Tech CSE');
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        System.out.println("Branch: B.Tech CSE");
    }
}`,hints:["Text (a String) uses double quotes in Java.","'…' is only for a single character, like 'A'."],tests:[{expect:"Branch: B.Tech CSE"}]},bug3:{id:"bug3",kind:"fix",title:"Bug 3 · It runs, but it's wrong",task:e.jsxs(e.Fragment,{children:["This one compiles and runs — no error at all! But the course is 4 years: after ",e.jsx("code",{children:"Years:"})," it should print ",e.jsx("code",{children:"4"}),", calculated by Java."]}),starter:`public class Main {
    public static void main(String[] args) {
        System.out.println("Valid: 2024 - 2028");
        System.out.println("Years:");
        System.out.println(2028 + 2024);
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        System.out.println("Valid: 2024 - 2028");
        System.out.println("Years:");
        System.out.println(2028 - 2024);
    }
}`,hints:["Run it: 4052 years? Which operator gives the gap between two years?","2028 - 2024"],tests:[{expect:`Valid: 2024 - 2028
Years:
4`}],requires:[{re:/2028\s*-\s*2024/,msg:"Keep it calculated by Java: println(2028 - 2024)."}]},timetable:{id:"timetable",kind:"make",title:"Make · Your timetable",task:e.jsxs(e.Fragment,{children:["Print ",e.jsx("strong",{children:"your own"})," timetable for one day (or a whole week). Requirements: a title line containing a day name (e.g. ",e.jsx("code",{children:"MONDAY"}),"), and ",e.jsx("strong",{children:"at least 4 periods"}),", each on its own line containing a time like ",e.jsx("code",{children:"9:00"}),"."]}),starter:`public class Main {
    public static void main(String[] args) {
        // your timetable
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        System.out.println("MONDAY");
        System.out.println("9:00 - Java (OOP)");
        System.out.println("10:00 - Maths II");
        System.out.println("11:15 - Physics Lab");
        System.out.println("2:00 - English");
    }
}`,hints:["Plan on paper first: a title line, then one line per period.",'Each period: System.out.println("9:00 - Java");'],tests:[{check:n=>{const i=n.replace(/\r/g,"");if(!/(MON|TUE|WED|THU|FRI|SAT|SUN)/i.test(i))return"Add a title line with a day name, like MONDAY.";const s=i.split(`
`).filter(a=>/\b\d{1,2}[:.]\d{2}\b/.test(a)).length;return s<4?`Found ${s} line(s) with a time like 9:00 — you need at least 4 periods.`:null}}],success:"Your timetable, compiled once — it would print the same on any machine with a JVM. Module 2 complete!"}},o=k,T=[{label:"The Mission",kicker:"CAPSTONE · MODULE 2",title:"Your machine, any machine",blocks:[e.jsx(h,{children:"Five lessons on how Java runs. Now you'll write println-only programs and know exactly what happens to each one after ▶ Run. Check your toolkit:"}),e.jsx(f,{}),e.jsx(d,{children:"Every program in this lesson goes: you type → javac checks and makes bytecode → a JVM loads, verifies, runs it."})]},{label:"Build in Steps",kicker:"TYPE, THEN MAKE IT YOURS",title:"A student ID card",blocks:[o.idCard,o.myId,e.jsx(d,{children:"Layout is just text: whatever is inside the quotes is printed exactly. One println per line of the card."})]},{label:"Fix 3 Bugs",kicker:"THREE KINDS OF WRONG",title:"Compile-time, compile-time, … and silent",blocks:[o.bug1,o.bug2,o.bug3,e.jsxs(S,{color:t.purple,icon:"🧠",children:["Bugs 1 and 2: javac refused (compile-time). Bug 3: no error at all — just a wrong answer. Neither javac nor the JVM can know what you ",e.jsx("em",{children:"meant"}),". Testing catches those."]})]},{label:"Make It",kicker:"YOUR OWN PROGRAM",title:"Your timetable",blocks:[o.timetable,e.jsx(h,{children:"Where could your Main.class run? Send it:"}),e.jsx(M,{}),e.jsx(d,{children:"Write once, run anywhere — not a slogan any more; you can explain every step of it."})]}],C=[{q:"You saved public class Timetable { … } as Main.java. What happens on javac Main.java?",options:["It compiles","Compile-time error: class Timetable is public, should be declared in a file named Timetable.java","Run-time error","It prints nothing"],answer:1,explain:"File name = public class name, checked by javac."},{q:"System.out.println(2028 + 2024); was meant to print 4. What kind of bug is it?",options:["Compile-time error","Run-time exception","A logic bug: no error, wrong answer","A JVM bug"],answer:2,explain:"The code is valid and runs fine — it just calculates the wrong thing. Only testing reveals it."},{q:"Your friend has a Mac with an ARM chip. What do you send for them to run your program?",options:["Main.java — they must recompile","Main.class — their JVM runs it","An .exe file","Nothing works on ARM"],answer:1,explain:"The bytecode is the same everywhere; their JVM handles the ARM chip."},{q:"Put in order: (a) JVM verifies bytecode (b) javac Main.java (c) JIT compiles hot code (d) class loader loads Main",options:["b, d, a, c","d, b, a, c","b, a, d, c","a, b, c, d"],answer:0,explain:"Compile (javac) → load → verify → run, with the JIT kicking in for hot code."}];function A(n){return e.jsx(b,{...n,unitId:"Unit2_6",crumb:"MODULE 2 › LESSON 2.6",title:"Capstone: Your Machine, Any Machine",sections:T,quiz:C,next:{title:"Theory Corner: How Java Runs",text:"JDK, JRE and JVM, the differences examiners ask for, and the model answer on how a Java program runs."}})}export{k as EXERCISES,A as default};
