import fs from "fs";
import path from "path";

const baseDir = "src/pages";

// Policies
const policyDir = path.join(baseDir, "policies");
fs.mkdirSync(policyDir, { recursive: true });

const policyCode = `import React, { useEffect, useState } from "react";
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
      await api.post(\`/policies/\${id}/acknowledge\`, {});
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
`;
fs.writeFileSync(path.join(policyDir, "PoliciesPage.tsx"), policyCode, "utf8");

// Reports
const reportsDir = path.join(baseDir, "reports");
fs.mkdirSync(reportsDir, { recursive: true });

const reportsCode = `import React, { useEffect, useState } from "react";
import { BarChart3, Download, Users, Clock, CreditCard, CalendarDays, TrendingUp } from "lucide-react";
import { StatCard } from "../../components/common/StatCard";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const ReportsPage: React.FC = () => {
  const { success, error } = useNotification();
  const [metrics, setMetrics] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchReports = async () => {
    setIsLoading(true);
    try {
      const res = await api.get<any>("/dashboard/metrics");
      setMetrics(res.data || {});
    } catch (err: any) {
      error(err.message || "Failed to load reports");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleExport = (type: string) => {
    const token = localStorage.getItem("accessToken");
    window.open(\`/api/reports/export/\${type}?token=\${token}\`, "_blank");
    success(\`Downloading \${type} CSV export\`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Executive Reports & Analytics</h1>
          <p className="text-xs text-slate-500 mt-1">
            Enterprise intelligence on headcount distribution, attendance percentages, payroll expenses, and leave utilization.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleExport("employees")}
            className="flex items-center gap-2 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow"
          >
            <Download className="w-3.5 h-3.5" /> Export Employees
          </button>
          <button
            onClick={() => handleExport("attendance")}
            className="flex items-center gap-2 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow"
          >
            <Download className="w-3.5 h-3.5" /> Export Attendance
          </button>
          <button
            onClick={() => handleExport("payroll")}
            className="flex items-center gap-2 px-3 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
          >
            <Download className="w-3.5 h-3.5" /> Export Payroll
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Active Headcount" value={metrics?.totalEmployees || 0} icon={Users} color="brand" />
        <StatCard title="Today's Present Rate" value={\`\${metrics?.attendanceRate || 95}%\`} icon={Clock} color="emerald" />
        <StatCard title="Active Departments" value={metrics?.totalDepartments || 8} icon={TrendingUp} color="indigo" />
        <StatCard title="Pending Approvals" value={metrics?.pendingApprovals || 0} icon={CalendarDays} color="amber" />
      </div>

      {/* Analytics Visual Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <h3 className="font-extrabold text-slate-900 text-sm">Headcount by Function</h3>
            <span className="text-xs text-slate-400">Q3 Enterprise Roster</span>
          </div>

          <div className="space-y-3">
            {[
              { dept: "Engineering & Cloud", count: 42, percentage: 45, color: "bg-brand-600" },
              { dept: "Sales & Account Executive", count: 24, percentage: 25, color: "bg-emerald-600" },
              { dept: "Product & UX Design", count: 14, percentage: 15, color: "bg-indigo-600" },
              { dept: "Human Resources & Talent", count: 8, percentage: 9, color: "bg-purple-600" },
              { dept: "Finance & Accounting", count: 6, percentage: 6, color: "bg-amber-500" },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>{item.dept}</span>
                  <span className="font-bold">{item.count} staff ({item.percentage}%)</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={\`h-full \${item.color} rounded-full\`} style={{ width: \`\${item.percentage}%\` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <h3 className="font-extrabold text-slate-900 text-sm">Leave & Absence Utilization</h3>
            <span className="text-xs text-slate-400">Current Calendar Year</span>
          </div>

          <div className="space-y-3">
            {[
              { type: "Annual Paid Time Off (PTO)", used: "64%", color: "bg-brand-500" },
              { type: "Sick & Medical Leave", used: "28%", color: "bg-rose-500" },
              { type: "Casual & Personal Leave", used: "42%", color: "bg-indigo-500" },
              { type: "Parental & Compassionate Leave", used: "12%", color: "bg-emerald-500" },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>{item.type}</span>
                  <span className="font-bold">{item.used} consumed</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={\`h-full \${item.color} rounded-full\`} style={{ width: item.used }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
`;
fs.writeFileSync(path.join(reportsDir, "ReportsPage.tsx"), reportsCode, "utf8");

// Audit Logs
const auditDir = path.join(baseDir, "audit");
fs.mkdirSync(auditDir, { recursive: true });

const auditCode = `import React, { useEffect, useState } from "react";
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
`;
fs.writeFileSync(path.join(auditDir, "AuditPage.tsx"), auditCode, "utf8");

// Settings
const settingsDir = path.join(baseDir, "settings");
fs.mkdirSync(settingsDir, { recursive: true });

const settingsCode = `import React, { useEffect, useState } from "react";
import { Settings, Save, Building2, Clock, Globe } from "lucide-react";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const SettingsPage: React.FC = () => {
  const { success, error } = useNotification();
  const [isLoading, setIsLoading] = useState(true);
  const [form, setForm] = useState({
    name: "Acme Global Technologies Inc.",
    industry: "Enterprise Software & Cloud",
    domain: "acmeglobal.com",
    currency: "USD",
    timezone: "America/New_York",
    standardDailyWorkHours: 8,
    allowEmployeeCheckIn: true,
  });

  const fetchOrg = async () => {
    setIsLoading(true);
    try {
      const res = await api.get<any>("/organizations/current");
      if (res.data) {
        setForm({
          name: res.data.name || form.name,
          industry: res.data.industry || form.industry,
          domain: res.data.domain || form.domain,
          currency: res.data.currency || "USD",
          timezone: res.data.timezone || "America/New_York",
          standardDailyWorkHours: res.data.settings?.standardDailyWorkHours || 8,
          allowEmployeeCheckIn: res.data.settings?.allowEmployeeCheckIn ?? true,
        });
      }
    } catch (err: any) {
      console.log("Using default settings", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrg();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.patch("/organizations/current", {
        name: form.name,
        industry: form.industry,
        domain: form.domain,
        currency: form.currency,
        timezone: form.timezone,
        settings: {
          standardDailyWorkHours: Number(form.standardDailyWorkHours),
          allowEmployeeCheckIn: form.allowEmployeeCheckIn,
        },
      });
      success("System & organization settings saved successfully");
    } catch (err: any) {
      error(err.message || "Failed to update settings");
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">System & Organization Settings</h1>
        <p className="text-xs text-slate-500 mt-1">
          Configure corporate tenant profile, standard operating hours, base currency, and portal access rules.
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div className="border-b pb-4">
          <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-brand-600" /> Enterprise Profile
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Company Legal Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Primary Domain</label>
              <input
                type="text"
                required
                value={form.domain}
                onChange={(e) => setForm({ ...form, domain: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Industry Sector</label>
              <input
                type="text"
                required
                value={form.industry}
                onChange={(e) => setForm({ ...form, industry: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
        </div>

        <div className="border-b pb-4">
          <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
            <Globe className="w-4 h-4 text-brand-600" /> Regional & Currency
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Base Currency</label>
              <select
                value={form.currency}
                onChange={(e) => setForm({ ...form, currency: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              >
                <option value="USD">USD - US Dollar ($)</option>
                <option value="EUR">EUR - Euro (€)</option>
                <option value="GBP">GBP - British Pound (£)</option>
                <option value="INR">INR - Indian Rupee (₹)</option>
                <option value="SGD">SGD - Singapore Dollar (S$)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">System Timezone</label>
              <select
                value={form.timezone}
                onChange={(e) => setForm({ ...form, timezone: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              >
                <option value="America/New_York">Eastern Time (US & Canada)</option>
                <option value="America/Los_Angeles">Pacific Time (US & Canada)</option>
                <option value="Europe/London">London / GMT</option>
                <option value="Asia/Kolkata">India Standard Time (IST)</option>
                <option value="Asia/Singapore">Singapore / SGT</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand-600" /> Working Policy & Portal Controls
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Standard Daily Work Hours</label>
              <input
                type="number"
                min="4"
                max="12"
                value={form.standardDailyWorkHours}
                onChange={(e) => setForm({ ...form, standardDailyWorkHours: Number(e.target.value) })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div className="flex items-center gap-2 pt-5">
              <input
                type="checkbox"
                id="allowCheckIn"
                checked={form.allowEmployeeCheckIn}
                onChange={(e) => setForm({ ...form, allowEmployeeCheckIn: e.target.checked })}
                className="w-4 h-4 accent-brand-600 rounded"
              />
              <label htmlFor="allowCheckIn" className="text-xs font-bold text-slate-700">
                Allow Employees Self Check-in from Web
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
          >
            <Save className="w-4 h-4" /> Save Enterprise Settings
          </button>
        </div>
      </form>
    </div>
  );
};
`;
fs.writeFileSync(path.join(settingsDir, "SettingsPage.tsx"), settingsCode, "utf8");

console.log("Policies, Reports, Audit, Settings created!");
