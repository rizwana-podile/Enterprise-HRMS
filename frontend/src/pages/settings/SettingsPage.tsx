import React, { useEffect, useState } from "react";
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
