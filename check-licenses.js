#!/usr/bin/env node
/* Every module in this registry must declare its own licence in its front
 * matter. There is no default: a module without one is not offered, because a
 * content repository that silently licenses whatever is added to it is a trap.
 * The front matter is read by the engine: a built checkout of `booklet` beside
 * this repo, or at BOOKLET_ENGINE, as for build-registry.js.
 * Run:  node check-licenses.js   (exit 1 if any module declares none) */
const fs = require("fs"), path = require("path");
const ENGINE_DIR = path.resolve(process.env.BOOKLET_ENGINE || path.join(__dirname, "..", "booklet"));
const built = path.join(ENGINE_DIR, "compile", "built.js");
const missing = fs.existsSync(built) ? require(built).problem() : "Needs a checkout of the engine (github.com/benthepsychologist/booklet) at ../booklet or BOOKLET_ENGINE.";
if (missing) { console.error(missing); process.exit(1); }
const E = require(path.join(ENGINE_DIR, "build", "engine.js"));
const dir = path.join(__dirname, "modules");
let bad = 0;
for (const n of fs.readdirSync(dir).sort()) {
  if (!n.endsWith(".md") || n.toLowerCase() === "readme.md") continue;
  const book = E.parseBooklet(fs.readFileSync(path.join(dir, n), "utf8"), { answers: false, asPage: true });
  if (!String((book.frontMatter || {}).license || "").trim()) { console.log(`⛔ modules/${n} declares no license`); bad++; }
}
console.log(bad ? `${bad} module(s) without a license` : "every module declares a license");
process.exit(bad ? 1 : 0);
