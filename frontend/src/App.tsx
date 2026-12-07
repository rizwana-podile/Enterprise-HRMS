import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { DashboardLayout } from "./layouts/DashboardLayout";

// Pages
import { LoginPage } from "./pages/auth/LoginPage";
import { DashboardPage } from "./pages/dashboards/DashboardPage";
import { EmployeeListPage } from "./pages/employees/EmployeeListPage";
import { OrgChartPage } from "./pages/employees/OrgChartPage";
import { RecruitmentPage } from "./pages/recruitment/RecruitmentPage";
import { OnboardingPage } from "./pages/onboarding/OnboardingPage";
import { AttendancePage } from "./pages/attendance/AttendancePage";
import { LeavesPage } from "./pages/leaves/LeavesPage";
import { ShiftsPage } from "./pages/shifts/ShiftsPage";
import { PayrollPage } from "./pages/payroll/PayrollPage";
import { MyPayslipsPage } from "./pages/payroll/MyPayslipsPage";
import { PerformancePage } from "./pages/performance/PerformancePage";
import { TrainingPage } from "./pages/training/TrainingPage";
import { AssetsPage } from "./pages/assets/AssetsPage";
import { ExpensesPage } from "./pages/expenses/ExpensesPage";
import { TravelPage } from "./pages/travel/TravelPage";
import { DocumentsPage } from "./pages/documents/DocumentsPage";
import { HelpdeskPage } from "./pages/helpdesk/HelpdeskPage";
import { AnnouncementsPage } from "./pages/announcements/AnnouncementsPage";
import { PoliciesPage } from "./pages/policies/PoliciesPage";
import { ReportsPage } from "./pages/reports/ReportsPage";
import { AuditPage } from "./pages/audit/AuditPage";
import { SettingsPage } from "./pages/settings/SettingsPage";

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-900 text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-semibold text-slate-400">Loading Enterprise Session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export const App: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />}
      />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="employees" element={<EmployeeListPage />} />
        <Route path="org-chart" element={<OrgChartPage />} />
        <Route path="recruitment" element={<RecruitmentPage />} />
        <Route path="onboarding" element={<OnboardingPage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="leaves" element={<LeavesPage />} />
        <Route path="shifts" element={<ShiftsPage />} />
        <Route path="payroll" element={<PayrollPage />} />
        <Route path="my-payslips" element={<MyPayslipsPage />} />
        <Route path="performance" element={<PerformancePage />} />
        <Route path="training" element={<TrainingPage />} />
        <Route path="assets" element={<AssetsPage />} />
        <Route path="expenses" element={<ExpensesPage />} />
        <Route path="travel" element={<TravelPage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="helpdesk" element={<HelpdeskPage />} />
        <Route path="announcements" element={<AnnouncementsPage />} />
        <Route path="policies" element={<PoliciesPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="audit" element={<AuditPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default App;
