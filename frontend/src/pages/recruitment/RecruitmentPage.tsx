import React, { useEffect, useState } from "react";
import { Briefcase, Users, Plus, Calendar, Award } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

const STAGES = [
  "APPLIED",
  "SCREENING",
  "SHORTLISTED",
  "TECH_INTERVIEW_1",
  "TECH_INTERVIEW_2",
  "HR_INTERVIEW",
  "OFFER_EXTENDED",
  "HIRED",
  "REJECTED",
];

export const RecruitmentPage: React.FC = () => {
  const { success, error } = useNotification();
  const [activeTab, setActiveTab] = useState<"jobs" | "pipeline" | "interviews">("pipeline");
  const [jobs, setJobs] = useState<any[]>([]);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [interviews, setInterviews] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [isCandidateModalOpen, setIsCandidateModalOpen] = useState(false);
  const [isInterviewModalOpen, setIsInterviewModalOpen] = useState(false);

  const [jobForm, setJobForm] = useState({
    title: "",
    openingsCount: 1,
    minSalary: 60000,
    maxSalary: 120000,
    description: "",
    skillsRequired: "React, TypeScript, Node.js",
  });

  const [candidateForm, setCandidateForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    experienceYears: 3,
    skills: "React, JavaScript, CSS",
    jobRequisitionId: "",
  });

  const [interviewForm, setInterviewForm] = useState({
    candidateId: "",
    roundName: "Technical Round 1",
    scheduledAt: "",
    meetingLink: "https://meet.google.com/enterprise-hrms-interview",
    notes: "",
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [jobsRes, candRes, intRes] = await Promise.all([
        api.get<any>("/recruitment/jobs"),
        api.get<any>("/recruitment/candidates"),
        api.get<any>("/recruitment/interviews"),
      ]);
      setJobs(jobsRes.data || []);
      setCandidates(candRes.data || []);
      setInterviews(intRes.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load recruitment data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/recruitment/jobs", {
        ...jobForm,
        openingsCount: Number(jobForm.openingsCount),
        minSalary: Number(jobForm.minSalary),
        maxSalary: Number(jobForm.maxSalary),
        skillsRequired: jobForm.skillsRequired.split(",").map((s) => s.trim()),
      });
      success("Job requisition created successfully");
      setIsJobModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to create job requisition");
    }
  };

  const handleCreateCandidate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/recruitment/candidates", {
        ...candidateForm,
        experienceYears: Number(candidateForm.experienceYears),
        skills: candidateForm.skills.split(",").map((s) => s.trim()),
      });
      success("Candidate registered successfully");
      setIsCandidateModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to add candidate");
    }
  };

  const handleStageChange = async (candidateId: string, newStage: string) => {
    try {
      await api.patch(`/recruitment/candidates/${candidateId}/stage`, { stage: newStage });
      success(`Candidate stage updated to ${newStage}`);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to update candidate stage");
    }
  };

  const handleHireCandidate = async (candidateId: string) => {
    try {
      await api.post(`/recruitment/candidates/${candidateId}/hire`, {});
      success("Candidate hired! Employee record created.");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to hire candidate");
    }
  };

  const handleScheduleInterview = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/recruitment/interviews", interviewForm);
      success("Interview scheduled successfully");
      setIsInterviewModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to schedule interview");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Recruitment & ATS</h1>
          <p className="text-xs text-slate-500 mt-1">Manage job openings, candidate pipeline, interviews, and hiring.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsJobModalOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
          >
            <Plus className="w-4 h-4" /> Post Requisition
          </button>
          <button
            onClick={() => setIsCandidateModalOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow transition-all"
          >
            <Users className="w-4 h-4" /> Add Candidate
          </button>
        </div>
      </div>

      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab("pipeline")}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all ${
            activeTab === "pipeline"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Candidate Pipeline (${candidates.length})
        </button>
        <button
          onClick={() => setActiveTab("jobs")}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all ${
            activeTab === "jobs"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Job Openings (${jobs.length})
        </button>
        <button
          onClick={() => setActiveTab("interviews")}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all ${
            activeTab === "interviews"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Interviews (${interviews.length})
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading recruitment data...</div>
      ) : activeTab === "pipeline" ? (
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-[1400px]">
            {STAGES.map((stage) => {
              const stageCandidates = candidates.filter((c) => c.stage === stage);
              return (
                <div key={stage} className="w-64 shrink-0 bg-slate-100 rounded-2xl p-3 flex flex-col max-h-[75vh]">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200">
                    <span className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider truncate">
                      {stage.replace(/_/g, " ")}
                    </span>
                    <span className="w-5 h-5 rounded-full bg-white text-slate-700 text-[10px] font-black flex items-center justify-center shadow-sm">
                      {stageCandidates.length}
                    </span>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                    {stageCandidates.map((c) => (
                      <div key={c._id} className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-bold text-xs text-slate-900">{c.firstName} {c.lastName}</div>
                            <div className="text-[10px] text-slate-400">{c.email}</div>
                          </div>
                          <Badge variant="brand">{c.candidateCode}</Badge>
                        </div>

                        <div className="text-[11px] text-slate-600 flex items-center gap-1">
                          <Briefcase className="w-3 h-3 text-slate-400" />
                          <span>{c.experienceYears} yrs exp</span>
                        </div>

                        {c.skills && c.skills.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {c.skills.slice(0, 3).map((s: string, idx: number) => (
                              <span key={idx} className="text-[9px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600 font-medium">
                                {s}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-1">
                          <select
                            value={c.stage}
                            onChange={(e) => handleStageChange(c._id, e.target.value)}
                            className="text-[10px] bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 font-semibold text-slate-700"
                          >
                            {STAGES.map((s) => (
                              <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
                            ))}
                          </select>

                          {c.stage === "OFFER_EXTENDED" && (
                            <button
                              onClick={() => handleHireCandidate(c._id)}
                              className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[10px] font-bold shadow"
                            >
                              Hire
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                    {stageCandidates.length === 0 && (
                      <div className="text-center py-6 text-[11px] text-slate-400 border border-dashed border-slate-200 rounded-xl">
                        No candidates
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : activeTab === "jobs" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {jobs.map((job) => (
            <div key={job._id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400">{job.requisitionCode}</span>
                  <h3 className="font-extrabold text-slate-900 text-base">{job.title}</h3>
                </div>
                <Badge variant={job.status === "OPEN" ? "success" : "neutral"}>{job.status}</Badge>
              </div>

              <p className="text-xs text-slate-600 line-clamp-2">{job.description || "No description provided."}</p>

              <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-50 p-2.5 rounded-xl text-slate-600">
                <div>
                  <span className="text-slate-400 block text-[10px]">Openings:</span>
                  <span className="font-bold text-slate-800">{job.hiredCount || 0} / {job.openingsCount}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Salary:</span>
                  <span className="font-bold text-slate-800">${(job.minSalary || 0).toLocaleString()} - ${(job.maxSalary || 0).toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
          {jobs.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-400">No job openings currently.</div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">Scheduled Interviews</span>
            <button
              onClick={() => setIsInterviewModalOpen(true)}
              className="px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-bold shadow"
            >
              Schedule New Round
            </button>
          </div>
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Candidate</th>
                <th className="p-3">Round</th>
                <th className="p-3">Scheduled At</th>
                <th className="p-3">Meeting Link</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {interviews.map((int) => (
                <tr key={int._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-semibold text-slate-900">
                    {int.candidateId?.firstName ? `${int.candidateId.firstName} ${int.candidateId.lastName}` : "Candidate"}
                  </td>
                  <td className="p-3 text-slate-600">{int.roundName}</td>
                  <td className="p-3 text-slate-600">{new Date(int.scheduledAt).toLocaleString()}</td>
                  <td className="p-3">
                    <a href={int.meetingLink} target="_blank" rel="noreferrer" className="text-brand-600 hover:underline">
                      Join Meeting
                    </a>
                  </td>
                  <td className="p-3">
                    <Badge variant={int.status === "COMPLETED" ? "success" : "warning"}>{int.status}</Badge>
                  </td>
                </tr>
              ))}
              {interviews.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400">No scheduled interviews.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Post Job Modal */}
      <Modal isOpen={isJobModalOpen} onClose={() => setIsJobModalOpen(false)} title="Create Job Requisition">
        <form onSubmit={handleCreateJob} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Job Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Lead Software Engineer"
              value={jobForm.title}
              onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Openings</label>
              <input
                type="number"
                min="1"
                required
                value={jobForm.openingsCount}
                onChange={(e) => setJobForm({ ...jobForm, openingsCount: Number(e.target.value) })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Min Salary ($)</label>
              <input
                type="number"
                value={jobForm.minSalary}
                onChange={(e) => setJobForm({ ...jobForm, minSalary: Number(e.target.value) })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Max Salary ($)</label>
              <input
                type="number"
                value={jobForm.maxSalary}
                onChange={(e) => setJobForm({ ...jobForm, maxSalary: Number(e.target.value) })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Required Skills (comma-separated)</label>
            <input
              type="text"
              placeholder="React, TypeScript, GraphQL"
              value={jobForm.skillsRequired}
              onChange={(e) => setJobForm({ ...jobForm, skillsRequired: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Job Description</label>
            <textarea
              rows={3}
              placeholder="Key responsibilities and qualifications..."
              value={jobForm.description}
              onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsJobModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Post Requisition
            </button>
          </div>
        </form>
      </Modal>

      {/* Add Candidate Modal */}
      <Modal isOpen={isCandidateModalOpen} onClose={() => setIsCandidateModalOpen(false)} title="Register Candidate">
        <form onSubmit={handleCreateCandidate} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">First Name</label>
              <input
                type="text"
                required
                value={candidateForm.firstName}
                onChange={(e) => setCandidateForm({ ...candidateForm, firstName: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Last Name</label>
              <input
                type="text"
                required
                value={candidateForm.lastName}
                onChange={(e) => setCandidateForm({ ...candidateForm, lastName: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
              <input
                type="email"
                required
                value={candidateForm.email}
                onChange={(e) => setCandidateForm({ ...candidateForm, email: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Phone</label>
              <input
                type="text"
                value={candidateForm.phone}
                onChange={(e) => setCandidateForm({ ...candidateForm, phone: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Associated Job Opening</label>
            <select
              value={candidateForm.jobRequisitionId}
              onChange={(e) => setCandidateForm({ ...candidateForm, jobRequisitionId: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            >
              <option value="">Select Opening (optional)</option>
              {jobs.map((j) => (
                <option key={j._id} value={j._id}>{j.title} ({j.requisitionCode})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Skills (comma-separated)</label>
            <input
              type="text"
              value={candidateForm.skills}
              onChange={(e) => setCandidateForm({ ...candidateForm, skills: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsCandidateModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Register Candidate
            </button>
          </div>
        </form>
      </Modal>

      {/* Schedule Interview Modal */}
      <Modal isOpen={isInterviewModalOpen} onClose={() => setIsInterviewModalOpen(false)} title="Schedule Interview">
        <form onSubmit={handleScheduleInterview} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Candidate</label>
            <select
              required
              value={interviewForm.candidateId}
              onChange={(e) => setInterviewForm({ ...interviewForm, candidateId: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            >
              <option value="">Select Candidate</option>
              {candidates.map((c) => (
                <option key={c._id} value={c._id}>{c.firstName} {c.lastName} ({c.stage})</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Round Name</label>
              <input
                type="text"
                required
                value={interviewForm.roundName}
                onChange={(e) => setInterviewForm({ ...interviewForm, roundName: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Scheduled Date & Time</label>
              <input
                type="datetime-local"
                required
                value={interviewForm.scheduledAt}
                onChange={(e) => setInterviewForm({ ...interviewForm, scheduledAt: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Meeting Link</label>
            <input
              type="text"
              value={interviewForm.meetingLink}
              onChange={(e) => setInterviewForm({ ...interviewForm, meetingLink: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsInterviewModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Schedule
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
