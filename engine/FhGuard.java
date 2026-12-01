// Called at the top of every loop body of the learner's program (inserted by FhRunner.guardLoops).
// Throws once the run has used up its time, so an endless loop ends instead of freezing the page.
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
}
