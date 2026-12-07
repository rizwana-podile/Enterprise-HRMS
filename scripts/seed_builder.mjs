import fs from "fs";

const target = "C:/Users/user/.gemini/antigravity/scratch/enterprise-hrms/backend/src/database/seed.ts";

export function appendSeed(text) {
  fs.appendFileSync(target, text, "utf8");
}

export function resetSeed() {
  fs.writeFileSync(target, "", "utf8");
}
