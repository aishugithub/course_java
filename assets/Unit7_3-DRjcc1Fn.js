import{j as e,r as f}from"./index-muF8u6X1.js";import{L as T,P as b,K as g,N as A,b as x}from"./Lesson-PmfRnOP-.js";import{T as s,C as p,M as S,t as R}from"./CodeExercise-D0OuKm7k.js";import"./programs-BUd-P_wI.js";const w=(n,r=s.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?r:s.border}`,background:n?r:s.card,color:n?"#fff":s.slate}),k=({a:n,mark:r={},labels:t={}})=>e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:n.map((a,i)=>{const o=r[i];return e.jsxs("div",{style:{minWidth:50,textAlign:"center"},children:[e.jsx("div",{style:{fontFamily:S,fontSize:11,color:s.bronze,height:15},children:t[i]||""}),e.jsx("div",{style:{border:`2px solid ${o||s.border}`,background:o?R(o,"18"):s.card,borderRadius:8,padding:"8px 6px",fontFamily:p,fontWeight:700,fontSize:16,transition:"all .25s"},children:a}),e.jsxs("div",{style:{fontFamily:S,fontSize:11,color:s.muted},children:["[",i,"]"]})]},i)})}),j=[101,105,112,118,123,130];function C(){const[n,r]=f.useState(118),[t,a]=f.useState(0),i=j.indexOf(n),o=i>=0?i+1:j.length,l=t>=o,h={};for(let c=0;c<t;c++)h[c]=c===i?s.green:s.red;const d=c=>{r(c),a(0)};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:10},children:[e.jsx("span",{style:{fontSize:14,color:s.slate},children:"Look for roll number:"}),[101,118,130,115].map(c=>e.jsx("button",{onClick:()=>d(c),style:{...w(n===c,s.blue),fontFamily:p},children:c},c))]}),e.jsx(k,{a:j,mark:h,labels:t&&!l?{[t-1]:"i"}:{}}),e.jsx("div",{style:{fontFamily:p,fontSize:14,margin:"10px 0",minHeight:22,color:l?i>=0?s.green:s.red:s.slate},children:t===0?'pos = -1;  (-1 means "not found yet")':l?i>=0?`rolls[${i}] == ${n}!  pos = ${i}; break;  →  found after ${t} checks, ${j.length-t} boxes never looked at`:`Loop ended, pos is still -1  →  ${n} not found (all ${j.length} boxes checked)`:`rolls[${t-1}] == ${n}?  ${j[t-1]} ≠ ${n}, keep going`}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>a(Math.min(o,t+1)),style:x(l?s.muted:s.navy,"#fff",l),disabled:l,children:"Check next box ▶"}),e.jsx("button",{onClick:()=>a(0),style:x(s.card,s.navy),children:"Reset"})]})]})}const u=[10,20,30,40,50,60];function E(){const[n,r]=f.useState(0),t=[...u];for(let d=0;d<n;d++){const c=t[d];t[d]=t[t.length-1-d],t[t.length-1-d]=c}const a=Math.floor(u.length/2),i=n>=a,o=n,l=u.length-1-n,h={};for(let d=0;d<n;d++)h[d]=s.green,h[u.length-1-d]=s.green;return i||(h[o]=s.amber,h[l]=s.amber),e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx(k,{a:t,mark:h,labels:i?{}:{[o]:"i",[l]:"j"}}),e.jsx("div",{style:{fontFamily:p,fontSize:14,margin:"10px 0",minHeight:22},children:i?e.jsxs("span",{style:{color:s.green},children:["i (",o,") is not < j (",l,"): stop. ",a," swaps reversed ",u.length," boxes."]}):e.jsxs(e.Fragment,{children:["temp = a[",o,"]; a[",o,"] = a[",l,"]; a[",l,"] = temp;  → swap ",t[o]," and ",t[l]]})}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>r(Math.min(a,n+1)),style:x(i?s.muted:s.navy,"#fff",i),disabled:i,children:"Swap ▶"}),e.jsx("button",{onClick:()=>r(0),style:x(s.card,s.navy),children:"Reset"})]})]})}function F(){const[n,r]=f.useState(!1),t=n?[["temp = a;",7,3,7],["a = b;",3,3,7],["b = temp;",3,7,7]]:[["a = b;",3,3,null],["b = a;",3,3,null]];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8},children:[e.jsx("button",{onClick:()=>r(!1),style:w(!n,s.red),children:"Swap directly"}),e.jsx("button",{onClick:()=>r(!0),style:w(n,s.green),children:"Swap with temp"})]}),e.jsx("div",{style:{fontFamily:p,fontSize:14},children:"start: a = 7, b = 3"}),t.map(([a,i,o,l])=>e.jsxs("div",{style:{fontFamily:p,fontSize:14,marginTop:4},children:[a.padEnd(11," ")," → a = ",i,", b = ",o,l!==null?`, temp = ${l}`:""]},a)),e.jsx("div",{style:{fontSize:13.5,marginTop:6,color:n?s.green:s.red},children:n?"Swapped: 3 and 7. temp held the 7 safe while a was overwritten.":"Both are 3! a = b destroyed the 7 before b could get it."})]})}const L=[64,34,25,12,90];function M(n){const r=[...n],t=[];for(let a=0;a<r.length-1;a++)for(let i=0;i<r.length-1-a;i++){const o=r[i]>r[i+1];if(t.push({a:[...r],i:a,j:i,sw:o}),o){const l=r[i];r[i]=r[i+1],r[i+1]=l}}return t.push({a:[...r],done:!0}),t}const y=M(L);function O(){const[n,r]=f.useState(0),t=y[n],a={},i=t.done?t.a.length:t.i;for(let o=0;o<i;o++)a[t.a.length-1-o]=s.green;return t.done||(a[t.j]=t.sw?s.red:s.blue,a[t.j+1]=t.sw?s.red:s.blue),e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx(k,{a:t.a,mark:a,labels:t.done?{}:{[t.j]:"j",[t.j+1]:"j+1"}}),e.jsx("div",{style:{fontFamily:p,fontSize:14,margin:"10px 0",minHeight:22},children:t.done?e.jsxs("span",{style:{color:s.green},children:["Sorted in ",y.length-1," comparisons."]}):e.jsxs(e.Fragment,{children:["Pass ",t.i+1,": is ",t.a[t.j]," > ",t.a[t.j+1],"? ",e.jsx("strong",{style:{color:t.sw?s.red:s.blue},children:t.sw?"yes → swap":"no → leave"})]})}),e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>r(Math.max(0,n-1)),style:x(s.card,s.navy),children:"◀"}),e.jsx("button",{onClick:()=>r(Math.min(y.length-1,n+1)),style:x(t.done?s.muted:s.navy,"#fff",t.done),disabled:t.done,children:"Compare ▶"}),e.jsx("button",{onClick:()=>r(0),style:x(s.card,s.navy),children:"Reset"}),e.jsx("span",{style:{alignSelf:"center",fontSize:13,color:s.muted},children:"Green boxes have bubbled into their final place."})]}),e.jsx("pre",{style:{fontFamily:p,fontSize:13.5,background:s.codeBg,border:`1px solid ${s.border}`,borderRadius:10,padding:"8px 12px",marginTop:10},children:`for (int i = 0; i < n - 1; i++) {          // passes
    for (int j = 0; j < n - 1 - i; j++) {  // the last i are already settled
        if (a[j] > a[j + 1]) {
            int temp = a[j];
            a[j] = a[j + 1];
            a[j + 1] = temp;
        }
    }
}`})]})}const v=`public class Main {
    public static void main(String[] args) {
        int[] a = {10, 20, 30, 40, 50};
        int i = 0, j = a.length - 1;
        while (i < j) {
            int temp = a[i];
            a[i] = a[j];
            a[j] = temp;
            i++;
            j--;
        }
        for (int x : a) {
            System.out.print(x + " ");
        }
        System.out.println();
    }
}`,q=`public class Main {
    public static void main(String[] args) {
        int[] a = {4, 9};
        a[0] = a[1];
        a[1] = a[0];
        System.out.println(a[0] + " " + a[1]);
        int[] b = {5, 1, 3};
        for (int j = 0; j < b.length - 1; j++) {
            if (b[j] > b[j + 1]) {
                int t = b[j];
                b[j] = b[j + 1];
                b[j + 1] = t;
            }
        }
        System.out.println(b[0] + " " + b[1] + " " + b[2]);
    }
}`,z={search:{id:"search",kind:"make",title:"Make: find a roll number",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," search an array of roll numbers for one roll number and say where it is (linear search). With ",e.jsxs("code",{children:["int[] rolls = ","{","101, 105, 112, 118, 123","}",";"]})," and ",e.jsx("code",{children:"int key = 112;"}),", search with a loop and ",e.jsx("code",{children:"break"})," (Lesson 6.5). Print ",e.jsx("code",{children:"112 found at position 3"})," (positions count from 1), or ",e.jsx("code",{children:"112 not found"})," if it isn't there."]}),starter:`public class Main {
    public static void main(String[] args) {
        int[] rolls = {101, 105, 112, 118, 123};
        int key = 112;
        int pos = -1;
        // search, then print
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int[] rolls = {101, 105, 112, 118, 123};
        int key = 112;
        int pos = -1;
        for (int i = 0; i < rolls.length; i++) {
            if (rolls[i] == key) {
                pos = i;
                break;
            }
        }
        if (pos == -1) {
            System.out.println(key + " not found");
        } else {
            System.out.println(key + " found at position " + (pos + 1));
        }
    }
}`,hints:["for (int i = 0; i < rolls.length; i++) { if (rolls[i] == key) { pos = i; break; } }","After the loop: if (pos == -1) → not found.","Print key, and pos + 1 in brackets."],tests:[{expect:"112 found at position 3"}],requires:[{re:/\bbreak\s*;/,msg:"Stop searching with break once found."},{re:/not found/,msg:'Also handle the "not found" case.'}],forbids:[{re:/"112|position 3"/,msg:"Print the variables, not typed numbers."}]},rev:{id:"rev",kind:"type",title:"Reverse in place",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," reverse an array in place, so that the array itself is turned round, not just printed backwards (the question-bank program), then print it."]}),show:v,typeLines:[6,7,8,12,13],solution:v,hints:["i starts at 0, j at a.length - 1; loop while (i < j).","Three-line swap with temp, then i++ and j--."],tests:[{expect:"50 40 30 20 10"}],requires:[{re:/temp/,msg:"Swap with a temp variable."}]},pred:{id:"pred",kind:"predict",title:"Predict: a bad swap and one pass",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the program first tries to swap two values without a ",e.jsx("code",{children:"temp"}),", then does ONE pass of bubble sort (not the whole sort). What do the two lines print?"]}),code:q,solution:`9 9
1 3 5`,hints:["a[0] = a[1] makes both 9; the 4 is gone.","One pass: 5 > 1 swap → 1 5 3; 5 > 3 swap → 1 3 5."]},fixSort:{id:"fixSort",kind:"fix",title:"Bug: bubble sort",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," sort five numbers into ascending order with bubble sort and print them. It should print ",e.jsx("code",{children:"12 25 34 64 90"}),". It crashes first, then gives wrong numbers. Fix the inner loop's limit and the swap."]}),starter:`public class Main {
    public static void main(String[] args) {
        int[] a = {64, 34, 25, 12, 90};
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i; j++) {
                if (a[j] > a[j + 1]) {
                    a[j] = a[j + 1];
                    a[j + 1] = a[j];
                }
            }
        }
        for (int x : a) {
            System.out.print(x + " ");
        }
        System.out.println();
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int[] a = {64, 34, 25, 12, 90};
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int temp = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = temp;
                }
            }
        }
        for (int x : a) {
            System.out.print(x + " ");
        }
        System.out.println();
    }
}`,hints:["Index 5 out of bounds: when j = n - 1, a[j + 1] is past the end. The inner test must be j < n - 1 - i.","The swap loses a value (like the predict exercise). Use int temp = a[j]; a[j] = a[j + 1]; a[j + 1] = temp;"],tests:[{expect:"12 25 34 64 90"}],forbids:[{re:/"12 25/,msg:"Let the sort do the work."}]},arraysSort:{id:"arraysSort",kind:"make",title:"Make: the one-line sort",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," sort an array with Java's library instead of your own loops, and print it in one line. Add ",e.jsx("code",{children:"import java.util.Arrays;"})," above the class, call ",e.jsx("code",{children:"Arrays.sort(a);"})," on ",e.jsxs("code",{children:["{","64, 34, 25, 12, 90","}"]}),", and print it with ",e.jsx("code",{children:"System.out.println(Arrays.toString(a));"}),". Expected: ",e.jsx("code",{children:"[12, 25, 34, 64, 90]"}),"."]}),starter:`public class Main {
    public static void main(String[] args) {
        int[] a = {64, 34, 25, 12, 90};
        // sort with the library, then print
    }
}`,solution:`import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {64, 34, 25, 12, 90};
        Arrays.sort(a);
        System.out.println(Arrays.toString(a));
    }
}`,hints:["The import goes on the very first line, above public class Main.","Arrays.sort(a); changes a itself (no = needed).",'Arrays.toString(a) builds "[12, 25, …]" for you.'],tests:[{expect:"[12, 25, 34, 64, 90]"}],requires:[{re:/Arrays\.sort\s*\(\s*a\s*\)/,msg:"Call Arrays.sort(a)."},{re:/Arrays\.toString\s*\(\s*a\s*\)/,msg:"Print with Arrays.toString(a)."}],forbids:[{re:/"\[12/,msg:"Let Arrays.toString build the text."}]}},m=z,$=[{label:"Search",kicker:"LINEAR SEARCH",title:"Is 118 in the list?",blocks:[e.jsxs(b,{children:["Look at each box in turn until you find the key, then ",e.jsx("code",{children:"break"}),`. If the loop ends without finding it, the answer is "not found". Try a number that's there and one that isn't:`]}),e.jsx(C,{}),e.jsxs(g,{children:["Linear search: a ",e.jsx("strong",{children:"flag"})," (",e.jsx("code",{children:"pos = -1"}),"), a loop, ",e.jsx("code",{children:"break"})," on a match, and a check of the flag ",e.jsx("strong",{children:"after"})," the loop. Same shape as the prime check in Lesson 6.5."]})]},{label:"Reverse",kicker:"TWO ENDS",title:"Flip the row end to end",blocks:[e.jsxs(b,{children:["Printing from the back only ",e.jsx("em",{children:"looks"})," reversed. To really reverse the array, swap the two ends and walk inwards until they meet:"]}),e.jsx(E,{}),e.jsx(b,{children:"Every swap needs a third box. Why?"}),e.jsx(F,{}),e.jsxs(g,{children:["Reverse = swap ",e.jsx("code",{children:"a[i]"})," and ",e.jsx("code",{children:"a[j]"}),", then ",e.jsx("code",{children:"i++"}),", ",e.jsx("code",{children:"j--"}),", while ",e.jsx("code",{children:"i < j"}),". Only ",e.jsx("strong",{children:"half"})," the length in swaps."]})]},{label:"Sort",kicker:"BUBBLE SORT",title:"Big numbers bubble up",blocks:[e.jsx(b,{children:"Compare neighbours; if the left one is bigger, swap. One pass pushes the biggest to the end. Repeat. Step through every comparison:"}),e.jsx(O,{}),e.jsxs(A,{color:s.orange,icon:"🔁",children:["C vs Java: C's library sort, ",e.jsx("code",{children:"qsort"}),", needs you to write a compare function with ",e.jsx("code",{children:"void*"})," pointers. Java's ",e.jsx("code",{children:"Arrays.sort(a)"})," is one line, and ",e.jsx("code",{children:"Arrays.toString(a)"})," prints the whole array. Write bubble sort once to understand sorting; use the library in real programs."]}),e.jsxs(g,{children:["Bubble sort: ",e.jsx("strong",{children:"n − 1 passes"}),", each comparing ",e.jsx("code",{children:"a[j]"})," with ",e.jsx("code",{children:"a[j + 1]"}),", with ",e.jsx("code",{children:"j < n − 1 − i"})," so ",e.jsx("code",{children:"j + 1"})," never runs off the end."]})]},{label:"Code It",kicker:"HANDS ON",title:"Search, reverse, sort",blocks:[e.jsx(b,{children:"Five programs; the swap appears in three of them."}),m.search,m.rev,m.pred,m.fixSort,m.arraysSort,e.jsxs(g,{children:["One row of boxes is a list. A marks sheet has rows ",e.jsx("em",{children:"and"})," columns: that's a 2-D array, in Lesson 7.4."]})]}],I=[{q:"In a linear search, why set pos = -1 before the loop?",options:["Java requires it",'-1 can never be a valid index, so it means "not found"',"To make the loop run backwards","To avoid a compile error"],answer:1,explain:"Valid indexes are 0 and up. If pos is still -1 after the loop, nothing matched."},{q:"a = 7, b = 3. After a = b; b = a; what are a and b?",options:["3 and 7","7 and 3","3 and 3","7 and 7"],answer:2,explain:"a = b overwrites the 7 before it's copied. Swaps need a temp."},{q:"Reversing an array of 6 elements in place takes how many swaps?",options:["6","5","3","12"],answer:2,explain:"Each swap fixes two boxes (one at each end), so 6 / 2 = 3."},{q:"After the first pass of bubble sort (ascending), what is certain?",options:["The smallest is at index 0","The largest is at the last index","The array is sorted","Nothing"],answer:1,explain:"The largest value gets carried right at every comparison, so it ends the pass in the last box."}];function D(n){return e.jsx(T,{...n,unitId:"Unit7_3",crumb:"MODULE 7 › LESSON 7.3",title:"Search, Reverse, Sort",sections:$,quiz:I,next:{title:"Lesson 7.4 — Rows and Columns: 2-D Arrays",text:"A classroom seating chart in one variable: m[row][col], an array of arrays, and the nested loop that walks it."}})}export{z as EXERCISES,D as default};
