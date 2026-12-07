import React, { useEffect, useState } from "react";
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
      await api.patch(`/documents/${id}/verify`, {});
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
                    {d.employeeId ? `${d.employeeId.firstName} ${d.employeeId.lastName}` : "Staff"}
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
