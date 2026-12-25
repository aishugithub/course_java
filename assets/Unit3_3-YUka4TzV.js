import{j as e,r as p}from"./index-BBA-k3iv.js";import{L as I,P as y,K as f,N as R}from"./Lesson-D8n16b2K.js";import{T as t,M as E,t as w,C as g}from"./CodeExercise-UW3DOjoI.js";import"./programs-DqY4jRIF.js";const x=(n,u=t.navy)=>({padding:"6px 12px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13,border:`1.5px solid ${n?u:t.border}`,background:n?u:t.card,color:n?"#fff":t.slate}),b=n=>({border:`1.5px solid ${n}`,borderRadius:12,background:w(n,"08"),padding:"12px 14px"}),S={cls:["Class",t.purple],fld:["Field",t.teal],mth:["Method",t.green]},P=[null,"cls","fld","mth"],C=[["At our college, every ",null],["student","cls"],[" has a ",null],["name","fld"],[", a ",null],["roll number","fld"],[" and a ",null],["department","fld"],[". A student can ",null],["register","mth"],[" for a ",null],["course","cls"],[" and ",null],["pay fees","mth"],[". Each course has a ",null],["title","fld"],[" and a ",null],["course code","fld"],[". A ",null],["faculty","cls"],[" member has a name and an ",null],["employee ID","fld"],["; faculty ",null],["teach","mth"],[" courses and ",null],["grade","mth"],[" students.",null]];function M(){const[n,u]=p.useState({}),[a,l]=p.useState(!1),o=C.map((r,i)=>[i,r]).filter(([,r])=>r[1]),d=o.filter(([r,i])=>n[r]===i[1]).length;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginBottom:8,fontSize:12.5},children:[Object.values(S).map(([r,i])=>e.jsx("span",{style:{border:`1.5px solid ${i}`,color:i,borderRadius:999,padding:"2px 10px",fontWeight:700},children:r},r)),e.jsx("span",{style:{color:t.muted},children:"Click a highlighted word to cycle: Class → Field → Method → none."})]}),e.jsx("div",{style:{fontSize:16.5,lineHeight:2.3,background:t.card,border:`1px solid ${t.border}`,borderRadius:12,padding:"12px 16px"},children:C.map(([r,i],m)=>{if(!i)return e.jsx("span",{children:r},m);const s=n[m],c=s?S[s][1]:t.borderStrong,h=a&&s!==i;return e.jsxs("span",{onClick:()=>{l(!1),u({...n,[m]:P[(P.indexOf(s??null)+1)%4]})},style:{cursor:"pointer",padding:"3px 6px",borderRadius:6,border:`1.5px ${h?"dashed":"solid"} ${h?t.red:c}`,background:s?w(c,"18"):w(t.amber,"14"),whiteSpace:"nowrap"},children:[r,s&&e.jsx("sup",{style:{fontSize:10,color:c,marginLeft:3,fontFamily:E},children:S[s][0]})]},m)})}),e.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center",marginTop:8},children:[e.jsx("button",{onClick:()=>l(!0),style:x(!0,t.blue),children:"Check"}),a&&e.jsxs("span",{style:{fontSize:13.5,color:d===o.length?t.green:t.slate},children:[d," / ",o.length," right",d===o.length?" ✓ Every noun and verb placed.":". Dashed red ones need another look."]})]})]})}const j=[["name",["Student","Faculty"]],["rollNo",["Student"]],["dept",["Student"]],["register()",["Student"]],["payFees()",["Student"]],["title",["Course"]],["code",["Course"]],["employeeId",["Faculty"]],["teach()",["Faculty"]],["grade()",["Faculty"]]],F=["Student","Course","Faculty"];function D(){const[n,u]=p.useState({}),[a,l]=p.useState("Student"),[o,d]=p.useState(!1),r=(s,c)=>(n[s]||[]).includes(c),i=s=>{const c=n[a]||[];u({...n,[a]:c.includes(s)?c.filter(h=>h!==s):[...c,s]})},m=j.every(([s,c])=>F.every(h=>r(h,s)===c.includes(s)));return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginBottom:6},children:"1. Choose a card. 2. Click every member that belongs in it. (A member can belong to more than one card.)"}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:j.map(([s])=>e.jsx("button",{onClick:()=>i(s),style:{...x(r(a,s),t.blue),fontFamily:g},children:s},s))}),e.jsx("div",{style:{display:"grid",gap:8,gridTemplateColumns:"repeat(auto-fit, minmax(170px, 1fr))"},children:F.map(s=>{const c=(n[s]||[]).filter(h=>!(o&&h==="name"&&s!=="Course"));return e.jsxs("div",{onClick:()=>l(s),style:{...b(a===s?t.amber:t.blue),cursor:"pointer",minHeight:110,outline:a===s?`2px solid ${t.amber}`:"none"},children:[e.jsxs("div",{style:{fontFamily:g,fontWeight:700,fontSize:14},children:["class ",s,o&&s!=="Course"?" extends Person":""]}),c.map(h=>{const k=j.find(A=>A[0]===h)[1].includes(s);return e.jsxs("div",{style:{fontFamily:g,fontSize:13,color:k?t.navy:t.red},children:[k?"":"✗ ",h]},h)}),a===s&&e.jsx("div",{style:{fontSize:11.5,color:t.bronze,marginTop:4,fontFamily:E},children:"← adding here"})]},s)})}),m&&!o&&e.jsxs("div",{style:{...b(t.purple),marginTop:10},children:["✓ All placed. Notice ",e.jsx("code",{children:"name"})," appears in ",e.jsx("strong",{children:"two"})," cards. A Student IS A person, a Faculty IS A person…",e.jsx("div",{children:e.jsx("button",{onClick:()=>d(!0),style:{...x(!0,t.purple),marginTop:8},children:"Pull name up into a Person parent"})})]}),o&&e.jsxs("div",{style:{...b(t.purple),marginTop:10,textAlign:"center"},children:[e.jsxs("div",{style:{fontFamily:g,fontWeight:700},children:["class Person ","{ name }"]}),e.jsx("div",{style:{color:t.muted},children:"↙ ↘"}),e.jsxs("div",{style:{fontFamily:g,fontSize:13.5},children:["Student · Faculty ",e.jsx("span",{style:{color:t.muted},children:"(both extends Person)"})]}),e.jsx("div",{style:{fontSize:13,color:t.slate,marginTop:6},children:"That's Lesson 3.2's inheritance, discovered from a plain-English story."})]})]})}const v=[["deliveryAddress","Customer"],["placeOrder()","Customer"],["menu","Restaurant"],["rating","Restaurant"],["acceptOrder()","Restaurant"],["items","Order"],["status","Order"],["cancel()","Order"],["vehicleNo","DeliveryPartner"],["pickUp()","DeliveryPartner"]],N=["Customer","Restaurant","Order","DeliveryPartner"];function z(){const[n,u]=p.useState({}),a=v.filter(([l,o])=>n[l]===o).length;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{...b(t.orange),fontSize:14.5,marginBottom:10},children:["🍛 A ",e.jsx("strong",{children:"customer"})," with a delivery address places an ",e.jsx("strong",{children:"order"})," from a ",e.jsx("strong",{children:"restaurant"})," (it has a menu and a rating) and the restaurant accepts it. The order has items and a status, and can be cancelled. A ",e.jsx("strong",{children:"delivery partner"}),", riding a vehicle with a number plate, picks it up."]}),e.jsx("div",{style:{display:"grid",gap:6},children:v.map(([l,o])=>{const d=n[l];return e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${d?d===o?t.green:t.red:t.border}`,borderRadius:10,padding:"5px 10px",background:t.card},children:[e.jsx("span",{style:{flex:"0 0 150px",fontFamily:g,fontSize:13.5},children:l}),N.map(r=>e.jsx("button",{onClick:()=>u({...n,[l]:r}),style:{...x(d===r,d===o?t.green:t.red),padding:"3px 9px",fontSize:12},children:r},r))]},l)})}),e.jsxs("div",{style:{fontSize:13,color:t.muted,marginTop:6},children:[a," / ",v.length," placed correctly"]})]})}const B=["Encapsulation","Abstraction","Inheritance","Polymorphism"],L=[["A customer cannot change a dish's price directly; only the restaurant's updatePrice() can.",0],["The 'Track order' button shows a moving dot; the GPS maths stays hidden.",1],["Customer and DeliveryPartner both have a name and phone, so both extend Person.",2],["pay() works one way for UPI, another for card, another for cash on delivery.",3]];function U(){const[n,u]=p.useState({});return e.jsx("div",{style:{display:"grid",gap:8,margin:"6px 0 10px"},children:L.map(([a,l],o)=>{const d=n[o];return e.jsxs("div",{style:{border:`1.5px solid ${d===void 0?t.border:d===l?t.green:t.red}`,borderRadius:10,padding:"8px 12px",background:t.card},children:[e.jsx("div",{style:{fontSize:14.5,marginBottom:6},children:a}),B.map((r,i)=>e.jsx("button",{onClick:()=>u({...n,[o]:i}),style:{...x(d===i,i===l?t.green:t.red),marginRight:6,marginTop:2},children:r},r))]},o)})})}const T=`class Person {
    String name;

    void introduce() {
        System.out.println("I am " + name);
    }
}

class Student extends Person {
    String dept;

    void study() {
        System.out.println(name + " is studying " + dept);
    }
}

class Faculty extends Person {
    String subject;

    void teach() {
        System.out.println(name + " teaches " + subject);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.name = "Asha";
        s.dept = "CSE";

        Faculty f = new Faculty();
        f.name = "Dr. Kumar";
        f.subject = "Java";

        s.introduce();
        s.study();
        f.introduce();
        f.teach();
    }
}`,W={college:{id:"college",kind:"type",title:"The college model, in Java",task:e.jsx(e.Fragment,{children:"Your Person → Student / Faculty model as real code. Type it and run it."}),show:T,typeLines:[9,17,26,35],solution:T,hints:["Start with Person: one field and introduce().","Student and Faculty each start with class X extends Person and add one field and one method.","In main: build each object with new, set its fields, then call the methods."],tests:[{expect:`I am Asha
Asha is studying CSE
I am Dr. Kumar
Dr. Kumar teaches Java`}],requires:[{re:/class\s+Student\s+extends\s+Person/,msg:"Student should extend Person."},{re:/class\s+Faculty\s+extends\s+Person/,msg:"Faculty should extend Person."}]},food:{id:"food",kind:"make",title:"Model the food app",task:e.jsxs(e.Fragment,{children:["Model part of the food app. Write a parent class (e.g. ",e.jsx("code",{children:"Person"})," with a ",e.jsx("code",{children:"name"})," and a method) and ",e.jsx("strong",{children:"two"})," child classes that ",e.jsx("code",{children:"extend"})," it (e.g. ",e.jsx("code",{children:"Customer"}),", ",e.jsx("code",{children:"DeliveryPartner"}),"), each with one field and one method of its own. In ",e.jsx("code",{children:"main"}),", make one object of each child, set its fields, and call both its own method and the inherited one."]}),starter:`class Person {
    String name;

    // a method every person has
}

// class Customer extends Person { ... }

// class DeliveryPartner extends Person { ... }

public class Main {
    public static void main(String[] args) {
        // one Customer, one DeliveryPartner
    }
}`,solution:`class Person {
    String name;

    void introduce() {
        System.out.println("Hi, I am " + name);
    }
}

class Customer extends Person {
    String address;

    void placeOrder() {
        System.out.println(name + " ordered biryani to " + address);
    }
}

class DeliveryPartner extends Person {
    String vehicleNo;

    void pickUp() {
        System.out.println(name + " picked it up on " + vehicleNo);
    }
}

public class Main {
    public static void main(String[] args) {
        Customer c = new Customer();
        c.name = "Divya";
        c.address = "12 Lake Road";

        DeliveryPartner d = new DeliveryPartner();
        d.name = "Ravi";
        d.vehicleNo = "TN 01 AB 4321";

        c.introduce();
        c.placeOrder();
        d.introduce();
        d.pickUp();
    }
}`,hints:["A child class: class Customer extends Person { String address; void placeOrder() { … } }","The inherited method (e.g. introduce()) works on both children without being written again.","Set name on each object too: it comes from Person."],requires:[{re:/class\s+(\w+)\s*\{[\s\S]*void\s+\w+\s*\(\s*\)[\s\S]*class\s+\w+\s+extends\s+\1\b[\s\S]*class\s+\w+\s+extends\s+\1\b/,msg:"Write a parent class with a method, then two classes that extend that same parent."},{re:/new\s+(\w+)\s*\(\s*\)[\s\S]*new\s+(?!\1\b)\w+\s*\(\s*\)/,msg:"Make one object of each child class (two different classes) with new."}],tests:[{check:n=>n.replace(/\r/g,"").split(`
`).map(a=>a.trim()).filter(Boolean).length<4?"Call two methods on each object (its own and the inherited one): at least 4 lines.":/null/.test(n)?"Something printed null: a field was never given a value.":null}],success:"Story → classes → code. That is how real software gets designed."}},O=W,q=[{label:"Read the Story",kicker:"STEP 1 · NOUNS AND VERBS",title:"Objects hide in plain English",blocks:[e.jsxs(y,{children:["Before anyone writes code, someone describes the system in words. The trick: ",e.jsx("strong",{children:"things"})," (nouns) become classes, ",e.jsx("strong",{children:"details of a thing"})," become fields, ",e.jsx("strong",{children:"actions"})," (verbs) become methods. Mark every highlighted word:"]}),e.jsx(M,{}),e.jsxs(f,{children:["Nouns that stand on their own (student, course) → ",e.jsx("strong",{children:"classes"}),". Nouns that describe one (name, title) → ",e.jsx("strong",{children:"fields"}),". Verbs → ",e.jsx("strong",{children:"methods"}),"."]})]},{label:"Class Cards",kicker:"STEP 2 · GROUP THEM",title:"Build the class cards",blocks:[e.jsx(y,{children:"Now give each field and method a home. Whatever two classes share is a clue:"}),e.jsx(D,{}),e.jsx(f,{children:"When two classes share the same members, that's a sign of a parent class waiting to be found. Modelling finds the pillars for you."})]},{label:"Food App",kicker:"STEP 3 · YOUR TURN",title:"Model a food-delivery app",blocks:[e.jsx(y,{children:"Less help this time. Read the story, then give each member its class:"}),e.jsx(z,{}),e.jsx(y,{children:"Each of the four pillars shows up in a real food app. Which one is each?"}),e.jsx(U,{}),e.jsx(f,{children:"Every app on your phone was modelled this way first: classes for the things, fields for their details, methods for their actions, pillars to keep it safe and tidy."})]},{label:"Code It",kicker:"STEP 4 · TO JAVA",title:"From cards to code",blocks:[e.jsx(y,{children:"Your college cards, written out in Java:"}),O.college,e.jsx(y,{children:"Now the food app, with only a skeleton:"}),O.food,e.jsxs(R,{color:t.blue,icon:"ℹ️",children:["Real models also have numbers (fees, ratings, prices). Module 4 adds ",e.jsx("code",{children:"int"}),", ",e.jsx("code",{children:"double"})," and the other data types, so your fields can do maths."]}),e.jsx(f,{children:"You can now go from a story to a working set of classes. Module 3 done: the next modules give your objects real data, decisions and loops."})]}],$=[{q:'"A library member borrows a book." Which word is most likely a METHOD?',options:["library","member","borrows","book"],answer:2,explain:"Verbs are actions, and actions become methods: borrow()."},{q:'In "each book has a title and an ISBN", title and ISBN are best modelled as…',options:["Classes","Fields of Book","Methods of Book","Objects"],answer:1,explain:"They describe a book; they don't stand on their own. So they're fields of the Book class."},{q:"Student and Faculty both have name and phone. The cleanest design is…",options:["Copy name and phone into both","A Person parent with name and phone; Student and Faculty extend it","Make Faculty extend Student","Put everything in Main"],answer:1,explain:"Shared members move up into a parent. Faculty extending Student would be wrong: a faculty member IS NOT a student."},{q:'"pay() works differently for UPI, card and cash" is an example of…',options:["Encapsulation","Abstraction","Inheritance","Polymorphism"],answer:3,explain:"One call, pay(), with a different behaviour for each kind of payment object: polymorphism."}];function V(n){return e.jsx(I,{...n,unitId:"Unit3_3",crumb:"MODULE 3 › LESSON 3.3",title:"Model It",sections:q,quiz:$,next:{title:"Theory Corner",text:"The OOP questions from the question bank, with model answers written the way the exam expects. Then Module 4: data types."}})}export{W as EXERCISES,V as default};
