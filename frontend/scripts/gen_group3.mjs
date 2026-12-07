import fs from "fs";
import path from "path";

const baseDir = "src/pages";

// Expenses
const expenseDir = path.join(baseDir, "expenses");
fs.mkdirSync(expenseDir, { recursive: true });

const expenseCode = `import React, { useEffect, useState } from "react";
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
      await api.post(\`/expenses/\${id}/approve\`, {});
      success("Expense claim approved for reimbursement");
      fetchExpenses();
    } catch (err: any) {
      error(err.message || "Failed to approve expense");
    }
  };

  const handleReject = async (id: string) => {
    try {
      await api.post(\`/expenses/\${id}/reject\`, { reviewNotes: "Receipt does not meet policy requirements" });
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
        <StatCard title="Total Claims Filed" value={\`\$\${totalClaimed.toLocaleString()}\`} icon={Receipt} color="brand" />
        <StatCard title="Approved for Payout" value={\`\$\${totalApproved.toLocaleString()}\`} icon={DollarSign} color="emerald" />
        <StatCard title="Pending Review" value={totalPending} icon={Receipt} color="amber" />
      </div>

      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab("my")}
          className={\`px-5 py-3 text-xs font-bold border-b-2 transition-all \${
            activeTab === "my"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }\`}
        >
          My Expense Claims (\${expenses.length})
        </button>
        <button
          onClick={() => setActiveTab("approvals")}
          className={\`px-5 py-3 text-xs font-bold border-b-2 transition-all \${
            activeTab === "approvals"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }\`}
        >
          Approval Queue (\${totalPending})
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
                    <td className="p-3 font-black text-slate-900">\${(e.amount || 0).toLocaleString()}</td>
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
`;
fs.writeFileSync(path.join(expenseDir, "ExpensesPage.tsx"), expenseCode, "utf8");

// Travel
const travelDir = path.join(baseDir, "travel");
fs.mkdirSync(travelDir, { recursive: true });

const travelCode = `import React, { useEffect, useState } from "react";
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
      await api.post(\`/travel/\${id}/approve\`, {});
      success("Travel request approved");
      fetchTravel();
    } catch (err: any) {
      error(err.message || "Failed to approve travel");
    }
  };

  const handleReject = async (id: string) => {
    try {
      await api.post(\`/travel/\${id}/reject\`, { reviewNotes: "Travel budget currently frozen" });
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
                  <td className="p-3 font-semibold text-slate-800">\${(r.estimatedBudget || 0).toLocaleString()}</td>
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
`;
fs.writeFileSync(path.join(travelDir, "TravelPage.tsx"), travelCode, "utf8");

// Documents
const docDir = path.join(baseDir, "documents");
fs.mkdirSync(docDir, { recursive: true });

const docCode = `import React, { useEffect, useState } from "react";
import { FileText, Plus, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const DocumentsPage: React.FC = () => {
  const { success, error } = useNotification();
  const [documents, setDocuments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: "Passport Copy",
    category: "ID Proof",
    documentNumber: "P" + Math.floor(Math.random() * 899999 + 100000),
    fileUrl: "/uploads/documents/sample_document.pdf",
  });

  const fetchDocs = async () => {
    setIsLoading(true);
    try {
      const res = await api.get<any>("/documents");
      setDocuments(res.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load documents");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/documents", form);
      success("Document uploaded to secure vault");
      setIsModalOpen(false);
      fetchDocs();
    } catch (err: any) {
      error(err.message || "Failed to upload document");
    }
  };

  const handleVerify = async (id: string) => {
    try {
      await api.patch(\`/documents/\${id}/verify\`, {});
      success("Document marked as verified");
      fetchDocs();
    } catch (err: any) {
      error(err.message || "Failed to verify document");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Employee Document Vault</h1>
          <p className="text-xs text-slate-500 mt-1">
            Store, audit, and verify compliance records, government IDs, and contracts.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Upload Document
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading document vault...</div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Title</th>
                <th className="p-3">Category</th>
                <th className="p-3">Doc Ref</th>
                <th className="p-3">Uploaded By</th>
                <th className="p-3">Date</th>
                <th className="p-3">Verification</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {documents.map((d) => (
                <tr key={d._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-semibold text-slate-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-brand-600" />
                    {d.title}
                  </td>
                  <td className="p-3 text-slate-600">{d.category}</td>
                  <td className="p-3 font-mono text-[11px] text-slate-500">{d.documentNumber || "--"}</td>
                  <td className="p-3 text-slate-700">
                    {d.employeeId ? \`\${d.employeeId.firstName} \${d.employeeId.lastName}\` : "Staff"}
                  </td>
                  <td className="p-3 text-slate-600">{new Date(d.createdAt).toLocaleDateString()}</td>
                  <td className="p-3">
                    <Badge variant={d.isVerified ? "success" : "warning"}>
                      {d.isVerified ? "Verified" : "Pending Audit"}
                    </Badge>
                  </td>
                  <td className="p-3 text-right">
                    {!d.isVerified && (
                      <button
                        onClick={() => handleVerify(d._id)}
                        className="px-2.5 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded text-[11px] font-bold"
                      >
                        Verify
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {documents.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">No documents in vault.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Upload Vault Document">
        <form onSubmit={handleUpload} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Document Title</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              >
                <option value="ID Proof">ID Proof</option>
                <option value="Education">Education Degree</option>
                <option value="Employment Contract">Employment Contract</option>
                <option value="Tax Document">Tax Document</option>
                <option value="Certification">Professional Certification</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Document Reference #</label>
              <input
                type="text"
                required
                value={form.documentNumber}
                onChange={(e) => setForm({ ...form, documentNumber: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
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
              Upload Document
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
`;
fs.writeFileSync(path.join(docDir, "DocumentsPage.tsx"), docCode, "utf8");

// Helpdesk
const helpdeskDir = path.join(baseDir, "helpdesk");
fs.mkdirSync(helpdeskDir, { recursive: true });

const helpdeskCode = `import React, { useEffect, useState } from "react";
import { LifeBuoy, Plus, Send, CheckCircle } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const HelpdeskPage: React.FC = () => {
  const { success, error } = useNotification();
  const [tickets, setTickets] = useState<any[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [form, setForm] = useState({
    subject: "VPN access expired",
    category: "IT Support",
    priority: "HIGH",
    description: "Cannot connect to enterprise internal dev network.",
  });

  const fetchTickets = async () => {
    setIsLoading(true);
    try {
      const res = await api.get<any>("/helpdesk/tickets");
      setTickets(res.data || []);
      if (selectedTicket) {
        const updated = (res.data || []).find((t: any) => t._id === selectedTicket._id);
        if (updated) setSelectedTicket(updated);
      }
    } catch (err: any) {
      error(err.message || "Failed to load helpdesk tickets");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/helpdesk/tickets", form);
      success("Ticket raised successfully");
      setIsTicketModalOpen(false);
      fetchTickets();
    } catch (err: any) {
      error(err.message || "Failed to create ticket");
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !replyMessage.trim()) return;
    try {
      await api.post(\`/helpdesk/tickets/\${selectedTicket._id}/reply\`, { message: replyMessage });
      setReplyMessage("");
      success("Message sent");
      fetchTickets();
    } catch (err: any) {
      error(err.message || "Failed to send reply");
    }
  };

  const handleResolve = async (id: string) => {
    try {
      await api.patch(\`/helpdesk/tickets/\${id}/resolve\`, {});
      success("Ticket resolved");
      fetchTickets();
    } catch (err: any) {
      error(err.message || "Failed to resolve ticket");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Internal Helpdesk & Support</h1>
          <p className="text-xs text-slate-500 mt-1">
            Submit IT tickets, HR queries, facilities issues, and payroll support requests.
          </p>
        </div>
        <button
          onClick={() => setIsTicketModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Raise New Ticket
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading tickets...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Ticket List */}
          <div className="lg:col-span-1 space-y-3">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">All Tickets ({tickets.length})</h3>
            <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
              {tickets.map((t) => (
                <div
                  key={t._id}
                  onClick={() => setSelectedTicket(t)}
                  className={\`p-4 rounded-2xl border transition-all cursor-pointer \${
                    selectedTicket?._id === t._id
                      ? "bg-brand-50/50 border-brand-500 shadow-sm"
                      : "bg-white border-slate-200 hover:border-slate-300"
                  }\`}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-bold text-slate-400">{t.ticketCode}</span>
                    <Badge variant={t.priority === "URGENT" || t.priority === "HIGH" ? "danger" : "brand"}>
                      {t.priority}
                    </Badge>
                  </div>
                  <h4 className="font-extrabold text-xs text-slate-900 mt-1">{t.subject}</h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{t.description}</p>
                  <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-100 text-[10px] text-slate-400">
                    <span>{t.category}</span>
                    <Badge variant={t.status === "RESOLVED" ? "success" : "warning"}>{t.status}</Badge>
                  </div>
                </div>
              ))}
              {tickets.length === 0 && (
                <div className="p-8 text-center text-xs text-slate-400 bg-white rounded-xl border border-slate-200">
                  No tickets opened.
                </div>
              )}
            </div>
          </div>

          {/* Ticket Details & Chat */}
          <div className="lg:col-span-2">
            {selectedTicket ? (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col h-[70vh]">
                <div className="flex items-start justify-between pb-4 border-b">
                  <div>
                    <span className="text-[10px] font-bold text-brand-600">{selectedTicket.ticketCode}</span>
                    <h3 className="font-black text-base text-slate-900">{selectedTicket.subject}</h3>
                    <p className="text-xs text-slate-600 mt-1">{selectedTicket.description}</p>
                  </div>
                  {selectedTicket.status !== "RESOLVED" && (
                    <button
                      onClick={() => handleResolve(selectedTicket._id)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow flex items-center gap-1.5"
                    >
                      <CheckCircle className="w-4 h-4" /> Mark Resolved
                    </button>
                  )}
                </div>

                {/* Conversation messages */}
                <div className="flex-1 overflow-y-auto p-3 space-y-3">
                  {(selectedTicket.messages || []).map((msg: any, idx: number) => (
                    <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
                      <div className="flex justify-between text-[10px] font-bold text-slate-500">
                        <span>{msg.senderName} ({msg.senderRole})</span>
                        <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                      </div>
                      <p className="text-xs text-slate-800">{msg.message}</p>
                    </div>
                  ))}
                  {(!selectedTicket.messages || selectedTicket.messages.length === 0) && (
                    <div className="text-center py-10 text-xs text-slate-400">
                      No replies on this ticket yet. Post an update below.
                    </div>
                  )}
                </div>

                {/* Reply Input */}
                <form onSubmit={handleSendReply} className="pt-3 border-t flex gap-2">
                  <input
                    type="text"
                    placeholder="Type your response or update..."
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                    className="flex-1 border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Send
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center text-slate-400">
                Select a ticket from the left panel to inspect the conversation and resolution history.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Ticket Modal */}
      <Modal isOpen={isTicketModalOpen} onClose={() => setIsTicketModalOpen(false)} title="Raise Helpdesk Ticket">
        <form onSubmit={handleCreateTicket} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
            <input
              type="text"
              required
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              >
                <option value="IT Support">IT & Access Support</option>
                <option value="HR Policy">HR Policies & Benefits</option>
                <option value="Payroll">Payroll & Salary Inquiry</option>
                <option value="Facilities">Facilities & Office Access</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Priority</label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="URGENT">Urgent (System Down)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsTicketModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Submit Ticket
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
`;
fs.writeFileSync(path.join(helpdeskDir, "HelpdeskPage.tsx"), helpdeskCode, "utf8");

// Announcements
const annDir = path.join(baseDir, "announcements");
fs.mkdirSync(annDir, { recursive: true });

const annCode = `import React, { useEffect, useState } from "react";
import { Megaphone, Plus, Calendar, Bell } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const AnnouncementsPage: React.FC = () => {
  const { success, error } = useNotification();
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    content: "",
    priority: "MEDIUM",
  });

  const fetchAnnouncements = async () => {
    setIsLoading(true);
    try {
      const res = await api.get<any>("/announcements");
      setAnnouncements(res.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load announcements");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/announcements", form);
      success("Announcement published across organization");
      setIsModalOpen(false);
      fetchAnnouncements();
    } catch (err: any) {
      error(err.message || "Failed to post announcement");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Company Announcements</h1>
          <p className="text-xs text-slate-500 mt-1">
            Broadcast organizational updates, town halls, executive memos, and company bulletins.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Post Bulletin
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading bulletins...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {announcements.map((a) => (
            <div key={a._id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-start justify-between">
                <Badge variant={a.priority === "HIGH" ? "danger" : a.priority === "MEDIUM" ? "brand" : "neutral"}>
                  {a.priority} Priority
                </Badge>
                <div className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(a.publishDate || a.createdAt).toLocaleDateString()}
                </div>
              </div>

              <h3 className="font-black text-slate-900 text-base">{a.title}</h3>
              <p className="text-xs text-slate-600 whitespace-pre-wrap leading-relaxed">{a.content}</p>
            </div>
          ))}
          {announcements.length === 0 && (
            <div className="col-span-full py-16 text-center text-slate-400">No company announcements posted.</div>
          )}
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Broadcast Announcement">
        <form onSubmit={handlePost} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Headline</label>
            <input
              type="text"
              required
              placeholder="e.g. Q4 All-Hands Townhall and Product Roadmap"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Priority</label>
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High (Urgent Broadcast)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Bulletin Content</label>
            <textarea
              required
              rows={5}
              placeholder="Write the company update here..."
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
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
              Publish Update
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
`;
fs.writeFileSync(path.join(annDir, "AnnouncementsPage.tsx"), annCode, "utf8");

console.log("Expenses, Travel, Documents, Helpdesk, Announcements created!");
