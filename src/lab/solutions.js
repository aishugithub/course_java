// ── Lab model programs (AUTHOR ONLY) ──
// Never imported by the site: only by labSelfTest.js (browser console) and by
// tools/buildStarters.mjs. So the full programs are not in the published site.
//
// A line ending in  //@ <hint>  is one the student types: in the editor it becomes
//   <same indent>// ✎ <hint>
// Every other line (including the // Step comments) is already in the editor.
// After changing anything here, run:  node src/lab/tools/buildStarters.mjs
// Typed lines: plain ASCII only, no decorative symbols (CLAUDE.md, type-friendly characters).

export const SOLUTIONS = {
  LabExp1: [String.raw`import java.math.BigDecimal;
import java.util.Scanner;

public class FractionConverter { //@ the class line: public class FractionConverter, then {

    // Step 5: Euclid's rule: gcd(a, 0) = a, and gcd(a, b) = gcd(b, a % b)
    static long gcd(long a, long b) {
        if (b == 0) {
            return a; //@ Step 5: when b is 0, the answer is a
        }
        return gcd(b, a % b); //@ Step 5: otherwise call gcd again with b and a % b
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (true) {
            // Step 1: ask for a number and read it as text
            System.out.print("Enter a decimal number (q to quit): ");
            String text = sc.next(); //@ Step 1: read the next word into a String called text
            // Step 2: q stops the program
            if (text.equalsIgnoreCase("q")) { //@ Step 2: if text is q (small or capital)
                break;
            }
            try {
                // Step 3: BigDecimal keeps every digit; n = digits after the point
                BigDecimal value = new BigDecimal(text); //@ Step 3: make a BigDecimal called value from text
                int n = Math.max(value.scale(), 0); //@ Step 3: n = the scale of value (never below 0)
                // Step 4: numerator = the number with the point moved n places right, denominator = 10 to the power n
                long numerator = value.movePointRight(n).longValueExact(); //@ Step 4: numerator = value with the point moved n places right, as a long
                long denominator = (long) Math.pow(10, n); //@ Step 4: denominator = 10 to the power n, cast to long
                // Step 5: g = GCD of the numerator (without its sign) and the denominator
                long g = gcd(Math.abs(numerator), denominator); //@ Step 5: g = gcd of the absolute numerator and the denominator
                // Step 6: divide both by g and print the fraction
                numerator = numerator / g; //@ Step 6: divide the numerator by g
                denominator = denominator / g; //@ Step 6: divide the denominator by g
                System.out.println(text + " = " + numerator + "/" + denominator); //@ Step 6: print text = numerator/denominator
                // Step 7: a top-heavy fraction is also shown as a mixed fraction
                if (Math.abs(numerator) > denominator && denominator != 1) {
                    long whole = numerator / denominator; //@ Step 7: whole part = numerator divided by denominator
                    long rest = Math.abs(numerator % denominator); //@ Step 7: rest = the remainder, without its sign
                    System.out.println("Mixed fraction = " + whole + " " + rest + "/" + denominator);
                }
            } catch (NumberFormatException e) {
                System.out.println("Invalid number, try again.");
            }
            // Step 8: the while loop goes back to Step 1
        }
        sc.close();
    }
}`],

  LabExp2: [String.raw`import java.util.Scanner;

class MyStack {
    private int[] data;
    private int top;

    // Step 1: an array of the given capacity; top = -1 means empty
    MyStack(int capacity) {
        data = new int[capacity]; //@ Step 1: data = a new int array of size capacity
        top = -1; //@ Step 1: the stack starts empty: top is -1
    }

    // Step 3: push
    void push(int value) {
        if (top == data.length - 1) { //@ Step 3: if top is at the last index, the stack is full
            System.out.println("Stack Overflow! Cannot push " + value);
        } else {
            top = top + 1; //@ Step 3: move top up by one
            data[top] = value; //@ Step 3: store value at data[top]
            System.out.println(value + " pushed into the stack"); //@ Step 3: print value pushed into the stack
        }
    }

    // Step 4: pop
    void pop() {
        if (top == -1) { //@ Step 4: if top is -1, the stack is empty
            System.out.println("Stack Underflow! The stack is empty"); //@ Step 4: print the underflow message
        } else {
            System.out.println(data[top] + " popped from the stack"); //@ Step 4: print data[top] popped from the stack
            top = top - 1; //@ Step 4: move top down by one
        }
    }

    // Step 5: display from top to bottom
    void display() {
        if (top == -1) {
            System.out.println("Stack is empty");
            return;
        }
        System.out.print("Stack (top to bottom): ");
        for (int i = top; i >= 0; i--) { //@ Step 5: i goes from top down to 0
            System.out.print(data[i] + " "); //@ Step 5: print data[i] and a space
        }
        System.out.println();
    }
}

public class StackDemo {
    public static void main(String[] args) { //@ the main method line
        Scanner sc = new Scanner(System.in);
        MyStack stack = new MyStack(5); //@ Step 1: a MyStack called stack with capacity 5
        int choice;
        do {
            // Step 2: show the menu and read the choice
            System.out.println("1. Push 2. Pop 3. Display 4. Exit");
            System.out.print("Enter your choice: ");
            choice = sc.nextInt(); //@ Step 2: read the choice
            switch (choice) {
                case 1:
                    System.out.print("Enter the element: ");
                    stack.push(sc.nextInt()); //@ Step 3: push the next number the user types
                    break;
                case 2:
                    stack.pop(); //@ Step 4: pop
                    break;
                case 3:
                    stack.display(); //@ Step 5: display
                    break;
                case 4:
                    System.out.println("Exiting");
                    break;
                default:
                    System.out.println("Invalid choice");
            }
            // Step 6: repeat until the choice is 4
        } while (choice != 4); //@ Step 6: close the do block and repeat while choice is not 4
        sc.close();
    }
}`],
};
