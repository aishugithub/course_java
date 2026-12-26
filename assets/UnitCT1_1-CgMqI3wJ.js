import{j as e,r as h}from"./index-BbVPAbyE.js";import{L as F,P as p,K as f,N as A,b}from"./Lesson-oks5YP7e.js";import{F as E}from"./FourMoves-CQwddqpj.js";import{T as t,t as u,C as x,M as S}from"./CodeExercise-BXF8UIzw.js";import"./programs-DixL9Ug8.js";const y=(i,a=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${i?a:t.border}`,background:i?a:t.card,color:i?"#fff":t.slate}),v=({name:i,v:a,col:o=t.teal})=>e.jsxs("div",{style:{flex:"1 1 90px",border:`2px solid ${o}`,borderRadius:10,padding:"6px 10px",background:u(o,"0C")},children:[e.jsx("div",{style:{fontFamily:S,fontSize:11,color:o},children:i}),e.jsx("div",{style:{fontFamily:x,fontSize:18,fontWeight:700},children:a})]}),k=[{job:"Find every number below 28 that divides 28 exactly",tool:"for loop (Lesson 6.3) + % (Lesson 5.1) + if (Lesson 6.1)",col:t.blue},{job:"Add those divisors up as you find them",tool:"accumulator: sum = 0 before, sum = sum + i inside (Lesson 6.4)",col:t.teal},{job:"Compare the total with 28 and say yes or no",tool:"if / else (Lesson 6.1)",col:t.purple}];function R(){const[i,a]=h.useState("code"),[o,r]=h.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{border:`2px solid ${t.amber}`,borderRadius:12,padding:"10px 14px",background:u(t.amber,"10"),fontSize:15,color:t.text},children:[e.jsx("strong",{children:"Problem:"})," is 28 a ",e.jsx("em",{children:"perfect number"}),"? A number is perfect when its divisors (not counting itself) add up to it: 1 + 2 + 4 + 7 + 14 = 28."]}),e.jsxs("div",{style:{display:"flex",gap:8,margin:"12px 0"},children:[e.jsx("button",{onClick:()=>a("code"),style:y(i==="code",t.red),children:"Start typing code"}),e.jsx("button",{onClick:()=>a("think"),style:y(i==="think",t.green),children:"Think first"})]}),i==="code"?e.jsxs("div",{children:[e.jsx("pre",{style:{fontFamily:x,fontSize:13.5,background:t.codeBg,border:`1.5px solid ${t.red}`,borderRadius:10,padding:"8px 12px",margin:0},children:`public class Main {
    public static void main(String[] args) {
        int n = 28;
        ???   // loop? which numbers?
        ???   // where do I add?
        ???   // when do I print?`}),e.jsx("div",{style:{fontSize:13.5,color:t.red,marginTop:6},children:"Three lines in, three question marks. The trouble is not Java: there is no plan yet."})]}):e.jsxs("div",{children:[k.slice(0,o).map((s,l)=>e.jsxs("div",{style:{display:"flex",gap:10,alignItems:"stretch",marginBottom:8,flexWrap:"wrap"},children:[e.jsxs("div",{style:{flex:"2 1 260px",border:`1.5px solid ${s.col}`,borderRadius:10,padding:"8px 12px",background:t.card,fontSize:14.5},children:[e.jsxs("strong",{children:["Job ",l+1,"."]})," ",s.job]}),e.jsxs("div",{style:{flex:"1 1 200px",borderRadius:10,padding:"8px 12px",background:u(s.col,"12"),fontSize:13,color:t.slate},children:["🧰 ",s.tool]})]},l)),o<k.length?e.jsx("button",{onClick:()=>r(o+1),style:b(),children:"Break off the next job ▶"}):e.jsx("div",{style:{fontSize:14,color:t.green,fontWeight:700},children:"✓ Every job uses a tool you already have. Only the plan was missing."})]})]})}const T=["Decompose","Pattern","Abstract","Algorithm"],M=[t.blue,t.purple,t.teal,t.orange],z=[{s:"Find the divisors, add them, compare the total.",a:0,why:"Splitting one big job into three small ones is decomposition."},{s:"Every i from 1 to n - 1 gets the same test: does it divide n?",a:1,why:"The same test, again and again, is a pattern. Repetition means a loop."},{s:"Whether it is 28, 6 or 496, the rule is just: sum of divisors == n.",a:2,why:"Dropping the details and keeping the bare rule is abstraction."},{s:"Step 1: set sum = 0. Step 2: for i = 1 to n - 1, if n % i == 0, add i to sum. Step 3: ...",a:3,why:"Exact steps, in order, ready to turn into code: an algorithm."}];function L(){const[i,a]=h.useState({});return e.jsx("div",{style:{display:"grid",gap:10,margin:"6px 0 10px"},children:z.map((o,r)=>{const s=i[r],l=s===o.a;return e.jsxs("div",{style:{border:`1.5px solid ${s===void 0?t.border:l?t.green:t.red}`,borderRadius:12,padding:"10px 14px",background:t.card},children:[e.jsxs("div",{style:{fontSize:14.5,color:t.text,marginBottom:8},children:['"',o.s,'"']}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:T.map((c,d)=>e.jsx("button",{onClick:()=>a({...i,[r]:d}),style:y(s===d,M[d]),children:c},c))}),s!==void 0&&e.jsxs("div",{style:{fontSize:13.5,marginTop:6,color:l?t.green:t.red},children:[l?"✓ ":`✗ Not quite. It's ${T[o.a]}. `,o.why]})]},r)})})}const C=[{s:"Step 1: Read the number n.",lines:[3]},{s:"Step 2: Set sum = 0.",lines:[4]},{s:"Step 3: For i = 1 to n - 1, repeat Step 4.",lines:[5,9]},{s:"Step 4: If n % i == 0, add i to sum.",lines:[6,7,8]},{s:'Step 5: If sum == n, print "perfect", else print "not perfect".',lines:[10,11,12,13,14]},{s:"Step 6: Stop.",lines:[15,16]}],j=`public class Main {
    public static void main(String[] args) {
        int n = 28;
        int sum = 0;
        for (int i = 1; i < n; i++) {
            if (n % i == 0) {
                sum = sum + i;
            }
        }
        if (sum == n) {
            System.out.println(n + " is a perfect number");
        } else {
            System.out.println(n + " is not a perfect number");
        }
    }
}`;function N(){const[i,a]=h.useState(2),o=new Set(C[i].lines);return e.jsxs("div",{className:"fh-two",style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"grid",gap:6,alignContent:"start"},children:[e.jsx("div",{style:{fontFamily:S,fontSize:11,color:t.bronze,letterSpacing:1.2},children:"ALGORITHM (LAB MANUAL STYLE)"}),C.map((r,s)=>e.jsx("button",{onClick:()=>a(s),style:{textAlign:"left",cursor:"pointer",fontFamily:"inherit",fontSize:14,borderRadius:9,padding:"8px 12px",border:`1.5px solid ${i===s?t.orange:t.border}`,background:i===s?u(t.orange,"12"):t.card,color:t.text},children:r.s},s))]}),e.jsxs("div",{children:[e.jsx("div",{style:{fontFamily:S,fontSize:11,color:t.bronze,letterSpacing:1.2,marginBottom:6},children:"JAVA"}),e.jsx("pre",{style:{fontFamily:x,fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 0",margin:0,overflowX:"auto"},children:j.split(`
`).map((r,s)=>e.jsx("div",{style:{padding:"0 12px",background:o.has(s+1)?u(t.orange,"22"):"transparent",fontWeight:o.has(s+1)?700:400},children:r||" "},s))})]})]})}function P(){const[i,a]=h.useState(6),[o,r]=h.useState(0),s=[];let l=0;for(let n=1;n<i;n++){const w=i%n===0;w&&(l+=n),s.push({i:n,r:i%n,hit:w,sum:l})}const c=s.slice(0,o),d=c[c.length-1]||{i:"-",r:"-",sum:0},m=o>=s.length,I=n=>{a(n),r(0)};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[6,12,28].map(n=>e.jsxs("button",{onClick:()=>I(n),style:{...y(i===n,t.blue),fontFamily:x},children:["n = ",n]},n))}),e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",margin:"10px 0"},children:[e.jsx(v,{name:"i",v:d.i,col:t.blue}),e.jsx(v,{name:"n % i",v:d.r,col:d.r===0?t.green:t.muted}),e.jsx(v,{name:"sum (accumulator)",v:d.sum,col:t.teal})]}),e.jsx("div",{style:{maxHeight:220,overflowY:"auto",border:`1px solid ${t.border}`,borderRadius:10},children:e.jsxs("table",{style:{borderCollapse:"collapse",fontFamily:x,fontSize:13,width:"100%"},children:[e.jsx("thead",{children:e.jsx("tr",{children:["i","n % i","divides?","sum"].map(n=>e.jsx("th",{style:{position:"sticky",top:0,textAlign:"left",padding:"5px 10px",background:t.deep,fontSize:12},children:n},n))})}),e.jsx("tbody",{children:c.map(n=>e.jsxs("tr",{style:{background:n.hit?u(t.green,"12"):t.card},children:[e.jsx("td",{style:{padding:"4px 10px"},children:n.i}),e.jsx("td",{style:{padding:"4px 10px"},children:n.r}),e.jsx("td",{style:{padding:"4px 10px",color:n.hit?t.green:t.muted},children:n.hit?"yes: add "+n.i:"no"}),e.jsx("td",{style:{padding:"4px 10px",fontWeight:700},children:n.sum})]},n.i))})]})}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>r(Math.min(s.length,o+1)),disabled:m,style:b(t.navy,"#fff",m),children:"Next round ▶"}),e.jsx("button",{onClick:()=>r(s.length),disabled:m,style:b(t.card,t.navy,m),children:"Run to the end"}),e.jsx("button",{onClick:()=>r(0),style:b(t.card,t.navy),children:"Reset"})]}),m&&e.jsxs("div",{style:{marginTop:10,fontSize:15,fontWeight:700,color:l===i?t.green:t.red},children:["sum = ",l,", n = ",i," → ",l===i?`${i} is a perfect number`:`${i} is not a perfect number`]})]})}const D=`public class Main {
    public static void main(String[] args) {
        int n = 12;
        int sum = 0;
        for (int i = 1; i < n; i++) {
            if (n % i == 0) {
                sum = sum + i;
                System.out.println(i + " " + sum);
            }
        }
    }
}`,O={perfect:{id:"perfect",kind:"type",title:"Perfect number",task:e.jsxs(e.Fragment,{children:["The algorithm above, in Java. Type the highlighted lines and run. Then try ",e.jsx("code",{children:"n = 6"}),", ",e.jsx("code",{children:"n = 12"})," and ",e.jsx("code",{children:"n = 496"}),"."]}),show:j,typeLines:[1,5,6,7,10],solution:j,hints:["Step 3 is the loop: for (int i = 1; i < n; i++) {","Step 4 is if (n % i == 0) { with sum = sum + i; inside.","Step 5 compares after the loop: if (sum == n) {"],tests:[{expect:"28 is a perfect number"}],requires:[{re:/i\s*<\s*n/,msg:"Loop while i < n: a number's own value does not count as its divisor here."}]},trace:{id:"trace",kind:"predict",title:"Predict: dry run n = 12",task:e.jsx(e.Fragment,{children:"Do the dry run in your head (or on paper): each time a divisor is found, the program prints it and the sum so far."}),code:D,solution:`1 1
2 3
3 6
4 10
6 16`,hints:["The divisors of 12 below 12 are 1, 2, 3, 4, 6.","sum grows 1, then 1 + 2 = 3, then 3 + 3 = 6 ..."]},fixPerfect:{id:"fixPerfect",kind:"fix",title:"Bug: 6 is not perfect?",task:e.jsxs(e.Fragment,{children:["6 is perfect (1 + 2 + 3 = 6), so this should print ",e.jsx("code",{children:"6 is a perfect number"}),". javac stops first. Fix that, run again, and compare the output with the algorithm: two steps were turned into code wrongly."]}),starter:`public class Main {
    public static void main(String[] args) {
        int n = 6;
        for (int i = 1; i <= n; i++) {
            int sum = 0;
            if (n % i == 0) {
                sum = sum + i;
            }
        }
        if (sum == n) {
            System.out.println(n + " is a perfect number");
        } else {
            System.out.println(n + " is not a perfect number");
        }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int n = 6;
        int sum = 0;
        for (int i = 1; i < n; i++) {
            if (n % i == 0) {
                sum = sum + i;
            }
        }
        if (sum == n) {
            System.out.println(n + " is a perfect number");
        } else {
            System.out.println(n + " is not a perfect number");
        }
    }
}`,hints:["cannot find symbol sum: sum was made inside the loop, so it vanishes when the loop ends. Step 2 comes BEFORE the loop.","Now it says not perfect. Step 3 says i goes up to n - 1. Does i <= n do that?","int sum = 0; above the for, and i < n in the loop header."],tests:[{expect:"6 is a perfect number"}],requires:[{re:/i\s*<\s*n\s*;/,msg:"Step 3: i runs from 1 to n - 1, so the condition is i < n."}]},divisors:{id:"divisors",kind:"make",title:"Make: count the divisors",task:e.jsxs(e.Fragment,{children:["New problem, same moves. Count how many numbers from 1 to n (this time ",e.jsx("strong",{children:"including"})," n) divide n exactly. For ",e.jsx("code",{children:"n = 36"})," print ",e.jsx("code",{children:"36 has 9 divisors"}),". The algorithm is already written as comments: turn each step into code below it."]}),starter:`public class Main {
    public static void main(String[] args) {
        int n = 36;
        // Step 1: set count = 0
        // Step 2: for i = 1 to n, repeat Step 3
        // Step 3: if n % i == 0, add 1 to count
        // Step 4: print n, " has ", count, " divisors"
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int n = 36;
        // Step 1: set count = 0
        int count = 0;
        // Step 2: for i = 1 to n, repeat Step 3
        for (int i = 1; i <= n; i++) {
            // Step 3: if n % i == 0, add 1 to count
            if (n % i == 0) {
                count = count + 1;
            }
        }
        // Step 4: print n, " has ", count, " divisors"
        System.out.println(n + " has " + count + " divisors");
    }
}`,hints:["Step 1: int count = 0; before the loop.","Step 2: for (int i = 1; i <= n; i++) { ... }  (this time n counts)","Step 3: if (n % i == 0) { count = count + 1; }  Step 4: println after the loop."],tests:[{expect:"36 has 9 divisors"}],requires:[{re:/for\s*\(/,msg:"Step 2 needs a for loop."},{re:/%/,msg:"Step 3 tests n % i == 0."}],forbids:[{re:/"36|9 divisors"/,msg:"Print the variables n and count, not typed numbers."}]}},g=O,W=[{label:"The Blank Page",kicker:"WHERE DO I START?",title:"You know the tools. Do you have a plan?",blocks:[e.jsxs(p,{children:["You have loops, ",e.jsx("code",{children:"if"}),", ",e.jsx("code",{children:"%"})," and accumulators from Modules 5 and 6. Yet a fresh problem on a blank page can still freeze you. Try both ways in:"]}),e.jsx(R,{}),e.jsx(f,{children:`A program is written twice: first as a plan in plain words, then in Java. Most "I don't know where to start" moments are a missing plan, not missing Java.`})]},{label:"The Four Moves",kicker:"COMPUTATIONAL THINKING",title:"Four moves from problem to plan",blocks:[e.jsxs(p,{children:["In 2006 the computer scientist Jeannette Wing named the habits programmers use to plan: ",e.jsx("strong",{children:"computational thinking"}),". It comes down to four moves. Click each one for the perfect-number problem:"]}),e.jsx(E,{problem:"Is n a perfect number?",answers:{decompose:`Three small jobs:
1. find every divisor of n below n
2. add them up
3. compare the total with n`,pattern:"The same question for i = 1, 2, 3, ... n - 1: does i divide n? The same work every round means a loop.",abstract:"Forget 28. The bare rule is: (sum of divisors below n) == n. One rule works for 6, 28, 496 and every other n.",algorithm:`Step 1: Read n.
Step 2: Set sum = 0.
Step 3: For i = 1 to n - 1, repeat Step 4.
Step 4: If n % i == 0, add i to sum.
Step 5: If sum == n print perfect, else not perfect.
Step 6: Stop.`}}),e.jsx(p,{children:"Now spot them yourself. Which move is each sentence?"}),e.jsx(L,{}),e.jsxs(f,{children:[e.jsx("strong",{children:"Decompose"})," (split it), ",e.jsx("strong",{children:"pattern"})," (find what repeats), ",e.jsx("strong",{children:"abstract"})," (keep only the rule), ",e.jsx("strong",{children:"algorithm"})," (exact steps). Do them on paper, before the editor."]})]},{label:"Algorithm to Code",kicker:"STEP BY STEP",title:"Every step becomes a few lines",blocks:[e.jsxs(p,{children:["Your lab manual writes every program as an ",e.jsx("strong",{children:"Aim"})," and an ",e.jsx("strong",{children:"Algorithm"}),". That algorithm is move 4. Tap a step to see the Java it turns into:"]}),e.jsx(N,{}),e.jsxs(A,{color:t.blue,icon:"🧭",children:['"Repeat Step 4" became a ',e.jsx("code",{children:"for"}),' loop with Step 4 inside its braces. "If ... else" became ',e.jsx("code",{children:"if / else"}),". Each word in the algorithm has a Java tool waiting for it."]}),e.jsx(f,{children:"Translate one step at a time. If the code is wrong, check which step it came from."})]},{label:"Dry Run",kicker:"CHECK THE PLAN",title:"Run the algorithm by hand",blocks:[e.jsxs(p,{children:["Before trusting a plan, test it with a table: one row per round, one column per variable. This is a ",e.jsx("strong",{children:"dry run"})," (no computer needed). Pick n and step:"]}),e.jsx(P,{}),e.jsx(f,{children:'A dry run catches a bad plan before you type a line. In exams it is also how you answer "trace the output".'})]},{label:"Code It",kicker:"HANDS ON",title:"Plan, then Java",blocks:[e.jsx(p,{children:"Four programs. In the last one the algorithm comes as comments, the way your lab sheets will."}),g.perfect,g.trace,g.fixPerfect,g.divisors,e.jsx(f,{children:"Next: a loop that is 2300 years old. Euclid's method finds the GCD of two numbers, and it is the heart of Lab Experiment 1."})]}],B=[{q:'"Find the divisors, add them, compare." Which move is this?',options:["Pattern","Decompose","Abstract","Algorithm"],answer:1,explain:"Splitting one problem into smaller jobs is decomposition."},{q:"In the perfect-number program, why is int sum = 0; written before the loop?",options:["Java requires all variables at the top","Inside the loop it would reset to 0 every round and vanish after the loop","It runs faster","It doesn't matter"],answer:1,explain:"Step 2 comes before Step 3. Inside the loop, sum would restart each round and not exist after the loop."},{q:"Dry run for n = 8: which numbers are added to sum?",options:["1, 2, 4","1, 2, 4, 8","2, 4","1, 8"],answer:0,explain:"i runs from 1 to 7. 8 % 1, 8 % 2 and 8 % 4 are 0. sum = 7, so 8 is not perfect."},{q:'"For i = 1 to n - 1" becomes which loop header?',options:["for (int i = 1; i <= n; i++)","for (int i = 0; i < n; i++)","for (int i = 1; i < n; i++)","for (int i = 1; i <= n - 2; i++)"],answer:2,explain:"Starts at 1, stops after n - 1: i < n. (i <= n - 1 also works.)"}];function Y(i){return e.jsx(F,{...i,unitId:"UnitCT1_1",crumb:"THINKING I › LESSON CT 1.1",title:"The Four Moves: From Problem to Program",sections:W,quiz:B,next:{title:"Lesson CT 1.2: Euclid's Loop (GCD and LCM)",text:"A 2300-year-old algorithm in five lines of Java, and the key to turning 3.125 into 25/8."}})}export{O as EXERCISES,Y as default};
