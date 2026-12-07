# Enterprise HRMS — Database Schema & Data Dictionary

The system utilizes MongoDB as the document database, managed through 39 Mongoose models.

## Complete Model Inventory

| # | Model Name | Collection Name | Purpose | Primary Indexes |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `User` | `users` | Authentication credentials & role assignment | `email (unique)`, `role` |
| 2 | `Organization` | `organizations` | Corporate tenant definition & regional settings | `code (unique)`, `domain` |
| 3 | `Branch` | `branches` | Physical office locations & facilities | `organizationId`, `code` |
| 4 | `Department` | `departments` | Functional business departments | `organizationId`, `code` |
| 5 | `Team` | `teams` | Sub-departmental functional work groups | `departmentId`, `code` |
| 6 | `Designation` | `designations` | Job titles, salary bands & levels | `organizationId`, `code` |
| 7 | `Employee` | `employees` | Comprehensive workforce records & hierarchy | `employeeCode (unique)`, `email`, `departmentId` |
| 8 | `JobRequisition` | `jobrequisitions` | Talent acquisition job openings | `requisitionCode (unique)`, `status` |
| 9 | `Candidate` | `candidates` | Applicants in recruitment pipeline | `candidateCode (unique)`, `stage`, `email` |
| 10 | `Interview` | `interviews` | Scheduled recruitment interview rounds | `candidateId`, `scheduledAt` |
| 11 | `OfferLetter` | `offerletters` | Formal employment offer terms | `candidateId`, `status` |
| 12 | `Onboarding` | `onboardings` | New hire onboarding workflows & task checklists | `employeeId`, `status` |
| 13 | `Attendance` | `attendances` | Daily biometric punch times & hours | `employeeId`, `date (compound unique)` |
| 14 | `AttendanceCorrection` | `attendancecorrections` | Punch adjustment requests | `employeeId`, `status` |
| 15 | `LeaveType` | `leavetypes` | Statutory leave definitions | `organizationId`, `code` |
| 16 | `LeaveBalance` | `leavebalances` | Employee leave allocations & consumption | `employeeId`, `leaveTypeId (compound)` |
| 17 | `LeaveRequest` | `leaverequests` | Time-off requests & approval status | `employeeId`, `status`, `startDate` |
| 18 | `Shift` | `shifts` | Shift templates & timing thresholds | `organizationId`, `code` |
| 19 | `ShiftAssignment` | `shiftassignments` | Employee scheduled shift assignments | `employeeId`, `startDate`, `endDate` |
| 20 | `ShiftSwapRequest` | `shiftswaprequests` | Peer-to-peer shift exchange workflows | `requestorId`, `targetEmployeeId` |
| 21 | `SalaryStructure` | `salarystructures` | Base compensation and allowance breakdown | `employeeId`, `effectiveDate` |
| 22 | `EmployeeSalary` | `employeesalaries` | Historical employee salary revisions | `employeeId` |
| 23 | `PayrollCycle` | `payrollcycles` | Monthly payroll batch execution records | `month`, `year`, `status` |
| 24 | `Payslip` | `payslips` | Detailed employee salary statement | `payslipNumber (unique)`, `employeeId` |
| 25 | `PerformanceCycle` | `performancecycles` | Annual/Quarterly appraisal cycles | `year`, `status` |
| 26 | `Goal` | `goals` | Individual Objectives & Key Results (OKRs) | `employeeId`, `status` |
| 27 | `AppraisalReview` | `appraisalreviews` | 360-degree performance evaluation records | `cycleId`, `employeeId` |
| 28 | `TrainingCourse` | `trainingcourses` | Learning catalog courses | `code (unique)`, `category` |
| 29 | `TrainingEnrollment` | `trainingenrollments` | Employee course participation & progress | `courseId`, `employeeId` |
| 30 | `Asset` | `assets` | IT hardware & physical assets | `assetCode (unique)`, `status` |
| 31 | `AssetAssignment` | `assetassignments` | Asset custody allocation history | `assetId`, `employeeId` |
| 32 | `ExpenseClaim` | `expenseclaims` | Employee expense reimbursement claims | `claimCode (unique)`, `status` |
| 33 | `TravelRequest` | `travelrequests` | Corporate business travel itineraries | `requestCode (unique)`, `status` |
| 34 | `DocumentRecord` | `documentrecords` | Vault documents & verification state | `employeeId`, `category` |
| 35 | `HelpdeskTicket` | `helpdesktickets` | Internal support requests & threads | `ticketCode (unique)`, `status` |
| 36 | `Announcement` | `announcements` | Broadcast organizational updates | `publishDate`, `priority` |
| 37 | `CompanyPolicy` | `companypolicies` | Compliance policies & digital acknowledgments | `code (unique)`, `version` |
| 38 | `Notification` | `notifications` | User-specific alert notifications | `userId`, `isRead` |
| 39 | `AuditLog` | `auditlogs` | Immutable forensic security event logs | `createdAt`, `action`, `entityType` |
