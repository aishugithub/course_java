import{j as e,r as h}from"./index-C9e7-0AG.js";import{L as C,P as u,K as f,N as w,b as y}from"./Lesson-B6_0f_-C.js";import{T as n,C as p,t as v,M as F}from"./CodeExercise-CvzUjZnk.js";import"./programs-CdkkHBfw.js";const m=(t,o=n.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${t?o:n.border}`,background:t?o:n.card,color:t?"#fff":n.slate}),b=({name:t,v:o,col:i=n.teal})=>e.jsxs("div",{style:{flex:"1 1 90px",border:`2px solid ${i}`,borderRadius:10,padding:"6px 10px",background:v(i,"0C")},children:[e.jsx("div",{style:{fontFamily:F,fontSize:11,color:i},children:t}),e.jsx("div",{style:{fontFamily:p,fontSize:18,fontWeight:700},children:o})]}),x=({lines:t,col:o=n.termText})=>e.jsx("pre",{style:{margin:0,minHeight:60,fontFamily:p,fontSize:15,lineHeight:1.5,background:n.termBg,color:n.termText,borderRadius:10,padding:"10px 14px"},children:t.map((i,s)=>e.jsx("div",{style:{color:o},children:i||" "},s))});function E(){const[t,o]=h.useState(4),[i,s]=h.useState(!1),l=Array.from({length:t},()=>"*"),r=Array.from({length:t},(a,j)=>"*".repeat(j+1));return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:14,alignItems:"center",flexWrap:"wrap",marginBottom:10},children:[e.jsxs("label",{style:{fontSize:14,color:n.slate},children:["rows = ",e.jsx("strong",{style:{fontFamily:p},children:t})," ",e.jsx("input",{type:"range",min:1,max:8,value:t,onChange:a=>o(+a.target.value),style:{accentColor:n.blue,verticalAlign:"middle"}})]}),e.jsx("button",{onClick:()=>s(!1),style:m(!i,n.orange),children:"One loop"}),e.jsx("button",{onClick:()=>s(!0),style:m(i,n.green),children:"Loop inside a loop"})]}),e.jsxs("div",{className:"fh-two",children:[e.jsx("pre",{style:{margin:0,fontFamily:p,fontSize:13.5,background:n.codeBg,border:`1.5px solid ${i?n.green:n.orange}`,borderRadius:10,padding:"8px 12px"},children:i?`for (int i = 1; i <= ${t}; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print("*");
    }
    System.out.println();
}`:`for (int i = 1; i <= ${t}; i++) {
    System.out.println("*");
}`}),e.jsx(x,{lines:i?r:l})]}),e.jsx("div",{style:{fontSize:13.5,marginTop:6,color:i?n.green:n.orange},children:i?"Row i gets i stars: the inner loop's length depends on the outer loop's i.":"One loop repeats the same row. Every row is one star: a column, not a triangle."})]})}function N(){const[t,o]=h.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:8,marginBottom:8},children:[e.jsx("button",{onClick:()=>o(!1),style:m(!t,n.blue),children:"print"}),e.jsx("button",{onClick:()=>o(!0),style:m(t,n.blue),children:"println"})]}),e.jsxs("div",{className:"fh-two",children:[e.jsx("pre",{style:{margin:0,fontFamily:p,fontSize:13.5,background:n.codeBg,border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 12px"},children:`for (int j = 1; j <= 4; j++) {
    System.out.${t?"println":"print"}(j + " ");
}`}),e.jsx(x,{lines:t?["1","2","3","4"]:["1 2 3 4"]})]}),e.jsx("div",{style:{fontSize:13.5,marginTop:6,color:n.slate},children:t?"println ends the line after every item: a column.":"print stays on the same line: a row. A bare System.out.println(); then ends the row."})]})}function O(){const o=[];for(let d=1;d<=4;d++){for(let c=1;c<=d;c++)o.push({i:d,j:c,kind:"star"});o.push({i:d,j:"-",kind:"nl"})}const[i,s]=h.useState(0),l=[""];o.slice(0,i).forEach(d=>{d.kind==="star"?l[l.length-1]+="*":l.push("")});const r=o[i-1]||{i:"-",j:"-",kind:""},a=i>=o.length,j=r.kind==="star"?3:r.kind==="nl"?5:0,T=["for (int i = 1; i <= 4; i++) {","    for (int j = 1; j <= i; j++) {",'        System.out.print("*");',"    }","    System.out.println();","}"];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10},children:[e.jsx(b,{name:"outer i (hour hand)",v:r.i,col:n.blue}),e.jsx(b,{name:"inner j (minute hand)",v:r.j,col:n.purple}),e.jsx(b,{name:"stars in this row",v:r.i==="-"?"-":`${r.kind==="nl"?r.i:r.j} of ${r.i}`,col:n.teal})]}),e.jsxs("div",{className:"fh-two",children:[e.jsx("pre",{style:{margin:0,fontFamily:p,fontSize:13.5,background:n.codeBg,border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 0"},children:T.map((d,c)=>e.jsx("div",{style:{padding:"0 12px",background:j===c+1?v(n.amber,"33"):"transparent",fontWeight:j===c+1?700:400},children:d},c))}),e.jsx(x,{lines:l})]}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:10},children:[e.jsx("button",{onClick:()=>s(i+1),disabled:a,style:y(n.navy,"#fff",a),children:"Next step ▶"}),e.jsx("button",{onClick:()=>s(o.length),disabled:a,style:y(n.card,n.navy,a),children:"Run to the end"}),e.jsx("button",{onClick:()=>s(0),style:y(n.card,n.navy),children:"Reset"})]}),e.jsx("div",{style:{fontSize:13,color:n.muted,marginTop:6},children:"Like a clock: the minute hand (j) goes all the way round for every single tick of the hour hand (i)."})]})}const S={stars:{name:"Star triangle",rule:"row i: i stars",gen:t=>Array.from({length:t},(o,i)=>"*".repeat(i+1)),code:t=>`for (int i = 1; i <= ${t}; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print("*");
    }
    System.out.println();
}`},numbers:{name:"Number staircase",rule:"row i: 1 to i",gen:t=>Array.from({length:t},(o,i)=>Array.from({length:i+1},(s,l)=>l+1).join(" ")),code:t=>`for (int i = 1; i <= ${t}; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print(j + " ");
    }
    System.out.println();
}`},same:{name:"Row number",rule:"row i: i, printed i times",gen:t=>Array.from({length:t},(o,i)=>Array(i+1).fill(i+1).join(" ")),code:t=>`for (int i = 1; i <= ${t}; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print(i + " ");
    }
    System.out.println();
}`},floyd:{name:"Floyd's triangle",rule:"row i: the next i numbers",gen:t=>{let o=1;return Array.from({length:t},(i,s)=>Array.from({length:s+1},()=>o++).join(" "))},code:t=>`int num = 1;
for (int i = 1; i <= ${t}; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print(num + " ");
        num++;
    }
    System.out.println();
}`},down:{name:"Upside down",rule:"row i: n - i + 1 stars",gen:t=>Array.from({length:t},(o,i)=>"*".repeat(t-i)),code:t=>`for (int i = ${t}; i >= 1; i--) {
    for (int j = 1; j <= i; j++) {
        System.out.print("*");
    }
    System.out.println();
}`}};function R(){const[t,o]=h.useState("numbers"),[i,s]=h.useState(4),l=S[t];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8},children:Object.entries(S).map(([r,a])=>e.jsx("button",{onClick:()=>o(r),style:m(t===r,n.blue),children:a.name},r))}),e.jsxs("label",{style:{fontSize:14,color:n.slate},children:["rows = ",e.jsx("strong",{style:{fontFamily:p},children:i})," ",e.jsx("input",{type:"range",min:1,max:7,value:i,onChange:r=>s(+r.target.value),style:{accentColor:n.blue,verticalAlign:"middle"}})]}),e.jsxs("div",{style:{fontSize:14,color:n.purple,fontWeight:700,margin:"8px 0"},children:["The rule (abstraction): ",l.rule]}),e.jsxs("div",{className:"fh-two",children:[e.jsx("pre",{style:{margin:0,fontFamily:p,fontSize:13.5,background:n.codeBg,border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 12px"},children:l.code(i)}),e.jsx(x,{lines:l.gen(i)})]})]})}const k=`public class Main {
    public static void main(String[] args) {
        int rows = 4;
        for (int i = 1; i <= rows; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print(j + " ");
            }
            System.out.println();
        }
    }
}`,A=`public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= 3; j++) {
                System.out.print(i * j + " ");
            }
            System.out.println();
        }
    }
}`,I={stair:{id:"stair",kind:"type",title:"Number staircase",task:e.jsxs(e.Fragment,{children:["Type the highlighted lines. Then change ",e.jsx("code",{children:"rows"})," to 6, and try ",e.jsx("code",{children:'print(i + " ")'})," instead of ",e.jsx("code",{children:"j"}),"."]}),show:k,typeLines:[4,5,6,8],solution:k,hints:["Outer loop: for (int i = 1; i <= rows; i++) {","Inner loop: for (int j = 1; j <= i; j++) {  (j stops at i, so each row is longer)",'System.out.print(j + " "); inside, and System.out.println(); after the inner loop ends the row.'],tests:[{expect:`1
1 2
1 2 3
1 2 3 4`}],requires:[{re:/j\s*<=\s*i/,msg:"The inner loop must run up to i, so row i has i numbers."}]},pred:{id:"pred",kind:"predict",title:"Predict: a times table grid",task:e.jsxs(e.Fragment,{children:["Both loops run 3 times. Each item is ",e.jsx("code",{children:"i * j"}),". Write the three lines it prints (spaces between numbers)."]}),code:A,solution:`1 2 3
2 4 6
3 6 9`,hints:["Row i = 1: 1*1, 1*2, 1*3.","Row i = 2: 2, 4, 6. Row 3: 3, 6, 9."]},fixFloyd:{id:"fixFloyd",kind:"fix",title:"Bug: Floyd's triangle",task:e.jsxs(e.Fragment,{children:["It should print Floyd's triangle with 3 rows: ",e.jsx("code",{children:"1"}),", ",e.jsx("code",{children:"2 3"}),", ",e.jsx("code",{children:"4 5 6"}),". javac stops first. Then every row restarts at 1: where should the counter be set?"]}),starter:`public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            int num = 1;
            for (int j = 1; j <= i; j++) {
                System.out.print(num + " ");
                num++;
            }
            System.out.println()
        }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int num = 1;
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print(num + " ");
                num++;
            }
            System.out.println();
        }
    }
}`,hints:["';' expected: the println() line is missing its semicolon.","int num = 1; inside the outer loop resets the counter at the start of every row.","Move int num = 1; above the outer for loop, so it counts on across rows."],tests:[{expect:`1
2 3
4 5 6`}]},table:{id:"table",kind:"make",title:"Make: tables of 1 to 3",task:e.jsxs(e.Fragment,{children:["Print the first five multiples of 1, 2 and 3, one table per row: ",e.jsx("code",{children:"1 2 3 4 5"}),", then ",e.jsx("code",{children:"2 4 6 8 10"}),", then ",e.jsx("code",{children:"3 6 9 12 15"}),". The algorithm is in the comments."]}),starter:`public class Main {
    public static void main(String[] args) {
        // Step 1: for t = 1 to 3 (one row per table), repeat Steps 2 and 3
        // Step 2: for k = 1 to 5, print t * k and a space on the same line
        // Step 3: end the row
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        // Step 1: for t = 1 to 3 (one row per table), repeat Steps 2 and 3
        for (int t = 1; t <= 3; t++) {
            // Step 2: for k = 1 to 5, print t * k and a space on the same line
            for (int k = 1; k <= 5; k++) {
                System.out.print(t * k + " ");
            }
            // Step 3: end the row
            System.out.println();
        }
    }
}`,hints:["Step 1: for (int t = 1; t <= 3; t++) { ... }",'Step 2 inside it: for (int k = 1; k <= 5; k++) { System.out.print(t * k + " "); }',"Step 3, after the inner loop: System.out.println();"],tests:[{expect:`1 2 3 4 5
2 4 6 8 10
3 6 9 12 15`}],requires:[{re:/for[\s\S]*for/,msg:"Use a loop inside a loop: one for the rows, one for the five multiples."},{re:/\*/,msg:"Work out each multiple with t * k."}],forbids:[{re:/"\d[\d ]*"/,msg:"Let the loops produce the numbers."}]}},g=I,$=[{label:"The Need",kicker:"SHAPES FROM LOOPS",title:"One loop makes a column. What makes a triangle?",blocks:[e.jsx(u,{children:"Exam papers love patterns: triangles of stars, staircases of numbers. Try drawing a triangle with one loop, then with a loop inside a loop:"}),e.jsx(E,{}),e.jsxs(f,{children:["A pattern is rows of things. One loop decides ",e.jsx("strong",{children:"which row"}),"; a second loop inside it decides ",e.jsx("strong",{children:"what goes in that row"}),"."]})]},{label:"Nested Loops",kicker:"THE CLOCK",title:"A loop inside a loop",blocks:[e.jsxs(u,{children:["First a small tool: ",e.jsx("code",{children:"print"})," stays on the line, ",e.jsx("code",{children:"println"})," ends it. Patterns need both:"]}),e.jsx(N,{}),e.jsx(u,{children:"Now step through a triangle. Watch the inner loop run all its rounds for every single round of the outer loop:"}),e.jsx(O,{}),e.jsxs(w,{color:n.orange,icon:"⚠️",children:["The ",e.jsx("code",{children:"println()"})," goes ",e.jsx("strong",{children:"after"})," the inner loop's closing brace, still inside the outer loop. One line too high and every star sits on its own row."]}),e.jsxs(f,{children:["Rows: outer loop. Items in a row: inner loop. End of row: ",e.jsx("code",{children:"System.out.println();"})," between the two closing braces."]})]},{label:"Pattern Toolkit",kicker:"SAME SKELETON",title:"Change one thing, get a new pattern",blocks:[e.jsx(u,{children:"Every pattern below has the same two loops. Only the rule for row i changes: how many items, and what each item is. Switch patterns and rows:"}),e.jsx(R,{}),e.jsxs(w,{color:n.blue,icon:"🧭",children:["The four moves for any pattern: ",e.jsx("strong",{children:"decompose"})," it into rows; spot the ",e.jsx("strong",{children:"pattern"})," from row to row; ",e.jsx("strong",{children:"abstract"}),' it as "row i has ... items, each item is ..."; then the ',e.jsx("strong",{children:"algorithm"})," is the two loops."]}),e.jsx(f,{children:"Floyd's triangle needs one more variable, a counter that keeps counting across rows. Set it before the outer loop."})]},{label:"Code It",kicker:"HANDS ON",title:"Your patterns",blocks:[e.jsx(u,{children:"Four programs. Write the rule for row i first, then the loops."}),g.stair,g.pred,g.fixFloyd,g.table,e.jsx(f,{children:"Next, the capstone: you crack a problem yourself with all three tools: the accumulator, the prime flag and nested loops."})]}],z=[{q:"Outer loop i = 1 to 4, inner loop j = 1 to i. How many times does the inner body run in total?",options:["4","8","10","16"],answer:2,explain:"1 + 2 + 3 + 4 = 10. Each row runs the inner loop i times."},{q:"Where does System.out.println(); go in a pattern program?",options:["Inside the inner loop","After the inner loop, inside the outer loop","After the outer loop","Before the outer loop"],answer:1,explain:"It ends a row, so it runs once per outer round, after that row's items."},{q:'Rule: "row i has the numbers 1 to i". Which inner loop?',options:["for (int j = 1; j <= 4; j++)","for (int j = 1; j <= i; j++)","for (int j = i; j <= 4; j++)","for (int j = 0; j < 4; j++)"],answer:1,explain:"j from 1 up to i gives 1 to i in row i."},{q:"In Floyd's triangle, why is int num = 1; written before the outer loop?",options:["It must count on across rows, not restart at 1 each row","Java requires it","To make it faster","So it can be printed"],answer:0,explain:"Inside the outer loop it would restart every row: 1, 1 2, 1 2 3."}];function M(t){return e.jsx(C,{...t,unitId:"UnitCT1_3",crumb:"THINKING I › LESSON CT 1.3",title:"Patterns: Loops Inside Loops",sections:$,quiz:z,next:{title:"Lesson CT 1.4: Capstone: Crack It Yourself",text:"How many primes are there up to 50, and what do they add up to? You plan it, dry-run it and code it."}})}export{I as EXERCISES,M as default};
