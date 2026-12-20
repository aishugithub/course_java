"""Make the copy of the Unit II deck for other teachers: every Foothold reference removed.
The original (Aishu's own) deck is only read, never written.

Usage (from the repo root):
  python tools/deck-unit2-for-teachers.py "javacoursedocument/Unit 2/Unit_2_Java_Encapsulation_Inheritance_Abstraction.pptx" "javacoursedocument/Unit 2/Unit_2_Java_Encapsulation_Inheritance_Abstraction_for_teachers.pptx"

Slide labels are replaced by exact text (the script stops if one is no longer found);
speaker notes of the slides in N are replaced as a whole."""
import re, sys
from pptx import Presentation

SRC, DST = sys.argv[1], sys.argv[2]
p = Presentation(SRC)

# ---------- slide text: (slide, shape name) -> {old run text: new run text}
SLIDE = {
    (1, "Text 13"): {"FOOTHOLD MODULES 8 AND 9": "WITH SPEAKER NOTES"},
    (2, "Text 3"): {"MODULE 8  •  CLASSES THAT PROTECT THEMSELVES": "PART A  •  CLASSES THAT PROTECT THEMSELVES"},
    (2, "Text 8"): {"S15  •  Lesson 8.1": "S15"},
    (2, "Text 13"): {"S16  •  Lesson 8.2": "S16"},
    (2, "Text 18"): {"S17  •  Lesson 8.3": "S17"},
    (2, "Text 23"): {"S19  •  Lesson 8.4": "S19"},
    (2, "Text 28"): {"S20  •  Lesson 8.5": "S20"},
    (2, "Text 33"): {"S18  •  Lesson 8.5": "S18"},
    (2, "Text 38"): {"  •  Lesson 8.6": "S15 + S20"},
    (2, "Text 40"): {"MODULE 9  •  FAMILIES OF CLASSES": "PART B  •  FAMILIES OF CLASSES"},
    (2, "Text 45"): {"S21-22  •  9.1 to 9.3": "S21-22"},
    (2, "Text 50"): {"S24  •  Lesson 9.4": "S24"},
    (2, "Text 55"): {"S23  •  Lesson 9.5": "S23"},
    (2, "Text 60"): {"  •  Lesson 9.6": "S21 to S24"},
    (2, "Text 65"): {"  •  8.T and 9.T": "Revision"},
    (2, "Text 66"): {"The order follows Foothold, so factory methods come after static methods and abstract classes come before interfaces. Session numbers are from the course plan.":
                     "Factory methods come after static methods (a factory method is a static method), and abstract classes come before interfaces. Session numbers are from the course plan."},
    (3, "Text 4"): {"CLASS: STUDENT (LESSON 3.1)": "CLASS: STUDENT (UNIT I)"},
    (3, "Text 15"): {"→ Module 8": "→ S15 to S20"},
    (3, "Text 20"): {"→ Lessons 9.4, 9.5": "→ S23, S24"},
    (3, "Text 25"): {"→ Lessons 9.1 to 9.3": "→ S21, S22"},
    (5, "Text 14"): {"Who may call it. public = anyone (Lesson 8.4).": "Who may call it. public = anyone (S19)."},
    (44, "Text 5"): {"Groups get 12 statement cards (from Foothold 9.5) and sort them into two columns: abstract class or interface. Then compare with this table.":
                     "Groups get 12 statement cards (listed in the notes) and sort them into two columns: abstract class or interface. Then compare with this table."},
    (7, "Text 13"): {"HANDS-ON (FOOTHOLD 8.1, CODE IT)": "HANDS-ON (LAB, 15 TO 20 MIN)"},
    (20, "Text 13"): {"HANDS-ON (FOOTHOLD 8.4, CODE IT)": "HANDS-ON (LAB)"},
    (27, "Text 20"): {"HANDS-ON (FOOTHOLD 8.5, CODE IT)": "HANDS-ON (LAB)"},
    (28, "Text 1"): {"LESSON 8.6  •  CAPSTONE": "S15 + S20  •  CAPSTONE"},
    (28, "Text 10"): {"private fields  (8.4)": "private fields  (S19)"},
    (28, "Text 12"): {"static counter  (8.5)": "static counter  (S20)"},
    (28, "Text 14"): {"private constructor + factory  (8.3, 8.5)": "private constructor + factory  (S17, S18)"},
    (28, "Text 16"): {"this.owner = owner  (8.2)": "this.owner = owner  (S16)"},
    (28, "Text 18"): {"withdraw returns boolean  (8.1, 8.4)": "withdraw returns boolean  (S15, S19)"},
    (35, "Text 35"): {"THE WAY OUT: INTERFACES (LESSON 9.5)": "THE WAY OUT: INTERFACES (S23)"},
    (40, "Text 11"): {"Set once, never changed (Lesson 4.5).": "Set once, never changed (a constant)."},
    (45, "Text 1"): {"LESSON 9.6  •  CAPSTONE": "S21 TO S24  •  CAPSTONE"},
    (45, "Text 10"): {"abstract Person (9.4)": "abstract Person (S24)"},
    (45, "Text 12"): {"super(name) (9.2)": "super(name) (S21-22)"},
    (45, "Text 14"): {"hierarchical (9.3)": "hierarchical (S21-22)"},
    (45, "Text 16"): {"interface Payable (9.5)": "interface Payable (S23)"},
    (46, "Text 65"): {"20 programs in the bank, one for every topic of the unit. Each is a Foothold exercise in Lessons 8.1 to 9.6 (list in the notes).":
                      "20 programs in the bank, one for every topic of the unit. Each is on these slides or in their hands-on tasks (list in the notes)."},
    (46, "Text 66"): {"Every question has a model answer (key points and full answer) in Foothold Theory Corners 8.T and 9.T.":
                      "5 marks: the key points. 14 marks: definition, example program with output, diagram or table, conclusion."},
    (47, "Text 4"): {"MODULE 8": "ENCAPSULATION  (S15 TO S20)"},
    (47, "Text 8"): {"MODULE 9": "INHERITANCE AND ABSTRACTION  (S21 TO S24)"},
    (47, "Text 11"): {"Practise on Foothold, Modules 8 and 9:  ": "Practise in the lab: every program on these slides can be run, predicted, fixed and extended.",
                      "aishugithub.github.io/course_java": None,  # drop the link run
                      "Every program on these slides is there to run, predict, fix and extend. Next: syllabus Unit III (overloading and polymorphism).":
                      "Next: syllabus Unit III (overloading and polymorphism)."},
}
# Exam question -> session tags on slide 46
for name, tag in zip(["Text 9", "Text 14", "Text 19", "Text 24", "Text 29", "Text 34", "Text 39", "Text 44", "Text 49"],
                     ["S15", "S16", "S17", "S19", "S18, S20", "S21-22", "S23", "S23, S24", "S24"]):
    SLIDE[(46, name)] = {"8.T": tag, "9.T": tag}

# ---------- notes: full new text for every slide whose notes mention Foothold
N = {}
N[1] = """Purpose: this deck is for teachers taking syllabus Unit II (sessions 15 to 24 of the course plan). The same few example classes (Student, BankAccount, Bank, Person-Student-Staff, College People, Payable, Shape) run through the whole unit, so students meet familiar code from session to session.

How each topic is built: a real-life analogy slide, a code slide, and a predict-the-output or activity slide (activities come from the course plan's teaching notes). The notes give the answers, the board work and a hands-on lab task for each topic.

Course outcomes: CO1 (sessions 15 and 16) and CO2 (sessions 17 to 24)."""
N[2] = """Why the order differs from the course plan: static methods come before factory methods (a factory method IS a static method, so students need static first), and abstract classes come before interfaces (an interface is introduced as 'a class that is only a promise', and the abstract class vs interface comparison needs both). The session numbers on each slide still point to the course plan.

Suggested pacing: about 4 to 5 slides per 50-minute session, leaving 15 to 20 minutes for the hands-on lab tasks listed in the notes."""
N[3] = """Recap of Unit I: class Student with name, dept and introduce(), and the four pillars (ATM, car, animal family, makeSound()).

Ask (2 min): 'What is the difference between a class and an object?' Expect: the class is the blueprint, objects are made from it with new and each has its own field values.

Then point at the pillars: sessions 15 to 20 are all about encapsulation (protecting the data inside a class). Sessions 21 to 24 cover inheritance and abstraction. Polymorphism is syllabus Unit III, but students will see a preview of it in the College People capstone."""
N[4] = """Ask before showing the right-hand card: 'If the pass mark becomes 45, how many lines change on the left?' (4, and 60 for a real class). Then reveal the method version: one line changes.

Link back: in Unit I Student already had a method, introduce(). Today we learn to write our own methods with inputs and outputs.

Course plan, session 15: problem-based learning with a student/bank account class. The student example is here; the bank account problem is built up through sessions 17 to 20 and finished in the Bank capstone later in this deck."""
N[5] = """Walk left to right along the coloured header. Stress: return type comes BEFORE the name; parameters each need their own type (int a, int b, not int a, b).

Vocabulary to fix now: parameter = the variable in the header; argument = the value passed in the call.

C students: in C, float average(int a, int b, int c) is a free-standing function. In Java it lives inside a class."""
N[6] = """The slide shows the three moments that matter in the call Calc.square: the call, the method running, the return.

Draw it on the board as you talk: main's box at the bottom, square's box on top while it runs, then erase square's box on return.

Key points: the argument expression (x + 1) is evaluated BEFORE the call; the value is copied into n; locals n and r exist only while square runs.

Link to Unit I: stack = method frames and locals, heap = objects. c holds an arrow (reference) to the Calc object on the heap."""
N[7] = """Activity (predict-and-run, 5 min): cover the Answer box. Students write their prediction, compare with a neighbour, then reveal. Most will say 'outside: 15'.

Answer: inside: 15, outside: 5. Java passes the VALUE of n (a copy) into x. Changing x never touches n. This is 'pass by value'.

Gotcha fixes: add return r; / make greet() return a String / write int addTen(int x) { return x + 10; } and n = addTen(n);

Hands-on (15 to 20 min in the lab): Marks.average (change void to double and add return avg;), grade (else-if ladder, last line return 'F';), Rectangle (methods read the fields length and width; expected Area: 24 and Perimeter: 20)."""
N[8] = """Analogy: the family TV in the hall (everyone in the house can use it) vs the phone in your bedroom (only you).

Rule of thumb to write on the board: a variable can be used from its declaration to the } that closes its block.

Answers to the three questions: (1) No: msg's block closed with the for loop; using it gives 'cannot find symbol'. (2) Yes: marks is a field, the whole class sees it. (3) No: total belongs to print(); reset() has never heard of it."""
N[9] = """Board work: two columns, STACK and HEAP. Add and erase variables as you narrate the four steps.

Point out in step 2: each round of the for loop makes a brand-new msg; the previous one died at the end of the round.

C vs Java: in C, returning the address of a local array leaves a dangling pointer. In Java you cannot point at a local; objects live on the heap, so returning one is always safe.

Course plan, session 16: live debugging demonstration. Good demo: a 'best mark' loop with int best = 0 declared inside the loop (compile error when it is used after the loop, and it is reset every round)."""
N[10] = """Ask first: 'What prints on the left?' Many will say Asha. It prints null: inside setName, plain name means the parameter, so name = name copies the parameter onto itself and the field is never touched.

this.name = name appears in every constructor in session 17, so make sure every student can say what this means before moving on.

Real-life line: this is like saying 'my' name."""
N[11] = """Activity (predict-the-output + peer discussion, as in the course plan, 8 min): students write both outputs alone, then argue with a neighbour, then reveal.

Visits answer: 1 1 / 1 2 / 1 3. local is created fresh (0) on every call, so it always prints 1; field belongs to the object and keeps counting.

Student answer: Unknown / Ravi. rename copies the parameter onto itself; rename2 uses this.name, the field.

Hands-on in the lab afterwards: a counter (a field that remembers), the 'best mark' bug (move int best = 0; above the loop, expected Best: 78), a Phone class (this.brand = brand; this.price = price;)."""
N[12] = """Analogy: a new phone that comes out of the box already set up vs one you must remember to set up yourself.

Ask: 'What is wrong with the object on the left?' age is 0, not 19, and nothing warned us.

C vs Java: in C, malloc gives a struct full of garbage and you must remember to call your own init function. In Java, new always runs a constructor, so an object cannot skip its setup."""
N[13] = """The void trap: void Phone() has a return type, so it is a normal method. new Phone() uses Java's invisible default constructor, which sets nothing, so brand is null.

When Java stops giving a default constructor: as soon as you write ANY constructor yourself. Bottom-right code: the class only has Student(String n), so new Student() is a compile error ('constructor Student in class Student cannot be applied to given types')."""
N[14] = """This is also the model program for the exam question 'Explain constructors and their types'.

Parameterised: this.name = name from session 16 appears in every one of these.

Copy: contrast with b = a (Unit I), which makes two arrows to ONE object. new Student(a) makes a separate object, so b.age = 25 leaves a.age at 19. Java has no built-in copy constructor as C++ does; we write it ourselves.

Several constructors in one class = constructor overloading (more in syllabus Unit III); new picks the one whose parameters match the arguments."""
N[15] = """The steps of new: an object appears on the heap, the constructor gets a frame, the fields are set, the reference comes back.

Course plan, session 17: 'trace object creation'. Ask students to draw the heap box and fill it step by step in their notebooks while you narrate.

Important detail examiners like: fields get default values (null, 0, false) BEFORE the constructor body runs. That is why a forgotten assignment leaves 0 or null rather than garbage."""
N[16] = """The Book code is shown on one line per constructor to fit the slide; lay it out in full on the board.

Course plan, session 17: think-pair-share. Run it as on the slide.

Bug 1: void Account(...) is a method, so new Account("Meena", 500) finds no matching constructor: 'The constructor Account(String, int) is undefined'. Delete void.

Bug 2: once it compiles it prints 'null has 0', because owner = owner copies the parameter onto itself (session 16). Use this.owner = owner; and this.balance = balance;

Book: new picks the constructor whose parameters match the arguments: new Book() uses the no-argument one (Untitled 100), new Book("Java", 450) the other (Java 450).

Hands-on in the lab: type a parameterised constructor for Student; predict void Phone() (Brand: null); write a copy constructor Point(Point p) (expected a: 3,4 then b: 10,4)."""
N[17] = """Analogy: a house has rooms only you enter, rooms for the family, and a front porch anyone can see.

Demo first: ask 'Should any other class be allowed to set the balance directly?' (try a.balance = -5000 with and without private). Then show that the compiler refuses once the field is private. Access is checked at compile time, not run time.

C vs Java: every member of a C struct is open to the whole program. Java lets the class decide.

Definitions students need for the next slide: a package is a folder of related classes (like java.util); a subclass is a child class (sessions 21-22)."""
N[18] = """Same table as the exam answer 'Explain access specifiers in Java'.

Course plan, session 19: package-based demo using two classes, then this table-completion activity.

ANSWER KEY (row by row, columns: same class / same package / subclass in other package / any class in other package):

private: Yes, No, No, No

default (no keyword): Yes, Yes, No, No

protected: Yes, Yes, Yes, No

public: Yes, Yes, Yes, Yes

Package demo idea: put Account in package bank and Main in package app. A default field compiles from a class in package bank but not from app; a public method works from both.

Rules for classes (worth a line in the exam answer): a top-level class can only be public or default; one public class per file, and the file name must match it."""
N[19] = """Analogy: an ATM. You never touch the cash box; you ask the machine, and it refuses to give too much or a negative amount.

Walk through main line by line: deposit(500) passes the check, deposit(-200) fails it, so the balance is 500.

Ask: 'How would another class make the balance negative now?' It can't: the only ways in are deposit (which refuses negatives) and getBalance (which only reads).

Oral activity ('Which should be private?'): int balance -> private; int pin -> private; void deposit(int amt) -> public; int getBalance() -> public; boolean pinMatches(int p) -> private (a helper only withdraw() uses)."""
N[20] = """Cover the Answer box. Students predict all three lines first.

Answer: 24 / 18 / 18. The setter refuses 10 and 45, so the field keeps its old value; only 18 is inside 16 to 30.

Expected outputs for the hands-on: the getter fix prints 'Kavya scored 88' (s.getName() + " scored " + s.getMarks()); Player prints 'Invalid age: 5' then 'Age: 25'."""
N[21] = """Analogy: a shared office calculator. It belongs to the office, not to any one person.

Ask the class to count as you make students: the count lives in the class, so every object sees the same number.

Link back: static variables were met in Unit I. A static method also belongs to the class, not to any one object.

Course plan, session 20: compare static and instance members with live code. Make three students live and print Student.getCount() after each."""
N[22] = """These are also two programs from the question bank: 'count objects created' and 'utility class'.

Course plan, session 20: hands-on practice with counters and utility methods.

Predict answer (left): 0 / 2 / Asha Ravi. The count is read once before any object exists (0), then after two constructors ran (2).

Ask: 'If count were NOT static, what would the second line print?' Each object would have its own count of 1, and Student.getCount() would not even compile (a static method cannot read an instance field)."""
N[23] = """Ask each of the four cards as a yes/no question before revealing. The only NO: a static method using an instance field (or calling an instance method) directly.

Error wording differs by tool: javac says 'non-static method square(int) cannot be referenced from a static context'; Eclipse says 'Cannot make a static reference to the non-static method'. Same meaning.

Fix shown: add static to square. The other fix (create an object: new Main().square(9)) also works; mention it if a student suggests it."""
N[24] = """Run it as a show-of-hands quiz (course plan, session 20): read each question, count hands for a, b, c, d, then explain.

1 b: static methods belong to the class, so ClassName.method().

2 c: a static method has no this, so it cannot reach instance fields directly.

3 a: when the program starts there are no objects yet; the JVM calls Main.main(args) on the class.

4 d: a static method that creates and returns an object of its class. This leads into the next slides."""
N[25] = """Analogy: ordering from a menu ('one Margherita') instead of listing every ingredient and flag yourself.

Course plan session 18 is placed after static methods here because a factory method is a static method, so students need static first.

Ask: 'Read the third constructor call aloud. What kind of pizza is it?' (A 12-inch Margherita with cheese burst, but you can only tell by remembering the order of the flags.)

The three bottom points in one line: a factory has a name, it can check or number objects, and with a private constructor it is the only way in."""
N[26] = """Point out the three highlighted lines: the private constructor, and the two static factory methods that call it.

Real Java is full of factory methods: List.of(...), Integer.valueOf(...), LocalDate.of(...).

Course plan, session 18: demonstration with a small factory example, then hands-on. In the lab give students the class with only margherita() and let them add farmhouse() themselves.

Extra: a factory can also number objects, with private static int nextNo = 101; and this.no = nextNo++; in the constructor. The Bank capstone uses exactly this idea for account numbers."""
N[27] = """Course plan, session 18: group discussion on why factory methods are used.

Expected answers: Q1 IdCard.forStudent: the name explains the card type, the flags are hidden, and the factory can number cards. Q2 have a descriptive name / number or check objects / be the only way to create one / return an existing object. Q3 when the class has one obvious way to be built and no flags to remember (e.g. new Student("Asha", 19)).

Keep the discussion short and pull out the three reasons on the left as the summary."""
N[28] = """The full Bank program, split over two boxes. Course plan session 15 asked for a student/bank account class; this is where it is completed.

Requirements and the tool for each: hidden number/owner/balance -> private fields (S19); numbers 1001, 1002 handed out automatically -> a static counter (S20); accounts opened only through Account.open("Asha") -> private constructor + factory method (S17, S18); parameters named like the fields -> this.owner = owner (S16); withdraw refuses overdrafts and tells the caller -> a method returning boolean (S15, S19); deposit ignores zero or negative amounts -> a checking method (S19).

Build it on the board in three versions: v1 the shape (private fields + constructor), v2 guarded doors (deposit and withdraw with checks), v3 numbers and a front door (static nextNo, private constructor, Account.open).

Trace main: Asha gets 1001, Ravi 1002. Ravi has 300, so withdraw(500) returns false and nothing changes. Asha: 1000 - 250 = 750.

Quiz questions to ask: Why is the constructor private? (So accounts can be made only through Account.open.) If nextNo were not static, what number would the second account get? (1001: each object would have its own counter.) Which line could another class compile: a.balance = 100; / new Account("X", 0); / Account.open("X"); ? (Only Account.open.)

Hands-on in the lab: a bug hunt (three bugs: nextNo not static, owner = owner, withdraw without a check) and a library Book class. Challenge: transfer(Account to, int amount)."""
N[29] = """Analogy: you inherit your eye colour from your parents; you do not have to be given it again.

Course plan, sessions 21-22: real-life examples (Person-Student-Staff) and class-hierarchy diagrams on the board. Draw the right-hand picture on the board as you speak.

Ask: 'How many edits on the left?' (3, one per class). 'On the right?' (1, in Person)."""
N[30] = """Point at Student: it never declares name or greet(), yet s.name and s.greet() work. They are inherited.

Run the IS-A column as a quick class poll: read each pair, students say IS-A or HAS-A.

C vs Java: in C you would put one struct inside another and write s.p.name. With extends, Java lets you write s.name directly, and the methods come along too.

Bug to show: 'class Staff extend Person' (missing s) and using a Person reference to set salary."""
N[31] = """Common misconception to kill: new Student() does NOT create two objects (a Person and a Student). It creates one object that carries both parts.

Predict in the lab afterwards: Bike extends Vehicle and adds ring(); b.wheels = 2; b.start(); b.ring(); println(b.wheels) prints Engine on / Tring tring / 2."""
N[32] = """Analogy: a building goes up floor by floor; the ground floor (the parent) is built first.

Rules to write on the board: (1) super(...) calls the parent's constructor; (2) it must be the FIRST line of the child's constructor; (3) if you write no super(...) line, Java inserts super(); with no arguments.

Demo: let each constructor print a line. new Student("Asha", 12) then prints 'Person part ready' then 'Student part ready': parents are always built first."""
N[33] = """@Override is optional, but it asks the compiler to check that you really are replacing a parent method. A typo like shwo() then becomes a compile error instead of a silent new method.

Summary to write: super(...) = the parent's constructor; super.method() = the parent's version of a method you overrode.

Overriding comes back in a big way in syllabus Unit III (polymorphism).

Hands-on in the lab: SmartPhone.info() calls super.info() then prints Camera: 50 MP; fix a Teacher class by adding the missing super(name)."""
N[34] = """Arrows point from child to parent, as in UML.

Course plan, sessions 21-22: class-hierarchy diagrams on the board, real-life examples, hands-on coding of each type, peer teaching. Suggested peer teaching: split the class into three groups, one per type; each group writes a 3-class example of its own and explains it to another group.

Method lookup: when e.honk() is called on an ECar, Java searches ECar, then Car, then Vehicle, and the first match wins. If Car and Vehicle both have honk(), Car's runs.

Hands-on in the lab: type the Vehicle -> Car -> ECar chain (prints Engine on / Driving / Charging) and build Animal -> Dog -> Puppy (Eating / Woof / Whimper)."""
N[35] = """The middle code is deliberately ILLEGAL Java (marked 'imagine'): it is a thought experiment. The compiler error is at 'extends Camera, Music'.

Ask students to vote: Photo taken / Song paused / Both. Then explain that any answer would be a guess, which is why Java forbids it.

C++ allows multiple class parents and needs extra rules (virtual inheritance) to sort this out. Java's designers kept it simple.

Exam phrasing: Java supports single, multilevel and hierarchical inheritance with classes; multiple and hybrid only through interfaces."""
N[36] = """Part 1 (predict, 3 min): only new C() is written. Answer: A / B / C. Every constructor first calls its parent's, so the oldest ancestor finishes first.

Part 2 (peer teaching, 7 min): cover the right-hand Error/Fix text. In pairs, one student explains why each snippet fails; the other checks against the reveal.

The error wording on the slide is Eclipse style. javac says: 'call to super must be first statement in constructor'; 'constructor Person in class Person cannot be applied to given types'; 'method does not override or implement a method from a supertype'. Same meaning."""
N[37] = """Analogy: a building plan. You cannot live in the plan; you build a real house from it, and every house must have the rooms the plan promises.

In both versions main prints "Area: " + the square's area(). With the override present both print Area: 25.

Compiler wording: Eclipse says 'The type Square must implement the inherited abstract method Shape.area()'; javac says 'Square is not abstract and does not override abstract method area() in Shape'.

Course plan session 24 is placed BEFORE interfaces here because abstract classes make the next idea easy: an interface is 'a class that is only a promise' (session 23)."""
N[38] = """Trace: s.show() runs Shape's show(), which calls area(); the object is a Square, so Square's area() runs (16). Same for Rect (15).

Predict in the lab: abstract Animal with speak() calling abstract sound(); Animal a = new Cat(); a.speak(); prints 'Cat says Meow'. Note the Shape-type reference pointing to a child object: allowed, and a preview of polymorphism (Unit III).

Hands-on in the lab: fix a Shape class (an abstract method with a body, and new Shape() in main) and write an abstract Employee with Clerk 20000 and Manager 50000."""
N[39] = """Snippets 1, 5 and 6 are fragments: the class and the line that uses it would sit in different places in a real program; snippet 6 assumes Square extends Shape and writes area().

Course plan, session 24: error-identification activity. Cover the Answer column (or show the slide in two clicks) and let pairs decide.

Answers: 1 Error (Cannot instantiate the type Shape). 2 Error (abstract methods do not specify a body). 3 Error (The type Shape must be an abstract class to define abstract methods). 4 Compiles. 5 Error (Circle must implement the inherited abstract method Shape.area()). 6 Compiles.

C vs Java: C has no way to say 'every struct of this kind must supply this function'; a missing function pointer is just NULL and crashes at run time. Java's abstract turns that into a compile-time check."""
N[40] = """The final-method example is the Bank / MyBank program, also the model program for the exam question 'Explain the uses of the final keyword'.

The error wording on the slide is Eclipse style. javac says: 'cannot assign a value to final variable MAX_SEATS'; 'interestRate() in MyBank cannot override interestRate() in Bank; overridden method is final'; 'cannot inherit from final Aadhaar'.

Why String is final: nobody can make a sneaky String subclass that behaves differently.

Exam summary: final variable = constant; final method = can't be overridden; final class = can't be extended."""
N[41] = """Analogy: a checkout that takes UPI, card or cash. It does not care what you are, only that you can pay. (A USB-C port or a power socket makes the same point.)

Course plan, session 23: case discussion with a payment or shape interface. Ask: 'What do UPI, card and cash share?' (Only the ability to pay.) 'Would class Upi extends Card make sense?' (No: not an IS-A family.)

checkout accepts 'anything Payable'. A Coupon class that does not implement Payable is refused at compile time."""
N[42] = """Walk the interface line by line: the keyword interface, the method with no body, the class that implements it.

An interface can also hold constants (for example int LIMIT = 5000;, which is public static final without saying so); there is none in this program.

Bug to show: class Fan extends Switchable (should be implements) and void on() without public ('cannot reduce the visibility of the inherited method').

Note the reference type: Payable a = new Upi(); is allowed, because a Upi IS Payable."""
N[43] = """Predict answer: Playing song / Photo taken / Photo taken. Camera c = p; makes a Camera reference to the same Phone, so c.click() runs Phone's click().

Default and static interface methods (Java 8 and later): students mostly write plain abstract methods, so keep this part brief.

Explain the example: class Upi implements Payable only has to write pay(); it gets receipt() for free. Payable.fee(250) returns 2 and is called on the interface name, like a static method of a class."""
N[44] = """Same table as the exam answer 'Differentiate between an abstract class and an interface'.

Course plan, sessions 23 and 24: comparison with abstract classes, group discussion.

The 12 statements for the sort (abstract class first, then interface): keyword extends / implements; only one as parent / many; can have constructors / no constructors; ordinary instance fields / public static final constants; mix abstract and normal methods freely / public abstract unless default or static; best for closely related classes sharing code (Shape) / unrelated classes sharing an ability (Payable).

Some textbooks add a row 'Abstraction: 0 to 100 percent vs 100 percent (before Java 8)'; it is left out here because default methods make it misleading."""
N[45] = """The full College People program (the Staff class and the Person[] line are written compactly to fit; same Java).

Requirements and tools: everyone has a name and can show() -> parent class Person (S21-22); no plain 'person' record, each must say its role() -> abstract class + abstract method (S24); Student and Staff let Person set the name -> super(name) (S21-22); Student and Staff both come from Person -> hierarchical inheritance (S21-22); only staff get paid, payroll accepts anything with salary() -> interface Payable (S23); one loop shows everyone -> a Person[] array + for-each (arrays from Unit I).

Build it on the board in three versions: v1 the family (abstract Person, Student, Staff); v2 one loop for all (Person[] and p.show()); v3 the pay contract (Staff implements Payable, payroll loop).

Preview of Unit III: p is a Person reference, yet p.show() prints 'Student, roll 12' for Asha. Java runs the object's own role(). That is polymorphism.

Questions to ask: Why is Person abstract? Why can't a Student go in Payable[] payroll? (Student does not implement Payable.) Which header is right: class Staff extends Person implements Payable (extends first, then implements).

Hands-on in the lab: a three-bug hunt (this.name in Student instead of super(name), Staff missing role(), new Person("Ravi")) and a Guest class (role() returns "Guest, talk on " + topic)."""
N[46] = """Source: the Unit II section of the course question bank. Questions 1 to 9 are long answers (5 marks: the key points; 14 marks: the full answer; 12 in the CA test). The tag beside each question is the session that teaches it. Question 9 (final) is a 3 or 5 mark question.

A good 14-mark answer: a definition, an example program with its output, a diagram or table, and a one-line conclusion. Underline the keywords.

Questions 10 to 12 (differentiate): answer as a table of 5 or 6 rows (constructor vs method, this vs super, static vs instance members).

Program questions in the bank, by topic. Classes and methods: Student class with methods (display, grade); area and perimeter of a rectangle. Scope and lifetime: local vs instance variable; name = name vs this.name = name. Constructors: default, parameterised and copy. Access specifiers: bank account with validated getters and setters. Static and factory: count objects with a static variable; utility class (cube, even or odd); factory method with a private constructor (Pizza); the Bank capstone. Inheritance: single (Person, Student); constructor chaining with super(...); overriding with super.method(); multilevel (Vehicle, Car, ECar); hierarchical (Person, Student, Staff). Interfaces: Payable with Upi and Card; Phone implements Camera, MusicPlayer. Final and abstract: abstract Shape with area(); final variable, method and class error identification; College People capstone."""
N[47] = """One line per topic: ask students to copy this slide into their notebooks as the unit summary.

Lab work for the unit: every program on these slides, typed and run, then the hands-on tasks in the notes of each topic.

Next unit: syllabus Unit III starts with overloading (course plan session 25), then polymorphism. The College People capstone already showed polymorphism in action (p.show() running each object's own role())."""

def walk(shapes):
    for sh in shapes:
        if sh.shape_type == 6:
            yield from walk(sh.shapes)
        else:
            yield sh

used = set()
for i, s in enumerate(p.slides, 1):
    for sh in walk(s.shapes):
        key = (i, sh.name)
        if key not in SLIDE or not sh.has_text_frame:
            continue
        for para in sh.text_frame.paragraphs:
            for r in list(para.runs):
                if r.text in SLIDE[key]:
                    new = SLIDE[key][r.text]
                    used.add((key, r.text))
                    if new is None:
                        rid = r._r.find('.//{http://schemas.openxmlformats.org/drawingml/2006/main}hlinkClick')
                        if rid is not None:
                            s.part.drop_rel(rid.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id'))
                        r._r.getparent().remove(r._r)
                    else:
                        r._r.find('{http://schemas.openxmlformats.org/drawingml/2006/main}t').text = new
    if i in N:
        tf = s.notes_slide.notes_text_frame
        assert len(tf.paragraphs) == 1 and len(tf.paragraphs[0].runs) == 1, i
        tf.paragraphs[0].runs[0]._r.find('{http://schemas.openxmlformats.org/drawingml/2006/main}t').text = N[i]

missing = [(k, o) for k, d in SLIDE.items() for o in d if (k, o) not in used and not (k[0] == 46 and o in ("8.T", "9.T"))]
assert not missing, missing
p.save(DST)
print("saved", DST)
