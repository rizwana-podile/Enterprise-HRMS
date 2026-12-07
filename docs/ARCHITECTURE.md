# Enterprise HRMS — System Architecture Specification

## 1. High-Level Architectural Topology

The Enterprise HRMS is structured as an enterprise-grade, clean-layered distributed system with clean separation of presentation, transport, business domain logic, and persistence.

```mermaid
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
```

## 2. Layered Architecture Principles

### 2.1 Presentation Layer (Frontend SPA)
- **Framework**: React 18 with TypeScript.
- **Routing**: React Router v6 with `<ProtectedRoute>` authentication and role-based guards.
- **Styling**: Tailwind CSS v3 utility classes with responsive design (Mobile, Tablet, Desktop).
- **Icons**: Lucide React icon library.
- **State & Context**: Context API for global session (`AuthContext`) and interactive toast notifications (`NotificationContext`).
- **Data Access**: Centralized `api.ts` fetch client with automatic bearer token injection and HTTP error normalization.

### 2.2 Transport Layer (Express Routing & Controllers)
- **HTTP Routing**: 27 modular routers mapped to dedicated domain modules under `/api/...`.
- **Validation**: Strict schema validation on request parameters, query strings, and body payloads.
- **Controller Responsibilities**: Extract input, delegate to appropriate service, map domain outcomes to HTTP status codes (`200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `500 Internal Server Error`).

### 2.3 Application & Business Service Layer
- Encapsulates pure domain workflows and business rules.
- Manages transactional boundaries, multi-document updates, and cascading events (e.g. hiring a candidate automatically creates the employee profile, generates initial leave balances, and provisions onboarding checklists).
- Pure computational engines:
  - **`payrollEngine.ts`**: Formula-based compensation math with statutory deductions (PF, TDS/Tax, Insurance).
  - **`attendanceEngine.ts`**: Biometric shift comparison, grace period calculation, late minutes, and overtime tracking.
  - **`csvExporter.ts`**: Streaming CSV generation for audit and compliance exports.

### 2.4 Domain Persistence Layer
- 39 Mongoose schemas with explicit field types, default values, validations, and compound indexes.
- Relations modeled using MongoDB `ObjectId` references with Mongoose `populate()` for query efficiency.

---

## 3. Core Enterprise Workflow State Machines

### 3.1 Recruitment ATS Candidate Pipeline
```text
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
```

### 3.2 Leave Request Lifecycle
```text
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
```

### 3.3 Payroll Batch Processing Cycle
```text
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
```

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
