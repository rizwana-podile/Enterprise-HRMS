# Enterprise HRMS — Automated Testing Guide

## 1. Testing Framework: Vitest

The project utilizes **Vitest** for blazingly fast ESM unit and integration testing.

## 2. Running Test Suites

```bash
# Run all tests once
npm test

# Run tests in watch mode
npm run test:watch --workspace=backend
```

## 3. Test Coverage Areas
1. `tests/auth.test.ts` — Authentication, token validation, password verification.
2. `tests/rbac.test.ts` — 12-Role permission enforcement and access denial.
3. `tests/employee.test.ts` — Employee profile management and query validation.
4. `tests/attendance.test.ts` — Biometric punch calculations, late detection, overtime logic.
5. `tests/payroll.test.ts` — Mathematical compensation calculations, gross pay, statutory deductions.
6. `tests/seed.test.ts` — Pre-configured demo accounts authentication across all 12 roles.
