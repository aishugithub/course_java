// ── Java windows (Swing in CheerpJ) for lessons and the lab ──
// CheerpJ draws Swing windows into ONE display element, made once with
// cheerpjCreateDisplay. Without it, new JFrame(...) fails with a NullPointerException.
// The element lives for the whole visit. A page may hold several window programs, so the
// display moves into the "Your window" box (WindowBox.jsx) of the program that runs, and back
// to a hidden holder when that box closes.
// What the runner repairs in the program itself (time limits, listener output, EXIT_ON_CLOSE):
// guiFix.js.
//
// Checking a window program: a test may carry
//   look: "statements"       the body of a method that looks at the student's program and prints
//                            what it sees; the print is compared with `expect`. The FhT helpers
//                            below find the window and its parts, click them and read colours.
//   checkClass: "members"    the same with full control (the members of a class, with a main)

import { warmUp, runJava, mainClassOf } from "./javaRunner.js";

export const DISPLAY_W = 560, DISPLAY_H = 380;

let host = null;
let creating = null;
const movedFns = new Set();
const moved = () => movedFns.forEach((fn) => fn());
export function onDisplayMoved(fn) { movedFns.add(fn); return () => movedFns.delete(fn); }
export const displayIn = (slot) => !!(host && slot && host.parentNode === slot);

function holder() {
  let h = document.getElementById("fh-lab-display-holder");
  if (!h) {
    h = document.createElement("div");
    h.id = "fh-lab-display-holder";
    h.style.cssText = `position:fixed;left:-10000px;top:0;width:${DISPLAY_W}px;height:${DISPLAY_H}px;overflow:hidden;`;
    document.body.appendChild(h);
  }
  return h;
}

export function ensureDisplay() {
  if (!creating) creating = (async () => {
    await warmUp();
    host = document.createElement("div");
    host.className = "fh-lab-display";
    host.style.cssText = `width:${DISPLAY_W}px;height:${DISPLAY_H}px;`;
    holder().appendChild(host);
    window.cheerpjCreateDisplay(-1, -1, host);
  })();
  return creating;
}

export async function attachDisplay(slot) {
  await ensureDisplay();
  if (slot && slot.isConnected && host.parentNode !== slot) { slot.appendChild(host); moved(); }
}

export function detachDisplay(slot) {
  if (displayIn(slot)) { holder().appendChild(host); moved(); }
}

// ── The checker's helpers ──
// open(): the window the program's main made. describe(): a container's layout and parts, one
// line each. pixel(): the colour the program paints at a point. click / mouse / key: use it.
const FHT = `class FhT {
    static class Stop extends RuntimeException {
        Stop(String m) { super(m); }
    }
    static javax.swing.JFrame window() {
        for (int t = 0; t < 40; t++) {
            java.awt.Window[] all = java.awt.Window.getWindows();
            for (int i = all.length - 1; i >= 0; i--)
                if (all[i] instanceof javax.swing.JFrame && all[i].isShowing()) return (javax.swing.JFrame) all[i];
            try { Thread.sleep(25); } catch (InterruptedException e) { }
        }
        throw new Stop("No window is open");
    }
    static int count(java.awt.Container c, Class<?> k) {
        int n = 0;
        for (java.awt.Component x : c.getComponents()) {
            if (k.isInstance(x)) n++;
            if (x instanceof java.awt.Container && !(x instanceof javax.swing.JComboBox)) n += count((java.awt.Container) x, k);
        }
        return n;
    }
    static java.awt.Component walk(java.awt.Container c, Class<?> k, int[] n) {
        for (java.awt.Component x : c.getComponents()) {
            if (k.isInstance(x) && --n[0] == 0) return x;
            if (x instanceof java.awt.Container && !(x instanceof javax.swing.JComboBox)) {
                java.awt.Component r = walk((java.awt.Container) x, k, n);
                if (r != null) return r;
            }
        }
        return null;
    }
    static <T extends java.awt.Component> T find(javax.swing.JFrame f, Class<T> k, int nth) {
        java.awt.Component r = walk(f.getContentPane(), k, new int[] { nth });
        if (r == null) throw new Stop("The window has no " + k.getSimpleName() + (nth > 1 ? " number " + nth : ""));
        return k.cast(r);
    }
    static javax.swing.JButton button(javax.swing.JFrame f, String text) {
        for (int i = 1; i <= count(f.getContentPane(), javax.swing.JButton.class); i++) {
            javax.swing.JButton b = find(f, javax.swing.JButton.class, i);
            if (text.equals(b.getText())) return b;
        }
        throw new Stop("The window has no button " + text);
    }
    static String kind(Object x) {
        for (Class<?> k = x.getClass(); k != null; k = k.getSuperclass())
            if (k.getName().startsWith("javax.swing.") && !k.isAnonymousClass()) return k.getSimpleName();
        return x.getClass().getSimpleName();
    }
    static String text(java.awt.Component x) {
        String t = x instanceof javax.swing.JLabel ? ((javax.swing.JLabel) x).getText()
            : x instanceof javax.swing.AbstractButton ? ((javax.swing.AbstractButton) x).getText()
            : x instanceof javax.swing.text.JTextComponent ? ((javax.swing.text.JTextComponent) x).getText() : null;
        return kind(x) + (t == null ? "" : " [" + t + "]");
    }
    static String layout(java.awt.Container c) {
        java.awt.LayoutManager m = c.getLayout();
        if (m == null) return "no layout";
        if (m instanceof java.awt.GridLayout) return "GridLayout " + ((java.awt.GridLayout) m).getRows() + " x " + ((java.awt.GridLayout) m).getColumns();
        if (m instanceof java.awt.BorderLayout) return "BorderLayout";
        if (m instanceof java.awt.FlowLayout) return "FlowLayout";
        return m.getClass().getSimpleName();
    }
    static void describe(java.awt.Container c, String pad) {
        System.out.println(pad + layout(c));
        for (java.awt.Component x : c.getComponents()) {
            Object where = c.getLayout() instanceof java.awt.BorderLayout ? ((java.awt.BorderLayout) c.getLayout()).getConstraints(x) : null;
            System.out.println(pad + "  " + (where == null ? "" : where.toString().toUpperCase() + ": ") + text(x));
            if (x instanceof javax.swing.JPanel && ((javax.swing.JPanel) x).getComponentCount() > 0) describe((javax.swing.JPanel) x, pad + "    ");
        }
    }
    static String colour(java.awt.Color c) {
        if (c == null) return "none";
        Object[][] names = { { java.awt.Color.BLACK, "black" }, { java.awt.Color.WHITE, "white" }, { java.awt.Color.RED, "red" }, { java.awt.Color.GREEN, "green" },
            { java.awt.Color.BLUE, "blue" }, { java.awt.Color.YELLOW, "yellow" }, { java.awt.Color.ORANGE, "orange" }, { java.awt.Color.PINK, "pink" },
            { java.awt.Color.MAGENTA, "magenta" }, { java.awt.Color.CYAN, "cyan" }, { java.awt.Color.GRAY, "gray" }, { java.awt.Color.LIGHT_GRAY, "light gray" }, { java.awt.Color.DARK_GRAY, "dark gray" } };
        for (Object[] n : names) if (((java.awt.Color) n[0]).getRGB() == c.getRGB()) return (String) n[1];
        return c.getRed() + "," + c.getGreen() + "," + c.getBlue();
    }
    static String font(java.awt.Font f) {
        return f.getName() + (f.isBold() ? " bold" : "") + (f.isItalic() ? " italic" : "") + (f.isPlain() ? " plain" : "") + " " + f.getSize();
    }
    static java.awt.image.BufferedImage shot(java.awt.Component c) {
        if (c.getWidth() == 0) c.setSize(400, 300);
        java.awt.image.BufferedImage im = new java.awt.image.BufferedImage(c.getWidth(), c.getHeight(), java.awt.image.BufferedImage.TYPE_INT_RGB);
        java.awt.Graphics g = im.getGraphics();
        c.paint(g);
        g.dispose();
        return im;
    }
    static String pixel(java.awt.Component c, int x, int y) {
        java.awt.image.BufferedImage im = shot(c);
        if (x < 0 || y < 0 || x >= im.getWidth() || y >= im.getHeight()) return "outside";
        return colour(new java.awt.Color(im.getRGB(x, y)));
    }
    static void mouse(java.awt.Component c, int id, int x, int y) {
        c.dispatchEvent(new java.awt.event.MouseEvent(c, id, System.currentTimeMillis(), java.awt.event.InputEvent.BUTTON1_DOWN_MASK, x, y, 1, false, java.awt.event.MouseEvent.BUTTON1));
    }
    static void click(java.awt.Component c, int x, int y) {
        mouse(c, java.awt.event.MouseEvent.MOUSE_PRESSED, x, y);
        mouse(c, java.awt.event.MouseEvent.MOUSE_RELEASED, x, y);
        mouse(c, java.awt.event.MouseEvent.MOUSE_CLICKED, x, y);
    }
    static void key(java.awt.Component c, int code) {
        for (java.awt.event.KeyListener k : c.getKeyListeners()) {
            k.keyPressed(new java.awt.event.KeyEvent(c, java.awt.event.KeyEvent.KEY_PRESSED, System.currentTimeMillis(), 0, code, java.awt.event.KeyEvent.CHAR_UNDEFINED));
            k.keyReleased(new java.awt.event.KeyEvent(c, java.awt.event.KeyEvent.KEY_RELEASED, System.currentTimeMillis(), 0, code, java.awt.event.KeyEvent.CHAR_UNDEFINED));
        }
    }
}`;

// Puts `public static class FhCheck { … }` inside the public class, before its last }.
export function withCheckClass(code, members) {
  const cls = mainClassOf(code);
  const at = code.lastIndexOf("}");
  if (!cls || at < 0) return null;
  const before = code.slice(0, at);
  const extraFrom = before.split("\n").length + 1;
  const src = `${before}\npublic static class FhCheck {\n${members}\n}\n${code.slice(at)}${/\bFhT\./.test(members) ? `\n${FHT}` : ""}`;
  return { src, extraFrom, mainClass: `${cls}$FhCheck` };
}

// A test's `look`: runs the student's main first (its window opens), then the statements,
// where `f` is that window. (A look that starts with "//no main" gets neither.)
const lookMembers = (code, look) => {
  const bare = /^\s*\/\/no main/.test(look);
  return `static void look() throws Exception {
${bare ? "" : `${mainClassOf(code)}.main(new String[0]);\njavax.swing.JFrame f = FhT.window();`}
${look}
}
public static void main(String[] args) throws Exception {
FhWindow.begin();
try {
look();
} catch (FhT.Stop s) {
System.out.println(s.getMessage());
} finally {
FhWindow.end();
}
}`;
};

// Runs a program, or a test's check inside it. Compile errors on the lines the checker
// added are reported apart, as error type "HarnessError".
export async function runProgram(code, { inputs = [], timeoutMs = 6000, checkClass, look, gui, onPhase } = {}) {
  if (gui) await ensureDisplay();
  const members = look ? lookMembers(code, look) : checkClass;
  let src = code, extraFrom = null, mainClass;
  if (members) {
    const c = withCheckClass(code, members);
    if (c) ({ src, extraFrom, mainClass } = c);
  }
  const res = await runJava(src, { inputs, timeoutMs, onPhase, mainClass });
  if (res.error?.type === "CompileError" && extraFrom) {
    const mine = res.compileErrors.filter((e) => !e.line || e.line < extraFrom);
    const harness = res.compileErrors.filter((e) => e.line && e.line >= extraFrom);
    if (!mine.length && harness.length) return { ...res, error: { type: "HarnessError", msg: harness[0].msg }, compileErrors: [], harnessErrors: harness };
    return { ...res, compileErrors: mine, error: { ...res.error, line: mine[0]?.line, msg: mine[0]?.msg }, harnessErrors: harness };
  }
  return res;
}
