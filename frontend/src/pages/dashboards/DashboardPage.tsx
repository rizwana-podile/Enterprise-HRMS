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
            Welcome back, {employee ? `${employee.firstName} ${employee.lastName}` : user?.email}!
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
          value={metrics?.totalEmployees ?? 0}
          icon={Users}
          trend={{ value: 12, isPositive: true, label: "vs last quarter" }}
          color="indigo"
        />
        <StatCard
          title="Active On Duty"
          value={metrics?.activeEmployees ?? 0}
          icon={UserCheck}
          color="emerald"
        />
        <StatCard
          title="Pending Approvals"
          value={metrics?.pendingLeaves ?? 0}
          icon={CalendarDays}
          color="amber"
        />
        <StatCard
          title="Open Requisitions"
          value={metrics?.openJobs ?? 0}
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
