import fs from "fs";
import path from "path";

const baseDir = "C:/Users/user/.gemini/antigravity/scratch/enterprise-hrms/frontend/src";

export function writeFrontend(relPath, content) {
  const fullPath = path.join(baseDir, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + "\n", "utf8");
  console.log(`[Frontend Generated] ${relPath}`);
}
