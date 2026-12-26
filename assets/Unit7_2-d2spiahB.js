import{j as e,r as g}from"./index-C9e7-0AG.js";import{L as S,P as u,K as x,N as w,b as v,C}from"./Lesson-B6_0f_-C.js";import{T as t,M as b,C as r,t as k}from"./CodeExercise-CvzUjZnk.js";import"./programs-CdkkHBfw.js";const o=(s,i=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?i:t.border}`,background:s?i:t.card,color:s?"#fff":t.slate}),y=({name:s,v:i,col:n=t.teal})=>e.jsxs("div",{style:{flex:"1 1 80px",border:`2px solid ${n}`,borderRadius:10,padding:"6px 10px",background:k(n,"0C")},children:[e.jsx("div",{style:{fontFamily:b,fontSize:11,color:n},children:s}),e.jsx("div",{style:{fontFamily:r,fontSize:18,fontWeight:700},children:i})]}),h=[72,85,90,64,98];function T(){const[s,i]=g.useState(0),n=h.slice(0,s),c=n.reduce((m,a)=>m+a,0),f=s?Math.max(...n):h[0],l=s?Math.min(...n):h[0],d=s>=h.length;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:h.map((m,a)=>e.jsxs("div",{style:{minWidth:52,textAlign:"center"},children:[e.jsx("div",{style:{fontFamily:b,fontSize:11,color:a===s-1?t.bronze:"transparent"},children:"i ↓"}),e.jsx("div",{style:{border:`2px solid ${a===s-1?t.amber:a<s?t.green:t.border}`,background:a===s-1?k(t.amber,"22"):a<s?k(t.green,"0A"):t.card,borderRadius:8,padding:"8px 6px",fontFamily:r,fontWeight:700,fontSize:16},children:m}),e.jsxs("div",{style:{fontFamily:b,fontSize:11,color:t.muted},children:["[",a,"]"]})]},a))}),e.jsx("pre",{style:{fontFamily:r,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"10px 0"},children:`int sum = 0, max = marks[0], min = marks[0];
for (int i = 0; i < marks.length; i++) {
    sum += marks[i];
    if (marks[i] > max) max = marks[i];
    if (marks[i] < min) min = marks[i];
}`}),e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsx(y,{name:"i",v:d?`${s} (stop: ${s} < 5 is false)`:s?s-1:"–",col:t.navy}),e.jsx(y,{name:"sum",v:c}),e.jsx(y,{name:"max",v:f,col:t.green}),e.jsx(y,{name:"min",v:l,col:t.red})]}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:10},children:[e.jsx("button",{onClick:()=>i(Math.min(h.length,s+1)),style:v(d?t.muted:t.navy,"#fff",d),disabled:d,children:"Next round ▶"}),e.jsx("button",{onClick:()=>i(0),style:v(t.card,t.navy),children:"Reset"})]})]})}function M(){const[s,i]=g.useState(!1),n=h.reduce((c,f)=>c+f,0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8},children:[e.jsx("button",{onClick:()=>i(!1),style:{...o(!s,t.red),fontFamily:r},children:"sum / marks.length"}),e.jsx("button",{onClick:()=>i(!0),style:{...o(s,t.green),fontFamily:r},children:"(double) sum / marks.length"})]}),e.jsx("div",{style:{fontFamily:r,fontSize:16,lineHeight:1.9},children:s?e.jsxs(e.Fragment,{children:["(double) ",n," / 5 → ",n,".0 / 5 → ",e.jsx("strong",{style:{color:t.green},children:n/5})]}):e.jsxs(e.Fragment,{children:[n," / 5 → int / int → ",e.jsx("strong",{style:{color:t.red},children:Math.trunc(n/5)})]})}),e.jsx("div",{style:{fontSize:13.5,color:s?t.green:t.red},children:s?"The cast turns sum into a double first, so the division keeps the .8.":"Both sides are int, so Java throws away the .8 (Lesson 5.1). Storing it in a double afterwards is too late: you get 81.0."})]})}function O(){const[s,i]=g.useState("temps"),[n,c]=g.useState(!0),l={temps:[-4,-9,-2,-7],marks:[72,85,90,64]}[s],d=n?Math.max(0,...l):Math.max(...l),m=d===Math.max(...l);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8},children:[e.jsx("button",{onClick:()=>i("temps"),style:o(s==="temps",t.blue),children:"Winter temperatures in Ladakh"}),e.jsx("button",{onClick:()=>i("marks"),style:o(s==="marks",t.blue),children:"Exam marks"})]}),e.jsx("div",{style:{fontFamily:r,fontSize:15,marginBottom:8},children:`{${l.join(", ")}}`}),e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>c(!0),style:{...o(n,t.red),fontFamily:r},children:"int max = 0;"}),e.jsx("button",{onClick:()=>c(!1),style:{...o(!n,t.green),fontFamily:r},children:"int max = a[0];"})]}),e.jsxs("div",{style:{fontSize:15,marginTop:10,color:m?t.green:t.red},children:["Largest found: ",e.jsx("strong",{style:{fontFamily:r},children:d})," ",m?"✓":`✗ (0 isn't even in the array! The real answer is ${Math.max(...l)}.)`]})]})}function F(){const[s,i]=g.useState(!0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8},children:[e.jsx("button",{onClick:()=>i(!1),style:o(!s,t.navy),children:"Index loop"}),e.jsx("button",{onClick:()=>i(!0),style:o(s,t.blue),children:"for-each loop"})]}),e.jsx(C,{code:s?`for (int m : marks) {
    sum += m;
}
// read it as: "for each int m in marks"`:`for (int i = 0; i < marks.length; i++) {
    sum += marks[i];
}`}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginTop:6},children:s?"No index, no .length, no chance of an off-by-one. But m is a COPY of each value: m = 0 would not change the array, and you can't tell which box you're on.":"You control i: use it when you need the position (topper's roll number) or want to change boxes (marks[i] += 5)."})]})}const j=`public class Main {
    public static void main(String[] args) {
        int[] marks = {72, 85, 90, 64, 98};
        int sum = 0;
        for (int i = 0; i < marks.length; i++) {
            sum += marks[i];
        }
        double avg = (double) sum / marks.length;
        System.out.println("Sum: " + sum);
        System.out.println("Average: " + avg);
    }
}`,A=`public class Main {
    public static void main(String[] args) {
        int[] a = {3, 8, 1};
        for (int x : a) {
            x = x * 10;
        }
        for (int i = 0; i < a.length; i++) {
            a[i] = a[i] + i;
        }
        for (int x : a) {
            System.out.print(x + " ");
        }
        System.out.println();
    }
}`,E={sumAvg:{id:"sumAvg",kind:"type",title:"Sum and average",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the sum and the average of five marks kept in an array (the question-bank program). Once it runs, delete ",e.jsx("code",{children:"(double)"})," and see what happens to the average."]}),show:j,typeLines:[2,5,6,8],solution:j,hints:["Loop condition: i < marks.length (not <=).","double avg = (double) sum / marks.length;"],tests:[{expect:`Sum: 409
Average: 81.8`}],requires:[{re:/marks\.length/,msg:"Use marks.length, not 5."},{re:/\(\s*double\s*\)/,msg:"Cast sum to double before dividing."}]},pred:{id:"pred",kind:"predict",title:"Predict: copy or box?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," one loop multiplies each value by 10, the next adds its index to it, and the last prints the array. What does it print? Only one of the first two loops really changes the array."]}),code:A,solution:"3 9 3",hints:["In a for-each, x is a copy. x = x * 10 changes the copy only.","The index loop adds i: 3 + 0, 8 + 1, 1 + 2."]},fixMin:{id:"fixMin",kind:"fix",title:"Bug: the coldest day",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the lowest temperature of the week in an array. It should print ",e.jsx("code",{children:"Coldest: 28"}),". First it crashes. Then it prints 0. Two bugs, two lines."]}),starter:`public class Main {
    public static void main(String[] args) {
        int[] temps = {31, 28, 35, 29, 33};
        int min = 0;
        for (int i = 0; i <= temps.length; i++) {
            if (temps[i] < min) {
                min = temps[i];
            }
        }
        System.out.println("Coldest: " + min);
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int[] temps = {31, 28, 35, 29, 33};
        int min = temps[0];
        for (int i = 0; i < temps.length; i++) {
            if (temps[i] < min) {
                min = temps[i];
            }
        }
        System.out.println("Coldest: " + min);
    }
}`,hints:["ArrayIndexOutOfBoundsException: Index 5. The last valid index is 4, so the test must be i < temps.length.","No temperature is below 0, so min stays 0. Start min at a real value: temps[0]."],tests:[{expect:"Coldest: 28"}],forbids:[{re:/"Coldest: 28"/,msg:"Print min, not the typed number."}]},topOver:{id:"topOver",kind:"make",title:"Make: the best over",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the highest score in an array of runs per over, and the over in which it first came. Use ",e.jsxs("code",{children:["int[] runs = ","{","45, 12, 78, 33, 78, 9","}",";"]})," (OK, it's a T20 batting party). Print ",e.jsx("code",{children:"Highest: 78 in over 3"})," (overs count from 1, indexes from 0)."]}),starter:`public class Main {
    public static void main(String[] args) {
        int[] runs = {45, 12, 78, 33, 78, 9};
        int max = runs[0];
        int pos = 0;
        // loop, remember the value AND where it was
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int[] runs = {45, 12, 78, 33, 78, 9};
        int max = runs[0];
        int pos = 0;
        for (int i = 1; i < runs.length; i++) {
            if (runs[i] > max) {
                max = runs[i];
                pos = i;
            }
        }
        System.out.println("Highest: " + max + " in over " + (pos + 1));
    }
}`,hints:["An index loop: for (int i = 1; i < runs.length; i++) — you need i.","if (runs[i] > max) { max = runs[i]; pos = i; }","Use > not >=, or the SECOND 78 (over 5) wins. Print pos + 1 in brackets."],tests:[{expect:"Highest: 78 in over 3"}],requires:[{re:/runs\.length/,msg:"Loop up to runs.length."}],forbids:[{re:/"Highest: 78|in over 3"/,msg:"Print the variables, not typed numbers."}]},passCount:{id:"passCount",kind:"make",title:"Make: how many passed?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," count how many students passed (40 or more) in an array of marks. With ",e.jsxs("code",{children:["int[] marks = ","{","35, 82, 40, 19, 67, 90","}",";"]}),", use a ",e.jsx("strong",{children:"for-each"})," loop to count them. Print ",e.jsx("code",{children:"Passed: 4 of 6"}),", with 6 coming from ",e.jsx("code",{children:"marks.length"}),"."]}),starter:`public class Main {
    public static void main(String[] args) {
        int[] marks = {35, 82, 40, 19, 67, 90};
        int passed = 0;
        // for-each over marks
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int[] marks = {35, 82, 40, 19, 67, 90};
        int passed = 0;
        for (int m : marks) {
            if (m >= 40) {
                passed++;
            }
        }
        System.out.println("Passed: " + passed + " of " + marks.length);
    }
}`,hints:["for (int m : marks) {","if (m >= 40) passed++;",'"Passed: " + passed + " of " + marks.length'],tests:[{expect:"Passed: 4 of 6"}],requires:[{re:/for\s*\(\s*int\s+\w+\s*:\s*marks\s*\)/,msg:"Use a for-each loop: for (int m : marks)."},{re:/marks\.length/,msg:"Take the 6 from marks.length."}],forbids:[{re:/"Passed: 4/,msg:"Print the counter, not a typed number."}]}},p=E,W=[{label:"The Walk",kicker:"ONE LOOP, EVERY BOX",title:"Sum, max and min in one pass",blocks:[e.jsxs(u,{children:["The index ",e.jsx("code",{children:"i"})," walks from 0 to ",e.jsx("code",{children:"length − 1"}),". Each round looks at one box and updates three answers at once:"]}),e.jsx(T,{}),e.jsxs(x,{children:["The array loop: ",e.jsx("code",{children:"for (int i = 0; i < a.length; i++)"}),". Start at 0, stop ",e.jsx("strong",{children:"before"})," length, and use ",e.jsx("code",{children:"a[i]"})," inside."]})]},{label:"Average",kicker:"CASTING AGAIN",title:"409 / 5 is not 81",blocks:[e.jsx(u,{children:"Average = sum ÷ count. Easy, except for the trap from Lessons 4.2 and 5.1:"}),e.jsx(M,{}),e.jsxs(x,{children:["Cast ",e.jsx("strong",{children:"before"})," you divide: ",e.jsx("code",{children:"(double) sum / a.length"}),". Then the division itself is done in double."]})]},{label:"Largest",kicker:"GOTCHA",title:"Where should max start?",blocks:[e.jsxs(u,{children:["Many students start ",e.jsx("code",{children:"max"})," at 0. It works for marks… try the temperatures:"]}),e.jsx(O,{}),e.jsxs(w,{color:t.orange,icon:"🔁",children:["C vs Java: in C you pass the length around separately (",e.jsx("code",{children:"findMax(arr, n)"}),") because a C array doesn't know its own size. A Java array carries ",e.jsx("code",{children:".length"})," with it everywhere."]}),e.jsxs(x,{children:["Start the best-so-far at a value that's ",e.jsx("strong",{children:"really in the array"}),": ",e.jsx("code",{children:"max = a[0]"}),", then loop from index 1."]})]},{label:"for-each",kicker:"SHORTER LOOP",title:"for (int m : marks)",blocks:[e.jsxs(u,{children:["When you only need to ",e.jsx("strong",{children:"read"})," every value, Java has a shorter loop with no index at all:"]}),e.jsx(F,{}),e.jsxs(x,{children:["for-each to ",e.jsx("strong",{children:"read"})," values; index loop when you need the ",e.jsx("strong",{children:"position"})," or want to ",e.jsx("strong",{children:"change"})," the boxes."]})]},{label:"Code It",kicker:"HANDS ON",title:"The QB 1-D programs",blocks:[e.jsx(u,{children:"Sum, average, largest and smallest: the question bank's array programs, plus two twists."}),p.sumAvg,p.pred,p.fixMin,p.topOver,p.passCount,e.jsxs(x,{children:["Reading is done. Next: ",e.jsx("strong",{children:"rearranging"})," the boxes: search, reverse and sort, in Lesson 7.3."]})]}],L=[{q:"Which loop header visits every box of a exactly once?",options:["for (int i = 1; i <= a.length; i++)","for (int i = 0; i <= a.length; i++)","for (int i = 0; i < a.length; i++)","for (int i = 0; i < a.length - 1; i++)"],answer:2,explain:"Indexes are 0 to length − 1: start at 0, stop before length."},{q:"int sum = 409; double avg = sum / 5; What is avg?",options:["81.8","81.0","82.0","Compile error"],answer:1,explain:"sum / 5 is int / int = 81 first; then it's stored as 81.0. Cast before dividing."},{q:"Why start max at a[0] rather than 0?",options:["0 is not allowed","If every value is negative, 0 would wrongly win","It runs faster","a[0] is always the largest"],answer:1,explain:"The starting value must be a real element, or a value that isn't in the array can win."},{q:"In for (int m : marks) { m = 0; } what happens to marks?",options:["Every box becomes 0","Nothing: m is a copy of each value","Compile error","Only the first box becomes 0"],answer:1,explain:"The for-each variable gets a copy of each value. To change boxes, use marks[i] = 0 in an index loop."}];function q(s){return e.jsx(S,{...s,unitId:"Unit7_2",crumb:"MODULE 7 › LESSON 7.2",title:"Walking the Row: Sum, Average, Largest",sections:W,quiz:L,next:{title:"Lesson 7.3 — Search, Reverse, Sort",text:"Find a roll number, flip the row end to end, and watch the big numbers bubble to the top."}})}export{E as EXERCISES,q as default};
