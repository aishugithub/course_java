import{j as e,r as o}from"./index-CtHOPe_a.js";import{L as W,P as l,N as A,K as f,b as y}from"./Lesson-BGwfxeQk.js";import{T as t,C as v,M as I,t as S}from"./CodeExercise-BHfcbZHA.js";import"./programs-DUjQPbDE.js";const d=(i,n=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${i?n:t.border}`,background:i?n:t.card,color:i?"#fff":t.slate}),u={fontFamily:v,fontVariantLigatures:"none",fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},O=i=>({background:t.termBg,color:i?t.termErr:t.termText,fontFamily:v,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"}),E={fontFamily:I,fontSize:11,color:t.bronze,letterSpacing:1.2},j=["Ravi","Meena","Kavin","Divya"];function T(){const[i,n]=o.useState(!1),[r,s]=o.useState(["Asha"]),[x,p]=o.useState(0),a=j[x%j.length];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>n(!1),style:d(!i,t.red),children:'new FileWriter("visitors.txt")'}),e.jsx("button",{onClick:()=>n(!0),style:d(i,t.green),children:'new FileWriter("visitors.txt", true)'})]}),e.jsxs("div",{style:{...u,background:t.card,borderColor:t.green,minHeight:60},children:[e.jsx("div",{style:E,children:"VISITORS.TXT"}),r.join(`
`)]}),e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsxs("button",{onClick:()=>{s(i?[...r,a]:[a]),p(x+1)},style:y(t.navy,"#fff"),children:['Open, write "',a,'", close']}),e.jsx("button",{onClick:()=>{s(["Asha"]),p(0)},style:y(t.deep,t.navy),children:"Start again"})]}),e.jsx("div",{style:{fontSize:14,color:i?t.green:t.red,marginTop:6},children:i?"true = append: the new line goes after what is already there.":"Without true, every opening wipes the file first. Only the last visitor is ever left."})]})}const w=[["f.exists()","true","Is there a file or folder with this name?"],["f.length()","26","Its size in bytes (a long)."],["f.getName()","marks.txt","The name, without the folders before it."],["f.isDirectory()","false","Is it a folder?"],["f.createNewFile()","false","Makes an empty file. false here: it is there already."],["f.delete()","true","Deletes it. true = done. There is no recycle bin."]];function C(){const[i,n]=o.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:u,children:'File f = new File("marks.txt");'}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:w.map(([r],s)=>e.jsx("button",{onClick:()=>n(s),style:{...d(i===s,t.blue),fontFamily:v,fontSize:12.5},children:r},r))}),e.jsx("div",{style:{...O(!1),marginTop:8},children:w[i][1]}),e.jsx("div",{style:{fontSize:14,color:t.slate,marginTop:6},children:w[i][2]})]})}const g=["Asha,91","Ravi,78","Meena,86"];function L(){const[i,n]=o.useState(0),[r,s]=o.useState(0),[x,p]=g[i].split(","),a=[{c:"String line = in.readLine();",v:`line = "${g[i]}"`,w:"One line of the file, as one String."},{c:'String[] part = line.split(",");',v:`part[0] = "${x}"
part[1] = "${p}"`,w:"split cuts the String wherever there is a comma."},{c:"int mark = Integer.parseInt(part[1]);",v:`mark = ${p}`,w:"Everything in a text file is text. parseInt makes it a number you can add."}];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:g.map((c,h)=>e.jsx("button",{onClick:()=>{n(h),s(0)},style:d(i===h,t.teal),children:c},c))}),e.jsx("div",{style:u,children:a.map((c,h)=>e.jsx("div",{style:h===r?{background:S(t.amber,"44"),margin:"0 -12px",padding:"0 12px"}:{opacity:h<r?1:.45},children:c.c},c.c))}),e.jsx("div",{style:{...u,background:S(t.teal,"0A"),borderColor:t.teal},children:a[r].v}),e.jsx("div",{style:{fontSize:14,color:t.slate,marginBottom:6},children:a[r].w}),e.jsx("button",{onClick:()=>s((r+1)%3),style:y(t.navy,"#fff"),children:r<2?"Next line ▶":"Again ↺"})]})}function M(){const[i,n]=o.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>n(!1),style:d(!i,t.blue),children:"character streams: text"}),e.jsx("button",{onClick:()=>n(!0),style:d(i,t.purple),children:"byte streams: anything"})]}),e.jsx("div",{style:u,children:i?`try (FileInputStream in = new FileInputStream("photo.jpg");
     FileOutputStream out = new FileOutputStream("copy.jpg")) {
    int b;
    while ((b = in.read()) != -1) {    // one byte: 0 to 255
        out.write(b);
    }
}`:`try (BufferedReader in = new BufferedReader(new FileReader("marks.txt"))) {
    String line;
    while ((line = in.readLine()) != null) {    // one line of text
        System.out.println(line);
    }
}`}),e.jsx("div",{style:{fontSize:14,color:t.slate},children:i?"FileInputStream and FileOutputStream carry raw bytes: photos, songs, and saved objects (Lesson 12.5). read() gives -1 at the end of the file.":"FileReader, FileWriter, BufferedReader and PrintWriter carry characters. readLine() gives null at the end of the file."})]})}const b=`import java.io.FileWriter;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        try (FileWriter w = new FileWriter("marks.txt")) {
            w.write("Asha,91\\nRavi,78\\nMeena,86\\n");
        }
    }
}`,F=`import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        int total = 0;
        int count = 0;
        int best = -1;
        String topper = "";
        try (BufferedReader in = new BufferedReader(new FileReader("marks.txt"))) {
            String line;
            while ((line = in.readLine()) != null) {
                String[] part = line.split(",");
                int mark = Integer.parseInt(part[1]);
                total = total + mark;
                count++;
                if (mark > best) {
                    best = mark;
                    topper = part[0];
                }
            }
        }
        System.out.println("Students: " + count);
        System.out.println("Average: " + (double) total / count);
        System.out.println("Topper: " + topper);
    }
}`,R=`import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    static void visit(String name) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("visitors.txt"))) {
            out.println(name);
        }
    }

    public static void main(String[] args) throws IOException {
        new File("visitors.txt").delete();
        visit("Asha");
        visit("Ravi");
        visit("Meena");
        try (Scanner in = new Scanner(new File("visitors.txt"))) {
            while (in.hasNextLine()) {
                System.out.println(in.nextLine());
            }
        }
    }
}`,B=R.replace('new FileWriter("visitors.txt")','new FileWriter("visitors.txt", true)'),N=`import java.io.File;
import java.io.FileWriter;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        File f = new File("temp.txt");
        f.delete();
        System.out.println(f.exists());
        try (FileWriter w = new FileWriter(f)) {
            w.write("Hello");
        }
        System.out.println(f.exists() + " " + f.length());
        try (FileWriter w = new FileWriter(f, true)) {
            w.write("!!");
        }
        System.out.println(f.length());
        System.out.println(f.delete());
        System.out.println(f.delete());
    }
}`,k=`import java.io.FileWriter;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        try (FileWriter w = new FileWriter("notes.txt")) {
            w.write("Files keep data\\nClose every file\\nAppend adds to the end\\n");
        }
    }
}`,D=`import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        int lines = 0;
        int words = 0;
        try (BufferedReader in = new BufferedReader(new FileReader("notes.txt"))) {
            String line;
            while ((line = in.readLine()) != null) {
                lines++;
                words = words + line.split(" ").length;
            }
        }
        System.out.println("Lines: " + lines);
        System.out.println("Words: " + words);
    }
}`,q=`import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        int lines = 0;
        int words = 0;
        // open notes.txt, read it line by line, and count

        System.out.println("Lines: " + lines);
        System.out.println("Words: " + words);
    }
}`,z={report:{id:"report",kind:"type",title:"From file to report",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the file ",e.jsx("code",{children:"marks.txt"})," holds one student per line, as ",e.jsx("code",{children:"name,mark"}),": Asha 91, Ravi 78 and Meena 86. Read it and report how many students there are, their average mark and the topper. (The file is put in place for you before each run.)"]}),show:F,typeLines:[6,11,13,14,15],solution:F,setup:{code:b},tests:[{expect:`Students: 3
Average: 85.0
Topper: Asha`},{hidden:!0,label:"Another file",why:"Read the marks from the file.",setup:{code:b.replace("Asha,91\\nRavi,78\\nMeena,86\\n","Kavin,40\\nDivya,75\\n")},expect:`Students: 2
Average: 57.5
Topper: Divya`}],hints:["Line 6 is the main method line: public static void main(String[] args) throws IOException {",'try (BufferedReader in = new BufferedReader(new FileReader("marks.txt"))) {  then  while ((line = in.readLine()) != null) {','String[] part = line.split(",");  then  int mark = Integer.parseInt(part[1]);']},fixAppend:{id:"fixAppend",kind:"fix",title:"Bug: only the last visitor is there",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," three visitors sign the register, so it must show Asha, Ravi and Meena, one per line. It shows only Meena. Change the line in ",e.jsx("code",{children:"visit()"})," that opens the file."]}),starter:R,solution:B,tests:[{expect:`Asha
Ravi
Meena`}],requires:[{re:/new\s+FileWriter\s*\([^()]*,\s*true\s*\)/,msg:"Open the file in append mode: new FileWriter(name, true)."}],hints:["Each call of visit() opens the file again. What happens to the old text?",'new FileWriter("visitors.txt", true)']},traceFile:{id:"traceFile",kind:"predict",title:"Predict: a file's short life",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a file is made, made longer, and deleted twice. One plain letter or sign is one byte. What are the five lines?"]}),code:N,solution:`false
true 5
7
true
false`,hints:["Hello is 5 characters, and write() adds no new line.","The second delete() finds nothing to delete, so it gives false."]},countNotes:{id:"countNotes",kind:"make",title:"Count lines and words",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how many lines and how many words are in ",e.jsx("code",{children:"notes.txt"}),"? Words are separated by one space. (The file is put in place for you before each run. It holds three short lines.)"]}),starter:q,solution:D,setup:{code:k},tests:[{expect:`Lines: 3
Words: 11`},{hidden:!0,label:"Another file",why:"Count what is in the file.",setup:{code:k.replace("Files keep data\\nClose every file\\nAppend adds to the end\\n","one two\\nthree\\n")},expect:`Lines: 2
Words: 3`}],requires:[{re:/FileReader|Scanner/,msg:"Read notes.txt with a BufferedReader or a Scanner."}],hints:["The reading loop is the same as in the marks report.",'line.split(" ").length is the number of words in one line.']}},m=z,K=[{label:"Append",kicker:"ADD, DON'T WIPE",title:"One small true keeps the old lines",blocks:[e.jsx(l,{children:"A visitors' register must grow. The FileWriter of the last lesson starts with an empty page each time. Write a few names both ways:"}),e.jsx(T,{}),e.jsxs(A,{color:t.orange,icon:"↔️",children:["Same idea as C: ",e.jsx("code",{children:'fopen("visitors.txt", "w")'})," wipes, ",e.jsx("code",{children:'fopen("visitors.txt", "a")'})," appends."]}),e.jsx(f,{children:"new FileWriter(name) starts afresh; new FileWriter(name, true) adds at the end."})]},{label:"Ask the File",kicker:"THE FILE CLASS",title:"A File object is a name, not the contents",blocks:[e.jsxs(l,{children:[e.jsx("code",{children:'new File("marks.txt")'})," neither makes nor opens a file. It holds the name, and answers questions about whatever has that name:"]}),e.jsx(C,{}),e.jsxs(l,{children:["So a careful program checks ",e.jsx("code",{children:"f.exists()"})," before it reads."]}),e.jsx(f,{children:"File = the label on the box: exists, length, delete, rename. A reader or a writer opens the box."})]},{label:"Records",kicker:"TEXT → DATA",title:"Read a line, split it, convert it",blocks:[e.jsx(l,{children:"Real files hold records: one line per student, with commas between the values (a CSV file, which Excel opens too). Three lines of Java turn one record into data:"}),e.jsx(L,{}),e.jsxs(l,{children:["The reader here is ",e.jsx("code",{children:"BufferedReader"}),". Its ",e.jsx("code",{children:"readLine()"})," gives the next line, or ",e.jsx("code",{children:"null"})," when there is none. Compare it with the reader for files that are not text:"]}),e.jsx(M,{}),e.jsx(f,{children:"Text file: readLine() until null. Any other file: read() until -1. Values in a text file are Strings until you convert them."})]},{label:"Code It",kicker:"HANDS ON",title:"Files that do a job",blocks:[e.jsx(l,{children:"A report from a file, a register that forgets, a trace, and a word counter of your own."}),m.report,m.fixAppend,m.traceFile,m.countNotes,e.jsx(f,{children:"Open, loop to the end, take each line apart, use the values: most file programs are these four steps."})]}],P=[{q:"Which line opens log.txt so that new text goes after the old text?",options:['new FileWriter("log.txt")','new File("log.txt", true)','new FileWriter("log.txt", true)','new FileReader("log.txt")'],answer:2,explain:"The second argument true means append."},{q:'What does new File("a.txt") do on the disk?',options:["Nothing: it only holds the name","Creates a.txt","Opens a.txt","Empties a.txt"],answer:0,explain:"A File object is a name. createNewFile() or a FileWriter makes the file."},{q:"What does BufferedReader's readLine() give at the end of the file?",options:["An empty String","-1","false","null"],answer:3,explain:"null means no more lines. -1 is what read() gives."},{q:"You must copy a photo. Which pair fits?",options:["FileReader and FileWriter","FileInputStream and FileOutputStream","Scanner and PrintWriter","BufferedReader and PrintWriter"],answer:1,explain:"A photo is not text: use byte streams, which copy every byte unchanged."}];function $(i){return e.jsx(W,{...i,unitId:"Unit12_2",crumb:"MODULE 12 › LESSON 12.2",title:"Files at Work: Append, Ask, Read Records",sections:K,quiz:P,next:{title:"Lesson 12.3 — Shallow and Deep Cloning",text:"You copied a student, changed the copy, and the original changed too. Find out why, and make a copy that is really separate."}})}export{z as EXERCISES,$ as default};
