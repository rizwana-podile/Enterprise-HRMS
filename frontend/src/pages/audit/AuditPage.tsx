import React, { useEffect, useState } from "react";
import { History, Shield, Search, Eye } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const AuditPage: React.FC = () => {
  const { error } = useNotification();
  const [logs, setLogs] = useState<any[]>([]);
  const [selectedLog, setSelectedLog] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchLogs = async () => {
    setIsLoading(true);
    try {
      const res = await api.get<any>("/audit-logs");
      setLogs(res.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load audit trail");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Security & Compliance Audit Trail</h1>
        <p className="text-xs text-slate-500 mt-1">
          Immutable forensic log of all administrative actions, permission changes, payroll runs, and user access.
        </p>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading audit trail...</div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Timestamp</th>
                <th className="p-3">Action</th>
                <th className="p-3">Entity Type</th>
                <th className="p-3">Target ID</th>
                <th className="p-3">IP Address</th>
                <th className="p-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((l) => (
                <tr key={l._id} className="hover:bg-slate-50/60">
                  <td className="p-3 text-slate-500 font-mono text-[11px]">
                    {new Date(l.createdAt).toLocaleString()}
                  </td>
                  <td className="p-3">
                    <Badge variant={l.action.includes("DELETE") ? "danger" : l.action.includes("CREATE") ? "success" : "brand"}>
                      {l.action}
                    </Badge>
                  </td>
                  <td className="p-3 font-semibold text-slate-800">{l.entityType}</td>
                  <td className="p-3 text-slate-500 font-mono text-[11px]">{l.entityId || "--"}</td>
                  <td className="p-3 text-slate-500 font-mono text-[11px]">{l.ipAddress || "127.0.0.1"}</td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => setSelectedLog(l)}
                      className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg inline-flex items-center gap-1 text-[11px] font-bold"
                    >
                      <Eye className="w-3.5 h-3.5" /> Inspect
                    </button>
                  </td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">No audit events recorded yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {selectedLog && (
        <Modal isOpen={!!selectedLog} onClose={() => setSelectedLog(null)} title="Audit Event Metadata">
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl">
              <div>
                <span className="text-[10px] text-slate-400 block">Action</span>
                <span className="font-bold text-slate-900">{selectedLog.action}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Timestamp</span>
                <span className="font-bold text-slate-900">{new Date(selectedLog.createdAt).toISOString()}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Entity</span>
                <span className="font-bold text-slate-900">{selectedLog.entityType} ({selectedLog.entityId})</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">IP / Client</span>
                <span className="font-bold text-slate-900">{selectedLog.ipAddress || "127.0.0.1"}</span>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-700 block mb-1">State Diff / Payload</span>
              <pre className="bg-slate-900 text-emerald-400 p-3 rounded-xl text-[11px] font-mono overflow-x-auto max-h-60">
                {JSON.stringify(selectedLog.details || selectedLog.changes || {}, null, 2)}
              </pre>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedLog(null)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
