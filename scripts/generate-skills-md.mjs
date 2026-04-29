import fs from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();
const skillsDir = path.join(projectRoot, ".agents", "skills");
const outputPath = path.join(projectRoot, "docs/skills.md");

if (!fs.existsSync(skillsDir)) {
  throw new Error(`Skills directory not found: ${skillsDir}`);
}

const skillNames = fs
  .readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort((a, b) => a.localeCompare(b));

const content = skillNames.map((name) => `- ${name}`).join("\n") + "\n";

fs.writeFileSync(outputPath, content, "utf8");
console.log(`Generated ${outputPath} with ${skillNames.length} skills.`);
