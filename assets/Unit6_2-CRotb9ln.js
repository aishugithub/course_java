import{j as e,r as m}from"./index-BbVPAbyE.js";import{L as C,P as p,C as F,K as x,N as k}from"./Lesson-oks5YP7e.js";import{T as n,C as h,M as S,t as f}from"./CodeExercise-BXF8UIzw.js";import"./programs-DixL9Ug8.js";const b=(s,a=n.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?a:n.border}`,background:s?a:n.card,color:s?"#fff":n.slate}),o=({on:s,dim:a,children:c,col:d=n.green})=>e.jsx("div",{style:{fontFamily:h,fontSize:13.5,whiteSpace:"pre",padding:"1px 8px",borderRadius:4,background:s?f(d,"22"):"none",opacity:a?.35:1},children:c}),v=({lines:s})=>e.jsx("div",{style:{background:n.termBg,color:n.termText,fontFamily:h,fontSize:13.5,borderRadius:10,padding:"8px 14px",minHeight:40,whiteSpace:"pre-wrap"},children:s.join(`
`)||" "}),E=[["+",(s,a)=>s+a],["-",(s,a)=>s-a],["*",(s,a)=>s*a],["/",(s,a)=>Math.trunc(s/a)]];function A(){const[s,a]=m.useState(3),c=20,d=5,t=E[s-1],l=t?`${c} ${t[0]} ${d} = ${t[1](c,d)}`:"Invalid choice";return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:14,color:n.slate},children:"int choice ="}),[1,2,3,4,7].map(i=>e.jsx("button",{onClick:()=>a(i),style:{...b(s===i,n.blue),fontFamily:h},children:i},i))]}),e.jsxs("div",{className:"fh-two",style:{marginTop:10},children:[e.jsxs("div",{style:{border:`1.5px solid ${n.orange}`,borderRadius:10,padding:"8px 4px",background:f(n.orange,"06")},children:[e.jsx("div",{style:{fontFamily:S,fontSize:10.5,color:n.bronze,padding:"0 8px"},children:"ELSE-IF LADDER: ASKS EVERY RUNG"}),[1,2,3,4].map((i,r)=>e.jsx(o,{on:s===i,dim:s<i&&s<=4,children:`${r?"else if":"if"} (choice == ${i}) …   ${s===i?"✓":s>i||s>4?"✗ asked":""}`},i)),e.jsx(o,{on:s>4,dim:s<=4,col:n.red,children:"else …"})]}),e.jsxs("div",{style:{border:`1.5px solid ${n.green}`,borderRadius:10,padding:"8px 4px",background:f(n.green,"06")},children:[e.jsx("div",{style:{fontFamily:S,fontSize:10.5,color:n.bronze,padding:"0 8px"},children:"SWITCH: JUMPS STRAIGHT TO THE LABEL"}),e.jsx(o,{children:"switch (choice) {"}),[1,2,3,4].map(i=>e.jsx(o,{on:s===i,dim:s!==i,children:`    case ${i}: … break;  ${s===i?"← jump":""}`},i)),e.jsx(o,{on:s>4,dim:s<=4,col:n.red,children:`    default: …  ${s>4?"← no label matched":""}`}),e.jsx(o,{children:"}"})]})]}),e.jsx("div",{style:{marginTop:8},children:e.jsx(v,{lines:[l]})})]})}const g=["Tea","Coffee","Juice","Water"];function I(){const[s,a]=m.useState(2),[c,d]=m.useState([!0,!1,!0,!1]),t=[];let l=!1;for(let r=0;r<4&&(r+1===s&&(l=!0),!(l&&(t.push(g[r]),c[r])));r++);return t.length&&c[g.indexOf(t[t.length-1])]||t.push("Nothing"),e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:14,color:n.slate},children:"int choice ="}),[1,2,3,4,5].map(r=>e.jsx("button",{onClick:()=>a(r),style:{...b(s===r,n.blue),fontFamily:h},children:r},r))]}),e.jsxs("div",{className:"fh-two",style:{marginTop:10},children:[e.jsxs("div",{style:{border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 4px",background:n.codeBg},children:[e.jsx(o,{children:"switch (choice) {"}),g.map((r,u)=>e.jsxs("div",{style:{display:"flex",alignItems:"center"},children:[e.jsx(o,{on:t.includes(r),children:`    case ${u+1}: println("${r}");`}),e.jsx("button",{onClick:()=>d(c.map((j,T)=>T===u?!j:j)),style:{...b(c[u],n.green),padding:"2px 9px",fontSize:12,fontFamily:h},children:c[u]?"break;":"+ break"})]},r)),e.jsx(o,{on:t.includes("Nothing"),col:n.red,children:'    default: println("Nothing");'}),e.jsx(o,{children:"}"})]}),e.jsx(v,{lines:t})]}),e.jsxs("div",{style:{fontSize:13.5,color:t.length>1?n.red:n.green,marginTop:6},children:[t.length>1?`Fall-through! Java jumped to case ${s}, then kept going down through every case until it met a break (or the end).`:"Exactly one line: a break stopped it."," Tap the break buttons to add or remove them."]})]})}function R(){const[s,a]=m.useState("Sat"),c=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],d=s==="Sat"||s==="Sun"?"Weekend":s==="Wed"?"Lab day":"College day",t=s==="Sat"||s==="Sun"?0:s==="Wed"?1:2;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:c.map(l=>e.jsxs("button",{onClick:()=>a(l),style:{...b(s===l,n.blue),fontFamily:h},children:['"',l,'"']},l))}),e.jsxs("div",{style:{border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 4px",background:n.codeBg,marginTop:10},children:[e.jsx(o,{children:`String day = "${s}";`}),e.jsx(o,{children:"String type = switch (day) {"}),e.jsx(o,{on:t===0,dim:t!==0,children:'    case "Sat", "Sun" -> "Weekend";'}),e.jsx(o,{on:t===1,dim:t!==1,children:'    case "Wed"        -> "Lab day";'}),e.jsx(o,{on:t===2,dim:t!==2,children:'    default           -> "College day";'}),e.jsx(o,{children:"};"})]}),e.jsxs("div",{style:{fontSize:14,marginTop:6},children:["type = ",e.jsxs("strong",{style:{fontFamily:h,color:n.green},children:['"',d,'"']})]})]})}const w=`public class Main {
    public static void main(String[] args) {
        int a = 20, b = 5;
        int choice = 3;
        switch (choice) {
            case 1:
                System.out.println(a + " + " + b + " = " + (a + b));
                break;
            case 2:
                System.out.println(a + " - " + b + " = " + (a - b));
                break;
            case 3:
                System.out.println(a + " * " + b + " = " + (a * b));
                break;
            case 4:
                System.out.println(a + " / " + b + " = " + (a / b));
                break;
            default:
                System.out.println("Invalid choice");
        }
    }
}`,M=`public class Main {
    public static void main(String[] args) {
        int choice = 2;
        switch (choice) {
            case 1:
                System.out.println("Tea");
            case 2:
                System.out.println("Coffee");
            case 3:
                System.out.println("Juice");
                break;
            case 4:
                System.out.println("Water");
            default:
                System.out.println("Nothing");
        }
    }
}`,N={calc:{id:"calc",kind:"type",title:"The menu calculator",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a menu calculator. Choice 1 adds ",e.jsx("code",{children:"a"})," and ",e.jsx("code",{children:"b"}),', 2 subtracts, 3 multiplies, 4 divides, and any other choice prints "Invalid choice". Once it runs, try ',e.jsx("code",{children:"choice = 1"})," and ",e.jsx("code",{children:"choice = 9"}),"."]}),show:w,typeLines:[2,5,12,14,18],solution:w,hints:["Every case ends with break;","(a * b) needs brackets, or + would join a and b as text first (Lesson 5.5)."],tests:[{expect:"20 * 5 = 100"}],requires:[{re:/switch\s*\(\s*choice\s*\)/,msg:"Switch on choice."},{re:/default\s*:/,msg:"Add a default case."}]},predict:{id:"predict",kind:"predict",title:"Predict: where's the break?",task:e.jsxs(e.Fragment,{children:["Java jumps to ",e.jsx("code",{children:"case 2"}),". Then what? Follow it down until a ",e.jsx("code",{children:"break"}),"."]}),code:M,solution:`Coffee
Juice`,hints:["case 2 prints Coffee and has no break.","It falls into case 3, prints Juice, and meets break."]},fixGrade:{id:"fixGrade",kind:"fix",title:"Bug: the remark printer",task:e.jsxs(e.Fragment,{children:["For grade ",e.jsx("code",{children:"'B'"})," it should print just ",e.jsx("code",{children:"Good"}),". javac stops on one line, and after that the output has one line too many."]}),starter:`public class Main {
    public static void main(String[] args) {
        char grade = 'B';
        switch (grade) {
            case 'A':
                System.out.println("Excellent");
                break;
            case 'B':
                System.out.println("Good")
            case 'C':
                System.out.println("Fair");
                break;
            default:
                System.out.println("Try again");
        }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        char grade = 'B';
        switch (grade) {
            case 'A':
                System.out.println("Excellent");
                break;
            case 'B':
                System.out.println("Good");
                break;
            case 'C':
                System.out.println("Fair");
                break;
            default:
                System.out.println("Try again");
        }
    }
}`,hints:["The println for Good is missing its ;","case 'B' has no break, so it falls into case 'C'.","Add break; after the Good line."],tests:[{expect:"Good"}]},day:{id:"day",kind:"make",title:"Make: day number to day name",task:e.jsxs(e.Fragment,{children:["Set ",e.jsx("code",{children:"int day = 6;"}),". Use a ",e.jsx("code",{children:"switch"})," with cases 1 to 7 (1 = Monday … 7 = Sunday) and a ",e.jsx("code",{children:"default"})," that prints ",e.jsx("code",{children:"Invalid day"}),". For 6 it prints ",e.jsx("code",{children:"Saturday"}),"."]}),starter:`public class Main {
    public static void main(String[] args) {
        int day = 6;
        // switch (day) { … }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int day = 6;
        switch (day) {
            case 1: System.out.println("Monday"); break;
            case 2: System.out.println("Tuesday"); break;
            case 3: System.out.println("Wednesday"); break;
            case 4: System.out.println("Thursday"); break;
            case 5: System.out.println("Friday"); break;
            case 6: System.out.println("Saturday"); break;
            case 7: System.out.println("Sunday"); break;
            default: System.out.println("Invalid day");
        }
    }
}`,hints:['case 1: System.out.println("Monday"); break;',"One case per day, each with its own break.",'default: System.out.println("Invalid day");'],tests:[{expect:"Saturday"}],requires:[{re:/switch\s*\(\s*day\s*\)/,msg:"Switch on day."},{re:/case\s+7/,msg:"Cover all seven days (case 1 to case 7)."},{re:/Sunday/,msg:"Day 7 is Sunday."},{re:/default/,msg:"Add a default for numbers outside 1 to 7."}]}},y=N,W=[{label:"The Menu",kicker:"WHY SWITCH?",title:"One variable, many fixed choices",blocks:[e.jsxs(p,{children:["A canteen machine: press 1 for add, 2 for subtract… An else-if ladder works, but it asks ",e.jsx("code",{children:"choice == 1?"}),", ",e.jsx("code",{children:"choice == 2?"}),"… one by one. A ",e.jsx("strong",{children:"switch"})," reads the value once and jumps to the matching label:"]}),e.jsx(A,{}),e.jsx(F,{title:"The shape",code:`switch (expression) {
    case value1:
        // statements
        break;
    case value2:
        // statements
        break;
    default:
        // when no case matches
}`}),e.jsxs(x,{children:["Use ",e.jsx("code",{children:"switch"})," when ",e.jsx("strong",{children:"one"})," variable is compared with ",e.jsx("strong",{children:"fixed values"})," (1, 2, 3 or 'A', 'B'). Ranges like ",e.jsx("code",{children:"marks >= 90"})," still need an if ladder."]})]},{label:"Fall-Through",kicker:"THE MISSING BREAK",title:"break is the exit door",blocks:[e.jsxs(p,{children:["A ",e.jsx("code",{children:"case"})," label is only an ",e.jsx("strong",{children:"entry point"}),". Once in, Java keeps running down the lines, into the next cases, until it hits ",e.jsx("code",{children:"break"}),". Try different choices and toggle the breaks:"]}),e.jsx(I,{}),e.jsxs(k,{color:n.green,icon:"✅",children:["Fall-through can be useful: ",e.jsx("code",{children:`case 'a': case 'e': case 'i': case 'o': case 'u': System.out.println("Vowel"); break;`})," lets five labels share one line."]}),e.jsxs(x,{children:["Forget a ",e.jsx("code",{children:"break"})," and the next case runs too. ",e.jsx("code",{children:"default"})," runs when nothing matches; it is optional, and usually goes last."]})]},{label:"Modern Switch",kicker:"STRINGS · ARROWS · C VS JAVA",title:"What Java's switch can do that C's can't",blocks:[e.jsxs(p,{children:["In C, a switch works only on whole numbers and characters. Java also switches on ",e.jsx("code",{children:"String"})," (since Java 7), and since Java 14 has the ",e.jsx("strong",{children:"arrow"})," form: no fall-through, no break, and it can hand back a value. Pick a day:"]}),e.jsx(R,{}),e.jsxs(k,{color:n.blue,icon:"ℹ️",children:["Allowed in a Java switch: ",e.jsx("code",{children:"byte short char int"}),", their wrapper classes, ",e.jsx("code",{children:"String"})," and enums. Not allowed: ",e.jsx("code",{children:"long"}),", ",e.jsx("code",{children:"float"}),", ",e.jsx("code",{children:"double"}),", ",e.jsx("code",{children:"boolean"}),". Case labels must be constants, and no two may be the same."]}),e.jsxs(x,{children:["Classic ",e.jsx("code",{children:"case x:"})," needs ",e.jsx("code",{children:"break"}),". Arrow ",e.jsx("code",{children:"case x ->"})," never falls through. Exams usually ask for the classic form, so learn that one by heart."]})]},{label:"Code It",kicker:"HANDS ON",title:"Switches in code",blocks:[e.jsx(p,{children:"The QB menu calculator, then predict, fix, make."}),y.calc,y.predict,y.fixGrade,y.day,e.jsx(x,{children:"if and switch choose a road once. Lesson 6.3 makes a program go round the same road again and again."})]}],$=[{q:"What happens when a case has no break?",options:["Compile error","The switch ends anyway","Execution falls through into the next case","default runs"],answer:2,explain:"A case label is just an entry point. Without break, Java keeps running the next case's statements."},{q:"Which type can NOT be used in a Java switch?",options:["String","char","int","double"],answer:3,explain:"double (and float, long, boolean) are not allowed. String works since Java 7."},{q:'int c = 9; switch (c) { case 1: …; case 2: …; default: System.out.println("X"); } prints…',options:["Nothing","X","Compile error","The case 1 line"],answer:1,explain:"No case matches 9, so default runs."},{q:"Grade from marks (90+, 80+, 70+ …) is best written with…",options:["switch on marks","an else-if ladder","a switch with 100 cases","the ternary operator only"],answer:1,explain:"Ranges need conditions like marks >= 80. A classic switch matches only exact constant values."}];function G(s){return e.jsx(C,{...s,unitId:"Unit6_2",crumb:"MODULE 6 › LESSON 6.2",title:"The Menu: switch",sections:W,quiz:$,next:{title:"Lesson 6.3 — Going Round: while, do-while, for",text:"Five hundred println lines or four lines of loop? Step through every round, and meet the loop that always runs once."}})}export{N as EXERCISES,G as default};
