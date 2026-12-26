import{j as e,r as y}from"./index-muF8u6X1.js";import{L as I,P as b,N as $,K as f,b as j}from"./Lesson-PmfRnOP-.js";import{T as t,C as c,M as S,t as x}from"./CodeExercise-D0OuKm7k.js";import"./programs-BUd-P_wI.js";const z=(n,a=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?a:t.border}`,background:n?a:t.card,color:n?"#fff":t.slate}),k=({name:n,v:a,col:i=t.teal})=>e.jsxs("div",{style:{flex:"1 1 90px",border:`2px solid ${i}`,borderRadius:10,padding:"6px 10px",background:x(i,"0C")},children:[e.jsx("div",{style:{fontFamily:S,fontSize:11,color:i},children:n}),e.jsx("div",{style:{fontFamily:c,fontSize:18,fontWeight:700,wordBreak:"break-all"},children:a})]});function L(){const[n,a]=y.useState(5);let i=1n;for(let r=2n;r<=BigInt(n);r++)i*=r;const o=BigInt.asIntN(32,i),l=BigInt.asIntN(64,i),p=Array.from({length:n},(r,h)=>h+1).join(" × ");return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("label",{style:{fontSize:14,color:t.slate},children:["n = ",e.jsx("strong",{style:{fontFamily:c},children:n}),e.jsx("input",{type:"range",min:1,max:22,value:n,onChange:r=>a(+r.target.value),style:{width:260,marginLeft:8,accentColor:t.blue,verticalAlign:"middle"}})]}),e.jsxs("div",{style:{fontFamily:c,fontSize:13.5,color:t.slate,margin:"8px 0",wordBreak:"break-word"},children:[n,"! = ",p]}),e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsx(k,{name:"true value",v:i.toString(),col:t.navy}),e.jsx(k,{name:"int fact",v:o.toString(),col:o===i?t.green:t.red}),e.jsx(k,{name:"long fact",v:l.toString(),col:l===i?t.green:t.red})]}),e.jsx("div",{style:{fontSize:13.5,marginTop:6,color:o===i?t.slate:t.red},children:o===i?"Both boxes hold it. Slide to 13.":l===i?`${n}! is too big for int (max 2,147,483,647): it wrapped round, just like the view counter in Lesson 4.1. long still holds it.`:`${n}! is past even long's limit (about 9.2 × 10¹⁸). No error, just a wrong number.`}),e.jsx("pre",{style:{fontFamily:c,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",marginTop:8},children:`long fact = 1;
for (int i = 1; i <= n; i++) {
    fact = fact * i;
}`})]})}function N(){const[n,a]=y.useState(0),i=[0,1];for(;i.length<12;)i.push(i[i.length-1]+i[i.length-2]);const o=i[n],l=i[n+1];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:i.slice(0,11).map((p,r)=>e.jsxs("div",{style:{minWidth:40,textAlign:"center",borderRadius:8,padding:"6px 4px",fontFamily:c,fontWeight:700,border:`2px solid ${r===n?t.teal:r===n+1?t.purple:r<=n?t.green:t.border}`,background:r===n?x(t.teal,"14"):r===n+1?x(t.purple,"14"):t.card,color:r>n+1?t.muted:t.text},children:[r<=n+1?p:"?",e.jsx("div",{style:{fontSize:10,fontFamily:S,color:r===n?t.teal:r===n+1?t.purple:t.muted},children:r===n?"a":r===n+1?"b":""})]},r))}),e.jsxs("div",{style:{fontFamily:c,fontSize:14,margin:"10px 0",lineHeight:1.9},children:["print a → ",e.jsx("strong",{children:o}),e.jsx("br",{}),"int next = a + b → ",o," + ",l," = ",e.jsx("strong",{children:o+l}),e.jsx("br",{}),"a = b → ",e.jsx("strong",{children:l}),",  b = next → ",e.jsx("strong",{children:o+l})]}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>a(Math.max(0,n-1)),style:j(t.card,t.navy),children:"◀ Back"}),e.jsx("button",{onClick:()=>a(Math.min(9,n+1)),style:j(),children:"Next round ▶"})]}),e.jsxs("div",{style:{fontSize:13,color:t.muted,marginTop:6},children:["Two boxes slide along the sequence. ",e.jsx("code",{children:"next"})," must be worked out ",e.jsx("strong",{children:"before"})," a is overwritten."]})]})}function R(){const[n,a]=y.useState(153),[i,o]=y.useState(0),l=String(n).length,p=[];let r=n,h=0,F=0,A=0;for(;r>0;){const s=r%10;h=h*10+s,F+=s,A+=s**l,p.push({before:r,d:s,after:Math.trunc(r/10),rev:h,sum:F,pw:A}),r=Math.trunc(r/10)}const v=p.slice(0,i),d=v[v.length-1]||{rev:0,sum:0,pw:0,after:n},m=i>=p.length,C=s=>{a(s),o(0)};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[[153,121,4721,12321,370].map(s=>e.jsx("button",{onClick:()=>C(s),style:{...z(n===s,t.blue),fontFamily:c},children:s},s)),e.jsx("input",{type:"number",value:n,onChange:s=>C(Math.min(999999,Math.max(1,Math.trunc(+s.target.value)||1))),style:{width:100,padding:"6px 9px",fontFamily:c,border:`1.5px solid ${t.border}`,borderRadius:8,background:t.codeBg,color:t.text}})]}),e.jsxs("table",{style:{borderCollapse:"collapse",marginTop:10,fontFamily:c,fontSize:13.5,width:"100%"},children:[e.jsx("thead",{children:e.jsx("tr",{children:["n","d = n % 10","rev = rev*10 + d","sum += d",`power sum (d^${l})`,"n = n / 10"].map(s=>e.jsx("th",{style:{textAlign:"left",padding:"5px 8px",background:t.deep,border:`1px solid ${t.border}`,fontSize:12},children:s},s))})}),e.jsx("tbody",{children:v.map((s,w)=>e.jsx("tr",{children:[s.before,s.d,s.rev,s.sum,s.pw,s.after].map((g,T)=>e.jsx("td",{style:{padding:"5px 8px",border:`1px solid ${t.border}`,background:T===1?x(t.amber,"18"):t.card},children:g},T))},w))})]}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:10,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>o(Math.min(p.length,i+1)),style:j(m?t.muted:t.navy,"#fff",m),disabled:m,children:"Peel a digit ▶"}),e.jsx("button",{onClick:()=>o(0),style:j(t.card,t.navy),children:"Reset"}),!m&&e.jsxs("span",{style:{fontSize:13,color:t.muted},children:["n is ",d.after,": the loop runs while n > 0"]})]}),m&&e.jsx("div",{style:{display:"grid",gap:6,gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",marginTop:10},children:[["Reversed",d.rev,!0],["Palindrome?",d.rev===n?`yes: ${d.rev} == ${n}`:`no: ${d.rev} ≠ ${n}`,d.rev===n],["Sum of digits",d.sum,!0],["Armstrong?",d.pw===n?`yes: ${d.pw} == ${n}`:`no: ${d.pw} ≠ ${n}`,d.pw===n]].map(([s,w,g])=>e.jsxs("div",{style:{border:`1.5px solid ${g?t.green:t.red}`,borderRadius:10,padding:"6px 12px",background:x(g?t.green:t.red,"08")},children:[e.jsx("div",{style:{fontFamily:S,fontSize:10.5,color:t.bronze},children:s}),e.jsx("div",{style:{fontFamily:c,fontSize:15},children:w})]},s))})]})}const M=`public class Main {
    public static void main(String[] args) {
        int n = 5;
        long fact = 1;
        for (int i = 1; i <= n; i++) {
            fact = fact * i;
        }
        System.out.println(n + "! = " + fact);
    }
}`,W=`public class Main {
    public static void main(String[] args) {
        int n = 4721;
        int rev = 0;
        while (n > 0) {
            int d = n % 10;
            rev = rev * 10 + d;
            n = n / 10;
            System.out.println(d + " " + rev);
        }
    }
}`,q={fact:{id:"fact",kind:"type",title:"Factorial",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," work out the factorial of ",e.jsx("code",{children:"n"})," (5! = 1 x 2 x 3 x 4 x 5) with a loop and print it. Once it runs, set ",e.jsx("code",{children:"n = 20"}),", and try changing ",e.jsx("code",{children:"long"})," to ",e.jsx("code",{children:"int"})," to watch it go wrong."]}),show:M,typeLines:[1,5,6],solution:M,hints:["long fact = 1; (start at 1, not 0: anything × 0 is 0)","fact = fact * i; inside the loop."],tests:[{expect:"5! = 120"}],requires:[{re:/long\s+fact/,msg:"Store the factorial in a long."}]},predict:{id:"predict",kind:"predict",title:"Predict: peel 4721",task:e.jsxs(e.Fragment,{children:["Each round prints the digit it peeled and ",e.jsx("code",{children:"rev"})," so far. Four rounds, four lines."]}),code:W,solution:`1 1
2 12
7 127
4 1274`,hints:["Round 1: 4721 % 10 = 1, rev = 0 * 10 + 1 = 1.","Round 2: 472 % 10 = 2, rev = 1 * 10 + 2 = 12."]},fixFib:{id:"fixFib",kind:"fix",title:"Bug: Fibonacci",task:e.jsxs(e.Fragment,{children:["It should print the first ten terms: ",e.jsx("code",{children:"0 1 1 2 3 5 8 13 21 34"}),". javac stops first. Then the numbers come out wrong: look at the order of the three lines in the loop."]}),starter:`public class Main {
    public static void main(String[] args) {
        int a = 0, b = 1;
        for (int i = 1; i <= 10; i++) {
            System.out.print(a + " ");
            a = b;
            next = a + b;
            b = next;
        }
        System.out.println();
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int a = 0, b = 1;
        for (int i = 1; i <= 10; i++) {
            System.out.print(a + " ");
            int next = a + b;
            a = b;
            b = next;
        }
        System.out.println();
    }
}`,hints:["cannot find symbol next: declare it with int.","a = b runs before next = a + b, so next uses the NEW a.","Work out next first: int next = a + b; then a = b; then b = next;"],tests:[{expect:"0 1 1 2 3 5 8 13 21 34"}],forbids:[{re:/"0 1 1/,msg:"Let the loop print the terms."}]},palin:{id:"palin",kind:"make",title:"Make: palindrome number",task:e.jsxs(e.Fragment,{children:["Set ",e.jsx("code",{children:"int n = 12321;"}),". Reverse it with a loop (keep a copy of n: the loop destroys it). Print ",e.jsx("code",{children:"12321 is a palindrome"})," if the reverse equals the original, else ",e.jsx("code",{children:"12321 is not a palindrome"}),"."]}),starter:`public class Main {
    public static void main(String[] args) {
        int n = 12321;
        int temp = n;
        int rev = 0;
        // peel temp digit by digit into rev
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int n = 12321;
        int temp = n;
        int rev = 0;
        while (temp > 0) {
            rev = rev * 10 + temp % 10;
            temp = temp / 10;
        }
        if (rev == n) {
            System.out.println(n + " is a palindrome");
        } else {
            System.out.println(n + " is not a palindrome");
        }
    }
}`,hints:["while (temp > 0) { … }","rev = rev * 10 + temp % 10;  then  temp = temp / 10;","After the loop, compare rev == n with an if / else."],tests:[{expect:"12321 is a palindrome"}],requires:[{re:/%\s*10/,msg:"Peel digits with % 10."},{re:/\/=?\s*10/,msg:"Drop the last digit with / 10."},{re:/not a palindrome/,msg:'Also handle the "is not a palindrome" case with else.'}],forbids:[{re:/"12321/,msg:"Print the variable n, not the typed number."}]},arm:{id:"arm",kind:"make",title:"Make: Armstrong number (3 digits)",task:e.jsxs(e.Fragment,{children:["A 3-digit Armstrong number equals the sum of the cubes of its digits: 153 = 1³ + 5³ + 3³. Set ",e.jsx("code",{children:"int n = 153;"}),", peel the digits, add up ",e.jsx("code",{children:"d * d * d"}),", and print ",e.jsx("code",{children:"153 is an Armstrong number"})," (or ",e.jsx("code",{children:"… is not an Armstrong number"}),")."]}),starter:`public class Main {
    public static void main(String[] args) {
        int n = 153;
        int temp = n;
        int sum = 0;
        // peel, cube, add
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int n = 153;
        int temp = n;
        int sum = 0;
        while (temp > 0) {
            int d = temp % 10;
            sum += d * d * d;
            temp /= 10;
        }
        if (sum == n) {
            System.out.println(n + " is an Armstrong number");
        } else {
            System.out.println(n + " is not an Armstrong number");
        }
    }
}`,hints:["int d = temp % 10; inside a while (temp > 0) loop.","sum += d * d * d;  then  temp /= 10;","Compare sum == n after the loop."],tests:[{expect:"153 is an Armstrong number"}],requires:[{re:/%\s*10/,msg:"Peel digits with % 10."},{re:/\*[^;]*\*/,msg:"Cube each digit: d * d * d."},{re:/not an Armstrong/,msg:'Also handle the "not an Armstrong number" case.'}],forbids:[{re:/"153/,msg:"Print the variable n, not the typed number."}]}},u=q,E=[{label:"Factorial",kicker:"MULTIPLY AS YOU GO",title:"5! = 1 × 2 × 3 × 4 × 5",blocks:[e.jsxs(b,{children:["A loop can ",e.jsx("strong",{children:"build up"})," an answer: start at 1, multiply by each number. Slide n up and watch which box keeps up:"]}),e.jsx(L,{}),e.jsxs($,{color:t.orange,icon:"🔁",children:["C vs Java: in C, ",e.jsx("code",{children:"long"})," is 64 bits on Linux but only 32 bits on Windows, so the same factorial program can give different answers. Java's ",e.jsx("code",{children:"long"})," is ",e.jsx("strong",{children:"always"}),` 64 bits, on every machine. That's "write once, run anywhere" at work.`]}),e.jsxs(f,{children:["Accumulator pattern: a variable set ",e.jsx("strong",{children:"before"})," the loop (1 for products, 0 for sums), updated ",e.jsx("strong",{children:"inside"})," it, used ",e.jsx("strong",{children:"after"})," it."]})]},{label:"Fibonacci",kicker:"TWO BOXES SLIDING",title:"0 1 1 2 3 5 8 …",blocks:[e.jsxs(b,{children:["Each Fibonacci term is the sum of the two before it. The loop only needs two boxes, ",e.jsx("code",{children:"a"})," and ",e.jsx("code",{children:"b"}),", sliding one step right each round:"]}),e.jsx(N,{}),e.jsxs(f,{children:["When a new value depends on old ones, compute it into a temporary (",e.jsx("code",{children:"next"}),") ",e.jsx("strong",{children:"before"})," overwriting anything."]})]},{label:"Digit Peeler",kicker:"% 10 AND / 10",title:"Reverse, palindrome, Armstrong",blocks:[e.jsxs(b,{children:["From Lesson 5.1: ",e.jsx("code",{children:"n % 10"})," is the last digit, ",e.jsx("code",{children:"n / 10"})," drops it. Loop until n is 0 and you visit every digit. Pick a number and peel:"]}),e.jsx(R,{}),e.jsxs(f,{children:["One loop, many programs: ",e.jsxs("code",{children:["while (n > 0) ","{"," d = n % 10; … n = n / 10; ","}"]}),". Reverse, digit sum, palindrome and Armstrong only change the line in the middle. Copy n first if you still need it."]})]},{label:"Code It",kicker:"HANDS ON",title:"The QB number programs",blocks:[e.jsx(b,{children:"Five programs from the question bank."}),u.fact,u.predict,u.fixFib,u.palin,u.arm,e.jsxs(f,{children:["Some loops should stop early: once you find a factor, a number can't be prime. That's ",e.jsx("code",{children:"break"}),", in Lesson 6.5."]})]}],P=[{q:"Why does a factorial loop start with fact = 1, not 0?",options:["Java requires it","Anything multiplied by 0 stays 0","0 is not an int","It doesn't matter"],answer:1,explain:"Products start at 1 (sums start at 0). fact = 0 would stay 0 forever."},{q:"n = 507. What is n % 10, then n / 10?",options:["7 and 50","50 and 7","7 and 50.7","0 and 507"],answer:0,explain:"% 10 gives the last digit (7); / 10 on ints drops it (50)."},{q:"Which number is a palindrome?",options:["1231","4554","1000","12"],answer:1,explain:"4554 reversed is 4554. The others change when reversed."},{q:"13! stored in an int gives a wrong number. Why?",options:["Compile error","It overflows the int range and wraps round silently","Java rounds it","It throws an exception"],answer:1,explain:"6,227,020,800 is bigger than int's max (2,147,483,647). Java wraps silently: use long."}];function U(n){return e.jsx(I,{...n,unitId:"Unit6_4",crumb:"MODULE 6 › LESSON 6.4",title:"Number Tricks: Digit by Digit",sections:E,quiz:P,next:{title:"Lesson 6.5 — Escape Hatches: break and continue",text:"Stop the search the moment you find it, skip the rounds you don't want. Then: is 97 prime?"}})}export{q as EXERCISES,U as default};
