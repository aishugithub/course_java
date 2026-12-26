import{j as e,r as x}from"./index-BbVPAbyE.js";import{L as C,P as g,K as y,N as F,C as T}from"./Lesson-oks5YP7e.js";import{T as t,C as f,t as b}from"./CodeExercise-BXF8UIzw.js";import"./programs-DixL9Ug8.js";const j=(i,c=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${i?c:t.border}`,background:i?c:t.card,color:i?"#fff":t.slate}),v=({v:i,col:c,bg:l,dim:h})=>e.jsx("div",{style:{width:34,height:30,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:6,fontFamily:f,fontSize:12.5,border:`1.5px solid ${c||t.border}`,background:l||t.card,opacity:h?.3:1},children:i});function M(){const[i,c]=x.useState(7),[l,h]=x.useState(5),[d,r]=x.useState(!0),p=100,n=[];for(let s=1;s<=p;s++)s%i===0&&s%l===0&&n.push(s);const a=n[0],o=d&&a?a:p;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap",alignItems:"center"},children:[[["divisible by",i,c],["and by",l,h]].map(([s,u,m])=>e.jsxs("label",{style:{fontSize:13.5,color:t.slate},children:[s," ",e.jsx("strong",{style:{fontFamily:f},children:u}),e.jsx("input",{type:"range",min:2,max:12,value:u,onChange:E=>m(+E.target.value),style:{display:"block",width:130,accentColor:t.blue}})]},s)),e.jsx("button",{onClick:()=>r(!d),style:j(d,t.green),children:d?"with break ✓":"without break"})]}),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:3,marginTop:10},children:Array.from({length:p},(s,u)=>u+1).map(s=>{const u=n.includes(s),m=s<=o;return e.jsx(v,{v:s,dim:!m,col:u&&m?t.green:m?t.blue:t.border,bg:s===a&&m?b(t.green,"30"):u&&m?b(t.green,"14"):m?b(t.blue,"0A"):t.card},s)})}),e.jsx("div",{style:{fontSize:14,marginTop:8},children:a?e.jsxs(e.Fragment,{children:["First match: ",e.jsx("strong",{style:{color:t.green},children:a}),". Numbers checked: ",e.jsx("strong",{style:{color:d?t.green:t.red},children:o}),!d&&e.jsxs("span",{style:{color:t.red},children:[" (the loop kept going long after the answer was found",n.length>1?`, and found ${n.length-1} more you didn't want`:"",")"]})]}):e.jsx("span",{style:{color:t.muted},children:"No number up to 100 matches; the loop runs all 100 rounds either way."})})]})}const S={three:["i % 3 == 0",i=>i%3===0,"multiples of 3"],odd:["i % 2 != 0",i=>i%2!==0,"odd numbers"],seven:["i % 10 == 7",i=>i%10===7,"numbers ending in 7"]};function N(){const[i,c]=x.useState("three"),[l,h,d]=S[i],r=Array.from({length:20},(n,a)=>a+1),p=r.filter(n=>!h(n)).reduce((n,a)=>n+a,0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(S).map(([n,a])=>e.jsxs("button",{onClick:()=>c(n),style:j(i===n,t.purple),children:["skip ",a[2]]},n))}),e.jsx(T,{code:`int sum = 0;
for (int i = 1; i <= 20; i++) {
    if (${l}) {
        continue;   // jump to i++, skip the rest
    }
    sum += i;
}`}),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:3,marginTop:10},children:r.map(n=>e.jsx(v,{v:h(n)?"↷":n,col:h(n)?t.purple:t.green,bg:h(n)?b(t.purple,"10"):b(t.green,"10")},n))}),e.jsxs("div",{style:{fontSize:14,marginTop:8},children:["sum = ",e.jsx("strong",{style:{fontFamily:f,color:t.green},children:p})," ",e.jsx("span",{style:{color:t.muted,fontSize:13},children:"(↷ = continue: the round was skipped, but the loop carried on)"})]})]})}function A(){const[i,c]=x.useState(91),[l,h]=x.useState(!1),d=l?Math.floor(Math.sqrt(i)):i-1;let r=null,p=0;for(let o=2;o<=d;o++)if(p++,i%o===0){r=o;break}const n=i>1&&r===null,a=Array.from({length:Math.max(0,Math.min(d,60)-1)},(o,s)=>s+2);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[[91,97,49,2,221,1009].map(o=>e.jsx("button",{onClick:()=>c(o),style:{...j(i===o,t.blue),fontFamily:f},children:o},o)),e.jsx("input",{type:"number",value:i,onChange:o=>c(Math.min(1e5,Math.max(2,Math.trunc(+o.target.value)||2))),style:{width:90,padding:"6px 9px",fontFamily:f,border:`1.5px solid ${t.border}`,borderRadius:8,background:t.codeBg,color:t.text}}),e.jsx("button",{onClick:()=>h(!l),style:j(l,t.teal),children:l?"i * i <= n ✓":"Only test up to √n"})]}),e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:3,marginTop:10},children:[a.map(o=>{const s=r===null||o<=r,u=o===r;return e.jsx(v,{v:o,dim:!s,col:u?t.red:s?t.blue:t.border,bg:u?b(t.red,"22"):s?b(t.blue,"0A"):t.card},o)}),d>60&&e.jsxs("span",{style:{alignSelf:"center",fontSize:12.5,color:t.muted},children:["… up to ",d]})]}),e.jsx("div",{style:{fontSize:14.5,marginTop:8},children:n?e.jsxs(e.Fragment,{children:[e.jsxs("strong",{style:{color:t.green},children:[i," is prime."]})," No divisor found in ",p," check",p===1?"":"s","."]}):e.jsxs(e.Fragment,{children:[e.jsxs("strong",{style:{color:t.red},children:[i," is not prime"]}),": ",i," % ",r," == 0 (",i," = ",r," × ",i/r,"). ",e.jsx("code",{children:"break"})," after ",p," check",p===1?"":"s","."]})}),!l&&n&&i>50&&e.jsx("div",{style:{fontSize:13,color:t.teal,marginTop:4},children:`Turn on "only test up to √n": if n had a divisor bigger than √n, its partner would be smaller than √n and we'd have found it already.`})]})}const w=`public class Main {
    public static void main(String[] args) {
        int checks = 0;
        for (int n = 1; n <= 100; n++) {
            checks++;
            if (n % 7 == 0 && n % 5 == 0) {
                System.out.println("Found: " + n);
                break;
            }
        }
        System.out.println("Checks made: " + checks);
    }
}`,I=`public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i == 8) {
                break;
            }
            if (i % 2 == 0) {
                continue;
            }
            System.out.println(i);
        }
        System.out.println("End");
    }
}`,O={find:{id:"find",kind:"type",title:"Search and stop",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the first number from 1 to 100 that divides exactly by both 7 and 5, print it, and stop looking. The program also counts how many numbers it checked. Once it runs, delete the ",e.jsx("code",{children:"break;"}),' and run again: how many checks now, and how many "Found" lines?']}),show:w,typeLines:[2,5,6,8],solution:w,hints:["checks++ goes first inside the loop, so every round is counted.","break; sits inside the if, after the println."],tests:[{expect:`Found: 35
Checks made: 35`}],requires:[{re:/\bbreak\s*;/,msg:"Stop the loop with break; once found."}]},predict:{id:"predict",kind:"predict",title:"Predict: break meets continue",task:e.jsx(e.Fragment,{children:"Even numbers are skipped; 8 stops everything. What prints?"}),code:I,solution:`1
3
5
7
End`,hints:["Evens hit continue and skip the println.","At i = 8 the loop breaks, before 9 is ever reached.","The line after the loop always runs."]},fixPrime:{id:"fixPrime",kind:"fix",title:"Bug: the prime checker",task:e.jsxs(e.Fragment,{children:["It should print ",e.jsx("code",{children:"97 is prime"}),". javac stops on a word from another language. Then it says 97 is not prime: what divides every number?"]}),starter:`public class Main {
    public static void main(String[] args) {
        int n = 97;
        boolean prime = True;
        for (int i = 1; i < n; i++) {
            if (n % i == 0) {
                prime = false;
                break;
            }
        }
        if (prime) {
            System.out.println(n + " is prime");
        } else {
            System.out.println(n + " is not prime");
        }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int n = 97;
        boolean prime = true;
        for (int i = 2; i < n; i++) {
            if (n % i == 0) {
                prime = false;
                break;
            }
        }
        if (prime) {
            System.out.println(n + " is prime");
        } else {
            System.out.println(n + " is not prime");
        }
    }
}`,hints:["Java's boolean values are lower case: true and false.",'Every number is divisible by 1, so i = 1 always finds a "divisor".',"Start the loop at i = 2."],tests:[{expect:"97 is prime"}]},budget:{id:"budget",kind:"make",title:"Make: skip and stop",task:e.jsxs(e.Fragment,{children:["Add up 1, 2, 3, … but ",e.jsx("strong",{children:"skip"})," multiples of 3 (",e.jsx("code",{children:"continue"}),"), and ",e.jsx("strong",{children:"stop"})," as soon as the total goes past 40 (",e.jsx("code",{children:"break"}),"). Then print the total and the last number added, like ",e.jsx("code",{children:"Total: 48, last added: 11"}),"."]}),starter:`public class Main {
    public static void main(String[] args) {
        int total = 0;
        int last = 0;
        for (int i = 1; i <= 100; i++) {
            // continue for multiples of 3
            // add i, remember it in last
            // break once total > 40
        }
        System.out.println("Total: " + total + ", last added: " + last);
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int total = 0;
        int last = 0;
        for (int i = 1; i <= 100; i++) {
            if (i % 3 == 0) {
                continue;
            }
            total += i;
            last = i;
            if (total > 40) {
                break;
            }
        }
        System.out.println("Total: " + total + ", last added: " + last);
    }
}`,hints:["if (i % 3 == 0) { continue; }","total += i; last = i;","if (total > 40) { break; }"],tests:[{expect:"Total: 48, last added: 11"}],requires:[{re:/\bcontinue\s*;/,msg:"Skip multiples of 3 with continue."},{re:/\bbreak\s*;/,msg:"Stop with break once the total passes 40."}],forbids:[{re:/=\s*48|=\s*11\b/,msg:"Let the loop work out the numbers."}]}},k=O,P=[{label:"break",kicker:"STOP NOW",title:"Found it? Stop looking",blocks:[e.jsxs(g,{children:["Looking for your roll number on a notice board, you stop reading once you see it. ",e.jsx("code",{children:"break"})," does the same: it leaves the loop ",e.jsx("strong",{children:"immediately"}),". Find the first number divisible by both, with and without break:"]}),e.jsx(M,{}),e.jsxs(y,{children:[e.jsx("code",{children:"break"})," jumps straight out of the nearest loop (or switch, Lesson 6.2). The line after the loop runs next."]})]},{label:"continue",kicker:"SKIP THIS ROUND",title:"Not this one, next please",blocks:[e.jsxs(g,{children:[e.jsx("code",{children:"continue"})," skips the ",e.jsx("strong",{children:"rest of this round only"})," and goes on with the next one. Pick what to skip:"]}),e.jsx(N,{}),e.jsxs(F,{color:t.orange,icon:"🔁",children:["Same as C. Java adds one thing: a ",e.jsx("strong",{children:"labelled break"}),". Put ",e.jsx("code",{children:"outer:"})," before an outer loop, and ",e.jsx("code",{children:"break outer;"})," inside an inner loop jumps out of both at once. C needs a ",e.jsx("code",{children:"goto"})," for that, and Java has no goto. You will use it in Lesson 7.4 to stop a search through rows and columns."]}),e.jsxs(y,{children:[e.jsx("code",{children:"break"})," = leave the loop. ",e.jsx("code",{children:"continue"})," = skip to the next round. In a ",e.jsx("code",{children:"for"}),", continue still runs the ",e.jsx("code",{children:"i++"}),"."]})]},{label:"Prime Check",kicker:"BREAK AT WORK",title:"Is it prime?",blocks:[e.jsxs(g,{children:["A prime has no divisor except 1 and itself. Try 2, 3, 4… and ",e.jsx("code",{children:"break"}),` at the first divisor: one is enough to say "not prime". Try 91 (looks prime, isn't) and 1009:`]}),e.jsx(A,{}),e.jsx(T,{title:"The QB prime program",code:`boolean prime = true;
for (int i = 2; i * i <= n; i++) {
    if (n % i == 0) {
        prime = false;
        break;
    }
}`}),e.jsxs(y,{children:["A ",e.jsx("strong",{children:"flag"})," (",e.jsx("code",{children:"boolean prime = true"}),") starts hopeful; the loop tries to prove it wrong and breaks the moment it does. Start at ",e.jsx("code",{children:"i = 2"}),": every number divides by 1."]})]},{label:"Code It",kicker:"HANDS ON",title:"Escape hatches in code",blocks:[e.jsx(g,{children:"Type, predict, fix, make."}),k.find,k.predict,k.fixPrime,k.budget,e.jsx(y,{children:"You now have every tool in Module 6. The capstone puts them all in one program: the Number Detective."})]}],R=[{q:"What does continue do inside a for loop?",options:["Ends the loop","Skips the rest of this round and goes to the next","Restarts the loop from i = 0","Ends the program"],answer:1,explain:"continue skips to the update (i++) and the next test. The loop goes on."},{q:"for (int i = 1; i <= 5; i++) { if (i == 3) break; System.out.print(i); } prints…",options:["12","123","1245","12345"],answer:0,explain:"At i = 3 the loop breaks before printing. Only 1 and 2 are printed."},{q:"In a prime check, why start dividing at 2?",options:["1 is not an int","Every number divides by 1, so it would always look not-prime","It's faster","Java needs it"],answer:1,explain:"n % 1 is always 0. Starting at 1 would mark every number as not prime."},{q:"Which jumps out of two nested loops at once in Java?",options:["break twice in a row","continue","A labelled break: break outer;","goto"],answer:2,explain:"A labelled break leaves the loop with that label. Java has no goto."}];function D(i){return e.jsx(C,{...i,unitId:"Unit6_5",crumb:"MODULE 6 › LESSON 6.5",title:"Escape Hatches: break and continue",sections:P,quiz:R,next:{title:"Lesson 6.6 — Capstone: The Number Detective",text:"Give it any number: prime? palindrome? Armstrong? Every decision and loop from Module 6, in one program."}})}export{O as EXERCISES,D as default};
