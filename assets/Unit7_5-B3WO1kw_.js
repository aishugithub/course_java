import{j as e,r as x}from"./index-CJ5dGbK8.js";import{L as z,P as j,K as S,N as L,b as C}from"./Lesson-M89d79qb.js";import{T as t,C as y,M as A,t as D}from"./ResumeLater-fA0T0n1a.js";import"./programs-NDsUhX6-.js";const p=(n,c=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?c:t.border}`,background:n?c:t.card,color:n?"#fff":t.slate}),E=n=>({width:46,height:40,display:"flex",alignItems:"center",justifyContent:"center",border:`2px solid ${n||t.border}`,background:n?D(n,"1C"):t.card,borderRadius:8,fontFamily:y,fontWeight:700,fontSize:15,transition:"all .2s"}),w=({m:n,name:c,col:l=()=>null,show:m=()=>!0})=>e.jsxs("div",{children:[e.jsx("div",{style:{fontFamily:A,fontSize:11,color:t.bronze,marginBottom:4},children:c}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:5},children:n.map((u,h)=>e.jsx("div",{style:{display:"flex",gap:5},children:u.map((g,r)=>e.jsx("div",{style:E(l(h,r)),children:m(h,r)?g:""},r))},h))})]}),v=[[3,8,1],[6,2,9]],f=[[5,4,7],[2,6,3]];function F(){const[n,c]=x.useState("+"),[l,m]=x.useState(0),u=6,h=l>=u,g=Math.min(l,u-1),r=Math.floor(g/3),d=g%3,a=v.map((o,i)=>o.map((k,M)=>n==="+"?k+f[i][M]:k-f[i][M])),s=(o,i)=>!h&&o===r&&i===d?t.amber:null;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("button",{onClick:()=>{c("+"),m(0)},style:p(n==="+",t.green),children:"Addition"}),e.jsx("button",{onClick:()=>{c("-"),m(0)},style:p(n==="-",t.red),children:"Subtraction"})]}),e.jsxs("div",{style:{display:"flex",gap:14,alignItems:"center",flexWrap:"wrap"},children:[e.jsx(w,{m:v,name:"a",col:s}),e.jsx("div",{style:{fontSize:26,fontWeight:700,color:t.slate},children:n}),e.jsx(w,{m:f,name:"b",col:s}),e.jsx("div",{style:{fontSize:26,fontWeight:700,color:t.slate},children:"="}),e.jsx(w,{m:a,name:"sum",col:(o,i)=>s(o,i)?t.amber:o*3+i<l?t.green:null,show:(o,i)=>o*3+i<l||!h&&o===r&&i===d})]}),e.jsx("div",{style:{fontFamily:y,fontSize:14,margin:"10px 0",minHeight:22},children:h?e.jsx("span",{style:{color:t.green},children:"All 6 cells done: 2 rows × 3 columns, one line of arithmetic each."}):e.jsxs(e.Fragment,{children:["sum[",r,"][",d,"] = a[",r,"][",d,"] ",n," b[",r,"][",d,"] = ",v[r][d]," ",n," ",f[r][d]," = ",e.jsx("strong",{children:a[r][d]})]})}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>m(Math.min(u,l+1)),style:C(h?t.muted:t.navy,"#fff",h),disabled:h,children:"Next cell ▶"}),e.jsx("button",{onClick:()=>m(0),style:C(t.card,t.navy),children:"Reset"})]})]})}function I(){const[n,c]=x.useState(!0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>c(!0),style:p(n,t.green),children:"2×3 + 2×3"}),e.jsx("button",{onClick:()=>c(!1),style:p(!n,t.red),children:"2×3 + 3×2"})]}),e.jsx("div",{style:{fontSize:14,color:n?t.green:t.red,lineHeight:1.6},children:n?"Same rows, same columns: every cell has a partner. ✓":e.jsxs(e.Fragment,{children:["No partner for a[0][2]: b's row 0 has only 2 boxes. Java stops with ",e.jsx("code",{children:"ArrayIndexOutOfBoundsException: Index 2 out of bounds for length 2"}),". Check ",e.jsx("code",{children:"a.length == b.length && a[0].length == b[0].length"})," first."]})})]})}function q(){const[n,c]=x.useState(3),[l,m]=x.useState("main"),u=Array.from({length:n},(a,s)=>Array.from({length:n},(o,i)=>(s*7+i*3)%9+1)),r=l==="main"?(a,s)=>a===s:(a,s)=>a+s===n-1,d=[];return u.forEach((a,s)=>a.forEach((o,i)=>{r(s,i)&&d.push(o)})),e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:10},children:[e.jsx("button",{onClick:()=>m("main"),style:p(l==="main",t.blue),children:"Main diagonal ↘"}),e.jsx("button",{onClick:()=>m("other"),style:p(l==="other",t.purple),children:"Secondary diagonal ↙"}),e.jsxs("label",{style:{fontSize:14,color:t.slate,marginLeft:8},children:["n = ",e.jsx("strong",{children:n}),e.jsx("input",{type:"range",min:2,max:6,value:n,onChange:a=>c(+a.target.value),style:{width:120,marginLeft:6,accentColor:t.blue,verticalAlign:"middle"}})]})]}),e.jsxs("div",{style:{display:"flex",gap:18,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:5},children:u.map((a,s)=>e.jsx("div",{style:{display:"flex",gap:5},children:a.map((o,i)=>e.jsxs("div",{style:{...E(r(s,i)?l==="main"?t.blue:t.purple:null),flexDirection:"column",height:46},children:[o,e.jsxs("span",{style:{fontSize:9,fontFamily:A,color:t.muted,fontWeight:400},children:[s,",",i]})]},i))},s))}),e.jsxs("div",{style:{flex:"1 1 220px"},children:[e.jsxs("div",{style:{fontFamily:y,fontSize:15,marginBottom:6},children:["if (",l==="main"?"r == c":"r + c == n - 1",")"]}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginBottom:6},children:l==="main"?"Row number equals column number: (0,0), (1,1), (2,2)…":`Row + column is always ${n-1}: (0,${n-1}), (1,${n-2})… So the column is n - 1 - r.`}),e.jsxs("div",{style:{fontFamily:y,fontSize:15},children:["sum = ",d.join(" + ")," = ",e.jsx("strong",{children:d.reduce((a,s)=>a+s,0)})]}),e.jsxs("div",{style:{fontSize:13,color:t.muted,marginTop:6},children:["Only ",n," of the ",n*n," cells. One loop is enough: ",e.jsx("code",{children:"m[i][i]"})," or ",e.jsx("code",{children:"m[i][n - 1 - i]"}),"."]})]})]})]})}const O=`public class Main {
    public static void main(String[] args) {
        int[][] a = {{1, 2}, {3, 4}};
        int[][] b = {{5, 6}, {7, 8}};
        int[][] sum = new int[2][2];
        for (int r = 0; r < a.length; r++) {
            for (int c = 0; c < a[r].length; c++) {
                sum[r][c] = a[r][c] + b[r][c];
                System.out.print(sum[r][c] + " ");
            }
            System.out.println();
        }
    }
}`,W=`public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {2, 7, 1},
            {9, 4, 6},
            {3, 8, 5}
        };
        int n = m.length;
        for (int i = 0; i < n; i++) {
            System.out.println(m[i][i] + " " + m[i][n - 1 - i]);
        }
    }
}`,T={add:{id:"add",kind:"type",title:"Matrix addition",task:e.jsxs(e.Fragment,{children:["The question-bank program. Type it and run. Then change ",e.jsx("code",{children:"+"})," to ",e.jsx("code",{children:"-"}),": subtraction is the same program."]}),show:O,typeLines:[1,5,8],solution:O,hints:["int[][] sum = new int[2][2]; makes the result grid.","sum[r][c] = a[r][c] + b[r][c]; inside both loops."],tests:[{expect:`6 8
10 12`}],requires:[{re:/a\s*\[\s*r\s*\]\s*\[\s*c\s*\]\s*\+\s*b\s*\[\s*r\s*\]\s*\[\s*c\s*\]/,msg:"Add matching cells: a[r][c] + b[r][c]."}]},sub:{id:"sub",kind:"make",title:"Make: matrix subtraction",task:e.jsxs(e.Fragment,{children:["Subtract ",e.jsx("code",{children:"b"})," from ",e.jsx("code",{children:"a"})," (both 2×3). Make the result grid with ",e.jsx("code",{children:"new int[a.length][a[0].length]"}),", fill it, and print it row by row. Expected: ",e.jsx("code",{children:"8 6 4"})," then ",e.jsx("code",{children:"2 0 -2"}),"."]}),starter:`public class Main {
    public static void main(String[] args) {
        int[][] a = {{9, 8, 7}, {6, 5, 4}};
        int[][] b = {{1, 2, 3}, {4, 5, 6}};
        // make diff, fill it, print it
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int[][] a = {{9, 8, 7}, {6, 5, 4}};
        int[][] b = {{1, 2, 3}, {4, 5, 6}};
        int[][] diff = new int[a.length][a[0].length];
        for (int r = 0; r < a.length; r++) {
            for (int c = 0; c < a[r].length; c++) {
                diff[r][c] = a[r][c] - b[r][c];
                System.out.print(diff[r][c] + " ");
            }
            System.out.println();
        }
    }
}`,hints:["int[][] diff = new int[a.length][a[0].length];","diff[r][c] = a[r][c] - b[r][c];","print each cell with a space; println after each row."],tests:[{expect:`8 6 4
2 0 -2`}],requires:[{re:/new\s+int\s*\[\s*a\.length\s*\]\s*\[\s*a\s*\[\s*0\s*\]\.length\s*\]/,msg:"Size the result with new int[a.length][a[0].length]."},{re:/-\s*b\s*\[/,msg:"Subtract the matching cell of b."}],forbids:[{re:/"8 6/,msg:"Let the loops print the result."}]},pred:{id:"pred",kind:"predict",title:"Predict: both diagonals at once",task:e.jsx(e.Fragment,{children:"Each line prints one cell from the main diagonal and one from the secondary diagonal, same row."}),code:W,solution:`2 1
4 4
5 3`,hints:["i = 0: m[0][0] and m[0][2].","i = 1: m[1][1] and m[1][1]: the centre sits on both diagonals."]},fixDiag:{id:"fixDiag",kind:"fix",title:"Bug: diagonal sums",task:e.jsxs(e.Fragment,{children:["It should print ",e.jsx("code",{children:"Main: 11"})," and ",e.jsx("code",{children:"Other: 8"}),". javac stops first; then the secondary sum is wrong."]}),starter:`public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {2, 7, 1},
            {9, 4, 6},
            {3, 8, 5}
        };
        int n = m.length;
        int main = 0, other = 0;
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                if (r = c) {
                    main += m[r][c];
                }
                if (r + c == n) {
                    other += m[r][c];
                }
            }
        }
        System.out.println("Main: " + main);
        System.out.println("Other: " + other);
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {2, 7, 1},
            {9, 4, 6},
            {3, 8, 5}
        };
        int n = m.length;
        int main = 0, other = 0;
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                if (r == c) {
                    main += m[r][c];
                }
                if (r + c == n - 1) {
                    other += m[r][c];
                }
            }
        }
        System.out.println("Main: " + main);
        System.out.println("Other: " + other);
    }
}`,hints:["incompatible types: int cannot be converted to boolean. = assigns; == compares (Lesson 5.3).","With n = 3, the secondary cells are (0,2), (1,1), (2,0): r + c is 2, which is n - 1."],tests:[{expect:`Main: 11
Other: 8`}],forbids:[{re:/"Main: 11"|"Other: 8"/,msg:"Let the loops add up the sums."}]}},b=T,B=[{label:"Add & Subtract",kicker:"CELL BY CELL",title:"Partners in the same seat",blocks:[e.jsx(j,{children:"Two matrices of the same size add up cell by cell: the cell at row r, column c in one plus the cell at the same place in the other. The nested walk from Lesson 7.4 does it:"}),e.jsx(F,{}),e.jsx(I,{}),e.jsxs(S,{children:[e.jsx("code",{children:"sum[r][c] = a[r][c] + b[r][c];"})," inside the two loops. Subtraction changes only the ",e.jsx("code",{children:"+"}),". Both grids must have the ",e.jsx("strong",{children:"same rows and columns"}),"."]})]},{label:"Diagonals",kicker:"SQUARE MATRICES",title:"r == c and r + c == n − 1",blocks:[e.jsx(j,{children:"A square matrix has two diagonals. Switch between them, change the size, and read the rule off the little (row, col) labels:"}),e.jsx(q,{}),e.jsxs(L,{color:t.purple,icon:"💡",children:["Exam favourite: when n is odd, the centre cell is on ",e.jsx("strong",{children:"both"})," diagonals. If a question asks for the sum of both diagonals together, count it only once."]}),e.jsxs(S,{children:["Main diagonal: ",e.jsx("code",{children:"m[i][i]"}),". Secondary: ",e.jsx("code",{children:"m[i][n - 1 - i]"}),". One loop of n rounds, no need to visit all n × n cells."]})]},{label:"Code It",kicker:"HANDS ON",title:"The QB matrix programs",blocks:[e.jsx(j,{children:"Addition, subtraction and the diagonal sums."}),b.add,b.sub,b.pred,b.fixDiag,e.jsx(S,{children:"You now have every array tool. The capstone uses them all at once: a class marks register in Lesson 7.6."})]}],N=[{q:"When can two matrices be added?",options:["Always","When they have the same number of rows and columns","Only when they are square","When the first has more rows"],answer:1,explain:"Every cell needs a partner at the same [r][c], so the shapes must match."},{q:"In a 4×4 matrix, which cell is NOT on the secondary diagonal?",options:["m[0][3]","m[1][2]","m[2][2]","m[3][0]"],answer:2,explain:"Secondary cells have r + c == 3. For m[2][2], 2 + 2 = 4. It's on the main diagonal."},{q:"Which expression gives the main-diagonal cell of row i?",options:["m[i][0]","m[i][i]","m[0][i]","m[i][n - i]"],answer:1,explain:"On the main diagonal the row and column numbers are equal."},{q:"if (r = c) in Java gives…",options:["A compile error: int cannot be converted to boolean","true when r equals c","Always true","A run-time exception"],answer:0,explain:"= assigns an int; an if needs a boolean. In C this compiles and silently misbehaves; Java refuses it."}];function U(n){return e.jsx(z,{...n,unitId:"Unit7_5",crumb:"MODULE 7 › LESSON 7.5",title:"Matrix Programs: Add, Subtract, Diagonals",sections:B,quiz:N,next:{title:"Lesson 7.6 — Capstone: The Marks Register",text:"Four students, three subjects, one 2-D array: totals, averages, the topper and each subject's best score."}})}export{T as EXERCISES,U as default};
