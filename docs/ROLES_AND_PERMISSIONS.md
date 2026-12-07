# Enterprise HRMS — 12-Role RBAC Authorization Matrix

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
