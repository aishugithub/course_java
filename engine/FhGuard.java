// Called from the learner's program, where FhRunner.guard inserted the calls.
//  · tick() at the top of every loop body: throws once the run has used up its time, so an
//    endless loop ends instead of freezing the page.
//  · div / rem / nz around integer division: CheerpJ's own int and long division by zero is
//    unreliable (no exception, an exception the runner cannot catch, or no "/ by zero"
//    message), so the check is done here, in plain Java. The float and double overloads
//    only divide: Java's overload choice picks them exactly when the division is a
//    floating-point one, which never throws (10.0 / 0 is Infinity).
public final class FhGuard {
    static long deadline = Long.MAX_VALUE;
    static int n;
    public static final class Timeout extends Error {
        Timeout() { super("Your program ran too long and was stopped", null, false, false); }
    }
    static void start(int ms) { deadline = ms > 0 ? System.currentTimeMillis() + ms : Long.MAX_VALUE; n = 0; }
    public static void tick() {
        if ((++n & 1023) == 0 && System.currentTimeMillis() > deadline) throw new Timeout();
    }

    static ArithmeticException byZero() { return new ArithmeticException("/ by zero"); }

    // a / b
    public static int div(int a, int b) { if (b == 0) throw byZero(); return a / b; }
    public static long div(long a, long b) { if (b == 0) throw byZero(); return a / b; }
    public static float div(float a, float b) { return a / b; }
    public static double div(double a, double b) { return a / b; }
    // a % b
    public static int rem(int a, int b) { if (b == 0) throw byZero(); return a % b; }
    public static long rem(long a, long b) { if (b == 0) throw byZero(); return a % b; }
    public static float rem(float a, float b) { return a % b; }
    public static double rem(double a, double b) { return a % b; }
    // x /= b and x %= b become x /= nz(b, x): returns b, after checking it when the division is an integer one
    public static int nz(int b, int x) { if (b == 0) throw byZero(); return b; }
    public static long nz(long b, long x) { if (b == 0) throw byZero(); return b; }
    public static float nz(float b, float x) { return b; }
    public static double nz(double b, double x) { return b; }
}
