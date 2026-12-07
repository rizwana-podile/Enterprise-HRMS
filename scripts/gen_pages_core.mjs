import { writeFrontend } from "./frontend_writer.mjs";

writeFrontend("pages/auth/LoginPage.tsx", `
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import { useAuth } from "../../context/AuthContext.js";
import { useNotification } from "../../context/NotificationContext.js";
import { UserRole } from "../../types/index.js";

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("employee@acmeglobal.com");
  const [password, setPassword] = useState("Password123!");
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const { success, error } = useNotification();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(email, password);
      success("Logged in successfully!");
      navigate("/dashboard");
    } catch (err: any) {
      error(err.message || "Failed to log in");
    } finally {
      setIsLoading(false);
    }
  };

  const demoAccounts = [
    { role: "Super Admin", email: "superadmin@enterprisehrms.internal" },
    { role: "Org Admin", email: "orgadmin@acmeglobal.com" },
    { role: "HR Admin", email: "hradmin@acmeglobal.com" },
    { role: "HR Manager", email: "hrmanager@acmeglobal.com" },
    { role: "Dept Manager", email: "manager@acmeglobal.com" },
    { role: "Team Lead", email: "teamlead@acmeglobal.com" },
    { role: "Recruiter", email: "recruiter@acmeglobal.com" },
    { role: "Payroll Admin", email: "payroll@acmeglobal.com" },
    { role: "Finance Mgr", email: "finance@acmeglobal.com" },
    { role: "Employee (ESS)", email: "employee@acmeglobal.com" },
    { role: "Auditor", email: "auditor@acmeglobal.com" },
  ];

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center font-extrabold text-white text-2xl shadow-xl shadow-brand-500/30">
          HR
        </div>
        <h2 className="mt-4 text-3xl font-extrabold text-white tracking-tight">Enterprise HRMS</h2>
        <p className="mt-1 text-sm text-slate-400">Sign in to your enterprise organization portal</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white/95 backdrop-blur-md py-8 px-6 sm:px-10 shadow-2xl rounded-3xl border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Corporate Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 px-4 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <span>{isLoading ? "Authenticating..." : "Sign In to Portal"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Quick Demo Role Switcher:</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto custom-scrollbar p-1">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword("Password123!");
                  }}
                  className="text-left px-2.5 py-1.5 bg-slate-50 hover:bg-brand-50 hover:border-brand-300 border border-slate-200 rounded-lg text-[11px] transition-all"
                >
                  <div className="font-bold text-slate-800">{acc.role}</div>
                  <div className="text-[10px] text-slate-400 truncate">{acc.email}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
`);

writeFrontend("pages/dashboards/DashboardPage.tsx", `
import React, { useEffect, useState } from "react";
import {
  Users, UserCheck, Clock, CalendarDays, Briefcase,
  AlertCircle, ArrowRight, CheckCircle2, Megaphone, Check
} from "lucide-react";
import { StatCard } from "../../components/common/StatCard.js";
import { Badge } from "../../components/common/Badge.js";
import { useAuth } from "../../context/AuthContext.js";
import { useNotification } from "../../context/NotificationContext.js";
import { api } from "../../services/api.js";

export const DashboardPage: React.FC = () => {
  const { user, employee } = useAuth();
  const { success, error } = useNotification();
  const [metrics, setMetrics] = useState<any>(null);
  const [todayAttendance, setTodayAttendance] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      const res = await api.get<{ success: boolean; data: any }>("/dashboard/metrics");
      setMetrics(res.data);

      const attRes = await api.get<{ success: boolean; data: any }>("/attendance/today");
      setTodayAttendance(attRes.data);
    } catch (err: any) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleClockIn = async () => {
    try {
      await api.post("/attendance/check-in");
      success("Checked in successfully!");
      fetchDashboard();
    } catch (err: any) {
      error(err.message || "Failed to check in");
    }
  };

  const handleClockOut = async () => {
    try {
      await api.post("/attendance/check-out");
      success("Checked out successfully!");
      fetchDashboard();
    } catch (err: any) {
      error(err.message || "Failed to check out");
    }
  };

  if (isLoading) {
    return <div className="py-20 text-center text-slate-400">Loading enterprise metrics...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-brand-700 via-indigo-700 to-indigo-900 rounded-3xl p-6 lg:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-brand-200 text-xs font-semibold mb-2 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Live Enterprise Portal
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">
            Welcome back, {employee ? \`\${employee.firstName} \${employee.lastName}\` : user?.email}!
          </h1>
          <p className="text-brand-100/80 text-xs lg:text-sm mt-1 max-w-xl">
            You are logged in with role <strong className="text-white capitalize">{user?.role.toLowerCase().replace(/_/g, " ")}</strong>. Manage employees, attendance, payroll, performance, and HR operations seamlessly.
          </p>
        </div>

        {/* Quick Clock-in Widget */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shrink-0 w-full md:w-64 text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-brand-200">Today's Punch</div>
          {todayAttendance?.checkIn ? (
            <div className="mt-2">
              <div className="text-xs text-white">Checked in at:</div>
              <div className="text-lg font-extrabold text-white">
                {new Date(todayAttendance.checkIn).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </div>
              {todayAttendance.checkOut ? (
                <div className="mt-2 text-xs text-emerald-300 font-semibold flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Clocked out ({todayAttendance.totalWorkHours}h)
                </div>
              ) : (
                <button
                  onClick={handleClockOut}
                  className="mt-3 w-full py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all shadow"
                >
                  Clock Out
                </button>
              )}
            </div>
          ) : (
            <div className="mt-2">
              <div className="text-xs text-brand-200 mb-2">No active punch recorded today</div>
              <button
                onClick={handleClockIn}
                className="w-full py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all shadow"
              >
                Clock In Now
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Workforce"
          value={metrics?.totalEmployees ?? 15}
          icon={Users}
          trend={{ value: 12, isPositive: true, label: "vs last quarter" }}
          color="indigo"
        />
        <StatCard
          title="Active On Duty"
          value={metrics?.activeEmployees ?? 14}
          icon={UserCheck}
          color="emerald"
        />
        <StatCard
          title="Pending Approvals"
          value={metrics?.pendingLeaves ?? 2}
          icon={CalendarDays}
          color="amber"
        />
        <StatCard
          title="Open Requisitions"
          value={metrics?.openJobs ?? 4}
          icon={Briefcase}
          color="sky"
        />
      </div>

      {/* Announcements & Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-brand-600" />
              <h3 className="font-bold text-slate-900 text-base">Corporate Announcements</h3>
            </div>
          </div>
          <div className="space-y-3">
            {(metrics?.announcements && metrics.announcements.length > 0) ? (
              metrics.announcements.map((ann: any) => (
                <div key={ann._id} className="p-4 bg-slate-50 hover:bg-slate-100/80 rounded-xl transition-colors border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900">{ann.title}</span>
                    <Badge variant={ann.priority === "IMPORTANT" ? "warning" : "brand"}>{ann.priority}</Badge>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{ann.content}</p>
                  <div className="text-[10px] text-slate-400 mt-2">
                    Published on {new Date(ann.publishDate).toLocaleDateString()}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-xs text-slate-400 py-6 text-center">No announcements published.</div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base mb-3">Quick Navigation</h3>
            <div className="space-y-2">
              <a href="/employees" className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-brand-50 text-xs font-semibold text-slate-700 hover:text-brand-700 transition-colors">
                <span>View Employee Directory</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="/leaves" className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-brand-50 text-xs font-semibold text-slate-700 hover:text-brand-700 transition-colors">
                <span>Apply for Leave</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="/recruitment" className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-brand-50 text-xs font-semibold text-slate-700 hover:text-brand-700 transition-colors">
                <span>Recruitment Pipeline (ATS)</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="/payroll" className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-brand-50 text-xs font-semibold text-slate-700 hover:text-brand-700 transition-colors">
                <span>Payroll & Compensation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="/reports" className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-brand-50 text-xs font-semibold text-slate-700 hover:text-brand-700 transition-colors">
                <span>Executive Reports & Analytics</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-400 text-center">
            System running in production-grade multi-tenant architecture.
          </div>
        </div>
      </div>
    </div>
  );
};
`);

writeFrontend("pages/employees/EmployeeListPage.tsx", `
import React, { useEffect, useState } from "react";
import { Plus, Download, UserCheck, ShieldAlert, Eye } from "lucide-react";
import { DataTable, Column } from "../../components/common/DataTable.js";
import { Badge } from "../../components/common/Badge.js";
import { Modal } from "../../components/common/Modal.js";
import { Employee } from "../../types/index.js";
import { api } from "../../services/api.js";
import { useNotification } from "../../context/NotificationContext.js";

export const EmployeeListPage: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedEmp, setSelectedEmp] = useState<Employee | null>(null);

  // Form fields
  const [formData, setFormData] = useState({
    employeeCode: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    departmentId: "",
    designationId: "",
    joiningDate: new Date().toISOString().split("T")[0],
  });

  const [departments, setDepartments] = useState<any[]>([]);
  const [designations, setDesignations] = useState<any[]>([]);

  const { success, error } = useNotification();

  const fetchEmployees = async () => {
    try {
      const res = await api.get<{ success: boolean; employees: Employee[] }>("/employees");
      setEmployees(res.employees);

      const deptRes = await api.get<{ success: boolean; data: any[] }>("/departments");
      setDepartments(deptRes.data);

      const desigRes = await api.get<{ success: boolean; data: any[] }>("/designations");
      setDesignations(desigRes.data);
    } catch (err: any) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/employees", formData);
      success("Employee created successfully!");
      setIsAddOpen(false);
      fetchEmployees();
    } catch (err: any) {
      error(err.message || "Failed to create employee");
    }
  };

  const handleExportCsv = () => {
    window.open("/api/employees/export/csv", "_blank");
  };

  const columns: Column<Employee>[] = [
    {
      header: "Employee",
      accessorKey: "employeeCode",
      sortable: true,
      cell: (emp) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 font-bold flex items-center justify-center text-xs border border-indigo-200">
            {emp.firstName[0]}{emp.lastName[0]}
          </div>
          <div>
            <div className="font-bold text-slate-900">{emp.firstName} {emp.lastName}</div>
            <div className="text-[11px] text-slate-400">{emp.employeeCode} • {emp.email}</div>
          </div>
        </div>
      ),
    },
    {
      header: "Department",
      accessorKey: "departmentId.name",
      cell: (emp) => emp.departmentId?.name || "General",
    },
    {
      header: "Designation",
      accessorKey: "designationId.title",
      cell: (emp) => emp.designationId?.title || "Staff",
    },
    {
      header: "Status",
      accessorKey: "employmentStatus",
      cell: (emp) => (
        <Badge variant={emp.employmentStatus === "ACTIVE" ? "success" : "warning"}>
          {emp.employmentStatus}
        </Badge>
      ),
    },
    {
      header: "Actions",
      cell: (emp) => (
        <button
          onClick={() => setSelectedEmp(emp)}
          className="p-1.5 text-slate-500 hover:text-brand-600 hover:bg-slate-100 rounded-lg transition-colors"
          title="View Details"
        >
          <Eye className="w-4 h-4" />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Employee Directory</h1>
          <p className="text-xs text-slate-500 mt-1">Manage personnel, roles, assignments, and organizational records.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCsv}
            className="flex items-center gap-2 px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition-all shadow-sm"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => setIsAddOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-brand-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>Add Employee</span>
          </button>
        </div>
      </div>

      <DataTable columns={columns} data={employees} searchPlaceholder="Search employees by name, code, email..." isLoading={isLoading} />

      {/* Add Employee Modal */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Add New Employee" maxWidth="lg">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Employee Code</label>
              <input
                type="text"
                required
                placeholder="EMP-050"
                value={formData.employeeCode}
                onChange={(e) => setFormData({ ...formData, employeeCode: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Joining Date</label>
              <input
                type="date"
                required
                value={formData.joiningDate}
                onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">First Name</label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Last Name</label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Corporate Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Department</label>
              <select
                required
                value={formData.departmentId}
                onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              >
                <option value="">Select Department</option>
                {departments.map((d) => (
                  <option key={d._id} value={d._id}>{d.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Designation</label>
              <select
                required
                value={formData.designationId}
                onChange={(e) => setFormData({ ...formData, designationId: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              >
                <option value="">Select Designation</option>
                {designations.map((d) => (
                  <option key={d._id} value={d._id}>{d.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t">
            <button
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="px-4 py-2 border rounded-xl text-xs font-semibold hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold"
            >
              Save Employee
            </button>
          </div>
        </form>
      </Modal>

      {/* Employee Detail Modal */}
      {selectedEmp && (
        <Modal isOpen={!!selectedEmp} onClose={() => setSelectedEmp(null)} title="Employee Profile" maxWidth="lg">
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
              <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-700 font-extrabold text-xl flex items-center justify-center border border-brand-200">
                {selectedEmp.firstName[0]}{selectedEmp.lastName[0]}
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">{selectedEmp.firstName} {selectedEmp.lastName}</h4>
                <div className="text-xs text-slate-500">{selectedEmp.employeeCode} • {selectedEmp.email}</div>
                <div className="mt-1 flex gap-2">
                  <Badge variant="success">{selectedEmp.employmentStatus}</Badge>
                  <Badge variant="neutral">{selectedEmp.employmentType}</Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-slate-400 font-medium">Department</div>
                <div className="font-bold text-slate-800 mt-0.5">{selectedEmp.departmentId?.name || "N/A"}</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-slate-400 font-medium">Designation</div>
                <div className="font-bold text-slate-800 mt-0.5">{selectedEmp.designationId?.title || "N/A"}</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-slate-400 font-medium">Joining Date</div>
                <div className="font-bold text-slate-800 mt-0.5">
                  {selectedEmp.joiningDate ? new Date(selectedEmp.joiningDate).toLocaleDateString() : "N/A"}
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-slate-400 font-medium">Phone</div>
                <div className="font-bold text-slate-800 mt-0.5">{selectedEmp.phone || "Not recorded"}</div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
`);

writeFrontend("pages/employees/OrgChartPage.tsx", `
import React, { useEffect, useState } from "react";
import { GitMerge, Building2, User, ChevronDown } from "lucide-react";
import { api } from "../../services/api.js";

export const OrgChartPage: React.FC = () => {
  const [hierarchy, setHierarchy] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchChart = async () => {
      try {
        const res = await api.get<{ success: boolean; data: any }>("/organizations");
        if (res.data && res.data.length > 0) {
          const orgId = res.data[0]._id;
          const hRes = await api.get<{ success: boolean; data: any }>(\`/organizations/\${orgId}/hierarchy\`);
          setHierarchy(hRes.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchChart();
  }, []);

  if (isLoading) {
    return <div className="py-20 text-center text-slate-400">Loading organizational tree...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Organizational Hierarchy</h1>
        <p className="text-xs text-slate-500 mt-1">
          Interactive reporting structure: Organization → Departments → Leadership → Teams & Employees.
        </p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm overflow-x-auto custom-scrollbar">
        {/* Org Root Card */}
        <div className="flex flex-col items-center">
          <div className="px-6 py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 text-white shadow-xl flex items-center gap-3">
            <Building2 className="w-6 h-6" />
            <div>
              <div className="text-xs uppercase tracking-wider text-brand-200 font-bold">Enterprise Organization</div>
              <div className="text-lg font-extrabold">{hierarchy?.organization?.name || "Acme Global Enterprise"}</div>
            </div>
          </div>

          <div className="w-0.5 h-8 bg-slate-300 my-1" />

          {/* Department Row */}
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            {hierarchy?.departments?.map((dept: any) => (
              <div key={dept._id} className="flex flex-col items-center w-64">
                <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 shadow-sm hover:border-brand-400 transition-colors">
                  <div className="text-xs font-bold text-slate-900">{dept.name}</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5 font-semibold">
                    Code: {dept.code}
                  </div>
                  {dept.managerId && (
                    <div className="mt-3 pt-3 border-t border-slate-200/60 flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-[10px]">
                        {dept.managerId.firstName?.[0]}{dept.managerId.lastName?.[0]}
                      </div>
                      <div className="text-xs">
                        <span className="text-slate-500 text-[10px]">Head: </span>
                        <span className="font-bold text-slate-800">{dept.managerId.firstName} {dept.managerId.lastName}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
`);
console.log("Pages core generated.");
