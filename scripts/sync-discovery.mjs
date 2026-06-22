#!/usr/bin/env node
// Regenerate cross-agent discovery mirrors (.agents/skills, .gemini/skills) from
// plugins/**/skills. Copies each skill folder (SKILL.md + sibling files) into each
// mirror. Stdlib-only. Run: node scripts/sync-discovery.mjs [--check]
//
// --check : do not write; exit 1 if any mirror is out of sync (used by CI).

import { readdirSync, statSync, readFileSync, mkdirSync, rmSync, existsSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const PLUGINS_DIR = join(root, "plugins");
const MIRRORS = [join(root, ".agents", "skills"), join(root, ".gemini", "skills")];
const checkOnly = process.argv.includes("--check");

// Collect every skill folder: plugins/<plugin>/skills/<skill>/
function collectSkills() {
  const skills = [];
  for (const plugin of readdirSync(PLUGINS_DIR)) {
    const skillsDir = join(PLUGINS_DIR, plugin, "skills");
    if (!existsSync(skillsDir) || !statSync(skillsDir).isDirectory()) continue;
    for (const skill of readdirSync(skillsDir)) {
      const dir = join(skillsDir, skill);
      if (statSync(dir).isDirectory() && existsSync(join(dir, "SKILL.md"))) {
        skills.push({ name: skill, dir });
      }
    }
  }
  return skills;
}

// Flat list of files within a skill folder (relative paths).
function listFiles(dir, base = "") {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const abs = join(dir, entry);
    const rel = base ? `${base}/${entry}` : entry;
    if (statSync(abs).isDirectory()) out.push(...listFiles(abs, rel));
    else out.push(rel);
  }
  return out;
}

const skills = collectSkills();
const names = skills.map((s) => s.name);
const dupes = names.filter((n, i) => names.indexOf(n) !== i);
if (dupes.length) {
  console.error(`Duplicate skill names across plugins: ${[...new Set(dupes)].join(", ")}`);
  process.exit(1);
}

let drift = false;

for (const mirror of MIRRORS) {
  for (const skill of skills) {
    for (const rel of listFiles(skill.dir)) {
      const src = readFileSync(join(skill.dir, rel));
      const dest = join(mirror, skill.name, rel);
      if (checkOnly) {
        if (!existsSync(dest) || !readFileSync(dest).equals(src)) {
          console.error(`Out of sync: ${dest}`);
          drift = true;
        }
      } else {
        mkdirSync(dirname(dest), { recursive: true });
        writeFileSync(dest, src);
      }
    }
  }
}

if (checkOnly) {
  if (drift) {
    console.error("Discovery mirrors are out of sync. Run: node scripts/sync-discovery.mjs");
    process.exit(1);
  }
  console.log(`Discovery mirrors in sync (${skills.length} skills).`);
} else {
  // Clean stale skill folders no longer present in plugins.
  for (const mirror of MIRRORS) {
    if (!existsSync(mirror)) continue;
    for (const entry of readdirSync(mirror)) {
      if (!names.includes(entry)) rmSync(join(mirror, entry), { recursive: true, force: true });
    }
  }
  console.log(`Synced ${skills.length} skills to ${MIRRORS.length} discovery mirrors.`);
}
