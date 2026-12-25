import{j as e,r as y}from"./index-CtHOPe_a.js";import{L as M,P as g,K as j,C as P,N as F}from"./Lesson-BGwfxeQk.js";import{T as t,M as v,t as x,C as k}from"./CodeExercise-BHfcbZHA.js";import"./programs-DUjQPbDE.js";const E=(s,h=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?h:t.border}`,background:s?h:t.card,color:s?"#fff":t.slate}),I=["Anu","Ravi","Meera","Kabir"],w=["Java","Maths","Physics"],R=[[78,90,87],[95,74,59],[91,88,94],[45,62,70]],C=[["String[] names, subjects","an array of Strings, not just ints","Lesson 7.1"],["int[][] marks","one row per student, one column per subject","Lesson 7.4"],["Row total and average","sum along a row, cast before dividing","Lesson 7.2"],["Topper","largest total, and remember WHO","Lesson 7.2"],["Best in each subject","walk DOWN a column: loops swapped","New today"],["Pass or fail","every subject ≥ 40: a flag + break","Lessons 6.5, 7.3"]];function L(){const[s,h]=y.useState({});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{border:`1.5px solid ${t.amber}`,background:x(t.amber,"12"),borderRadius:12,padding:"10px 14px",fontSize:14.5,marginBottom:10,lineHeight:1.6},children:[e.jsx("span",{style:{fontFamily:v,fontSize:11,color:t.bronze,letterSpacing:1.2},children:"THE SPEC"}),e.jsx("br",{}),"The class teacher has a marks sheet: 4 students × 3 subjects. She wants each student's ",e.jsx("strong",{children:"total and average"}),", the ",e.jsx("strong",{children:"topper"}),", the ",e.jsx("strong",{children:"best score in each subject"})," and who got it, and ",e.jsx("strong",{children:"pass / fail"})," (pass = 40 or more in every subject)."]}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginBottom:6},children:"Tick each tool you already have:"}),C.map(([d,l,u],c)=>e.jsxs("label",{style:{display:"flex",gap:10,alignItems:"center",padding:"7px 10px",border:`1px solid ${s[c]?t.green:t.border}`,borderRadius:9,marginBottom:5,background:s[c]?x(t.green,"08"):t.card,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:!!s[c],onChange:()=>h({...s,[c]:!s[c]}),style:{accentColor:t.green,width:17,height:17}}),e.jsx("span",{style:{fontFamily:k,fontSize:13.5,flex:"0 0 210px"},children:d}),e.jsx("span",{style:{fontSize:13.5,color:t.slate,flex:1},children:l}),e.jsx("span",{style:{fontFamily:v,fontSize:11,color:u==="New today"?t.amber:t.bronze},children:u})]},d))]})}const f=[{t:"v1: totals",why:"Row by row: the outer loop picks a student, the inner loop adds that student's subjects. Reset total for each student.",code:`for (int s = 0; s < marks.length; s++) {
    int total = 0;
    for (int j = 0; j < marks[s].length; j++) {
        total += marks[s][j];
    }
    double avg = (double) total / marks[s].length;
    System.out.println(names[s] + ": " + total + " (" + avg + ")");
}`},{t:"v2: + topper",why:"Keep two things from the loop: the best total so far and the index of who scored it. names[best] turns the index back into a name.",code:`int best = 0, bestTotal = -1;
for (int s = 0; s < marks.length; s++) {
    int total = 0;
    for (int j = 0; j < marks[s].length; j++) total += marks[s][j];
    if (total > bestTotal) {
        bestTotal = total;
        best = s;
    }
}
System.out.println("Topper: " + names[best] + " with " + bestTotal);`},{t:"v3: + subject best",why:"Swap the loops: the OUTER loop picks a subject (column), the inner loop walks down the students. Same max-with-position idea.",code:`for (int j = 0; j < subjects.length; j++) {
    int who = 0;
    for (int s = 1; s < marks.length; s++) {
        if (marks[s][j] > marks[who][j]) who = s;
    }
    System.out.println(subjects[j] + ": " + marks[who][j] + " by " + names[who]);
}`}];function O(){const[s,h]=y.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,marginBottom:8,flexWrap:"wrap"},children:f.map((d,l)=>e.jsx("button",{onClick:()=>h(l),style:E(s===l,t.blue),children:d.t},d.t))}),e.jsx(P,{code:f[s].code}),e.jsx(F,{color:t.purple,icon:"💡",children:f[s].why})]})}function N(){const[s,h]=y.useState(R.map(r=>[...r])),d=(r,a,o)=>{const n=s.map(p=>[...p]);n[r][a]=Math.max(0,Math.min(100,Math.trunc(+o)||0)),h(n)},l=s.map(r=>r.reduce((a,o)=>a+o,0)),u=l.indexOf(Math.max(...l)),c=w.map((r,a)=>{let o=0;for(let n=1;n<s.length;n++)s[n][a]>s[o][a]&&(o=n);return o}),T={padding:"6px 8px",background:t.deep,border:`1px solid ${t.border}`,fontSize:12.5,textAlign:"left"},m={padding:"4px 8px",border:`1px solid ${t.border}`,fontFamily:k,fontSize:14};return e.jsxs("div",{style:{margin:"6px 0 10px",overflowX:"auto"},children:[e.jsxs("table",{style:{borderCollapse:"collapse",minWidth:520},children:[e.jsx("thead",{children:e.jsx("tr",{children:["names[s]",...w.map((r,a)=>`${r} [${a}]`),"Total","Average","Result"].map(r=>e.jsx("th",{style:T,children:r},r))})}),e.jsx("tbody",{children:s.map((r,a)=>{const o=r.every(n=>n>=40);return e.jsxs("tr",{style:{background:a===u?x(t.amber,"1C"):t.card},children:[e.jsxs("td",{style:{...m,fontWeight:700},children:[a===u?"👑 ":"",I[a]]}),r.map((n,p)=>e.jsx("td",{style:{...m,background:c[p]===a?x(t.green,"1C"):"transparent"},children:e.jsx("input",{type:"number",value:n,onChange:A=>d(a,p,A.target.value),style:{width:54,padding:"3px 5px",fontFamily:k,fontSize:14,border:`1.5px solid ${n<40?t.red:t.border}`,borderRadius:6,background:t.codeBg,color:t.text}})},p)),e.jsx("td",{style:{...m,fontWeight:700},children:l[a]}),e.jsx("td",{style:m,children:(l[a]/r.length).toFixed(2)}),e.jsx("td",{style:{...m,color:o?t.green:t.red,fontWeight:700},children:o?"PASS":"FAIL"})]},a)})})]}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginTop:8},children:"Change any mark. 👑 = topper (largest total). Green cell = best in that subject. A mark below 40 turns the result to FAIL. Try giving Kabir 100 in every subject, or Meera 39 in Physics."})]})}const B=`        String[] names = {"Anu", "Ravi", "Meera", "Kabir"};
        String[] subjects = {"Java", "Maths", "Physics"};
        int[][] marks = {
            {78, 90, 87},
            {95, 74, 59},
            {91, 88, 94},
            {45, 62, 70}
        };`,i=s=>`public class Main {
    public static void main(String[] args) {
${B}
${s}
    }
}`,S=[{re:/"(Anu|Ravi|Meera|Kabir|Java|Maths|Physics):? ?\d/,msg:"Read every number from the arrays, don't type it into a String."}],q={totals:{id:"totals",kind:"make",title:"Step 1: totals and averages",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," from a table of marks (one row per student, one column per subject), work out each student's total and average. For each student print ",e.jsx("code",{children:"Anu: 255 (85.0)"}),": name, total, and average in brackets. Four lines."]}),starter:i("        // one line per student"),solution:i(`        for (int s = 0; s < marks.length; s++) {
            int total = 0;
            for (int j = 0; j < marks[s].length; j++) {
                total += marks[s][j];
            }
            double avg = (double) total / marks[s].length;
            System.out.println(names[s] + ": " + total + " (" + avg + ")");
        }`),hints:["Outer loop over students: s < marks.length. Inner loop over subjects: j < marks[s].length.","int total = 0; goes INSIDE the outer loop, so each student starts from 0.","double avg = (double) total / marks[s].length;"],tests:[{expect:`Anu: 255 (85.0)
Ravi: 228 (76.0)
Meera: 273 (91.0)
Kabir: 177 (59.0)`}],requires:[{re:/names\s*\[\s*\w+\s*\]/,msg:"Print the name from names[s]."},{re:/\(\s*double\s*\)/,msg:"Cast to double before dividing."}],forbids:S},topper:{id:"topper",kind:"make",title:"Step 2: the topper",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the student with the largest total in the marks table. Print ",e.jsx("code",{children:"Topper: Meera with 273"}),"."]}),starter:i(`        int best = 0, bestTotal = -1;
        // find the largest total and remember who`),solution:i(`        int best = 0, bestTotal = -1;
        for (int s = 0; s < marks.length; s++) {
            int total = 0;
            for (int j = 0; j < marks[s].length; j++) {
                total += marks[s][j];
            }
            if (total > bestTotal) {
                bestTotal = total;
                best = s;
            }
        }
        System.out.println("Topper: " + names[best] + " with " + bestTotal);`),hints:["Work out each student's total exactly as in step 1.","if (total > bestTotal) { bestTotal = total; best = s; }","names[best] gives the name."],tests:[{expect:"Topper: Meera with 273"}],requires:[{re:/names\s*\[\s*best\s*\]/,msg:"Print names[best]."}],forbids:[{re:/"Topper: Meera|273/,msg:"Let the loop find the topper."}]},subjBest:{id:"subjBest",kind:"make",title:"Step 3: best in each subject",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the best mark in each subject and who scored it. Walk ",e.jsx("strong",{children:"down"})," each column. For each subject print ",e.jsx("code",{children:"Java: 95 by Ravi"}),", then Maths, then Physics."]}),starter:i("        // outer loop: subjects; inner loop: students"),solution:i(`        for (int j = 0; j < subjects.length; j++) {
            int who = 0;
            for (int s = 1; s < marks.length; s++) {
                if (marks[s][j] > marks[who][j]) {
                    who = s;
                }
            }
            System.out.println(subjects[j] + ": " + marks[who][j] + " by " + names[who]);
        }`),hints:["Outer: for (int j = 0; j < subjects.length; j++). Inner: for (int s = 1; s < marks.length; s++).","int who = 0; before the inner loop, then if (marks[s][j] > marks[who][j]) who = s;",'subjects[j] + ": " + marks[who][j] + " by " + names[who]'],tests:[{expect:`Java: 95 by Ravi
Maths: 90 by Anu
Physics: 94 by Meera`}],requires:[{re:/subjects\.length/,msg:"Loop over subjects.length in the outer loop."}],forbids:[...S,{re:/"\s*by (Ravi|Anu|Meera)/,msg:"Print the name from names[...]."}]},fixAvg:{id:"fixAvg",kind:"fix",title:"Bug: subject averages",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the class average of each subject (an average down each column). It should print ",e.jsx("code",{children:"Java average: 77.25"}),", ",e.jsx("code",{children:"Maths average: 78.5"}),", ",e.jsx("code",{children:"Physics average: 77.5"}),". It crashes, and after that the decimals vanish."]}),starter:i(`        for (int j = 0; j < marks.length; j++) {
            int sum = 0;
            for (int s = 0; s < marks.length; s++) {
                sum += marks[s][j];
            }
            double avg = sum / marks.length;
            System.out.println(subjects[j] + " average: " + avg);
        }`),solution:i(`        for (int j = 0; j < subjects.length; j++) {
            int sum = 0;
            for (int s = 0; s < marks.length; s++) {
                sum += marks[s][j];
            }
            double avg = (double) sum / marks.length;
            System.out.println(subjects[j] + " average: " + avg);
        }`),hints:["Index 3 out of bounds for length 3: marks.length is 4 students, but there are only 3 subjects. The outer loop needs subjects.length (or marks[0].length).","sum / marks.length is int / int, so 309 / 4 = 77. Cast first: (double) sum / marks.length."],tests:[{expect:`Java average: 77.25
Maths average: 78.5
Physics average: 77.5`}],forbids:[{re:/77\.25|78\.5/,msg:"Let the program compute the averages."}]},passFail:{id:"passFail",kind:"make",title:"Challenge: pass or fail",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," decide for each student whether they passed: a student fails if ",e.jsx("strong",{children:"any"})," subject is below 40. Change Kabir's Java mark to ",e.jsx("code",{children:"35"})," in the array. Then, for each student, print ",e.jsx("code",{children:"Anu: PASS"})," or ",e.jsx("code",{children:"Kabir: FAIL"}),". Use a ",e.jsx("code",{children:"boolean"})," flag and ",e.jsx("code",{children:"break"}),"."]}),starter:i("        // set marks[3][0] = 35; then a flag per student"),solution:i(`        marks[3][0] = 35;
        for (int s = 0; s < marks.length; s++) {
            boolean pass = true;
            for (int j = 0; j < marks[s].length; j++) {
                if (marks[s][j] < 40) {
                    pass = false;
                    break;
                }
            }
            System.out.println(names[s] + ": " + (pass ? "PASS" : "FAIL"));
        }`),hints:["marks[3][0] = 35; (Kabir is row 3, Java is column 0) — or edit the array line.","boolean pass = true; at the start of each student; inside the inner loop, if (marks[s][j] < 40) { pass = false; break; }",'Print with the ternary from Lesson 5.4: (pass ? "PASS" : "FAIL").'],tests:[{expect:`Anu: PASS
Ravi: PASS
Meera: PASS
Kabir: FAIL`}],requires:[{re:/boolean\s+\w+/,msg:"Use a boolean flag."},{re:/\bbreak\s*;/,msg:"break out once a failing mark is found."},{re:/<\s*40/,msg:"Fail means a mark below 40."}],forbids:[{re:/"(Anu|Ravi|Meera|Kabir): (PASS|FAIL)"/,msg:"Print names[s] and the result, not typed lines."}]}},b=q,z=[{label:"The Mission",kicker:"CAPSTONE",title:"The class marks register",blocks:[e.jsx(g,{children:"Everything from Module 7 in one real program. First, the spec and the tools you'll need:"}),e.jsx(L,{}),e.jsxs(j,{children:["Two parallel arrays share an index: ",e.jsx("code",{children:"names[s]"})," and ",e.jsx("code",{children:"marks[s]"})," are the same student. That's how a number turns back into a name."]})]},{label:"Build in Steps",kicker:"ONE IDEA AT A TIME",title:"Three versions",blocks:[e.jsx(g,{children:"Don't write it all at once. Each version adds one idea to the last:"}),e.jsx(O,{}),e.jsx(j,{children:"Row-wise (per student): outer loop = rows. Column-wise (per subject): outer loop = columns. Same grid, loops swapped."})]},{label:"Play It",kicker:"THE FINISHED PROGRAM",title:"Your register, live",blocks:[e.jsx(g,{children:"This is what your program computes. Edit the marks and watch every answer update:"}),e.jsx(N,{}),e.jsxs(j,{children:["A program built on ",e.jsx("code",{children:".length"})," works for any class size: add a fifth student row and a fifth name, and nothing else changes."]})]},{label:"Code It",kicker:"BUILD IT",title:"Write the register",blocks:[e.jsx(g,{children:"Same data in every exercise. Build it step by step, then take the challenge."}),b.totals,b.topper,b.subjBest,b.fixAvg,b.passFail,e.jsx(j,{children:'You can store, walk, search, sort and summarise a whole class. Next: the Module 7 Theory Corner, with the exam answer "Describe arrays and their types".'})]}],D=[{q:"names[2] and marks[2] refer to…",options:["Different students","The same student: the arrays share the index","The third subject","Nothing, it's a compile error"],answer:1,explain:"Parallel arrays: index 2 is Meera in names and Meera's row in marks."},{q:"To find each SUBJECT's highest mark, the outer loop should run over…",options:["Students (rows)","Subjects (columns)","Both at once","It doesn't matter"],answer:1,explain:"One answer per subject means one outer round per column; the inner loop walks down the students."},{q:"Why is int total = 0; inside the outer loop?",options:["So each student's total starts from 0","Java requires it","To make it faster","So it can be printed"],answer:0,explain:"Outside, totals would pile up from student to student (the Lesson 7.4 row-totals bug)."},{q:"The marks sheet gets a 5th student. What must change in a program built on .length?",options:["Every loop","Only the arrays: add a name and a row","The averages formula","Nothing works any more"],answer:1,explain:"Loops using marks.length and marks[s].length adjust themselves."}];function U(s){return e.jsx(M,{...s,unitId:"Unit7_6",crumb:"MODULE 7 › LESSON 7.6",title:"Capstone: The Marks Register",sections:z,quiz:D,next:{title:"Module 7 Theory Corner",text:'"Describe arrays and their types", 1-D vs 2-D, C arrays vs Java arrays: the exam answers, part by part.'}})}export{q as EXERCISES,U as default};
