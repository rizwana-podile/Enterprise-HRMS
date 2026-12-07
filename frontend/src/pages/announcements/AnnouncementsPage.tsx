import React, { useEffect, useState } from "react";
import { Megaphone, Plus, Calendar, Bell } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const AnnouncementsPage: React.FC = () => {
  const { success, error } = useNotification();
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    content: "",
    priority: "MEDIUM",
  });

  const fetchAnnouncements = async () => {
    setIsLoading(true);
    try {
      const res = await api.get<any>("/announcements");
      setAnnouncements(res.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load announcements");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/announcements", form);
      success("Announcement published across organization");
      setIsModalOpen(false);
      fetchAnnouncements();
    } catch (err: any) {
      error(err.message || "Failed to post announcement");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Company Announcements</h1>
          <p className="text-xs text-slate-500 mt-1">
            Broadcast organizational updates, town halls, executive memos, and company bulletins.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Post Bulletin
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading bulletins...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {announcements.map((a) => (
            <div key={a._id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-start justify-between">
                <Badge variant={a.priority === "HIGH" ? "danger" : a.priority === "MEDIUM" ? "brand" : "neutral"}>
                  {a.priority} Priority
                </Badge>
                <div className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(a.publishDate || a.createdAt).toLocaleDateString()}
                </div>
              </div>

              <h3 className="font-black text-slate-900 text-base">{a.title}</h3>
              <p className="text-xs text-slate-600 whitespace-pre-wrap leading-relaxed">{a.content}</p>
            </div>
          ))}
          {announcements.length === 0 && (
            <div className="col-span-full py-16 text-center text-slate-400">No company announcements posted.</div>
          )}
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Broadcast Announcement">
        <form onSubmit={handlePost} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Headline</label>
            <input
              type="text"
              required
              placeholder="e.g. Q4 All-Hands Townhall and Product Roadmap"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Priority</label>
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High (Urgent Broadcast)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Bulletin Content</label>
            <textarea
              required
              rows={5}
              placeholder="Write the company update here..."
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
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
              Publish Update
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
