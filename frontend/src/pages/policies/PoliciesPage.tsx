import React, { useEffect, useState } from "react";
import { ShieldCheck, Plus, CheckCircle, FileText, Check } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const PoliciesPage: React.FC = () => {
  const { success, error } = useNotification();
  const [policies, setPolicies] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: "Remote Work & Cybersecurity Policy",
    code: "POL-RW-01",
    category: "Information Security",
    version: "1.2",
    content: "All employees working remotely must use enterprise VPN, enable 2FA on all devices, and safeguard proprietary code.",
    isMandatoryAcknowledgment: true,
  });

  const fetchPolicies = async () => {
    setIsLoading(true);
    try {
      const res = await api.get<any>("/policies");
      setPolicies(res.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load policies");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPolicies();
  }, []);

  const handleCreatePolicy = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/policies", form);
      success("Company policy published");
      setIsModalOpen(false);
      fetchPolicies();
    } catch (err: any) {
      error(err.message || "Failed to create policy");
    }
  };

  const handleAcknowledge = async (id: string) => {
    try {
      await api.post(`/policies/${id}/acknowledge`, {});
      success("Electronic compliance acknowledgment recorded");
      fetchPolicies();
    } catch (err: any) {
      error(err.message || "Failed to acknowledge policy");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Corporate Policies & Compliance</h1>
          <p className="text-xs text-slate-500 mt-1">
            Access statutory handbooks, code of conduct, and sign electronic compliance acknowledgments.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Add Policy Document
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading company policies...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {policies.map((p) => {
            const hasAcknowledged = (p.acknowledgments || []).length > 0;
            return (
              <div key={p._id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400">{p.code} • v{p.version}</span>
                    <h3 className="font-extrabold text-slate-900 text-base mt-0.5">{p.title}</h3>
                  </div>
                  <Badge variant="brand">{p.category}</Badge>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-xs text-slate-700 leading-relaxed max-h-40 overflow-y-auto">
                  {p.content}
                </div>

                <div className="flex items-center justify-between pt-2 border-t text-xs">
                  <span className="text-[11px] text-slate-400">
                    Effective: {new Date(p.effectiveDate || p.createdAt).toLocaleDateString()}
                  </span>
                  {hasAcknowledged ? (
                    <span className="flex items-center gap-1 text-emerald-600 font-bold text-xs">
                      <Check className="w-4 h-4" /> Acknowledged
                    </span>
                  ) : (
                    <button
                      onClick={() => handleAcknowledge(p._id)}
                      className="px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold text-xs shadow transition-all"
                    >
                      Sign & Acknowledge
                    </button>
                  )}
                </div>
              </div>
            );
          })}
          {policies.length === 0 && (
            <div className="col-span-full py-16 text-center text-slate-400">No company policies published.</div>
          )}
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Publish Corporate Policy">
        <form onSubmit={handleCreatePolicy} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Policy Title</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Policy Code</label>
              <input
                type="text"
                required
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <input
                type="text"
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Version</label>
              <input
                type="text"
                required
                value={form.version}
                onChange={(e) => setForm({ ...form, version: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Policy Text / Rules</label>
            <textarea
              required
              rows={4}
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
              Publish Policy
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
