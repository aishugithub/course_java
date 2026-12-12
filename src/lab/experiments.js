// ── The lab experiments that are live (CSE23CL105, lab manual experiments 1 and 2) ──
// Experiments 3-10 are built and self-tested but not shipped yet: see later/ and
// docs/LAB_STATUS.md. To ship one, move its entry back here (and its program into
// solutions.js), run tools/buildStarters.mjs, add src/lab/LabExpN.jsx and a config line.
// Content only. The page is LabPage.jsx; the half-filled programs are in
// starters.js (generated from solutions.js, which is never published).
//
//   steps[]   the algorithm, in the clarified wording (docs/LAB_ALGORITHM_CHANGES.md
//             holds the manual's wording beside it, for approval)
//   anyOrder  groups of step numbers that may swap places in "Test the algorithm"
//   parts[]   the programs to type: { file, task, tests[], requires[], forbids[],
//             hints[], gui, images[], expectNote }  (tests: see labRun.js)
//
// Expected outputs avoid padded columns and decorative symbols (CLAUDE.md,
// type-friendly characters), so they differ slightly from the manual's layout.

const lines = (...l) => l.join("\n");
const need = (re, msg) => ({ re, msg });

// ── Exp 2: the menu conversation, built line by line ──
const MENU = ["1. Push 2. Pop 3. Display 4. Exit", "Enter your choice: "];
function stackTalk(steps) {
  const out = [];
  for (const [choice, value, said] of steps) {
    out.push(MENU[0], MENU[1] + choice);
    if (value !== undefined) out.push("Enter the element: " + value);
    if (said) out.push(said);
  }
  return out.join("\n");
}

export const EXPERIMENTS = {
  // ─────────────────────────────────────────────────────────────────────────
  LabExp1: {
    n: 1,
    title: "Decimal to Fraction",
    aim: "To write a Java program that converts a floating point (decimal) number into its fractional form.",
    idea: [
      "A decimal with n digits after the point is a fraction over 10 to the power n: 3.125 = 3125/1000.",
      "Dividing the top and the bottom by their greatest common divisor (GCD) gives the lowest terms: 3125/1000 = 25/8.",
      "Euclid's rule finds the GCD: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.",
      "The number is read as text into a BigDecimal, because a double cannot hold values such as 0.1 exactly.",
    ],
    steps: [
      "Ask for a decimal number and read it as text (a String), for example 3.125.",
      "If the text is q, stop the program.",
      "Make a BigDecimal from the text. Its scale n is the number of digits after the point (3.125 has n = 3).",
      "Numerator = the number with the point moved n places to the right (3125). Denominator = 10 to the power n (1000).",
      "Find g, the GCD of the numerator (without its sign) and the denominator, with Euclid's rule: gcd(a, 0) = a, otherwise gcd(a, b) = gcd(b, a % b).",
      "Divide the numerator and the denominator by g, and print the fraction: 3.125 = 25/8.",
      "If the numerator (without its sign) is bigger than the denominator, and the denominator is not 1, also print it as a mixed fraction: whole part = numerator / denominator, remainder = numerator % denominator (3 1/8).",
      "Go back to Step 1. (If the text is not a number, print Invalid number, try again. and go back to Step 1.)",
    ],
    parts: [{
      file: "FractionConverter.java",
      task: "Type the missing lines. Each ✎ line says which step it belongs to.",
      tests: [
        {
          inputs: ["0.75", "3.125", "-2.5", "0.333", "abc", "q"],
          expect: lines(
            "Enter a decimal number (q to quit): 0.75", "0.75 = 3/4",
            "Enter a decimal number (q to quit): 3.125", "3.125 = 25/8", "Mixed fraction = 3 1/8",
            "Enter a decimal number (q to quit): -2.5", "-2.5 = -5/2", "Mixed fraction = -2 1/2",
            "Enter a decimal number (q to quit): 0.333", "0.333 = 333/1000",
            "Enter a decimal number (q to quit): abc", "Invalid number, try again.",
            "Enter a decimal number (q to quit): q"),
        },
        {
          hidden: true, inputs: ["2.5", "0.04", "7", "Q"],
          expect: lines(
            "Enter a decimal number (q to quit): 2.5", "2.5 = 5/2", "Mixed fraction = 2 1/2",
            "Enter a decimal number (q to quit): 0.04", "0.04 = 1/25",
            "Enter a decimal number (q to quit): 7", "7 = 7/1",
            "Enter a decimal number (q to quit): Q"),
          why: "A whole number such as 7 has n = 0, so its denominator is 1 and no mixed fraction is printed. Capital Q must stop too.",
        },
      ],
      requires: [
        need(/new\s+BigDecimal\s*\(/, "Step 3: read the number into a BigDecimal."),
        need(/return\s+gcd\s*\(/, "Step 5: gcd should call itself (Euclid's rule)."),
      ],
      hints: [
        "value.scale() is the number of digits after the point; value.movePointRight(n) moves the point n places.",
        "Math.pow(10, n) gives a double: cast it with (long) to use it as the denominator.",
        "Use Math.abs(numerator) inside gcd, so -2.5 works too.",
      ],
    }],
  },

  // ─────────────────────────────────────────────────────────────────────────
  LabExp2: {
    n: 2,
    title: "Stack: Push and Pop",
    aim: "To implement the stack operations push and pop in Java.",
    idea: [
      "A stack is Last In, First Out (LIFO): the element put in last is the first one taken out, like a pile of plates.",
      "Here the stack is an array of fixed size and an int top, the index of the top element. top = -1 means the stack is empty.",
      "Pushing onto a full stack is an overflow; popping from an empty stack is an underflow. Both are checked.",
    ],
    steps: [
      "Make an int array data of size 5 (the capacity) and set top = -1: the stack is empty.",
      "Show the menu 1. Push 2. Pop 3. Display 4. Exit, and read the choice.",
      "Push: if top = capacity - 1, print Stack Overflow. Otherwise add 1 to top and store the value at data[top].",
      "Pop: if top = -1, print Stack Underflow. Otherwise print data[top] and then subtract 1 from top.",
      "Display: print data[top], data[top - 1], ... down to data[0], so the top comes first.",
      "Repeat from Step 2 until the choice is 4 (Exit).",
    ],
    anyOrder: [[3, 4, 5]],
    parts: [{
      file: "StackDemo.java",
      task: "Type the missing lines. The program is a menu: the input box below holds the choices it reads, one per line.",
      tests: [
        {
          inputs: ["1", "10", "1", "20", "1", "30", "3", "2", "3", "2", "2", "2", "3", "4"],
          expect: stackTalk([
            [1, 10, "10 pushed into the stack"], [1, 20, "20 pushed into the stack"], [1, 30, "30 pushed into the stack"],
            [3, undefined, "Stack (top to bottom): 30 20 10"], [2, undefined, "30 popped from the stack"],
            [3, undefined, "Stack (top to bottom): 20 10"], [2, undefined, "20 popped from the stack"],
            [2, undefined, "10 popped from the stack"], [2, undefined, "Stack Underflow! The stack is empty"],
            [3, undefined, "Stack is empty"], [4, undefined, "Exiting"],
          ]),
        },
        {
          hidden: true,
          inputs: ["1", "1", "1", "2", "1", "3", "1", "4", "1", "5", "1", "6", "3", "9", "4"],
          expect: stackTalk([
            [1, 1, "1 pushed into the stack"], [1, 2, "2 pushed into the stack"], [1, 3, "3 pushed into the stack"],
            [1, 4, "4 pushed into the stack"], [1, 5, "5 pushed into the stack"], [1, 6, "Stack Overflow! Cannot push 6"],
            [3, undefined, "Stack (top to bottom): 5 4 3 2 1"], [9, undefined, "Invalid choice"], [4, undefined, "Exiting"],
          ]),
          why: "A sixth push into a stack of 5 must say Stack Overflow, and the stack must not change.",
        },
      ],
      requires: [need(/data\s*\[\s*top\s*\]\s*=/, "Step 3: push stores the value at data[top].")],
      hints: [
        "Full means top is the last index: data.length - 1.",
        "Push moves top up first, then stores. Pop prints data[top] first, then moves top down.",
        "Display counts down: for (int i = top; i >= 0; i--).",
      ],
    }],
  },
};

export const LAB_IDS = Object.keys(EXPERIMENTS);
