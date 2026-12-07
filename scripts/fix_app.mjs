import fs from "fs";

const file = "C:/Users/user/.gemini/antigravity/scratch/enterprise-hrms/backend/src/app.ts";
let content = fs.readFileSync(file, "utf8");
content = content.replaceAll("\\`", "`").replaceAll("\\$", "$");
fs.writeFileSync(file, content, "utf8");
console.log("Fixed app.ts");
