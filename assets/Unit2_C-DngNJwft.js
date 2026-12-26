import{j as e}from"./index-BbVPAbyE.js";import{P as a,N as y,L as f}from"./Lesson-oks5YP7e.js";import{T as S}from"./CodeExercise-BXF8UIzw.js";import"./programs-DixL9Ug8.js";function v({unitId:i,module:s,title:r,spark:o,flame:l,forge:c,temper:d,quiz:p,next:u,...h}){const m=[{label:"✨ Spark",kicker:"STAGE 1 · TRACE IT",title:"Read it the way Java does",blocks:[e.jsxs(a,{children:["No new content here: this is where ",s," has to work without a lesson beside you. Every stage is typed. Stages unlock one by one; hints still appear when you're stuck, and a worked answer only after several tries."]}),e.jsx(y,{color:S.orange,icon:"🔥",children:"Spark: don't run anything — trace each program in your head (or on paper) and type exactly what it prints, line by line."}),...o]},{label:"🔥 Flame",kicker:"STAGE 2 · BUG HUNT",title:"Find what's wrong",blocks:[e.jsx(a,{children:"These programs run — or almost. Each one hides at least one bug. Run it, compare with what it should do, and fix it. Hidden tests try other inputs."}),...l]},{label:"⚒️ Forge",kicker:"STAGE 3 · FINISH IT",title:"Finish the program",blocks:c},{label:"🗡️ Temper",kicker:"STAGE 4 · WRITE IT",title:"Write it yourself",blocks:[e.jsx(a,{children:"A blank editor and a real problem. Read the whole task first, plan the steps, then build it a piece at a time — run often."}),...d]}];return e.jsx(f,{...h,unitId:i,crumb:`THE CRUCIBLE › ${s.toUpperCase()}`,title:r,sections:m,quiz:p,lockAhead:!0,next:u||{title:"Crucible cleared!",text:"One more toward your course certificate (all ten Crucibles + the Finish Line feedback)."}})}const t=i=>`public class Main {
    public static void main(String[] args) {
${i}
    }
}`,g=t(`        System.out.println("javac");
        System.out.println("->");
        System.out.println(3 * 7);`),k=t(`        System.out.println("10 + 5");
        System.out.println(10 + 5);
        System.out.println(100 / 4 - 5);`),b={spark1:{id:"spark1",kind:"predict",title:"Spark 1 · Text or number?",task:e.jsx(e.Fragment,{children:"Type exactly what this prints."}),code:g,solution:`javac
->
21`,hints:["Each println is one line.","3 * 7 has no quotes, so Java calculates it."]},spark2:{id:"spark2",kind:"predict",title:"Spark 2 · Quotes change everything",task:e.jsx(e.Fragment,{children:"Two lines look almost the same. Type exactly what Java prints."}),code:k,solution:`10 + 5
15
20`,hints:['Inside quotes, "10 + 5" is just text — printed as-is.',"100 / 4 is 25, then − 5."]},flame1:{id:"flame1",kind:"fix",title:"Flame 1 · Three compile errors",task:e.jsxs(e.Fragment,{children:["javac finds three problems here (fix one, run, read the next). It should print ",e.jsx("code",{children:"Bug hunt complete"}),"."]}),starter:`Public class Main {
    public static void main(String[] args) {
        System.out.printn("Bug hunt complete")
    }
}`,solution:t('        System.out.println("Bug hunt complete");'),hints:["Java is case-sensitive — check the very first word.","printn is a typo.","Every statement ends with ;"],tests:[{expect:"Bug hunt complete"}]},flame2:{id:"flame2",kind:"fix",title:"Flame 2 · Compiles fine, still broken",task:e.jsxs(e.Fragment,{children:["60 students are split into groups of ",e.jsx("strong",{children:"6"}),". It should print ",e.jsx("code",{children:"Students: 60"}),", ",e.jsx("code",{children:"Groups of 6:"}),", then the number of groups — calculated by Java."]}),starter:t(`        System.out.println("Students: 60");
        System.out.println("Groups of 6:");
        System.out.println(60 / 0);`),solution:t(`        System.out.println("Students: 60");
        System.out.println("Groups of 6:");
        System.out.println(60 / 6);`),hints:["Two lines print, then it stops. Which kind of error is that — compile-time or run-time?","Divide by the group size."],tests:[{expect:`Students: 60
Groups of 6:
10`}],requires:[{re:/60\s*\/\s*6\b/,msg:"Let Java calculate it: 60 / 6."}]},forge1:{id:"forge1",kind:"complete",title:"Forge 1 · The missing line",task:e.jsxs(e.Fragment,{children:["One line is missing — the one the JVM looks for first. Put it back so the program prints ",e.jsx("code",{children:"Loaded, verified, run!"}),"."]}),starter:`public class Main {
    // the JVM can't find where to start…

        System.out.println("Loaded, verified, run!");
    }
}`,solution:t('        System.out.println("Loaded, verified, run!");'),hints:["Every program needs a starting point (Lesson 2.1).","public static void main(String[] args) {"],tests:[{expect:"Loaded, verified, run!"}]},forge2:{id:"forge2",kind:"complete",title:"Forge 2 · Draw the pipeline",task:e.jsxs(e.Fragment,{children:["Finish the drawing of Module 2. The output must be exactly these 7 lines (the arrow lines start with ",e.jsx("code",{children:"|"})," and one space):",e.jsx("pre",{style:{margin:"8px 0 0",fontSize:13},children:`Main.java
| javac
Main.class
| class loader + verifier
JVM
| JIT
machine code`})]}),starter:t(`        System.out.println("Main.java");
        System.out.println("| javac");
        // finish the pipeline`),solution:t(`        System.out.println("Main.java");
        System.out.println("| javac");
        System.out.println("Main.class");
        System.out.println("| class loader + verifier");
        System.out.println("JVM");
        System.out.println("| JIT");
        System.out.println("machine code");`),hints:["Five more println lines.",'Each arrow line looks like "| javac".'],tests:[{expect:`Main.java
| javac
Main.class
| class loader + verifier
JVM
| JIT
machine code`}]},temper:{id:"temper",kind:"write",title:"Temper · A boarding pass for your bytecode",task:e.jsxs(e.Fragment,{children:["From a blank editor, write a program that prints exactly:",e.jsx("pre",{style:{margin:"8px 0",fontSize:13},children:`BOARDING PASS
FROM: Main.java
VIA: javac
TO: any JVM
Seconds in a day:
86400`}),"The last number must be calculated by Java from ",e.jsx("code",{children:"24 * 60 * 60"}),", not typed."]}),starter:"",solution:t(`        System.out.println("BOARDING PASS");
        System.out.println("FROM: Main.java");
        System.out.println("VIA: javac");
        System.out.println("TO: any JVM");
        System.out.println("Seconds in a day:");
        System.out.println(24 * 60 * 60);`),hints:["Start with the class + main skeleton — from memory.","Six println lines. Each label is followed by a colon and one space.","System.out.println(24 * 60 * 60);"],tests:[{expect:`BOARDING PASS
FROM: Main.java
VIA: javac
TO: any JVM
Seconds in a day:
86400`}],requires:[{re:/24\s*\*\s*60\s*\*\s*60/,msg:"Calculate it in Java: 24 * 60 * 60."}],forbids:[{re:/86400/,msg:"Don't type 86400 yourself — let Java calculate 24 * 60 * 60."}],success:"Written from nothing, compiled, verified, run. The Crucible is cleared."}},n=b,x=[{q:"Which statement about Java in 1995 vs C is true?",options:["Java compiled to x86 machine code like C","Java compiled to bytecode that any JVM could run","Java had no compiler","C ran on any machine unchanged"],answer:1,explain:"Module 1's whole story: one bytecode, many JVMs."},{q:"java Main.class fails with 'Could not find or load main class Main.class'. Fix?",options:["Recompile","Run java Main","Rename the file","Reinstall the JDK"],answer:1,explain:"java takes the class name, not the file name."},{q:"Which JVM component would reject a hacked .class file?",options:["JIT","Garbage collector","Bytecode verifier","javadoc"],answer:2,explain:"The verifier checks bytecode before it runs and throws VerifyError if it's unsafe."},{q:"A friend only wants to run your .jar, not write code. They need…",options:["The full JDK with javac","A Java runtime (JVM + libraries)","A C compiler","The source .java files"],answer:1,explain:"Running needs the JRE part (JVM + class library). javac is only for developers."}];function J(i){return e.jsx(v,{...i,unitId:"Unit2_C",module:"Modules 1–2",title:"The Crucible — How Java Runs",spark:[n.spark1,n.spark2],flame:[n.flame1,n.flame2],forge:[n.forge1,n.forge2],temper:[n.temper],quiz:x,next:{title:"Crucible cleared!",text:"Modules 1 and 2 are forged in. Next: Module 3 — Thinking in Objects."}})}export{b as EXERCISES,J as default};
