import fs from "fs";
import path from "path";

function walkDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(full);
    } else if (entry.name.endsWith(".ts")) {
      let content = fs.readFileSync(full, "utf8");
      if (content.includes("\\`") || content.includes("\\$")) {
        content = content.replaceAll("\\`", "`").replaceAll("\\$", "$");
        fs.writeFileSync(full, content, "utf8");
        console.log("Cleaned escaping in: " + entry.name);
      }
    }
  }
}

walkDir("C:/Users/user/.gemini/antigravity/scratch/enterprise-hrms/backend/src");
console.log("Source cleanup completed.");
