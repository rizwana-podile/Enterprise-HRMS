import fs from "fs";
import path from "path";

const baseDir = "C:/Users/user/.gemini/antigravity/scratch/enterprise-hrms/backend/src/controllers";

export function writeController(fileName, content) {
  const fullPath = path.join(baseDir, fileName);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + "\n", "utf8");
  console.log(`[Controller Generated] ${fileName}`);
}
