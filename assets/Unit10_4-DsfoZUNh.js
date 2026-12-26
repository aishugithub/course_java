import{j as e,r as u}from"./index-BbVPAbyE.js";import{L as O,P as l,N as w,K as p,b as f}from"./Lesson-oks5YP7e.js";import{T as t,C as h,t as x,M as j}from"./CodeExercise-BXF8UIzw.js";import"./programs-DixL9Ug8.js";const v=(n,o=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?o:t.border}`,background:n?o:t.card,color:n?"#fff":t.slate}),m={fontFamily:h,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},N=n=>({background:t.termBg,color:n?t.termErr:t.termText,fontFamily:h,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"}),k={c:{label:"C",col:t.orange,code:`int total = 450, subjects = 0;
int avg = total / subjects;
printf("Average: %d\\n", avg);
printf("Report done\\n");`,out:"Floating point exception (core dumped)",err:!0,say:"C gives no line number and no reason you can act on. The OS kills the program, and in some cases (like a bad array index) C doesn't even stop: it carries on with garbage."},java:{label:"Java, no try",col:t.red,code:`int total = 450, subjects = 0;
int avg = total / subjects;
System.out.println("Average: " + avg);
System.out.println("Report done");`,out:`Exception in thread "main" java.lang.ArithmeticException: / by zero
    at Main.main(Main.java:4)`,err:!0,say:'Better: Java names the problem and the line. But the program still dies. "Report done" never prints.'},tryc:{label:"Java with try-catch",col:t.green,code:`int total = 450, subjects = 0;
try {
    int avg = total / subjects;
    System.out.println("Average: " + avg);
} catch (ArithmeticException e) {
    System.out.println("No subjects yet");
}
System.out.println("Report done");`,out:`No subjects yet
Report done`,err:!1,say:"The program catches the problem, says something useful, and keeps going."}};function C(){const[n,o]=u.useState("c"),r=k[n];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(k).map(([i,s])=>e.jsx("button",{onClick:()=>o(i),style:v(n===i,s.col),children:s.label},i))}),e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsx("div",{style:{...m,flex:"1 1 300px",borderLeft:`4px solid ${r.col}`},children:r.code}),e.jsx("div",{style:{...N(r.err),flex:"1 1 260px",marginTop:8},children:r.out})]}),e.jsx("div",{style:{fontSize:14,color:r.col},children:r.say})]})}const R=["try {",'    System.out.println("Start");',"    int avg = total / subjects;",'    System.out.println("Average: " + avg);',"} catch (ArithmeticException e) {",'    System.out.println("Error: " + e.getMessage());',"} finally {",'    System.out.println("Report done");',"}",'System.out.println("Next student");'];function z(){const[n,o]=u.useState(5),[r,i]=u.useState(0),s=n===0,g=s?[1,2,5,7,9]:[1,2,3,7,9],A=s?["Start",null,"Error: / by zero","Report done","Next student"]:["Start",null,`Average: ${Math.floor(450/n)}`,"Report done","Next student"],c=g[r],I=A.slice(0,r+1).filter(Boolean),b=r===g.length-1,F=a=>{o(a),i(0)};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",fontFamily:h,fontSize:14},children:[e.jsx("span",{children:"int total = 450; int subjects ="}),[5,3,0].map(a=>e.jsx("button",{onClick:()=>F(a),style:{...v(n===a,a===0?t.red:t.blue),fontFamily:h},children:a},a)),e.jsx("span",{children:";"})]}),e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsx("div",{style:{...m,padding:"6px 0",flex:"1 1 330px"},children:R.map((a,d)=>{const S=s&&r>=1&&d===3;return e.jsx("div",{style:{padding:"0 12px",background:d===c?x(t.amber,"35"):"transparent",color:S?t.muted:t.text,textDecoration:S?"line-through":"none"},children:a},d)})}),e.jsx("div",{style:{...N(!1),flex:"0 1 220px",marginTop:8,minHeight:60},children:I.map((a,d)=>e.jsx("div",{style:{color:a.startsWith("Error")?t.termErr:t.termText},children:a},d))})]}),e.jsxs("div",{style:{fontSize:14,color:t.slate,margin:"6px 0"},children:[c===2&&s&&"450 / 0: an ArithmeticException is THROWN here. The rest of the try block is skipped.",c===2&&!s&&`450 / ${n} works fine.`,c===5&&'Jump straight to the matching catch. e.getMessage() is "/ by zero".',c===3&&"No problem, so the try block finishes and the catch is skipped entirely.",c===7&&"finally runs either way: error or not.",c===9&&"The program carries on. Nothing crashed.",c===1&&"Enter the try block."]}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>i(Math.max(0,r-1)),style:f(t.card,t.navy),children:"◀ Back"}),e.jsx("button",{disabled:b,onClick:()=>i(r+1),style:f(b?t.muted:t.navy,"#fff",b),children:"Step ▶"}),e.jsxs("span",{style:{fontFamily:j,fontSize:12,color:t.muted,alignSelf:"center"},children:[r+1," / ",g.length]})]})]})}const E=[{label:"nothing goes wrong",line:"int x = 10 / 2;",hit:-1,msg:""},{label:"divide by zero",line:"int x = 10 / 0;",hit:0,msg:"/ by zero"},{label:"box 5 of 3",line:"int x = marks[5];",hit:1,msg:"Index 5 out of bounds for length 3"},{label:'"12a" as a number',line:'int x = Integer.parseInt("12a");',hit:2,msg:'For input string: "12a"'},{label:"a null String",line:"int x = name.length();   // name is null",hit:3,msg:"NullPointerException"}],M=["ArithmeticException","ArrayIndexOutOfBoundsException","NumberFormatException","Exception"];function W(){const[n,o]=u.useState(0),r=E[n];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:E.map((i,s)=>e.jsx("button",{onClick:()=>o(s),style:v(n===s,s?t.red:t.green),children:i.label},i.label))}),e.jsxs("div",{style:{...m,padding:"6px 0"},children:[e.jsxs("div",{style:{padding:"0 12px"},children:["try ","{"]}),e.jsxs("div",{style:{padding:"0 12px",background:x(t.amber,"30")},children:["    ",r.line]}),M.map((i,s)=>e.jsxs("div",{style:{padding:"0 12px",background:r.hit===s?x(t.green,"20"):"transparent",fontWeight:r.hit===s?700:400},children:["}"," catch (",i," e) ","{","  ... ",r.hit===s&&e.jsx("span",{style:{color:t.green,fontFamily:j,fontSize:11},children:" ◀ this one runs"})]},i)),e.jsxs("div",{style:{padding:"0 12px",background:x(t.blue,"18")},children:["}"," finally ","{","  ...  ",e.jsx("span",{style:{color:t.blue,fontFamily:j,fontSize:11},children:"◀ always runs"})]}),e.jsx("div",{style:{padding:"0 12px"},children:"}"})]}),e.jsx("div",{style:{fontSize:14,color:t.slate},children:r.hit===-1?"No exception: every catch is skipped. finally still runs.":r.hit===3?"NullPointerException has no catch of its own, so it falls to catch (Exception e), the catch-all at the bottom.":e.jsxs(e.Fragment,{children:["Java checks the catches top to bottom and runs the FIRST one that matches. e.getMessage(): ",e.jsx("code",{children:r.msg})]})})]})}function P(){const n=(o,r,i)=>e.jsxs("div",{style:{border:`2px solid ${r}`,borderRadius:8,padding:"5px 9px",background:x(r,"0E"),fontFamily:h,fontSize:12.5,textAlign:"center"},children:[o,i&&e.jsx("div",{style:{fontFamily:"inherit",fontSize:11,color:t.muted},children:i})]});return e.jsxs("div",{style:{margin:"8px 0 10px",display:"grid",gap:8,justifyItems:"center"},children:[n("Throwable",t.navy),e.jsxs("div",{style:{display:"flex",gap:30,flexWrap:"wrap",justifyContent:"center"},children:[e.jsxs("div",{style:{display:"grid",gap:6,justifyItems:"center"},children:[n("Error",t.muted,"JVM trouble: don't catch"),n("OutOfMemoryError",t.muted),n("StackOverflowError",t.muted)]}),e.jsxs("div",{style:{display:"grid",gap:6,justifyItems:"center"},children:[n("Exception",t.blue,"your program can recover"),e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",justifyContent:"center"},children:[e.jsxs("div",{style:{display:"grid",gap:6,justifyItems:"center"},children:[n("RuntimeException",t.red),n("ArithmeticException",t.red),n("ArrayIndexOutOfBounds...",t.red),n("NumberFormatException",t.red),n("NullPointerException",t.red)]}),e.jsxs("div",{style:{display:"grid",gap:6,justifyItems:"center"},children:[n("IOException",t.purple),n("FileNotFoundException",t.purple),n("InterruptedException",t.purple)]})]})]})]})]})}const B=[{code:`try {
    int n = Integer.parseInt(s);
} catch (Exception e) {
    System.out.println("Something went wrong");
} catch (NumberFormatException e) {
    System.out.println("Not a number");
}`,err:"Unreachable catch block for NumberFormatException. It is already handled by the catch block for Exception",fix:"Exception catches everything below it. Put the specific catch first, the general one last."},{code:`try {
    int avg = 450 / 5;
}
System.out.println(avg);`,err:"'try' without 'catch', 'finally' or resource declarations",fix:"A try needs at least one catch or a finally. (And avg lives only inside the try's braces, Lesson 8.2.)"},{code:`try {
    int avg = 450 / 5;
} catch (ArithmeticException e) {
}
System.out.println(avg);`,err:"avg cannot be resolved to a variable",fix:"Variables declared inside try { } die at its closing brace. Declare int avg = 0; before the try."}];function L(){const[n,o]=u.useState({});return e.jsx("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",margin:"6px 0 10px"},children:B.map((r,i)=>e.jsxs("div",{style:{border:`1.5px solid ${n[i]?t.red:t.border}`,borderRadius:10,padding:10,background:t.card},children:[e.jsx("div",{style:{...m,margin:0,fontSize:12.5},children:r.code}),n[i]?e.jsxs("div",{style:{marginTop:8},children:[e.jsx("div",{style:{background:t.termBg,color:t.termErr,fontFamily:h,fontSize:12,borderRadius:6,padding:"6px 9px"},children:r.err}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginTop:6},children:r.fix})]}):e.jsx("button",{onClick:()=>o({...n,[i]:!0}),style:{...f(t.amber,t.navy),marginTop:8},children:"Compile it"})]},i))})}const T=`public class Main {
    public static void main(String[] args) {
        int total = 450;
        int subjects = 0;
        try {
            int avg = total / subjects;
            System.out.println("Average: " + avg);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        } finally {
            System.out.println("Report done");
        }
        System.out.println("Program continues");
    }
}`,q=`public class Main {
    public static void main(String[] args) {
        int[] marks = { 70, 85, 90 };
        try {
            System.out.println("Start");
            System.out.println(marks[3]);
            System.out.println("After");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("No such box");
        } finally {
            System.out.println("Finally");
        }
        System.out.println("End");
    }
}`,J=`public class Main {
    public static void main(String[] args) {
        String[] typed = { "4", "four", "2" };
        for (String t : typed) {
            int n = Integer.parseInt(t);
            System.out.println("Total: " + n * 150);
        }
    }
}`,H={avgTyped:{id:"avgTyped",kind:"type",title:"try, catch, finally",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"}),' work out an average mark when the number of subjects is 0, without the program crashing: say what went wrong, always print "Report done", and carry on. Type the ',e.jsx("code",{children:"try"}),", the ",e.jsx("code",{children:"catch"}),", the ",e.jsx("code",{children:"finally"})," and the brace that closes ",e.jsx("code",{children:"main"}),"."]}),show:T,typeLines:[5,8,10,14],solution:T,hints:["try {","} catch (ArithmeticException e) {","} finally {","}  (four spaces, then the brace that closes main)"],tests:[{expect:`Cannot divide by zero
Report done
Program continues`}],requires:[{re:/catch\s*\(\s*ArithmeticException\s+\w+\s*\)/,msg:"Catch the right problem: catch (ArithmeticException e)"},{re:/finally\s*\{/,msg:"Keep the finally block."}]},box:{id:"box",kind:"predict",title:"Predict: what gets skipped?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the array has boxes 0 to 2, and the program tries to print box 3 inside a ",e.jsx("code",{children:"try"})," with a ",e.jsx("code",{children:"catch"})," and a ",e.jsx("code",{children:"finally"}),". Trace carefully: which lines print?"]}),code:q,solution:`Start
No such box
Finally
End`,hints:['marks[3] throws. Does "After" still print?',"After the throw: the matching catch, then finally, then the line after the whole try."]},fixOrder:{id:"fixOrder",kind:"fix",title:"Bug: the catch that can never run",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," turn the text ",e.jsx("code",{children:'"12a"'})," into a number, and if it is not a number, say so. It should print ",e.jsx("code",{children:"Not a number: 12a"}),". Java says one catch block is unreachable. Fix the order."]}),starter:`public class Main {
    public static void main(String[] args) {
        String text = "12a";
        try {
            int n = Integer.parseInt(text);
            System.out.println(n * 2);
        } catch (Exception e) {
            System.out.println("Something went wrong");
        } catch (NumberFormatException e) {
            System.out.println("Not a number: " + text);
        }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        String text = "12a";
        try {
            int n = Integer.parseInt(text);
            System.out.println(n * 2);
        } catch (NumberFormatException e) {
            System.out.println("Not a number: " + text);
        } catch (Exception e) {
            System.out.println("Something went wrong");
        }
    }
}`,hints:["catch (Exception e) catches every exception, so nothing is left for the one below it.","Swap the two catch blocks: specific first, general last."],tests:[{expect:"Not a number: 12a"}]},tickets:{id:"tickets",kind:"make",title:"Make: a ticket counter that survives typos",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," work out the cost of each customer's tickets (150 each) from what they typed, and keep going when one customer types a word instead of digits. One customer typed ",e.jsx("code",{children:"four"})," and the program crashes. Wrap the parse in try-catch: on a ",e.jsx("code",{children:"NumberFormatException"})," print ",e.jsx("code",{children:"Please type digits: four"})," and carry on. Expected: ",e.jsx("code",{children:"Total: 600"}),", ",e.jsx("code",{children:"Please type digits: four"}),", ",e.jsx("code",{children:"Total: 300"}),"."]}),starter:J,solution:`public class Main {
    public static void main(String[] args) {
        String[] typed = { "4", "four", "2" };
        for (String t : typed) {
            try {
                int n = Integer.parseInt(t);
                System.out.println("Total: " + n * 150);
            } catch (NumberFormatException e) {
                System.out.println("Please type digits: " + t);
            }
        }
    }
}`,hints:["Put the try INSIDE the loop, so one bad entry doesn't end the loop.",'catch (NumberFormatException e) { System.out.println("Please type digits: " + t); }'],tests:[{expect:`Total: 600
Please type digits: four
Total: 300`}],requires:[{re:/catch\s*\(\s*NumberFormatException\s+\w+\s*\)/,msg:"Catch the specific problem: catch (NumberFormatException e)"}]}},y=H,D=[{label:"The Need",kicker:"WHY EXCEPTIONS?",title:"One bad value, whole program dead",blocks:[e.jsx(l,{children:"A report card divides the total by the number of subjects. A new student has 0 subjects so far. Compare what happens:"}),e.jsx(C,{}),e.jsxs(w,{color:t.purple,icon:"🏏",children:["Like a fielder at the boundary: the ball (the problem) is ",e.jsx("strong",{children:"thrown"}),", and if someone ",e.jsx("strong",{children:"catches"})," it, the match goes on. If nobody does, it's six runs: game over for that ball."]}),e.jsxs(p,{children:["An ",e.jsx("strong",{children:"exception"})," is an object Java throws when something goes wrong while the program runs. ",e.jsx("code",{children:"try"})," marks risky code; ",e.jsx("code",{children:"catch"})," handles the problem."]})]},{label:"Trace It",kicker:"SEE IT RUN",title:"The jump from try to catch",blocks:[e.jsx(l,{children:"Choose the number of subjects, then step through. Watch which lines run and which get skipped:"}),e.jsx(z,{}),e.jsxs(p,{children:["When an exception is thrown, the rest of the ",e.jsx("code",{children:"try"})," is skipped and Java jumps to the matching ",e.jsx("code",{children:"catch"}),". ",e.jsx("code",{children:"finally"})," runs whether or not anything went wrong."]})]},{label:"Which Catch?",kicker:"MANY CATCHES",title:"One try, several catches",blocks:[e.jsx(l,{children:"Different problems throw different exception classes. Pick what goes wrong inside the try:"}),e.jsx(W,{}),e.jsx(l,{children:"They're all classes in one family tree. A catch for a parent class also catches all its children:"}),e.jsx(P,{}),e.jsxs(w,{color:t.teal,icon:"🧹",children:[e.jsx("code",{children:"finally"})," is for clean-up that must always happen: closing a file (Unit IV), releasing a lock (Module 11). It even runs if the try block has a ",e.jsx("code",{children:"return"}),"."]}),e.jsxs(p,{children:["Catches are checked top to bottom; the first match wins. Specific exceptions first, ",e.jsx("code",{children:"Exception"})," last."]})]},{label:"Gotchas",kicker:"ERROR SPOTTING",title:"Three compile errors with try",blocks:[e.jsx(l,{children:"Guess what's wrong with each, then compile it:"}),e.jsx(L,{}),e.jsxs(p,{children:["Specific catch before general. A try needs a catch or a finally. Variables inside try "," stay inside."]})]},{label:"Code It",kicker:"HANDS ON",title:"Catch it before it crashes",blocks:[e.jsx(l,{children:"Type a full try-catch-finally, predict what's skipped, fix the catch order, then make a ticket counter that survives a typo."}),y.avgTyped,y.box,y.fixOrder,y.tickets,e.jsx(p,{children:"So far Java threw the exceptions. Lesson 10.5: you throw your own, and invent new kinds like LowBalanceException."})]}],G=[{q:"An exception is thrown on the 2nd of 4 lines in a try. What happens to lines 3 and 4?",options:["They run after the catch","They are skipped","They run before the catch","The program asks the user"],answer:1,explain:"Control jumps from the throwing line straight to the matching catch."},{q:"When does a finally block run?",options:["Only when there's an exception","Only when there's no exception","Always","Never if there's a catch"],answer:2,explain:"finally runs in both cases: it's for clean-up that must always happen."},{q:"Which order of catches compiles?",options:["Exception, then ArithmeticException","ArithmeticException, then Exception","Either order","Only one catch is allowed"],answer:1,explain:"A general catch first would make the specific one unreachable: compile error."},{q:'Integer.parseInt("abc") throws…',options:["ArithmeticException","NullPointerException","NumberFormatException","Nothing; it returns 0"],answer:2,explain:"The text isn't a valid number, so parseInt throws NumberFormatException."}];function X(n){return e.jsx(O,{...n,unitId:"Unit10_4",crumb:"MODULE 10 › LESSON 10.4",title:"When Things Go Wrong: try, catch, finally",sections:D,quiz:G,next:{title:"Lesson 10.5 — throw, throws and Your Own Exceptions",text:"A withdrawal bigger than the balance isn't a Java error. Make it one: LowBalanceException."}})}export{H as EXERCISES,X as default};
