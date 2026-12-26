import{j as e,r as x}from"./index-muF8u6X1.js";import{L as C,P as u,K as g,N as k,b as I}from"./Lesson-PmfRnOP-.js";import{T as t,M as N,C as p,t as A}from"./CodeExercise-D0OuKm7k.js";import"./programs-BUd-P_wI.js";const q=(n,i=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?i:t.border}`,background:n?i:t.card,color:n?"#fff":t.slate}),K={fontFamily:p,fontVariantLigatures:"none",fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},D=n=>({background:t.termBg,color:n?t.termErr:t.termText,fontFamily:p,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"}),O=[['Read a whole line such as "pen 2 12.50"',"sc.nextLine()","Lesson 7.0"],["Stop when the user types done, Done or DONE","equalsIgnoreCase","Lesson TK.2"],["Cut the line at its spaces","trim, indexOf, substring","Lesson TK.2"],['Turn "2" into the number 2',"Integer.parseInt","Lesson TK.1"],["Keep 12.50 exact and multiply it","BigDecimal, multiply, add","Lesson TK.4"],["Remember every item, however many","ArrayList","Lesson TK.5"],["Round the bill to whole rupees","Math.round","Lesson TK.3"]];function R(){const[n,i]=x.useState({}),o=Object.values(n).filter(Boolean).length;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{...D(!1),marginBottom:10},children:`Item (or done): pen 2 12.50
Item (or done): notebook 3 45.25
Item (or done): eraser 1 5
Item (or done): done
PEN: 25.00
NOTEBOOK: 135.75
ERASER: 5
Items: 3
Total: 165.75
Pay (rounded): 166`}),e.jsxs("div",{style:{fontFamily:N,fontSize:11,color:t.bronze,letterSpacing:1.2,marginBottom:6},children:["WHAT THE PROGRAM NEEDS: TICK WHAT YOU KNOW (",o," / ",O.length,")"]}),e.jsx("div",{style:{display:"grid",gap:5},children:O.map(([r,c,l],d)=>e.jsxs("label",{style:{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${n[d]?t.green:t.border}`,borderRadius:8,padding:"6px 10px",background:n[d]?A(t.green,"08"):t.card,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:!!n[d],onChange:()=>i({...n,[d]:!n[d]})}),e.jsx("span",{style:{flex:"1 1 230px",fontSize:14},children:r}),e.jsx("code",{style:{fontFamily:p,fontSize:13,color:t.blue},children:c}),e.jsx("span",{style:{fontSize:12,color:t.muted,minWidth:80},children:l})]},d))})]})}const w=[{name:"1. One line, cut up",why:"Start small: read ONE line and cut it into its three parts. Print them to check the cuts.",code:`String line = sc.nextLine().trim();       // "pen 2 12.50"
int sp = line.indexOf(' ');                // 3
String name = line.substring(0, sp);       // "pen"
String rest = line.substring(sp + 1).trim();   // "2 12.50"
int sp2 = rest.indexOf(' ');               // 1
int qty = Integer.parseInt(rest.substring(0, sp2));                // 2
BigDecimal price = new BigDecimal(rest.substring(sp2 + 1).trim());  // 12.50`},{name:"2. Many lines, until done",why:"Wrap step 1 in while (true) and break on done (Lesson 6.5). Each line's cost goes into a list, because we don't know how many lines will come.",code:`ArrayList<String> items = new ArrayList<>();
ArrayList<BigDecimal> costs = new ArrayList<>();
while (true) {
    System.out.print("Item (or done): ");
    String line = sc.nextLine().trim();
    if (line.equalsIgnoreCase("done")) {
        break;
    }
    // ... step 1 cuts the line ...
    items.add(name.toUpperCase());
    costs.add(price.multiply(BigDecimal.valueOf(qty)));
}`},{name:"3. The bill",why:"Walk both lists with one index: items.get(i) and costs.get(i) belong together. Add the costs with BigDecimal, then round only at the very end, for the cash till.",code:`BigDecimal total = BigDecimal.ZERO;
for (int i = 0; i < items.size(); i++) {
    System.out.println(items.get(i) + ": " + costs.get(i));
    total = total.add(costs.get(i));
}
System.out.println("Total: " + total);
long rounded = Math.round(total.doubleValue());`}];function M(){const[n,i]=x.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:w.map((o,r)=>e.jsx("button",{onClick:()=>i(r),style:q(n===r,t.blue),children:o.name},r))}),e.jsx("div",{style:{fontSize:14,color:t.slate,margin:"10px 0 4px"},children:w[n].why}),e.jsx("div",{style:K,children:w[n].code})]})}function z(n){const i=/^(\d+)(?:\.(\d{1,2}))?$/.exec(n);return i?{c:Number(i[1])*100+Number((i[2]||"").padEnd(2,"0")),scale:(i[2]||"").length}:null}function E(n,i){const o=Math.floor(n/100),r=String(n%100).padStart(2,"0");return i===0?String(o):i===1?`${o}.${r[0]}`:`${o}.${r}`}function P(){const[n,i]=x.useState(["pen 2 12.50","notebook 3 45.25"]),[o,r]=x.useState("eraser 1 5"),c=[];let l=null;for(const s of n){const a=s.trim(),b=a.indexOf(" ");if(b<0){l=`StringIndexOutOfBoundsException: no space in "${a}"`;break}const m=a.slice(b+1).trim(),h=m.indexOf(" ");if(h<0){l=`StringIndexOutOfBoundsException: no second space in "${a}"`;break}const f=m.slice(0,h),S=z(m.slice(h+1).trim());if(!/^\d+$/.test(f)){l=`NumberFormatException: For input string: "${f}"`;break}if(!S){l=`NumberFormatException: "${m.slice(h+1).trim()}" is not a price (use digits and at most 2 decimals here)`;break}c.push({name:a.slice(0,b).toUpperCase(),c:S.c*Number(f),scale:S.scale})}const d=c.reduce((s,a)=>s+a.c,0),L=Math.max(0,...c.map(s=>s.scale)),j=()=>{o.trim()&&(i([...n,o]),r(""))};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("span",{style:{fontFamily:p},children:"Item (or done):"}),e.jsx("input",{value:o,onChange:s=>r(s.target.value),onKeyDown:s=>s.key==="Enter"&&j(),placeholder:"ruler 4 7.5",style:{fontFamily:p,fontSize:14,padding:"4px 8px",borderRadius:6,border:`1.5px solid ${t.blue}`,width:190}}),e.jsx("button",{onClick:j,style:I(t.navy,"#fff"),children:"Enter"}),e.jsx("button",{onClick:()=>i([]),style:I(t.card,t.navy),children:"Clear"})]}),e.jsxs("div",{style:{...D(!!l),marginTop:10},children:[n.map((s,a)=>e.jsxs("div",{children:["Item (or done): ",e.jsx("span",{style:{color:t.termIn},children:s})]},a)),e.jsxs("div",{children:["Item (or done): ",e.jsx("span",{style:{color:t.termIn},children:"done"})]}),l?e.jsxs("div",{style:{color:t.termErr},children:['Exception in thread "main" java.lang.',l]}):e.jsxs(e.Fragment,{children:[c.map((s,a)=>e.jsxs("div",{children:[s.name,": ",E(s.c,s.scale)]},a)),e.jsxs("div",{children:["Items: ",c.length]}),e.jsxs("div",{children:["Total: ",E(d,L)]}),e.jsxs("div",{children:["Pay (rounded): ",Math.floor(d/100+.5)]})]})]}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginTop:8},children:'Try a price with one decimal (7.5), an item typed with extra spaces, or "pen two 5": what does the real program do with that?'})]})}const y=`import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> items = new ArrayList<>();
        ArrayList<BigDecimal> costs = new ArrayList<>();
        while (true) {
            System.out.print("Item (or done): ");
            String line = sc.nextLine().trim();
            if (line.equalsIgnoreCase("done")) {
                break;
            }
            int sp = line.indexOf(' ');
            String name = line.substring(0, sp);
            String rest = line.substring(sp + 1).trim();
            int sp2 = rest.indexOf(' ');
            int qty = Integer.parseInt(rest.substring(0, sp2));
            BigDecimal price = new BigDecimal(rest.substring(sp2 + 1).trim());
            items.add(name.toUpperCase());
            costs.add(price.multiply(BigDecimal.valueOf(qty)));
        }
        BigDecimal total = BigDecimal.ZERO;
        for (int i = 0; i < items.size(); i++) {
            System.out.println(items.get(i) + ": " + costs.get(i));
            total = total.add(costs.get(i));
        }
        System.out.println("Items: " + items.size());
        System.out.println("Total: " + total);
        long rounded = Math.round(total.doubleValue());
        System.out.println("Pay (rounded): " + rounded);
    }
}`,v=`Item (or done): pen 2 12.50
Item (or done): notebook 3 45.25
Item (or done): eraser 1 5
Item (or done): done
PEN: 25.00
NOTEBOOK: 135.75
ERASER: 5
Items: 3
Total: 165.75
Pay (rounded): 166`,T='        System.out.println("Items: " + items.size());',F=`        int big = 0;
        for (int i = 1; i < costs.size(); i++) {
            if (costs.get(i).compareTo(costs.get(big)) > 0) {
                big = i;
            }
        }
        System.out.println("Costliest: " + items.get(big));
        System.out.println("Items: " + items.size());`,W=y.replace(T,`        // find the costliest line here (compareTo), then print Costliest: and its item
`+T),$={shopTyped:{id:"shopTyped",kind:"type",title:"The Stationery Shop Bill",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," read shopping lines such as ",e.jsx("code",{children:"pen 2 12.50"})," (item, how many, price each) until the user types done, then print each item's cost, the number of items, the exact total and the total rounded to whole rupees. When you run it, type ",e.jsx("code",{children:"pen 2 12.50"}),", ",e.jsx("code",{children:"notebook 3 45.25"}),", ",e.jsx("code",{children:"eraser 1 5"})," and ",e.jsx("code",{children:"done"}),", one line at a time."]}),show:y,typeLines:[6,12,16,20,21,23,28],solution:y,hints:["Line 6 is the main method line: public static void main(String[] args) {","String line = sc.nextLine().trim();  then  int sp = line.indexOf(' ');","int qty = Integer.parseInt(rest.substring(0, sp2));  and  BigDecimal price = new BigDecimal(rest.substring(sp2 + 1).trim());","costs.add(price.multiply(BigDecimal.valueOf(qty)));  and  total = total.add(costs.get(i));"],tests:[{inputs:["pen 2 12.50","notebook 3 45.25","eraser 1 5","done"],expect:v},{inputs:["ruler 4 7.5","Done"],expect:`Item (or done): ruler 4 7.5
Item (or done): Done
RULER: 30.0
Items: 1
Total: 30.0
Pay (rounded): 30`,hidden:!0,why:"Done with a capital D must stop too, and the price keeps its own decimals."}],requires:[{re:/new\s+BigDecimal\s*\(/,msg:"Keep the price exact: new BigDecimal(...)."},{re:/equalsIgnoreCase\s*\(/,msg:"Stop on done in any capitals: equalsIgnoreCase."}]},costlyMake:{id:"costlyMake",kind:"make",title:"Upgrade: the costliest line",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the shop wants to know which line of the bill cost the most. Before the ",e.jsx("code",{children:"Items:"})," line, find the index of the biggest cost (start at 0, compare with ",e.jsx("code",{children:"compareTo"}),", since ",e.jsx("code",{children:">"})," does not work on BigDecimal) and print ",e.jsx("code",{children:"Costliest: "})," and that item. With the same four lines as before, it prints ",e.jsx("code",{children:"Costliest: NOTEBOOK"}),"."]}),starter:W,solution:y.replace(T,F),hints:["int big = 0;  then  for (int i = 1; i < costs.size(); i++) {","if (costs.get(i).compareTo(costs.get(big)) > 0) {  big = i;  }",'System.out.println("Costliest: " + items.get(big));'],tests:[{inputs:["pen 2 12.50","notebook 3 45.25","eraser 1 5","done"],expect:v.replace("Items: 3",`Costliest: NOTEBOOK
Items: 3`)},{inputs:["pen 10 12.50","bag 1 99.99","done"],expect:`Item (or done): pen 10 12.50
Item (or done): bag 1 99.99
Item (or done): done
PEN: 125.00
BAG: 99.99
Costliest: PEN
Items: 2
Total: 224.99
Pay (rounded): 225`,hidden:!0,why:"Compare the line costs (price times quantity), not the prices."}],requires:[{re:/compareTo\s*\(/,msg:"Compare BigDecimals with compareTo."}]}},B=$,H=[{label:"The Mission",kicker:"CAPSTONE",title:"A bill from plain text",blocks:[e.jsxs(u,{children:["A stationery shop types each line of an order as plain text: the item, how many, and the price of one. The program must read lines until ",e.jsx("code",{children:"done"}),", cost each line exactly, and print the bill. Here is a run, and everything it needs:"]}),e.jsx(R,{}),e.jsx(g,{children:"No new Java in this lesson: every line uses a tool from Lessons TK.1 to TK.5 (and Scanner from 7.0)."})]},{label:"Build in Steps",kicker:"ONE IDEA AT A TIME",title:"Cut one line, then many, then the bill",blocks:[e.jsx(u,{children:"Big programs are built in small, tested steps. Each step adds one idea to the one before:"}),e.jsx(M,{}),e.jsxs(k,{color:t.purple,icon:"💡",children:["Why two lists? ",e.jsx("code",{children:"items"})," holds Strings and ",e.jsx("code",{children:"costs"})," holds BigDecimals, and index i of both belongs to the same line of the bill. (Module 8 onwards gives a neater way: one list of objects that each hold a name and a cost.)"]}),e.jsx(g,{children:"Cut text with indexOf and substring, turn the pieces into numbers, keep the money in BigDecimal, keep the lines in lists."})]},{label:"Play It",kicker:"TRY IT",title:"Run the shop",blocks:[e.jsx(u,{children:"This is the finished program, running in the page. Type order lines and press Enter; the bill is worked out as if you had typed done:"}),e.jsx(P,{}),e.jsx(k,{color:t.red,icon:"🧪",children:'"pen two 5" crashes with a NumberFormatException, and a line with no spaces crashes in substring. Lesson 10.4 (try and catch) lets the shop say "please type it again" instead.'}),e.jsx(g,{children:"Text from users is messy. trim, equalsIgnoreCase and careful cutting make the program forgiving."})]},{label:"Code It",kicker:"HANDS ON",title:"Type the shop, then upgrade it",blocks:[e.jsx(u,{children:"Type the full program: the key lines are blank. Then add the costliest line of the bill."}),B.shopTyped,B.costlyMake,e.jsx(g,{children:"Toolkit complete: wrappers, Strings, Math, BigDecimal and ArrayList. These are the tools the lab programs use (Experiments 1 and 3), and Module 8 starts building classes of your own."})]}],U=[{q:`line is "pen 2 12.50". What is line.substring(0, line.indexOf(' '))?`,options:['"pen "','"pen"','"2"','"pen 2"'],answer:1,explain:`indexOf(' ') is 3; substring(0, 3) is indexes 0 to 2: "pen".`},{q:"Why is the price a BigDecimal and not a double?",options:["BigDecimal is faster","To keep money exact: no 0.30000000000000004","double can't hold 12.50","Scanner needs it"],answer:1,explain:"Lesson TK.4: decimals in a double are often slightly off; money must be exact."},{q:"Why are the items kept in an ArrayList, not an array?",options:["Arrays can't hold Strings","Nobody knows in advance how many lines will be typed","ArrayList is required by Scanner","To sort them"],answer:1,explain:"An array's size is fixed when made; the list grows with each line."},{q:"Which comparison finds a bigger BigDecimal cost?",options:["a > b","a.compareTo(b) > 0","a.equals(b)","a - b > 0"],answer:1,explain:"Operators don't work on objects. compareTo gives 1, 0 or -1."}];function J(n){return e.jsx(C,{...n,unitId:"UnitTK_6",crumb:"TOOLKIT › LESSON TK.6",title:"Capstone: The Stationery Shop Bill",sections:H,quiz:U,next:{title:"Module 8: Building Classes",text:"Toolkit complete. Next you stop only using Java's classes and start building your own: methods, constructors and private fields."}})}export{$ as EXERCISES,J as default};
