// Collects findings, applies the project's written exceptions and prints one short report.
import { existsSync, readFileSync } from "node:fs";

/** ui-check.json: { "allow": [{ "rule": "gradient-text", "reason": "..." }], "ignore": ["path part"] } */
export function readConfig(file = "ui-check.json") {
  if (!existsSync(file)) return { allow: [], ignore: [] };
  let config;
  try {
    config = JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    console.error(`${file} is not valid JSON: ${error.message}`);
    process.exit(2);
  }
  const allow = config.allow ?? [];
  const bad = allow.find((entry) => !entry.rule || !(entry.reason?.trim().length >= 15));
  if (bad) {
    console.error(`${file}: "${bad.rule ?? "an entry"}" needs a rule and a real reason (15 characters or more).`);
    process.exit(2);
  }
  return { allow, ignore: config.ignore ?? [] };
}

export class Findings {
  constructor() {
    this.rules = new Map();
  }

  /** level: "broken" (a user is blocked), "tell" (looks unchosen), "note" (look at it). */
  add(level, rule, message, where) {
    if (!this.rules.has(rule)) this.rules.set(rule, { level, rule, message, where: new Set() });
    if (where) this.rules.get(rule).where.add(where);
  }

  print(config, json) {
    const allowed = new Map(config.allow.map((entry) => [entry.rule, entry.reason]));
    const all = [...this.rules.values()].map((f) => ({ ...f, where: [...f.where] }));
    // Broken things stay broken whatever the reason, so only tells can be allowed.
    const excused = all.filter((f) => f.level === "tell" && allowed.has(f.rule));
    const open = all.filter((f) => !excused.includes(f));
    const failing = open.filter((f) => f.level !== "note");
    if (json) {
      console.log(JSON.stringify({ pass: !failing.length, findings: open, allowed: excused }, null, 2));
      return failing.length ? 1 : 0;
    }
    const titles = {
      broken: "BROKEN: fix these",
      tell: "TELLS: change them, or write the reason in ui-check.json",
      note: "NOTES: look and decide",
    };
    for (const level of ["broken", "tell", "note"]) {
      const group = open.filter((f) => f.level === level);
      if (!group.length) continue;
      console.log(`\n${titles[level]}`);
      for (const f of group) {
        console.log(`  ${f.rule}: ${f.message}`);
        for (const where of f.where.slice(0, 5)) console.log(`    ${where}`);
        if (f.where.length > 5) console.log(`    and ${f.where.length - 5} more`);
      }
    }
    if (excused.length) {
      console.log("\nALLOWED by ui-check.json");
      for (const f of excused) console.log(`  ${f.rule}: ${allowed.get(f.rule)}`);
    }
    const count = (level) => open.filter((f) => f.level === level).length;
    console.log(
      `\n${failing.length ? "FAIL" : "PASS"}: ${count("broken")} broken, ${count("tell")} tells, ${count("note")} notes`
    );
    return failing.length ? 1 : 0;
  }
}
