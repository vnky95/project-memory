import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

function* skillFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* skillFiles(path);
    else if (entry.name === "SKILL.md") yield path;
  }
}

const failures = [];
let count = 0;

for (const file of skillFiles(join(root, "skills"))) {
  count++;
  const where = relative(root, file);
  const content = readFileSync(file, "utf8");
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    failures.push(`${where}: missing YAML frontmatter block`);
    continue;
  }

  const frontmatter = match[1];
  if (!/^name:\s*\S+/m.test(frontmatter)) {
    failures.push(`${where}: missing \`name\` in frontmatter`);
  }
  if (!/^description:\s*\S+/m.test(frontmatter)) {
    failures.push(`${where}: missing \`description\` in frontmatter`);
  }
}

const requiredTemplates = [
  "AGENTS.md",
  "PRD.md",
  "PROJECT.md",
  "PLANS.md",
  "TASKS.md",
  "DECISIONS.md",
  "UPDATES.md",
  "HANDOFF.md",
];

for (const tmpl of requiredTemplates) {
  const tmplPath = join(root, "skills", "project-memory", "templates", tmpl);
  if (!existsSync(tmplPath)) {
    failures.push(`Missing template: ${relative(root, tmplPath)}`);
  }
}

if (count === 0) {
  failures.push("No SKILL.md files found under skills/");
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Validated ${count} skill(s) and ${requiredTemplates.length} template(s).`);
