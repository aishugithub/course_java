import{j as e,r as a}from"./index-muF8u6X1.js";import{L as T,P as h,K as y,N as k,b as c}from"./Lesson-PmfRnOP-.js";import{T as t,C as u,t as f,M as E}from"./CodeExercise-D0OuKm7k.js";import"./programs-BUd-P_wI.js";const I=(i,s=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${i?s:t.border}`,background:i?s:t.card,color:i?"#fff":t.slate}),v={fontFamily:u,fontVariantLigatures:"none",fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},L={fontFamily:E,fontSize:11,color:t.bronze,letterSpacing:1.2},p=i=>({flex:"1 1 200px",border:`2px solid ${i}`,borderRadius:12,padding:10,background:f(i,"08"),minHeight:96}),w={fontFamily:u,fontSize:13,whiteSpace:"pre-wrap",marginTop:6};function P(){const[i,s]=a.useState([]),[n,o]=a.useState([]),[r,l]=a.useState(!0),[x,d]=a.useState("The program is running. Add a mark or two."),F=()=>{const b=[91,78,85,66,94][i.length%5];s([...i,b]),d(`marks.add(${b}): it is in memory only.`)};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{disabled:!r,onClick:F,style:c(r?t.blue:t.borderStrong,"#fff"),children:"Add a mark"}),e.jsx("button",{disabled:!r,onClick:()=>{o(i),d("Written to marks.txt on the disk.")},style:c(r?t.green:t.borderStrong,"#fff"),children:"Save to file"}),e.jsx("button",{onClick:()=>{r?(s([]),l(!1),d("The program has ended. Its memory is gone; the disk is untouched.")):(l(!0),s(n),d(n.length?"Started again: it read the marks back from marks.txt.":"Started again: there is no file to read. Every mark is lost."))},style:c(t.navy,"#fff"),children:r?"End the program":"Start it again"})]}),e.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginTop:10},children:[e.jsxs("div",{style:{...p(r?t.blue:t.borderStrong),opacity:r?1:.5},children:[e.jsx("div",{style:{fontWeight:700,color:t.blue},children:"Memory (RAM)"}),e.jsx("div",{style:w,children:r?`marks = [${i.join(", ")}]`:"(empty)"})]}),e.jsxs("div",{style:p(t.green),children:[e.jsx("div",{style:{fontWeight:700,color:t.green},children:"Disk: marks.txt"}),e.jsx("div",{style:w,children:n.length?n.join(`
`):"(no file yet)"})]})]}),e.jsx("div",{style:{fontSize:14,color:t.slate,marginTop:6},children:x})]})}const O=['PrintWriter out = new PrintWriter(new FileWriter("diary.txt"));','out.println("Monday: learnt files");','out.println("Tuesday: bus was late");',"out.close();"],M=["The file diary.txt is made, empty. If it was there before, its old text is thrown away.","The line goes into a waiting area in memory, the buffer. The disk is slow, so Java collects text first.","The buffer grows. diary.txt is still empty!","close() writes what is waiting to the disk and lets go of the file. Without it, your lines can be lost."];function N(){const[i,s]=a.useState(0),n=["Monday: learnt files","Tuesday: bus was late"],o=i===1?n.slice(0,1):i===2?n:[];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:v,children:O.map((r,l)=>e.jsx("div",{style:l===i?{background:f(t.amber,"44"),margin:"0 -12px",padding:"0 12px"}:{opacity:l<i?1:.45},children:r},r))}),e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{onClick:()=>s(Math.max(0,i-1)),style:c(t.deep,t.navy),children:"◀ Back"}),e.jsx("button",{onClick:()=>s(Math.min(3,i+1)),style:c(t.navy,"#fff"),children:"Next line ▶"})]}),e.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginTop:10},children:[e.jsxs("div",{style:p(t.orange),children:[e.jsx("div",{style:{fontWeight:700,color:t.orange},children:"Buffer (in memory)"}),e.jsx("div",{style:w,children:o.join(`
`)||"(empty)"})]}),e.jsxs("div",{style:p(t.green),children:[e.jsx("div",{style:{fontWeight:700,color:t.green},children:"diary.txt (on the disk)"}),e.jsx("div",{style:w,children:i===3?n.join(`
`):"(empty)"})]})]}),e.jsx("div",{style:{fontSize:14,color:t.slate,marginTop:6},children:M[i]})]})}const g={c:{name:"C",code:`FILE *fp = fopen("diary.txt", "w");
if (fp == NULL) { return 1; }      /* easy to forget */
fprintf(fp, "Monday: learnt files\\n");
fclose(fp);                        /* easy to forget */`,why:"In C you check for NULL yourself and close the file yourself. Forget either and nothing warns you."},j:{name:"Java, close() by hand",code:`PrintWriter out = new PrintWriter(new FileWriter("diary.txt"));
out.println("Monday: learnt files");
out.close();`,why:"Works, unless a line before close() throws an exception. Then close() is skipped."},t:{name:"Java, try-with-resources",code:`try (PrintWriter out = new PrintWriter(new FileWriter("diary.txt"))) {
    out.println("Monday: learnt files");
}   // closed here, by Java, whatever happens`,why:"Open the file in the ( ) after try. Java closes it at the }, even after an exception. Use this one."}};function R(){const[i,s]=a.useState("t");return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(g).map(([n,o])=>e.jsx("button",{onClick:()=>s(n),style:I(i===n,n==="c"?t.orange:n==="t"?t.green:t.blue),children:o.name},n))}),e.jsx("div",{style:v,children:g[i].code}),e.jsx("div",{style:{fontSize:14,color:t.slate},children:g[i].why})]})}const j=["Monday: learnt files","Tuesday: bus was late","Wednesday: lab"];function C(){const[i,s]=a.useState(0),[n,o]=a.useState(!0),r=i===j.length,l=()=>{n?r||o(!1):(s(i+1),o(!0))};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:v,children:[e.jsx("div",{style:n?{background:f(t.amber,"44"),margin:"0 -12px",padding:"0 12px"}:void 0,children:"while (in.hasNextLine()) {"}),e.jsx("div",{style:n?void 0:{background:f(t.amber,"44"),margin:"0 -12px",padding:"0 12px"},children:"    String line = in.nextLine();"}),e.jsx("div",{children:"    System.out.println(line);"}),e.jsx("div",{children:"}"})]}),e.jsxs("div",{style:{...p(t.green),flex:"none"},children:[e.jsx("div",{style:L,children:"DIARY.TXT"}),j.map((x,d)=>e.jsxs("div",{style:{fontFamily:u,fontSize:13,color:d<i?t.muted:t.text},children:[d===i?"🔖 ":"   ",x]},x)),e.jsx("div",{style:{fontFamily:u,fontSize:13},children:r?"🔖 (end of the file)":""})]}),e.jsxs("div",{style:{display:"flex",gap:6,marginTop:8},children:[e.jsx("button",{onClick:l,disabled:r,style:c(r?t.borderStrong:t.navy,"#fff"),children:"Next step ▶"}),e.jsx("button",{onClick:()=>{s(0),o(!0)},style:c(t.deep,t.navy),children:"Start again"})]}),e.jsx("div",{style:{fontSize:14,color:t.slate,marginTop:6},children:r?"hasNextLine() is false: no line is left, so the loop ends.":n?"hasNextLine() looks ahead: is there another line? Yes, true. The bookmark does not move.":`nextLine() hands over "${j[i]}" and moves the bookmark to the next line.`})]})}const S=`import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("diary.txt"))) {
            out.println("Monday: learnt files");
            out.println("Tuesday: bus was late");
        }
        System.out.println("Saved in diary.txt");

        try (Scanner in = new Scanner(new File("diary.txt"))) {
            while (in.hasNextLine()) {
                String line = in.nextLine();
                System.out.println("Read: " + line);
            }
        }
    }
}`,W=`import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        PrintWriter out = new PrintWriter(new FileWriter("fees.txt"));
        out.println("Asha paid 5000");
        out.println("Ravi paid 4500");

        int count = 0;
        Scanner in = new Scanner(new File("fees.txt"));
        while (in.hasNextLine()) {
            in.nextLine();
            count++;
        }
        in.close();
        System.out.println("Payments in the file: " + count);
    }
}`,A=W.replace(`        out.println("Ravi paid 4500");
`,`        out.println("Ravi paid 4500");
        out.close();
`),q=`import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    static void save(String text) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("note.txt"))) {
            out.println(text);
        }
    }

    static void show(String name) throws IOException {
        try (Scanner in = new Scanner(new File(name))) {
            while (in.hasNextLine()) {
                System.out.println(in.nextLine());
            }
        } catch (FileNotFoundException e) {
            System.out.println("No file " + name);
        }
    }

    public static void main(String[] args) throws IOException {
        save("Buy milk");
        save("Buy rice");
        show("note.txt");
        show("nope.txt");
        System.out.println("End");
    }
}`,z=`import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);
        try (PrintWriter out = new PrintWriter(new FileWriter("list.txt"))) {
            for (int i = 1; i <= 3; i++) {
                System.out.print("Item: ");
                out.println(sc.nextLine());
            }
        }
        try (Scanner in = new Scanner(new File("list.txt"))) {
            int n = 1;
            while (in.hasNextLine()) {
                System.out.println(n + ". " + in.nextLine());
                n++;
            }
        }
    }
}`,J=`import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);
        // 1. open list.txt for writing; ask "Item: " three times and write each answer to the file

        // 2. open list.txt for reading; print every line with its number: 1. pen

    }
}`,Y={diary:{id:"diary",kind:"type",title:"A diary that stays",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," save two diary lines in a file called ",e.jsx("code",{children:"diary.txt"}),", then open that file again and show every line it holds."]}),show:S,typeLines:[7,9,10,15,16],solution:S,tests:[{expect:`Saved in diary.txt
Read: Monday: learnt files
Read: Tuesday: bus was late`}],requires:[{re:/new\s+FileWriter\s*\(\s*"diary\.txt"\s*\)/,msg:'Write to diary.txt with new FileWriter("diary.txt").'},{re:/new\s+File\s*\(\s*"diary\.txt"\s*\)/,msg:'Read diary.txt back with new File("diary.txt").'}],hints:["Line 7 is the class line: public class Main {",'try (PrintWriter out = new PrintWriter(new FileWriter("diary.txt"))) {','try (Scanner in = new Scanner(new File("diary.txt"))) {  then  while (in.hasNextLine()) {']},fixClose:{id:"fixClose",kind:"fix",title:"Bug: the file is empty",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," two payments are written to ",e.jsx("code",{children:"fees.txt"}),", so counting its lines must give 2. The program prints 0, and Java reports no error. What was never done to the file after writing?"]}),starter:W,solution:A,tests:[{expect:"Payments in the file: 2"}],requires:[{re:/new\s+FileWriter\s*\(/,msg:"Keep writing the payments to the file."},{re:/count\s*\+\+|count\s*\+=\s*1|count\s*=\s*count\s*\+\s*1/,msg:"Count the lines that are really in the file."}],hints:["The two lines are still waiting in the buffer when the counting begins.","Add out.close(); after the second println (or use try-with-resources)."]},traceTwice:{id:"traceTwice",kind:"predict",title:"Predict: saved twice",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"save()"})," opens the same file twice, and ",e.jsx("code",{children:"show()"})," is asked for a file that does not exist. What does the program print, line by line?"]}),code:q,solution:`Buy rice
No file nope.txt
End`,hints:['new FileWriter("note.txt") starts with an empty file every time.',"A missing file throws FileNotFoundException; it is caught, so the program goes on."]},shopping:{id:"shopping",kind:"make",title:"The shopping list",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ask the user for three things to buy (prompt ",e.jsx("code",{children:"Item: "}),"), keep them in ",e.jsx("code",{children:"list.txt"}),", then read the file and print the list with numbers."]}),starter:J,solution:z,tests:[{inputs:["pen","blue ink","ruler"],expect:`Item: pen
Item: blue ink
Item: ruler
1. pen
2. blue ink
3. ruler`},{hidden:!0,inputs:["rice","dal","salt"],expect:`Item: rice
Item: dal
Item: salt
1. rice
2. dal
3. salt`,why:"Save what the user types."}],requires:[{re:/new\s+FileWriter\s*\(/,msg:"Write the items to a file with FileWriter."},{re:/new\s+File(Reader)?\s*\(/,msg:"Read the list back from the file."}],hints:['try (PrintWriter out = new PrintWriter(new FileWriter("list.txt"))) { ... } with a for loop inside.','In the loop: System.out.print("Item: ");  then  out.println(sc.nextLine());',"Reading: a counter n starts at 1 and grows by 1 for each line."]}},m=Y,_=[{label:"The Need",kicker:"MEMORY FORGETS",title:"When the program ends, its variables are gone",blocks:[e.jsx(h,{children:"Every variable, array and object you have made so far lived in memory. When the program ended, all of it vanished. A marks register that forgets every mark at five o'clock is not much use. Try it:"}),e.jsx(P,{}),e.jsxs(h,{children:["A ",e.jsx("strong",{children:"file"})," is data kept on the disk under a name. It is still there tomorrow, and another program can read it."]}),e.jsx(y,{children:"Memory lasts as long as the program. A file lasts until somebody deletes it."})]},{label:"Write",kicker:"PROGRAM → FILE",title:"FileWriter opens the file, PrintWriter does the println",blocks:[e.jsxs(h,{children:["You already know ",e.jsx("code",{children:"System.out.println"}),". A ",e.jsx("code",{children:"PrintWriter"})," has the same ",e.jsx("code",{children:"println"}),", but its text goes to a file. ",e.jsx("code",{children:"FileWriter"})," opens the file; ",e.jsx("code",{children:"PrintWriter"})," is wrapped round it. Step through, and watch when the text really reaches the disk:"]}),e.jsx(N,{}),e.jsx(h,{children:"So closing matters. Three ways to do it:"}),e.jsx(R,{}),e.jsxs(k,{color:t.red,icon:"⚠️",children:[e.jsx("code",{children:'new FileWriter("diary.txt")'})," empties a file that is already there. The next lesson shows how to add to the end instead."]}),e.jsxs(y,{children:["Open the file inside ",e.jsx("code",{children:"try ( ... )"}),": Java closes it for you, and closing is what makes sure your text is on the disk."]})]},{label:"Read",kicker:"FILE → PROGRAM",title:"The Scanner you know, pointed at a file",blocks:[e.jsxs(h,{children:[e.jsx("code",{children:"new Scanner(System.in)"})," reads the keyboard. ",e.jsx("code",{children:'new Scanner(new File("diary.txt"))'})," reads the file, with the same methods. You don't know how many lines there are, so ask before each one:"]}),e.jsx(C,{}),e.jsxs(k,{color:t.orange,icon:"🚧",children:["The outside world can fail: the file may be missing, or the disk full. So file code throws ",e.jsx("strong",{children:"checked"})," exceptions (Lesson 10.5): ",e.jsx("code",{children:"IOException"}),", and its child ",e.jsx("code",{children:"FileNotFoundException"}),". Java won't compile until you catch them or write ",e.jsx("code",{children:"throws IOException"}),"."]}),e.jsx(y,{children:"while (in.hasNextLine()) then in.nextLine(): look first, then read. Every file-reading loop has this shape."})]},{label:"Code It",kicker:"HANDS ON",title:"Your first files",blocks:[e.jsx(h,{children:"The files you make here live in your browser, in place of a disk. They are still there when you run the program again."}),m.diary,m.fixClose,m.traceTwice,m.shopping,e.jsx(y,{children:"Write, close, open, read. Lab Experiment 6 has the same four steps, with a whole Student object in place of a line of text."})]}],B=[{q:"Why does a program save data in a file?",options:["Files are faster than memory","Data in memory is lost when the program ends","Java cannot store text in memory","To make the program shorter"],answer:1,explain:"Memory belongs to the running program; the file stays on the disk."},{q:'marks.txt already holds 50 lines. What does new FileWriter("marks.txt") do to it?',options:["Adds to the end","Throws an exception","Nothing until close()","Empties it"],answer:3,explain:"Opened this way, the file starts empty. Appending needs a second argument, true."},{q:"You wrote two lines with PrintWriter, but the file is empty. The likely reason?",options:["The writer was never closed","println does not work with files","The file name was too long","A Scanner was used"],answer:0,explain:"The text was still in the buffer. close() sends it to the disk."},{q:"What does try (Scanner in = ...) { ... } do that a plain try does not?",options:["Catches every exception","Reads the file twice","Closes the Scanner at the end, even after an exception","Makes reading faster"],answer:2,explain:"That is try-with-resources: what is opened in ( ) is closed automatically."}];function H(i){return e.jsx(T,{...i,unitId:"Unit12_1",crumb:"MODULE 12 › LESSON 12.1",title:"Memory That Stays: Writing and Reading Files",sections:_,quiz:B,next:{title:"Lesson 12.2 — Files at Work",text:"Add to the end of a file, ask a file about itself, and turn lines like Asha,91 into a report."}})}export{Y as EXERCISES,H as default};
