import fs from "fs";
import path from "path";

const baseDir = "src/pages";

// Payroll Page
const payrollDir = path.join(baseDir, "payroll");
fs.mkdirSync(payrollDir, { recursive: true });

const payrollCode = `import React, { useEffect, useState } from "react";
import { CreditCard, DollarSign, Plus, CheckCircle, FileText, Download } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { StatCard } from "../../components/common/StatCard";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const PayrollPage: React.FC = () => {
  const { success, error } = useNotification();
  const [activeTab, setActiveTab] = useState<"cycles" | "payslips">("cycles");
  const [cycles, setCycles] = useState<any[]>([]);
  const [payslips, setPayslips] = useState<any[]>([]);
  const [selectedPayslip, setSelectedPayslip] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [isBatchModalOpen, setIsBatchModalOpen] = useState(false);
  const [batchForm, setBatchForm] = useState({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [cyclesRes, payslipsRes] = await Promise.all([
        api.get<any>("/payroll/cycles"),
        api.get<any>("/payroll/payslips"),
      ]);
      setCycles(cyclesRes.data || []);
      setPayslips(payslipsRes.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load payroll data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRunBatch = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/payroll/cycles/run-batch", {
        month: Number(batchForm.month),
        year: Number(batchForm.year),
      });
      success("Payroll batch calculated for all eligible employees");
      setIsBatchModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to run payroll batch");
    }
  };

  const handleApproveCycle = async (id: string) => {
    try {
      await api.post(\`/payroll/cycles/\${id}/approve\`, {});
      success("Payroll cycle approved");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to approve payroll cycle");
    }
  };

  const handleProcessCycle = async (id: string) => {
    try {
      await api.post(\`/payroll/cycles/\${id}/process\`, {});
      success("Payroll cycle processed and disbursed successfully");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to process payroll");
    }
  };

  const totalDisbursed = cycles.reduce((acc, c) => acc + (c.totalNetPay || 0), 0);
  const totalEmployeesPaid = cycles.reduce((acc, c) => acc + (c.totalEmployees || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Payroll Administration</h1>
          <p className="text-xs text-slate-500 mt-1">
            Batch calculate salary structures, approve payroll runs, and disburse payslips.
          </p>
        </div>
        <button
          onClick={() => setIsBatchModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Run Payroll Batch
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Payroll Cycles" value={cycles.length} icon={CreditCard} color="brand" />
        <StatCard title="Total Disbursed" value={\`\$\${totalDisbursed.toLocaleString()}\`} icon={DollarSign} color="emerald" />
        <StatCard title="Employees Processed" value={totalEmployeesPaid} icon={CheckCircle} color="indigo" />
        <StatCard title="Total Payslips" value={payslips.length} icon={FileText} color="amber" />
      </div>

      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab("cycles")}
          className={\`px-5 py-3 text-xs font-bold border-b-2 transition-all \${
            activeTab === "cycles"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }\`}
        >
          Payroll Cycles (\${cycles.length})
        </button>
        <button
          onClick={() => setActiveTab("payslips")}
          className={\`px-5 py-3 text-xs font-bold border-b-2 transition-all \${
            activeTab === "payslips"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }\`}
        >
          Individual Payslips (\${payslips.length})
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading payroll information...</div>
      ) : activeTab === "cycles" ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Period</th>
                <th className="p-3">Employees</th>
                <th className="p-3">Gross Pay</th>
                <th className="p-3">Deductions</th>
                <th className="p-3">Net Pay</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {cycles.map((c) => (
                <tr key={c._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-extrabold text-slate-900">
                    {c.cycleName || \`Month \${c.month}/\${c.year}\`}
                  </td>
                  <td className="p-3 text-slate-600">{c.totalEmployees || 0} employees</td>
                  <td className="p-3 text-slate-700 font-semibold">\${(c.totalGrossPay || 0).toLocaleString()}</td>
                  <td className="p-3 text-rose-600 font-semibold">\${(c.totalDeductions || 0).toLocaleString()}</td>
                  <td className="p-3 font-black text-emerald-700">\${(c.totalNetPay || 0).toLocaleString()}</td>
                  <td className="p-3">
                    <Badge variant={c.status === "PROCESSED" ? "success" : c.status === "APPROVED" ? "brand" : "warning"}>
                      {c.status}
                    </Badge>
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {c.status === "DRAFT" && (
                        <button
                          onClick={() => handleApproveCycle(c._id)}
                          className="px-2.5 py-1 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-[11px] font-bold shadow"
                        >
                          Approve
                        </button>
                      )}
                      {c.status === "APPROVED" && (
                        <button
                          onClick={() => handleProcessCycle(c._id)}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold shadow"
                        >
                          Disburse
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {cycles.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">No payroll cycles run yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Payslip #</th>
                <th className="p-3">Employee</th>
                <th className="p-3">Period</th>
                <th className="p-3">Gross</th>
                <th className="p-3">Deductions</th>
                <th className="p-3">Net Pay</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {payslips.map((p) => (
                <tr key={p._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-bold text-slate-900">{p.payslipNumber || p._id.slice(-6)}</td>
                  <td className="p-3 font-semibold text-slate-800">
                    {p.employeeId ? \`\${p.employeeId.firstName} \${p.employeeId.lastName}\` : "Employee"}
                  </td>
                  <td className="p-3 text-slate-600">{p.month}/{p.year}</td>
                  <td className="p-3 text-slate-700">\${(p.grossSalary || 0).toLocaleString()}</td>
                  <td className="p-3 text-rose-600">\${(p.totalDeductions || 0).toLocaleString()}</td>
                  <td className="p-3 font-black text-emerald-700">\${(p.netSalary || 0).toLocaleString()}</td>
                  <td className="p-3">
                    <Badge variant={p.paymentStatus === "PAID" ? "success" : "warning"}>{p.paymentStatus}</Badge>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => setSelectedPayslip(p)}
                      className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-bold"
                    >
                      View Breakdown
                    </button>
                  </td>
                </tr>
              ))}
              {payslips.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-400">No payslips generated.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Batch Modal */}
      <Modal isOpen={isBatchModalOpen} onClose={() => setIsBatchModalOpen(false)} title="Calculate Payroll Batch">
        <form onSubmit={handleRunBatch} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Month (1 - 12)</label>
              <input
                type="number"
                min="1"
                max="12"
                required
                value={batchForm.month}
                onChange={(e) => setBatchForm({ ...batchForm, month: Number(e.target.value) })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Year</label>
              <input
                type="number"
                min="2020"
                max="2030"
                required
                value={batchForm.year}
                onChange={(e) => setBatchForm({ ...batchForm, year: Number(e.target.value) })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <p className="text-[11px] text-slate-500">
            This will calculate gross salary, standard allowances (HRA, Special), PF deductions, income tax, and net payable for all active employees based on attendance and leave records.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsBatchModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Run Batch Calculation
            </button>
          </div>
        </form>
      </Modal>

      {/* Payslip View Modal */}
      {selectedPayslip && (
        <Modal isOpen={!!selectedPayslip} onClose={() => setSelectedPayslip(null)} title="Payslip Breakdown">
          <div className="space-y-4 text-xs">
            <div className="bg-slate-50 p-4 rounded-xl flex justify-between items-center border border-slate-200">
              <div>
                <div className="font-extrabold text-sm text-slate-900">
                  {selectedPayslip.employeeId?.firstName} {selectedPayslip.employeeId?.lastName}
                </div>
                <div className="text-[11px] text-slate-500">Payslip #{selectedPayslip.payslipNumber}</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-slate-400">Net Disbursed</div>
                <div className="text-lg font-black text-emerald-600">
                  \${(selectedPayslip.netSalary || 0).toLocaleString()}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="border border-slate-200 rounded-xl p-3 bg-white space-y-2">
                <h4 className="font-bold text-slate-800 text-xs border-b pb-1">Earnings</h4>
                <div className="flex justify-between text-slate-600">
                  <span>Basic Salary</span>
                  <span>\${(selectedPayslip.basicSalary || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>HRA</span>
                  <span>\${(selectedPayslip.hra || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Special Allowance</span>
                  <span>\${(selectedPayslip.specialAllowance || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-slate-900 pt-2 border-t">
                  <span>Total Gross</span>
                  <span>\${(selectedPayslip.grossSalary || 0).toLocaleString()}</span>
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl p-3 bg-white space-y-2">
                <h4 className="font-bold text-slate-800 text-xs border-b pb-1">Deductions</h4>
                <div className="flex justify-between text-slate-600">
                  <span>Provident Fund (PF)</span>
                  <span>\${(selectedPayslip.providentFund || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Income Tax (TDS)</span>
                  <span>\${(selectedPayslip.incomeTax || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-rose-600 pt-2 border-t">
                  <span>Total Deductions</span>
                  <span>\${(selectedPayslip.totalDeductions || 0).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedPayslip(null)}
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
fs.writeFileSync(path.join(payrollDir, "PayrollPage.tsx"), payrollCode, "utf8");

// My Payslips Page
const myPayslipsCode = `import React, { useEffect, useState } from "react";
import { CreditCard, Download, FileText, CheckCircle } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const MyPayslipsPage: React.FC = () => {
  const { error } = useNotification();
  const [payslips, setPayslips] = useState<any[]>([]);
  const [selectedPayslip, setSelectedPayslip] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPayslips = async () => {
    setIsLoading(true);
    try {
      const res = await api.get<any>("/payroll/payslips/my");
      setPayslips(res.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load your payslips");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPayslips();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">My Salary Payslips</h1>
        <p className="text-xs text-slate-500 mt-1">
          Access and print your monthly salary payment statements and itemized earnings/deductions breakdown.
        </p>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading payslip records...</div>
      ) : payslips.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
          No payslips issued yet for your profile.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {payslips.map((p) => (
            <div key={p._id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400">{p.payslipNumber}</span>
                  <h3 className="font-black text-slate-900 text-lg">Month {p.month}, {p.year}</h3>
                </div>
                <Badge variant={p.paymentStatus === "PAID" ? "success" : "warning"}>{p.paymentStatus}</Badge>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl space-y-1 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Gross Salary:</span>
                  <span className="font-semibold">\${(p.grossSalary || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-rose-600">
                  <span>Deductions:</span>
                  <span className="font-semibold">\${(p.totalDeductions || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-900 font-extrabold pt-1 border-t">
                  <span>Net Disbursed:</span>
                  <span className="text-emerald-600 text-sm">\${(p.netSalary || 0).toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => setSelectedPayslip(p)}
                className="w-full py-2 bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
              >
                <FileText className="w-4 h-4" /> View Full Payslip
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedPayslip && (
        <Modal isOpen={!!selectedPayslip} onClose={() => setSelectedPayslip(null)} title="Salary Slip">
          <div className="space-y-4 text-xs">
            <div className="border-b pb-4 text-center">
              <h2 className="text-base font-black text-slate-900">ACME GLOBAL ENTERPRISE INC.</h2>
              <p className="text-[11px] text-slate-500">Pay Statement for Month {selectedPayslip.month}/{selectedPayslip.year}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] text-slate-400 block">Payslip Ref</span>
                <span className="font-bold text-slate-800">{selectedPayslip.payslipNumber}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block">Payment Date</span>
                <span className="font-bold text-slate-800">{new Date(selectedPayslip.paymentDate).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 font-bold text-slate-700 border-b">
                  <tr>
                    <th className="p-2.5 text-left">Earnings</th>
                    <th className="p-2.5 text-right">Amount</th>
                    <th className="p-2.5 text-left">Deductions</th>
                    <th className="p-2.5 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-2.5">Basic Salary</td>
                    <td className="p-2.5 text-right">\${(selectedPayslip.basicSalary || 0).toLocaleString()}</td>
                    <td className="p-2.5">Provident Fund (PF)</td>
                    <td className="p-2.5 text-right text-rose-600">\${(selectedPayslip.providentFund || 0).toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5">HRA</td>
                    <td className="p-2.5 text-right">\${(selectedPayslip.hra || 0).toLocaleString()}</td>
                    <td className="p-2.5">Income Tax (TDS)</td>
                    <td className="p-2.5 text-right text-rose-600">\${(selectedPayslip.incomeTax || 0).toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5">Special Allowance</td>
                    <td className="p-2.5 text-right">\${(selectedPayslip.specialAllowance || 0).toLocaleString()}</td>
                    <td className="p-2.5">--</td>
                    <td className="p-2.5 text-right">--</td>
                  </tr>
                </tbody>
                <tfoot className="bg-slate-50 font-black text-slate-900 border-t">
                  <tr>
                    <td className="p-2.5">Total Gross</td>
                    <td className="p-2.5 text-right">\${(selectedPayslip.grossSalary || 0).toLocaleString()}</td>
                    <td className="p-2.5">Total Deductions</td>
                    <td className="p-2.5 text-right text-rose-600">\${(selectedPayslip.totalDeductions || 0).toLocaleString()}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl flex justify-between items-center">
              <span className="font-extrabold text-emerald-900">Net Salary Payable</span>
              <span className="font-black text-base text-emerald-700">\${(selectedPayslip.netSalary || 0).toLocaleString()}</span>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Print / Save
              </button>
              <button
                onClick={() => setSelectedPayslip(null)}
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
fs.writeFileSync(path.join(payrollDir, "MyPayslipsPage.tsx"), myPayslipsCode, "utf8");

// Performance Page
const perfDir = path.join(baseDir, "performance");
fs.mkdirSync(perfDir, { recursive: true });

const perfCode = `import React, { useEffect, useState } from "react";
import { Award, Target, Plus, CheckCircle2, Star } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const PerformancePage: React.FC = () => {
  const { success, error } = useNotification();
  const [activeTab, setActiveTab] = useState<"goals" | "reviews">("goals");
  const [goals, setGoals] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [goalForm, setGoalForm] = useState({
    title: "",
    description: "",
    category: "Productivity",
    weightage: 20,
    targetDate: new Date().toISOString().slice(0, 10),
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [goalsRes, revRes] = await Promise.all([
        api.get<any>("/performance/goals"),
        api.get<any>("/performance/reviews"),
      ]);
      setGoals(goalsRes.data || []);
      setReviews(revRes.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load performance metrics");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/performance/goals", {
        ...goalForm,
        weightage: Number(goalForm.weightage),
      });
      success("Goal added successfully");
      setIsGoalModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to create goal");
    }
  };

  const handleUpdateProgress = async (id: string, progress: number) => {
    try {
      await api.put(\`/performance/goals/\${id}\`, { progressPercentage: progress });
      success(\`Goal updated to \${progress}%\`);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to update progress");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Performance & OKRs</h1>
          <p className="text-xs text-slate-500 mt-1">
            Track individual objectives, key results, self-evaluations, and manager 360 appraisals.
          </p>
        </div>
        <button
          onClick={() => setIsGoalModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Add Goal / OKR
        </button>
      </div>

      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab("goals")}
          className={\`px-5 py-3 text-xs font-bold border-b-2 transition-all \${
            activeTab === "goals"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }\`}
        >
          My Goals & OKRs (\${goals.length})
        </button>
        <button
          onClick={() => setActiveTab("reviews")}
          className={\`px-5 py-3 text-xs font-bold border-b-2 transition-all \${
            activeTab === "reviews"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }\`}
        >
          360 Appraisals (\${reviews.length})
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading performance data...</div>
      ) : activeTab === "goals" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {goals.map((g) => (
            <div key={g._id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{g.category}</span>
                  <h3 className="font-black text-slate-900 text-sm">{g.title}</h3>
                </div>
                <Badge variant={g.status === "COMPLETED" ? "success" : "brand"}>{g.status || "IN_PROGRESS"}</Badge>
              </div>

              <p className="text-xs text-slate-600">{g.description || "No description provided."}</p>

              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>Current Progress</span>
                  <span>{g.progressPercentage || 0}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={g.progressPercentage || 0}
                  onChange={(e) => handleUpdateProgress(g._id, Number(e.target.value))}
                  className="w-full accent-brand-600 cursor-pointer"
                />
              </div>

              <div className="flex justify-between items-center text-[11px] text-slate-400 pt-2 border-t">
                <span>Weightage: {g.weightage || 0}%</span>
                <span>Due: {new Date(g.targetDate).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
          {goals.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-400">
              No performance goals assigned. Create your first goal to begin tracking!
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Review Cycle</th>
                <th className="p-3">Reviewer</th>
                <th className="p-3">Self Rating</th>
                <th className="p-3">Manager Rating</th>
                <th className="p-3">Overall Score</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reviews.map((r) => (
                <tr key={r._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-semibold text-slate-900">{r.cycleId?.name || "Annual Cycle"}</td>
                  <td className="p-3 text-slate-600">
                    {r.reviewerId ? \`\${r.reviewerId.firstName} \${r.reviewerId.lastName}\` : "Manager"}
                  </td>
                  <td className="p-3 font-bold text-slate-700">{r.selfRating || 4.5} / 5.0</td>
                  <td className="p-3 font-bold text-slate-700">{r.managerRating || 4.8} / 5.0</td>
                  <td className="p-3 font-black text-brand-600">{r.finalScore || 4.7} / 5.0</td>
                  <td className="p-3">
                    <Badge variant={r.status === "COMPLETED" ? "success" : "brand"}>{r.status}</Badge>
                  </td>
                </tr>
              ))}
              {reviews.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">No appraisal reviews found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Goal Modal */}
      <Modal isOpen={isGoalModalOpen} onClose={() => setIsGoalModalOpen(false)} title="Add Objective / OKR">
        <form onSubmit={handleCreateGoal} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Goal Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Lead migration to microfrontends"
              value={goalForm.title}
              onChange={(e) => setGoalForm({ ...goalForm, title: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <select
                value={goalForm.category}
                onChange={(e) => setGoalForm({ ...goalForm, category: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              >
                <option value="Productivity">Productivity</option>
                <option value="Leadership">Leadership</option>
                <option value="Quality">Quality & Testing</option>
                <option value="Learning">Learning & Development</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Weightage (%)</label>
              <input
                type="number"
                min="5"
                max="100"
                value={goalForm.weightage}
                onChange={(e) => setGoalForm({ ...goalForm, weightage: Number(e.target.value) })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Target Completion Date</label>
            <input
              type="date"
              required
              value={goalForm.targetDate}
              onChange={(e) => setGoalForm({ ...goalForm, targetDate: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description & Deliverables</label>
            <textarea
              rows={3}
              placeholder="Outline specific deliverables and key metrics..."
              value={goalForm.description}
              onChange={(e) => setGoalForm({ ...goalForm, description: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsGoalModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Save Goal
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
`;
fs.writeFileSync(path.join(perfDir, "PerformancePage.tsx"), perfCode, "utf8");

// Training Page
const trainingDir = path.join(baseDir, "training");
fs.mkdirSync(trainingDir, { recursive: true });

const trainingCode = `import React, { useEffect, useState } from "react";
import { GraduationCap, BookOpen, Plus, CheckCircle, Clock } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const TrainingPage: React.FC = () => {
  const { success, error } = useNotification();
  const [courses, setCourses] = useState<any[]>([]);
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [courseForm, setCourseForm] = useState({
    title: "",
    category: "Engineering",
    instructor: "",
    durationHours: 12,
    description: "",
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [coursesRes, enrollRes] = await Promise.all([
        api.get<any>("/training/courses"),
        api.get<any>("/training/enrollments"),
      ]);
      setCourses(coursesRes.data || []);
      setEnrollments(enrollRes.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load courses");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/training/courses", {
        ...courseForm,
        durationHours: Number(courseForm.durationHours),
      });
      success("Training course created successfully");
      setIsCourseModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to create course");
    }
  };

  const handleEnroll = async (courseId: string) => {
    try {
      await api.post("/training/enrollments", { courseId });
      success("Enrolled in training course");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to enroll");
    }
  };

  const handleCompleteEnrollment = async (id: string) => {
    try {
      await api.patch(\`/training/enrollments/\${id}\`, { status: "COMPLETED", progressPercentage: 100 });
      success("Course marked as completed!");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to update enrollment");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Training & Learning Development</h1>
          <p className="text-xs text-slate-500 mt-1">
            Browse enterprise training catalog, self-enroll, and track compliance certifications.
          </p>
        </div>
        <button
          onClick={() => setIsCourseModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Add Training Course
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading courses catalog...</div>
      ) : (
        <div className="space-y-8">
          {/* Courses Catalog */}
          <div>
            <h2 className="text-base font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-brand-600" /> Available Courses
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {courses.map((c) => (
                <div key={c._id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{c.category}</span>
                      <h3 className="font-extrabold text-slate-900 text-sm">{c.title}</h3>
                    </div>
                    <Badge variant="brand">{c.durationHours} hrs</Badge>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2">{c.description || "Course materials & training modules."}</p>
                  <div className="flex items-center justify-between pt-2 border-t text-xs">
                    <span className="text-slate-500">Instructor: {c.instructor || "Staff"}</span>
                    <button
                      onClick={() => handleEnroll(c._id)}
                      className="px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-bold shadow"
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              ))}
              {courses.length === 0 && (
                <div className="col-span-full py-10 text-center text-slate-400">No courses published yet.</div>
              )}
            </div>
          </div>

          {/* Enrollments Tracker */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">Course Enrollments</span>
              <span className="text-[11px] text-slate-400">{enrollments.length} Total</span>
            </div>
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3">Course</th>
                  <th className="p-3">Employee</th>
                  <th className="p-3">Enrollment Date</th>
                  <th className="p-3">Progress</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {enrollments.map((e) => (
                  <tr key={e._id} className="hover:bg-slate-50/60">
                    <td className="p-3 font-semibold text-slate-900">{e.courseId?.title || "Training"}</td>
                    <td className="p-3 text-slate-600">
                      {e.employeeId ? \`\${e.employeeId.firstName} \${e.employeeId.lastName}\` : "Self"}
                    </td>
                    <td className="p-3 text-slate-600">{new Date(e.enrolledAt || e.createdAt).toLocaleDateString()}</td>
                    <td className="p-3 font-bold text-slate-800">{e.progressPercentage || 0}%</td>
                    <td className="p-3">
                      <Badge variant={e.status === "COMPLETED" ? "success" : "brand"}>{e.status}</Badge>
                    </td>
                    <td className="p-3 text-right">
                      {e.status !== "COMPLETED" && (
                        <button
                          onClick={() => handleCompleteEnrollment(e._id)}
                          className="px-2.5 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded text-[11px] font-bold"
                        >
                          Mark Complete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {enrollments.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-400">No active enrollments.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={isCourseModalOpen} onClose={() => setIsCourseModalOpen(false)} title="Create Training Course">
        <form onSubmit={handleCreateCourse} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Course Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Enterprise Cyber Security Awareness"
              value={courseForm.title}
              onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <input
                type="text"
                value={courseForm.category}
                onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Duration (Hours)</label>
              <input
                type="number"
                min="1"
                value={courseForm.durationHours}
                onChange={(e) => setCourseForm({ ...courseForm, durationHours: Number(e.target.value) })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Instructor / Lead</label>
            <input
              type="text"
              placeholder="e.g. Dr. Alex Vance"
              value={courseForm.instructor}
              onChange={(e) => setCourseForm({ ...courseForm, instructor: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
            <textarea
              rows={3}
              placeholder="Course outline and syllabus..."
              value={courseForm.description}
              onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsCourseModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Publish Course
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
`;
fs.writeFileSync(path.join(trainingDir, "TrainingPage.tsx"), trainingCode, "utf8");

// Assets Page
const assetsDir = path.join(baseDir, "assets");
fs.mkdirSync(assetsDir, { recursive: true });

const assetsCode = `import React, { useEffect, useState } from "react";
import { Laptop, Plus, UserCheck, RotateCcw } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { StatCard } from "../../components/common/StatCard";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const AssetsPage: React.FC = () => {
  const { success, error } = useNotification();
  const [assets, setAssets] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);

  const [assetForm, setAssetForm] = useState({
    name: "MacBook Pro 16",
    category: "Laptops",
    brand: "Apple",
    modelName: "M3 Max 36GB",
    serialNumber: "SN-" + Math.floor(Math.random() * 899999 + 100000),
  });

  const [assignForm, setAssignForm] = useState({
    employeeId: "",
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [assetsRes, empRes] = await Promise.all([
        api.get<any>("/assets"),
        api.get<any>("/employees"),
      ]);
      setAssets(assetsRes.data || []);
      setEmployees(empRes.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load assets");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/assets", assetForm);
      success("Asset registered in inventory");
      setIsAssetModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to register asset");
    }
  };

  const handleAssignAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssetId) return;
    try {
      await api.post(\`/assets/\${selectedAssetId}/assign\`, { employeeId: assignForm.employeeId });
      success("Asset assigned to employee");
      setIsAssignModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to assign asset");
    }
  };

  const handleReturnAsset = async (assetId: string) => {
    try {
      await api.post(\`/assets/\${assetId}/return\`, {});
      success("Asset marked as returned to inventory");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to return asset");
    }
  };

  const totalAssigned = assets.filter((a) => a.status === "ASSIGNED").length;
  const totalAvailable = assets.filter((a) => a.status === "AVAILABLE").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">IT & Physical Asset Management</h1>
          <p className="text-xs text-slate-500 mt-1">
            Track enterprise hardware inventory, equipment allocation, and returns.
          </p>
        </div>
        <button
          onClick={() => setIsAssetModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Add New Asset
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Hardware Inventory" value={assets.length} icon={Laptop} color="brand" />
        <StatCard title="Assigned / In Use" value={totalAssigned} icon={UserCheck} color="emerald" />
        <StatCard title="Available in Stock" value={totalAvailable} icon={RotateCcw} color="indigo" />
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading asset inventory...</div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Asset Code</th>
                <th className="p-3">Item Name</th>
                <th className="p-3">Category</th>
                <th className="p-3">Brand & Model</th>
                <th className="p-3">Serial No</th>
                <th className="p-3">Current Holder</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {assets.map((a) => (
                <tr key={a._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-bold text-brand-600">{a.assetCode}</td>
                  <td className="p-3 font-semibold text-slate-900">{a.name}</td>
                  <td className="p-3 text-slate-600">{a.category}</td>
                  <td className="p-3 text-slate-600">{a.brand} {a.modelName}</td>
                  <td className="p-3 text-slate-500 font-mono text-[11px]">{a.serialNumber}</td>
                  <td className="p-3 text-slate-700">
                    {a.currentEmployeeId ? \`\${a.currentEmployeeId.firstName} \${a.currentEmployeeId.lastName}\` : "--"}
                  </td>
                  <td className="p-3">
                    <Badge variant={a.status === "AVAILABLE" ? "success" : a.status === "ASSIGNED" ? "brand" : "warning"}>
                      {a.status}
                    </Badge>
                  </td>
                  <td className="p-3 text-right">
                    {a.status === "AVAILABLE" ? (
                      <button
                        onClick={() => {
                          setSelectedAssetId(a._id);
                          setIsAssignModalOpen(true);
                        }}
                        className="px-2.5 py-1 bg-brand-600 hover:bg-brand-700 text-white rounded text-[11px] font-bold shadow"
                      >
                        Assign
                      </button>
                    ) : (
                      <button
                        onClick={() => handleReturnAsset(a._id)}
                        className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-bold"
                      >
                        Return
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {assets.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-400">No assets in inventory.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Asset Modal */}
      <Modal isOpen={isAssetModalOpen} onClose={() => setIsAssetModalOpen(false)} title="Register Asset">
        <form onSubmit={handleCreateAsset} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Asset Name</label>
            <input
              type="text"
              required
              value={assetForm.name}
              onChange={(e) => setAssetForm({ ...assetForm, name: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <select
                value={assetForm.category}
                onChange={(e) => setAssetForm({ ...assetForm, category: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              >
                <option value="Laptops">Laptops</option>
                <option value="Monitors">Monitors</option>
                <option value="Mobile Devices">Mobile Devices</option>
                <option value="Office Furniture">Office Furniture</option>
                <option value="Networking">Networking</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Brand</label>
              <input
                type="text"
                required
                value={assetForm.brand}
                onChange={(e) => setAssetForm({ ...assetForm, brand: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Model Name</label>
              <input
                type="text"
                required
                value={assetForm.modelName}
                onChange={(e) => setAssetForm({ ...assetForm, modelName: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Serial Number</label>
              <input
                type="text"
                required
                value={assetForm.serialNumber}
                onChange={(e) => setAssetForm({ ...assetForm, serialNumber: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAssetModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Register Asset
            </button>
          </div>
        </form>
      </Modal>

      {/* Assign Modal */}
      <Modal isOpen={isAssignModalOpen} onClose={() => setIsAssignModalOpen(false)} title="Assign Asset to Employee">
        <form onSubmit={handleAssignAsset} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Employee</label>
            <select
              required
              value={assignForm.employeeId}
              onChange={(e) => setAssignForm({ ...assignForm, employeeId: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            >
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp._id} value={emp._id}>
                  {emp.firstName} {emp.lastName} ({emp.employeeCode})
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAssignModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Confirm Assignment
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
`;
fs.writeFileSync(path.join(assetsDir, "AssetsPage.tsx"), assetsCode, "utf8");

console.log("Payroll, MyPayslips, Performance, Training, Assets created!");
