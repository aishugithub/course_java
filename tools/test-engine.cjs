// Opens a page in headless Chromium and prints window.log once window.done is set.
//   node poc/tools/test-engine.cjs http://localhost:8766/poc/engine-test.html
const { chromium } = require("playwright");
(async () => {
  const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: "localhost,127.0.0.1" } : undefined;
  const b = await chromium.launch({ proxy });
  const p = await b.newPage();
  p.on("pageerror", (e) => console.log("[pageerror]", e.message));
  p.on("console", (m) => { if (m.text().startsWith("LOG ")) console.log(m.text().slice(4)); });
  await p.goto(process.argv[2]);
  await p.waitForFunction(() => window.done, null, { timeout: +(process.argv[3] || 240000) });
  await b.close();
})();
