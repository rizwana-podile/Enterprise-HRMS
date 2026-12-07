import React, { useEffect, useState } from "react";
import { Clock, Calendar, CheckCircle, AlertCircle, Plus, Check, X } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { StatCard } from "../../components/common/StatCard";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const AttendancePage: React.FC = () => {
  const { success, error } = useNotification();
  const [activeTab, setActiveTab] = useState<"my" | "corrections">("my");
  const [myAttendance, setMyAttendance] = useState<any[]>([]);
  const [todayRecord, setTodayRecord] = useState<any>(null);
  const [corrections, setCorrections] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isCorrectionModalOpen, setIsCorrectionModalOpen] = useState(false);
  const [correctionForm, setCorrectionForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    requestedCheckIn: "09:00",
    requestedCheckOut: "18:00",
    reason: "",
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [todayRes, myRes, corrRes] = await Promise.all([
        api.get<any>("/attendance/today"),
        api.get<any>("/attendance/my"),
        api.get<any>("/attendance/corrections"),
      ]);
      setTodayRecord(todayRes.data);
      setMyAttendance(myRes.data || []);
      setCorrections(corrRes.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load attendance records");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleClockIn = async () => {
    try {
      await api.post("/attendance/check-in");
      success("Clocked in successfully!");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to clock in");
    }
  };

  const handleClockOut = async () => {
    try {
      await api.post("/attendance/check-out");
      success("Clocked out successfully!");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to clock out");
    }
  };

  const handleCorrectionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/attendance/corrections", {
        ...correctionForm,
        requestedCheckIn: new Date(`${correctionForm.date}T${correctionForm.requestedCheckIn}:00`),
        requestedCheckOut: new Date(`${correctionForm.date}T${correctionForm.requestedCheckOut}:00`),
      });
      success("Punch correction requested");
      setIsCorrectionModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to submit correction");
    }
  };

  const handleApproveCorrection = async (id: string) => {
    try {
      await api.post(`/attendance/corrections/${id}/approve`, {});
      success("Correction request approved");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to approve");
    }
  };

  const handleRejectCorrection = async (id: string) => {
    try {
      await api.post(`/attendance/corrections/${id}/reject`, { reviewNotes: "Declined by supervisor" });
      success("Correction request rejected");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to reject");
    }
  };

  const totalPresent = myAttendance.filter((a) => a.status === "PRESENT").length;
  const totalLate = myAttendance.filter((a) => a.isLate).length;
  const totalOvertime = myAttendance.filter((a) => a.isOvertime).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Attendance & Timesheets</h1>
          <p className="text-xs text-slate-500 mt-1">
            Track daily work hours, biometric clock-ins, punch corrections, and attendance history.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {todayRecord?.checkIn && !todayRecord?.checkOut ? (
            <button
              onClick={handleClockOut}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow transition-all"
            >
              Clock Out ({todayRecord.totalWorkHours || 0} hrs)
            </button>
          ) : !todayRecord?.checkIn ? (
            <button
              onClick={handleClockIn}
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow transition-all"
            >
              Clock In Now
            </button>
          ) : (
            <span className="px-3 py-1.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-xl flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4" /> Shift Completed Today
            </span>
          )}
          <button
            onClick={() => setIsCorrectionModalOpen(true)}
            className="px-3.5 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition-all"
          >
            Request Correction
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Days Logged" value={myAttendance.length} icon={Calendar} color="brand" />
        <StatCard title="Present Days" value={totalPresent} icon={CheckCircle} color="emerald" />
        <StatCard title="Late Arrivals" value={totalLate} icon={AlertCircle} color="amber" />
        <StatCard title="Overtime Shifts" value={totalOvertime} icon={Clock} color="indigo" />
      </div>

      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab("my")}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all ${
            activeTab === "my"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          My Attendance History (${myAttendance.length})
        </button>
        <button
          onClick={() => setActiveTab("corrections")}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all ${
            activeTab === "corrections"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Correction Requests (${corrections.length})
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading attendance data...</div>
      ) : activeTab === "my" ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Date</th>
                <th className="p-3">Clock In</th>
                <th className="p-3">Clock Out</th>
                <th className="p-3">Total Hours</th>
                <th className="p-3">Late?</th>
                <th className="p-3">Overtime?</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myAttendance.map((rec) => (
                <tr key={rec._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-semibold text-slate-900">
                    {new Date(rec.date).toLocaleDateString()}
                  </td>
                  <td className="p-3 text-slate-600">
                    {rec.checkIn ? new Date(rec.checkIn).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "--"}
                  </td>
                  <td className="p-3 text-slate-600">
                    {rec.checkOut ? new Date(rec.checkOut).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "--"}
                  </td>
                  <td className="p-3 font-bold text-slate-800">{rec.totalWorkHours || 0} hrs</td>
                  <td className="p-3">
                    {rec.isLate ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                        Late ({rec.lateMinutes || 0}m)
                      </span>
                    ) : (
                      <span className="text-slate-400">On Time</span>
                    )}
                  </td>
                  <td className="p-3">
                    {rec.isOvertime ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">
                        Overtime
                      </span>
                    ) : (
                      <span className="text-slate-400">Regular</span>
                    )}
                  </td>
                  <td className="p-3">
                    <Badge variant={rec.status === "PRESENT" ? "success" : "warning"}>{rec.status}</Badge>
                  </td>
                </tr>
              ))}
              {myAttendance.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">No attendance records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Date</th>
                <th className="p-3">Requested In</th>
                <th className="p-3">Requested Out</th>
                <th className="p-3">Reason</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {corrections.map((c) => (
                <tr key={c._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-semibold text-slate-900">{new Date(c.date).toLocaleDateString()}</td>
                  <td className="p-3 text-slate-600">{new Date(c.requestedCheckIn).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
                  <td className="p-3 text-slate-600">{new Date(c.requestedCheckOut).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
                  <td className="p-3 text-slate-600">{c.reason}</td>
                  <td className="p-3">
                    <Badge variant={c.status === "APPROVED" ? "success" : c.status === "REJECTED" ? "danger" : "warning"}>
                      {c.status}
                    </Badge>
                  </td>
                  <td className="p-3 text-right">
                    {c.status === "PENDING" && (
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleApproveCorrection(c._id)}
                          className="p-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-lg"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleRejectCorrection(c._id)}
                          className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {corrections.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">No punch corrections submitted.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Punch Correction Modal */}
      <Modal isOpen={isCorrectionModalOpen} onClose={() => setIsCorrectionModalOpen(false)} title="Request Punch Correction">
        <form onSubmit={handleCorrectionSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Date</label>
            <input
              type="date"
              required
              value={correctionForm.date}
              onChange={(e) => setCorrectionForm({ ...correctionForm, date: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Requested Check-In</label>
              <input
                type="time"
                required
                value={correctionForm.requestedCheckIn}
                onChange={(e) => setCorrectionForm({ ...correctionForm, requestedCheckIn: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Requested Check-Out</label>
              <input
                type="time"
                required
                value={correctionForm.requestedCheckOut}
                onChange={(e) => setCorrectionForm({ ...correctionForm, requestedCheckOut: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Reason for Correction</label>
            <textarea
              required
              rows={3}
              placeholder="e.g. Biometric scanner issue or client visit..."
              value={correctionForm.reason}
              onChange={(e) => setCorrectionForm({ ...correctionForm, reason: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsCorrectionModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Submit Request
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
