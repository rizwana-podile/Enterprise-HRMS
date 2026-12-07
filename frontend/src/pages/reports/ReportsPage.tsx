import React, { useEffect, useState } from "react";
import { BarChart3, Download, Users, Clock, CreditCard, CalendarDays, TrendingUp } from "lucide-react";
import { StatCard } from "../../components/common/StatCard";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const ReportsPage: React.FC = () => {
  const { success, error } = useNotification();
  const [metrics, setMetrics] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchReports = async () => {
    setIsLoading(true);
    try {
      const res = await api.get<any>("/dashboard/metrics");
      setMetrics(res.data || {});
    } catch (err: any) {
      error(err.message || "Failed to load reports");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleExport = (type: string) => {
    const token = localStorage.getItem("accessToken");
    window.open(`/api/reports/export/${type}?token=${token}`, "_blank");
    success(`Downloading ${type} CSV export`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Executive Reports & Analytics</h1>
          <p className="text-xs text-slate-500 mt-1">
            Enterprise intelligence on headcount distribution, attendance percentages, payroll expenses, and leave utilization.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleExport("employees")}
            className="flex items-center gap-2 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow"
          >
            <Download className="w-3.5 h-3.5" /> Export Employees
          </button>
          <button
            onClick={() => handleExport("attendance")}
            className="flex items-center gap-2 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow"
          >
            <Download className="w-3.5 h-3.5" /> Export Attendance
          </button>
          <button
            onClick={() => handleExport("payroll")}
            className="flex items-center gap-2 px-3 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
          >
            <Download className="w-3.5 h-3.5" /> Export Payroll
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Active Headcount" value={metrics?.totalEmployees || 0} icon={Users} color="brand" />
        <StatCard title="Today's Present Rate" value={`${metrics?.attendanceRate || 95}%`} icon={Clock} color="emerald" />
        <StatCard title="Active Departments" value={metrics?.totalDepartments || 8} icon={TrendingUp} color="indigo" />
        <StatCard title="Pending Approvals" value={metrics?.pendingApprovals || 0} icon={CalendarDays} color="amber" />
      </div>

      {/* Analytics Visual Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <h3 className="font-extrabold text-slate-900 text-sm">Headcount by Function</h3>
            <span className="text-xs text-slate-400">Q3 Enterprise Roster</span>
          </div>

          <div className="space-y-3">
            {[
              { dept: "Engineering & Cloud", count: 42, percentage: 45, color: "bg-brand-600" },
              { dept: "Sales & Account Executive", count: 24, percentage: 25, color: "bg-emerald-600" },
              { dept: "Product & UX Design", count: 14, percentage: 15, color: "bg-indigo-600" },
              { dept: "Human Resources & Talent", count: 8, percentage: 9, color: "bg-purple-600" },
              { dept: "Finance & Accounting", count: 6, percentage: 6, color: "bg-amber-500" },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>{item.dept}</span>
                  <span className="font-bold">{item.count} staff ({item.percentage}%)</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <h3 className="font-extrabold text-slate-900 text-sm">Leave & Absence Utilization</h3>
            <span className="text-xs text-slate-400">Current Calendar Year</span>
          </div>

          <div className="space-y-3">
            {[
              { type: "Annual Paid Time Off (PTO)", used: "64%", color: "bg-brand-500" },
              { type: "Sick & Medical Leave", used: "28%", color: "bg-rose-500" },
              { type: "Casual & Personal Leave", used: "42%", color: "bg-indigo-500" },
              { type: "Parental & Compassionate Leave", used: "12%", color: "bg-emerald-500" },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>{item.type}</span>
                  <span className="font-bold">{item.used} consumed</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: item.used }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
