import{j as e,r as h}from"./index-BbVPAbyE.js";import{L as E,P as m,K as g,N as j,C as v}from"./Lesson-oks5YP7e.js";import{T as t,C as r,t as x,M as S}from"./CodeExercise-BXF8UIzw.js";import"./programs-DixL9Ug8.js";const p=(s,n=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?n:t.border}`,background:s?n:t.card,color:s?"#fff":t.slate});function F(){const[s,n]=h.useState(0),[a,c]=h.useState([]),d=i=>{c([[s,i],...a].slice(0,4)),n(s+i)};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[[1,2,4,6].map(i=>e.jsxs("button",{onClick:()=>d(i),style:p(!1,t.blue),children:["+",i," ",i===4?"FOUR":i===6?"SIX":"run"+(i>1?"s":"")]},i)),e.jsx("button",{onClick:()=>{n(0),c([])},style:p(!1),children:"Reset"}),e.jsxs("div",{style:{marginLeft:"auto",border:`2px solid ${t.teal}`,borderRadius:10,padding:"4px 14px",fontFamily:r,background:x(t.teal,"0C")},children:[e.jsx("span",{style:{fontSize:12,color:t.teal},children:"score"})," ",e.jsx("strong",{style:{fontSize:24,color:t.teal},children:s})]})]}),e.jsxs("div",{className:"fh-two",style:{marginTop:12},children:[e.jsxs("div",{style:{border:`1.5px solid ${t.orange}`,borderRadius:12,padding:"10px 14px",background:x(t.orange,"08"),fontFamily:r,fontSize:13.5,lineHeight:1.8,minHeight:90},children:[e.jsx("div",{style:{fontFamily:S,fontSize:10.5,color:t.bronze},children:"LONG WAY"}),a.length?a.map(([i,o],l)=>e.jsxs("div",{style:{opacity:l?.5:1},children:["score = score + ",o,";  ",e.jsxs("span",{style:{color:t.muted},children:["// ",i," → ",i+o]})]},l)):e.jsx("span",{style:{color:t.muted},children:"tap a button"})]}),e.jsxs("div",{style:{border:`1.5px solid ${t.green}`,borderRadius:12,padding:"10px 14px",background:x(t.green,"08"),fontFamily:r,fontSize:13.5,lineHeight:1.8,minHeight:90},children:[e.jsx("div",{style:{fontFamily:S,fontSize:10.5,color:t.bronze},children:"SHORT WAY"}),a.length?a.map(([i,o],l)=>e.jsxs("div",{style:{opacity:l?.5:1},children:[o===1?"score++;":`score += ${o};`,"  ",e.jsxs("span",{style:{color:t.muted},children:["// ",i," → ",i+o]})]},l)):e.jsx("span",{style:{color:t.muted},children:"…"})]})]})]})}const w=[["+=",(s,n)=>s+n],["-=",(s,n)=>s-n],["*=",(s,n)=>s*n],["/=",(s,n)=>Math.trunc(s/n)],["%=",(s,n)=>s%n]];function R(){const[s,n]=h.useState(0),[a,c]=h.useState(3),d=20,[i,o]=w[s];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[w.map(([l],u)=>e.jsx("button",{onClick:()=>n(u),style:{...p(s===u,t.blue),fontFamily:r},children:l},l)),e.jsxs("label",{style:{fontSize:14,color:t.slate,marginLeft:10},children:["value: ",e.jsx("strong",{style:{fontFamily:r},children:a}),e.jsx("input",{type:"range",min:1,max:9,value:a,onChange:l=>c(+l.target.value),style:{width:120,marginLeft:6,accentColor:t.blue,verticalAlign:"middle"}})]})]}),e.jsxs("div",{style:{display:"flex",gap:18,alignItems:"center",flexWrap:"wrap",marginTop:12,fontFamily:r,fontSize:15},children:[e.jsxs("div",{style:{background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 14px",lineHeight:1.8},children:["int x = ",d,";",e.jsx("br",{}),e.jsxs("strong",{style:{color:t.blue},children:["x ",i," ",a,";"]}),e.jsx("br",{}),e.jsxs("span",{style:{color:t.muted},children:["// same as: x = x ",i[0]," ",a,";"]})]}),e.jsxs("div",{style:{border:`2px solid ${t.teal}`,borderRadius:10,padding:"6px 14px",background:x(t.teal,"0C")},children:[e.jsx("span",{style:{fontSize:12,color:t.teal},children:"x"})," ",e.jsx("span",{style:{textDecoration:"line-through",color:t.muted},children:d})," ",e.jsx("strong",{style:{fontSize:22,color:t.teal},children:o(d,a)})]})]})]})}const N={post:{code:"int b = a++;",steps:[["Start",5,"–","a holds 5."],["USE the old value",5,5,"a++ hands out a's current value, 5, to b…"],["THEN add 1",6,5,"…and only then adds 1 to a."]]},pre:{code:"int b = ++a;",steps:[["Start",5,"–","a holds 5."],["ADD 1 first",6,"–","++a adds 1 to a straight away…"],["THEN use it",6,6,"…and hands the new value, 6, to b."]]}};function A(){const[s,n]=h.useState("post"),[a,c]=h.useState(0),d=N[s],[i,o,l,u]=d.steps[a],f=(C,T,b)=>e.jsxs("div",{style:{border:`2px solid ${b}`,borderRadius:10,padding:"6px 16px",background:x(b,"0C"),textAlign:"center",minWidth:70},children:[e.jsx("div",{style:{fontSize:12,color:b},children:C}),e.jsx("div",{style:{fontFamily:r,fontSize:24,fontWeight:700,color:b},children:T})]});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("button",{onClick:()=>{n("post"),c(0)},style:{...p(s==="post",t.blue),fontFamily:r},children:"a++ (post)"}),e.jsx("button",{onClick:()=>{n("pre"),c(0)},style:{...p(s==="pre",t.blue),fontFamily:r},children:"++a (pre)"})]}),e.jsxs("div",{style:{display:"flex",gap:16,alignItems:"center",flexWrap:"wrap"},children:[e.jsxs("div",{style:{fontFamily:r,fontSize:15,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 14px",lineHeight:1.8},children:["int a = 5;",e.jsx("br",{}),e.jsx("strong",{style:{color:t.blue},children:d.code})]}),f("a",o,t.teal),f("b",l,t.purple)]}),e.jsxs("div",{style:{marginTop:10,fontSize:14,color:t.slate},children:[e.jsxs("strong",{style:{color:t.blue},children:["Step ",a+1,": ",i,"."]})," ",u]}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:8},children:[e.jsx("button",{onClick:()=>c(Math.min(a+1,2)),disabled:a===2,style:p(!1,t.navy),children:"Step ▶"}),e.jsx("button",{onClick:()=>c(0),style:p(!1),children:"Reset"})]})]})}const k=`public class Main {
    public static void main(String[] args) {
        int wallet = 500;
        wallet -= 120;
        System.out.println("After snacks: " + wallet);
        wallet += 50;
        System.out.println("After pocket money: " + wallet);
        wallet *= 2;
        System.out.println("Doubled: " + wallet);
        wallet++;
        System.out.println("Found a coin: " + wallet);
    }
}`,z=`public class Main {
    public static void main(String[] args) {
        int a = 5;
        int b = a++;
        int c = ++a;
        System.out.println(a);
        System.out.println(b);
        System.out.println(c);
        int d = a--;
        System.out.println(d);
        System.out.println(a);
    }
}`,L={wallet:{id:"wallet",kind:"type",title:"Your wallet",task:e.jsxs(e.Fragment,{children:["Type it and press ▶ Run. Each line changes ",e.jsx("code",{children:"wallet"})," in place."]}),show:k,typeLines:[2,4,6,8,10],solution:k,hints:["wallet -= 120; means wallet = wallet - 120;","wallet++; adds exactly 1."],tests:[{expect:`After snacks: 380
After pocket money: 430
Doubled: 860
Found a coin: 861`}],requires:[{re:/wallet\s*\*=\s*2/,msg:"Double it with wallet *= 2;"},{re:/wallet\s*\+\+/,msg:"Add one with wallet++;"}]},predict:{id:"predict",kind:"predict",title:"Predict: before or after?",task:e.jsxs(e.Fragment,{children:["Trace ",e.jsx("code",{children:"a"})," line by line on paper (a box for each variable). Then type the five lines Java prints."]}),code:z,solution:`7
5
7
7
6`,hints:["b = a++: b gets 5, then a becomes 6.","c = ++a: a becomes 7, then c gets 7.","d = a--: d gets 7, then a becomes 6."]},fixSteps:{id:"fixSteps",kind:"fix",title:"Bug: the step counter",task:e.jsxs(e.Fragment,{children:["A fitness app adds three walks: 1000, 2500 and 1500 steps, and then moves you up one level. It should print ",e.jsx("code",{children:"Steps: 5000"})," and ",e.jsx("code",{children:"Level: 2"}),". javac rejects one line, and two others don't add at all. Keep ",e.jsx("code",{children:"level"})," a ",e.jsx("code",{children:"byte"}),"."]}),starter:`public class Main {
    public static void main(String[] args) {
        int steps = 0;
        steps =+ 1000;
        steps =+ 2500;
        steps += 1500;
        byte level = 1;
        level = level + 1;
        System.out.println("Steps: " + steps);
        System.out.println("Level: " + level);
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int steps = 0;
        steps += 1000;
        steps += 2500;
        steps += 1500;
        byte level = 1;
        level++;
        System.out.println("Steps: " + steps);
        System.out.println("Level: " + level);
    }
}`,hints:["level + 1 is an int (Lesson 4.2), so it won't fit back into a byte. level++ or level += 1 casts for you.","=+ is not an operator: steps =+ 1000 means steps = +1000. Swap the two symbols."],tests:[{expect:`Steps: 5000
Level: 2`}],requires:[{re:/byte\s+level/,msg:"Keep level a byte."}],forbids:[{re:/=\s*\+\s*\d/,msg:"=+ just assigns a positive number. Use += to add."},{re:/\(\s*byte\s*\)/,msg:"No cast needed: level++ or level += 1 does it for you."}]},make:{id:"make",kind:"make",title:"Make: a bus ticket machine",task:e.jsxs(e.Fragment,{children:["Start with ",e.jsx("code",{children:"int balance = 200;"})," on a bus card. Use only ",e.jsx("strong",{children:"compound operators"})," (",e.jsx("code",{children:"-="}),", ",e.jsx("code",{children:"+="}),", ",e.jsx("code",{children:"*="}),", ",e.jsx("code",{children:"++"})," …) to change it: pay two fares of 35, top up 100, then pay one more fare. Print the balance after each change, four lines ending with ",e.jsx("code",{children:"Balance: 195"}),"."]}),starter:`public class Main {
    public static void main(String[] args) {
        int balance = 200;
        // change balance four times, print after each
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int balance = 200;
        balance -= 35;
        System.out.println("Balance: " + balance);
        balance -= 35;
        System.out.println("Balance: " + balance);
        balance += 100;
        System.out.println("Balance: " + balance);
        balance -= 35;
        System.out.println("Balance: " + balance);
    }
}`,hints:["Pay a fare: balance -= 35;","Top up: balance += 100;","200 - 35 - 35 + 100 - 35 = 195."],requires:[{re:/balance\s*-=\s*\d+[\s\S]*balance\s*\+=\s*\d+/,msg:"Use balance -= … for fares and balance += … for the top-up."}],forbids:[{re:/balance\s*=\s*balance/,msg:"Use the short form: balance -= 35; not balance = balance - 35;"}],tests:[{check:s=>{const n=s.replace(/\r/g,"").split(`
`).map(a=>a.trim()).filter(Boolean);return n.length<4?"Print the balance after each of the four changes.":/195\s*$/.test(n[n.length-1])?null:"The last line should end with 195 (200 - 35 - 35 + 100 - 35)."}}]}},y=L,O=[{label:"The Need",kicker:"WHY SHORTCUTS?",title:"Keeping score",blocks:[e.jsxs(m,{children:["A scoreboard changes the same box again and again. Writing ",e.jsx("code",{children:"score = score + 4;"})," every time names ",e.jsx("code",{children:"score"})," twice. Hit some runs and compare:"]}),e.jsx(F,{}),e.jsxs(g,{children:[e.jsx("code",{children:"="})," is the ",e.jsx("strong",{children:"assignment operator"}),": work out the right side, then store it in the box on the left. That is why ",e.jsx("code",{children:"score = score + 4"})," makes sense in Java even though it is nonsense in maths."]})]},{label:"Compound",kicker:"ASSIGNMENT OPERATORS",title:"+=  -=  *=  /=  %=",blocks:[e.jsx(m,{children:"Each compound operator does the arithmetic and the storing in one go. Pick one:"}),e.jsx(R,{}),e.jsxs(j,{color:t.blue,icon:"🎁",children:["A hidden bonus: compound operators cast for you. ",e.jsx("code",{children:"byte b = 10; b = b + 5;"})," fails (b + 5 is an int), but ",e.jsx("code",{children:"b += 5;"})," compiles, because it means ",e.jsx("code",{children:"b = (byte)(b + 5);"}),"."]}),e.jsxs(g,{children:[e.jsx("code",{children:"x op= v"})," means ",e.jsx("code",{children:"x = x op v"}),". Watch the order: ",e.jsx("code",{children:"+="})," adds, but ",e.jsx("code",{children:"=+"})," just stores a positive number."]})]},{label:"++ and --",kicker:"INCREMENT & DECREMENT",title:"Before or after?",blocks:[e.jsxs(m,{children:["Adding 1 is so common it has its own operator. ",e.jsx("code",{children:"a++"})," and ",e.jsx("code",{children:"++a"})," both add 1 to ",e.jsx("code",{children:"a"}),"; the difference is what value the ",e.jsx("em",{children:"expression"})," hands out. Step through both:"]}),e.jsx(A,{}),e.jsxs("div",{className:"fh-two",children:[e.jsx(v,{title:"post: use, then change",code:`int a = 5;
int b = a++;   // b = 5, a = 6`}),e.jsx(v,{title:"pre: change, then use",code:`int a = 5;
int b = ++a;   // a = 6, b = 6`})]}),e.jsxs(j,{color:t.orange,icon:"🔧",children:["In C, ",e.jsx("code",{children:"i = i++ + ++i;"})," is ",e.jsx("strong",{children:"undefined behaviour"}),": different compilers print different answers. Java fixes the order (left to right), so it always gives the same result. Still, don't write it: one ",e.jsx("code",{children:"++"})," per line is kind to the next reader."]}),e.jsxs(g,{children:["On a line of its own, ",e.jsx("code",{children:"a++;"})," and ",e.jsx("code",{children:"++a;"})," do the same thing. They only differ when the value is ",e.jsx("em",{children:"used"})," in the same expression."]})]},{label:"Code It",kicker:"HANDS ON",title:"Change in place",blocks:[e.jsx(m,{children:"Four programs. Type, predict, fix, make."}),y.wallet,y.predict,y.fixSteps,y.make,e.jsxs(g,{children:["You can compute and store. Next: operators that ask ",e.jsx("em",{children:"questions"})," and answer ",e.jsx("code",{children:"true"})," or ",e.jsx("code",{children:"false"}),"."]})]}],M=[{q:"int x = 10; x -= 3; x *= 2; What is x?",options:["14","4","17","20"],answer:0,explain:"x -= 3 → 7, then x *= 2 → 14."},{q:"int a = 3; int b = a++; What are a and b?",options:["a = 3, b = 3","a = 4, b = 3","a = 4, b = 4","a = 3, b = 4"],answer:1,explain:"Post-increment: b gets the old value 3, then a becomes 4."},{q:"int n = 0; n =+ 5; n =+ 5; What is n?",options:["10","5","0","Compile error"],answer:1,explain:"=+ is not an operator: n =+ 5 means n = +5. Doing it twice still leaves 5."},{q:"byte b = 10; Which line compiles?",options:["b = b + 1;","b += 1;","b = b * 2;","None of them"],answer:1,explain:"b + 1 is an int and won't fit back in a byte. Compound operators cast for you, so b += 1 compiles."}];function H(s){return e.jsx(E,{...s,unitId:"Unit5_2",crumb:"MODULE 5 › LESSON 5.2",title:"Shortcuts: Assignment, ++ and --",sections:O,quiz:M,next:{title:"Lesson 5.3 — Asking Questions",text:"Can you vote? Do you get the scholarship? Is it a leap year? Operators that answer true or false."}})}export{L as EXERCISES,H as default};
