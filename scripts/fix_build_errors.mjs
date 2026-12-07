import fs from "fs";

// 1. Fix LeaveController.ts
const lcFile = "C:/Users/user/.gemini/antigravity/scratch/enterprise-hrms/backend/src/controllers/LeaveController.ts";
let lc = fs.readFileSync(lcFile, "utf8");
lc = lc.replace('const isHr = req.user?.role.includes("HR");', 'const isHr = Boolean(req.user?.role && req.user.role.includes("HR"));');
fs.writeFileSync(lcFile, lc, "utf8");
console.log("Fixed LeaveController.ts");

// 2. Fix Asset.ts (model -> modelName)
const assetFile = "C:/Users/user/.gemini/antigravity/scratch/enterprise-hrms/backend/src/models/Asset.ts";
let asset = fs.readFileSync(assetFile, "utf8");
asset = asset.replaceAll("model: string;", "modelName: string;").replaceAll("model: { type: String", "modelName: { type: String");
fs.writeFileSync(assetFile, asset, "utf8");
console.log("Fixed Asset.ts");

// 3. Fix recruitment.routes.ts
const recFile = "C:/Users/user/.gemini/antigravity/scratch/enterprise-hrms/backend/src/routes/recruitment.routes.ts";
let rec = fs.readFileSync(recFile, "utf8");
rec = rec.replace("RecruitmentController.recordFeedback", "RecruitmentController.recordInterviewFeedback");
fs.writeFileSync(recFile, rec, "utf8");
console.log("Fixed recruitment.routes.ts");

// Also update seed.ts asset model property if present
const seedFile = "C:/Users/user/.gemini/antigravity/scratch/enterprise-hrms/backend/src/database/seed.ts";
let seed = fs.readFileSync(seedFile, "utf8");
seed = seed.replaceAll("model: \"MacBook Pro 16", "modelName: \"MacBook Pro 16").replaceAll("model: \"U3223QE\"", "modelName: \"U3223QE\"");
fs.writeFileSync(seedFile, seed, "utf8");
console.log("Fixed seed.ts asset modelName");
