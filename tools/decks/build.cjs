// Build a unit deck: the version for other teachers, with no mention of Foothold (Aishu, 2026-12-23: only this one).
//   npm install --prefix <any folder> pptxgenjs      (not a dependency of the site)
//   NODE_PATH=<that folder>/node_modules node tools/decks/build.cjs unit3 "javacoursedocument/Unit 3"
const path = require("path"), fs = require("fs");
const pptxgen = require("pptxgenjs"), JSZip = require("jszip");   // jszip comes with pptxgenjs
const { makeKit } = require("./kit.cjs");
const [, , unit, outDir] = process.argv;
const deck = require("./" + unit + ".cjs");
(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  for (const teachers of [true]) {
    const kit = makeKit(pptxgen, { teachers, footer: deck.footer });
    kit.pres.title = deck.title;
    deck.build(kit);
    const file = path.join(outDir, deck.file + (teachers ? "_for_teachers" : "") + ".pptx");
    // write without the zip's folder entries: some cloud viewers refuse a file that has them
    const zip = await JSZip.loadAsync(await kit.pres.write({ outputType: "nodebuffer" }), { createFolders: false });
    Object.keys(zip.files).filter((n) => zip.files[n].dir).forEach((n) => { delete zip.files[n]; });
    fs.writeFileSync(file, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
    console.log(`${file}: ${kit.count()} slides`);
    kit.warnings.forEach((w) => console.log("  ! " + w));
  }
})();
