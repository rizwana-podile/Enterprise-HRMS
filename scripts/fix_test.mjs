import fs from "fs";

const file = "C:/Users/user/.gemini/antigravity/scratch/enterprise-hrms/backend/tests/attendance.test.ts";
let content = fs.readFileSync(file, "utf8");
content = content.replace(
  'const checkIn = new Date("2026-03-10T08:55:00Z");',
  'const checkIn = new Date(2026, 2, 10, 8, 55, 0);'
);
content = content.replace(
  'const checkIn = new Date("2026-03-10T09:30:00Z");',
  'const checkIn = new Date(2026, 2, 10, 9, 30, 0);'
);
content = content.replace(
  'const checkIn = new Date("2026-03-10T09:00:00Z");',
  'const checkIn = new Date(2026, 2, 10, 9, 0, 0);'
);
content = content.replace(
  'const checkOut = new Date("2026-03-10T19:30:00Z");',
  'const checkOut = new Date(2026, 2, 10, 19, 30, 0);'
);
fs.writeFileSync(file, content, "utf8");
console.log("Fixed timezone in attendance.test.ts");
