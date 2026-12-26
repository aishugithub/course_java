import{j as e,r as g}from"./index-muF8u6X1.js";import{L as F,P as f,C,K as y,N as T}from"./Lesson-PmfRnOP-.js";import{T as s,C as c,M as S,t as k}from"./CodeExercise-D0OuKm7k.js";import"./programs-BUd-P_wI.js";const u=(t,a=s.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${t?a:s.border}`,background:t?a:s.card,color:t?"#fff":s.slate}),o=({on:t,dim:a,children:n,col:d=s.green})=>e.jsx("div",{style:{fontFamily:c,fontSize:14,whiteSpace:"pre",padding:"1px 8px",borderRadius:4,background:t?k(d,"22"):"none",opacity:a?.35:1},children:n}),z=({lines:t})=>e.jsx("div",{style:{background:s.termBg,color:s.termText,fontFamily:c,fontSize:13.5,borderRadius:10,padding:"8px 14px",minHeight:40,whiteSpace:"pre-wrap"},children:t.join(`
`)||" "});function A(){const[t,a]=g.useState(35),[n,d]=g.useState(!1),r=t>=40,i=n?[r?"Pass":"Fail"]:["Pass","Fail"];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap",alignItems:"center"},children:[e.jsxs("label",{style:{fontSize:14,color:s.slate},children:["int marks = ",e.jsx("strong",{style:{fontFamily:c,color:s.navy},children:t}),e.jsx("input",{type:"range",min:0,max:100,value:t,onChange:x=>a(+x.target.value),style:{display:"block",width:220,accentColor:s.blue}})]}),e.jsx("button",{onClick:()=>d(!n),style:u(n,s.green),children:n?"With if / else ✓":"Add if / else"})]}),e.jsxs("div",{className:"fh-two",style:{marginTop:10},children:[e.jsx("div",{style:{border:`1px solid ${s.border}`,borderRadius:10,padding:"8px 4px",background:s.codeBg},children:n?e.jsxs(e.Fragment,{children:[e.jsx(o,{children:"if (marks >= 40) {"}),e.jsx(o,{on:r,dim:!r,children:'    System.out.println("Pass");'}),e.jsx(o,{children:"} else {"}),e.jsx(o,{on:!r,dim:r,col:s.red,children:'    System.out.println("Fail");'}),e.jsx(o,{children:"}"})]}):e.jsxs(e.Fragment,{children:[e.jsx(o,{on:!0,children:'System.out.println("Pass");'}),e.jsx(o,{on:!0,col:s.red,children:'System.out.println("Fail");'})]})}),e.jsx(z,{lines:i})]}),e.jsx("div",{style:{fontSize:13.5,color:n?s.green:s.red,marginTop:6},children:n?`marks >= 40 is ${r}, so only the ${r?"if":"else"} block runs. One road, never both.`:"Every line runs, top to bottom, every time. The program says Pass and Fail to the same student."})]})}const v=[[90,"O"],[80,"A+"],[70,"A"],[60,"B+"],[50,"B"],[40,"C"]];function L(){const[t,a]=g.useState(73),[n,d]=g.useState(!1),r=n?[...v].reverse():v,i=r.findIndex(([l])=>t>=l),x=i<0?"F":r[i][1];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap",alignItems:"center"},children:[e.jsxs("label",{style:{fontSize:14,color:s.slate},children:["int marks = ",e.jsx("strong",{style:{fontFamily:c,color:s.navy},children:t}),e.jsx("input",{type:"range",min:0,max:100,value:t,onChange:l=>a(+l.target.value),style:{display:"block",width:240,accentColor:s.blue}})]}),e.jsx("button",{onClick:()=>d(!n),style:u(n,s.orange),children:n?"Wrong order (40 first)":"Try the wrong order"})]}),e.jsxs("div",{style:{border:`1px solid ${s.border}`,borderRadius:10,padding:"8px 4px",background:s.codeBg,marginTop:10},children:[r.map(([l,h],p)=>{const m=i<0||p<=i,b=p===i;return e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx(o,{on:b,dim:!m,children:`${p?"} else if":"if"} (marks >= ${l}) {  grade = "${h}";`}),m&&e.jsx("span",{style:{fontSize:12.5,fontFamily:c,color:b?s.green:s.red},children:b?"true → stop here":"false"}),!m&&e.jsx("span",{style:{fontSize:12,color:s.muted},children:"skipped"})]},l)}),e.jsx("div",{style:{display:"flex",alignItems:"center",gap:10},children:e.jsx(o,{on:i<0,dim:i>=0,col:s.red,children:'} else {  grade = "F";'})}),e.jsx(o,{children:"}"})]}),e.jsxs("div",{style:{fontSize:15,marginTop:8},children:["Grade: ",e.jsx("strong",{style:{fontFamily:c,color:x==="F"?s.red:s.green},children:x}),n&&t>=50&&e.jsxs("span",{style:{color:s.red,fontSize:13.5},children:[" ← wrong! ",t," passes the first check (≥ 40) and the ladder stops there."]})]})]})}function E(){const[t,a]=g.useState([40,25,55]),[n,d,r]=t,i=n>=d&&n>=r?"a":d>=r?"b":"c",x=(l,h)=>a(t.map((p,m)=>m===l?h:p));return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:14,flexWrap:"wrap"},children:["a","b","c"].map((l,h)=>e.jsxs("label",{style:{fontSize:13.5,color:s.slate},children:[l," = ",e.jsx("strong",{style:{fontFamily:c,color:i===l?s.green:s.navy},children:t[h]}),e.jsx("input",{type:"range",min:0,max:99,value:t[h],onChange:p=>x(h,+p.target.value),style:{display:"block",width:140,accentColor:s.blue}})]},l))}),e.jsxs("div",{style:{border:`1px solid ${s.border}`,borderRadius:10,padding:"8px 4px",background:s.codeBg,marginTop:10},children:[e.jsx(o,{on:i==="a",dim:i!=="a",children:`if (a >= b && a >= c)        → ${n>=d} && ${n>=r}`}),e.jsx(o,{on:i==="b",dim:i==="a",children:`else if (b >= c)              → ${i==="a"?"skipped":d>=r}`}),e.jsx(o,{on:i==="c",dim:i!=="c",children:"else                          → c wins"})]}),e.jsxs("div",{style:{fontSize:14,marginTop:6},children:["Largest: ",e.jsx("strong",{style:{color:s.green,fontFamily:c},children:Math.max(n,d,r)})," ",e.jsx("span",{style:{color:s.muted,fontSize:13},children:"(once a has lost, the second test only needs to compare b with c)"})]})]})}function P(){const[t,a]=g.useState("int"),n={int:[`int n = 5;
if (n) printf("non-zero");`,"prints non-zero: any int that isn't 0 counts as true",`int n = 5;
if (n) System.out.println("non-zero");`,"error: incompatible types: int cannot be converted to boolean","Java wants a real true/false. Write the question out: if (n != 0)."],semi:[`if (marks >= 40);
    printf("Pass");`,"always prints Pass",`if (marks >= 40);
    System.out.println("Pass");`,"compiles, always prints Pass","Same trap in both languages: the ; ends the if with an empty statement, so the next line is no longer inside it."],brace:[`if (marks >= 40)
    printf("Pass");
    printf("Well done");`,"Well done prints even for 10 marks",`if (marks >= 40)
    System.out.println("Pass");
    System.out.println("Well done");`,"Well done prints even for 10 marks","Without { }, an if controls only ONE statement. Indentation means nothing to javac. Always use braces."]}[t];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>a("int"),style:u(t==="int"),children:"if (n)"}),e.jsx("button",{onClick:()=>a("semi"),style:u(t==="semi"),children:"Stray ;"}),e.jsx("button",{onClick:()=>a("brace"),style:u(t==="brace"),children:"Missing "})]}),e.jsxs("div",{className:"fh-two",children:[e.jsxs("div",{style:{border:`1.5px solid ${s.orange}`,borderRadius:12,padding:"10px 14px",background:k(s.orange,"08")},children:[e.jsx("div",{style:{fontFamily:S,fontSize:10.5,color:s.bronze},children:"C"}),e.jsx("pre",{style:{fontFamily:c,fontSize:13.5,margin:"4px 0"},children:n[0]}),e.jsxs("div",{style:{fontSize:13,color:s.orange},children:["→ ",n[1]]})]}),e.jsxs("div",{style:{border:`1.5px solid ${t==="int"?s.green:s.red}`,borderRadius:12,padding:"10px 14px",background:k(t==="int"?s.green:s.red,"08")},children:[e.jsx("div",{style:{fontFamily:S,fontSize:10.5,color:s.bronze},children:"JAVA"}),e.jsx("pre",{style:{fontFamily:c,fontSize:13.5,margin:"4px 0"},children:n[2]}),e.jsxs("div",{style:{fontSize:13,color:s.red},children:["→ ",n[3]]})]})]}),e.jsx("div",{style:{fontSize:13.5,color:s.slate,marginTop:8},children:n[4]})]})}const w=`public class Main {
    public static void main(String[] args) {
        int n = -7;
        if (n > 0) {
            System.out.println(n + " is positive");
        } else if (n < 0) {
            System.out.println(n + " is negative");
        } else {
            System.out.println(n + " is zero");
        }
    }
}`,M=`public class Main {
    public static void main(String[] args) {
        int marks = 65;
        if (marks >= 40) {
            System.out.println("Pass");
        }
        if (marks >= 60) {
            System.out.println("First class");
        } else {
            System.out.println("Second class");
        }
        if (marks > 90) {
            System.out.println("Gold medal");
        }
        System.out.println("Done");
    }
}`,I={sign:{id:"sign",kind:"type",title:"Positive, negative or zero?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," look at a number ",e.jsx("code",{children:"n"})," and say whether it is positive, negative or zero. Once it runs, change ",e.jsx("code",{children:"n"})," to ",e.jsx("code",{children:"0"})," and to ",e.jsx("code",{children:"12"})," and run again: a different road each time."]}),show:w,typeLines:[1,4,6,8],solution:w,hints:["Each block opens with { and closes with }.","} else if (n < 0) { sits on one line."],tests:[{expect:"-7 is negative"}],requires:[{re:/else\s+if/,msg:"Use an else if for the second question."}]},predict:{id:"predict",kind:"predict",title:"Predict: three ifs, not a ladder",task:e.jsxs(e.Fragment,{children:["These are three ",e.jsx("strong",{children:"separate"})," ",e.jsx("code",{children:"if"}),"s, not one ladder. Each one is asked on its own. What prints?"]}),code:M,solution:`Pass
First class
Done`,hints:["65 >= 40 is true: Pass.","The second if has its own else. 65 >= 60?","65 > 90 is false and that if has no else."]},fixBig:{id:"fixBig",kind:"fix",title:"Bug: largest of three",task:e.jsxs(e.Fragment,{children:["It should print ",e.jsx("code",{children:"Largest: 55"}),". javac stops first (a brace is missing). Then it prints the wrong number: the first test lets ",e.jsx("code",{children:"a"})," win when it beats just ",e.jsx("em",{children:"one"})," of the others."]}),starter:`public class Main {
    public static void main(String[] args) {
        int a = 40, b = 25, c = 55;
        if (a > b || a > c) {
            System.out.println("Largest: " + a);
        } else if (b > c)
            System.out.println("Largest: " + b);
        } else {
            System.out.println("Largest: " + c);
        }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int a = 40, b = 25, c = 55;
        if (a > b && a > c) {
            System.out.println("Largest: " + a);
        } else if (b > c) {
            System.out.println("Largest: " + b);
        } else {
            System.out.println("Largest: " + c);
        }
    }
}`,hints:["} else if (b > c) needs a { at the end of the line.","a is the largest only if it beats b AND c.","Change || to &&."],tests:[{expect:"Largest: 55"}],forbids:[{re:/"Largest: 55"/,msg:"Print the variable, don't type 55 into the text."}]},grade:{id:"grade",kind:"make",title:"Make: the grade calculator",task:e.jsxs(e.Fragment,{children:["Set ",e.jsx("code",{children:"int marks = 73;"})," and use an else-if ladder to store a ",e.jsx("code",{children:"String grade"}),": 90+ ",e.jsx("code",{children:"O"}),", 80+ ",e.jsx("code",{children:"A+"}),", 70+ ",e.jsx("code",{children:"A"}),", 60+ ",e.jsx("code",{children:"B+"}),", 50+ ",e.jsx("code",{children:"B"}),", 40+ ",e.jsx("code",{children:"C"}),", below 40 ",e.jsx("code",{children:"F"}),". Print ",e.jsx("code",{children:"Marks: 73, Grade: A"}),"."]}),starter:`public class Main {
    public static void main(String[] args) {
        int marks = 73;
        String grade;
        // the ladder goes here, highest first
        System.out.println("Marks: " + marks + ", Grade: " + grade);
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int marks = 73;
        String grade;
        if (marks >= 90) {
            grade = "O";
        } else if (marks >= 80) {
            grade = "A+";
        } else if (marks >= 70) {
            grade = "A";
        } else if (marks >= 60) {
            grade = "B+";
        } else if (marks >= 50) {
            grade = "B";
        } else if (marks >= 40) {
            grade = "C";
        } else {
            grade = "F";
        }
        System.out.println("Marks: " + marks + ", Grade: " + grade);
    }
}`,hints:['Start with if (marks >= 90) { grade = "O"; }',"Then } else if (marks >= 80) { … and so on down.",'End with } else { grade = "F"; } so grade always gets a value (javac checks that!).'],tests:[{expect:"Marks: 73, Grade: A"}],requires:[{re:/else\s+if[\s\S]*else\s+if[\s\S]*else\s+if/,msg:"Build the full ladder with else if, one rung per grade."},{re:/else\s*\{/,msg:"End the ladder with a plain else for F."},{re:/"O"/,msg:'The top grade is "O".'}]}},j=I,O=[{label:"The Need",kicker:"WHY DECISIONS?",title:"A program that can't choose",blocks:[e.jsxs(f,{children:["Every program so far ran every line, top to bottom. Lesson 5.3 gave you questions with ",e.jsx("code",{children:"true"}),"/",e.jsx("code",{children:"false"})," answers; now a program can ",e.jsx("strong",{children:"act"})," on the answer. Slide the marks, then add the ",e.jsx("code",{children:"if"}),":"]}),e.jsx(A,{}),e.jsx(C,{title:"The shape",code:`if (condition) {
    // runs when condition is true
} else {
    // runs when condition is false
}`}),e.jsxs(y,{children:[e.jsx("code",{children:"if"})," is a fork in the road: the condition (a boolean) picks ",e.jsx("strong",{children:"one"})," block. ",e.jsx("code",{children:"else"})," is optional: leave it out and nothing happens when the condition is false."]})]},{label:"The Ladder",kicker:"ELSE IF",title:"More than two roads",blocks:[e.jsxs(f,{children:["Grades have seven roads, not two. An ",e.jsx("strong",{children:"else-if ladder"})," asks its questions top to bottom and ",e.jsx("strong",{children:"stops at the first true"}),". Slide the marks, then try the wrong order:"]}),e.jsx(L,{}),e.jsxs(y,{children:["In a ladder, exactly one block runs: the first one whose condition is true. Put the ",e.jsx("strong",{children:"strictest"})," test first (90 before 80 before 40)."]})]},{label:"Two Ways",kicker:"LARGEST OF THREE · C VS JAVA",title:"Combining conditions, and three traps",blocks:[e.jsxs(f,{children:["A classic exam program. Join conditions with ",e.jsx("code",{children:"&&"})," from Lesson 5.3. Move the sliders and watch which line wins:"]}),e.jsx(E,{}),e.jsxs(f,{children:["Coming from C? Java's ",e.jsx("code",{children:"if"})," is stricter. Click through the traps:"]}),e.jsx(P,{}),e.jsxs(T,{color:s.blue,icon:"ℹ️",children:["An if can sit inside another if (a ",e.jsx("strong",{children:"nested if"}),"): ",e.jsxs("code",{children:["if (a > b) ","{"," if (a > c) … ","}"]}),". Often ",e.jsx("code",{children:"&&"})," says the same thing in one line."]}),e.jsxs(y,{children:["Java's condition must be a ",e.jsx("code",{children:"boolean"}),": no ",e.jsx("code",{children:"if (n)"}),". Always use braces, and never put ",e.jsx("code",{children:";"})," straight after ",e.jsx("code",{children:"if (…)"}),"."]})]},{label:"Code It",kicker:"HANDS ON",title:"Decisions in code",blocks:[e.jsx(f,{children:"Four programs straight from the question bank. Type, predict, fix, make."}),j.sign,j.predict,j.fixBig,j.grade,e.jsxs(y,{children:["A tower of ",e.jsx("code",{children:"else if"}),"s that all compare one variable with fixed values is begging to be a ",e.jsx("code",{children:"switch"}),". That's Lesson 6.2."]})]}],B=[{q:"int x = 0; if (x) { … } in Java gives…",options:["The block is skipped","The block runs","Compile error: int cannot be converted to boolean","A run-time crash"],answer:2,explain:"Java needs a boolean condition. Write if (x != 0)."},{q:"marks = 85. Ladder: if (marks >= 40) C, else if (marks >= 80) A+, else F. Grade?",options:["A+","C","F","Both C and A+"],answer:1,explain:"The ladder stops at the first true test. 85 >= 40 is true, so C. Put the strictest test first."},{q:'What does this print for marks = 30?  if (marks >= 40); System.out.println("Pass");',options:["Nothing","Pass","Compile error","Fail"],answer:1,explain:"The ; ends the if with an empty statement. The println is outside the if and always runs."},{q:"In an if / else if / else chain, how many blocks run?",options:["All true ones","Exactly one","At most two","None if else is present"],answer:1,explain:"The first true block runs, or the else if none are true. Exactly one."}];function q(t){return e.jsx(F,{...t,unitId:"Unit6_1",crumb:"MODULE 6 › LESSON 6.1",title:"Fork in the Road: if, else, else if",sections:O,quiz:B,next:{title:"Lesson 6.2 — The Menu: switch",text:"Press 1 to add, 2 to subtract: one switch replaces a tower of ifs, until a missing break falls through."}})}export{I as EXERCISES,q as default};
