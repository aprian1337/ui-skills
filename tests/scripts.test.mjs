import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const check = path.join(root, "skills/check-ui/scripts/check-page.mjs");
const scan = path.join(root, "skills/check-ui/scripts/scan-source.mjs");
const capture = path.join(root, "skills/find-ui-references/scripts/capture-reference.mjs");
const slop = path.join(root, "tests/fixtures/slop.html");
const tide = path.join(root, "examples/tide-table");
const temp = () => mkdtempSync(path.join(os.tmpdir(), "ui-skills-"));

const run = (script, args, cwd) =>
  new Promise((resolve) => {
    execFile(process.execPath, [script, ...args], { cwd, encoding: "utf8" }, (error, stdout, stderr) =>
      resolve({ code: error?.code ?? 0, stdout, stderr })
    );
  });

test("the generic page is caught", async () => {
  const cwd = temp();
  const { code, stdout } = await run(check, [slop, "--json", "--widths", "390,1440", "--themes", "light"], cwd);
  assert.equal(code, 1);
  const rules = new Set(JSON.parse(stdout).findings.map((f) => f.rule));
  for (const rule of [
    "contrast", "missing-image", "invisible-text", "sideways-scroll", "no-name", "dead-link", "missing-font", "no-lang",
    "no-focus-ring", "reduced-motion", "gradient-text", "purple-gradient", "glass", "eyebrow", "all-centered",
    "icon-card-grid", "filler-copy", "vague-action", "invented-proof", "emoji-chrome", "reveal-everything",
  ]) assert.ok(rules.has(rule), `${rule} was not reported`);
  assert.ok(existsSync(path.join(cwd, ".ui/shots")));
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
  const pages = ["coffee-landing", "gym-dashboard"].flatMap((name) => ["without", "with"].map((kind) => [name, kind]));
  await Promise.all(pages.map(async ([name, kind]) => {
    const file = path.join(root, "examples/before-after", name, `${kind}.html`);
    const { stdout } = await run(check, [file, "--json", "--widths", "390,1440", "--themes", "light"], temp());
    assert.equal(JSON.parse(stdout).pass, kind === "with", `${name}/${kind}: ${stdout}`);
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

test("every skill has valid front matter and working links", () => {
  for (const name of readdirSync(path.join(root, "skills"))) {
    const dir = path.join(root, "skills", name);
    const text = readFileSync(path.join(dir, "SKILL.md"), "utf8");
    assert.equal(text.match(/^name: (.+)$/m)[1], name);
    assert.ok(text.match(/^description: (.+)$/m)[1].length <= 1024, `${name}: description too long`);
    const paths = [...text.matchAll(/\]\((?!https?:)([^)#]+)/g), ...text.matchAll(/`(\.\.\/[^`]+)`/g)].map((m) => m[1]);
    for (const target of paths) assert.ok(existsSync(path.join(dir, target)), `${name}: ${target} does not exist`);
  }
  const [a, b] = ["check-ui", "find-ui-references"].map((s) => readFileSync(path.join(root, `skills/${s}/scripts/browser.mjs`), "utf8"));
  assert.equal(a, b, "the two copies of browser.mjs differ");
});
