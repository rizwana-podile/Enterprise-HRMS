import React, { useEffect, useState } from "react";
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
      await api.patch(`/training/enrollments/${id}`, { status: "COMPLETED", progressPercentage: 100 });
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
                      {e.employeeId ? `${e.employeeId.firstName} ${e.employeeId.lastName}` : "Self"}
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
