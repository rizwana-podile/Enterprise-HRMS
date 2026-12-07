import fs from "fs";
import path from "path";

const baseDir = "src/pages";

// Recruitment
const recruitmentDir = path.join(baseDir, "recruitment");
fs.mkdirSync(recruitmentDir, { recursive: true });

const recruitmentCode = `import React, { useEffect, useState } from "react";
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
      await api.patch(\`/recruitment/candidates/\${candidateId}/stage\`, { stage: newStage });
      success(\`Candidate stage updated to \${newStage}\`);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to update candidate stage");
    }
  };

  const handleHireCandidate = async (candidateId: string) => {
    try {
      await api.post(\`/recruitment/candidates/\${candidateId}/hire\`, {});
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
          className={\`px-5 py-3 text-xs font-bold border-b-2 transition-all \${
            activeTab === "pipeline"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }\`}
        >
          Candidate Pipeline (\${candidates.length})
        </button>
        <button
          onClick={() => setActiveTab("jobs")}
          className={\`px-5 py-3 text-xs font-bold border-b-2 transition-all \${
            activeTab === "jobs"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }\`}
        >
          Job Openings (\${jobs.length})
        </button>
        <button
          onClick={() => setActiveTab("interviews")}
          className={\`px-5 py-3 text-xs font-bold border-b-2 transition-all \${
            activeTab === "interviews"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }\`}
        >
          Interviews (\${interviews.length})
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
                  <span className="font-bold text-slate-800">\${(job.minSalary || 0).toLocaleString()} - \${(job.maxSalary || 0).toLocaleString()}</span>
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
                    {int.candidateId?.firstName ? \`\${int.candidateId.firstName} \${int.candidateId.lastName}\` : "Candidate"}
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
`;
fs.writeFileSync(path.join(recruitmentDir, "RecruitmentPage.tsx"), recruitmentCode, "utf8");

// Onboarding
const onboardingDir = path.join(baseDir, "onboarding");
fs.mkdirSync(onboardingDir, { recursive: true });

const onboardingCode = `import React, { useEffect, useState } from "react";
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
      await api.patch(\`/onboarding/\${onboardingId}/tasks/\${taskId}\`, {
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
            const tasks = ob.tasks || [];
            const completedCount = tasks.filter((t: any) => t.status === "COMPLETED").length;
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
                        {ob.employeeId ? \`\${ob.employeeId.firstName} \${ob.employeeId.lastName}\` : "New Employee"}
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
                      style={{ width: \`\${progress}%\` }}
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
                          <span className={\`text-xs \${isDone ? "line-through text-slate-400" : "font-semibold text-slate-700"}\`}>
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
`;
fs.writeFileSync(path.join(onboardingDir, "OnboardingPage.tsx"), onboardingCode, "utf8");

// Attendance
const attendanceDir = path.join(baseDir, "attendance");
fs.mkdirSync(attendanceDir, { recursive: true });

const attendanceCode = `import React, { useEffect, useState } from "react";
import { Clock, Calendar, CheckCircle, AlertCircle, Plus, Check, X } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { StatCard } from "../../components/common/StatCard";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const AttendancePage: React.FC = () => {
  const { success, error } = useNotification();
  const [activeTab, setActiveTab] = useState<"my" | "corrections">("my");
  const [myAttendance, setMyAttendance] = useState<any[]>([]);
  const [todayRecord, setTodayRecord] = useState<any>(null);
  const [corrections, setCorrections] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isCorrectionModalOpen, setIsCorrectionModalOpen] = useState(false);
  const [correctionForm, setCorrectionForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    requestedCheckIn: "09:00",
    requestedCheckOut: "18:00",
    reason: "",
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [todayRes, myRes, corrRes] = await Promise.all([
        api.get<any>("/attendance/today"),
        api.get<any>("/attendance/my"),
        api.get<any>("/attendance/corrections"),
      ]);
      setTodayRecord(todayRes.data);
      setMyAttendance(myRes.data || []);
      setCorrections(corrRes.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load attendance records");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleClockIn = async () => {
    try {
      await api.post("/attendance/check-in");
      success("Clocked in successfully!");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to clock in");
    }
  };

  const handleClockOut = async () => {
    try {
      await api.post("/attendance/check-out");
      success("Clocked out successfully!");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to clock out");
    }
  };

  const handleCorrectionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/attendance/corrections", {
        ...correctionForm,
        requestedCheckIn: new Date(\`\${correctionForm.date}T\${correctionForm.requestedCheckIn}:00\`),
        requestedCheckOut: new Date(\`\${correctionForm.date}T\${correctionForm.requestedCheckOut}:00\`),
      });
      success("Punch correction requested");
      setIsCorrectionModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to submit correction");
    }
  };

  const handleApproveCorrection = async (id: string) => {
    try {
      await api.post(\`/attendance/corrections/\${id}/approve\`, {});
      success("Correction request approved");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to approve");
    }
  };

  const handleRejectCorrection = async (id: string) => {
    try {
      await api.post(\`/attendance/corrections/\${id}/reject\`, { reviewNotes: "Declined by supervisor" });
      success("Correction request rejected");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to reject");
    }
  };

  const totalPresent = myAttendance.filter((a) => a.status === "PRESENT").length;
  const totalLate = myAttendance.filter((a) => a.isLate).length;
  const totalOvertime = myAttendance.filter((a) => a.isOvertime).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Attendance & Timesheets</h1>
          <p className="text-xs text-slate-500 mt-1">
            Track daily work hours, biometric clock-ins, punch corrections, and attendance history.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {todayRecord?.checkIn && !todayRecord?.checkOut ? (
            <button
              onClick={handleClockOut}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow transition-all"
            >
              Clock Out ({todayRecord.totalWorkHours || 0} hrs)
            </button>
          ) : !todayRecord?.checkIn ? (
            <button
              onClick={handleClockIn}
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow transition-all"
            >
              Clock In Now
            </button>
          ) : (
            <span className="px-3 py-1.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-xl flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4" /> Shift Completed Today
            </span>
          )}
          <button
            onClick={() => setIsCorrectionModalOpen(true)}
            className="px-3.5 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition-all"
          >
            Request Correction
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Days Logged" value={myAttendance.length} icon={Calendar} color="brand" />
        <StatCard title="Present Days" value={totalPresent} icon={CheckCircle} color="emerald" />
        <StatCard title="Late Arrivals" value={totalLate} icon={AlertCircle} color="amber" />
        <StatCard title="Overtime Shifts" value={totalOvertime} icon={Clock} color="indigo" />
      </div>

      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab("my")}
          className={\`px-5 py-3 text-xs font-bold border-b-2 transition-all \${
            activeTab === "my"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }\`}
        >
          My Attendance History (\${myAttendance.length})
        </button>
        <button
          onClick={() => setActiveTab("corrections")}
          className={\`px-5 py-3 text-xs font-bold border-b-2 transition-all \${
            activeTab === "corrections"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }\`}
        >
          Correction Requests (\${corrections.length})
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading attendance data...</div>
      ) : activeTab === "my" ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Date</th>
                <th className="p-3">Clock In</th>
                <th className="p-3">Clock Out</th>
                <th className="p-3">Total Hours</th>
                <th className="p-3">Late?</th>
                <th className="p-3">Overtime?</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myAttendance.map((rec) => (
                <tr key={rec._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-semibold text-slate-900">
                    {new Date(rec.date).toLocaleDateString()}
                  </td>
                  <td className="p-3 text-slate-600">
                    {rec.checkIn ? new Date(rec.checkIn).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "--"}
                  </td>
                  <td className="p-3 text-slate-600">
                    {rec.checkOut ? new Date(rec.checkOut).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "--"}
                  </td>
                  <td className="p-3 font-bold text-slate-800">{rec.totalWorkHours || 0} hrs</td>
                  <td className="p-3">
                    {rec.isLate ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                        Late ({rec.lateMinutes || 0}m)
                      </span>
                    ) : (
                      <span className="text-slate-400">On Time</span>
                    )}
                  </td>
                  <td className="p-3">
                    {rec.isOvertime ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">
                        Overtime
                      </span>
                    ) : (
                      <span className="text-slate-400">Regular</span>
                    )}
                  </td>
                  <td className="p-3">
                    <Badge variant={rec.status === "PRESENT" ? "success" : "warning"}>{rec.status}</Badge>
                  </td>
                </tr>
              ))}
              {myAttendance.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">No attendance records found.</td>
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
                <th className="p-3">Date</th>
                <th className="p-3">Requested In</th>
                <th className="p-3">Requested Out</th>
                <th className="p-3">Reason</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {corrections.map((c) => (
                <tr key={c._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-semibold text-slate-900">{new Date(c.date).toLocaleDateString()}</td>
                  <td className="p-3 text-slate-600">{new Date(c.requestedCheckIn).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
                  <td className="p-3 text-slate-600">{new Date(c.requestedCheckOut).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
                  <td className="p-3 text-slate-600">{c.reason}</td>
                  <td className="p-3">
                    <Badge variant={c.status === "APPROVED" ? "success" : c.status === "REJECTED" ? "danger" : "warning"}>
                      {c.status}
                    </Badge>
                  </td>
                  <td className="p-3 text-right">
                    {c.status === "PENDING" && (
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleApproveCorrection(c._id)}
                          className="p-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-lg"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleRejectCorrection(c._id)}
                          className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {corrections.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">No punch corrections submitted.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Punch Correction Modal */}
      <Modal isOpen={isCorrectionModalOpen} onClose={() => setIsCorrectionModalOpen(false)} title="Request Punch Correction">
        <form onSubmit={handleCorrectionSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Date</label>
            <input
              type="date"
              required
              value={correctionForm.date}
              onChange={(e) => setCorrectionForm({ ...correctionForm, date: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Requested Check-In</label>
              <input
                type="time"
                required
                value={correctionForm.requestedCheckIn}
                onChange={(e) => setCorrectionForm({ ...correctionForm, requestedCheckIn: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Requested Check-Out</label>
              <input
                type="time"
                required
                value={correctionForm.requestedCheckOut}
                onChange={(e) => setCorrectionForm({ ...correctionForm, requestedCheckOut: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Reason for Correction</label>
            <textarea
              required
              rows={3}
              placeholder="e.g. Biometric scanner issue or client visit..."
              value={correctionForm.reason}
              onChange={(e) => setCorrectionForm({ ...correctionForm, reason: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsCorrectionModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Submit Request
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
`;
fs.writeFileSync(path.join(attendanceDir, "AttendancePage.tsx"), attendanceCode, "utf8");

// Leaves
const leavesDir = path.join(baseDir, "leaves");
fs.mkdirSync(leavesDir, { recursive: true });

const leavesCode = `import React, { useEffect, useState } from "react";
import { CalendarDays, Plus, Check, X, Clock } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const LeavesPage: React.FC = () => {
  const { success, error } = useNotification();
  const [activeTab, setActiveTab] = useState<"my" | "approvals">("my");
  const [balances, setBalances] = useState<any[]>([]);
  const [leaveTypes, setLeaveTypes] = useState<any[]>([]);
  const [myRequests, setMyRequests] = useState<any[]>([]);
  const [allRequests, setAllRequests] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applyForm, setApplyForm] = useState({
    leaveTypeId: "",
    startDate: new Date().toISOString().slice(0, 10),
    endDate: new Date().toISOString().slice(0, 10),
    reason: "",
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [balRes, typesRes, reqRes] = await Promise.all([
        api.get<any>("/leaves/balances/my"),
        api.get<any>("/leaves/types"),
        api.get<any>("/leaves/requests"),
      ]);
      setBalances(balRes.data || []);
      setLeaveTypes(typesRes.data || []);
      setMyRequests(reqRes.data || []);
      setAllRequests(reqRes.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load leaves data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApplyLeave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/leaves/requests", applyForm);
      success("Leave request submitted successfully");
      setIsApplyModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to submit leave request");
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await api.post(\`/leaves/requests/\${id}/approve\`, { comments: "Approved by manager" });
      success("Leave request approved");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to approve leave");
    }
  };

  const handleReject = async (id: string) => {
    try {
      await api.post(\`/leaves/requests/\${id}/reject\`, { comments: "Declined due to schedule conflict" });
      success("Leave request rejected");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to reject leave");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Leave Management</h1>
          <p className="text-xs text-slate-500 mt-1">
            Track allocated leave balances, submit time-off requests, and review team absences.
          </p>
        </div>
        <button
          onClick={() => setIsApplyModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Apply for Leave
        </button>
      </div>

      {/* Balances Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {balances.map((b) => (
          <div key={b._id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              {b.leaveTypeId?.name || "Leave"}
            </span>
            <div className="text-2xl font-black text-slate-900">
              {b.remainingDays ?? b.totalAllocated} <span className="text-xs font-normal text-slate-500">days left</span>
            </div>
            <div className="text-[11px] text-slate-500">
              Used: {b.usedDays || 0} / {b.totalAllocated}
            </div>
          </div>
        ))}
        {balances.length === 0 && (
          <div className="col-span-full py-4 text-center text-xs text-slate-400">
            No specific balance allocations configured yet.
          </div>
        )}
      </div>

      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab("my")}
          className={\`px-5 py-3 text-xs font-bold border-b-2 transition-all \${
            activeTab === "my"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }\`}
        >
          My Applications (\${myRequests.length})
        </button>
        <button
          onClick={() => setActiveTab("approvals")}
          className={\`px-5 py-3 text-xs font-bold border-b-2 transition-all \${
            activeTab === "approvals"
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }\`}
        >
          Approvals Queue (\${allRequests.filter((r) => r.status === "PENDING").length})
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading leave requests...</div>
      ) : activeTab === "my" ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Leave Type</th>
                <th className="p-3">Start Date</th>
                <th className="p-3">End Date</th>
                <th className="p-3">Total Days</th>
                <th className="p-3">Reason</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myRequests.map((req) => (
                <tr key={req._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-semibold text-slate-900">{req.leaveTypeId?.name || "Leave"}</td>
                  <td className="p-3 text-slate-600">{new Date(req.startDate).toLocaleDateString()}</td>
                  <td className="p-3 text-slate-600">{new Date(req.endDate).toLocaleDateString()}</td>
                  <td className="p-3 font-bold text-slate-800">{req.totalDays} day(s)</td>
                  <td className="p-3 text-slate-600">{req.reason}</td>
                  <td className="p-3">
                    <Badge variant={req.status === "APPROVED" ? "success" : req.status === "REJECTED" ? "danger" : "warning"}>
                      {req.status}
                    </Badge>
                  </td>
                </tr>
              ))}
              {myRequests.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">No leave requests found.</td>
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
                <th className="p-3">Employee</th>
                <th className="p-3">Type</th>
                <th className="p-3">Dates</th>
                <th className="p-3">Days</th>
                <th className="p-3">Reason</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {allRequests.map((req) => (
                <tr key={req._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-semibold text-slate-900">
                    {req.employeeId ? \`\${req.employeeId.firstName} \${req.employeeId.lastName}\` : "Employee"}
                  </td>
                  <td className="p-3 text-slate-600">{req.leaveTypeId?.name || "Leave"}</td>
                  <td className="p-3 text-slate-600">
                    {new Date(req.startDate).toLocaleDateString()} - {new Date(req.endDate).toLocaleDateString()}
                  </td>
                  <td className="p-3 font-bold text-slate-800">{req.totalDays} day(s)</td>
                  <td className="p-3 text-slate-600">{req.reason}</td>
                  <td className="p-3">
                    <Badge variant={req.status === "APPROVED" ? "success" : req.status === "REJECTED" ? "danger" : "warning"}>
                      {req.status}
                    </Badge>
                  </td>
                  <td className="p-3 text-right">
                    {req.status === "PENDING" && (
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleApprove(req._id)}
                          className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold shadow flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" /> Approve
                        </button>
                        <button
                          onClick={() => handleReject(req._id)}
                          className="px-2 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[11px] font-bold shadow flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" /> Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {allRequests.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">No requests in approval queue.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Apply Modal */}
      <Modal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} title="Apply for Leave">
        <form onSubmit={handleApplyLeave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Leave Type</label>
            <select
              required
              value={applyForm.leaveTypeId}
              onChange={(e) => setApplyForm({ ...applyForm, leaveTypeId: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            >
              <option value="">Select Leave Type</option>
              {leaveTypes.map((t) => (
                <option key={t._id} value={t._id}>{t.name} ({t.code})</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Start Date</label>
              <input
                type="date"
                required
                value={applyForm.startDate}
                onChange={(e) => setApplyForm({ ...applyForm, startDate: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">End Date</label>
              <input
                type="date"
                required
                value={applyForm.endDate}
                onChange={(e) => setApplyForm({ ...applyForm, endDate: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Reason for Leave</label>
            <textarea
              required
              rows={3}
              placeholder="Provide context for manager approval..."
              value={applyForm.reason}
              onChange={(e) => setApplyForm({ ...applyForm, reason: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsApplyModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Submit Application
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
`;
fs.writeFileSync(path.join(leavesDir, "LeavesPage.tsx"), leavesCode, "utf8");

// Shifts
const shiftsDir = path.join(baseDir, "shifts");
fs.mkdirSync(shiftsDir, { recursive: true });

const shiftsCode = `import React, { useEffect, useState } from "react";
import { Clock, Plus, ArrowLeftRight, Check, X } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const ShiftsPage: React.FC = () => {
  const { success, error } = useNotification();
  const [shifts, setShifts] = useState<any[]>([]);
  const [assignments, setAssignments] = useState<any[]>([]);
  const [swaps, setSwaps] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isShiftModalOpen, setIsShiftModalOpen] = useState(false);
  const [shiftForm, setShiftForm] = useState({
    name: "General Morning Shift",
    code: "GMS",
    startTime: "09:00",
    endTime: "18:00",
    gracePeriodMinutes: 15,
    halfDayThresholdHours: 4,
    fullDayThresholdHours: 8,
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [shiftsRes, assignRes, swapsRes] = await Promise.all([
        api.get<any>("/shifts"),
        api.get<any>("/shifts/assignments"),
        api.get<any>("/shifts/swaps"),
      ]);
      setShifts(shiftsRes.data || []);
      setAssignments(assignRes.data || []);
      setSwaps(swapsRes.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load shift data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateShift = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/shifts", shiftForm);
      success("Shift created successfully");
      setIsShiftModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to create shift");
    }
  };

  const handleApproveSwap = async (id: string) => {
    try {
      await api.post(\`/shifts/swaps/\${id}/approve\`, {});
      success("Shift swap approved");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to approve swap");
    }
  };

  const handleRejectSwap = async (id: string) => {
    try {
      await api.post(\`/shifts/swaps/\${id}/reject\`, {});
      success("Shift swap rejected");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to reject swap");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Shift Rostering & Swaps</h1>
          <p className="text-xs text-slate-500 mt-1">
            Configure rotating shifts, roster assignments, and peer shift swap requests.
          </p>
        </div>
        <button
          onClick={() => setIsShiftModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Create Shift Template
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading shift roster...</div>
      ) : (
        <div className="space-y-6">
          {/* Shift Definitions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {shifts.map((s) => (
              <div key={s._id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400">{s.code}</span>
                  <Badge variant="brand">{s.startTime} - {s.endTime}</Badge>
                </div>
                <h3 className="font-extrabold text-sm text-slate-900">{s.name}</h3>
                <div className="text-[11px] text-slate-500 space-y-0.5">
                  <div>Grace: {s.gracePeriodMinutes || 0} mins</div>
                  <div>Full Day: {s.fullDayThresholdHours || 8} hrs</div>
                </div>
              </div>
            ))}
          </div>

          {/* Swap Requests */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">Shift Swap Requests</span>
              <span className="text-[11px] text-slate-400">{swaps.length} pending</span>
            </div>
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3">Requestor</th>
                  <th className="p-3">Target Colleague</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Reason</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {swaps.map((sw) => (
                  <tr key={sw._id} className="hover:bg-slate-50/60">
                    <td className="p-3 font-semibold text-slate-900">
                      {sw.requestorId ? \`\${sw.requestorId.firstName} \${sw.requestorId.lastName}\` : "Requestor"}
                    </td>
                    <td className="p-3 text-slate-600">
                      {sw.targetEmployeeId ? \`\${sw.targetEmployeeId.firstName} \${sw.targetEmployeeId.lastName}\` : "Colleague"}
                    </td>
                    <td className="p-3 text-slate-600">{new Date(sw.swapDate).toLocaleDateString()}</td>
                    <td className="p-3 text-slate-600">{sw.reason}</td>
                    <td className="p-3">
                      <Badge variant={sw.status === "APPROVED" ? "success" : sw.status === "REJECTED" ? "danger" : "warning"}>
                        {sw.status}
                      </Badge>
                    </td>
                    <td className="p-3 text-right">
                      {sw.status === "PENDING" && (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleApproveSwap(sw._id)}
                            className="p-1 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleRejectSwap(sw._id)}
                            className="p-1 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
                {swaps.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-400">No shift swaps requested.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={isShiftModalOpen} onClose={() => setIsShiftModalOpen(false)} title="Create Shift Definition">
        <form onSubmit={handleCreateShift} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Shift Name</label>
            <input
              type="text"
              required
              value={shiftForm.name}
              onChange={(e) => setShiftForm({ ...shiftForm, name: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Code</label>
              <input
                type="text"
                required
                value={shiftForm.code}
                onChange={(e) => setShiftForm({ ...shiftForm, code: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Start Time</label>
              <input
                type="time"
                required
                value={shiftForm.startTime}
                onChange={(e) => setShiftForm({ ...shiftForm, startTime: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">End Time</label>
              <input
                type="time"
                required
                value={shiftForm.endTime}
                onChange={(e) => setShiftForm({ ...shiftForm, endTime: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsShiftModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Save Shift
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
`;
fs.writeFileSync(path.join(shiftsDir, "ShiftsPage.tsx"), shiftsCode, "utf8");

console.log("Recruitment, Onboarding, Attendance, Leaves, Shifts created!");
