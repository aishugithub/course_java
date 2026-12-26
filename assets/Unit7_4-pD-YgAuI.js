import{j as e,r as b}from"./index-BbVPAbyE.js";import{L as A,P as u,K as w,N as C,C as I,b as k}from"./Lesson-oks5YP7e.js";import{T as t,M as x,t as j,C as d}from"./CodeExercise-BXF8UIzw.js";import"./programs-DixL9Ug8.js";const v=(n,i=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?i:t.border}`,background:n?i:t.card,color:n?"#fff":t.slate}),S=(n,i)=>({width:i?54:46,height:i?46:40,display:"flex",alignItems:"center",justifyContent:"center",border:`2px solid ${n||t.border}`,background:n?j(n,"1C"):t.card,borderRadius:8,fontFamily:d,fontWeight:700,fontSize:15,transition:"all .2s"}),z=[["Anu","Ravi","Meera","Kabir"],["Zoya","Dev","Isha","Arjun"],["Neel","Tara","Om","Riya"]];function B(){const[n,i]=b.useState([1,2]),[s,r]=n;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"inline-block",padding:"4px 16px",background:t.deep,borderRadius:6,fontFamily:x,fontSize:11,color:t.bronze,marginBottom:8,marginLeft:46},children:"BOARD"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"40px repeat(4, minmax(56px, 80px))",gap:6,alignItems:"center"},children:[e.jsx("div",{}),[0,1,2,3].map(o=>e.jsxs("div",{style:{fontFamily:x,fontSize:11,textAlign:"center",color:o===r?t.blue:t.muted},children:["col ",o]},o)),z.map((o,a)=>[e.jsxs("div",{style:{fontFamily:x,fontSize:11,color:a===s?t.teal:t.muted},children:["row ",a]},"r"+a),...o.map((h,c)=>{const l=a===s&&c===r,p=a===s||c===r;return e.jsx("div",{onClick:()=>i([a,c]),style:{cursor:"pointer",textAlign:"center",padding:"8px 4px",borderRadius:8,fontSize:13.5,fontWeight:l?700:500,border:`2px solid ${l?t.amber:p?j(t.blue,"55"):t.border}`,background:l?j(t.amber,"28"):p?j(t.blue,"08"):t.card},children:h},h)})])]}),e.jsxs("div",{style:{fontFamily:d,fontSize:17,marginTop:10},children:["seat[",e.jsx("span",{style:{color:t.teal},children:s}),"][",e.jsx("span",{style:{color:t.blue},children:r}),'] → "',z[s][r],'"']}),e.jsxs("div",{style:{fontSize:13.5,color:t.slate},children:["Row first, then column. Row ",s," is the ",["first","second","third"][s]," bench from the board; column ",r," is seat ",r+1," from the left."]})]})}function q(){const[n,i]=b.useState(!1),s=n?[[1,2],[3,4,5,6],[7]]:[[1,2,3],[4,5,6],[7,8,9]];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>i(!1),style:{...v(!n,t.blue),fontFamily:d},children:"int[][] m = new int[3][3];"}),e.jsx("button",{onClick:()=>i(!0),style:{...v(n,t.purple),fontFamily:d},children:"jagged: rows of 2, 4, 1"})]}),e.jsxs("div",{style:{display:"flex",gap:14,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("div",{style:{border:`2px solid ${t.teal}`,borderRadius:8,padding:"6px 10px",fontFamily:d,fontWeight:700},children:"m ──→"}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:s.map((r,o)=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsxs("div",{style:{...S(t.teal),width:70,fontSize:12.5},children:["m[",o,"] ─→"]}),r.map((a,h)=>e.jsx("div",{style:S(n?t.purple:t.blue),children:a},h)),e.jsxs("span",{style:{fontFamily:x,fontSize:11,color:t.muted},children:["m[",o,"].length = ",r.length]})]},o))})]}),e.jsxs("div",{style:{fontSize:13.5,color:t.slate,marginTop:8},children:[e.jsx("code",{children:"m.length"})," = ",s.length," (how many rows). ",n?e.jsxs(e.Fragment,{children:["Each row is its own array, so rows can have different lengths. Made with ",e.jsx("code",{children:"new int[3][]"}),", then ",e.jsx("code",{children:"m[0] = new int[2];"})," and so on."]}):e.jsxs(e.Fragment,{children:["Each ",e.jsx("code",{children:"m[r]"})," is a whole 1-D array; ",e.jsx("code",{children:"m[0].length"})," = 3 (columns)."]})]})]})}const y=[[1,2,3],[4,5,6]];function N(){const[n,i]=b.useState(0),s=y.length*y[0].length,r=n>=s,o=Math.floor(Math.min(n,s-1)/3),a=Math.min(n,s-1)%3,h=[];for(let c=0;c<n;c++){const l=Math.floor(c/3),p=c%3;h[l]=(h[l]||"")+y[l][p]+" "}return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{className:"fh-two",children:[e.jsxs("div",{children:[e.jsx("pre",{style:{fontFamily:d,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:0},children:`for (int r = 0; r < m.length; r++) {        // hour hand
    for (int c = 0; c < m[r].length; c++) { // minute hand
        System.out.print(m[r][c] + " ");
    }
    System.out.println();                   // new line per row
}`}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:10,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>i(Math.min(s,n+1)),style:k(r?t.muted:t.navy,"#fff",r),disabled:r,children:"Next step ▶"}),e.jsx("button",{onClick:()=>i(0),style:k(t.card,t.navy),children:"Reset"}),e.jsx("span",{style:{fontFamily:d,fontSize:14},children:r?"done":e.jsxs(e.Fragment,{children:["r = ",e.jsx("strong",{style:{color:t.teal},children:o}),", c = ",e.jsx("strong",{style:{color:t.blue},children:a})]})})]})]}),e.jsxs("div",{children:[e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:y.map((c,l)=>e.jsx("div",{style:{display:"flex",gap:6},children:c.map((p,m)=>{const f=l*3+m;return e.jsx("div",{style:S(!r&&f===n?t.amber:f<n?t.green:null,!0),children:p},m)})},l))}),e.jsx("div",{style:{fontFamily:x,fontSize:10.5,color:t.bronze,marginTop:10},children:"OUTPUT"}),e.jsx("pre",{style:{fontFamily:d,fontSize:14,background:t.termBg,color:t.termText,borderRadius:8,padding:"8px 12px",minHeight:48,margin:0},children:h.join(`
`)})]})]}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginTop:6},children:"Like a clock: the minute hand (c) does a full round for every single tick of the hour hand (r)."})]})}const D=[[1,2,3],[4,5,6],[7,8,9]];function $(n){const i=[],s=[];e:for(let r=0;r<3;r++)for(let o=0;o<3;o++)if(i.push(`${r}${o}`),D[r][o]>4){if(s.push(`${r}${o}`),n)break e;break}return{visited:i,found:s}}function P(){const[n,i]=b.useState(!1),[s,r]=b.useState(99),{visited:o,found:a}=$(n),h=o.slice(0,s),c=a.filter(m=>h.includes(m)).map(m=>`${m[0]},${m[1]}`),l=s>=o.length,p=m=>{i(m),r(0)};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>p(!1),style:{...v(!n,t.red),fontFamily:d},children:"break;"}),e.jsx("button",{onClick:()=>p(!0),style:{...v(n,t.green),fontFamily:d},children:"break search;"})]}),e.jsxs("div",{className:"fh-two",children:[e.jsxs("div",{children:[e.jsx("pre",{style:{fontFamily:d,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:0},children:`${n?`search:
`:""}for (int r = 0; r < m.length; r++) {
    for (int c = 0; c < m[r].length; c++) {
        if (m[r][c] > 4) {
            System.out.println(r + "," + c);
            ${n?"break search;   // leave BOTH loops":"break;          // leaves the inner loop only"}
        }
    }
}`}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:10},children:[e.jsx("button",{onClick:()=>r(Math.min(o.length,s+1)),style:k(l?t.muted:t.navy,"#fff",l),disabled:l,children:"Next cell ▶"}),e.jsx("button",{onClick:()=>r(o.length),style:k(t.card,t.navy),children:"Run to the end"})]})]}),e.jsxs("div",{children:[e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:D.map((m,f)=>e.jsx("div",{style:{display:"flex",gap:6},children:m.map((E,T)=>{const F=`${f}${T}`,R=h.includes(F),O=R&&a.includes(F);return e.jsx("div",{style:S(O?t.amber:R?t.green:null,!0),children:E},T)})},f))}),e.jsx("div",{style:{fontFamily:x,fontSize:10.5,color:t.bronze,marginTop:10},children:"OUTPUT"}),e.jsx("pre",{style:{fontFamily:d,fontSize:14,background:t.termBg,color:t.termText,borderRadius:8,padding:"8px 12px",minHeight:48,margin:0},children:c.join(`
`)})]})]}),e.jsx("div",{style:{fontSize:13.5,color:l&&!n?t.red:t.slate,marginTop:6},children:l?n?"break search; jumped out of both loops at once: one answer, and row 2 is never even looked at.":"Two answers! break left only the inner loop, so the outer loop went on to row 2 and found 7 as well.":"Green: cells checked so far. Amber: a cell bigger than 4."})]})}const L=`public class Main {
    public static void main(String[] args) {
        int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        int target = 5;

        search:
        for (int r = 0; r < m.length; r++) {
            for (int c = 0; c < m[r].length; c++) {
                if (m[r][c] == target) {
                    System.out.println(r + "," + c);
                    break search;
                }
            }
        }
    }
}`,M=`public class Main {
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
}`,W=`public class Main {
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
}`,U={grid:{id:"grid",kind:"type",title:"Print a matrix",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," print a 3 x 3 matrix row by row, with nested loops. Once it runs, add a row ",e.jsxs("code",{children:["{","10, 11, 12","}"]}),": the loops adjust by themselves because they use ",e.jsx("code",{children:"m.length"}),"."]}),show:M,typeLines:[3,8,9,10,12],solution:M,hints:["Each row is {…} inside the outer {…}, separated by commas.","print (no ln) inside the inner loop; println after it."],tests:[{expect:`1 2 3
4 5 6
7 8 9`}],requires:[{re:/int\s*\[\]\s*\[\]\s*m/,msg:"Declare m as int[][]."},{re:/m\.length/,msg:"Loop rows up to m.length."}]},pred:{id:"pred",kind:"predict",title:"Predict: rows, columns, cells",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," for a 2 x 3 grid, what are the number of rows, the number of columns, one cell, and a cell after it is changed? Four lines. Row first, then column, and count from 0."]}),code:W,solution:`2
3
60
41`,hints:["m.length counts rows; m[0].length counts the boxes in row 0.","m[1][2] is row 1 (second row), column 2 (third box).","m[1][0] is 40."]},fixRows:{id:"fixRows",kind:"fix",title:"Bug: row totals",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," add up each row of a matrix and print the row totals. It should print ",e.jsx("code",{children:"Row 1: 10"})," and ",e.jsx("code",{children:"Row 2: 26"}),". It crashes first; after that, row 2's total is too big."]}),starter:`public class Main {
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
Row 2: 26`}],forbids:[{re:/"Row 1: 10"|26/,msg:"Let the loops add up the totals."}]},maxCell:{id:"maxCell",kind:"make",title:"Make: the hottest cell",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the largest value in a 2D array, and the row and column where it is. Daily sales grid (3 shops x 3 days): ",e.jsxs("code",{children:["{","{","12, 45, 7","}",", ","{","33, 9, 61","}",", ","{","28, 50, 14","}","}"]}),". Print ",e.jsx("code",{children:"Largest: 61 at row 2, column 3"})," (counting from 1 for people)."]}),starter:`public class Main {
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
}`,hints:["Same as Lesson 7.2's best over, with two indexes instead of one.","if (s[r][c] > max) { max = s[r][c]; row = r; col = c; }","Print row + 1 and col + 1, each in brackets."],tests:[{expect:"Largest: 61 at row 2, column 3"}],requires:[{re:/s\.length/,msg:"Loop rows up to s.length."},{re:/s\s*\[\s*r\s*\]\s*\.length/,msg:"Loop columns up to s[r].length."}],forbids:[{re:/"Largest: 61|row 2|column 3"/,msg:"Print the variables, not typed numbers."}]},findValue:{id:"findValue",kind:"type",title:"Find it, then stop",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find where the number ",e.jsx("code",{children:"5"})," is in a 3 x 3 grid and print its row and column (counting from 0), then stop searching at once. Once it runs, set ",e.jsx("code",{children:"target"})," to ",e.jsx("code",{children:"9"}),", then to ",e.jsx("code",{children:"10"}),": what prints when the number isn't there?"]}),show:L,typeLines:[6,7,11,16],solution:L,hints:["The label is a name and a colon on the line just before the outer for: search:","break search; (the label's name, no colon) leaves both loops."],tests:[{expect:"1,1"}],requires:[{re:/search\s*:\s*for\b/,msg:"Put the label search: right before the outer for loop."},{re:/break\s+search\s*;/,msg:"Leave both loops with break search;"}]},fixSeat:{id:"fixSeat",kind:"fix",title:"Bug: two first seats?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," in a small cinema hall (",e.jsx("code",{children:"1"})," = booked, ",e.jsx("code",{children:"0"})," = free), find the FIRST free seat, going row by row, and print it counting from 1. It should print only ",e.jsx("code",{children:"First free seat: row 2, seat 2"}),', but it prints two "first" seats. Make the search stop at the first one with a labelled break.']}),starter:`public class Main {
    public static void main(String[] args) {
        int[][] hall = {
            {1, 1, 1},
            {1, 0, 1},
            {0, 1, 0}
        };
        for (int r = 0; r < hall.length; r++) {
            for (int c = 0; c < hall[r].length; c++) {
                if (hall[r][c] == 0) {
                    System.out.println("First free seat: row " + (r + 1) + ", seat " + (c + 1));
                    break;
                }
            }
        }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        int[][] hall = {
            {1, 1, 1},
            {1, 0, 1},
            {0, 1, 0}
        };
        seats:
        for (int r = 0; r < hall.length; r++) {
            for (int c = 0; c < hall[r].length; c++) {
                if (hall[r][c] == 0) {
                    System.out.println("First free seat: row " + (r + 1) + ", seat " + (c + 1));
                    break seats;
                }
            }
        }
    }
}`,hints:["The plain break leaves only the inner (seat) loop; the row loop goes on to row 3.","Give the outer loop a name: a line like  seats:  just before it.","Change break; to break seats;"],tests:[{expect:"First free seat: row 2, seat 2"}],requires:[{re:/\b[A-Za-z_]\w*\s*:\s*for\b/,msg:"Put a label (a name and a colon) right before the outer for loop."},{re:/break\s+[A-Za-z_]\w*\s*;/,msg:"Use break with the label's name."}],forbids:[{re:/row 2, seat 2/,msg:"Let the loops find the seat; don't type the answer."}]}},g=U,H=[{label:"Rows & Columns",kicker:"THE NEED",title:"A seating chart in one variable",blocks:[e.jsxs(u,{children:["A 1-D array is one bench. A classroom has several benches: rows ",e.jsx("em",{children:"and"})," columns. Two indexes find any seat. Click around:"]}),e.jsx(B,{}),e.jsxs(w,{children:["A 2-D array is a grid: ",e.jsx("code",{children:"m[row][col]"}),". ",e.jsx("strong",{children:"Row first, column second"}),", both counted from 0."]})]},{label:"Array of Arrays",kicker:"IN MEMORY",title:"Each row is its own array",blocks:[e.jsxs(u,{children:["Java doesn't really have a grid. It has an ",e.jsx("strong",{children:"array whose boxes hold arrows to other arrays"}),", one per row:"]}),e.jsx(q,{}),e.jsxs(C,{color:t.orange,icon:"🔁",children:["C vs Java: a C 2-D array is one solid block of memory, every row the same length, and C won't stop you reading ",e.jsx("code",{children:"m[0][5]"})," in a 3-column grid (you just get row 1's data). Java's rows are separate arrays, can differ in length (jagged), and every index is checked."]}),e.jsxs(w,{children:[e.jsx("code",{children:"m.length"})," = number of rows; ",e.jsx("code",{children:"m[r].length"})," = boxes in row r. Use ",e.jsx("code",{children:"m[r].length"})," in the inner loop and jagged arrays work too."]})]},{label:"Nested Walk",kicker:"TWO LOOPS",title:"Row by row, cell by cell",blocks:[e.jsx(u,{children:"From Lesson 6.3's loops: put one loop inside another. Step through and watch the output build line by line:"}),e.jsx(N,{}),e.jsxs(w,{children:["Outer loop = rows, inner loop = columns. ",e.jsx("code",{children:"print"})," inside the inner loop, ",e.jsx("code",{children:"println"})," after it ends each row."]})]},{label:"Code It",kicker:"HANDS ON",title:"Grids in code",blocks:[e.jsx(u,{children:"Four programs, all with the same two loops."}),g.grid,g.pred,g.fixRows,g.maxCell]},{label:"Stop the Search",kicker:"LABELLED BREAK",title:"Found it: leave both loops",blocks:[e.jsxs(u,{children:["Lesson 6.5 showed that ",e.jsx("code",{children:"break"})," leaves the loop it is in. In a nested walk that is only the ",e.jsx("strong",{children:"inner"})," loop: the outer loop carries on with the next row. Find the first cell bigger than 4, both ways:"]}),e.jsx(P,{}),e.jsxs(u,{children:["A ",e.jsx("strong",{children:"label"})," is a name with a colon, written just before a loop. ",e.jsx("code",{children:"break label;"})," leaves that loop, however deep inside it you are. ",e.jsx("code",{children:"continue label;"})," skips straight to the next round of that loop."]}),e.jsx(I,{title:"break and continue with a label",code:`search:                              // the label names the OUTER loop
for (int r = 0; r < m.length; r++) {
    for (int c = 0; c < m[r].length; c++) {
        if (m[r][c] == target) {
            System.out.println(r + "," + c);
            break search;                // leave BOTH loops: the search is over
        }
    }
}

rows:
for (int r = 0; r < m.length; r++) {
    for (int c = 0; c < m[r].length; c++) {
        if (m[r][c] < 0) {
            continue rows;               // skip the rest of THIS row, go to the next row
        }
        System.out.print(m[r][c] + " ");
    }
}`}),e.jsxs(C,{color:t.orange,icon:"🔁",children:["C vs Java: C needs a ",e.jsx("code",{children:"goto"})," or a flag variable to get out of two loops. Java has no ",e.jsx("code",{children:"goto"}),"; a labelled ",e.jsx("code",{children:"break"})," does the job, and it can only jump OUT of a loop, never into the middle of code."]}),g.findValue,g.fixSeat,e.jsxs(w,{children:["Plain ",e.jsx("code",{children:"break"})," leaves one loop. ",e.jsx("code",{children:"break label;"})," leaves the loop with that label, and every loop inside it. Two grids of the same size can be added cell by cell: matrix addition, subtraction and the diagonals are next, in Lesson 7.5."]})]}],J=[{q:"int[][] m = new int[3][4]; How many rows and columns?",options:["3 rows, 4 columns","4 rows, 3 columns","12 rows","3 rows, 3 columns"],answer:0,explain:"The first size is rows, the second is columns: 3 × 4 = 12 boxes."},{q:"For the same m, what is m[0].length?",options:["3","4","12","0"],answer:1,explain:"m[0] is row 0, a 1-D array of 4 boxes."},{q:"Which is the last valid cell of new int[3][4]?",options:["m[3][4]","m[2][3]","m[4][3]","m[3][3]"],answer:1,explain:"Rows 0–2, columns 0–3."},{q:"Inside two nested loops, the inner loop runs break; when it finds a match. What happens next?",options:["Both loops stop","Only the inner loop stops; the outer loop goes on to its next round","The program ends","The inner loop starts again from 0"],answer:1,explain:"A plain break leaves only the loop it is in. To leave both, label the outer loop (search:) and write break search;"},{q:"What makes a jagged array possible in Java?",options:["Each row is a separate array, so each can have its own length","The JVM pads short rows","Only String arrays can be jagged","It isn't possible"],answer:0,explain:"A 2-D array is an array of row arrays; each row can be created with a different size."}];function Z(n){return e.jsx(A,{...n,unitId:"Unit7_4",crumb:"MODULE 7 › LESSON 7.4",title:"Rows and Columns: 2-D Arrays",sections:H,quiz:J,next:{title:"Lesson 7.5 — Matrix Programs",text:"Add and subtract two matrices cell by cell, then walk the two diagonals: the QB's 2-D programs."}})}export{U as EXERCISES,Z as default};
