import React, { useEffect, useState } from "react";
import { Receipt, Plus, Check, X, DollarSign } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { StatCard } from "../../components/common/StatCard";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const ExpensesPage: React.FC = () => {
  const { success, error } = useNotification();
  const [activeTab, setActiveTab] = useState<"my" | "approvals">("my");
  const [expenses, setExpenses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const [claimForm, setClaimForm] = useState({
    category: "Travel",
    amount: 120,
    currency: "USD",
    merchantName: "",
    expenseDate: new Date().toISOString().slice(0, 10),
    description: "",
  });

  const fetchExpenses = async () => {
    setIsLoading(true);
    try {
      const res = await api.get<any>("/expenses");
      setExpenses(res.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load expenses");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleCreateClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/expenses", {
        ...claimForm,
        amount: Number(claimForm.amount),
      });
      success("Expense claim filed successfully");
      setIsClaimModalOpen(false);
      fetchExpenses();
    } catch (err: any) {
      error(err.message || "Failed to submit expense claim");
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await api.post(`/expenses/${id}/approve`, {});
      success("Expense claim approved for reimbursement");
      fetchExpenses();
    } catch (err: any) {
      error(err.message || "Failed to approve expense");
    }
  };

  const handleReject = async (id: string) => {
    try {
      await api.post(`/expenses/${id}/reject`, { reviewNotes: "Receipt does not meet policy requirements" });
      success("Expense claim rejected");
      fetchExpenses();
    } catch (err: any) {
      error(err.message || "Failed to reject expense");
    }
  };

  const totalClaimed = expenses.reduce((acc, e) => acc + (e.amount || 0), 0);
  const totalApproved = expenses.filter((e) => e.status === "APPROVED").reduce((acc, e) => acc + (e.amount || 0), 0);
  const totalPending = expenses.filter((e) => e.status === "PENDING").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Expense Claims & Reimbursements</h1>
          <p className="text-xs text-slate-500 mt-1">
            Submit expense receipts for travel, client meals, and software with multi-level approval.
          </p>
        </div>
        <button
          onClick={() => setIsClaimModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Submit Expense Claim
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Claims Filed" value={`$${totalClaimed.toLocaleString()}`} icon={Receipt} color="brand" />
        <StatCard title="Approved for Payout" value={`$${totalApproved.toLocaleString()}`} icon={DollarSign} color="emerald" />
        <StatCard title="Pending Review" value={totalPending} icon={Receipt} color="amber" />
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
          My Expense Claims (${expenses.length})
        </button>
        <button
          onClick={() => setActiveTab("approvals")}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all ${
            activeTab === "approvals"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Approval Queue (${totalPending})
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading expense claims...</div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Claim Code</th>
                <th className="p-3">Category</th>
                <th className="p-3">Merchant</th>
                <th className="p-3">Date</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Description</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {expenses
                .filter((e) => (activeTab === "approvals" ? e.status === "PENDING" : true))
                .map((e) => (
                  <tr key={e._id} className="hover:bg-slate-50/60">
                    <td className="p-3 font-bold text-slate-900">{e.claimCode}</td>
                    <td className="p-3 text-slate-600">{e.category}</td>
                    <td className="p-3 font-semibold text-slate-800">{e.merchantName || "N/A"}</td>
                    <td className="p-3 text-slate-600">{new Date(e.expenseDate).toLocaleDateString()}</td>
                    <td className="p-3 font-black text-slate-900">${(e.amount || 0).toLocaleString()}</td>
                    <td className="p-3 text-slate-600 max-w-xs truncate">{e.description}</td>
                    <td className="p-3">
                      <Badge variant={e.status === "APPROVED" ? "success" : e.status === "REJECTED" ? "danger" : "warning"}>
                        {e.status}
                      </Badge>
                    </td>
                    <td className="p-3 text-right">
                      {e.status === "PENDING" && (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleApprove(e._id)}
                            className="p-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-lg"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleReject(e._id)}
                            className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              {expenses.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-400">No expense claims found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Claim Modal */}
      <Modal isOpen={isClaimModalOpen} onClose={() => setIsClaimModalOpen(false)} title="Submit Expense Claim">
        <form onSubmit={handleCreateClaim} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <select
                value={claimForm.category}
                onChange={(e) => setClaimForm({ ...claimForm, category: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              >
                <option value="Travel">Travel & Lodging</option>
                <option value="Meals">Client Meals & Entertainment</option>
                <option value="Software">Software & Subscriptions</option>
                <option value="Hardware">Hardware & Peripherals</option>
                <option value="Office Supplies">Office Supplies</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Amount ($ USD)</label>
              <input
                type="number"
                min="1"
                step="0.01"
                required
                value={claimForm.amount}
                onChange={(e) => setClaimForm({ ...claimForm, amount: Number(e.target.value) })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Merchant / Vendor</label>
              <input
                type="text"
                required
                placeholder="e.g. Delta Airlines, AWS, Uber"
                value={claimForm.merchantName}
                onChange={(e) => setClaimForm({ ...claimForm, merchantName: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Expense Date</label>
              <input
                type="date"
                required
                value={claimForm.expenseDate}
                onChange={(e) => setClaimForm({ ...claimForm, expenseDate: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description & Business Purpose</label>
            <textarea
              required
              rows={3}
              placeholder="Explain business justification..."
              value={claimForm.description}
              onChange={(e) => setClaimForm({ ...claimForm, description: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsClaimModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Submit Claim
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
