import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "../components/common/Sidebar.js";
import { Header } from "../components/common/Header.js";
import { Modal } from "../components/common/Modal.js";
import { Search } from "lucide-react";

export const DashboardLayout: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header onOpenSearch={() => setSearchOpen(true)} />
        <main className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>
        </main>
      </div>

      <Modal isOpen={searchOpen} onClose={() => setSearchOpen(false)} title="Global Omnibar Search" maxWidth="xl">
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              autoFocus
              placeholder="Search employees, jobs, candidates, assets, policies, tickets..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
            />
          </div>
          <div className="text-xs text-slate-500">
            Press <kbd className="bg-slate-100 px-1.5 py-0.5 rounded border">ESC</kbd> to close.
          </div>
        </div>
      </Modal>
    </div>
  );
};
