// ── Windows (Swing) in CheerpJ: what the runner fixes before compiling (Module 13, lab Exp 9 and 10) ──
// Checked in the browser engine 2026-12-23. JFrame, JPanel, paintComponent (all the shapes, fonts,
// colours, Graphics2D), FlowLayout / BorderLayout / GridLayout, buttons, text fields, check boxes,
// combo boxes, mouse and key events all work, as long as cheerpjCreateDisplay made a display
// (javaWindow.js). Four things did not:
//  · A window goes on living after main returns, but the run's time limit does not know that: any
//    loop in a listener or in paintComponent was stopped with "ran too long". Every event now gets
//    its own time limit (so an endless loop in a listener still stops).
//  · What a listener prints after main has returned went to the browser console. It is now kept in
//    the system property fh.live, which javaWindow.js reads and shows in the OUTPUT box.
//  · An exception in a listener printed 40 lines of Java's own stack: now only its first line.
//  · EXIT_ON_CLOSE and System.exit() would end the whole Java engine of the page: they now close
//    the windows of the program.
// (System.out is put back after an event only if it is still ours: a new Run may have started
// while the event was being painted, and its output must not be lost.)
// Every run of a window program also closes the windows of earlier runs.
// Everything is added on existing lines or at the END of the file, so the student's line numbers
// do not move.

import { mainBody } from "./threadFix.js";

const HELPER = `class FhWindow extends java.awt.EventQueue {
    static int runs = 0;
    static int depth = 0;
    static java.lang.reflect.Field limit;
    static void begin() {
        if (runs++ > 0) return;
        System.setProperty("fh.run", "1");
        System.setProperty("fh.live", "");
        for (java.awt.Window w : java.awt.Window.getWindows()) w.dispose();
        java.awt.EventQueue now = java.awt.Toolkit.getDefaultToolkit().getSystemEventQueue();
        if (!now.getClass().getName().equals("FhWindow")) now.push(new FhWindow());
    }
    static void end() {
        if (--runs == 0) System.setProperty("fh.run", "0");
    }
    static void exit(int code) {
        for (java.awt.Window w : java.awt.Window.getWindows()) w.dispose();
    }
    static long limit(long to) {
        try {
            if (limit == null) {
                limit = Class.forName("FhGuard").getDeclaredField("deadline");
                limit.setAccessible(true);
            }
            long old = limit.getLong(null);
            limit.setLong(null, to);
            return old;
        } catch (Throwable t) {
            return to;
        }
    }
    static void live(String s) {
        String t = System.getProperty("fh.live", "") + s;
        System.setProperty("fh.live", t.length() > 20000 ? t.substring(t.length() - 20000) : t);
    }
    protected void dispatchEvent(java.awt.AWTEvent e) {
        boolean later = !"1".equals(System.getProperty("fh.run"));
        java.io.PrintStream out = System.out;
        java.io.ByteArrayOutputStream text = new java.io.ByteArrayOutputStream();
        java.io.PrintStream mine = new java.io.PrintStream(text, true);
        if (later) System.setOut(mine);
        long old = limit(System.currentTimeMillis() + 4000);
        depth++;
        try {
            super.dispatchEvent(e);
        } catch (Throwable t) {
            String s = t.toString();
            if (s.startsWith("FhGuard")) s = t.getMessage();
            System.out.println("Exception in thread \\"AWT-EventQueue-0\\" " + s);
        } finally {
            depth--;
            limit(depth > 0 ? System.currentTimeMillis() + 4000 : old);
            if (later) {
                mine.flush();
                if (System.out == mine) System.setOut(out);
                if (text.size() > 0) live(text.toString());
            }
        }
    }
}`;

export const usesWindows = (code) => /\b(JFrame|JPanel|JLabel|JButton|javax\.swing)\b/.test(code);

// → { src, extraFrom } (extraFrom: first line number that is the runner's, or null if nothing changed)
export function withGuiFix(code) {
  if (!usesWindows(code) || /\bclass\s+FhWindow\b/.test(code)) return { src: code, extraFrom: null };
  let src = code.replace(/\bEXIT_ON_CLOSE\b/g, "DISPOSE_ON_CLOSE").replace(/\bSystem\s*\.\s*exit\s*\(/g, "FhWindow.exit(");
  const b = mainBody(src);
  if (b) src = src.slice(0, b.open + 1) + " FhWindow.begin(); try {" + src.slice(b.open + 1, b.close) + "} finally { FhWindow.end(); }" + src.slice(b.close);
  const lines = code.split("\n").length;
  return { src: src + "\n" + HELPER, extraFrom: lines + 1 };
}
