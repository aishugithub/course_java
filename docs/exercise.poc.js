// ── CodeExercise (vanilla JS) ── the Java twin of Foothold Python's CodeExercise.jsx
// The learner TYPES real Java, runs it in the browser, and is checked against tests (incl.
// hidden ones). Errors are explained by the coach; hints unlock one per failed check; the
// model solution appears only after repeated failures — and must still be typed.

import { runJava, onStatus, warmUp, plain } from "./javaRunner.js";
import { coachCompile, coachRuntime } from "./javaCoach.js";
import { grade } from "./grade.js";

const KIND = {
  type: { label: "TYPE IT", color: "var(--blue)", verb: "Type this program yourself, then run it." },
  write: { label: "WRITE IT", color: "var(--green)", verb: "Write the program yourself." },
  fix: { label: "FIX IT", color: "var(--red)", verb: "This code is broken. Run it, read what goes wrong, fix it." },
};

const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

const h = (tag, attrs = {}, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "html") el.innerHTML = v;
    else el.setAttribute(k, v);
  }
  kids.flat().forEach((c) => c != null && el.append(c.nodeType ? c : document.createTextNode(c)));
  return el;
};

const esc = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
// what the learner typed (marked \u0001…\u0002 by the runner) is coloured like Foothold Python
const withTyped = (s) => esc(s).replace(/\u0001([^\u0002]*)\u0002/g, '<span class="typed">$1</span>');

// ── tiny Java highlighter for the reference code ──
// One pass over the source: each token is classified once, so markup is never re-highlighted.
const TOKEN = /("(?:[^"\\\n]|\\.)*")|(\/\/.*)|\b(public|private|static|void|class|import|new|return|if|else|for|while|do|int|double|boolean|char|long|String|true|false|null|var|final)\b|\b(\d+)\b/g;
function highlight(code) {
  let out = "", at = 0;
  for (const m of code.matchAll(TOKEN)) {
    out += esc(code.slice(at, m.index));
    const cls = m[1] ? "s" : m[2] ? "c" : m[3] ? "k" : "n";
    out += `<span class="${cls}">${esc(m[0])}</span>`;
    at = m.index + m[0].length;
  }
  return out + esc(code.slice(at));
}

function editor(initial, { allowPaste, onChange, onPasteBlocked }) {
  const gutter = h("div", { class: "gutter", "aria-hidden": "true" });
  const ta = h("textarea", { class: "code", spellcheck: "false", autocapitalize: "off", autocomplete: "off", autocorrect: "off", "aria-label": "Your Java code" });
  ta.value = initial;
  const lines = () => { gutter.textContent = Array.from({ length: ta.value.split("\n").length }, (_, i) => i + 1).join("\n"); };
  const sync = () => { lines(); onChange(ta.value); };
  ta.addEventListener("input", sync);
  ta.addEventListener("scroll", () => { gutter.scrollTop = ta.scrollTop; });
  ta.addEventListener("keydown", (e) => {
    const { selectionStart: a, selectionEnd: b, value: v } = ta;
    const put = (text, caret) => { ta.setRangeText(text, a, b, "end"); if (caret != null) ta.selectionStart = ta.selectionEnd = caret; sync(); };
    if (e.key === "Tab") { e.preventDefault(); put("    "); }
    else if (e.key === "Enter") {
      // keep the indent; one level deeper after {
      e.preventDefault();
      const lineStart = v.lastIndexOf("\n", a - 1) + 1;
      const indent = v.slice(lineStart, a).match(/^\s*/)[0];
      const deeper = /\{\s*$/.test(v.slice(lineStart, a)) ? "    " : "";
      put("\n" + indent + deeper);
    } else if (e.key === "}" ) {
      const lineStart = v.lastIndexOf("\n", a - 1) + 1;
      if (/^\s{4,}$/.test(v.slice(lineStart, a))) { e.preventDefault(); ta.setRangeText("}", a - 4, b, "end"); sync(); }
    }
  });
  if (!allowPaste) ta.addEventListener("paste", (e) => { e.preventDefault(); onPasteBlocked(); });
  lines();
  return { el: h("div", { class: "editor" }, gutter, ta), ta };
}

export function mountExercise(root, spec, { onPass } = {}) {
  const kind = KIND[spec.kind] || KIND.write;
  const key = `fhj-code:${spec.id}`;
  let code = store.get(key) ?? spec.starter ?? "";
  let busy = false, fails = 0, hintsShown = 0, passed = store.get(`fhj-pass:${spec.id}`) === "1";
  let session = null; // a Run waiting for input: { code, typed[] }

  const statusPill = h("span", { class: "pill" });
  onStatus((s) => {
    statusPill.textContent = { idle: "☕ Java idle", loading: "☕ Starting Java…", warming: "☕ Warming up the compiler…", ready: "☕ Java 17 ready", failed: "⚠️ Java could not start" }[s];
    statusPill.dataset.s = s;
  });

  const note = h("div", { class: "note", hidden: "" });
  const ed = editor(code, {
    allowPaste: spec.allowPaste,
    onChange: (v) => { code = v; store.set(key, v); session = null; },
    onPasteBlocked: () => { note.hidden = false; note.textContent = "✋ Pasting is switched off here — typing the code yourself is how your fingers learn Java."; setTimeout(() => (note.hidden = true), 4000); },
  });

  const term = h("div", { class: "term" }, h("div", { class: "muted" }, "Output appears here when you press ▶ Run."));
  const verdict = h("div", { class: "verdict" });
  const hintBox = h("div", { class: "hints" });
  const runBtn = h("button", { class: "btn run", onclick: () => run() }, "▶ Run");
  const checkBtn = h("button", { class: "btn check", onclick: () => check() }, "✓ Check");
  const badge = h("div", { class: "done-badge", hidden: passed ? null : "" }, "✅ Solved");
  if (!passed) badge.hidden = true;

  const setBusy = (b, label) => {
    busy = b;
    runBtn.disabled = checkBtn.disabled = b;
    if (b) term.replaceChildren(h("div", { class: "muted" }, label));
  };

  function coachCard(c) {
    return h("div", { class: "coach" },
      h("div", { class: "coach-title" }, "🩺 " + c.title),
      c.src ? h("div", { class: "coach-src" }, h("span", { class: "muted" }, `line ${c.line}: `), c.src) : null,
      h("div", { class: "coach-body" }, c.body),
      c.tip ? h("div", { class: "coach-tip" }, "👉 " + c.tip) : null,
      c.raw ? h("details", {}, h("summary", {}, "What Java actually said"), h("code", {}, c.raw)) : null);
  }

  function showResult(res, { asking } = {}) {
    const kids = [];
    if (res.error?.type === "CompileError") {
      kids.push(h("pre", { class: "err" }, res.compileErrors.map((e) => `${res.className}.java:${e.line}: error: ${e.msg}`).join("\n")));
      verdict.replaceChildren(coachCard(coachCompile(res.compileErrors[0], code)));
      term.replaceChildren(...kids);
      return;
    }
    const out = h("pre", { class: "out", html: withTyped(res.stdout) });
    kids.push(out);
    if (asking) {
      const inp = h("input", { class: "ask", "aria-label": "Your program is waiting: type your answer", autocapitalize: "off", autocomplete: "off", spellcheck: "false" });
      const send = () => answer(inp.value);
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); send(); } });
      out.append(inp, h("button", { class: "enter", onclick: send }, "Enter ↵"));
      kids.push(h("div", { class: "waiting" }, "⌨️ Your program is waiting for you. Type an answer and press Enter."));
      setTimeout(() => inp.focus(), 0);
    } else if (!res.stdout && !res.error) kids.push(h("div", { class: "muted" }, "(the program ran but printed nothing)"));
    if (res.error && res.error.type !== "NeedsInput") {
      kids.push(h("pre", { class: "err" }, res.trace || `${res.error.type}`));
      verdict.replaceChildren(coachCard(coachRuntime(res.error, code)));
    }
    term.replaceChildren(...kids);
    term.scrollTop = term.scrollHeight;
  }

  // Java in the browser cannot pause mid-program for input, so (like Foothold Python) each
  // answer re-runs the program from the top with every answer so far: one smooth conversation.
  async function step(s) {
    setBusy(true, s.typed.length ? "Running…" : "Compiling & running…");
    verdict.replaceChildren();
    const res = await runJava(s.code, { inputs: s.typed });
    setBusy(false);
    const waiting = res.error?.type === "NeedsInput";
    session = waiting ? s : null;
    showResult(res, { asking: waiting });
  }
  const run = () => { if (!busy) step({ code, typed: [] }); };
  const answer = (v) => { if (!busy && session) step({ ...session, typed: [...session.typed, v] }); };

  async function check() {
    if (busy) return;
    session = null;
    setBusy(true, "Checking with the tests…");
    const r = await grade(spec, code);
    setBusy(false);
    if (r.first) showResult(r.first);
    const list = h("ul", { class: "items" }, r.items.map((it) => h("li", { class: it.ok ? "ok" : "bad" }, (it.ok ? "✓ " : "✗ ") + it.label + (it.msg ? " — " + it.msg : ""))));
    if (r.ok) {
      verdict.replaceChildren(h("div", { class: "pass" }, h("b", {}, "🎉 All checks passed!"), " ", spec.praise || "Well done."), list);
      if (!passed) { passed = true; store.set(`fhj-pass:${spec.id}`, "1"); badge.hidden = false; onPass?.(); }
    } else {
      fails++;
      verdict.replaceChildren(h("div", { class: "fail" }, h("b", {}, "Not yet."), " Fix the first ✗ below, then check again."), list, ...(r.coach ? [coachCard(r.coach)] : []));
      renderHints();
    }
  }

  function renderHints() {
    const hints = spec.hints || [];
    const kids = [];
    hints.slice(0, hintsShown).forEach((t, i) => kids.push(h("div", { class: "hint" }, `💡 Hint ${i + 1}: `, h("span", { html: t }))));
    if (hintsShown < hints.length && fails > hintsShown)
      kids.push(h("button", { class: "btn ghost", onclick: () => { hintsShown++; renderHints(); } }, `💡 Show hint ${hintsShown + 1} of ${hints.length}`));
    if (spec.solution && fails >= Math.max(2, hints.length + 1))
      kids.push(h("details", { class: "solution" }, h("summary", {}, "👀 Show a model answer (you still type it in)"), h("pre", { class: "show", html: highlight(spec.solution) })));
    hintBox.replaceChildren(...kids);
  }

  root.replaceChildren(...[
    h("div", { class: "ex-head" }, h("span", { class: "kind", style: `background:${kind.color}` }, kind.label), h("h3", {}, spec.title), badge),
    h("p", { class: "verb" }, kind.verb),
    h("div", { class: "task", html: spec.task }),
    spec.show ? h("pre", { class: "show", html: highlight(spec.show) }) : null,
    h("div", { class: "file" }, h("span", {}, "📄 Main.java"), statusPill),
    ed.el, note,
    h("div", { class: "bar" }, runBtn, checkBtn,
      h("button", { class: "btn ghost", onclick: () => { if (confirm("Start this exercise again from the beginning?")) { ed.ta.value = spec.starter ?? ""; ed.ta.dispatchEvent(new Event("input")); } } }, "↺ Reset")),
    term, verdict, hintBox].filter(Boolean));
  warmUp();
}
