import{j as e,r as b}from"./index-CQy8KTPz.js";import{L as M,P as x,K as u,N as z,b as S}from"./Lesson-COM6lV-z.js";import{T as t,M as p,t as y,C as m}from"./ResumeLater-DbvznJMR.js";import"./programs-BTxbqVPe.js";const k=(n,o=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?o:t.border}`,background:n?o:t.card,color:n?"#fff":t.slate}),w=(n,o)=>({width:o?54:46,height:o?46:40,display:"flex",alignItems:"center",justifyContent:"center",border:`2px solid ${n||t.border}`,background:n?y(n,"1C"):t.card,borderRadius:8,fontFamily:m,fontWeight:700,fontSize:15,transition:"all .2s"}),R=[["Anu","Ravi","Meera","Kabir"],["Zoya","Dev","Isha","Arjun"],["Neel","Tara","Om","Riya"]];function T(){const[n,o]=b.useState([1,2]),[r,s]=n;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"inline-block",padding:"4px 16px",background:t.deep,borderRadius:6,fontFamily:p,fontSize:11,color:t.bronze,marginBottom:8,marginLeft:46},children:"BOARD"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"40px repeat(4, minmax(56px, 80px))",gap:6,alignItems:"center"},children:[e.jsx("div",{}),[0,1,2,3].map(i=>e.jsxs("div",{style:{fontFamily:p,fontSize:11,textAlign:"center",color:i===s?t.blue:t.muted},children:["col ",i]},i)),R.map((i,l)=>[e.jsxs("div",{style:{fontFamily:p,fontSize:11,color:l===r?t.teal:t.muted},children:["row ",l]},"r"+l),...i.map((d,a)=>{const c=l===r&&a===s,h=l===r||a===s;return e.jsx("div",{onClick:()=>o([l,a]),style:{cursor:"pointer",textAlign:"center",padding:"8px 4px",borderRadius:8,fontSize:13.5,fontWeight:c?700:500,border:`2px solid ${c?t.amber:h?y(t.blue,"55"):t.border}`,background:c?y(t.amber,"28"):h?y(t.blue,"08"):t.card},children:d},d)})])]}),e.jsxs("div",{style:{fontFamily:m,fontSize:17,marginTop:10},children:["seat[",e.jsx("span",{style:{color:t.teal},children:r}),"][",e.jsx("span",{style:{color:t.blue},children:s}),'] → "',R[r][s],'"']}),e.jsxs("div",{style:{fontSize:13.5,color:t.slate},children:["Row first, then column. Row ",r," is the ",["first","second","third"][r]," bench from the board; column ",s," is seat ",s+1," from the left."]})]})}function C(){const[n,o]=b.useState(!1),r=n?[[1,2],[3,4,5,6],[7]]:[[1,2,3],[4,5,6],[7,8,9]];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>o(!1),style:{...k(!n,t.blue),fontFamily:m},children:"int[][] m = new int[3][3];"}),e.jsx("button",{onClick:()=>o(!0),style:{...k(n,t.purple),fontFamily:m},children:"jagged: rows of 2, 4, 1"})]}),e.jsxs("div",{style:{display:"flex",gap:14,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("div",{style:{border:`2px solid ${t.teal}`,borderRadius:8,padding:"6px 10px",fontFamily:m,fontWeight:700},children:"m ──→"}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:r.map((s,i)=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsxs("div",{style:{...w(t.teal),width:70,fontSize:12.5},children:["m[",i,"] ─→"]}),s.map((l,d)=>e.jsx("div",{style:w(n?t.purple:t.blue),children:l},d)),e.jsxs("span",{style:{fontFamily:p,fontSize:11,color:t.muted},children:["m[",i,"].length = ",s.length]})]},i))})]}),e.jsxs("div",{style:{fontSize:13.5,color:t.slate,marginTop:8},children:[e.jsx("code",{children:"m.length"})," = ",r.length," (how many rows). ",n?e.jsxs(e.Fragment,{children:["Each row is its own array, so rows can have different lengths. Made with ",e.jsx("code",{children:"new int[3][]"}),", then ",e.jsx("code",{children:"m[0] = new int[2];"})," and so on."]}):e.jsxs(e.Fragment,{children:["Each ",e.jsx("code",{children:"m[r]"})," is a whole 1-D array; ",e.jsx("code",{children:"m[0].length"})," = 3 (columns)."]})]})]})}const g=[[1,2,3],[4,5,6]];function D(){const[n,o]=b.useState(0),r=g.length*g[0].length,s=n>=r,i=Math.floor(Math.min(n,r-1)/3),l=Math.min(n,r-1)%3,d=[];for(let a=0;a<n;a++){const c=Math.floor(a/3),h=a%3;d[c]=(d[c]||"")+g[c][h]+" "}return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{className:"fh-two",children:[e.jsxs("div",{children:[e.jsx("pre",{style:{fontFamily:m,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:0},children:`for (int r = 0; r < m.length; r++) {        // hour hand
    for (int c = 0; c < m[r].length; c++) { // minute hand
        System.out.print(m[r][c] + " ");
    }
    System.out.println();                   // new line per row
}`}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:10,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>o(Math.min(r,n+1)),style:S(s?t.muted:t.navy,"#fff",s),disabled:s,children:"Next step ▶"}),e.jsx("button",{onClick:()=>o(0),style:S(t.card,t.navy),children:"Reset"}),e.jsx("span",{style:{fontFamily:m,fontSize:14},children:s?"done":e.jsxs(e.Fragment,{children:["r = ",e.jsx("strong",{style:{color:t.teal},children:i}),", c = ",e.jsx("strong",{style:{color:t.blue},children:l})]})})]})]}),e.jsxs("div",{children:[e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:g.map((a,c)=>e.jsx("div",{style:{display:"flex",gap:6},children:a.map((h,j)=>{const v=c*3+j;return e.jsx("div",{style:w(!s&&v===n?t.amber:v<n?t.green:null,!0),children:h},j)})},c))}),e.jsx("div",{style:{fontFamily:p,fontSize:10.5,color:t.bronze,marginTop:10},children:"OUTPUT"}),e.jsx("pre",{style:{fontFamily:m,fontSize:14,background:t.termBg,color:t.termText,borderRadius:8,padding:"8px 12px",minHeight:48,margin:0},children:d.join(`
`)})]})]}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginTop:6},children:"Like a clock: the minute hand (c) does a full round for every single tick of the hour hand (r)."})]})}const F=`public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        for (int r = 0; r < m.length; r++) {
            for (int c = 0; c < m[r].length; c++) {
                System.out.print(m[r][c] + " ");
            }
            System.out.println();
        }
    }
}`,E=`public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {10, 20, 30},
            {40, 50, 60}
        };
        System.out.println(m.length);
        System.out.println(m[0].length);
        System.out.println(m[1][2]);
        m[0][1] = m[1][0] + 1;
        System.out.println(m[0][1]);
    }
}`,L={grid:{id:"grid",kind:"type",title:"Print a matrix",task:e.jsxs(e.Fragment,{children:["Type it and run. Then add a row ",e.jsxs("code",{children:["{","10, 11, 12","}"]}),": the loops adjust by themselves because they use ",e.jsx("code",{children:"m.length"}),"."]}),show:F,typeLines:[3,8,9,10,12],solution:F,hints:["Each row is {…} inside the outer {…}, separated by commas.","print (no ln) inside the inner loop; println after it."],tests:[{expect:`1 2 3
4 5 6
7 8 9`}],requires:[{re:/int\s*\[\]\s*\[\]\s*m/,msg:"Declare m as int[][]."},{re:/m\.length/,msg:"Loop rows up to m.length."}]},pred:{id:"pred",kind:"predict",title:"Predict: rows, columns, cells",task:e.jsx(e.Fragment,{children:"Four lines. Row first, then column, and count from 0."}),code:E,solution:`2
3
60
41`,hints:["m.length counts rows; m[0].length counts the boxes in row 0.","m[1][2] is row 1 (second row), column 2 (third box).","m[1][0] is 40."]},fixRows:{id:"fixRows",kind:"fix",title:"Bug: row totals",task:e.jsxs(e.Fragment,{children:["It should print ",e.jsx("code",{children:"Row 1: 10"})," and ",e.jsx("code",{children:"Row 2: 26"}),". It crashes first; after that, row 2's total is too big."]}),starter:`public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3, 4},
            {5, 6, 7, 8}
        };
        int sum = 0;
        for (int r = 0; r < m[0].length; r++) {
            for (int c = 0; c < m[r].length; c++) {
                sum += m[r][c];
            }
            System.out.println("Row " + (r + 1) + ": " + sum);
        }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3, 4},
            {5, 6, 7, 8}
        };
        for (int r = 0; r < m.length; r++) {
            int sum = 0;
            for (int c = 0; c < m[r].length; c++) {
                sum += m[r][c];
            }
            System.out.println("Row " + (r + 1) + ": " + sum);
        }
    }
}`,hints:["Index 2 out of bounds for length 2: there are only 2 rows. The row loop needs m.length, not m[0].length (that's 4 columns).","Row 2 prints 36 = 10 + 26: sum never went back to 0. Move int sum = 0; inside the row loop."],tests:[{expect:`Row 1: 10
Row 2: 26`}],forbids:[{re:/"Row 1: 10"|26/,msg:"Let the loops add up the totals."}]},maxCell:{id:"maxCell",kind:"make",title:"Make: the hottest cell",task:e.jsxs(e.Fragment,{children:["Daily sales grid (3 shops × 3 days): ",e.jsxs("code",{children:["{","{","12, 45, 7","}",", ","{","33, 9, 61","}",", ","{","28, 50, 14","}","}"]}),". Find the largest and where it is. Print ",e.jsx("code",{children:"Largest: 61 at row 2, column 3"})," (counting from 1 for people)."]}),starter:`public class Main {
    public static void main(String[] args) {
        int[][] s = {
            {12, 45, 7},
            {33, 9, 61},
            {28, 50, 14}
        };
        int max = s[0][0];
        int row = 0, col = 0;
        // nested loops
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int[][] s = {
            {12, 45, 7},
            {33, 9, 61},
            {28, 50, 14}
        };
        int max = s[0][0];
        int row = 0, col = 0;
        for (int r = 0; r < s.length; r++) {
            for (int c = 0; c < s[r].length; c++) {
                if (s[r][c] > max) {
                    max = s[r][c];
                    row = r;
                    col = c;
                }
            }
        }
        System.out.println("Largest: " + max + " at row " + (row + 1) + ", column " + (col + 1));
    }
}`,hints:["Same as Lesson 7.2's best over, with two indexes instead of one.","if (s[r][c] > max) { max = s[r][c]; row = r; col = c; }","Print row + 1 and col + 1, each in brackets."],tests:[{expect:"Largest: 61 at row 2, column 3"}],requires:[{re:/s\.length/,msg:"Loop rows up to s.length."},{re:/s\s*\[\s*r\s*\]\s*\.length/,msg:"Loop columns up to s[r].length."}],forbids:[{re:/"Largest: 61|row 2|column 3"/,msg:"Print the variables, not typed numbers."}]}},f=L,I=[{label:"Rows & Columns",kicker:"THE NEED",title:"A seating chart in one variable",blocks:[e.jsxs(x,{children:["A 1-D array is one bench. A classroom has several benches: rows ",e.jsx("em",{children:"and"})," columns. Two indexes find any seat. Click around:"]}),e.jsx(T,{}),e.jsxs(u,{children:["A 2-D array is a grid: ",e.jsx("code",{children:"m[row][col]"}),". ",e.jsx("strong",{children:"Row first, column second"}),", both counted from 0."]})]},{label:"Array of Arrays",kicker:"IN MEMORY",title:"Each row is its own array",blocks:[e.jsxs(x,{children:["Java doesn't really have a grid. It has an ",e.jsx("strong",{children:"array whose boxes hold arrows to other arrays"}),", one per row:"]}),e.jsx(C,{}),e.jsxs(z,{color:t.orange,icon:"🔁",children:["C vs Java: a C 2-D array is one solid block of memory, every row the same length, and C won't stop you reading ",e.jsx("code",{children:"m[0][5]"})," in a 3-column grid (you just get row 1's data). Java's rows are separate arrays, can differ in length (jagged), and every index is checked."]}),e.jsxs(u,{children:[e.jsx("code",{children:"m.length"})," = number of rows; ",e.jsx("code",{children:"m[r].length"})," = boxes in row r. Use ",e.jsx("code",{children:"m[r].length"})," in the inner loop and jagged arrays work too."]})]},{label:"Nested Walk",kicker:"TWO LOOPS",title:"Row by row, cell by cell",blocks:[e.jsx(x,{children:"From Lesson 6.3's loops: put one loop inside another. Step through and watch the output build line by line:"}),e.jsx(D,{}),e.jsxs(u,{children:["Outer loop = rows, inner loop = columns. ",e.jsx("code",{children:"print"})," inside the inner loop, ",e.jsx("code",{children:"println"})," after it ends each row."]})]},{label:"Code It",kicker:"HANDS ON",title:"Grids in code",blocks:[e.jsx(x,{children:"Four programs, all with the same two loops."}),f.grid,f.pred,f.fixRows,f.maxCell,e.jsx(u,{children:"Two grids of the same size can be added cell by cell. Matrix addition, subtraction and the diagonals are next, in Lesson 7.5."})]}],A=[{q:"int[][] m = new int[3][4]; How many rows and columns?",options:["3 rows, 4 columns","4 rows, 3 columns","12 rows","3 rows, 3 columns"],answer:0,explain:"The first size is rows, the second is columns: 3 × 4 = 12 boxes."},{q:"For the same m, what is m[0].length?",options:["3","4","12","0"],answer:1,explain:"m[0] is row 0, a 1-D array of 4 boxes."},{q:"Which is the last valid cell of new int[3][4]?",options:["m[3][4]","m[2][3]","m[4][3]","m[3][3]"],answer:1,explain:"Rows 0–2, columns 0–3."},{q:"What makes a jagged array possible in Java?",options:["Each row is a separate array, so each can have its own length","The JVM pads short rows","Only String arrays can be jagged","It isn't possible"],answer:0,explain:"A 2-D array is an array of row arrays; each row can be created with a different size."}];function q(n){return e.jsx(M,{...n,unitId:"Unit7_4",crumb:"MODULE 7 › LESSON 7.4",title:"Rows and Columns: 2-D Arrays",sections:I,quiz:A,next:{title:"Lesson 7.5 — Matrix Programs",text:"Add and subtract two matrices cell by cell, then walk the two diagonals: the QB's 2-D programs."}})}export{L as EXERCISES,q as default};
