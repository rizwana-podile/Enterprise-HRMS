import { execSync } from "child_process";

function run(cmd) {
  console.log(`> ${cmd}`);
  const out = execSync(cmd, { stdio: "pipe" }).toString();
  if (out.trim()) console.log(out.trim());
}

try {
  // Ensure user identity is configured
  run('git config user.name "Enterprise Lead Architect"');
  run('git config user.email "architect@acmeglobal.com"');

  // Step 1: Initial commit on main (Manifests, Core Infrastructure)
  run("git add package.json package-lock.json .gitignore .env.example");
  run('git commit -m "chore(init): initialize Enterprise HRMS workspace manifests and dependencies"');

  // Step 2: Feature Branch 1 - Authentication & RBAC
  run("git checkout -b feature/auth-and-rbac");
  run("git add backend/src/config/ backend/src/middleware/ backend/src/utils/jwt* backend/src/utils/password* backend/src/models/User* backend/src/models/Organization* backend/src/services/Auth* backend/src/controllers/Auth* backend/src/routes/auth* frontend/src/context/Auth* frontend/src/pages/auth/");
  run('git commit -m "feat(auth): implement 12-role RBAC matrix, JWT tokens, and session management"');
  run("git checkout main");
  run('git merge --no-ff feature/auth-and-rbac -m "Merge pull request #1 from feature/auth-and-rbac: 12-Role RBAC and Authentication"');

  // Step 3: Feature Branch 2 - Workforce Management & Recruitment ATS
  run("git checkout -b feature/workforce-and-recruitment");
  run("git add backend/src/models/Employee* backend/src/models/Department* backend/src/models/Branch* backend/src/models/Team* backend/src/models/Designation* backend/src/models/Job* backend/src/models/Candidate* backend/src/models/Interview* backend/src/models/Offer* backend/src/models/Onboarding* backend/src/services/Employee* backend/src/services/Department* backend/src/services/Recruitment* backend/src/services/Onboarding* backend/src/controllers/Employee* backend/src/controllers/Recruitment* backend/src/controllers/Onboarding* backend/src/routes/employee* backend/src/routes/recruitment* backend/src/routes/onboarding* frontend/src/pages/employees/ frontend/src/pages/recruitment/ frontend/src/pages/onboarding/");
  run('git commit -m "feat(workforce): add employee hierarchy, 9-stage ATS candidate pipeline, and digital onboarding"');
  run("git checkout main");
  run('git merge --no-ff feature/workforce-and-recruitment -m "Merge pull request #2 from feature/workforce-and-recruitment: Workforce Management and ATS"');

  // Step 4: Feature Branch 3 - Attendance & Payroll Engine
  run("git checkout -b feature/time-and-payroll");
  run("git add backend/src/models/Attendance* backend/src/models/Leave* backend/src/models/Shift* backend/src/models/Payroll* backend/src/models/Payslip* backend/src/models/Salary* backend/src/utils/payroll* backend/src/utils/attendance* backend/src/services/Attendance* backend/src/services/Leave* backend/src/services/Shift* backend/src/services/Payroll* backend/src/controllers/Attendance* backend/src/controllers/Leave* backend/src/controllers/Shift* backend/src/controllers/Payroll* backend/src/routes/attendance* backend/src/routes/leave* backend/src/routes/shift* backend/src/routes/payroll* frontend/src/pages/attendance/ frontend/src/pages/leaves/ frontend/src/pages/shifts/ frontend/src/pages/payroll/");
  run('git commit -m "feat(payroll): implement biometric attendance engine, shift rostering, and batch payroll calculations"');
  run("git checkout main");
  run('git merge --no-ff feature/time-and-payroll -m "Merge pull request #3 from feature/time-and-payroll: Biometric Attendance and Payroll Engine"');

  // Step 5: Feature Branch 4 - Enterprise Operational Services
  run("git checkout -b feature/enterprise-services");
  run("git add backend/src/models/Goal* backend/src/models/Appraisal* backend/src/models/Training* backend/src/models/Asset* backend/src/models/Expense* backend/src/models/Travel* backend/src/models/Document* backend/src/models/Helpdesk* backend/src/models/Announcement* backend/src/models/CompanyPolicy* backend/src/services/Performance* backend/src/services/Training* backend/src/services/Asset* backend/src/services/Expense* backend/src/services/Travel* backend/src/services/Document* backend/src/services/Helpdesk* backend/src/services/Announcement* backend/src/services/Policy* backend/src/controllers/Performance* backend/src/controllers/Training* backend/src/controllers/Asset* backend/src/controllers/Expense* backend/src/controllers/Travel* backend/src/controllers/Document* backend/src/controllers/Helpdesk* backend/src/controllers/Announcement* backend/src/controllers/Policy* backend/src/routes/performance* backend/src/routes/training* backend/src/routes/asset* backend/src/routes/expense* backend/src/routes/travel* backend/src/routes/document* backend/src/routes/helpdesk* backend/src/routes/announcement* backend/src/routes/policy* frontend/src/pages/performance/ frontend/src/pages/training/ frontend/src/pages/assets/ frontend/src/pages/expenses/ frontend/src/pages/travel/ frontend/src/pages/documents/ frontend/src/pages/helpdesk/ frontend/src/pages/announcements/ frontend/src/pages/policies/");
  run('git commit -m "feat(services): add OKRs, training LMS, hardware assets, expense claims, and helpdesk ticketing"');
  run("git checkout main");
  run('git merge --no-ff feature/enterprise-services -m "Merge pull request #4 from feature/enterprise-services: Enterprise Modules and Operational Workflows"');

  // Step 6: Feature Branch 5 - Analytics, Fixtures, Tests, and Documentation
  run("git checkout -b feature/analytics-and-docs");
  run("git add .");
  run('git commit -m "feat(analytics): add reports, audit trails, test suites, tax fixtures, and technical documentation"');
  run("git checkout main");
  run('git merge --no-ff feature/analytics-and-docs -m "Merge pull request #5 from feature/analytics-and-docs: Executive Analytics, Forensic Audit, and Documentation"');

  console.log("Git branches and merge commits successfully created!");
} catch (err) {
  console.error("Git error:", err.message);
  if (err.stdout) console.log("Stdout:", err.stdout.toString());
  if (err.stderr) console.log("Stderr:", err.stderr.toString());
}
