import fs from "fs";
import path from "path";

const docsDir = path.resolve("docs");
fs.mkdirSync(docsDir, { recursive: true });

const fixturesDir = path.resolve("backend/src/fixtures");
fs.mkdirSync(fixturesDir, { recursive: true });
fs.mkdirSync(path.join(fixturesDir, "locales"), { recursive: true });

console.log("Directories created for docs and fixtures");
