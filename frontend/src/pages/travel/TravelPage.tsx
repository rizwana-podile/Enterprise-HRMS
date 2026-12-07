import React, { useEffect, useState } from "react";
import { Plane, Plus, Check, X, Calendar } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const TravelPage: React.FC = () => {
  const { success, error } = useNotification();
  const [requests, setRequests] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    destination: "San Francisco, CA",
    purpose: "Annual Tech Conference & Customer Summit",
    departureDate: new Date().toISOString().slice(0, 10),
    returnDate: new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10),
    estimatedBudget: 2500,
    transportMode: "Flight",
  });

  const fetchTravel = async () => {
    setIsLoading(true);
    try {
      const res = await api.get<any>("/travel");
      setRequests(res.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load travel requests");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTravel();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/travel", {
        ...form,
        estimatedBudget: Number(form.estimatedBudget),
      });
      success("Travel request submitted");
      setIsModalOpen(false);
      fetchTravel();
    } catch (err: any) {
      error(err.message || "Failed to submit request");
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await api.post(`/travel/${id}/approve`, {});
      success("Travel request approved");
      fetchTravel();
    } catch (err: any) {
      error(err.message || "Failed to approve travel");
    }
  };

  const handleReject = async (id: string) => {
    try {
      await api.post(`/travel/${id}/reject`, { reviewNotes: "Travel budget currently frozen" });
      success("Travel request rejected");
      fetchTravel();
    } catch (err: any) {
      error(err.message || "Failed to reject travel");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Business Travel Requests</h1>
          <p className="text-xs text-slate-500 mt-1">
            Request flights, lodging approvals, and international business itineraries.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Request Travel
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading travel requests...</div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Destination</th>
                <th className="p-3">Purpose</th>
                <th className="p-3">Dates</th>
                <th className="p-3">Mode</th>
                <th className="p-3">Budget</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.map((r) => (
                <tr key={r._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-bold text-slate-900">{r.destination}</td>
                  <td className="p-3 text-slate-600">{r.purpose}</td>
                  <td className="p-3 text-slate-600">
                    {new Date(r.departureDate).toLocaleDateString()} - {new Date(r.returnDate).toLocaleDateString()}
                  </td>
                  <td className="p-3 text-slate-600">{r.transportMode}</td>
                  <td className="p-3 font-semibold text-slate-800">${(r.estimatedBudget || 0).toLocaleString()}</td>
                  <td className="p-3">
                    <Badge variant={r.status === "APPROVED" ? "success" : r.status === "REJECTED" ? "danger" : "warning"}>
                      {r.status}
                    </Badge>
                  </td>
                  <td className="p-3 text-right">
                    {r.status === "PENDING" && (
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleApprove(r._id)}
                          className="p-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-lg"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleReject(r._id)}
                          className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {requests.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">No travel requests registered.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Travel Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Request Business Travel">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Destination City & Country</label>
            <input
              type="text"
              required
              value={form.destination}
              onChange={(e) => setForm({ ...form, destination: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Departure Date</label>
              <input
                type="date"
                required
                value={form.departureDate}
                onChange={(e) => setForm({ ...form, departureDate: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Return Date</label>
              <input
                type="date"
                required
                value={form.returnDate}
                onChange={(e) => setForm({ ...form, returnDate: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Estimated Budget ($)</label>
              <input
                type="number"
                min="100"
                value={form.estimatedBudget}
                onChange={(e) => setForm({ ...form, estimatedBudget: Number(e.target.value) })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Transport Mode</label>
              <select
                value={form.transportMode}
                onChange={(e) => setForm({ ...form, transportMode: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              >
                <option value="Flight">Flight</option>
                <option value="Train">Train</option>
                <option value="Rental Car">Rental Car</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Business Purpose</label>
            <textarea
              required
              rows={3}
              value={form.purpose}
              onChange={(e) => setForm({ ...form, purpose: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Submit Itinerary
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
