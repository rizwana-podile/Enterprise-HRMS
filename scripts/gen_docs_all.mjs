import fs from "fs";
import path from "path";

const docsDir = path.resolve("docs");
fs.mkdirSync(docsDir, { recursive: true });

// 1. ARCHITECTURE.md
const arch = `# Enterprise HRMS — System Architecture Specification

## 1. High-Level Architectural Topology

The Enterprise HRMS is structured as an enterprise-grade, clean-layered distributed system with clean separation of presentation, transport, business domain logic, and persistence.

\`\`\`mermaid
graph TD
  UserClient[Web Browser / React 18 SPA] -->|HTTPS / JSON / JWT| EdgeGateway[Nginx Ingress / Rate Limiting]
  EdgeGateway --> ExpressApp[Node.js Express TypeScript API]
  
  subgraph Backend Layers
    ExpressApp --> SecurityLayer[Helmet • CORS • RateLimiter]
    SecurityLayer --> AuthMiddleware[JWT Token Verification]
    AuthMiddleware --> RBACMiddleware[12-Role RBAC Authorization]
    RBACMiddleware --> Controllers[26 REST Controllers]
    Controllers --> BusinessServices[26 Domain Business Services]
    BusinessServices --> Engines[Specialized Engines]
    Engines --> PayrollEngine[Payroll & Tax Engine]
    Engines --> AttendanceEngine[Biometric Attendance Engine]
    Engines --> AuditEngine[Forensic Audit Logger]
    BusinessServices --> MongooseModels[39 Mongoose Domain Models]
  end

  MongooseModels -->|Mongoose ODM / TCP 27017| MongoCluster[(MongoDB Enterprise Cluster)]
\`\`\`

## 2. Layered Architecture Principles

### 2.1 Presentation Layer (Frontend SPA)
- **Framework**: React 18 with TypeScript.
- **Routing**: React Router v6 with \`<ProtectedRoute>\` authentication and role-based guards.
- **Styling**: Tailwind CSS v3 utility classes with responsive design (Mobile, Tablet, Desktop).
- **Icons**: Lucide React icon library.
- **State & Context**: Context API for global session (\`AuthContext\`) and interactive toast notifications (\`NotificationContext\`).
- **Data Access**: Centralized \`api.ts\` fetch client with automatic bearer token injection and HTTP error normalization.

### 2.2 Transport Layer (Express Routing & Controllers)
- **HTTP Routing**: 27 modular routers mapped to dedicated domain modules under \`/api/...\`.
- **Validation**: Strict schema validation on request parameters, query strings, and body payloads.
- **Controller Responsibilities**: Extract input, delegate to appropriate service, map domain outcomes to HTTP status codes (\`200 OK\`, \`201 Created\`, \`400 Bad Request\`, \`401 Unauthorized\`, \`403 Forbidden\`, \`404 Not Found\`, \`500 Internal Server Error\`).

### 2.3 Application & Business Service Layer
- Encapsulates pure domain workflows and business rules.
- Manages transactional boundaries, multi-document updates, and cascading events (e.g. hiring a candidate automatically creates the employee profile, generates initial leave balances, and provisions onboarding checklists).
- Pure computational engines:
  - **\`payrollEngine.ts\`**: Formula-based compensation math with statutory deductions (PF, TDS/Tax, Insurance).
  - **\`attendanceEngine.ts\`**: Biometric shift comparison, grace period calculation, late minutes, and overtime tracking.
  - **\`csvExporter.ts\`**: Streaming CSV generation for audit and compliance exports.

### 2.4 Domain Persistence Layer
- 39 Mongoose schemas with explicit field types, default values, validations, and compound indexes.
- Relations modeled using MongoDB \`ObjectId\` references with Mongoose \`populate()\` for query efficiency.

---

## 3. Core Enterprise Workflow State Machines

### 3.1 Recruitment ATS Candidate Pipeline
\`\`\`text
[APPLIED] ➔ [SCREENING] ➔ [SHORTLISTED] ➔ [TECH_INTERVIEW_1] ➔ [TECH_INTERVIEW_2]
   │             │              │               │                    │
   ▼             ▼              ▼               ▼                    ▼
[REJECTED]   [REJECTED]    [REJECTED]      [REJECTED]           [REJECTED]
                                                                     │
                                                                     ▼
                                                             [HR_INTERVIEW]
                                                                     │
                                                                     ▼
                                                             [OFFER_EXTENDED]
                                                                     │
                                                                     ▼
                                                                  [HIRED]
                                                                     │
                                                                     ▼
                                                          (Automated Employee Record
                                                          + Onboarding Checklist Creation)
\`\`\`

### 3.2 Leave Request Lifecycle
\`\`\`text
[Employee Submits Request]
            │
            ▼
     [Status: PENDING]
            │
    ┌───────┴───────┐
    ▼               ▼
[Manager Approval] [Manager Rejection]
    │               │
    ▼               ▼
[Status: APPROVED] [Status: REJECTED]
(Deducts Leave Balance)
\`\`\`

### 3.3 Payroll Batch Processing Cycle
\`\`\`text
[Initiate Cycle (Month/Year)]
            │
            ▼
[Batch Calculation Engine Runs]
(Calculates Gross, HRA, Allowances, PF, Tax, Net)
            │
            ▼
     [Status: DRAFT]
            │
    ┌───────┴───────┐
    ▼               ▼
[Finance Approval] [Cancel / Recalculate]
    │
    ▼
[Status: APPROVED]
    │
    ▼
[Disbursement & Processing]
    │
    ▼
[Status: PROCESSED] ➔ (Generate Individual Payslips)
\`\`\`

---

## 4. Security & Cryptographic Architecture

1. **Authentication Token Strategy**:
   - Access Token: Short-lived HMAC-SHA256 JWT (15-minute expiry).
   - Refresh Token: Long-lived rotation token (7-day expiry) stored securely.
2. **Password Hashing**:
   - bcrypt with salt work factor of 10. Passwords never stored in plain text or logged.
3. **Role-Based Access Control (RBAC)**:
   - Evaluated on every incoming request. Pre-flight 12-role hierarchy validation against resource action.
4. **Audit Trailing**:
   - Cryptographically timestamped logs for all write and authorization operations.
`;
fs.writeFileSync(path.join(docsDir, "ARCHITECTURE.md"), arch, "utf8");

// 2. API_DOCUMENTATION.md
const apiDoc = `# Enterprise HRMS — REST API Specification

All endpoints are mounted under the base prefix: \`/api\`.

## Standard Response Format

### Success Response
\`\`\`json
{
  "success": true,
  "data": { ... },
  "message": "Operation description"
}
\`\`\`

### Error Response
\`\`\`json
{
  "success": false,
  "error": {
    "message": "Detailed error message",
    "statusCode": 400
  }
}
\`\`\`

---

## Module Endpoints Reference

### 1. System Health
- \`GET /api/health\` — Server liveness, uptime, MongoDB connectivity state.

### 2. Authentication (\`/api/auth\`)
- \`POST /api/auth/login\` — Authenticate with email & password. Returns JWT access token and user profile.
- \`POST /api/auth/register\` — Register initial corporate tenant account.
- \`POST /api/auth/refresh\` — Exchange valid refresh token for a new access token.
- \`GET /api/auth/me\` — Retrieve active authenticated user session profile.
- \`POST /api/auth/logout\` — Invalidate session and clear auth state.

### 3. Organizations & Multi-Branch (\`/api/organizations\`, \`/api/branches\`)
- \`GET /api/organizations/current\` — Retrieve active corporate tenant configuration.
- \`PATCH /api/organizations/current\` — Update organization settings, currency, operating hours.
- \`GET /api/branches\` — List all branch office locations.
- \`POST /api/branches\` — Create new branch office.

### 4. Departments & Teams (\`/api/departments\`, \`/api/teams\`, \`/api/designations\`)
- \`GET /api/departments\` — List departments with managers and employee counts.
- \`POST /api/departments\` — Create new functional department.
- \`GET /api/teams\` — List teams within departments.
- \`POST /api/teams\` — Create team.
- \`GET /api/designations\` — List designations with salary bands and levels.
- \`POST /api/designations\` — Create designation.

### 5. Employee Directory (\`/api/employees\`)
- \`GET /api/employees\` — List all employees (supports pagination, filtering by department, status, query).
- \`GET /api/employees/:id\` — Retrieve complete employee dossier.
- \`POST /api/employees\` — Create new employee record.
- \`PUT /api/employees/:id\` — Update employee profile, compensation, or reporting manager.
- \`DELETE /api/employees/:id\` — Soft-delete / deactivate employee.
- \`GET /api/employees/hierarchy/org-chart\` — Retrieve dynamic recursive organization tree.

### 6. Recruitment ATS (\`/api/recruitment\`)
- \`GET /api/recruitment/jobs\` — List job requisitions.
- \`POST /api/recruitment/jobs\` — Post new job requisition.
- \`GET /api/recruitment/candidates\` — List candidates across pipeline stages.
- \`POST /api/recruitment/candidates\` — Register candidate.
- \`PATCH /api/recruitment/candidates/:id/stage\` — Update candidate recruitment stage.
- \`POST /api/recruitment/candidates/:id/hire\` — Convert candidate to hired employee.
- \`GET /api/recruitment/interviews\` — List scheduled interviews.
- \`POST /api/recruitment/interviews\` — Schedule interview round.

### 7. Digital Onboarding (\`/api/onboarding\`)
- \`GET /api/onboarding\` — List active onboarding workflows.
- \`POST /api/onboarding/initiate\` — Initiate onboarding for a newly hired employee.
- \`PATCH /api/onboarding/:id/tasks/:taskId\` — Toggle status of onboarding checklist item.

### 8. Biometric Attendance (\`/api/attendance\`)
- \`GET /api/attendance/today\` — Retrieve logged-in employee's punch status for today.
- \`GET /api/attendance/my\` — Retrieve logged-in employee's monthly attendance logs.
- \`POST /api/attendance/check-in\` — Biometric clock-in punch.
- \`POST /api/attendance/check-out\` — Biometric clock-out punch.
- \`GET /api/attendance/corrections\` — List punch correction requests.
- \`POST /api/attendance/corrections\` — Submit punch correction request.
- \`POST /api/attendance/corrections/:id/approve\` — Approve punch correction.
- \`POST /api/attendance/corrections/:id/reject\` — Reject punch correction.

### 9. Leaves & PTO (\`/api/leaves\`)
- \`GET /api/leaves/types\` — List statutory leave categories.
- \`GET /api/leaves/balances/my\` — Retrieve logged-in employee's leave balance quotas.
- \`GET /api/leaves/requests\` — List leave requests (user or approval queue).
- \`POST /api/leaves/requests\` — Submit leave application.
- \`POST /api/leaves/requests/:id/approve\` — Approve leave request.
- \`POST /api/leaves/requests/:id/reject\` — Reject leave request.

### 10. Shifts & Rosters (\`/api/shifts\`)
- \`GET /api/shifts\` — List shift definition templates.
- \`POST /api/shifts\` — Create shift definition.
- \`GET /api/shifts/assignments\` — List shift roster assignments.
- \`GET /api/shifts/swaps\` — List peer shift swap requests.
- \`POST /api/shifts/swaps\` — Submit peer shift swap request.
- \`POST /api/shifts/swaps/:id/approve\` — Approve shift swap.
- \`POST /api/shifts/swaps/:id/reject\` — Reject shift swap.

### 11. Payroll Administration (\`/api/payroll\`)
- \`GET /api/payroll/cycles\` — List monthly payroll cycles.
- \`POST /api/payroll/cycles/run-batch\` — Execute batch payroll calculation.
- \`POST /api/payroll/cycles/:id/approve\` — Approve payroll cycle.
- \`POST /api/payroll/cycles/:id/process\` — Process and disburse payroll cycle.
- \`GET /api/payroll/payslips\` — List all generated payslips.
- \`GET /api/payroll/payslips/my\` — List logged-in employee's payslips.

### 12. Performance & OKRs (\`/api/performance\`)
- \`GET /api/performance/goals\` — List goals and OKRs.
- \`POST /api/performance/goals\` — Create new goal.
- \`PUT /api/performance/goals/:id\` — Update goal progress percentage.
- \`GET /api/performance/reviews\` — List appraisal reviews.
- \`POST /api/performance/reviews\` — Submit 360 appraisal review.

### 13. Training & L&D (\`/api/training\`)
- \`GET /api/training/courses\` — Browse training course catalog.
- \`POST /api/training/courses\` — Create new training course.
- \`GET /api/training/enrollments\` — List employee enrollments.
- \`POST /api/training/enrollments\` — Enroll in course.
- \`PATCH /api/training/enrollments/:id\` — Update progress or mark completed.

### 14. IT & Physical Assets (\`/api/assets\`)
- \`GET /api/assets\` — List hardware assets.
- \`POST /api/assets\` — Register asset.
- \`POST /api/assets/:id/assign\` — Assign asset to employee.
- \`POST /api/assets/:id/return\` — Return asset to inventory.

### 15. Expense Claims & Travel (\`/api/expenses\`, \`/api/travel\`)
- \`GET /api/expenses\` — List expense claims.
- \`POST /api/expenses\` — Submit expense claim.
- \`POST /api/expenses/:id/approve\` — Approve expense claim.
- \`POST /api/expenses/:id/reject\` — Reject expense claim.
- \`GET /api/travel\` — List business travel requests.
- \`POST /api/travel\` — Submit travel request.
- \`POST /api/travel/:id/approve\` — Approve travel request.
- \`POST /api/travel/:id/reject\` — Reject travel request.

### 16. Document Vault (\`/api/documents\`)
- \`GET /api/documents\` — List documents in vault.
- \`POST /api/documents\` — Upload document record.
- \`PATCH /api/documents/:id/verify\` — Verify compliance document.

### 17. Helpdesk (\`/api/helpdesk\`)
- \`GET /api/helpdesk/tickets\` — List support tickets.
- \`POST /api/helpdesk/tickets\` — Raise ticket.
- \`POST /api/helpdesk/tickets/:id/reply\` — Post reply message.
- \`PATCH /api/helpdesk/tickets/:id/resolve\` — Mark ticket resolved.

### 18. Announcements & Policies (\`/api/announcements\`, \`/api/policies\`)
- \`GET /api/announcements\` — List announcements.
- \`POST /api/announcements\` — Post announcement.
- \`GET /api/policies\` — List corporate policies.
- \`POST /api/policies\` — Publish policy.
- \`POST /api/policies/:id/acknowledge\` — Electronically sign policy acknowledgment.

### 19. Reports & Exports (\`/api/reports\`)
- \`GET /api/reports/export/employees\` — Stream Employees CSV.
- \`GET /api/reports/export/attendance\` — Stream Attendance CSV.
- \`GET /api/reports/export/payroll\` — Stream Payroll CSV.
- \`GET /api/reports/export/leaves\` — Stream Leaves CSV.

### 20. Audit Trail (\`/api/audit-logs\`)
- \`GET /api/audit-logs\` — List immutable forensic audit records.
`;
fs.writeFileSync(path.join(docsDir, "API_DOCUMENTATION.md"), apiDoc, "utf8");

// 3. DATABASE_SCHEMA.md
const dbSchema = `# Enterprise HRMS — Database Schema & Data Dictionary

The system utilizes MongoDB as the document database, managed through 39 Mongoose models.

## Complete Model Inventory

| # | Model Name | Collection Name | Purpose | Primary Indexes |
| :--- | :--- | :--- | :--- | :--- |
| 1 | \`User\` | \`users\` | Authentication credentials & role assignment | \`email (unique)\`, \`role\` |
| 2 | \`Organization\` | \`organizations\` | Corporate tenant definition & regional settings | \`code (unique)\`, \`domain\` |
| 3 | \`Branch\` | \`branches\` | Physical office locations & facilities | \`organizationId\`, \`code\` |
| 4 | \`Department\` | \`departments\` | Functional business departments | \`organizationId\`, \`code\` |
| 5 | \`Team\` | \`teams\` | Sub-departmental functional work groups | \`departmentId\`, \`code\` |
| 6 | \`Designation\` | \`designations\` | Job titles, salary bands & levels | \`organizationId\`, \`code\` |
| 7 | \`Employee\` | \`employees\` | Comprehensive workforce records & hierarchy | \`employeeCode (unique)\`, \`email\`, \`departmentId\` |
| 8 | \`JobRequisition\` | \`jobrequisitions\` | Talent acquisition job openings | \`requisitionCode (unique)\`, \`status\` |
| 9 | \`Candidate\` | \`candidates\` | Applicants in recruitment pipeline | \`candidateCode (unique)\`, \`stage\`, \`email\` |
| 10 | \`Interview\` | \`interviews\` | Scheduled recruitment interview rounds | \`candidateId\`, \`scheduledAt\` |
| 11 | \`OfferLetter\` | \`offerletters\` | Formal employment offer terms | \`candidateId\`, \`status\` |
| 12 | \`Onboarding\` | \`onboardings\` | New hire onboarding workflows & task checklists | \`employeeId\`, \`status\` |
| 13 | \`Attendance\` | \`attendances\` | Daily biometric punch times & hours | \`employeeId\`, \`date (compound unique)\` |
| 14 | \`AttendanceCorrection\` | \`attendancecorrections\` | Punch adjustment requests | \`employeeId\`, \`status\` |
| 15 | \`LeaveType\` | \`leavetypes\` | Statutory leave definitions | \`organizationId\`, \`code\` |
| 16 | \`LeaveBalance\` | \`leavebalances\` | Employee leave allocations & consumption | \`employeeId\`, \`leaveTypeId (compound)\` |
| 17 | \`LeaveRequest\` | \`leaverequests\` | Time-off requests & approval status | \`employeeId\`, \`status\`, \`startDate\` |
| 18 | \`Shift\` | \`shifts\` | Shift templates & timing thresholds | \`organizationId\`, \`code\` |
| 19 | \`ShiftAssignment\` | \`shiftassignments\` | Employee scheduled shift assignments | \`employeeId\`, \`startDate\`, \`endDate\` |
| 20 | \`ShiftSwapRequest\` | \`shiftswaprequests\` | Peer-to-peer shift exchange workflows | \`requestorId\`, \`targetEmployeeId\` |
| 21 | \`SalaryStructure\` | \`salarystructures\` | Base compensation and allowance breakdown | \`employeeId\`, \`effectiveDate\` |
| 22 | \`EmployeeSalary\` | \`employeesalaries\` | Historical employee salary revisions | \`employeeId\` |
| 23 | \`PayrollCycle\` | \`payrollcycles\` | Monthly payroll batch execution records | \`month\`, \`year\`, \`status\` |
| 24 | \`Payslip\` | \`payslips\` | Detailed employee salary statement | \`payslipNumber (unique)\`, \`employeeId\` |
| 25 | \`PerformanceCycle\` | \`performancecycles\` | Annual/Quarterly appraisal cycles | \`year\`, \`status\` |
| 26 | \`Goal\` | \`goals\` | Individual Objectives & Key Results (OKRs) | \`employeeId\`, \`status\` |
| 27 | \`AppraisalReview\` | \`appraisalreviews\` | 360-degree performance evaluation records | \`cycleId\`, \`employeeId\` |
| 28 | \`TrainingCourse\` | \`trainingcourses\` | Learning catalog courses | \`code (unique)\`, \`category\` |
| 29 | \`TrainingEnrollment\` | \`trainingenrollments\` | Employee course participation & progress | \`courseId\`, \`employeeId\` |
| 30 | \`Asset\` | \`assets\` | IT hardware & physical assets | \`assetCode (unique)\`, \`status\` |
| 31 | \`AssetAssignment\` | \`assetassignments\` | Asset custody allocation history | \`assetId\`, \`employeeId\` |
| 32 | \`ExpenseClaim\` | \`expenseclaims\` | Employee expense reimbursement claims | \`claimCode (unique)\`, \`status\` |
| 33 | \`TravelRequest\` | \`travelrequests\` | Corporate business travel itineraries | \`requestCode (unique)\`, \`status\` |
| 34 | \`DocumentRecord\` | \`documentrecords\` | Vault documents & verification state | \`employeeId\`, \`category\` |
| 35 | \`HelpdeskTicket\` | \`helpdesktickets\` | Internal support requests & threads | \`ticketCode (unique)\`, \`status\` |
| 36 | \`Announcement\` | \`announcements\` | Broadcast organizational updates | \`publishDate\`, \`priority\` |
| 37 | \`CompanyPolicy\` | \`companypolicies\` | Compliance policies & digital acknowledgments | \`code (unique)\`, \`version\` |
| 38 | \`Notification\` | \`notifications\` | User-specific alert notifications | \`userId\`, \`isRead\` |
| 39 | \`AuditLog\` | \`auditlogs\` | Immutable forensic security event logs | \`createdAt\`, \`action\`, \`entityType\` |
`;
fs.writeFileSync(path.join(docsDir, "DATABASE_SCHEMA.md"), dbSchema, "utf8");

// 4. SETUP_GUIDE.md
const setupGuide = `# Enterprise HRMS — Setup & Installation Guide

## 1. System Requirements

Ensure the host development system meets the following specifications:
- **Operating System**: Windows 10/11, macOS 12+, or Ubuntu 20.04+ LTS.
- **Node.js**: v18.0.0 or higher.
- **Package Manager**: npm v9.0.0+.
- **Database**: MongoDB v6.0 or v7.0 running on \`127.0.0.1:27017\`.

## 2. Installation Steps

### Step 1: Clone Repository
\`\`\`bash
git clone <repository-url> enterprise-hrms
cd enterprise-hrms
\`\`\`

### Step 2: Install Workspace Dependencies
\`\`\`bash
npm install
\`\`\`

### Step 3: Environment Setup
\`\`\`bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
\`\`\`

### Step 4: Seed Database
\`\`\`bash
npm run seed --workspace=backend
\`\`\`

### Step 5: Start Development Servers
\`\`\`bash
npm run dev
\`\`\`
`;
fs.writeFileSync(path.join(docsDir, "SETUP_GUIDE.md"), setupGuide, "utf8");

// 5. DEPLOYMENT_GUIDE.md
const deployGuide = `# Enterprise HRMS — Production Deployment Guide

## 1. Docker Compose Production Topology

\`\`\`yaml
version: '3.8'

services:
  mongodb:
    image: mongo:7.0
    restart: always
    volumes:
      - mongo-data:/data/db
    ports:
      - "27017:27017"

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    restart: always
    environment:
      NODE_ENV: production
      PORT: 5000
      MONGODB_URI: mongodb://mongodb:27017/enterprise_hrms
    depends_on:
      - mongodb
    ports:
      - "5000:5000"

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    restart: always
    ports:
      - "80:80"

volumes:
  mongo-data:
\`\`\`
`;
fs.writeFileSync(path.join(docsDir, "DEPLOYMENT_GUIDE.md"), deployGuide, "utf8");

// 6. TESTING_GUIDE.md
const testGuide = `# Enterprise HRMS — Automated Testing Guide

## 1. Testing Framework: Vitest

The project utilizes **Vitest** for blazingly fast ESM unit and integration testing.

## 2. Running Test Suites

\`\`\`bash
# Run all tests once
npm test

# Run tests in watch mode
npm run test:watch --workspace=backend
\`\`\`

## 3. Test Coverage Areas
1. \`tests/auth.test.ts\` — Authentication, token validation, password verification.
2. \`tests/rbac.test.ts\` — 12-Role permission enforcement and access denial.
3. \`tests/employee.test.ts\` — Employee profile management and query validation.
4. \`tests/attendance.test.ts\` — Biometric punch calculations, late detection, overtime logic.
5. \`tests/payroll.test.ts\` — Mathematical compensation calculations, gross pay, statutory deductions.
6. \`tests/seed.test.ts\` — Pre-configured demo accounts authentication across all 12 roles.
`;
fs.writeFileSync(path.join(docsDir, "TESTING_GUIDE.md"), testGuide, "utf8");

// 7. ROLES_AND_PERMISSIONS.md
const rbacDoc = `# Enterprise HRMS — 12-Role RBAC Authorization Matrix

| Module | Super Admin | Org Admin | HR Admin | HR Mgr | Dept Mgr | Team Lead | Recruiter | Payroll Admin | Finance Mgr | Employee | Candidate | Auditor |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Organizations | CRUD | CRUD | R | R | R | R | - | - | - | - | - | R |
| Branches | CRUD | CRUD | CRUD | R | R | R | - | - | - | - | - | R |
| Departments | CRUD | CRUD | CRUD | R | R | R | - | - | - | - | - | R |
| Designations | CRUD | CRUD | CRUD | R | R | R | R | - | - | - | - | R |
| Employees | CRUD | CRUD | CRUD | CRUD | R | R | R | R | R | R (Self) | - | R |
| Recruitment | CRUD | CRUD | CRUD | CRUD | R | - | CRUD | - | - | - | R (Self) | R |
| Onboarding | CRUD | CRUD | CRUD | CRUD | R | R | R | - | - | R (Self) | - | R |
| Attendance | CRUD | CRUD | CRUD | CRUD | Approval | R | - | R | - | Clock-in | - | R |
| Leaves | CRUD | CRUD | CRUD | CRUD | Approval | R | - | R | - | Apply | - | R |
| Shifts | CRUD | CRUD | CRUD | CRUD | Approval | R | - | - | - | Swap | - | R |
| Payroll | CRUD | CRUD | - | - | - | - | - | CRUD | Approval | Payslips | - | R |
| Performance | CRUD | CRUD | CRUD | CRUD | Review | Input | - | - | - | Goals | - | R |
| Training | CRUD | CRUD | CRUD | CRUD | R | R | - | - | - | Enroll | - | R |
| Assets | CRUD | CRUD | CRUD | CRUD | R | - | - | - | - | Custody | - | R |
| Expenses | CRUD | CRUD | - | - | Approval | - | - | - | Approval | Claim | - | R |
| Travel | CRUD | CRUD | - | - | Approval | - | - | - | Approval | Request | - | R |
| Documents | CRUD | CRUD | CRUD | CRUD | R | - | - | - | - | Vault | - | R |
| Helpdesk | CRUD | CRUD | CRUD | CRUD | R | R | - | - | - | Ticket | - | R |
| Announcements | CRUD | CRUD | CRUD | CRUD | R | R | R | R | R | R | - | R |
| Policies | CRUD | CRUD | CRUD | CRUD | R | R | R | R | R | Sign | - | R |
| Reports | CRUD | CRUD | CRUD | R | R | - | - | CRUD | CRUD | - | - | CRUD |
| Audit Logs | CRUD | CRUD | - | - | - | - | - | - | - | - | - | CRUD |
`;
fs.writeFileSync(path.join(docsDir, "ROLES_AND_PERMISSIONS.md"), rbacDoc, "utf8");

console.log("All 7 technical documentation guides generated!");
