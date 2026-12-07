import React, { useEffect, useState } from "react";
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
                  <span className="font-semibold">${(p.grossSalary || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-rose-600">
                  <span>Deductions:</span>
                  <span className="font-semibold">${(p.totalDeductions || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-900 font-extrabold pt-1 border-t">
                  <span>Net Disbursed:</span>
                  <span className="text-emerald-600 text-sm">${(p.netSalary || 0).toLocaleString()}</span>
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
                    <td className="p-2.5 text-right">${(selectedPayslip.basicSalary || 0).toLocaleString()}</td>
                    <td className="p-2.5">Provident Fund (PF)</td>
                    <td className="p-2.5 text-right text-rose-600">${(selectedPayslip.providentFund || 0).toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5">HRA</td>
                    <td className="p-2.5 text-right">${(selectedPayslip.hra || 0).toLocaleString()}</td>
                    <td className="p-2.5">Income Tax (TDS)</td>
                    <td className="p-2.5 text-right text-rose-600">${(selectedPayslip.incomeTax || 0).toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5">Special Allowance</td>
                    <td className="p-2.5 text-right">${(selectedPayslip.specialAllowance || 0).toLocaleString()}</td>
                    <td className="p-2.5">--</td>
                    <td className="p-2.5 text-right">--</td>
                  </tr>
                </tbody>
                <tfoot className="bg-slate-50 font-black text-slate-900 border-t">
                  <tr>
                    <td className="p-2.5">Total Gross</td>
                    <td className="p-2.5 text-right">${(selectedPayslip.grossSalary || 0).toLocaleString()}</td>
                    <td className="p-2.5">Total Deductions</td>
                    <td className="p-2.5 text-right text-rose-600">${(selectedPayslip.totalDeductions || 0).toLocaleString()}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl flex justify-between items-center">
              <span className="font-extrabold text-emerald-900">Net Salary Payable</span>
              <span className="font-black text-base text-emerald-700">${(selectedPayslip.netSalary || 0).toLocaleString()}</span>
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
