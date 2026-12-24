// ============================================================
//  COURSE CONFIG — the course's structure: modules, units, blurbs.
//  Edited only in the original repository (aishugithub/course_java).
//
//  `hook`  — the two attention lines at the top of the Dashboard.
//  `blurb` — one catchy line per module and per unit, shown by the
//            accordion Dashboard to pull learners into clicking.
//            Blurbs are optional: a unit without one still renders.
//  `label` — optional module chip text on the Dashboard (default:
//            "MODULE <n>" from the moduleId).
//  `hidden`— optional: true keeps a module out of the Dashboard (and
//            out of the course %) without deleting it.
//  `labRecord` — marks the e-Lab Record module: its units are all
//            mandatory lab work, counted on their own (not in the course %).
//  `tag`   — optional chip text for an optional unit.
//  `defaultOff` — optional, on a module or a unit: true keeps it hidden
//            from students until the teacher switches it on in the Sheet's
//            admin console (Foothold → Admin console). Used for the lab.
//  `guestsOpen` — optional, on a module: true opens it, with all its units,
//            to guests (nobody signed in), whatever the switches say. Signed-in
//            students still follow the switches. Used for the lab.
//
//  Per-site settings (the teacher's backend, certificate signer, …) are NOT in
//  this file: they come from config/site.js, which reads the GitHub repository
//  variables. That way a teacher's copy never edits a tracked file, and pulling
//  new modules from the original can never clash with their changes.
// ============================================================

import SITE from "./site.js";

const COURSE_CONFIG = {

  courseId:    "course_java",
  courseTitle: "Object Oriented Programming with Java",
  subtitle:    "From your first class to your own objects",
  batch:       "2026",

  // "original" is the author's own site; a teacher's copy says "copy".
  // A copy shows the credit line below on its landing page and does not show
  // the author's research note (its learners' data goes to the teacher only).
  edition:     SITE.edition,

  // Licence condition: every copy keeps this line, linked, on its landing page.
  credit: {
    text: "Foothold Java course by Aishwarya S.",
    url:  "https://aishugithub.github.io/course_java/",
  },

  // Who signs the course certificate — set by each site (see config/site.js).
  certificate: {
    signer:     SITE.signer,
    signerRole: SITE.signerRole,
  },

  // "For teachers": the strip on top of the landing page and the dashboard, and
  // the card on the landing page. They show on every copy of the course and lead
  // to the page for teachers on the original site (its address ends #/teachers),
  // where a teacher registers and is emailed the set-up guide.
  adoption: {
    registerUrl:  SITE.registerUrl,
    contactEmail: "foothold.aishwarya@gmail.com",
    licenceUrl:   "https://github.com/aishugithub/course_java/blob/main/LICENSE.md",
  },

  hook: {
    line1: "Billions of devices. One language that refused to care which machine it ran on.",
    line2: "Have you got your foothold on Java yet? Open Module 1 and find out why it was built that way.",
  },

  modules: [
    {
      moduleId:    "M1",
      moduleTitle: "Konjam Java History: The Language That Refused to Care About Your Machine",
      icon:        "",
      blurb: "In 1991 every chip wanted its own program. A small team at Sun said: write it once. This is how that bet was won.",
      units: [
        { unitId: "Unit1_1", title: "The World Before Java",
          blurb: "One C program, four machines, four builds — and one stray pointer that crashes them all." },
        { unitId: "Unit1_2", title: "The Green Project",
          blurb: "A secret team, a TV remote with a cartoon mascot, and a language called Oak. It flopped. Almost." },
        { unitId: "Unit1_3", title: "The Web Changes Everything",
          blurb: "1995: browsers arrive, Oak becomes Java, and \"Write Once, Run Anywhere\" goes live on stage." },
        { unitId: "Unit1_4", title: "The Java Big Bang",
          blurb: "Banks, Android, Minecraft, the job you'll apply for — spot where Java is hiding." },
        { unitId: "Unit1_5", title: "Why Java Was Different",
          blurb: "The same bug crashes C and gets a polite error from Java. Click to see why." },
        { unitId: "Unit1_6", title: "Capstone: Hello from 1995",
          blurb: "Type your first real Java program, compile it, break it, fix it. Welcome aboard." },
        { unitId: "Unit1_T", title: "Theory Corner",
          blurb: "\"List and explain the features of Java\": the exam answer, feature by feature." },
      ],
    },
    {
      moduleId:    "M2",
      moduleTitle: "From Your Code to Any Machine: How Java Runs",
      icon:        "",
      blurb: "javac, bytecode, JVM, JIT, garbage collector — follow one program all the way to the CPU.",
      units: [
        { unitId: "Unit2_1", title: "Anatomy of a Java Program",
          blurb: "public static void main(String[] args). Hover over every word until it stops being scary." },
        { unitId: "Unit2_2", title: "Compile, Then Run",
          blurb: "C compiles to one machine. Java compiles to all of them. Watch the bytecode appear." },
        { unitId: "Unit2_3", title: "Inside the JVM",
          blurb: "Loader, verifier, JIT, garbage collector — the machine inside the machine, live." },
        { unitId: "Unit2_4", title: "JDK vs JRE vs JVM",
          blurb: "Three boxes inside each other. Drag every tool into the right one." },
        { unitId: "Unit2_5", title: "Java Then and Now",
          blurb: "Applets died, containers arrived, a new Java ships every six months. Flip the cards." },
        { unitId: "Unit2_6", title: "Capstone: Your Machine, Any Machine",
          blurb: "Your student ID card and timetable, printed by Java — on any machine you like." },
        { unitId: "Unit2_T", title: "Theory Corner",
          blurb: "JDK vs JRE vs JVM, javac vs JIT, and how a Java program runs: written the way examiners want." },
        { unitId: "Unit2_C", title: "The Crucible", optional: true,
          blurb: "Four stages. Rising heat. Prove Modules 1 and 2 didn't just pass through you." },
      ],
    },
    {
      moduleId:    "M3",
      moduleTitle: "Thinking in Objects",
      icon:        "",
      blurb: "Java sees the world as objects that have things and do things. Find them, then write your first classes.",
      units: [
        { unitId: "Unit3_1", title: "Blueprint vs Thing",
          blurb: "One plan, a hundred flats. Stamp out objects from a class and watch them land in memory." },
        { unitId: "Unit3_2", title: "The Four Pillars in Real Life",
          blurb: "An ATM, a car, a family of animals. Four big words, four things you already use every day." },
        { unitId: "Unit3_3", title: "Model It",
          blurb: "A college, a food app. Find the objects hiding in a story, then turn them into Java." },
        { unitId: "Unit3_T", title: "Theory Corner",
          blurb: "The exam questions on OOP, with the answers written the way examiners want them." },
      ],
    },
    {
      moduleId:    "M4",
      moduleTitle: "Boxes for Data: Types, Variables and Constants",
      icon:        "",
      blurb: "\"85\" + 5 is \"855\". Pick the right box for every value, pour between boxes, and lock the ones that must never change.",
      units: [
        { unitId: "Unit4_1", title: "Eight Boxes: Primitive Types",
          blurb: "byte to boolean: eight boxes, eight sizes, and a view counter that wraps round to minus two billion." },
        { unitId: "Unit4_2", title: "Pouring Between Boxes: Type Casting",
          blurb: "Small cup into big cup: safe. Big into small: it spills. Find out exactly what gets lost." },
        { unitId: "Unit4_3", title: "Labelled Boxes: Variables",
          blurb: "Declare it, fill it, change it, and learn the names javac refuses to accept." },
        { unitId: "Unit4_4", title: "Local, Instance, Static",
          blurb: "One box per method call, one per object, or one for everybody. Watch all three live in memory." },
        { unitId: "Unit4_5", title: "Locked Boxes: Constants",
          blurb: "Change the exam to 50 marks without breaking every percentage. One keyword: final." },
        { unitId: "Unit4_6", title: "Capstone: Student Report",
          blurb: "Every kind of box in one class: a report card for every student, built in three versions." },
        { unitId: "Unit4_T", title: "Theory Corner",
          blurb: "\"List and explain the data types\" and \"Types of variables\": exam answers, part by part." },
      ],
    },
    {
      moduleId:    "M5",
      moduleTitle: "Operators: Making Values Work",
      icon:        "",
      blurb: "2 + 3 * 4 is 14, \"Sum: \" + 4 + 5 is \"Sum: 45\", and 10 / 0 stops everything. Meet every Java operator and the order they fire in.",
      units: [
        { unitId: "Unit5_1", title: "The Calculator Inside Java: Arithmetic",
          blurb: "Split a canteen bill four ways: / gives the shares, % gives the coins left on the table." },
        { unitId: "Unit5_2", title: "Shortcuts: Assignment, ++ and --",
          blurb: "score += 6 for a SIX. Then the trap: does a++ add before or after it's used?" },
        { unitId: "Unit5_3", title: "Asking Questions: Relational and Logical",
          blurb: "Can you vote? Scholarship? Leap year? Operators that answer true or false, and stop early on purpose." },
        { unitId: "Unit5_4", title: "Bits and the One-Line If",
          blurb: "Flip the switches inside a number with & | ^ ~ and shifts, then pick a value with ? :" },
        { unitId: "Unit5_5", title: "Who Goes First? Precedence",
          blurb: "Fourteen rungs on a ladder decide every expression. Step through them one operator at a time." },
        { unitId: "Unit5_6", title: "Capstone: The Canteen Bill",
          blurb: "Totals, GST, a student discount and a fair split: every operator in one real program." },
        { unitId: "Unit5_T", title: "Theory Corner",
          blurb: "\"List and explain the various types of operators\": the exam answer, type by type." },
      ],
    },
    {
      moduleId:    "M6",
      moduleTitle: "Decisions & Loops: Programs That Choose and Repeat",
      icon:        "",
      blurb: "Pass or fail? Print the table 10 times or 1000? Teach your program to pick a road and to go round again, then crack every classic exam program.",
      units: [
        { unitId: "Unit6_1", title: "Fork in the Road: if, else, else if",
          blurb: "Positive or negative, largest of three, grade O to F. Watch a marks slider light up one rung of the ladder." },
        { unitId: "Unit6_2", title: "The Menu: switch",
          blurb: "Press 1 to add, 2 to subtract. One switch replaces a tower of ifs, until a missing break falls through." },
        { unitId: "Unit6_3", title: "Going Round: while, do-while, for",
          blurb: "Five hundred println lines or four lines of loop? Step through every round, and meet the loop that always runs once." },
        { unitId: "Unit6_4", title: "Number Tricks: Digit by Digit",
          blurb: "Factorial, Fibonacci, reverse, palindrome, Armstrong: peel a number apart with % 10 and / 10." },
        { unitId: "Unit6_5", title: "Escape Hatches: break and continue",
          blurb: "Stop the search the moment you find it, skip the rounds you don't want. Then: is 97 prime?" },
        { unitId: "Unit6_6", title: "Capstone: The Number Detective",
          blurb: "Give it any number: prime? palindrome? Armstrong? A menu, a switch and every loop in one program." },
        { unitId: "Unit6_T", title: "Theory Corner",
          blurb: "\"Explain control statements\", entry vs exit controlled, break vs continue: exam answers, part by part." },
      ],
    },
    {
      moduleId:    "M6.5",
      label:       "THINKING I",
      moduleTitle: "Computational Thinking I: Thinking in Algorithms",
      icon:        "",
      blurb: "You know the tools. Now learn the plan: four moves that turn any number problem into steps, then into Java.",
      units: [
        { unitId: "UnitCT1_1", title: "The Four Moves: From Problem to Program",
          blurb: "Is 28 perfect? Break it down, spot the pattern, write the algorithm, dry-run it, then code it." },
        { unitId: "UnitCT1_2", title: "Euclid's Loop: GCD and LCM",
          blurb: "A 2300-year-old algorithm beats trying every number, and turns 3.125 into 25/8." },
        { unitId: "UnitCT1_3", title: "Patterns: Loops Inside Loops",
          blurb: "One loop makes a column. Put a loop inside it and triangles, staircases and Floyd's triangle appear." },
        { unitId: "UnitCT1_4", title: "Capstone: Crack It Yourself",
          blurb: "How many primes up to 50, and what do they add up to? No new Java: you plan it, dry-run it, code it." },
      ],
    },
    // ── Class tests. Off until the teacher opens the module in the admin console
    // on the day of the test (and switches it off again afterwards). A test is
    // optional: it stays out of the course % and the certificate rules.
    // `test: true` gives the unit the TEST chip on the Dashboard.
    {
      moduleId:    "CA3",
      label:       "CA3 TEST",
      moduleTitle: "CA3 Component 1 Quiz",
      icon:        "",
      defaultOff:  true,
      blurb: "Two class tests, 15 questions each (Test 1: 15 minutes, Test 2: 20 minutes), on Modules 1 to 6 and Thinking I. One attempt each: sign in first.",
      units: [
        { unitId: "UnitCA3_1", title: "Test 1: Java Syntax", optional: true, test: true, tag: "TEST 1 · 15 QUESTIONS · 15 MIN",
          blurb: "How well do you know the language? Program structure, types, casting, operators, if, switch and loops." },
        { unitId: "UnitCA3_2", title: "Test 2: Logic and Tracing", optional: true, test: true, tag: "TEST 2 · 15 QUESTIONS · 20 MIN",
          blurb: "Follow a program the way Java does: what every line does to the variables, in order." },
      ],
    },
    {
      moduleId:    "M7",
      moduleTitle: "Arrays: One Name, a Hundred Values",
      icon:        "",
      blurb: "Let the user type the values, then ask: sixty students' marks in sixty variables? Never. Line them up in one array, walk the row, then step up to rows and columns and crack every matrix program.",
      units: [
        { unitId: "Unit7_0", title: "Ask the User: Keyboard Input with Scanner",
          blurb: "Stop writing values into the code. import, new Scanner(System.in), nextInt and nextLine, and the leftover Enter that eats your next line." },
        { unitId: "Unit7_1", title: "One Name, Many Boxes: Arrays",
          blurb: "Declare, create, fill. Watch the boxes appear on the heap, then ask for box 5 of 5 and meet Java's loudest exception." },
        { unitId: "Unit7_2", title: "Walking the Row: Sum, Average, Largest",
          blurb: "One loop, every box: total the marks, dodge the 409 / 5 trap, and find the topper without starting max at 0." },
        { unitId: "Unit7_3", title: "Search, Reverse, Sort",
          blurb: "Find a roll number and break, flip the row with two-ended swaps, and watch big numbers bubble to the top." },
        { unitId: "Unit7_4", title: "Rows and Columns: 2-D Arrays",
          blurb: "A seating chart in one variable: m[row][col], an array of arrays, and the nested loop that walks it like a clock." },
        { unitId: "Unit7_5", title: "Matrix Programs: Add, Subtract, Diagonals",
          blurb: "Partners in the same seat add up. Then r == c and r + c == n − 1: both diagonals in one loop." },
        { unitId: "Unit7_6", title: "Capstone: The Marks Register",
          blurb: "Four students, three subjects: totals, averages, the topper and each subject's best, all from one 2-D array." },
        { unitId: "Unit7_T", title: "Theory Corner",
          blurb: "\"Describe arrays and their types\", 1-D vs 2-D, C arrays vs Java arrays: exam answers, part by part." },
      ],
    },
    // The Toolkit (2026-12-22): Java's ready-made classes the lab needs (wrappers,
    // String, Math, BigDecimal/BigInteger, ArrayList), between syllabus Unit I and II.
    // Open to everyone. The lab's Build it up idea cards link here.
    {
      moduleId:    "TK",
      label:       "TOOLKIT",
      moduleTitle: "Toolkit: Java's Ready-Made Classes",
      icon:        "",
      blurb: "You don't build everything yourself. Java ships with a toolbox: boxes for numbers, tools for text and maths, exact money, and a list that grows. Learn the tools the lab programs use.",
      units: [
        { unitId: "UnitTK_1", title: "An int in a Box: Wrapper Classes",
          blurb: "ArrayList<int> won't compile. Meet Integer and Double, watch Java box and unbox for you, and turn \"85\" into 85." },
        { unitId: "UnitTK_2", title: "Strings Have Tools: String Methods",
          blurb: "length, charAt, equals, indexOf, substring: pull an email apart, and find out why == said two equal names differ." },
        { unitId: "UnitTK_3", title: "Ready-Made Maths: The Math Class",
          blurb: "2 ^ 3 is 1, not 8. pow, sqrt, abs, max and round, and why Math.round(-2.5) is -2." },
        { unitId: "UnitTK_4", title: "Exact Numbers: BigDecimal and BigInteger",
          blurb: "0.1 + 0.2 is 0.30000000000000004. Money that adds up to the paisa, and 25! without overflow." },
        { unitId: "UnitTK_5", title: "A Row That Grows: ArrayList",
          blurb: "An array is full at 5. An ArrayList just grows: add, get, set, remove, and the remove(1) trap." },
        { unitId: "UnitTK_6", title: "Capstone: The Stationery Shop Bill",
          blurb: "Type \"pen 2 12.50\" and the program reads the text, prices it exactly and adds up the bill. Every tool in one program." },
      ],
    },
    // The Unit I retest (2026-12-21): for students who want to improve their CA3
    // Component 1 mark. `retestOf`: on the class dashboard its mark, scaled to the
    // total of those tests, replaces their sum when it is higher.
    {
      moduleId:    "CA3R",
      label:       "CA3 RETEST",
      moduleTitle: "CA3 Component 1 Retest",
      icon:        "",
      defaultOff:  true,
      blurb: "A second chance at CA3 Component 1: one test on all of Unit I (Modules 1 to 7 and Thinking I, arrays included), 40 questions in 45 minutes. If it is higher, it replaces your Test 1 + Test 2 mark. One attempt: sign in first.",
      units: [
        { unitId: "UnitCA3_3", title: "Retest: All of Unit I", optional: true, test: true, retestOf: ["UnitCA3_1", "UnitCA3_2"],
          tag: "RETEST · 40 QUESTIONS · 45 MIN",
          blurb: "20 Syntax and 20 Logic questions, mixed: correct Java, tracing, Scanner and arrays. You see your Syntax and Logic scores at the end." },
      ],
    },
    {
      moduleId:    "CA3A",
      label:       "CA3 ASSIGNMENT",
      moduleTitle: "CA3 Component 2 Assignment",
      icon:        "",
      defaultOff:  true,
      blurb: "Two assignments on syllabus Unit I (Modules 1 to 7 and Thinking I), 20 questions each: 10 to choose the answer, 10 programs to write. Everyone can finish: a wrong answer brings a hint, and any program can be guided line by line. One sitting each: sign in first.",
      units: [
        { unitId: "UnitCA3A_1", title: "Assignment 1: Java Syntax", optional: true, test: true, tag: "ASSIGNMENT 1 · 20 QUESTIONS · 60 MIN",
          blurb: "Program structure, types, casting, operators, if, switch, loops, Scanner and arrays: choose the right Java, then write it." },
        { unitId: "UnitCA3A_2", title: "Assignment 2: Logic and Coding", optional: true, test: true, tag: "ASSIGNMENT 2 · 20 QUESTIONS · 120 MIN",
          blurb: "Trace programs the way Java does, then write ten programs that think: digits, primes, patterns, searching and arrays." },
      ],
    },
    {
      moduleId:    "M8",
      moduleTitle: "Building Classes: Methods, Constructors and Access",
      icon:        "",
      blurb: "Your objects only held data so far. Teach them to act, to be born ready, to guard their own fields, and to share what the whole class needs.",
      units: [
        { unitId: "Unit8_1", title: "Teach It to Do Things: Methods",
          blurb: "Change the pass mark in one place, not sixty. Parameters in, a value out, and a stack frame that vanishes on return." },
        { unitId: "Unit8_2", title: "Where Variables Live: Scope and Lifetime",
          blurb: "Why main can't see a method's local, why name = name does nothing, and how long every variable really lives." },
        { unitId: "Unit8_3", title: "Born Ready: Constructors",
          blurb: "new Student(\"Asha\", 19) and the object arrives filled in. Default, parameterised, copy, and the void that breaks them all." },
        { unitId: "Unit8_4", title: "Lock the Fields: Access Specifiers",
          blurb: "Anyone can type a.balance = -5000. Until private. Four levels of access, and setters that say no." },
        { unitId: "Unit8_5", title: "No Object Needed: Static and Factory Methods",
          blurb: "Math.sqrt without a Math object, one counter every student shares, and Pizza.margherita() instead of four mystery arguments." },
        { unitId: "Unit8_6", title: "Capstone: The Bank",
          blurb: "Private balances, numbered accounts, a factory front door, and withdrawals that refuse to overdraw. Try to cheat it." },
        { unitId: "Unit8_T", title: "Theory Corner",
          blurb: "Constructors and their types, access specifiers, static vs instance, local vs instance: exam answers, part by part." },
      ],
    },
    {
      moduleId:    "M9",
      moduleTitle: "Inheritance: Families of Classes",
      icon:        "",
      blurb: "Student, Staff and Guest all copy the same lines. Write them once in a parent, pass them down, and sign contracts your classes must keep.",
      units: [
        { unitId: "Unit9_1", title: "Write It Once: extends",
          blurb: "One change, three classes to edit. Unless they all extend Person. The IS-A test, and one object with two parts." },
        { unitId: "Unit9_2", title: "Calling the Parent: super",
          blurb: "Who builds the Person part of a Student? super(name), parents built first, and a child that rewrites a parent's method." },
        { unitId: "Unit9_3", title: "Types of Inheritance",
          blurb: "Single, multilevel, hierarchical, and the diamond Java refuses to draw. Walk up the family tree to find a method." },
        { unitId: "Unit9_4", title: "Abstract Classes and final",
          blurb: "What is the area of a \"shape\"? abstract forces every child to answer, and final says: no more changes." },
        { unitId: "Unit9_5", title: "Interfaces: Sign the Contract",
          blurb: "UPI, card, cash: the checkout doesn't care, as long as you can pay(). implements, many interfaces, and abstract class vs interface." },
        { unitId: "Unit9_6", title: "Capstone: College People",
          blurb: "Abstract Person, Student and Staff, a Payable contract and one loop that greets everyone. The whole module in one program." },
        { unitId: "Unit9_T", title: "Theory Corner",
          blurb: "\"Explain inheritance and its types\", abstract class vs interface, three uses of final: exam answers, part by part." },
      ],
    },
    // The Unit II class tests and their retest (2026-12-24), like CA3 and CA3R:
    // off until the teacher opens them, out of the course %.
    {
      moduleId:    "T2",
      label:       "UNIT II TEST",
      moduleTitle: "Unit II Tests",
      icon:        "",
      defaultOff:  true,
      blurb: "Two class tests, 15 questions each (Test 1: 15 minutes, Test 2: 20 minutes), on Modules 8 and 9. One attempt each: sign in first.",
      units: [
        { unitId: "UnitT2_1", title: "Unit II Test 1: Java Syntax", optional: true, test: true, tag: "TEST 1 · 15 QUESTIONS · 15 MIN",
          blurb: "Is this correct Java? Methods, constructors, access, static, inheritance, abstract classes, final and interfaces." },
        { unitId: "UnitT2_2", title: "Unit II Test 2: Logic and Tracing", optional: true, test: true, tag: "TEST 2 · 15 QUESTIONS · 20 MIN",
          blurb: "Follow the objects: which method runs, and what it does to each object, in order." },
      ],
    },
    {
      moduleId:    "T2R",
      label:       "UNIT II RETEST",
      moduleTitle: "Unit II Retest",
      icon:        "",
      defaultOff:  true,
      blurb: "A second chance at the Unit II tests: one test on Modules 8 and 9, 40 questions in 45 minutes. If it is higher, it replaces your Test 1 + Test 2 mark. One attempt: sign in first.",
      units: [
        { unitId: "UnitT2_3", title: "Retest: All of Unit II", optional: true, test: true, retestOf: ["UnitT2_1", "UnitT2_2"],
          tag: "RETEST · 40 QUESTIONS · 45 MIN",
          blurb: "20 Syntax and 20 Logic questions, mixed. You see your Syntax and Logic scores at the end." },
      ],
    },
    // The Unit II assignments (2026-12-24), like CA3A: off until the teacher opens
    // them, out of the course %. Goes right after module T2R (before M10).
    {
      moduleId:    "T2A",
      label:       "UNIT II ASSIGNMENT",
      moduleTitle: "Unit II Assignments",
      icon:        "",
      defaultOff:  true,
      blurb: "Two assignments on syllabus Unit II (Modules 8 and 9), 20 questions each: 10 to choose the answer, 10 programs to write. Everyone can finish: a wrong answer brings a hint, and any program can be guided line by line. One sitting each: sign in first.",
      units: [
        { unitId: "UnitT2A_1", title: "Unit II Assignment 1: Java Syntax", optional: true, test: true, tag: "ASSIGNMENT 1 · 20 QUESTIONS · 60 MIN",
          blurb: "Methods, constructors, private fields, static, extends and super, abstract classes and interfaces: choose the right Java, then write it." },
        { unitId: "UnitT2A_2", title: "Unit II Assignment 2: Logic and Coding", optional: true, test: true, tag: "ASSIGNMENT 2 · 20 QUESTIONS · 120 MIN",
          blurb: "Follow the objects, then write ten programs that think: marks, a cash machine, primes, cabs, parcels, wages and offers." },
      ],
    },
    {
      moduleId:    "M10",
      moduleTitle: "Polymorphism and Exceptions",
      icon:        "",
      blurb: "One name that does many jobs, one call that adapts to any object, and programs that stumble without falling over.",
      units: [
        { unitId: "Unit10_1", title: "One Name, Many Jobs: Overloading",
          blurb: "C needs abs, labs and fabs. Java needs one name. Change the parameters, never just the return type." },
        { unitId: "Unit10_2", title: "Overloaded Constructors and this(...)",
          blurb: "Three ways to admit a student, one place that does the work, and the call so balanced Java calls it ambiguous." },
        { unitId: "Unit10_3", title: "Overriding: One Call, Many Behaviours",
          blurb: "Animal a = new Dog(); a.sound(); prints Woof. The variable says what you may call; the object says what runs." },
        { unitId: "Unit10_4", title: "When Things Go Wrong: try, catch, finally",
          blurb: "Divide by zero and the program dies. Catch it, say something useful, and let finally clean up either way." },
        { unitId: "Unit10_5", title: "throw, throws and Your Own Exceptions",
          blurb: "A withdrawal bigger than the balance isn't a Java error until you make it one. Watch it rise up the call stack." },
        { unitId: "Unit10_6", title: "Capstone: The Ticket Counter",
          blurb: "Tickets that price themselves, a book() for one or for a group, and a SoldOutException. Try to overbook the hall." },
        { unitId: "Unit10_7", title: "The Object Class: Every Class's Parent",
          blurb: "Print a Student and get Student@1b6d3586. Meet Object, then override toString, equals and hashCode so two equal players really are equal." },
        { unitId: "Unit10_T", title: "Theory Corner",
          blurb: "Overloading vs overriding, checked vs unchecked, throw vs throws, final vs finally: exam answers, part by part." },
      ],
    },
    {
      moduleId:    "M11",
      moduleTitle: "Threads: Two Things at Once",
      icon:        "",
      blurb: "Print hall tickets and answer the window at the same time. Start threads, wait for them, and stop them treading on each other's data.",
      units: [
        { unitId: "Unit11_1", title: "Two Things at Once: Threads and the Thread Class",
          blurb: "main does one thing at a time. extends Thread, run(), and the one call that really makes a new thread: start()." },
        { unitId: "Unit11_2", title: "Runnable, join() and sleep()",
          blurb: "Your class already has a parent? Implement Runnable. Hand one job to many threads, pause them, and wait for them to finish." },
        { unitId: "Unit11_3", title: "A Thread's Life Cycle",
          blurb: "NEW, RUNNABLE, BLOCKED, WAITING, TERMINATED. Drive a thread from birth to end, then ask it where it is." },
        { unitId: "Unit11_4", title: "The Race: synchronized",
          blurb: "Two threads, one counter, 2000 additions, and the answer is 1497. Find the lost updates, then lock them out." },
        { unitId: "Unit11_5", title: "Deadlock and ReentrantLock",
          blurb: "Asha has the pen, Ravi has the book, and nobody lets go. Then a lock you take, try and hand back yourself." },
        { unitId: "Unit11_6", title: "Classes Inside Classes: Nested and Inner",
          blurb: "A Runnable that lives inside the Bank whose balance it changes. Static nested, inner, local and anonymous classes." },
        { unitId: "Unit11_7", title: "Capstone: The Ticket Rush",
          blurb: "Fifty seats, three booking windows, one rush. Oversell the hall, then make every ticket count." },
        { unitId: "Unit11_T", title: "Theory Corner",
          blurb: "Thread life cycle, two ways to make a thread, synchronization, ReentrantLock and deadlock: exam answers, part by part." },
      ],
    },
    // The Unit III class tests and their retest (2026-12-24), like CA3 and CA3R:
    // off until the teacher opens them, out of the course %.
    {
      moduleId:    "T3",
      label:       "UNIT III TEST",
      moduleTitle: "Unit III Tests",
      icon:        "",
      defaultOff:  true,
      blurb: "Two class tests, 15 questions each (Test 1: 15 minutes, Test 2: 20 minutes), on Modules 10 and 11. One attempt each: sign in first.",
      units: [
        { unitId: "UnitT3_1", title: "Unit III Test 1: Java Syntax", optional: true, test: true, tag: "TEST 1 · 15 QUESTIONS · 15 MIN",
          blurb: "Is this correct Java? Overloading, overriding, exceptions, threads, synchronized, locks and nested classes." },
        { unitId: "UnitT3_2", title: "Unit III Test 2: Logic and Tracing", optional: true, test: true, tag: "TEST 2 · 15 QUESTIONS · 20 MIN",
          blurb: "Which version runs, where the exception goes, and what each thread does, in order." },
      ],
    },
    {
      moduleId:    "T3R",
      label:       "UNIT III RETEST",
      moduleTitle: "Unit III Retest",
      icon:        "",
      defaultOff:  true,
      blurb: "A second chance at the Unit III tests: one test on Modules 10 and 11, 40 questions in 45 minutes. If it is higher, it replaces your Test 1 + Test 2 mark. One attempt: sign in first.",
      units: [
        { unitId: "UnitT3_3", title: "Retest: All of Unit III", optional: true, test: true, retestOf: ["UnitT3_1", "UnitT3_2"],
          tag: "RETEST · 40 QUESTIONS · 45 MIN",
          blurb: "20 Syntax and 20 Logic questions, mixed. You see your Syntax and Logic scores at the end." },
      ],
    },
    // The Unit III class assignments (2026-12-24), like CA3A. Insert after Module 11
    // (and after the Unit III tests and retest), before Module 12.
    {
      moduleId:    "T3A",
      label:       "UNIT III ASSIGNMENT",
      moduleTitle: "Unit III Assignments",
      icon:        "",
      defaultOff:  true,
      blurb: "Two assignments on syllabus Unit III (Modules 10 and 11), 20 questions each: 10 to choose the answer, 10 programs to write. Everyone can finish: a wrong answer brings a hint, and any program can be guided line by line. One sitting each: sign in first.",
      units: [
        { unitId: "UnitT3A_1", title: "Unit III Assignment 1: Java Syntax", optional: true, test: true, tag: "ASSIGNMENT 1 · 20 QUESTIONS · 60 MIN",
          blurb: "Overloading, overriding, this and super, exceptions, threads and locks: choose the right Java, then write it." },
        { unitId: "UnitT3A_2", title: "Unit III Assignment 2: Logic and Coding", optional: true, test: true, tag: "ASSIGNMENT 2 · 20 QUESTIONS · 120 MIN",
          blurb: "Trace which method runs and where an exception goes, then write ten programs that think: your own exceptions, shared adding, locks and inner classes." },
      ],
    },
    {
      moduleId:    "M12",
      moduleTitle: "Files, Copies and Generics",
      icon:        "",
      blurb: "Close the program and the marks are still there. Save objects in files, copy them properly, look inside a class, and write one class for every type.",
      units: [
        { unitId: "Unit12_1", title: "Memory That Stays: Writing and Reading Files",
          blurb: "End the program and every variable is gone. A file isn't. Write a diary, close it, and read it back." },
        { unitId: "Unit12_2", title: "Files at Work: Append, Ask, Read Records",
          blurb: "One small true decides whether the old lines live. Then turn Asha,91 into an average and a topper." },
        { unitId: "Unit12_3", title: "Copy That! Shallow and Deep Cloning",
          blurb: "Change the copy's city and the original moves house too. Find the shared arrow, then cut it." },
        { unitId: "Unit12_4", title: "Java in the Mirror: Reflection",
          blurb: "Ask any object for its class, its fields and its methods, and press a button whose name you only just heard." },
        { unitId: "Unit12_5", title: "Freeze an Object: Serialization",
          blurb: "One call saves a whole player in game.dat, one call brings it back. The password stays out: transient." },
        { unitId: "Unit12_6", title: "One Class, Any Type: Generics",
          blurb: "What do the < > in ArrayList<String> do? Write your own Box<T>, and one method that finds the largest of anything." },
        { unitId: "Unit12_7", title: "Capstone: The Register That Remembers",
          blurb: "Save the class, load it tomorrow, correct a mark, keep the old record, and print a report for the office." },
        { unitId: "Unit12_T", title: "Theory Corner",
          blurb: "File handling, shallow vs deep cloning, reflection, serialization and generics: exam answers, part by part." },
      ],
    },
    // The Unit IV class tests and their retest (2026-12-24), like CA3 and CA3R:
    // off until the teacher opens them, out of the course %. Insert after module M12.
    {
      moduleId:    "T4",
      label:       "UNIT IV TEST",
      moduleTitle: "Unit IV Tests",
      icon:        "",
      defaultOff:  true,
      blurb: "Two class tests, 15 questions each (Test 1: 15 minutes, Test 2: 20 minutes), on Module 12. One attempt each: sign in first.",
      units: [
        { unitId: "UnitT4_1", title: "Unit IV Test 1: Java Syntax", optional: true, test: true, tag: "TEST 1 · 15 QUESTIONS · 15 MIN",
          blurb: "Is this correct Java? Files, cloning, reflection, serialization and generics." },
        { unitId: "UnitT4_2", title: "Unit IV Test 2: Logic and Tracing", optional: true, test: true, tag: "TEST 2 · 15 QUESTIONS · 20 MIN",
          blurb: "Follow the data: what goes into the file, which copy shares what, and what comes back." },
      ],
    },
    {
      moduleId:    "T4R",
      label:       "UNIT IV RETEST",
      moduleTitle: "Unit IV Retest",
      icon:        "",
      defaultOff:  true,
      blurb: "A second chance at the Unit IV tests: one test on Module 12, 40 questions in 45 minutes. If it is higher, it replaces your Test 1 + Test 2 mark. One attempt: sign in first.",
      units: [
        { unitId: "UnitT4_3", title: "Retest: All of Unit IV", optional: true, test: true, retestOf: ["UnitT4_1", "UnitT4_2"],
          tag: "RETEST · 40 QUESTIONS · 45 MIN",
          blurb: "20 Syntax and 20 Logic questions, mixed. You see your Syntax and Logic scores at the end." },
      ],
    },
    // The Unit IV assignments (2026-12-24), like CA3A: off until the teacher opens them.
    {
      moduleId:    "T4A",
      label:       "UNIT IV ASSIGNMENT",
      moduleTitle: "Unit IV Assignments",
      icon:        "",
      defaultOff:  true,
      blurb: "Two assignments on syllabus Unit IV (Module 12), 20 questions each: 10 to choose the answer, 10 programs to write. Everyone can finish: a wrong answer brings a hint, and any program can be guided line by line. One sitting each: sign in first.",
      units: [
        { unitId: "UnitT4A_1", title: "Unit IV Assignment 1: Java Syntax", optional: true, test: true, tag: "ASSIGNMENT 1 · 20 QUESTIONS · 60 MIN",
          blurb: "Files, cloning, reflection, serialization and generics: choose the right Java, then write it." },
        { unitId: "UnitT4A_2", title: "Unit IV Assignment 2: Logic and Coding", optional: true, test: true, tag: "ASSIGNMENT 2 · 20 QUESTIONS · 120 MIN",
          blurb: "Trace programs the way Java does, then write ten programs that think: search a file, copy bytes, deep copies, saved lists and generic classes." },
      ],
    },
    {
      moduleId:    "M13",
      moduleTitle: "Windows, Colours and Clicks",
      icon:        "",
      blurb: "Your programs get a face. Open real windows, dress them in fonts and colours, draw on them, arrange them, and make them answer a click.",
      units: [
        { unitId: "Unit13_1", title: "A Window of Your Own: Frames",
          blurb: "Five lines, and a real window with your name on it opens. Leave one out, and it hides in the dark." },
        { unitId: "Unit13_2", title: "Dress the Words: Fonts",
          blurb: "Serif or SansSerif, bold or italic, 12 or 48: one object holds all three choices. Swap two of them and nobody can read it." },
        { unitId: "Unit13_3", title: "Mix Your Own: Colours",
          blurb: "Red, green, blue, each from 0 to 255. Mix a navy badge and find out why a label hides its background." },
        { unitId: "Unit13_4", title: "Draw It Yourself: Shapes",
          blurb: "Swing hands you a pen called g. Draw a house, rescue a missing sun, and paint the tricolour." },
        { unitId: "Unit13_5", title: "Who Sits Where? Layout Managers",
          blurb: "Flow, Border and Grid seat the parts for you, and seat them again when the window grows." },
        { unitId: "Unit13_6", title: "Click! Event Handling",
          blurb: "A click makes an event, the event finds its listener, and the listener is your code. If it signed up." },
        { unitId: "Unit13_7", title: "Mouse and Keys",
          blurb: "Leave a dot where you click, steer a box with the arrow keys, and never forget repaint()." },
        { unitId: "Unit13_8", title: "Capstone: The Canteen Poll",
          blurb: "Tea, coffee or juice? Three buttons, three growing bars and a winner: all six topics in one window." },
        { unitId: "Unit13_T", title: "Theory Corner",
          blurb: "Frames, fonts and colours, shapes, layout managers and event handling: exam answers, part by part." },
      ],
    },
    // The Unit V class tests and their retest (2026-12-24), like T2 and T2R:
    // off until the teacher opens them, out of the course %.
    {
      moduleId:    "T5",
      label:       "UNIT V TEST",
      moduleTitle: "Unit V Tests",
      icon:        "",
      defaultOff:  true,
      blurb: "Two class tests, 15 questions each (Test 1: 15 minutes, Test 2: 20 minutes), on Module 13. One attempt each: sign in first.",
      units: [
        { unitId: "UnitT5_1", title: "Unit V Test 1: Java Syntax", optional: true, test: true, tag: "TEST 1 · 15 QUESTIONS · 15 MIN",
          blurb: "Is this correct Java? Frames, fonts, colours, shapes, layouts, events, mouse and keys." },
        { unitId: "UnitT5_2", title: "Unit V Test 2: Logic and Tracing", optional: true, test: true, tag: "TEST 2 · 15 QUESTIONS · 20 MIN",
          blurb: "Follow the clicks: what the window shows and what is printed, step by step." },
      ],
    },
    {
      moduleId:    "T5R",
      label:       "UNIT V RETEST",
      moduleTitle: "Unit V Retest",
      icon:        "",
      defaultOff:  true,
      blurb: "A second chance at the Unit V tests: one test on Module 13, 40 questions in 45 minutes. If it is higher, it replaces your Test 1 + Test 2 mark. One attempt: sign in first.",
      units: [
        { unitId: "UnitT5_3", title: "Retest: All of Unit V", optional: true, test: true, retestOf: ["UnitT5_1", "UnitT5_2"],
          tag: "RETEST · 40 QUESTIONS · 45 MIN",
          blurb: "20 Syntax and 20 Logic questions, mixed. You see your Syntax and Logic scores at the end." },
      ],
    },
    // The Unit V assignments (2026-12-24), like CA3A: off until the teacher opens them.
    {
      moduleId:    "T5A",
      label:       "UNIT V ASSIGNMENT",
      moduleTitle: "Unit V Assignments",
      icon:        "",
      defaultOff:  true,
      blurb: "Two assignments on syllabus Unit V (Module 13), 20 questions each: 10 to choose the answer, 10 programs to write, most of them with a real window. Everyone can finish: a wrong answer brings a hint, and any program can be guided line by line. One sitting each: sign in first.",
      units: [
        { unitId: "UnitT5A_1", title: "Unit V Assignment 1: Java Syntax", optional: true, test: true, tag: "ASSIGNMENT 1 · 20 QUESTIONS · 60 MIN",
          blurb: "Frames, panels, fonts, colours, shapes, layouts and listeners: choose the right Java, then build ten small windows." },
        { unitId: "UnitT5A_2", title: "Unit V Assignment 2: Logic and Coding", optional: true, test: true, tag: "ASSIGNMENT 2 · 20 QUESTIONS · 120 MIN",
          blurb: "Trace clicks, colours and coordinates, then write ten windows that react: buttons, lists, drawings from loops, the mouse and the keys." },
      ],
    },
    // ── The lab (CSE23CL105). Off until the teacher switches it on in the admin
    // console, experiment by experiment. All its code is in src/lab/: to leave the
    // lab out of a copy, delete this module and the src/lab folder (TEACHERS_GUIDE.md).
    {
      moduleId:    "LAB",
      moduleTitle: "OOP with Java Laboratory",
      label:       "LAB",
      icon:        "",
      labRecord:   true,
      defaultOff:  true,
      guestsOpen:  true,   // guests see every experiment; signed-in students follow the switches
      blurb: "The lab experiments. Read the aim, put the algorithm in order, then type the program yourself: no pasting.",
      units: [
        { unitId: "LabExp1", title: "Decimal to Fraction", defaultOff: true,
          blurb: "3.125 is 25/8. BigDecimal reads the digits, Euclid's GCD cuts the fraction down." },
        { unitId: "LabExp2", title: "Stack: Push and Pop", defaultOff: true,
          blurb: "Last in, first out. An array, a top index, and the overflow and underflow checks." },
        { unitId: "LabExp3", title: "IntegerList: sort, max, min, sum, avg", defaultOff: true,
          blurb: "One class around an ArrayList: bubble sort, largest, smallest, total and average." },
        { unitId: "LabExp4", title: "Cricket Player: toString and equals", defaultOff: true,
          blurb: "Two players with the same data: == says false, your equals() says true." },
        { unitId: "LabExp5", title: "Two Threads: Thread and Runnable", defaultOff: true,
          blurb: "One thread counts up, one counts down. start(), join(), and who prints first." },
        { unitId: "LabExp6", title: "Student to File and Back", defaultOff: true,
          blurb: "Write a Student object into student.dat, then a second program reads it back." },
        { unitId: "LabExp7", title: "Thread Synchronisation", defaultOff: true,
          blurb: "Two threads, one counter, 20000 increments. Watch updates vanish, then add synchronized." },
        { unitId: "LabExp8", title: "Shallow and Deep Cloning", defaultOff: true,
          blurb: "Change the original's city. The shallow copy moves with it; the deep copy stays home." },
        { unitId: "LabExp9", title: "Currency Converter (GUI)", defaultOff: true,
          blurb: "A real Swing window in your browser: type an amount, pick two currencies, click Convert." },
        { unitId: "LabExp10", title: "Fonts and Colours (GUI)", defaultOff: true,
          blurb: "Serif or Monospaced, bold or italic, blue on yellow: a window that restyles its own text." },
      ],
    },
  ],
};

export default COURSE_CONFIG;
