import{j as e,r as l}from"./index-BBA-k3iv.js";import{L as R,P as c,K as h,N as A,b as p}from"./Lesson-D8n16b2K.js";import{T as r,C as y,M as O,t as k}from"./CodeExercise-UW3DOjoI.js";import"./programs-DqY4jRIF.js";const C=(t,o=r.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${t?o:r.border}`,background:t?o:r.card,color:t?"#fff":r.slate}),E={fontFamily:y,fontVariantLigatures:"none",fontSize:13,background:r.codeBg,border:`1px solid ${r.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},S=t=>({flex:"1 1 200px",border:`2px solid ${t}`,borderRadius:12,padding:10,background:k(t,"08"),minHeight:110}),w={fontFamily:y,fontSize:13,whiteSpace:"pre-wrap",marginTop:6},L=[["The whole class list is still there tomorrow","writeObject(list), readObject()","12.5"],["The same Store saves students today, books next month","class Store<T extends Serializable>","12.6"],["Correct a mark, but keep the old record to compare","deepClone() with its own marks array","12.3"],["A report the office can open in Notepad","PrintWriter, println","12.1"],["Read the report line by line to check it","BufferedReader, readLine() until null","12.2"],["Say what kind of thing was loaded","getClass().getSimpleName()","12.4"]];function z(){const[t,o]=l.useState({});return e.jsxs("div",{style:{display:"grid",gap:6,margin:"6px 0 10px"},children:[L.map(([s,a,n],i)=>e.jsxs("div",{onClick:()=>o({...t,[i]:!t[i]}),style:{cursor:"pointer",display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${t[i]?r.green:r.border}`,borderRadius:10,padding:"8px 12px",background:t[i]?k(r.green,"0A"):r.card},children:[e.jsx("span",{style:{fontSize:18},children:t[i]?"✅":"⬜"}),e.jsx("span",{style:{flex:"1 1 220px",fontSize:14},children:s}),t[i]&&e.jsx("span",{style:{fontFamily:y,fontSize:12.5,color:r.green},children:a}),e.jsx("span",{style:{fontFamily:O,fontSize:11,color:r.bronze},children:n})]},s)),e.jsx("div",{style:{fontSize:13,color:r.muted},children:"Name the tool for each need, then tap to check."})]})}const f=[{t:"v1: text only",col:r.orange,code:'out.println(s.name + "," + s.marks[0] + "," + s.marks[1]);',why:"Easy to open in Notepad. But every field needs its own code, both to write and to read."},{t:"v2: save the objects",col:r.blue,code:`out.writeObject(list);
ArrayList<Student> list = (ArrayList<Student>) in.readObject();`,why:"One line each way. But the save and load code is tied to Student. For Books you would copy it all."},{t:"v3: a Store for any type",col:r.green,code:`Store<Student> store = new Store<>("register.dat");
store.save(list);
ArrayList<Student> again = store.load();`,why:"The file code lives in one class, and works for any Serializable type. main reads like a story."}];function W(){const[t,o]=l.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:f.map((s,a)=>e.jsx("button",{onClick:()=>o(a),style:C(t===a,s.col),children:s.t},s.t))}),e.jsx("div",{style:E,children:f[t].code}),e.jsx("div",{style:{fontSize:14,color:r.slate},children:f[t].why})]})}const b=[["Asha",91,84],["Ravi",78,69]],v=t=>t.map(([o,s,a])=>`${o}: ${s+a}`).join(`
`);function F(){const[t,o]=l.useState(b),[s,a]=l.useState(null),[n,i]=l.useState(!0),[T,d]=l.useState("The register is open. Correct a mark, save, close, open.");return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{disabled:!n,onClick:()=>{o(t.map(([m,g,x])=>m==="Ravi"?[m,g,x+6]:[m,g,x])),d("Ravi's second mark is 6 higher, in memory only.")},style:p(r.blue,"#fff",!n),children:"Ravi +6"}),e.jsx("button",{disabled:!n,onClick:()=>{o([...t,["Meena",80,86]]),d("Meena has joined, in memory only.")},style:p(r.blue,"#fff",!n||t.length>2),children:"Add Meena"}),e.jsx("button",{disabled:!n,onClick:()=>{a(t),d("store.save(list): the file now matches the memory.")},style:p(r.green,"#fff",!n),children:"save"}),e.jsx("button",{onClick:()=>{n?(i(!1),d("Program closed. What was not saved is lost.")):(i(!0),o(s||b),d(s?"store.load(): back to what was last saved.":"Nothing was ever saved, so main starts with its first two students."))},style:p(r.navy,"#fff"),children:n?"Close the program":"Open it again"})]}),e.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginTop:10},children:[e.jsxs("div",{style:{...S(r.blue),opacity:n?1:.45},children:[e.jsx("div",{style:{fontWeight:700,color:r.blue},children:"list (memory)"}),e.jsx("div",{style:w,children:n?v(t):"(closed)"})]}),e.jsxs("div",{style:S(r.green),children:[e.jsx("div",{style:{fontWeight:700,color:r.green},children:"register.dat (disk)"}),e.jsx("div",{style:w,children:s?v(s):"(no file yet)"})]})]}),e.jsx("div",{style:{fontSize:14,color:r.slate,marginTop:6},children:T})]})}const u=`import java.io.*;
import java.util.ArrayList;

class Student implements Serializable, Cloneable {
    private static final long serialVersionUID = 1L;
    String name;
    int[] marks;

    Student(String name, int[] marks) {
        this.name = name;
        this.marks = marks;
    }

    Student deepClone() throws CloneNotSupportedException {
        Student copy = (Student) super.clone();
        copy.marks = marks.clone();
        return copy;
    }

    public String toString() {
        int total = 0;
        for (int m : marks) {
            total = total + m;
        }
        return name + ": " + total;
    }
}

class Store<T extends Serializable> {
    private String fileName;

    Store(String fileName) {
        this.fileName = fileName;
    }

    void save(ArrayList<T> items) throws IOException {
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(fileName))) {
            out.writeObject(items);
        }
    }

    @SuppressWarnings("unchecked")
    ArrayList<T> load() throws IOException, ClassNotFoundException {
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream(fileName))) {
            return (ArrayList<T>) in.readObject();
        }
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        ArrayList<Student> list = new ArrayList<>();
        list.add(new Student("Asha", new int[] {91, 84}));
        list.add(new Student("Ravi", new int[] {78, 69}));
        Store<Student> store = new Store<>("register.dat");
        store.save(list);

        ArrayList<Student> again = store.load();
        Student ravi = again.get(1);
        System.out.println("Loaded " + again.size() + " of class " + ravi.getClass().getSimpleName());

        Student before = ravi.deepClone();
        ravi.marks[1] = 75;
        System.out.println("Before " + before);
        System.out.println("After " + ravi);
        store.save(again);

        try (PrintWriter out = new PrintWriter(new FileWriter("report.txt"))) {
            for (Student s : store.load()) {
                out.println(s);
            }
        }
        try (BufferedReader in = new BufferedReader(new FileReader("report.txt"))) {
            String line;
            while ((line = in.readLine()) != null) {
                System.out.println("Report: " + line);
            }
        }
    }
}`,N=u.replace(`                out.println(s);
            }
        }
`,`                out.println(s);
            }
        }
        try (PrintWriter out = new PrintWriter(new FileWriter("report.txt", true))) {
            out.println("Students: " + again.size());
        }
`),M={register:{id:"register",kind:"type",title:"The register that remembers",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," save a class list in a file, load it, correct Ravi's second mark from 69 to 75 while keeping a copy of the old record, save again, and write a report that anyone can read. Ravi's total must be 147 before and 153 after."]}),show:u,typeLines:[4,16,29,38,45,62,65],solution:u,tests:[{expect:`Loaded 2 of class Student
Before Ravi: 147
After Ravi: 153
Report: Asha: 175
Report: Ravi: 153`}],requires:[{re:/class\s+Store\s*<\s*T\s+extends\s+Serializable\s*>/,msg:"Store is generic: class Store<T extends Serializable>."},{re:/marks\s*\.\s*clone\s*\(\s*\)/,msg:"The old record needs its own marks: marks.clone()."}],timeoutMs:8e3,hints:["class Student implements Serializable, Cloneable {  and  copy.marks = marks.clone();","class Store<T extends Serializable> {  then  out.writeObject(items);  and  return (ArrayList<T>) in.readObject();","Student before = ravi.deepClone();  and line 65 prints After and ravi."]},footer:{id:"footer",kind:"modify",title:"A last line for the report",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the office wants the number of students as the last line of ",e.jsx("code",{children:"report.txt"}),": ",e.jsx("code",{children:"Students: 2"}),". Don't touch the loop that writes the report. After it, open the file a second time and add the line at the end."]}),starter:u,solution:N,tests:[{expect:`Loaded 2 of class Student
Before Ravi: 147
After Ravi: 153
Report: Asha: 175
Report: Ravi: 153
Report: Students: 2`}],requires:[{re:/new\s+FileWriter\s*\(\s*"report\.txt"\s*,\s*true\s*\)/,msg:'Open report.txt again in append mode: new FileWriter("report.txt", true).'}],timeoutMs:8e3,hints:["The new lines go between the block that writes the report and the block that reads it.",'try (PrintWriter out = new PrintWriter(new FileWriter("report.txt", true))) {','out.println("Students: " + again.size());']}},j=M,B=[{label:"The Mission",kicker:"CAPSTONE",title:"A class register that is still there tomorrow",blocks:[e.jsx(c,{children:"Your class teacher closes the laptop at five. Tomorrow the register must open with every student in it, a mark must be corrected without losing the old one, and the office wants a plain report. Here is what the program needs, and where you learned it:"}),e.jsx(z,{}),e.jsx(h,{children:"Object files are for programs, text files are for people. Good programs often write both."})]},{label:"Build in Steps",kicker:"ONE IDEA AT A TIME",title:"Text, objects, then a Store for anything",blocks:[e.jsx(c,{children:'Three versions of "save the list". Each removes a weakness of the one before:'}),e.jsx(W,{}),e.jsx(h,{children:"Store<T extends Serializable> accepts only types that can be saved. A wrong type is stopped by the compiler, not by a crash."})]},{label:"Play It",kicker:"SAVE BEFORE YOU CLOSE",title:"The register on your screen",blocks:[e.jsx(c,{children:"Change something, then close the program with and without saving:"}),e.jsx(F,{}),e.jsx(h,{children:"The file is a photo of the memory at the moment you saved, no later."})]},{label:"Code It",kicker:"THE FULL PROGRAM",title:"Save, load, correct, report",blocks:[e.jsx(c,{children:"Module 12 in one program. Type the key lines, then add a last line to the report."}),j.register,j.footer,e.jsxs(A,{color:r.purple,icon:"🚀",children:["Upgrades to try on your own: make a ",e.jsx("code",{children:"Book"})," class and a ",e.jsx("code",{children:"Store<Book>"}),"; check ",e.jsx("code",{children:'new File("register.dat").exists()'})," and load the old list instead of starting again; let the user type new students."]}),e.jsx(h,{children:"Lab Experiments 6 and 8 are the two halves of this program: an object into a file and back, and a copy that is really separate."})]}],I=[{q:"Why is Ravi's old record made with deepClone() and not with = ?",options:["= is slower","With = the old record would change together with the new one","= does not work with arrays","deepClone() saves the file"],answer:1,explain:"With = there is one object with two names. The old total would be lost."},{q:"Why does Store say <T extends Serializable>?",options:["So that only types that can be saved are accepted","To make it faster","Because ArrayList needs it","To allow int"],answer:0,explain:"The bound lets the compiler refuse a Store of something that writeObject could not save."},{q:"The program writes both register.dat and report.txt. Why both?",options:["Java needs two files","One is a backup of the other",".dat files are deleted when the program ends","The program reads objects back from one; people read the other"],answer:3,explain:"Objects for the program, plain text for people."},{q:"A student is added after the last save(). The program ends. What does load() give tomorrow?",options:["The new list","An exception","The list without that student","An empty list"],answer:2,explain:"The file holds the list as it was at the last save."}];function $(t){return e.jsx(R,{...t,unitId:"Unit12_7",crumb:"MODULE 12 › LESSON 12.7",title:"Capstone: The Register That Remembers",sections:B,quiz:I,next:{title:"Theory Corner — Files, Cloning, Reflection, Serialization and Generics",text:"All of syllabus Unit IV as exam answers, part by part."}})}export{M as EXERCISES,$ as default};
