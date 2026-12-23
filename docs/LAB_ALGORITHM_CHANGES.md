# Lab algorithm changes: for Aishu's approval

The lab pages (module LAB) show each experiment's algorithm in clearer wording than the
lab manual (`javacoursedocument/6. LAB_MANUAL_OOPs_with_Java.docx`). Students also put
these steps back in order on the "Test the algorithm" tab, and the same steps appear as
`// Step` comments in their editor. So each step has to stand on its own and be
in a clear order.

All ten experiments are on the site, each switched off until you switch it on. Please
read an experiment's table below before you switch it on.

Nothing goes live for students until you switch the lab on in the admin console (it is
`defaultOff`). If you want a step worded differently, edit `steps` in
`src/lab/experiments.js` and the matching `// Step` comment in `src/lab/solutions.js`,
then run `node src/lab/tools/buildStarters.mjs`.

---

## Experiment 1: Decimal to Fraction (manual: Number Conversion)

| New step | Manual | New wording | Why |
|---|---|---|---|
| 1 | Read the decimal number as a string. | Ask for a decimal number and read it as text (a String), for example 3.125. | The example makes "as a string" concrete. |
| 2 | *(was step 7: Repeat until the user enters q.)* | If the text is q, stop the program. | The q check happens right after reading, so it moves up to where the program does it. |
| 3 | Create a BigDecimal from the string and find n, the number of digits after the decimal point (its scale). | Make a BigDecimal from the text. Its scale n is the number of digits after the point (3.125 has n = 3). | Same step, with a worked value. |
| 4 | Set numerator = number x 10^n and denominator = 10^n. | Numerator = the number with the point moved n places to the right (3125). Denominator = 10 to the power n (1000). | Says what "x 10^n" means for the code (`movePointRight`); `^` reads as XOR to a Java student. |
| 5 | Find g = GCD(\|numerator\|, denominator) using Euclid's algorithm: gcd(a, b) = gcd(b, a mod b), and gcd(a, 0) = a. | Find g, the GCD of the numerator (without its sign) and the denominator, with Euclid's rule: gcd(a, 0) = a, otherwise gcd(a, b) = gcd(b, a % b). | Plain words for \|x\|; the stopping rule comes first, as in the code; `%` is Java's mod. |
| 6 | Divide the numerator and the denominator by g. | Divide the numerator and the denominator by g, and print the fraction: 3.125 = 25/8. | The manual printed in step 6 too; now the print is in the same step as the division. |
| 7 | Display the fraction; if \|numerator\| > denominator, also display it as a mixed fraction. | If the numerator (without its sign) is bigger than the denominator, and the denominator is not 1, also print it as a mixed fraction: whole part = numerator / denominator, remainder = numerator % denominator (3 1/8). | Adds the "not 1" condition the manual's program has (7 must print 7/1, not "7 0/1") and how to compute the parts. |
| 8 | Repeat until the user enters q. | Go back to Step 1. (If the text is not a number, print Invalid number, try again. and go back to Step 1.) | The loop is its own last step, and the invalid-input path from the program is now in the algorithm. |

**Program and output changes (not the algorithm):** `gcd` uses an `if` instead of `?:`, so
beginners can type it. Output is unchanged.

## Experiment 2: Stack Operations (Push and Pop)

| New step | Manual | New wording | Why |
|---|---|---|---|
| 1 | Create an array of the required capacity and set top = -1. | Make an int array data of size 5 (the capacity) and set top = -1: the stack is empty. | Names the array and capacity used in the program, and says what -1 means. |
| 2 | *(was step 5: Show a menu (Push / Pop / Display / Exit) and repeat the chosen operation until the user selects Exit.)* | Show the menu 1. Push 2. Pop 3. Display 4. Exit, and read the choice. | The menu runs before any push or pop, so it comes second. The manual's step 5 is now split into steps 2 and 6. |
| 3 | PUSH: if top = capacity - 1, report Stack Overflow; otherwise increment top and store the element at data[top]. | Push: if top = capacity - 1, print Stack Overflow. Otherwise add 1 to top and store the value at data[top]. | Same logic, plainer verbs. |
| 4 | POP: if top = -1, report Stack Underflow; otherwise display data[top] and decrement top. | Pop: if top = -1, print Stack Underflow. Otherwise print data[top] and then subtract 1 from top. | "and then" fixes the order (print first, then move top). |
| 5 | DISPLAY: print the elements from data[top] down to data[0]. | Display: print data[top], data[top - 1], ... down to data[0], so the top comes first. | Says why the order is top-first. |
| 6 | *(part of step 5)* | Repeat from Step 2 until the choice is 4 (Exit). | The loop is its own step. |

In "Test the algorithm", steps 3, 4 and 5 may be placed in any order among themselves,
because they are the three menu choices and none comes before another.

**Program and output changes (not the algorithm):**
- `data[++top] = value` becomes two lines, `top = top + 1;` and `data[top] = value;`.
- `data[top--]` becomes a print, then `top = top - 1;`. Both changes match the wording of
  steps 3 and 4 and are easier for a beginner to type and read.
- The menu line is `1. Push 2. Pop 3. Display 4. Exit`: single spaces and no blank line
  before it, because the graded output must not depend on counting spaces.
- "Exiting..." is now "Exiting".

---

## Experiment 3: IntegerList (sort, max, min, sum, avg)

The manual's steps describe the methods; the new steps follow what main() does, in the
order the program runs, so the student can put them in order.

| New step | Manual | New wording | Why |
|---|---|---|---|
| 1 | Step 1: Create the class IntegerList with a private ArrayList<Integer> and a method add(). | Make an empty IntegerList (it keeps the numbers in an ArrayList<Integer>). | Same idea, said as the first thing main() does. |
| 2 | Step 5 (first half): read n and the n integers. | Read n, then read n integers and add each one to the list with add(). | Reading comes before any method can work. |
| 3 | *(not a step)* | Print the list as it was typed. | The manual's program prints it; now it is a step. |
| 4 | Step 2: sort(): compare adjacent elements and swap if out of order, for n - 1 passes. | Sort the list with bubble sort (for n - 1 passes, compare each element with the next one and swap them if the first is bigger), then print it again. | "Adjacent" and "out of order" made concrete. |
| 5 | Step 3: max() / min(): start with the first element and replace it whenever a larger / smaller one is found. | Find the largest and the smallest: start with the first element, walk through the list and keep any bigger (or smaller) one. Print both. | Same rule; adds the print. |
| 6 | Step 4: sum(); avg(): return (double) sum() / size. | Add up all the elements for the sum; the average is (double) sum / the number of elements. Print both, the average with 2 decimals. | Adds the print and the 2 decimals the output uses. |

The check refuses `Collections.sort` and `Arrays.sort`: step 4 asks for bubble sort.

## Experiment 4: Cricket Player (toString and equals)

| New step | Manual | New wording | Why |
|---|---|---|---|
| 1 | Step 1: Declare the five private fields and initialise them in a constructor. | Give CricketPlayer five private fields (name, age, totalRuns, totalBoundaries, teamName) and a constructor that copies its parameters into them. | Names the fields. |
| 2 | Step 2: Override toString() to return all the field values as a formatted string. | Override toString() so it returns all five values in one readable line. | "Formatted" made concrete. |
| 3–5 | Step 3: equals(): true if same reference; false if null or a different class; otherwise compare every field. | Three steps: (3) if obj is this very object, return true; (4) if obj is null or of a different class, return false; (5) otherwise cast obj and return true only if every field matches (numbers with ==, Strings with equals()). | One long step split into the three checks, in the order the code does them; says how to compare each kind of field. |
| 6 | Step 4: Override hashCode() using Objects.hash() on the same fields. | Override hashCode() so equal players give equal hash codes: add up the hash codes of name and teamName and the three numbers. | Objects.hash is not taught; adding up the fields equals compares is what Lesson 10.7 teaches and keeps the rule (2026-12-22, phase 2). |
| 7 | Step 5: In main(), create three players (two with identical data), print them and compare with == and equals(). | In main, make p1 and p2 with the same data and p3 with different data. Print all three, then print p1 == p2, p1.equals(p2) and p1.equals(p3). | Names the three comparisons the output shows. |

"Test the algorithm" accepts steps 2 to 6 in any order (they are separate methods).

## Experiment 5: Two Threads (Thread and Runnable)

| New step | Manual | New wording | Why |
|---|---|---|---|
| 1 | Step 1: IncreasingThread extends Thread; run() prints 1 to 100. | Same. | |
| 2 | Step 2: DecreasingTask implements Runnable; run() prints 100 to 1. | Same. | |
| 3 | Step 3: create t1 from IncreasingThread and t2 as new Thread(new DecreasingTask()). | Same, plus: a Runnable needs a Thread to run it. | Says why t2 is built differently. |
| 4 | Step 4: Start both threads with start(). | Same. | |
| 5 | Step 5: Call join() on both so the final message prints only after both finish. | Call t1.join() and t2.join(): main waits here until both threads have finished. | |
| 6 | *(part of step 5)* | Print Both threads have finished. | The final message is its own step. |

Steps 1 and 2 may be in either order. The two threads' lines mix differently on each run,
so the check looks at each thread's numbers in order, not at the exact mix.

## Experiment 6: Student to File and Back (serialization)

| New step | Manual | New wording | Why |
|---|---|---|---|
| 1 | Step 1: Student (roll number, name, department, CGPA) implementing Serializable, with display(). | Same, and display() prints the four values. | |
| 2–3 | Step 2: WriteStudent: read the details, create a Student, open an ObjectOutputStream on student.dat and call writeObject(). | Split in two: (2) read the details and make the Student object; (3) open the ObjectOutputStream on a new FileOutputStream("student.dat") and save with writeObject(). | One step was doing two jobs. |
| 4 | Step 4: compile the three files, run WriteStudent first and then ReadStudent. | Run WriteStudent. The file student.dat now holds the object. | On the site there is nothing to compile by hand; the order of running is kept. |
| 5–6 | Step 3: ReadStudent: open an ObjectInputStream, readObject(), cast to Student, call display(). | Split in two: (5) open the stream and readObject(); (6) cast the result to Student, then display(). | Same split as above. |

Two programs on one page. The file is kept in the browser, so ReadStudent reads what
WriteStudent saved. The check also confirms the file really holds the student.

## Experiment 7: Thread Synchronisation

| New step | Manual | New wording | Why |
|---|---|---|---|
| 1 | Step 1: abstract class Counter with count and increment(). | Abstract class Counter with an int count = 0 and an abstract method increment(). | |
| 2 | Step 2: UnsafeCounter: increment() reads count, yields, then writes count + 1 (not synchronised). | Copies count into temp, calls Thread.yield(), then sets count = temp + 1. It is NOT synchronized. | Names the three lines the student types. |
| 3 | Step 3: SafeCounter: the same, declared synchronized. | Same. | |
| 4–5 | Step 4: start two threads that each call increment() 10000 times, join both. | Split in two: (4) a class CountTask that implements Runnable keeps the counter and calls increment() 10000 times in run(); (5) runTwoThreads(counter): one CountTask, two threads given that same task, join() both, return counter.count. | 2026-12-22: the model program's lambda became the named class CountTask (lambdas are not taught); the task is its own step. |
| 6 | Step 5: print the final count for both counters and compare with 20000. | Print the expected count 20000, then the final count of an UnsafeCounter and of a SafeCounter. | |

Steps 2 and 3 may be in either order. The unsafe count changes on every run (about 12000
in the browser), so the check accepts any unsafe count up to 20000 and asks that the
safe one is exactly 20000.

## Experiment 8: Shallow and Deep Cloning

| New step | Manual | New wording | Why |
|---|---|---|---|
| 1 | Step 1: Address (city, pincode) implements Cloneable and overrides clone(). | Same, and clone() returns super.clone(). | |
| 2 | Step 2: Employee (id, name, address) implements Cloneable. | Same. | |
| 3 | Step 3: shallowClone(): return (Employee) super.clone(). | Same, plus: the copy gets the same Address object as the original. | Says what "shallow" means here. |
| 4 | Step 4: deepClone(): super.clone(), then replace address with address.clone(). | copy = (Employee) super.clone(); then copy.address = (Address) address.clone(), so the copy gets its own Address. Return copy. | Spells out the cast and the return. |
| 5–6 | Step 5: create the original and both copies, change the original's name and city, print all three. | Split in two: (5) make the three and print them; (6) change the original's name and city and print all three again: the shallow copy shows the new city, the deep copy keeps the old one. | The "before" print lets students see the change. |

## Experiment 9: Currency Converter (GUI)

| New step | Manual | New wording | Why |
|---|---|---|---|
| 1 | Step 1: class extends JPanel implements ActionListener; text field, two combo boxes, button, label. | Same, with the class name CurrencyConverter. | |
| 2 | Step 2: BorderLayout and GridLayout; addActionListener(). | A 4 x 2 GridLayout form in the CENTER and the result label at the SOUTH; addActionListener(this). | Says where each part goes. |
| 3–4 | Step 3: read the amount, convert to INR with the source rate, divide by the target rate. | Split in two: (3) read the amount with Double.parseDouble(); (4) result = amount x rate of the from currency / rate of the to currency. | |
| 5 | Step 4: show the result in the label; an invalid amount shows an error in red. | Same, with the exact texts: 100.00 USD = 8350.00 INR in green, Please enter a valid amount in red. | The check needs exact texts. |
| 6 | Step 5: JFrame, add the panel, pack(), visible. | Same. | |

The window runs in the page. The rates are the manual's fixed sample rates.
The model programs of Experiments 9 and 10 open the window straight from main (no `SwingUtilities.invokeLater`); the steps are unchanged.

## Experiment 10: Fonts and Colours (GUI)

| New step | Manual | New wording | Why |
|---|---|---|---|
| 1–2 | Step 1: class extends JPanel implements ActionListener; sample label, combo boxes, Bold and Italic check boxes. | Split in two: (1) the class, the label and the lists of choices; (2) put the controls on the panel and make the label opaque with setOpaque(true). | The manual's concept note says setOpaque is needed; now it is in a step. |
| 3 | Step 2: register the same ActionListener with all controls. | Same, with this. | |
| 4 | Step 3 (first half): build the style from the check boxes. | Start with style = Font.PLAIN, and add Font.BOLD and Font.ITALIC with \| when their boxes are ticked. | Shows how styles combine. |
| 5 | Step 3 (second half) and Step 4: create the Font; set font, text and background colours. | Make new Font(name, style, size) and set it on the label; set its text and background colours. | |
| 6 | Step 5: JFrame, add the panel, pack(), visible. | actionPerformed() calls applyChanges(). Then the same as the manual. | |
