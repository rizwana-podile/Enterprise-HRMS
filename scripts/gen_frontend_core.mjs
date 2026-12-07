import { writeFrontend } from "./frontend_writer.mjs";

writeFrontend("index.css", `
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-slate-50 text-slate-900 selection:bg-brand-500 selection:text-white;
  }
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
`);

writeFrontend("types/index.ts", `
export enum UserRole {
  SUPER_ADMIN = "SUPER_ADMIN",
  ORG_ADMIN = "ORG_ADMIN",
  HR_ADMIN = "HR_ADMIN",
  HR_MANAGER = "HR_MANAGER",
  DEPARTMENT_MANAGER = "DEPARTMENT_MANAGER",
  TEAM_LEAD = "TEAM_LEAD",
  RECRUITER = "RECRUITER",
  PAYROLL_ADMIN = "PAYROLL_ADMIN",
  FINANCE_MANAGER = "FINANCE_MANAGER",
  EMPLOYEE = "EMPLOYEE",
  CANDIDATE = "CANDIDATE",
  AUDITOR = "AUDITOR",
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  status: string;
  lastLoginAt?: string;
  organizationId?: string;
  employeeId?: string;
}

export interface Organization {
  _id: string;
  name: string;
  code: string;
  industry: string;
  domain: string;
  currency: string;
  timezone: string;
  workingDays: string[];
  settings: {
    standardDailyWorkHours: number;
    allowEmployeeCheckIn: boolean;
  };
}

export interface Department {
  _id: string;
  name: string;
  code: string;
  budget?: number;
  managerId?: any;
}

export interface Designation {
  _id: string;
  title: string;
  code: string;
  jobLevel: string;
  minSalary: number;
  maxSalary: number;
}

export interface Employee {
  _id: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  departmentId?: Department;
  designationId?: Designation;
  managerId?: Employee;
  joiningDate: string;
  employmentType: string;
  employmentStatus: string;
  skills: string[];
  bankDetails?: {
    bankName: string;
    accountNumber: string;
    routingOrIfsc: string;
  };
}

export interface Attendance {
  _id: string;
  date: string;
  checkIn: string;
  checkOut?: string;
  totalWorkHours: number;
  status: string;
  isLate: boolean;
  lateMinutes: number;
  isOvertime: boolean;
}

export interface LeaveBalance {
  _id: string;
  leaveTypeId: {
    _id: string;
    name: string;
    code: string;
  };
  totalAllocated: number;
  usedDays: number;
  pendingDays: number;
  remainingDays: number;
}

export interface LeaveRequest {
  _id: string;
  employeeId: Employee;
  leaveTypeId: {
    _id: string;
    name: string;
    code: string;
  };
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: string;
  managerComment?: string;
  hrComment?: string;
}

export interface JobRequisition {
  _id: string;
  requisitionCode: string;
  title: string;
  description: string;
  requirements: string[];
  skillsRequired: string[];
  minSalary: number;
  maxSalary: number;
  openingsCount: number;
  hiredCount: number;
  status: string;
  postedDate?: string;
}

export interface Candidate {
  _id: string;
  candidateCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  skills: string[];
  experienceYears: number;
  stage: string;
  rating?: number;
  jobRequisitionId: JobRequisition;
}

export interface PayrollCycle {
  _id: string;
  cycleName: string;
  month: number;
  year: number;
  totalEmployees: number;
  totalGrossPay: number;
  totalDeductions: number;
  totalNetPay: number;
  status: string;
}

export interface Payslip {
  _id: string;
  payslipNumber: string;
  month: number;
  year: number;
  paymentDate: string;
  basicSalary: number;
  hra: number;
  specialAllowance: number;
  grossSalary: number;
  providentFund: number;
  incomeTax: number;
  totalDeductions: number;
  netSalary: number;
  paymentStatus: string;
  earningsBreakdown: { name: string; amount: number }[];
  deductionsBreakdown: { name: string; amount: number }[];
}

export interface Asset {
  _id: string;
  assetCode: string;
  name: string;
  category: string;
  brand: string;
  modelName: string;
  serialNumber: string;
  status: string;
  currentEmployeeId?: Employee;
}

export interface ExpenseClaim {
  _id: string;
  claimCode: string;
  category: string;
  amount: number;
  currency: string;
  expenseDate: string;
  merchantName: string;
  description: string;
  status: string;
  receiptUrl?: string;
}

export interface HelpdeskTicket {
  _id: string;
  ticketCode: string;
  category: string;
  priority: string;
  status: string;
  subject: string;
  description: string;
  createdAt: string;
  messages: {
    senderName: string;
    senderRole: string;
    message: string;
    timestamp: string;
  }[];
}

export interface Announcement {
  _id: string;
  title: string;
  content: string;
  priority: string;
  publishDate: string;
}

export interface CompanyPolicy {
  _id: string;
  title: string;
  code: string;
  category: string;
  content: string;
  version: string;
  effectiveDate: string;
  isMandatoryAcknowledgment: boolean;
  acknowledgments: { employeeId: string; acknowledgedAt: string }[];
}
`);

writeFrontend("services/api.ts", `
const API_BASE = "/api";

class ApiClient {
  private getHeaders(): HeadersInit {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    const token = localStorage.getItem("accessToken");
    if (token) {
      headers["Authorization"] = \`Bearer \${token}\`;
    }
    return headers;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = endpoint.startsWith("http") ? endpoint : \`\${API_BASE}\${endpoint}\`;
    const response = await fetch(url, {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...(options.headers || {}),
      },
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data?.error?.message || "An unexpected error occurred");
    }
    return data;
  }

  public get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: "GET" });
  }

  public post<T>(endpoint: string, body?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: "POST",
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  public put<T>(endpoint: string, body?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  public patch<T>(endpoint: string, body?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: "PATCH",
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  public delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: "DELETE" });
  }
}

export const api = new ApiClient();
`);

writeFrontend("context/NotificationContext.tsx", `
import React, { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from "lucide-react";

export type ToastType = "success" | "error" | "warning" | "info";

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
}

interface NotificationContextType {
  showToast: (type: ToastType, message: string) => void;
  success: (message: string) => void;
  error: (message: string) => void;
  warning: (message: string) => void;
  info: (message: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (type: ToastType, message: string) => {
      const id = Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, type, message }]);
      setTimeout(() => {
        removeToast(id);
      }, 4000);
    },
    [removeToast]
  );

  const success = useCallback((msg: string) => showToast("success", msg), [showToast]);
  const error = useCallback((msg: string) => showToast("error", msg), [showToast]);
  const warning = useCallback((msg: string) => showToast("warning", msg), [showToast]);
  const info = useCallback((msg: string) => showToast("info", msg), [showToast]);

  return (
    <NotificationContext.Provider value={{ showToast, success, error, warning, info }}>
      {children}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-md w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={\`pointer-events-auto flex items-start gap-3 p-4 rounded-xl shadow-lg border backdrop-blur-md transition-all duration-300 transform translate-y-0 \${
              t.type === "success"
                ? "bg-emerald-50/95 border-emerald-200 text-emerald-900"
                : t.type === "error"
                ? "bg-rose-50/95 border-rose-200 text-rose-900"
                : t.type === "warning"
                ? "bg-amber-50/95 border-amber-200 text-amber-900"
                : "bg-indigo-50/95 border-indigo-200 text-indigo-900"
            }\`}
          >
            {t.type === "success" && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
            {t.type === "error" && <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
            {t.type === "warning" && <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />}
            {t.type === "info" && <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />}
            <div className="flex-1 text-sm font-medium leading-relaxed">{t.message}</div>
            <button
              onClick={() => removeToast(t.id)}
              className="text-slate-400 hover:text-slate-600 p-0.5 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotification must be used within a NotificationProvider");
  }
  return context;
};
`);

writeFrontend("context/AuthContext.tsx", `
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { User, UserRole, Employee, Organization } from "../types/index.js";
import { api } from "../services/api.js";

interface AuthContextType {
  user: User | null;
  employee: Employee | null;
  organization: Organization | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => void;
  hasRole: (...roles: UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem("accessToken"));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchCurrentUser = useCallback(async () => {
    try {
      const storedToken = localStorage.getItem("accessToken");
      if (!storedToken) {
        setIsLoading(false);
        return;
      }
      const res = await api.get<{ success: boolean; data: any }>("/auth/me");
      if (res.data) {
        setUser({
          id: res.data.userId,
          email: res.data.email,
          role: res.data.role,
          status: res.data.status,
          organizationId: res.data.organizationId,
          employeeId: res.data.employeeId,
        });

        if (res.data.employeeId) {
          const empRes = await api.get<{ success: boolean; data: Employee }>("/employees/me");
          setEmployee(empRes.data);
        }
        if (res.data.organizationId) {
          const orgRes = await api.get<{ success: boolean; data: Organization }>(\`/organizations/\${res.data.organizationId}\`);
          setOrganization(orgRes.data);
        }
      }
    } catch {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      setUser(null);
      setEmployee(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  const login = async (email: string, pass: string) => {
    const res = await api.post<{
      success: boolean;
      data: {
        user: any;
        accessToken: string;
        refreshToken: string;
        employee: any;
        organization: any;
      };
    }>("/auth/login", { email, password: pass });

    const { user: u, accessToken, refreshToken, employee: emp, organization: org } = res.data;
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);
    setToken(accessToken);
    setUser(u);
    setEmployee(emp);
    setOrganization(org);
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setUser(null);
    setEmployee(null);
    setOrganization(null);
    setToken(null);
  };

  const hasRole = (...roles: UserRole[]) => {
    if (!user) return false;
    if (user.role === UserRole.SUPER_ADMIN) return true;
    return roles.includes(user.role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        employee,
        organization,
        token,
        isLoading,
        login,
        logout,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
`);

writeFrontend("main.tsx", `
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.js";
import { AuthProvider } from "./context/AuthContext.js";
import { NotificationProvider } from "./context/NotificationContext.js";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <NotificationProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </NotificationProvider>
    </BrowserRouter>
  </React.StrictMode>
);
`);
console.log("Core frontend generated.");
