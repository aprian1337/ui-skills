#!/usr/bin/env node
// Checks that every product color in the library really is in the package version it names.
// Downloads the packages from npm, so it needs network. Run it after changing products.json:
//
//   node tools/check-library.mjs            all products
//   node tools/check-library.mjs github     one or more ids

import { execFile } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);
const file = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../skills/find-ui-references/library/products.json");
const only = process.argv.slice(2);
const queue = JSON.parse(readFileSync(file, "utf8")).filter((p) => !only.length || only.includes(p.id));
const total = queue.length;
const hex = (rgb) => "#" + rgb.map((v) => Math.round(Number(v)).toString(16).padStart(2, "0")).join("");
const fromHsl = (h, s, l) => [0, 8, 4].map((n) => {
  const k = (n + h / 30) % 12;
  return 255 * (l / 100 - (s / 100) * Math.min(l / 100, 1 - l / 100) * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
});

function colorsIn(dir, found = new Set()) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) colorsIn(full, found);
    else if (/\.(css|scss|json|[cm]?js|ts)$/.test(entry.name) && statSync(full).size < 4e6) {
      const text = readFileSync(full, "utf8");
      for (const m of text.matchAll(/#([0-9a-f]{6})(?:[0-9a-f]{2})?\b/gi)) found.add(`#${m[1].toLowerCase()}`);
      for (const m of text.matchAll(/#([0-9a-f]{3})\b/gi)) found.add("#" + [...m[1].toLowerCase()].map((c) => c + c).join(""));
      for (const m of text.matchAll(/rgba?\(\s*(\d+)[, ]+(\d+)[, ]+(\d+)/g)) found.add(hex(m.slice(1, 4)));
      for (const m of text.matchAll(/hsla?\(\s*([\d.]+)[, ]+([\d.]+)%[, ]+([\d.]+)%/g)) found.add(hex(fromHsl(+m[1], +m[2], +m[3])));
    }
  }
  return found;
}

let failed = 0;
async function worker() {
  for (let product; (product = queue.pop()); ) {
    const dir = mkdtempSync(path.join(os.tmpdir(), "library-"));
    try {
      // Only unpacked and read as text. Nothing in the package runs.
      await run("npm", ["pack", product.source, "--ignore-scripts", "--silent", "--pack-destination", dir]);
      await run("tar", ["-xzf", path.join(dir, readdirSync(dir)[0]), "-C", dir]);
      const found = colorsIn(dir);
      const missing = Object.entries(product.colors).filter(([, value]) => !found.has(value));
      if (missing.length) {
        failed++;
        console.log(`${product.id}: not in ${product.source}: ${missing.map((m) => m.join(" ")).join(", ")}`);
      }
    } catch (error) {
      failed++;
      console.log(`${product.id}: ${error.message.split("\n")[0]}`);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }
}
await Promise.all(Array.from({ length: 8 }, worker));
console.log(failed ? `${failed} of ${total} products need fixing` : `All colors of ${total} products are in their packages`);
process.exit(failed ? 1 : 0);
