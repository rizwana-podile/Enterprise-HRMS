import React, { useEffect, useState } from "react";
import { CalendarDays, Plus, Check, X, Clock } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const LeavesPage: React.FC = () => {
  const { success, error } = useNotification();
  const [activeTab, setActiveTab] = useState<"my" | "approvals">("my");
  const [balances, setBalances] = useState<any[]>([]);
  const [leaveTypes, setLeaveTypes] = useState<any[]>([]);
  const [myRequests, setMyRequests] = useState<any[]>([]);
  const [allRequests, setAllRequests] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applyForm, setApplyForm] = useState({
    leaveTypeId: "",
    startDate: new Date().toISOString().slice(0, 10),
    endDate: new Date().toISOString().slice(0, 10),
    reason: "",
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [balRes, typesRes, reqRes] = await Promise.all([
        api.get<any>("/leaves/balances/my"),
        api.get<any>("/leaves/types"),
        api.get<any>("/leaves/requests"),
      ]);
      setBalances(balRes.data || []);
      setLeaveTypes(typesRes.data || []);
      setMyRequests(reqRes.data || []);
      setAllRequests(reqRes.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load leaves data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApplyLeave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/leaves/requests", applyForm);
      success("Leave request submitted successfully");
      setIsApplyModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to submit leave request");
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await api.post(`/leaves/requests/${id}/approve`, { comments: "Approved by manager" });
      success("Leave request approved");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to approve leave");
    }
  };

  const handleReject = async (id: string) => {
    try {
      await api.post(`/leaves/requests/${id}/reject`, { comments: "Declined due to schedule conflict" });
      success("Leave request rejected");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to reject leave");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Leave Management</h1>
          <p className="text-xs text-slate-500 mt-1">
            Track allocated leave balances, submit time-off requests, and review team absences.
          </p>
        </div>
        <button
          onClick={() => setIsApplyModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Apply for Leave
        </button>
      </div>

      {/* Balances Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {balances.map((b) => (
          <div key={b._id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              {b.leaveTypeId?.name || "Leave"}
            </span>
            <div className="text-2xl font-black text-slate-900">
              {b.remainingDays ?? b.totalAllocated} <span className="text-xs font-normal text-slate-500">days left</span>
            </div>
            <div className="text-[11px] text-slate-500">
              Used: {b.usedDays || 0} / {b.totalAllocated}
            </div>
          </div>
        ))}
        {balances.length === 0 && (
          <div className="col-span-full py-4 text-center text-xs text-slate-400">
            No specific balance allocations configured yet.
          </div>
        )}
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
          My Applications (${myRequests.length})
        </button>
        <button
          onClick={() => setActiveTab("approvals")}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all ${
            activeTab === "approvals"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Approvals Queue (${allRequests.filter((r) => r.status === "PENDING").length})
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading leave requests...</div>
      ) : activeTab === "my" ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Leave Type</th>
                <th className="p-3">Start Date</th>
                <th className="p-3">End Date</th>
                <th className="p-3">Total Days</th>
                <th className="p-3">Reason</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myRequests.map((req) => (
                <tr key={req._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-semibold text-slate-900">{req.leaveTypeId?.name || "Leave"}</td>
                  <td className="p-3 text-slate-600">{new Date(req.startDate).toLocaleDateString()}</td>
                  <td className="p-3 text-slate-600">{new Date(req.endDate).toLocaleDateString()}</td>
                  <td className="p-3 font-bold text-slate-800">{req.totalDays} day(s)</td>
                  <td className="p-3 text-slate-600">{req.reason}</td>
                  <td className="p-3">
                    <Badge variant={req.status === "APPROVED" ? "success" : req.status === "REJECTED" ? "danger" : "warning"}>
                      {req.status}
                    </Badge>
                  </td>
                </tr>
              ))}
              {myRequests.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">No leave requests found.</td>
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
                <th className="p-3">Employee</th>
                <th className="p-3">Type</th>
                <th className="p-3">Dates</th>
                <th className="p-3">Days</th>
                <th className="p-3">Reason</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {allRequests.map((req) => (
                <tr key={req._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-semibold text-slate-900">
                    {req.employeeId ? `${req.employeeId.firstName} ${req.employeeId.lastName}` : "Employee"}
                  </td>
                  <td className="p-3 text-slate-600">{req.leaveTypeId?.name || "Leave"}</td>
                  <td className="p-3 text-slate-600">
                    {new Date(req.startDate).toLocaleDateString()} - {new Date(req.endDate).toLocaleDateString()}
                  </td>
                  <td className="p-3 font-bold text-slate-800">{req.totalDays} day(s)</td>
                  <td className="p-3 text-slate-600">{req.reason}</td>
                  <td className="p-3">
                    <Badge variant={req.status === "APPROVED" ? "success" : req.status === "REJECTED" ? "danger" : "warning"}>
                      {req.status}
                    </Badge>
                  </td>
                  <td className="p-3 text-right">
                    {req.status === "PENDING" && (
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleApprove(req._id)}
                          className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold shadow flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" /> Approve
                        </button>
                        <button
                          onClick={() => handleReject(req._id)}
                          className="px-2 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[11px] font-bold shadow flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" /> Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {allRequests.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">No requests in approval queue.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Apply Modal */}
      <Modal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} title="Apply for Leave">
        <form onSubmit={handleApplyLeave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Leave Type</label>
            <select
              required
              value={applyForm.leaveTypeId}
              onChange={(e) => setApplyForm({ ...applyForm, leaveTypeId: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            >
              <option value="">Select Leave Type</option>
              {leaveTypes.map((t) => (
                <option key={t._id} value={t._id}>{t.name} ({t.code})</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Start Date</label>
              <input
                type="date"
                required
                value={applyForm.startDate}
                onChange={(e) => setApplyForm({ ...applyForm, startDate: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">End Date</label>
              <input
                type="date"
                required
                value={applyForm.endDate}
                onChange={(e) => setApplyForm({ ...applyForm, endDate: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Reason for Leave</label>
            <textarea
              required
              rows={3}
              placeholder="Provide context for manager approval..."
              value={applyForm.reason}
              onChange={(e) => setApplyForm({ ...applyForm, reason: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsApplyModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Submit Application
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
