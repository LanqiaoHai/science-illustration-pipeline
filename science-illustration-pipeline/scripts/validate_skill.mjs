#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const skillDir = path.resolve(process.argv[2] ?? path.join(import.meta.dirname, ".."));
const repoDir = path.resolve(skillDir, "..");
const failures = [];
const warnings = [];

const read = (p) => fs.readFileSync(p, "utf8");
const exists = (p) => fs.existsSync(p);
const fail = (code, message, file = "") => failures.push({ code, message, file });
const warn = (code, message, file = "") => warnings.push({ code, message, file });

const required = [
  "SKILL.md",
  "agents/openai.yaml",
  "references/visual-consistency-system.md",
  "references/prompt-system.md",
  "references/image-review-rubric.md",
  "references/science-fact-checking.md",
  "references/scientific-image-audit.md",
  "references/content-master-schema.md",
  "references/publishing-adaptation.md",
  "references/platform-delivery-plan.md",
  "references/project-case-study.md",
  "assets/templates/content-master-workbook-template.xlsx",
  "assets/templates/content-master-template.csv",
  "assets/templates/image-review-checklist.csv",
  "assets/templates/prompt-ledger-template.csv",
  "assets/templates/scene-matrix-template.csv"
];
for (const rel of required) if (!exists(path.join(skillDir, rel))) fail("missing-file", `Missing required file: ${rel}`, rel);

const skillPath = path.join(skillDir, "SKILL.md");
if (exists(skillPath)) {
  const body = read(skillPath).replace(/\r\n/g, "\n");
  const match = body.match(/^---\n([\s\S]*?)\n---/);
  if (!match) fail("frontmatter", "SKILL.md has no valid YAML frontmatter", "SKILL.md");
  else {
    const name = match[1].match(/^name:\s*["']?([^"'\n]+)["']?\s*$/m)?.[1]?.trim();
    const description = match[1].match(/^description:\s*["']?([^\n]+?)["']?\s*$/m)?.[1]?.trim();
    if (!name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 64) fail("name", "Skill name must be lowercase hyphen-case and <=64 characters", "SKILL.md");
    if (!description || description.length > 1024 || /[<>]/.test(description)) fail("description", "Description is missing, too long, or contains angle brackets", "SKILL.md");
    if (/\[TODO:|\bTODO\b|\bTBD\b|\bFIXME\b/i.test(body)) fail("placeholder", "Unfinished placeholder found", "SKILL.md");
  }
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

for (const file of walk(skillDir)) {
  const rel = path.relative(skillDir, file).replaceAll("\\", "/");
  if (!/\.(md|yaml|yml|csv|txt|mjs)$/.test(file)) continue;
  const text = read(file);
  if (!rel.startsWith("scripts/") && /\[TODO:|\bTBD\b|\bFIXME\b/i.test(text)) fail("placeholder", "Unfinished placeholder found", rel);
  if (/C:\\Users\\\d+/i.test(text) || /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/.test(text)) fail("privacy", "User-specific path or email found in publishable skill", rel);
  if (file.endsWith(".md")) {
    const fences = text.split(/\r?\n/).filter((line) => /^\s*```/.test(line)).length;
    if (fences % 2) fail("markdown-fence", "Unbalanced Markdown code fence", rel);
    for (const m of text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      const target = m[1].split("#")[0];
      if (!target || /^(https?:|mailto:)/i.test(target)) continue;
      const resolved = path.resolve(path.dirname(file), decodeURIComponent(target));
      if (!exists(resolved)) fail("broken-link", `Broken local link: ${target}`, rel);
    }
  }
  if (file.endsWith(".csv")) {
    const header = text.split(/\r?\n/, 1)[0].split(",").map((v) => v.trim());
    if (header.some((v) => !v)) fail("csv-header", "CSV contains an empty header", rel);
    if (new Set(header).size !== header.length) fail("csv-header", "CSV contains duplicate headers", rel);
  }
}

// The landing page and forward-test pages are part of the public contract.
const publicMarkdown = [
  path.join(repoDir, "README.md"),
  path.join(repoDir, "MATURITY_AUDIT.md"),
  ...walk(path.join(repoDir, "evals", "urban-heat-island")).filter((file) => file.endsWith(".md"))
];
for (const file of publicMarkdown) {
  if (!exists(file)) {
    fail("missing-file", `Missing public documentation: ${path.relative(repoDir, file)}`, path.relative(repoDir, file));
    continue;
  }
  const rel = path.relative(repoDir, file).replaceAll("\\", "/");
  const text = read(file);
  if (/C:\\Users\\\d+/i.test(text) || /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/.test(text)) fail("privacy", "User-specific path or email found in public documentation", rel);
  const fences = text.split(/\r?\n/).filter((line) => /^\s*```/.test(line)).length;
  if (fences % 2) fail("markdown-fence", "Unbalanced Markdown code fence", rel);
  for (const m of text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    const target = m[1].split("#")[0];
    if (!target || /^(https?:|mailto:)/i.test(target)) continue;
    const resolved = path.resolve(path.dirname(file), decodeURIComponent(target));
    if (!exists(resolved)) fail("broken-link", `Broken local link: ${target}`, rel);
  }
}

const yamlPath = path.join(skillDir, "agents/openai.yaml");
if (exists(yamlPath)) {
  const yaml = read(yamlPath);
  if (!/default_prompt:\s*"[^"]*\$science-illustration-pipeline/.test(yaml)) fail("openai-yaml", "default_prompt must explicitly mention $science-illustration-pipeline", "agents/openai.yaml");
  const desc = yaml.match(/short_description:\s*"([^"]+)"/)?.[1] ?? "";
  if (desc.length < 25 || desc.length > 64) fail("openai-yaml", "short_description must be 25–64 characters", "agents/openai.yaml");
}

const skillText = exists(skillPath) ? read(skillPath) : "";
for (const file of walk(path.join(skillDir, "references"))) {
  const relFromSkill = path.relative(skillDir, file).replaceAll("\\", "/");
  if (!skillText.includes(path.basename(file)) && !walk(path.join(skillDir, "references")).some((other) => other !== file && read(other).includes(path.basename(file)))) {
    warn("orphan-reference", "Reference is not discoverable from SKILL.md or another reference", relFromSkill);
  }
}

const gitignore = path.join(repoDir, ".gitignore");
if (!exists(gitignore) || !read(gitignore).includes("*私密原文.md")) fail("privacy", "Repository .gitignore must exclude private transcripts", ".gitignore");

const result = {
  status: failures.length ? "FAIL" : "PASS",
  skillDir,
  checkedAt: new Date().toISOString(),
  failures,
  warnings
};
console.log(JSON.stringify(result, null, 2));
process.exit(failures.length ? 1 : 0);
