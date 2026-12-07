import React, { useEffect, useState } from "react";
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
      await api.put(`/performance/goals/${id}`, { progressPercentage: progress });
      success(`Goal updated to ${progress}%`);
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
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all ${
            activeTab === "goals"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          My Goals & OKRs (${goals.length})
        </button>
        <button
          onClick={() => setActiveTab("reviews")}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all ${
            activeTab === "reviews"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          360 Appraisals (${reviews.length})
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
                    {r.reviewerId ? `${r.reviewerId.firstName} ${r.reviewerId.lastName}` : "Manager"}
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
