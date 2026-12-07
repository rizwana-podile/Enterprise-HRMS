import React, { useEffect, useState } from "react";
import { LifeBuoy, Plus, Send, CheckCircle } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const HelpdeskPage: React.FC = () => {
  const { success, error } = useNotification();
  const [tickets, setTickets] = useState<any[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [form, setForm] = useState({
    subject: "VPN access expired",
    category: "IT Support",
    priority: "HIGH",
    description: "Cannot connect to enterprise internal dev network.",
  });

  const fetchTickets = async () => {
    setIsLoading(true);
    try {
      const res = await api.get<any>("/helpdesk/tickets");
      setTickets(res.data || []);
      if (selectedTicket) {
        const updated = (res.data || []).find((t: any) => t._id === selectedTicket._id);
        if (updated) setSelectedTicket(updated);
      }
    } catch (err: any) {
      error(err.message || "Failed to load helpdesk tickets");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/helpdesk/tickets", form);
      success("Ticket raised successfully");
      setIsTicketModalOpen(false);
      fetchTickets();
    } catch (err: any) {
      error(err.message || "Failed to create ticket");
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !replyMessage.trim()) return;
    try {
      await api.post(`/helpdesk/tickets/${selectedTicket._id}/reply`, { message: replyMessage });
      setReplyMessage("");
      success("Message sent");
      fetchTickets();
    } catch (err: any) {
      error(err.message || "Failed to send reply");
    }
  };

  const handleResolve = async (id: string) => {
    try {
      await api.patch(`/helpdesk/tickets/${id}/resolve`, {});
      success("Ticket resolved");
      fetchTickets();
    } catch (err: any) {
      error(err.message || "Failed to resolve ticket");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Internal Helpdesk & Support</h1>
          <p className="text-xs text-slate-500 mt-1">
            Submit IT tickets, HR queries, facilities issues, and payroll support requests.
          </p>
        </div>
        <button
          onClick={() => setIsTicketModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Raise New Ticket
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading tickets...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Ticket List */}
          <div className="lg:col-span-1 space-y-3">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">All Tickets ({tickets.length})</h3>
            <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
              {tickets.map((t) => (
                <div
                  key={t._id}
                  onClick={() => setSelectedTicket(t)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    selectedTicket?._id === t._id
                      ? "bg-brand-50/50 border-brand-500 shadow-sm"
                      : "bg-white border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-bold text-slate-400">{t.ticketCode}</span>
                    <Badge variant={t.priority === "URGENT" || t.priority === "HIGH" ? "danger" : "brand"}>
                      {t.priority}
                    </Badge>
                  </div>
                  <h4 className="font-extrabold text-xs text-slate-900 mt-1">{t.subject}</h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{t.description}</p>
                  <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-100 text-[10px] text-slate-400">
                    <span>{t.category}</span>
                    <Badge variant={t.status === "RESOLVED" ? "success" : "warning"}>{t.status}</Badge>
                  </div>
                </div>
              ))}
              {tickets.length === 0 && (
                <div className="p-8 text-center text-xs text-slate-400 bg-white rounded-xl border border-slate-200">
                  No tickets opened.
                </div>
              )}
            </div>
          </div>

          {/* Ticket Details & Chat */}
          <div className="lg:col-span-2">
            {selectedTicket ? (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col h-[70vh]">
                <div className="flex items-start justify-between pb-4 border-b">
                  <div>
                    <span className="text-[10px] font-bold text-brand-600">{selectedTicket.ticketCode}</span>
                    <h3 className="font-black text-base text-slate-900">{selectedTicket.subject}</h3>
                    <p className="text-xs text-slate-600 mt-1">{selectedTicket.description}</p>
                  </div>
                  {selectedTicket.status !== "RESOLVED" && (
                    <button
                      onClick={() => handleResolve(selectedTicket._id)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow flex items-center gap-1.5"
                    >
                      <CheckCircle className="w-4 h-4" /> Mark Resolved
                    </button>
                  )}
                </div>

                {/* Conversation messages */}
                <div className="flex-1 overflow-y-auto p-3 space-y-3">
                  {(selectedTicket.messages || []).map((msg: any, idx: number) => (
                    <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
                      <div className="flex justify-between text-[10px] font-bold text-slate-500">
                        <span>{msg.senderName} ({msg.senderRole})</span>
                        <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                      </div>
                      <p className="text-xs text-slate-800">{msg.message}</p>
                    </div>
                  ))}
                  {(!selectedTicket.messages || selectedTicket.messages.length === 0) && (
                    <div className="text-center py-10 text-xs text-slate-400">
                      No replies on this ticket yet. Post an update below.
                    </div>
                  )}
                </div>

                {/* Reply Input */}
                <form onSubmit={handleSendReply} className="pt-3 border-t flex gap-2">
                  <input
                    type="text"
                    placeholder="Type your response or update..."
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                    className="flex-1 border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Send
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center text-slate-400">
                Select a ticket from the left panel to inspect the conversation and resolution history.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Ticket Modal */}
      <Modal isOpen={isTicketModalOpen} onClose={() => setIsTicketModalOpen(false)} title="Raise Helpdesk Ticket">
        <form onSubmit={handleCreateTicket} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
            <input
              type="text"
              required
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              >
                <option value="IT Support">IT & Access Support</option>
                <option value="HR Policy">HR Policies & Benefits</option>
                <option value="Payroll">Payroll & Salary Inquiry</option>
                <option value="Facilities">Facilities & Office Access</option>
              </select>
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
                <option value="HIGH">High</option>
                <option value="URGENT">Urgent (System Down)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsTicketModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Submit Ticket
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
