// ── "Build it up": the small programs before "Code it" (one experiment) ──
// Content: buildUpPrograms.jsx. Each program is an idea card and a half-filled TYPE IT
// exercise (kit/CodeExercise.jsx: Run is a plain console, Check feeds the tests'
// inputs). Pasting is blocked as in Code it (PasteGuard), except for a teacher
// account. A passed program is kept on this device (LabPage's fh-lab:<unitId>
// record) and its solved copy goes to the student's account as program b1, b2, ...
// of the experiment, so "Code it" also opens on another computer.

import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";
import CodeExercise from "../kit/CodeExercise.jsx";
import { PasteGuard } from "./LabCode.jsx";
import { useTeacher } from "../shell/role.js";
import { loadSession } from "../shell/session.js";
import { savePrograms } from "../shell/api.js";

// The solved copy rides to the account; CodeExercise marks it saved with the reply.
function sendSolved(unitId, id, code) {
  const student = loadSession();
  if (!student) return null;
  return savePrograms(student, unitId, [{ id, code, solved: true }])
    .then((r) => ({ programSaved: (r && r.success && r.saved && r.saved[id]) || null }), () => null);
}

// idea.lessons (a list) or idea.lesson (one): the lessons that teach the idea in full.
const lessonsOf = (idea) => idea.lessons || (idea.lesson ? [idea.lesson] : []);

function IdeaCard({ n, count, idea }) {
  return (
    <div style={{ background: tint(T.blue, "0C"), border: `1px solid ${tint(T.blue, "40")}`, borderLeft: `4px solid ${T.blue}`, borderRadius: 10, padding: "14px 18px", marginTop: 26, maxWidth: 900 }}>
      <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.4, color: T.blue, fontWeight: 700 }}>SMALL PROGRAM {n} OF {count} · THE IDEA</div>
      <div style={{ fontSize: 17, fontWeight: 700, color: T.text, margin: "4px 0 8px" }}>{idea.title}</div>
      {idea.text.map((t, i) => <p key={i} style={{ margin: "0 0 8px", fontSize: 15, lineHeight: 1.65, color: T.slate }}>{t}</p>)}
      {idea.example && (
        <pre style={{ margin: "4px 0 0", fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13.5, lineHeight: 1.6, background: T.card, border: `1px solid ${T.border}`, borderRadius: 8, padding: "8px 12px", color: T.text, whiteSpace: "pre-wrap" }}>{idea.example}</pre>
      )}
      {lessonsOf(idea).length > 0 && (
        <div style={{ marginTop: 10, fontSize: 14 }}>
          📖 Full lesson{lessonsOf(idea).length > 1 ? "s" : ""}: {lessonsOf(idea).map((l, i) => (
            <span key={l.unitId}>{i > 0 && " · "}<a href={`#/unit/${l.unitId}`} style={{ color: T.blue, fontWeight: 700 }}>{l.label}</a></span>
          ))}
        </div>
      )}
    </div>
  );
}

// programs: buildUpOf(unitId); done[i]: program i has passed.
export default function BuildUp({ unitId, programs, done, onPass, onReport, onPaste }) {
  const teacher = useTeacher();
  const passed = done.filter(Boolean).length;
  return (
    <div>
      <div style={{ maxWidth: "86ch", fontSize: 15, lineHeight: 1.7, color: T.slate }}>
        The full program uses a few ideas you may not have met yet. Here they are one at a time: read the idea, then type the
        missing ✎ lines of a small program that uses it. When all {programs.length} pass, Code it opens and the full program
        puts them together.{teacher ? "" : " Pasting is switched off here too."}
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 12, flexWrap: "wrap", alignItems: "center" }}>
        {programs.map((p, i) => (
          <span key={p.spec.id} style={{ fontSize: 12.5, padding: "3px 10px", borderRadius: 999, border: `1.5px solid ${done[i] ? T.green : T.border}`, background: done[i] ? tint(T.green, "14") : T.card, color: done[i] ? T.green : T.slate, fontWeight: 600 }}>
            {done[i] ? "✓" : i + 1} {p.spec.title}
          </span>
        ))}
        <span style={{ fontSize: 12.5, color: T.muted, marginLeft: 4 }}>{passed} of {programs.length} passed</span>
      </div>
      {programs.map((p, i) => (
        <div key={p.spec.id} data-build-up={p.spec.id}>
          <IdeaCard n={i + 1} count={programs.length} idea={p.idea} />
          <PasteGuard off={teacher} onBlocked={(via) => onPaste?.(i, via)}>
            <CodeExercise spec={p.spec} unitId={unitId} storageKey={`${unitId}:${p.spec.id}`} solved={!!done[i]}
              onPass={(payload, code) => { onPass?.(i, payload); return sendSolved(unitId, p.spec.id, code); }}
              onReport={(payload) => onReport?.(i, payload)} />
          </PasteGuard>
        </div>
      ))}
    </div>
  );
}
