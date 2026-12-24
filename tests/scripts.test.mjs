import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const check = path.join(root, "skills/check-ui/scripts/check-page.mjs");
const scan = path.join(root, "skills/check-ui/scripts/scan-source.mjs");
const capture = path.join(root, "skills/find-ui-references/scripts/capture-reference.mjs");
const render = path.join(root, "skills/make-ui-images/scripts/render-object.mjs");
const findImages = path.join(root, "skills/make-ui-images/scripts/find-images.mjs");
const library = path.join(root, "skills/find-ui-references/scripts/library.mjs");
const slop = path.join(root, "tests/fixtures/slop.html");
const tide = path.join(root, "examples/tide-table");
const temp = () => mkdtempSync(path.join(os.tmpdir(), "ui-skills-"));

const run = (script, args, cwd, env = {}) =>
  new Promise((resolve) => {
    execFile(process.execPath, [script, ...args], { cwd, encoding: "utf8", env: { ...process.env, ...env } }, (error, stdout, stderr) =>
      resolve({ code: error?.code ?? 0, stdout, stderr })
    );
  });

test("the generic page is caught", async () => {
  const cwd = temp();
  const { code, stdout } = await run(check, [slop, "--json", "--widths", "390,1440", "--themes", "light"], cwd);
  assert.equal(code, 1);
  const rules = new Set(JSON.parse(stdout).findings.map((f) => f.rule));
  for (const rule of [
    "contrast", "text-overlap", "missing-image", "invisible-text", "sideways-scroll", "no-name", "dead-link", "missing-font", "no-lang",
    "no-focus-ring", "reduced-motion", "gradient-text", "purple-gradient", "glass", "eyebrow", "all-centered",
    "icon-card-grid", "filler-copy", "vague-action", "invented-proof", "emoji-chrome", "reveal-everything",
  ]) assert.ok(rules.has(rule), `${rule} was not reported`);
  assert.ok(existsSync(path.join(cwd, ".ui/shots")));
});

test("a screen filled with the default blue is caught, another color is not", async () => {
  const cwd = temp();
  const rules = async (name, color) => {
    const file = path.join(cwd, `${name}.html`);
    writeFileSync(file, `<!doctype html><html lang="en"><title>${name}</title><body style="margin:0"><main style="background:${color};color:#fff;min-height:100vh"><h1>Today</h1></main></body></html>`);
    const { stdout } = await run(check, [file, "--json", "--widths", "1440", "--themes", "light"], cwd);
    return JSON.parse(stdout).findings.map((f) => f.rule);
  };
  assert.ok((await rules("royal", "#2138b5")).includes("stock-blue"));
  assert.ok(!(await rules("bottle", "#0f4a3c")).includes("stock-blue"));
});

test("the example page passes", async () => {
  const [page, source] = await Promise.all([
    run(check, [path.join(tide, "index.html"), "--json"], temp()),
    run(scan, [".", "--json"], tide),
  ]);
  assert.equal(page.code, 0, page.stdout);
  assert.equal(source.code, 0, source.stdout);
});

test("the before and after pages differ the way the README says", async () => {
  const pages = ["coffee-landing", "gym-dashboard", "barber-booking", "plant-shop"].flatMap((name) => ["without", "with"].map((kind) => [name, kind]));
  await Promise.all(pages.map(async ([name, kind]) => {
    const file = path.join(root, "examples/before-after", name, `${kind}.html`);
    const { stdout } = await run(check, [file, "--json", "--widths", "390,1440", "--themes", "light"], temp());
    assert.equal(JSON.parse(stdout).pass, kind === "with", `${name}/${kind}: ${stdout}`);
  }));
});

test("the pages made with the library pass", async () => {
  await Promise.all(readdirSync(path.join(root, "examples/library"), { withFileTypes: true }).filter((e) => e.isDirectory()).map(async ({ name }) => {
    const cwd = path.join(root, "examples/library", name);
    const { code, stdout } = await run(check, ["index.html", "--json", "--widths", "390,1440", "--themes", "light"], cwd);
    assert.equal(code, 0, `${name}: ${stdout}`);
  }));
});

test("a tell can be allowed with a reason, and only with one", async () => {
  const cwd = temp();
  const args = [slop, "--json", "--widths", "1440", "--themes", "light"];
  writeFileSync(path.join(cwd, "ui-check.json"), JSON.stringify({ allow: [{ rule: "glass", reason: "Panels float above a live map" }, { rule: "contrast", reason: "Trying to hide a broken thing" }] }));
  const report = JSON.parse((await run(check, args, cwd)).stdout);
  assert.deepEqual(report.allowed.map((f) => f.rule), ["glass"]);
  assert.ok(report.findings.some((f) => f.rule === "contrast"));
  writeFileSync(path.join(cwd, "ui-check.json"), JSON.stringify({ allow: [{ rule: "glass", reason: "nice" }] }));
  assert.equal((await run(check, args, cwd)).code, 2);
});

test("the source scan reads code and the design record", async () => {
  const cwd = temp();
  writeFileSync(path.join(cwd, "a.css"), "button{outline:none;transition:all .3s}\n@keyframes x{to{opacity:1}}\n.b{color:#12ab34}");
  writeFileSync(path.join(cwd, "a.tsx"), '<div\n  onClick={go}>x</div>\n<div className="from-purple-500 to-indigo-600" />');
  writeFileSync(path.join(cwd, "DESIGN.md"), "# D\n\n## References\n\n[One](https://one.example)\n\n## Color\n\n#111111 #222222 #333333");
  const { code, stdout } = await run(scan, [".", "--json"], cwd);
  assert.equal(code, 1);
  const rules = new Set(JSON.parse(stdout).findings.map((f) => f.rule));
  for (const rule of ["outline-removed", "transition-all", "no-reduced-motion", "click-on-div", "stock-gradient", "no-references", "undeclared-color"]) {
    assert.ok(rules.has(rule), `${rule} was not reported`);
  }
});

test("a reference is measured", async () => {
  const cwd = temp();
  const { code } = await run(capture, [path.join(tide, "index.html"), "--screens", "2"], cwd);
  assert.equal(code, 0);
  const dir = path.join(cwd, ".ui/references", readdirSync(path.join(cwd, ".ui/references"))[0]);
  const { desktop } = JSON.parse(readFileSync(path.join(dir, "measurements.json"), "utf8"));
  assert.equal(desktop.type.h1.family, "Overpass Variable");
  assert.equal(desktop.type.h1.weight, "800");
  assert.equal(desktop.type.h1.tracking, "-0.04em");
  assert.ok(existsSync(path.join(dir, "phone-1.png")));
});

test("an object is rendered from code", async () => {
  const cwd = temp();
  const { code, stderr } = await run(render, [path.join(root, "skills/make-ui-images/assets/object.example.mjs"), "--out", path.join(cwd, "cup.webp"), "--width", "400"], root);
  assert.equal(code, 0, stderr);
  const file = readFileSync(path.join(cwd, "cup.webp"));
  assert.equal(file.toString("latin1", 8, 12), "WEBP");
  assert.ok(file.length > 3000, "the picture looks empty");
});

// The image sites are played by a local server, with answers in the shape of the real ones.
test("free pictures are found, filtered by license and credited", async () => {
  const cwd = temp();
  const photo = readFileSync(path.join(root, "docs/tide-desktop.jpg"));
  const server = createServer((request, response) => {
    const at = `http://localhost:${server.address().port}`;
    const json = (body) => response.setHeader("content-type", "application/json").end(JSON.stringify(body));
    const { pathname } = new URL(request.url, at);
    if (pathname === "/v1/images/") return json({ results: [
      { title: "Chalk | hands", creator: "Ana", license: "by", license_url: "https://creativecommons.org/licenses/by/2.0/", foreign_landing_url: "https://example.org/1", url: `${at}/a.jpg`, thumbnail: `${at}/a.jpg`, width: 3000, height: 2000, source: "flickr" },
      { title: "Too small", creator: "Bo", license: "cc0", foreign_landing_url: "https://example.org/2", url: `${at}/a.jpg`, thumbnail: `${at}/a.jpg`, width: 300, height: 200 },
    ] });
    const info = (license, id) => ({ title: `File:Plate ${id}.jpg`, index: id, imageinfo: [{ url: `${at}/b.jpg`, thumburl: `${at}/b.jpg`, descriptionurl: `https://example.org/c${id}`, width: 2400, height: 1600, extmetadata: { LicenseShortName: { value: license }, Artist: { value: "<a href='#'>Cy</a>" } } }] });
    if (pathname === "/w/api.php") return json({ query: { pages: { 1: info("Public domain", 1), 2: info("CC BY-SA 4.0", 2) } } });
    return response.setHeader("content-type", "image/jpeg").end(photo);
  });
  await new Promise((resolve) => server.listen(0, resolve));
  const base = `http://localhost:${server.address().port}`;
  const env = { OPENVERSE_URL: base, COMMONS_URL: base };
  try {
    const search = await run(findImages, ["barbell", "--shape", "wide"], cwd, env);
    assert.equal(search.code, 0, search.stderr);
    const found = JSON.parse(readFileSync(path.join(cwd, ".ui/images/found.json"), "utf8"));
    assert.deepEqual(found.map((p) => p.license).sort(), ["by", "pdm"]);
    assert.ok(existsSync(path.join(cwd, ".ui/images/sheet.jpg")));
    const taken = await run(findImages, ["--take", "1,2", "--to", "img", "--width", "800"], cwd, env);
    assert.equal(taken.code, 0, taken.stderr);
    const credits = readFileSync(path.join(cwd, "img/CREDITS.md"), "utf8");
    assert.match(credits, /Chalk hands\]\(https:\/\/example\.org\/1\) \| Ana \| \[CC BY\]/);
    assert.match(credits, /\| Cy \| Public domain/);
    assert.equal(readdirSync(path.join(cwd, "img")).filter((f) => f.endsWith(".webp")).length, 2);
  } finally {
    server.close();
  }
});

test("every skill has valid front matter and working links", () => {
  for (const name of readdirSync(path.join(root, "skills"))) {
    const dir = path.join(root, "skills", name);
    const text = readFileSync(path.join(dir, "SKILL.md"), "utf8");
    assert.equal(text.match(/^name: (.+)$/m)[1], name);
    assert.ok(text.match(/^description: (.+)$/m)[1].length <= 1024, `${name}: description too long`);
    const paths = [...text.matchAll(/\]\((?!https?:)([^)#]+)/g), ...text.matchAll(/`(\.\.\/[^`]+)`/g)].map((m) => m[1]);
    for (const target of paths) assert.ok(existsSync(path.join(dir, target)), `${name}: ${target} does not exist`);
  }
  const copies = ["check-ui", "find-ui-references", "make-ui-images"].map((s) => readFileSync(path.join(root, `skills/${s}/scripts/browser.mjs`), "utf8"));
  assert.equal(new Set(copies).size, 1, "the copies of browser.mjs differ");
});

test("every reference in the library is complete and has a source", () => {
  const load = (set) => JSON.parse(readFileSync(path.join(root, `skills/find-ui-references/library/${set}.json`), "utf8"));
  const [worlds, products, compositions, fonts, kinds, twists] = ["worlds", "products", "compositions", "fonts", "kinds", "twists"].map(load);
  assert.ok(worlds.length >= 100 && products.length >= 40);
  const ids = [...worlds, ...products, ...compositions, ...fonts, ...kinds, ...twists].map((item) => item.id);
  assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [], "ids are used twice");
  for (const item of [...worlds, ...products]) {
    for (const [name, hex] of Object.entries(item.colors)) assert.match(hex, /^#[0-9a-f]{6}$/, `${item.id}: ${name}`);
    assert.ok(item.tags.length >= 3 && item.source, item.id);
  }
  for (const w of worlds) {
    assert.ok(Object.keys(w.colors).length >= 3, `${w.id}: colors`);
    assert.match(w.source, /^https:\/\//, w.id);
    for (const field of ["look", "build", "type", "motion", "family"]) assert.ok(w[field], `${w.id}: ${field}`);
  }
  for (const p of products) assert.match(p.source, /^@?[\w./-]+@\d+\.\d+\.\d+/, `${p.id}: no pinned package`);
  for (const k of kinds) {
    for (const id of k.worlds) assert.ok(worlds.some((w) => w.id === id), `${k.id}: no world ${id}`);
    for (const id of k.products) assert.ok(products.some((p) => p.id === id), `${k.id}: no product ${id}`);
  }
});

test("a brief knows the product and gives different directions, every time", async () => {
  const kinds = { "booking app for a barbershop": "barbershop", "plant shop": "plants", "podcast player": "podcast", "personal budget tracker": "budget", "rooms to rent for students": "real-estate", "dental clinic front desk": "clinic", "restaurant menu": "restaurant", "train times": "transport" };
  await Promise.all(Object.entries(kinds).map(async ([request, kind]) => {
    const cwd = temp();
    const seen = new Set();
    for (let round = 0; round < 6; round++) {
      const { code, stdout, stderr } = await run(library, ["brief", request, "--json", "--seed", `${request}${round}`], cwd);
      assert.equal(code, 0, stderr);
      const brief = JSON.parse(stdout);
      assert.equal(brief.kind.id, kind, request);
      assert.equal(brief.directions.length, 3);
      assert.equal(new Set(brief.directions.map((d) => d.world.family)).size, 3, `${request}: same family twice`);
      const hues = brief.directions.map((d) => d.colors.hue).filter((h) => h !== null);
      for (const [i, a] of hues.entries()) for (const b of hues.slice(i + 1)) {
        assert.ok(Math.min(Math.abs(a - b), 360 - Math.abs(a - b)) >= 40, `${request}: two directions share a color`);
      }
      for (const d of brief.directions) {
        assert.ok(!seen.has(d.world.id), `${request}: ${d.world.id} came back`);
        seen.add(d.world.id);
        assert.ok(d.colors.ratio >= 4.5, `${request}: ${d.world.id} has unreadable text`);
      }
    }
  }));
});

test("the library answers in words and repeats a brief from its seed", async () => {
  const cwd = temp();
  const again = () => run(library, ["brief", "bakery", "--seed", "x", "--log", "none"], cwd);
  const [one, two] = [await again(), await again()];
  assert.equal(one.stdout, two.stdout);
  assert.match(one.stdout, /What everybody does, so not this/);
  assert.ok(!existsSync(path.join(cwd, ".ui")));
  const search = await run(library, ["search", "waiting in line", "--in", "worlds"], cwd);
  assert.equal(search.code, 0);
  const shown = await run(library, ["show", "sbb"], cwd);
  assert.match(shown.stdout, /npmjs\.com\/package\/@sbb-esta\/lyne-design-tokens\/v\//);
  assert.equal((await run(library, ["show", "nothing-here"], cwd)).code, 2);
  assert.equal((await run(library, ["search", "x", "--in", "recipes"], cwd)).code, 2);
});
