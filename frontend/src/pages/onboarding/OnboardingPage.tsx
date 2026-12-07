import React, { useEffect, useState } from "react";
import { CheckCircle2, Circle, Plus } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const OnboardingPage: React.FC = () => {
  const { success, error } = useNotification();
  const [onboardings, setOnboardings] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [res, empRes] = await Promise.all([
        api.get<any>("/onboarding"),
        api.get<any>("/employees"),
      ]);
      setOnboardings(res.data || []);
      setEmployees(empRes.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load onboarding workflows");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleToggleTask = async (onboardingId: string, taskId: string, currentCompleted: boolean) => {
    try {
      await api.patch(`/onboarding/${onboardingId}/tasks/${taskId}`, {
        status: currentCompleted ? "PENDING" : "COMPLETED",
      });
      success("Task updated");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to update task");
    }
  };

  const handleInitiate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/onboarding/initiate", { employeeId: selectedEmployeeId });
      success("Onboarding workflow initiated successfully");
      setIsModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to initiate onboarding");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Employee Onboarding</h1>
          <p className="text-xs text-slate-500 mt-1">
            Track and complete onboarding checklists for new hires across IT, HR, and compliance.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Initiate Onboarding
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading onboarding workflows...</div>
      ) : onboardings.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
          No onboarding workflows active. Click "Initiate Onboarding" to start a new hire process.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {onboardings.map((ob) => {
            const tasks = (ob.tasks && ob.tasks.length > 0)
              ? ob.tasks
              : (ob.checklist || []).map((c: any) => ({ ...c, status: c.isCompleted ? "COMPLETED" : "PENDING" }));
            const completedCount = tasks.filter((t: any) => t.status === "COMPLETED" || t.isCompleted).length;
            const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

            return (
              <div key={ob._id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-sm">
                      {ob.employeeId?.firstName?.[0] || "E"}{ob.employeeId?.lastName?.[0] || "H"}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900">
                        {ob.employeeId ? `${ob.employeeId.firstName} ${ob.employeeId.lastName}` : "New Employee"}
                      </h3>
                      <div className="text-[11px] text-slate-500">{ob.employeeId?.email || "No email"}</div>
                    </div>
                  </div>
                  <Badge variant={progress === 100 ? "success" : progress > 0 ? "brand" : "neutral"}>
                    {progress}% Done
                  </Badge>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-slate-600">
                    <span>Checklist Progress</span>
                    <span>{completedCount} / {tasks.length} Completed</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-brand-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl p-2 bg-slate-50/50 space-y-1">
                  {tasks.map((task: any) => {
                    const isDone = task.status === "COMPLETED";
                    return (
                      <div
                        key={task._id}
                        onClick={() => handleToggleTask(ob._id, task._id, isDone)}
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-white cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                          )}
                          <span className={`text-xs ${isDone ? "line-through text-slate-400" : "font-semibold text-slate-700"}`}>
                            {task.title}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold">
                          {task.category || "General"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Initiate Onboarding Workflow">
        <form onSubmit={handleInitiate} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Select Employee</label>
            <select
              required
              value={selectedEmployeeId}
              onChange={(e) => setSelectedEmployeeId(e.target.value)}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            >
              <option value="">Select New Hire</option>
              {employees.map((emp) => (
                <option key={emp._id} value={emp._id}>
                  {emp.firstName} {emp.lastName} ({emp.employeeCode} - {emp.email})
                </option>
              ))}
            </select>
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
              Start Onboarding
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
