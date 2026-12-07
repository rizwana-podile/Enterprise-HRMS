import React, { useEffect, useState } from "react";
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
      await api.post(`/payroll/cycles/${id}/approve`, {});
      success("Payroll cycle approved");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to approve payroll cycle");
    }
  };

  const handleProcessCycle = async (id: string) => {
    try {
      await api.post(`/payroll/cycles/${id}/process`, {});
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
        <StatCard title="Total Disbursed" value={`$${totalDisbursed.toLocaleString()}`} icon={DollarSign} color="emerald" />
        <StatCard title="Employees Processed" value={totalEmployeesPaid} icon={CheckCircle} color="indigo" />
        <StatCard title="Total Payslips" value={payslips.length} icon={FileText} color="amber" />
      </div>

      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab("cycles")}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all ${
            activeTab === "cycles"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Payroll Cycles (${cycles.length})
        </button>
        <button
          onClick={() => setActiveTab("payslips")}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all ${
            activeTab === "payslips"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Individual Payslips (${payslips.length})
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
                    {c.cycleName || `Month ${c.month}/${c.year}`}
                  </td>
                  <td className="p-3 text-slate-600">{c.totalEmployees || 0} employees</td>
                  <td className="p-3 text-slate-700 font-semibold">${(c.totalGrossPay || 0).toLocaleString()}</td>
                  <td className="p-3 text-rose-600 font-semibold">${(c.totalDeductions || 0).toLocaleString()}</td>
                  <td className="p-3 font-black text-emerald-700">${(c.totalNetPay || 0).toLocaleString()}</td>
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
                    {p.employeeId ? `${p.employeeId.firstName} ${p.employeeId.lastName}` : "Employee"}
                  </td>
                  <td className="p-3 text-slate-600">{p.month}/{p.year}</td>
                  <td className="p-3 text-slate-700">${(p.grossSalary || 0).toLocaleString()}</td>
                  <td className="p-3 text-rose-600">${(p.totalDeductions || 0).toLocaleString()}</td>
                  <td className="p-3 font-black text-emerald-700">${(p.netSalary || 0).toLocaleString()}</td>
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
                  ${(selectedPayslip.netSalary || 0).toLocaleString()}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="border border-slate-200 rounded-xl p-3 bg-white space-y-2">
                <h4 className="font-bold text-slate-800 text-xs border-b pb-1">Earnings</h4>
                <div className="flex justify-between text-slate-600">
                  <span>Basic Salary</span>
                  <span>${(selectedPayslip.basicSalary || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>HRA</span>
                  <span>${(selectedPayslip.hra || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Special Allowance</span>
                  <span>${(selectedPayslip.specialAllowance || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-slate-900 pt-2 border-t">
                  <span>Total Gross</span>
                  <span>${(selectedPayslip.grossSalary || 0).toLocaleString()}</span>
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl p-3 bg-white space-y-2">
                <h4 className="font-bold text-slate-800 text-xs border-b pb-1">Deductions</h4>
                <div className="flex justify-between text-slate-600">
                  <span>Provident Fund (PF)</span>
                  <span>${(selectedPayslip.providentFund || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Income Tax (TDS)</span>
                  <span>${(selectedPayslip.incomeTax || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-rose-600 pt-2 border-t">
                  <span>Total Deductions</span>
                  <span>${(selectedPayslip.totalDeductions || 0).toLocaleString()}</span>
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
