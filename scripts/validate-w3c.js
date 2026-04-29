import { exec } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();
const reportsDir = path.join(projectRoot, "reports", "w3c-html-validator");
const rawOutputPath = path.join(reportsDir, "raw-output.txt");

fs.mkdirSync(reportsDir, { recursive: true });

const command = "npx w3c-html-validator --continue \"dist/**/*.html\"";

exec(command, { cwd: projectRoot }, (error, stdout, stderr) => {
    const output = `${stdout}${stderr}`;
    fs.writeFileSync(rawOutputPath, output, "utf8");
    process.stdout.write(stdout);
    process.stderr.write(stderr);
    console.log(`[validate:w3c] raw output saved to ${rawOutputPath}`);
    process.exit(error ? 1 : 0);
});
