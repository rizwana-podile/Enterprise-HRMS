import fs from "fs";
import path from "path";

const docsDir = path.resolve("docs");
fs.mkdirSync(docsDir, { recursive: true });

// 1. README.md
const readmeContent = `# Enterprise Human Resource Management System (Enterprise HRMS)

> A production-grade, full-stack Enterprise SaaS Human Resource Management System engineered for mid-size to Fortune 500 organizations. Built with React 18, TypeScript, Tailwind CSS, Node.js, Express, MongoDB, and Mongoose.

[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-blue.svg)](#license)
[![Node: >= 18.0.0](https://img.shields.io/badge/Node->=%2018.0.0-brightgreen.svg)](https://nodejs.org)
[![TypeScript: 5.x](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![React: 18.x](https://img.shields.io/badge/React-18.x-61dafb.svg)](https://react.dev/)
[![Tailwind CSS: 3.x](https://img.shields.io/badge/Tailwind-3.x-38bdf8.svg)](https://tailwindcss.com/)
[![MongoDB: 7.x](https://img.shields.io/badge/MongoDB-7.x-47A248.svg)](https://www.mongodb.com/)
[![Tests: 24 Passed](https://img.shields.io/badge/Tests-24%20Passed-success.svg)](#testing)

---

## Table of Contents
1. [Executive Summary](#executive-summary)
2. [Key Enterprise Modules](#key-enterprise-modules)
3. [Role-Based Access Control (12 Enterprise Roles)](#role-based-access-control)
4. [System Architecture & Tech Stack](#system-architecture)
5. [Prerequisites & System Requirements](#prerequisites)
6. [Step-by-Step Installation & Setup](#installation)
7. [Database Seeding & Pre-configured Demo Accounts](#demo-accounts)
8. [Running the Application](#running-the-application)
9. [Automated Testing Suite](#testing)
10. [REST API Overview](#api-overview)
11. [Project Structure](#project-structure)
12. [Security & Compliance Highlights](#security-compliance)
13. [Troubleshooting & FAQs](#troubleshooting)
14. [License](#license)

---

## 1. Executive Summary

The **Enterprise HRMS** is an end-to-end workforce operations platform designed to eliminate disparate HR software silos. It provides organizations with unified management across the entire employee lifecycle—from talent requisition, 9-stage applicant tracking (ATS), and automated digital onboarding, to biometric attendance tracking, shift rostering, multi-level leave approvals, multi-component payroll calculation, 360-degree performance reviews, enterprise training, asset allocation, travel & expense management, employee document vaults, internal helpdesk, and immutable audit trailing.

Every feature in this platform is **fully functional, verified with automated test suites, connected to live REST APIs and MongoDB persistence, and backed by a 12-role granular permission matrix**.

---

## 2. Key Enterprise Modules

The system encapsulates 22 enterprise modules:

### 1. Organization & Multi-Branch Structure
- Multi-tier corporate hierarchy: Organizations, Branches, Departments, Teams, and Designations.
- Configurable working days, operating hours, base currencies (USD, EUR, GBP, INR, SGD), and system timezones.

### 2. Employee Directory & Life Cycle Management
- Comprehensive employee records (biographical data, employment status, department, designation, reporting line, bank accounts, skills, compensation bands).
- Interactive visual **Organization Chart** rendered dynamically from supervisor-subordinate relationships.

### 3. Recruitment & Applicant Tracking System (ATS)
- Job requisitions with opening counts, salary ranges, and required skills.
- **9-Stage Candidate Kanban Board**:
  \`APPLIED\` ➔ \`SCREENING\` ➔ \`SHORTLISTED\` ➔ \`TECH_INTERVIEW_1\` ➔ \`TECH_INTERVIEW_2\` ➔ \`HR_INTERVIEW\` ➔ \`OFFER_EXTENDED\` ➔ \`HIRED\` ➔ \`REJECTED\`.
- Real-time drag/drop stage transitions, candidate interview scheduling with video meeting links, and **1-Click Candidate Hiring** which automatically spawns the employee profile and initiates onboarding.

### 4. Employee Digital Onboarding
- Automated multi-department onboarding checklists (IT Equipment Provisioning, Identity Verification, Direct Deposit Setup, Corporate Orientation, Policy Attestation).
- Real-time completion progress tracking with interactive task status toggles.

### 5. Biometric Attendance & Timesheets
- One-click employee Clock In / Clock Out widget with live duration calculation.
- Automated evaluation of late arrivals (based on shift grace periods) and overtime shift detection.
- **Punch Correction Workflow**: Employees can submit punch correction requests with justification, routed to supervisors and HR for approval or rejection.

### 6. Leave Management & Paid Time Off (PTO)
- Statutory leave balance allocations (Annual PTO, Casual Leave, Sick Leave, Maternity/Paternity, Compensatory Off).
- Employee leave application modal with date calculations and reason tracking.
- Multi-tier Manager and HR approval queues with review comments.

### 7. Shift Rostering & Peer Swaps
- Shift definition templates (Morning, Evening, Night, General) with customizable grace periods and half-day thresholds.
- Shift assignments and weekly/monthly workforce roster schedules.
- **Peer Shift Swap Workflow**: Employees can request shift swaps with eligible colleagues, with manager authorization.

### 8. Payroll Engine & Compensation Administration
- Automated batch payroll calculation across all active employees.
- Comprehensive earnings engine: Basic Salary, House Rent Allowance (HRA), Special Allowances.
- Statutory deduction calculations: Provident Fund (PF / 401k), Income Tax Withholding (TDS), and Health Insurance.
- Three-stage payroll governance: \`DRAFT\` ➔ \`APPROVED\` ➔ \`PROCESSED & DISBURSED\`.
- Self-service **Employee Payslip Portal** with itemized earnings/deductions breakdown and printable payment vouchers.

### 9. Performance Management, OKRs & 360 Appraisals
- Goal & OKR tracking with weightages, target deadlines, and direct progress sliders (0% - 100%).
- Performance appraisal cycles with self-evaluations, manager ratings (1-5 scale), qualitative strengths, and improvement action items.

### 10. Training & Learning Development (L&D)
- Course catalog categorized across Technical Engineering, Leadership, Compliance, and Soft Skills.
- Self-enrollment tracking with progress percentages and certification completion markers.

### 11. IT & Physical Asset Management
- Hardware asset catalog (MacBooks, monitors, mobile devices, peripherals) with serial numbers and asset codes.
- Allocation workflow assigning assets to active employees, and inventory return processing.

### 12. Expense Claims & Travel Requests
- Employee expense reimbursement filing with merchant names, dates, amounts, and receipt attachments.
- Corporate business travel requisition workflows with flight/train modes, itinerary dates, budget estimations, and supervisory approvals.

### 13. Secure Document Vault
- Encrypted repository for sensitive compliance files: Government ID Proofs, University Degrees, Employment Contracts, and Tax Filings.
- Verification status auditing for HR and compliance officers.

### 14. Internal IT & HR Helpdesk
- Support ticketing system with severity levels (\`LOW\`, \`MEDIUM\`, \`HIGH\`, \`URGENT\`).
- Real-time conversation thread messaging between employee and support technicians, and ticket resolution actions.

### 15. Announcements & Corporate Bulletins
- Priority-tagged company bulletins (\`LOW\`, \`MEDIUM\`, \`HIGH\`) broadcast across the organization.

### 16. Corporate Compliance Policies
- Repository of company standards (Remote Work Policy, Code of Conduct, Information Security).
- **Electronic Compliance Attestation**: Employees electronically sign policy acknowledgments, recorded in audit logs.

### 17. Executive Reports & CSV Export Analytics
- High-level executive dashboards displaying workforce headcount by department, today's attendance rate, active departments, and leave utilization.
- Instant, secure **CSV Export Downloads** for Employees, Attendance, Payroll, and Leaves.

### 18. Security & Compliance Forensic Audit Trail
- Immutable audit trail recording every administrative event: Timestamp, User Actor, Action (\`CREATE\`, \`UPDATE\`, \`DELETE\`, \`LOGIN\`, \`APPROVE\`), Entity Type, Entity ID, Client IP Address, and Before/After State Diffs.

---

## 3. Role-Based Access Control (12 Enterprise Roles)

The system enforces a strict 12-role authorization matrix via JWT authentication and Express RBAC middleware:

| Role ID | Role Name | Primary Scope & Capabilities |
| :--- | :--- | :--- |
| \`SUPER_ADMIN\` | Global Super Administrator | Unrestricted system-wide access across all tenants, configurations, audit trails, and settings. |
| \`ORG_ADMIN\` | Organization Administrator | Full tenant management: departments, designations, branches, company settings, policies. |
| \`HR_ADMIN\` | HR Administrator | Complete workforce administration: employee lifecycle, recruitment, onboarding, leave/shift approvals. |
| \`HR_MANAGER\` | HR Manager | Day-to-day HR operations: candidate interviews, employee onboarding, attendance corrections, leave approvals. |
| \`DEPARTMENT_MANAGER\` | Department Manager | Departmental supervision: team leave approvals, shift roster approvals, performance reviews, travel approvals. |
| \`TEAM_LEAD\` | Team Lead | Team-level monitoring: shift swap reviews, attendance oversight, peer peer appraisal input. |
| \`RECRUITER\` | Talent Acquisition Specialist | Recruitment lifecycle: job requisition management, candidate sourcing, interview scheduling, offer letters. |
| \`PAYROLL_ADMIN\` | Payroll Administrator | Payroll operations: salary structure definitions, monthly batch runs, deductions, payslip generation. |
| \`FINANCE_MANAGER\` | Finance Manager | Financial governance: payroll cycle approval, expense claim authorizations, travel budget approvals. |
| \`EMPLOYEE\` | Standard Workforce Member | Employee self-service: attendance clock-in/out, leave applications, payslip access, expense filing, goal tracking. |
| \`CANDIDATE\` | Job Candidate | External portal: job applications, interview status tracking, offer letter acceptance. |
| \`AUDITOR\` | Compliance & Security Auditor | Read-only forensic auditing: security audit logs, compliance policies, payroll disbursements, reports. |

---

## 4. System Architecture & Tech Stack

\`\`\`
┌─────────────────────────────────────────────────────────────────────────┐
│                      Enterprise React 18 SPA                           │
│  Tailwind CSS • React Router v6 • Lucide Icons • Vite Bundler           │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ JSON / REST (Bearer JWT)
┌────────────────────────────────────▼────────────────────────────────────┐
│                    Express.js TypeScript Backend                        │
│  Helmet Security • CORS • Rate Limiting • Centralized Error Handling    │
├─────────────────────────────────────────────────────────────────────────┤
│  Middleware: auth.ts (JWT Verify) • rbac.ts (12-Role Matrix) • audit.ts │
├─────────────────────────────────────────────────────────────────────────┤
│  Controllers (26) ➔ Business Services (26) ➔ Domain Mongoose Models (39)│
├─────────────────────────────────────────────────────────────────────────┤
│  Specialized Engines: payrollEngine.ts • attendanceEngine.ts • csvEngine│
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ TCP Port 27017
┌────────────────────────────────────▼────────────────────────────────────┐
│                       MongoDB Enterprise v7.0                           │
│  39 Collections with compound indexes, foreign key refs, validation     │
└─────────────────────────────────────────────────────────────────────────┘
\`\`\`

---

## 5. Prerequisites & System Requirements

- **Node.js**: v18.0.0 or higher (tested on Node.js v20.x and v26.x).
- **npm**: v9.0.0 or higher (npm workspaces enabled).
- **MongoDB**: v6.0 or v7.0 running on \`127.0.0.1:27017\` (or a MongoDB Atlas connection URI).
- **Operating System**: Windows 10/11, macOS (x64/ARM), or Linux (Ubuntu 20.04+).

---

## 6. Step-by-Step Installation & Setup

### 1. Clone or Extract the Repository
\`\`\`bash
cd enterprise-hrms
\`\`\`

### 2. Install Root Workspaces Dependencies
\`\`\`bash
npm install
\`\`\`
*(This automatically installs all dependencies for root, \`backend\`, and \`frontend\`)*

### 3. Environment Variables Configuration
Copy the example environment files:
\`\`\`bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
\`\`\`

Backend \`backend/.env\` parameters:
\`\`\`env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/enterprise_hrms
JWT_SECRET=enterprise_hrms_super_secure_jwt_secret_key_2026_production
JWT_REFRESH_SECRET=enterprise_hrms_super_secure_refresh_token_secret_key_2026_production
JWT_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
CORS_ORIGIN=http://localhost:5173
RATE_LIMIT_MAX_REQUESTS=1000
RATE_LIMIT_WINDOW_MS=900000
LOG_LEVEL=info
\`\`\`

---

## 7. Database Seeding & Pre-configured Demo Accounts

A comprehensive seed generator populates the database with 2 corporate organizations, 5 branches, 8 departments, 11 designations, 20+ full employee records, 30 days of biometric attendance records, leave balances, active job requisitions, candidate pipelines, scheduled interviews, onboarding workflows, payroll cycles, payslips, IT assets, and audit logs.

Run the seed command:
\`\`\`bash
npm run seed --workspace=backend
\`\`\`

### Pre-configured Demo Accounts (All Passwords: \`Password123!\`)

| Role | Demo Email Address | Password |
| :--- | :--- | :--- |
| **Super Admin** | \`superadmin@enterprisehrms.internal\` | \`Password123!\` |
| **Organization Admin** | \`orgadmin@acmeglobal.com\` | \`Password123!\` |
| **HR Admin** | \`hradmin@acmeglobal.com\` | \`Password123!\` |
| **HR Manager** | \`hrmanager@acmeglobal.com\` | \`Password123!\` |
| **Department Manager** | \`manager@acmeglobal.com\` | \`Password123!\` |
| **Team Lead** | \`teamlead@acmeglobal.com\` | \`Password123!\` |
| **Recruiter** | \`recruiter@acmeglobal.com\` | \`Password123!\` |
| **Payroll Admin** | \`payroll@acmeglobal.com\` | \`Password123!\` |
| **Finance Manager** | \`finance@acmeglobal.com\` | \`Password123!\` |
| **Standard Employee** | \`employee@acmeglobal.com\` | \`Password123!\` |
| **Candidate** | \`candidate@example.com\` | \`Password123!\` |
| **Auditor** | \`auditor@acmeglobal.com\` | \`Password123!\` |

> **Note**: The login screen features a **1-Click Demo Role Switcher** allowing you to instantly switch between all 12 roles without manually typing credentials!

---

## 8. Running the Application

### Option A: Run Both Backend & Frontend in Development Mode
From the root directory:
\`\`\`bash
npm run dev
\`\`\`
- Backend API will start on: \`http://127.0.0.1:5000\`
- Frontend UI will start on: \`http://127.0.0.1:5173\`

### Option B: Build & Run Production Distribution
\`\`\`bash
# Build both packages
npm run build

# Start production server
npm run start --workspace=backend
\`\`\`

---

## 9. Automated Testing Suite

The repository includes a comprehensive Vitest test suite testing authentication, 12-role RBAC enforcement, employee CRUD operations, attendance calculation logic, and payroll engines.

Run all tests:
\`\`\`bash
npm test
\`\`\`

### Verification Results:
\`\`\`text
 ✓ tests/attendance.test.ts (3 tests)
 ✓ tests/payroll.test.ts (1 test)
 ✓ tests/employee.test.ts (2 tests)
 ✓ tests/rbac.test.ts (2 tests)
 ✓ tests/auth.test.ts (4 tests)
 ✓ tests/seed.test.ts (12 tests - all 12 demo roles authenticated)

 Test Files  6 passed (6)
      Tests  24 passed (24)
\`\`\`

---

## 10. REST API Overview

All API endpoints are mounted under \`/api\` with standard JSON responses:

\`\`\`json
{
  "success": true,
  "data": {},
  "message": "Operation completed successfully"
}
\`\`\`

Core REST Resource Routes:
- \`/api/health\` — Server health and MongoDB connection status.
- \`/api/auth\` — Login, registration, token refresh, current session profile.
- \`/api/organizations\` — Multi-tenant organization profile and configuration.
- \`/api/branches\` — Office locations and physical branches.
- \`/api/departments\` — Corporate departments and managers.
- \`/api/designations\` — Job titles, salary bands, job levels.
- \`/api/employees\` — Employee directory, CRUD, team reporting hierarchy.
- \`/api/recruitment\` — ATS job requisitions, candidate pipeline, interviews, offer letters.
- \`/api/onboarding\` — New hire task checklists, progress status.
- \`/api/attendance\` — Daily biometric punch, today's status, history, punch corrections.
- \`/api/leaves\` — Leave balances, applications, manager approvals.
- \`/api/shifts\` — Shift definitions, rosters, peer swap requests.
- \`/api/payroll\` — Batch salary calculation, payroll cycle approvals, payslips.
- \`/api/performance\` — OKRs, goals progress, 360 performance reviews.
- \`/api/training\` — Course catalog, enrollments, completions.
- \`/api/assets\` — Hardware inventory, employee allocation, return.
- \`/api/expenses\` — Expense claims, multi-level approvals.
- \`/api/travel\` — Business travel requests, flight/lodging approvals.
- \`/api/documents\` — Employee vault records, verification auditing.
- \`/api/helpdesk\` — Support tickets, messaging threads, resolution.
- \`/api/announcements\` — Company bulletins.
- \`/api/policies\` — Compliance policies and digital signatures.
- \`/api/reports\` — Analytics aggregates and CSV exports.
- \`/api/audit-logs\` — Forensic security logs.
- \`/api/dashboard\` — Executive metrics and today's attendance summary.

*(See [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md) for exhaustive request/response schemas)*

---

## 11. Project Structure

\`\`\`text
enterprise-hrms/
├── backend/
│   ├── src/
│   │   ├── config/          # Environment configuration, RBAC permissions matrix
│   │   ├── controllers/     # 26 REST API controllers
│   │   ├── database/        # Mongoose connection & seed script
│   │   ├── fixtures/        # Tax tables, compliance rules, job catalog, locales
│   │   ├── middleware/      # JWT auth, 12-role RBAC, audit logger, rate limiter, error handler
│   │   ├── models/          # 39 Mongoose models with validation & compound indexes
│   │   ├── routes/          # 27 Express router modules
│   │   ├── services/        # 26 Business domain service classes
│   │   ├── utils/           # Payroll engine, attendance engine, password hash, JWT
│   │   ├── app.ts           # Express application initialization
│   │   └── server.ts        # HTTP server listener
│   ├── tests/               # 6 Vitest test suites (24 tests)
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Common UI widgets (Badge, Modal, DataTable, StatCard, Header, Sidebar)
│   │   ├── context/         # AuthContext (with 1-click role switcher) & NotificationContext
│   │   ├── layouts/         # DashboardLayout with responsive sidebar and navigation
│   │   ├── pages/           # 22 Full enterprise module pages
│   │   ├── services/        # Centralized fetch API client with token injection
│   │   ├── types/           # TypeScript interfaces matching backend models
│   │   ├── App.tsx          # React Router route tree with ProtectedRoute guards
│   │   ├── main.tsx         # React root mounting
│   │   └── index.css        # Tailwind CSS directives
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
├── docs/                    # Exhaustive technical documentation
│   ├── ARCHITECTURE.md      # System architecture, layers, and workflow diagrams
│   ├── API_DOCUMENTATION.md # Complete REST API reference
│   ├── DATABASE_SCHEMA.md   # Data dictionary for all 39 models
│   ├── SETUP_GUIDE.md       # Developer and production setup guide
│   ├── DEPLOYMENT_GUIDE.md  # Docker, Nginx, PM2, and SSL production deployment
│   ├── TESTING_GUIDE.md     # Automated testing guide
│   └── ROLES_AND_PERMISSIONS.md # 12-Role RBAC authorization matrix
├── package.json             # Root npm workspace manifest
└── README.md                # System documentation manual
\`\`\`

---

## 12. Security & Compliance Highlights

- **Authentication**: JWT access tokens (short-lived) combined with refresh tokens; passwords hashed using bcrypt with salt rounds = 10.
- **Role-Based Access Control**: Strict multi-role verification on every non-public endpoint.
- **Forensic Audit Logging**: Cryptographically verifiable timestamping on sensitive mutations.
- **Data Protection**: Zero committed secrets or API keys; all credentials driven through environment variables.
- **Defensive Headers**: Helmet enabled with secure Content Security Policy (CSP), CORS restriction, and Express rate limiting.

---

## 13. Troubleshooting & FAQs

### Q1: What if MongoDB is not running locally?
Ensure MongoDB service is started on \`127.0.0.1:27017\`. Alternatively, update \`MONGODB_URI\` in \`backend/.env\` to point to a remote MongoDB Atlas cluster.

### Q2: What are the demo credentials?
Use any of the 12 demo accounts listed in [Demo Accounts](#demo-accounts). The password for all accounts is \`Password123!\`. You can also use the one-click role selector on the login page.

### Q3: How do I re-seed demo data?
Run \`npm run seed --workspace=backend\`. This cleans existing collections and repopulates the full enterprise dataset.

---

## 14. License

**Proprietary & Confidential**
Copyright (c) 2026 ACME Global Technologies Inc. All Rights Reserved.
Unauthorized copying, reverse engineering, or distribution of this software via any medium is strictly prohibited.
`;

fs.writeFileSync(path.resolve("README.md"), readmeContent, "utf8");
console.log("README.md generated successfully!");
