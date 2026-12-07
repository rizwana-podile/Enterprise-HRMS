import React, { useEffect, useState } from "react";
import { Clock, Plus, ArrowLeftRight, Check, X } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const ShiftsPage: React.FC = () => {
  const { success, error } = useNotification();
  const [shifts, setShifts] = useState<any[]>([]);
  const [assignments, setAssignments] = useState<any[]>([]);
  const [swaps, setSwaps] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isShiftModalOpen, setIsShiftModalOpen] = useState(false);
  const [shiftForm, setShiftForm] = useState({
    name: "General Morning Shift",
    code: "GMS",
    startTime: "09:00",
    endTime: "18:00",
    gracePeriodMinutes: 15,
    halfDayThresholdHours: 4,
    fullDayThresholdHours: 8,
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [shiftsRes, assignRes, swapsRes] = await Promise.all([
        api.get<any>("/shifts"),
        api.get<any>("/shifts/assignments"),
        api.get<any>("/shifts/swaps"),
      ]);
      setShifts(shiftsRes.data || []);
      setAssignments(assignRes.data || []);
      setSwaps(swapsRes.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load shift data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateShift = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/shifts", shiftForm);
      success("Shift created successfully");
      setIsShiftModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to create shift");
    }
  };

  const handleApproveSwap = async (id: string) => {
    try {
      await api.post(`/shifts/swaps/${id}/approve`, {});
      success("Shift swap approved");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to approve swap");
    }
  };

  const handleRejectSwap = async (id: string) => {
    try {
      await api.post(`/shifts/swaps/${id}/reject`, {});
      success("Shift swap rejected");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to reject swap");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Shift Rostering & Swaps</h1>
          <p className="text-xs text-slate-500 mt-1">
            Configure rotating shifts, roster assignments, and peer shift swap requests.
          </p>
        </div>
        <button
          onClick={() => setIsShiftModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Create Shift Template
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading shift roster...</div>
      ) : (
        <div className="space-y-6">
          {/* Shift Definitions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {shifts.map((s) => (
              <div key={s._id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400">{s.code}</span>
                  <Badge variant="brand">{s.startTime} - {s.endTime}</Badge>
                </div>
                <h3 className="font-extrabold text-sm text-slate-900">{s.name}</h3>
                <div className="text-[11px] text-slate-500 space-y-0.5">
                  <div>Grace: {s.gracePeriodMinutes || 0} mins</div>
                  <div>Full Day: {s.fullDayThresholdHours || 8} hrs</div>
                </div>
              </div>
            ))}
          </div>

          {/* Swap Requests */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">Shift Swap Requests</span>
              <span className="text-[11px] text-slate-400">{swaps.length} pending</span>
            </div>
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3">Requestor</th>
                  <th className="p-3">Target Colleague</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Reason</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {swaps.map((sw) => (
                  <tr key={sw._id} className="hover:bg-slate-50/60">
                    <td className="p-3 font-semibold text-slate-900">
                      {sw.requestorId ? `${sw.requestorId.firstName} ${sw.requestorId.lastName}` : "Requestor"}
                    </td>
                    <td className="p-3 text-slate-600">
                      {sw.targetEmployeeId ? `${sw.targetEmployeeId.firstName} ${sw.targetEmployeeId.lastName}` : "Colleague"}
                    </td>
                    <td className="p-3 text-slate-600">{new Date(sw.swapDate).toLocaleDateString()}</td>
                    <td className="p-3 text-slate-600">{sw.reason}</td>
                    <td className="p-3">
                      <Badge variant={sw.status === "APPROVED" ? "success" : sw.status === "REJECTED" ? "danger" : "warning"}>
                        {sw.status}
                      </Badge>
                    </td>
                    <td className="p-3 text-right">
                      {sw.status === "PENDING" && (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleApproveSwap(sw._id)}
                            className="p-1 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleRejectSwap(sw._id)}
                            className="p-1 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
                {swaps.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-400">No shift swaps requested.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={isShiftModalOpen} onClose={() => setIsShiftModalOpen(false)} title="Create Shift Definition">
        <form onSubmit={handleCreateShift} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Shift Name</label>
            <input
              type="text"
              required
              value={shiftForm.name}
              onChange={(e) => setShiftForm({ ...shiftForm, name: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Code</label>
              <input
                type="text"
                required
                value={shiftForm.code}
                onChange={(e) => setShiftForm({ ...shiftForm, code: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Start Time</label>
              <input
                type="time"
                required
                value={shiftForm.startTime}
                onChange={(e) => setShiftForm({ ...shiftForm, startTime: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">End Time</label>
              <input
                type="time"
                required
                value={shiftForm.endTime}
                onChange={(e) => setShiftForm({ ...shiftForm, endTime: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsShiftModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Save Shift
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
