# Enterprise HRMS — REST API Specification

All endpoints are mounted under the base prefix: `/api`.

## Standard Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation description"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "message": "Detailed error message",
    "statusCode": 400
  }
}
```

---

## Module Endpoints Reference

### 1. System Health
- `GET /api/health` — Server liveness, uptime, MongoDB connectivity state.

### 2. Authentication (`/api/auth`)
- `POST /api/auth/login` — Authenticate with email & password. Returns JWT access token and user profile.
- `POST /api/auth/register` — Register initial corporate tenant account.
- `POST /api/auth/refresh` — Exchange valid refresh token for a new access token.
- `GET /api/auth/me` — Retrieve active authenticated user session profile.
- `POST /api/auth/logout` — Invalidate session and clear auth state.

### 3. Organizations & Multi-Branch (`/api/organizations`, `/api/branches`)
- `GET /api/organizations/current` — Retrieve active corporate tenant configuration.
- `PATCH /api/organizations/current` — Update organization settings, currency, operating hours.
- `GET /api/branches` — List all branch office locations.
- `POST /api/branches` — Create new branch office.

### 4. Departments & Teams (`/api/departments`, `/api/teams`, `/api/designations`)
- `GET /api/departments` — List departments with managers and employee counts.
- `POST /api/departments` — Create new functional department.
- `GET /api/teams` — List teams within departments.
- `POST /api/teams` — Create team.
- `GET /api/designations` — List designations with salary bands and levels.
- `POST /api/designations` — Create designation.

### 5. Employee Directory (`/api/employees`)
- `GET /api/employees` — List all employees (supports pagination, filtering by department, status, query).
- `GET /api/employees/:id` — Retrieve complete employee dossier.
- `POST /api/employees` — Create new employee record.
- `PUT /api/employees/:id` — Update employee profile, compensation, or reporting manager.
- `DELETE /api/employees/:id` — Soft-delete / deactivate employee.
- `GET /api/employees/hierarchy/org-chart` — Retrieve dynamic recursive organization tree.

### 6. Recruitment ATS (`/api/recruitment`)
- `GET /api/recruitment/jobs` — List job requisitions.
- `POST /api/recruitment/jobs` — Post new job requisition.
- `GET /api/recruitment/candidates` — List candidates across pipeline stages.
- `POST /api/recruitment/candidates` — Register candidate.
- `PATCH /api/recruitment/candidates/:id/stage` — Update candidate recruitment stage.
- `POST /api/recruitment/candidates/:id/hire` — Convert candidate to hired employee.
- `GET /api/recruitment/interviews` — List scheduled interviews.
- `POST /api/recruitment/interviews` — Schedule interview round.

### 7. Digital Onboarding (`/api/onboarding`)
- `GET /api/onboarding` — List active onboarding workflows.
- `POST /api/onboarding/initiate` — Initiate onboarding for a newly hired employee.
- `PATCH /api/onboarding/:id/tasks/:taskId` — Toggle status of onboarding checklist item.

### 8. Biometric Attendance (`/api/attendance`)
- `GET /api/attendance/today` — Retrieve logged-in employee's punch status for today.
- `GET /api/attendance/my` — Retrieve logged-in employee's monthly attendance logs.
- `POST /api/attendance/check-in` — Biometric clock-in punch.
- `POST /api/attendance/check-out` — Biometric clock-out punch.
- `GET /api/attendance/corrections` — List punch correction requests.
- `POST /api/attendance/corrections` — Submit punch correction request.
- `POST /api/attendance/corrections/:id/approve` — Approve punch correction.
- `POST /api/attendance/corrections/:id/reject` — Reject punch correction.

### 9. Leaves & PTO (`/api/leaves`)
- `GET /api/leaves/types` — List statutory leave categories.
- `GET /api/leaves/balances/my` — Retrieve logged-in employee's leave balance quotas.
- `GET /api/leaves/requests` — List leave requests (user or approval queue).
- `POST /api/leaves/requests` — Submit leave application.
- `POST /api/leaves/requests/:id/approve` — Approve leave request.
- `POST /api/leaves/requests/:id/reject` — Reject leave request.

### 10. Shifts & Rosters (`/api/shifts`)
- `GET /api/shifts` — List shift definition templates.
- `POST /api/shifts` — Create shift definition.
- `GET /api/shifts/assignments` — List shift roster assignments.
- `GET /api/shifts/swaps` — List peer shift swap requests.
- `POST /api/shifts/swaps` — Submit peer shift swap request.
- `POST /api/shifts/swaps/:id/approve` — Approve shift swap.
- `POST /api/shifts/swaps/:id/reject` — Reject shift swap.

### 11. Payroll Administration (`/api/payroll`)
- `GET /api/payroll/cycles` — List monthly payroll cycles.
- `POST /api/payroll/cycles/run-batch` — Execute batch payroll calculation.
- `POST /api/payroll/cycles/:id/approve` — Approve payroll cycle.
- `POST /api/payroll/cycles/:id/process` — Process and disburse payroll cycle.
- `GET /api/payroll/payslips` — List all generated payslips.
- `GET /api/payroll/payslips/my` — List logged-in employee's payslips.

### 12. Performance & OKRs (`/api/performance`)
- `GET /api/performance/goals` — List goals and OKRs.
- `POST /api/performance/goals` — Create new goal.
- `PUT /api/performance/goals/:id` — Update goal progress percentage.
- `GET /api/performance/reviews` — List appraisal reviews.
- `POST /api/performance/reviews` — Submit 360 appraisal review.

### 13. Training & L&D (`/api/training`)
- `GET /api/training/courses` — Browse training course catalog.
- `POST /api/training/courses` — Create new training course.
- `GET /api/training/enrollments` — List employee enrollments.
- `POST /api/training/enrollments` — Enroll in course.
- `PATCH /api/training/enrollments/:id` — Update progress or mark completed.

### 14. IT & Physical Assets (`/api/assets`)
- `GET /api/assets` — List hardware assets.
- `POST /api/assets` — Register asset.
- `POST /api/assets/:id/assign` — Assign asset to employee.
- `POST /api/assets/:id/return` — Return asset to inventory.

### 15. Expense Claims & Travel (`/api/expenses`, `/api/travel`)
- `GET /api/expenses` — List expense claims.
- `POST /api/expenses` — Submit expense claim.
- `POST /api/expenses/:id/approve` — Approve expense claim.
- `POST /api/expenses/:id/reject` — Reject expense claim.
- `GET /api/travel` — List business travel requests.
- `POST /api/travel` — Submit travel request.
- `POST /api/travel/:id/approve` — Approve travel request.
- `POST /api/travel/:id/reject` — Reject travel request.

### 16. Document Vault (`/api/documents`)
- `GET /api/documents` — List documents in vault.
- `POST /api/documents` — Upload document record.
- `PATCH /api/documents/:id/verify` — Verify compliance document.

### 17. Helpdesk (`/api/helpdesk`)
- `GET /api/helpdesk/tickets` — List support tickets.
- `POST /api/helpdesk/tickets` — Raise ticket.
- `POST /api/helpdesk/tickets/:id/reply` — Post reply message.
- `PATCH /api/helpdesk/tickets/:id/resolve` — Mark ticket resolved.

### 18. Announcements & Policies (`/api/announcements`, `/api/policies`)
- `GET /api/announcements` — List announcements.
- `POST /api/announcements` — Post announcement.
- `GET /api/policies` — List corporate policies.
- `POST /api/policies` — Publish policy.
- `POST /api/policies/:id/acknowledge` — Electronically sign policy acknowledgment.

### 19. Reports & Exports (`/api/reports`)
- `GET /api/reports/export/employees` — Stream Employees CSV.
- `GET /api/reports/export/attendance` — Stream Attendance CSV.
- `GET /api/reports/export/payroll` — Stream Payroll CSV.
- `GET /api/reports/export/leaves` — Stream Leaves CSV.

### 20. Audit Trail (`/api/audit-logs`)
- `GET /api/audit-logs` — List immutable forensic audit records.
