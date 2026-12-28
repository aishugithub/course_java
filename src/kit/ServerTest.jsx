// ── The page of a class test that is kept and marked in the backend (Tests.gs) ──
// Such a test has no file in src/lessons. Its unit in config/course.config.js says
//   server: { questions: 15, minutes: 15, crumb: "...", about: "...", parts?: { Syntax: 20, Logic: 20 } }
// and nothing else about it is public. The questions come from TestPapers.gs.

import { serverUnit } from "../shell/serverTests.js";
import TestShell from "./TestShell.jsx";

export default function ServerTest({ unitId, ...props }) {
  const u = serverUnit(unitId);
  return <TestShell {...props} unitId={unitId} title={u.title} crumb={u.server.crumb} about={u.server.about} minutes={u.server.minutes} server={u.server} />;
}
