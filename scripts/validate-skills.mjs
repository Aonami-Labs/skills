#!/usr/bin/env node
// Validate every plugins/**/SKILL.md. Stdlib-only — no YAML dependency; the frontmatter
// we use is simple key/value, so we parse the keys we care about directly.
// Checks: frontmatter block exists, `name` matches ^[a-z0-9-]+$ and equals its folder
// name, `description` exists and is < 1024 chars. Exit 1 on any violation.

import { readdirSync, statSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const PLUGINS_DIR = join(root, "plugins");

function findSkillFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const abs = join(dir, entry);
    if (statSync(abs).isDirectory()) out.push(...findSkillFiles(abs));
    else if (entry === "SKILL.md") out.push(abs);
  }
  return out;
}

// Extract the frontmatter block and pull `name` + `description`.
// Handles plain scalars and YAML block scalars (`description: >` / `|`).
function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const lines = m[1].split(/\r?\n/);
  const fields = {};
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    let val = kv[2].trim();
    if (val === ">" || val === "|" || val === ">-" || val === "|-") {
      // Block scalar: gather subsequent more-indented lines.
      const block = [];
      while (i + 1 < lines.length && (lines[i + 1].match(/^\s+/) || lines[i + 1].trim() === "")) {
        block.push(lines[++i].trim());
      }
      val = block.join(" ").trim();
    }
    fields[key] = val;
  }
  return fields;
}

const files = existsSync(PLUGINS_DIR) ? findSkillFiles(PLUGINS_DIR) : [];
const errors = [];

for (const file of files) {
  const folder = basename(dirname(file));
  const fm = parseFrontmatter(readFileSync(file, "utf8"));
  if (!fm) { errors.push(`${file}: missing or malformed YAML frontmatter`); continue; }
  if (!fm.name) errors.push(`${file}: missing 'name'`);
  else {
    if (!/^[a-z0-9-]+$/.test(fm.name)) errors.push(`${file}: name '${fm.name}' must match ^[a-z0-9-]+$`);
    if (fm.name !== folder) errors.push(`${file}: name '${fm.name}' must equal folder '${folder}'`);
  }
  if (!fm.description) errors.push(`${file}: missing 'description'`);
  else if (fm.description.length >= 1024) errors.push(`${file}: description is ${fm.description.length} chars (must be < 1024)`);
}

if (!files.length) errors.push("No SKILL.md files found under plugins/");

if (errors.length) {
  console.error("SKILL.md validation failed:\n" + errors.map((e) => "  - " + e).join("\n"));
  process.exit(1);
}
console.log(`Validated ${files.length} SKILL.md files — all OK.`);
