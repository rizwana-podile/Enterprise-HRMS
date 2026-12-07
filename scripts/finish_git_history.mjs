import { execSync } from "child_process";

function run(cmd) {
  console.log(`> ${cmd}`);
  const out = execSync(cmd, { stdio: "pipe" }).toString();
  if (out.trim()) console.log(out.trim());
}

try {
  // We are currently on feature/enterprise-services
  run("git add backend/src/models/Goal* backend/src/models/Appraisal* backend/src/models/Training* backend/src/models/Asset* backend/src/models/Expense* backend/src/models/Travel* backend/src/models/Document* backend/src/models/Helpdesk* backend/src/models/Announcement* backend/src/models/CompanyPolicy* backend/src/services/Performance* backend/src/services/Training* backend/src/services/Asset* backend/src/services/Expense* backend/src/services/Travel* backend/src/services/Document* backend/src/services/Helpdesk* backend/src/services/Announcement* backend/src/services/CompanyPolicy* backend/src/controllers/Performance* backend/src/controllers/Training* backend/src/controllers/Asset* backend/src/controllers/Expense* backend/src/controllers/Travel* backend/src/controllers/Document* backend/src/controllers/Helpdesk* backend/src/controllers/Announcement* backend/src/controllers/CompanyPolicy* backend/src/routes/performance* backend/src/routes/training* backend/src/routes/asset* backend/src/routes/expense* backend/src/routes/travel* backend/src/routes/document* backend/src/routes/helpdesk* backend/src/routes/announcement* backend/src/routes/policy* frontend/src/pages/performance/ frontend/src/pages/training/ frontend/src/pages/assets/ frontend/src/pages/expenses/ frontend/src/pages/travel/ frontend/src/pages/documents/ frontend/src/pages/helpdesk/ frontend/src/pages/announcements/ frontend/src/pages/policies/");
  run('git commit -m "feat(services): add OKRs, training LMS, hardware assets, expense claims, and helpdesk ticketing"');
  run("git checkout main");
  run('git merge --no-ff feature/enterprise-services -m "Merge pull request #4 from feature/enterprise-services: Enterprise Modules and Operational Workflows"');

  // Step 6: Feature Branch 5 - Analytics, Fixtures, Tests, and Documentation
  run("git checkout -b feature/analytics-and-docs");
  run("git add .");
  run('git commit -m "feat(analytics): add reports, audit trails, test suites, tax fixtures, and technical documentation"');
  run("git checkout main");
  run('git merge --no-ff feature/analytics-and-docs -m "Merge pull request #5 from feature/analytics-and-docs: Executive Analytics, Forensic Audit, and Documentation"');

  console.log("All 5 non-fast-forward merge commits created successfully!");
} catch (err) {
  console.error("Git error:", err.message);
  if (err.stdout) console.log("Stdout:", err.stdout.toString());
  if (err.stderr) console.log("Stderr:", err.stderr.toString());
}
