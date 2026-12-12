# Lab algorithm changes: for Aishu's approval

The lab pages (module LAB) show each experiment's algorithm in clearer wording than the
lab manual (`javacoursedocument/6. LAB_MANUAL_OOPs_with_Java.docx`). Students also put
these steps back in order on the "Test the algorithm" tab, and the same steps appear as
`// Step` comments in their editor. So each step has to stand on its own and be
in a clear order.

Live now: **Experiments 1 and 2.** Experiments 3–10 are built and self-tested but
not shipped. Their wording comes to you for approval when they are switched on
(`docs/LAB_STATUS.md`).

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
