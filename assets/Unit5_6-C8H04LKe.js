import{j as t,r}from"./index-muF8u6X1.js";import{L as I,P as u,K as h,N as y,C as z}from"./Lesson-PmfRnOP-.js";import{T as e,M as w,t as N,C as T}from"./CodeExercise-D0OuKm7k.js";import"./programs-BUd-P_wI.js";const E=(s,n=e.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?n:e.border}`,background:s?n:e.card,color:s?"#fff":e.slate}),F=[["Cost of 2 dosas and 3 coffees","*  and  +","Lesson 5.1",e.blue],["5% GST in whole rupees","* then / (int division)","Lessons 5.1, 5.5",e.blue],["Is the bill at least ₹200, and are you a student?",">=  and  &&","Lesson 5.3",e.green],["10% off if so, otherwise nothing","? :","Lesson 5.4",e.purple],["Take the discount off the total","-=","Lesson 5.2",e.teal],["Each friend's share, and the coins left over","/  and  %","Lesson 5.1",e.orange]];function O(){const[s,n]=r.useState({});return t.jsxs("div",{style:{margin:"6px 0 10px"},children:[t.jsxs("div",{style:{border:`1.5px solid ${e.amber}`,background:N(e.amber,"12"),borderRadius:12,padding:"10px 14px",fontSize:14.5,marginBottom:10,color:e.slate,lineHeight:1.6},children:[t.jsx("span",{style:{fontFamily:w,fontSize:11,color:e.bronze,letterSpacing:1.2},children:"THE MISSION"}),t.jsx("br",{}),"The college canteen wants a billing program. It adds up the order, adds 5% GST, gives students 10% off bills of ₹200 or more, and splits the payable amount fairly between friends, saying how many rupees are left over."]}),t.jsx("div",{style:{display:"grid",gap:6},children:F.map(([i,a,l,f],o)=>t.jsxs("label",{style:{display:"flex",alignItems:"center",gap:10,border:`1px solid ${s[o]?e.green:e.border}`,borderRadius:10,background:e.card,padding:"8px 12px",cursor:"pointer",flexWrap:"wrap"},children:[t.jsx("input",{type:"checkbox",checked:!!s[o],onChange:()=>n({...s,[o]:!s[o]}),style:{accentColor:e.green,width:17,height:17}}),t.jsx("span",{style:{flex:"1 1 220px",fontSize:14.5},children:i}),s[o]?t.jsxs(t.Fragment,{children:[t.jsx("span",{style:{fontFamily:T,fontSize:13.5,color:f,fontWeight:700},children:a}),t.jsx("span",{style:{fontFamily:w,fontSize:11,color:e.bronze},children:l})]}):t.jsx("span",{style:{fontSize:12.5,color:e.muted},children:"which operator? tick to check"})]},o))})]})}const p=[{t:"v1: the order",note:"Start with arithmetic only: multiply each price by its quantity, add them up.",code:`int dosa = 60;
int coffee = 25;
int subtotal = dosa * 2 + coffee * 3;
System.out.println("Subtotal: " + subtotal);`},{t:"v2: add GST",note:"Multiply before dividing, or int division eats the GST (5 / 100 is 0). Precedence does the rest.",code:`int dosa = 60;
int coffee = 25;
int subtotal = dosa * 2 + coffee * 3;
int gst = subtotal * 5 / 100;
int total = subtotal + gst;
System.out.println("Subtotal: " + subtotal);
System.out.println("GST: " + gst);
System.out.println("Total: " + total);`},{t:"v3: discount and split",note:"A boolean asks the question, the ternary picks the discount, -= takes it off, and / with % shares the bill.",code:`int dosa = 60;
int coffee = 25;
int friends = 3;
boolean student = true;

int subtotal = dosa * 2 + coffee * 3;
int gst = subtotal * 5 / 100;
int total = subtotal + gst;

boolean eligible = student && total >= 200;
int discount = eligible ? total / 10 : 0;
total -= discount;

System.out.println("Total: " + total);
System.out.println("Discount: " + discount);
System.out.println("Each pays: " + total / friends);
System.out.println("Left over: " + total % friends);`}];function P(){const[s,n]=r.useState(0);return t.jsxs("div",{style:{margin:"6px 0 10px"},children:[t.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:p.map((i,a)=>t.jsx("button",{onClick:()=>n(a),style:E(s===a,e.blue),children:i.t},a))}),t.jsx(y,{color:e.blue,icon:"➕",children:p[s].note}),t.jsx("div",{style:{marginTop:10},children:t.jsx(z,{title:`inside main (${p[s].t})`,code:p[s].code})})]})}function B(){const[s,n]=r.useState(2),[i,a]=r.useState(3),[l,f]=r.useState(3),[o,C]=r.useState(!0),b=60*s+25*i,S=Math.trunc(b*5/100),d=b+S,c=o&&d>=200,v=c?Math.trunc(d/10):0,g=d-v,m=(M,j,q,L,D)=>t.jsxs("label",{style:{fontSize:13.5,color:e.slate},children:[M,": ",t.jsx("strong",{style:{color:e.navy},children:j}),t.jsx("input",{type:"range",min:L,max:D,value:j,onChange:G=>q(+G.target.value),style:{display:"block",width:200,accentColor:e.blue}})]});return t.jsxs("div",{style:{margin:"6px 0 10px",display:"grid",gridTemplateColumns:"minmax(230px, 1fr) minmax(260px, 1fr)",gap:16},children:[t.jsxs("div",{style:{display:"grid",gap:8,alignContent:"start"},children:[m("🥞 dosas (₹60)",s,n,0,6),m("☕ coffees (₹25)",i,a,0,8),m("👥 friends",l,f,1,6),t.jsxs("button",{onClick:()=>C(!o),style:{...E(o,e.green),width:"fit-content"},children:["boolean student = ",String(o),";"]})]}),t.jsxs("div",{children:[t.jsxs("div",{style:{background:e.termBg,color:e.termText,fontFamily:T,fontSize:13.5,borderRadius:10,padding:"12px 14px",whiteSpace:"pre",lineHeight:1.7,overflowX:"auto"},children:[`Subtotal: ${b}
GST: ${S}
`,t.jsx("span",{style:{color:c?"#9BE3BC":e.termText},children:`Discount: ${v}
`}),`Total: ${g}
Each pays: ${Math.trunc(g/l)}
Left over: ${g%l}`]}),t.jsxs("div",{style:{fontSize:12.5,color:e.muted,marginTop:8,lineHeight:1.6},children:["eligible = student && ",d," >= 200 → ",t.jsx("strong",{style:{color:c?e.green:e.red},children:String(c)}),". Try: 1 dosa + 1 coffee (too small for a discount), then switch student off."]})]})]})}const k=`public class Main {
    public static void main(String[] args) {
        int dosa = 60;
        int coffee = 25;
        int subtotal = dosa * 2 + coffee * 3;
        int gst = subtotal * 5 / 100;
        int total = subtotal + gst;
        System.out.println("Subtotal: " + subtotal);
        System.out.println("GST: " + gst);
        System.out.println("Total: " + total);
    }
}`,A={v2:{id:"v2",kind:"type",title:"Version 2: subtotal and GST",task:t.jsx(t.Fragment,{children:"Type it and press ▶ Run. 2 dosas and 3 coffees come to 195; 5% of that, in whole rupees, is 9."}),show:k,typeLines:[2,5,6,7],solution:k,hints:["subtotal = dosa * 2 + coffee * 3: the * are done before the +.","gst = subtotal * 5 / 100: multiply first (975), then divide (9)."],tests:[{expect:`Subtotal: 195
GST: 9
Total: 204`}],requires:[{re:/subtotal\s*\*\s*5\s*\/\s*100/,msg:"Work out GST as subtotal * 5 / 100."}]},fix3:{id:"fix3",kind:"fix",title:"Version 3: four bugs",task:t.jsxs(t.Fragment,{children:["With 2 dosas, 3 coffees, a student and 3 friends, the bill should print ",t.jsx("code",{children:"Total: 184"}),", ",t.jsx("code",{children:"Discount: 20"}),", ",t.jsx("code",{children:"Each pays: 61"}),", ",t.jsx("code",{children:"Left over: 1"}),". javac rejects two lines, and two more give wrong numbers."]}),starter:`public class Main {
    public static void main(String[] args) {
        int dosa = 60;
        int coffee = 25;
        int friends = 3;
        boolean student = true;

        int subtotal = dosa * 2 + coffee * 3;
        int gst = 5 / 100 * subtotal;
        int total = subtotal + gst;

        boolean eligible = student & total => 200;
        int discount = eligible ? total / 10 0;
        total -= discount;

        System.out.println("Total: " + total);
        System.out.println("Discount: " + discount);
        System.out.println("Each pays: " + total / friends);
        System.out.println("Left over: " + total / friends);
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int dosa = 60;
        int coffee = 25;
        int friends = 3;
        boolean student = true;

        int subtotal = dosa * 2 + coffee * 3;
        int gst = subtotal * 5 / 100;
        int total = subtotal + gst;

        boolean eligible = student && total >= 200;
        int discount = eligible ? total / 10 : 0;
        total -= discount;

        System.out.println("Total: " + total);
        System.out.println("Discount: " + discount);
        System.out.println("Each pays: " + total / friends);
        System.out.println("Left over: " + total % friends);
    }
}`,hints:['=> is not a Java operator: "at least" is >=. Use && for a boolean AND.',"The ternary is missing its colon: eligible ? total / 10 : 0","5 / 100 is 0 in int division. Multiply first: subtotal * 5 / 100.","Left over is a remainder: %."],tests:[{expect:`Total: 184
Discount: 20
Each pays: 61
Left over: 1`}],forbids:[{re:/5\s*\/\s*100\s*\*/,msg:"5 / 100 is 0 with ints: multiply before you divide."}]},own:{id:"own",kind:"make",title:"Make: your own canteen",task:t.jsxs(t.Fragment,{children:["Write your own bill with ",t.jsx("strong",{children:"three"})," menu items (your prices and quantities), 5% GST, a student discount using a ",t.jsx("code",{children:"boolean"})," with ",t.jsx("code",{children:"&&"})," and a ternary ",t.jsx("code",{children:"? :"}),", and a split between friends with ",t.jsx("code",{children:"/"})," and ",t.jsx("code",{children:"%"}),". Print at least the total, the discount, each share and the left over."]}),starter:`public class Main {
    public static void main(String[] args) {
        // three items with prices, friends, student

        // subtotal, gst, total

        // eligible, discount, total -= discount

        // print total, discount, share, left over
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int idli = 30;
        int vada = 15;
        int tea = 12;
        int friends = 4;
        boolean student = true;

        int subtotal = idli * 4 + vada * 4 + tea * 4;
        int gst = subtotal * 5 / 100;
        int total = subtotal + gst;

        boolean eligible = student && total >= 200;
        int discount = eligible ? total / 10 : 0;
        total -= discount;

        System.out.println("Total: " + total);
        System.out.println("Discount: " + discount);
        System.out.println("Each pays: " + total / friends);
        System.out.println("Left over: " + total % friends);
    }
}`,hints:["Copy the shape of v3: three prices, then subtotal = a * qa + b * qb + c * qc;","boolean eligible = student && total >= 200;  int discount = eligible ? total / 10 : 0;","Share: total / friends. Left over: total % friends."],requires:[{re:/boolean\s+\w+\s*=[^;]*&&/,msg:"Store the discount rule in a boolean that uses &&."},{re:/\?[^;]*:/,msg:"Pick the discount with a ternary: eligible ? … : 0"},{re:/\/\s*100/,msg:"Work out 5% GST with * 5 / 100."},{re:/-=/,msg:"Take the discount off with -=."},{re:/%\s*\w+/,msg:"Use % for the left-over rupees."},{re:/\w+\s*\*\s*\w+\s*\+\s*\w+\s*\*\s*\w+\s*\+\s*\w+\s*\*\s*\w+/,msg:"Add up three items in one line: a * qa + b * qb + c * qc"}],tests:[{check:s=>s.replace(/\r/g,"").split(`
`).map(i=>i.trim()).filter(Boolean).length<4?"Print at least four lines: total, discount, each share and left over.":/\d/.test(s)?null:"Print the numbers your program works out."}],success:"Every operator type from Module 5, in one bill. Module 5 done!"}},x=A,R=[{label:"The Mission",kicker:"CAPSTONE",title:"The canteen bill",blocks:[t.jsx(u,{children:"Everything from Module 5 in one program. Plan first: which operator does each part need? Think, then tick to check."}),t.jsx(O,{}),t.jsxs(h,{children:['Before you code, turn each sentence of the problem into one operator. "At least" is ',t.jsx("code",{children:">="}),', "and" is ',t.jsx("code",{children:"&&"}),', "left over" is ',t.jsx("code",{children:"%"}),"."]})]},{label:"Build in Steps",kicker:"ONE IDEA AT A TIME",title:"Three versions",blocks:[t.jsx(u,{children:"Each version adds one idea to the one before:"}),t.jsx(P,{}),t.jsxs(h,{children:["v1 ",t.jsx("strong",{children:"computes"}),", v2 respects ",t.jsx("strong",{children:"precedence"}),", v3 ",t.jsx("strong",{children:"asks a question"})," and ",t.jsx("strong",{children:"chooses"}),"."]})]},{label:"Play It",kicker:"THE FINISHED PROGRAM",title:"Run the canteen",blocks:[t.jsx(u,{children:"The v3 program, live. Change the order and watch every line of output follow the operators:"}),t.jsx(B,{}),t.jsxs(y,{color:e.purple,icon:"💡",children:["The discount appears only when both sides of ",t.jsx("code",{children:"&&"})," are true. Drop below ₹200 or switch ",t.jsx("code",{children:"student"})," off and the ternary picks 0."]}),t.jsx(h,{children:"One program, every operator family: arithmetic, assignment, relational, logical, ternary. Precedence makes the GST line work without brackets."})]},{label:"Code It",kicker:"HANDS ON",title:"Build it yourself",blocks:[t.jsx(u,{children:"Three programs: type v2, fix v3, then make your own."}),x.v2,x.fix3,x.own,t.jsxs(y,{color:e.blue,icon:"🚀",children:["Challenge upgrades: round each share ",t.jsx("em",{children:"up"})," so nobody is short, with ",t.jsx("code",{children:"(total + friends - 1) / friends"}),"; or give 15% off instead when the bill is over ₹500, with a nested ternary."]}),t.jsxs(h,{children:["Your program can compute and choose a value. Module 6 lets it choose whole blocks of code with ",t.jsx("code",{children:"if"})," and ",t.jsx("code",{children:"switch"}),", and repeat them with loops."]})]}],W=[{q:"subtotal = 195. What is subtotal * 5 / 100 in int arithmetic?",options:["9.75","9","10","0"],answer:1,explain:"195 * 5 = 975, then 975 / 100 = 9 (the .75 is chopped)."},{q:"Why does 5 / 100 * subtotal give 0?",options:["Precedence puts * first","5 / 100 is int division, so it is 0 before the multiply","GST cannot be an int","subtotal is 0"],answer:1,explain:"/ and * share a level and go left to right, so 5 / 100 runs first, and with ints it is 0."},{q:"student = true, total = 190. What is student && total >= 200?",options:["true","false","190","Compile error"],answer:1,explain:">= runs before &&: 190 >= 200 is false, and true && false is false."},{q:"total = 184, friends = 3. Each share and the left over are…",options:["61 and 1","61.33 and 0","62 and 2","61 and 0"],answer:0,explain:"184 / 3 = 61 (whole rupees), 184 % 3 = 1 rupee left over."}];function _(s){return t.jsx(I,{...s,unitId:"Unit5_6",crumb:"MODULE 5 › LESSON 5.6",title:"Capstone: The Canteen Bill",sections:R,quiz:W,next:{title:"Module 5 Theory Corner",text:'"List and explain the various types of operators with an example": the exam answer, part by part.'}})}export{A as EXERCISES,_ as default};
