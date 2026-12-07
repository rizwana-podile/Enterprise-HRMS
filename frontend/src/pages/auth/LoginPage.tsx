import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import { useAuth } from "../../context/AuthContext.js";
import { useNotification } from "../../context/NotificationContext.js";
import { UserRole } from "../../types/index.js";

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("employee@acmeglobal.com");
  const [password, setPassword] = useState("Password123!");
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const { success, error } = useNotification();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(email, password);
      success("Logged in successfully!");
      navigate("/dashboard");
    } catch (err: any) {
      error(err.message || "Failed to log in");
    } finally {
      setIsLoading(false);
    }
  };

  const demoAccounts = [
    { role: "Super Admin", email: "superadmin@enterprisehrms.internal" },
    { role: "Org Admin", email: "orgadmin@acmeglobal.com" },
    { role: "HR Admin", email: "hradmin@acmeglobal.com" },
    { role: "HR Manager", email: "hrmanager@acmeglobal.com" },
    { role: "Dept Manager", email: "manager@acmeglobal.com" },
    { role: "Team Lead", email: "teamlead@acmeglobal.com" },
    { role: "Recruiter", email: "recruiter@acmeglobal.com" },
    { role: "Payroll Admin", email: "payroll@acmeglobal.com" },
    { role: "Finance Mgr", email: "finance@acmeglobal.com" },
    { role: "Employee (ESS)", email: "employee@acmeglobal.com" },
    { role: "Auditor", email: "auditor@acmeglobal.com" },
  ];

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center font-extrabold text-white text-2xl shadow-xl shadow-brand-500/30">
          HR
        </div>
        <h2 className="mt-4 text-3xl font-extrabold text-white tracking-tight">Enterprise HRMS</h2>
        <p className="mt-1 text-sm text-slate-400">Sign in to your enterprise organization portal</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white/95 backdrop-blur-md py-8 px-6 sm:px-10 shadow-2xl rounded-3xl border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Corporate Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 px-4 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <span>{isLoading ? "Authenticating..." : "Sign In to Portal"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Quick Demo Role Switcher:</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto custom-scrollbar p-1">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword("Password123!");
                  }}
                  className="text-left px-2.5 py-1.5 bg-slate-50 hover:bg-brand-50 hover:border-brand-300 border border-slate-200 rounded-lg text-[11px] transition-all"
                >
                  <div className="font-bold text-slate-800">{acc.role}</div>
                  <div className="text-[10px] text-slate-400 truncate">{acc.email}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
