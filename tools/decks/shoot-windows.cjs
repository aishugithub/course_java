// Real screenshots of the window programs of a unit deck (Unit V), taken on Linux with a virtual screen.
//   Needs: a JDK 17 or newer, xvfb, xfwm4 (draws the title bars), dbus-run-session. Then: node tools/decks/shoot-windows.cjs unit5 [name ...]
// windows[name] = { src, acts, out? }  acts: one action per line, done on the open window:
//   shot NAME | click BUTTON | type N TEXT (into text field N) | check TEXT | mouse X Y (click in the panel) | key RIGHT | size W H
// Pictures go to tools/decks/<unit>/<name>.png. `out` = what the program must print in all.
const fs = require("fs"), os = require("os"), path = require("path"), { spawnSync } = require("child_process");
const { clean } = require("./kit.cjs");
const [, , unit, ...only] = process.argv;
const { windows } = require("./" + unit + ".cjs");
const outDir = path.join(__dirname, unit);
fs.mkdirSync(outDir, { recursive: true });
const SHOOT = `import java.awt.*; import java.awt.event.*; import java.awt.image.*; import java.io.*; import java.nio.file.*; import java.util.List; import javax.swing.*;
public class Shoot {
  static JFrame f; static Robot r;
  static <T> T find(Container c, Class<T> k, String text, int[] n) {
    for (Component x : c.getComponents()) {
      if (k.isInstance(x) && (text == null || (x instanceof AbstractButton && ((AbstractButton) x).getText().equals(text))) && --n[0] == 0) return k.cast(x);
      if (x instanceof Container) { T t = find((Container) x, k, text, n); if (t != null) return t; }
    }
    return null;
  }
  static void click(Component c, int x, int y) { Point p = c.getLocationOnScreen(); r.mouseMove(p.x + x, p.y + y); r.delay(80); r.mousePress(InputEvent.BUTTON1_DOWN_MASK); r.delay(40); r.mouseRelease(InputEvent.BUTTON1_DOWN_MASK); r.waitForIdle(); r.delay(150); }
  static void mid(Component c) { click(c, c.getWidth() / 2, c.getHeight() / 2); }
  public static void main(String[] a) throws Exception {
    r = new Robot(); r.mouseMove(900, 800);
    Class.forName("Main").getMethod("main", String[].class).invoke(null, (Object) new String[0]);
    r.delay(500);
    for (Frame x : Frame.getFrames()) if (x.isVisible()) f = (JFrame) x;
    f.setLocation(60, 60); f.toFront(); r.delay(400);
    for (String l : Files.readAllLines(Paths.get(a[0]))) {
      String[] w = l.trim().split(" ", 2); String v = w.length > 1 ? w[1] : "";
      switch (w[0]) {
        case "click": case "check": mid(find(f.getContentPane(), AbstractButton.class, v, new int[]{1})); break;
        case "type": { String[] p = v.split(" ", 2); JTextField t = find(f.getContentPane(), JTextField.class, null, new int[]{Integer.parseInt(p[0])}); mid(t); t.setText(p[1]); break; }
        case "mouse": { String[] p = v.split(" "); click(f.getContentPane(), Integer.parseInt(p[0]), Integer.parseInt(p[1])); break; }
        case "key": { int k = KeyEvent.class.getField("VK_" + v).getInt(null); r.keyPress(k); r.delay(30); r.keyRelease(k); r.waitForIdle(); r.delay(120); break; }
        case "size": { String[] p = v.split(" "); f.setSize(Integer.parseInt(p[0]), Integer.parseInt(p[1])); r.delay(400); break; }
        case "shot": { r.mouseMove(900, 800); r.waitForIdle(); r.delay(300);
          List<Image> im = r.createMultiResolutionScreenCapture(f.getBounds()).getResolutionVariants();
          javax.imageio.ImageIO.write((RenderedImage) im.get(im.size() - 1), "png", new File(a[1], v + ".png")); break; }
        default: throw new Error(l);
      }
    }
    System.out.flush(); Runtime.getRuntime().halt(0);
  }
}`;
const root = fs.mkdtempSync(path.join(os.tmpdir(), "win-"));
const todo = Object.entries(windows).filter(([n]) => !only.length || only.includes(n));
let bad = 0, sh = 'xfconf-query -c xfwm4 -p /general/theme -n -t string -s Default-xhdpi\nxfconf-query -c xfwm4 -p /general/title_font -n -t string -s "Sans Bold 16"\nxfconf-query -c xfwm4 -p /general/button_layout -n -t string -s "O|HMC"\nxfwm4 --compositor=off >/dev/null 2>&1 &\nsleep 2\n';
for (const [name, w] of todo) {
  const d = path.join(root, name);
  fs.mkdirSync(d);
  fs.writeFileSync(path.join(d, "Main.java"), clean(w.src));
  fs.writeFileSync(path.join(d, "Shoot.java"), SHOOT);
  fs.writeFileSync(path.join(d, "acts"), w.acts.trim());
  const c = spawnSync("javac", ["-nowarn", "--release", "17", "Main.java", "Shoot.java"], { cwd: d, encoding: "utf8" });
  if (c.status) { bad++; console.log(`FAIL ${name} does not compile\n${c.stderr}`); continue; }
  sh += `(cd ${d} && timeout 60 java -Dsun.java2d.uiScale=2 Shoot acts ${JSON.stringify(outDir)} >out 2>err; echo $? >code)\n`;
}
spawnSync("xvfb-run", ["-a", "-s", "-screen 0 2400x1900x24", "dbus-run-session", "--", "bash", "-c", sh], { encoding: "utf8" });
for (const [name, w] of todo) {
  const d = path.join(root, name), rd = (n) => { try { return fs.readFileSync(path.join(d, n), "utf8").trimEnd(); } catch { return ""; } };
  if (!fs.existsSync(path.join(d, "code"))) continue;
  const err = rd("err").split("\n").filter((l) => l.trim() && !/^Picked up|AT-SPI/.test(l)).join("\n");
  const ok = rd("code") === "0" && !err && (w.out === undefined || rd("out") === w.out);
  if (!ok) bad++;
  console.log(ok ? `ok   ${name}` : `FAIL ${name}\n${rd("out")}\n${err}`);
}
fs.rmSync(root, { recursive: true, force: true });
console.log(bad ? `${bad} FAILED` : `all ${todo.length} window programs right`);
process.exit(bad ? 1 : 0);
