import React, { useState } from "react";
import { Search, Bell, User as UserIcon, LogOut, Building2, ChevronDown, Check } from "lucide-react";
import { useAuth } from "../../context/AuthContext.js";

interface HeaderProps {
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const { user, employee, organization, logout } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-slate-200/80 px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-3 px-3.5 py-2 bg-slate-100 hover:bg-slate-200/70 text-slate-400 hover:text-slate-600 rounded-xl text-xs font-medium transition-all w-64 border border-transparent hover:border-slate-300"
        >
          <Search className="w-4 h-4" />
          <span>Quick search (Ctrl+K)...</span>
          <kbd className="ml-auto bg-white px-1.5 py-0.5 rounded text-[10px] font-semibold text-slate-500 shadow-sm border">⌘K</kbd>
        </button>

        {organization && (
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-brand-50 border border-brand-100 rounded-lg text-xs font-bold text-brand-700">
            <Building2 className="w-3.5 h-3.5" />
            <span>{organization.name}</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-600 rounded-full ring-2 ring-white" />
        </button>

        <div className="h-6 w-px bg-slate-200 mx-1" />

        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 transition-colors text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-400 text-white flex items-center justify-center font-bold text-xs shadow-sm">
              {employee ? `${employee.firstName[0]}${employee.lastName[0]}` : "U"}
            </div>
            <div className="hidden md:block">
              <div className="text-xs font-bold text-slate-900 leading-none">
                {employee ? `${employee.firstName} ${employee.lastName}` : user?.email}
              </div>
              <div className="text-[10px] text-slate-400 font-medium mt-0.5 capitalize">
                {user?.role.toLowerCase().replace(/_/g, " ")}
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-1" />
          </button>

          {profileOpen && (
            <div
              className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-2 z-50"
              onMouseLeave={() => setProfileOpen(false)}
            >
              <div className="px-3 py-2 border-b border-slate-100 mb-1">
                <div className="text-xs font-bold text-slate-900 truncate">{user?.email}</div>
                <div className="text-[10px] text-slate-400 font-medium">{user?.role}</div>
              </div>
              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
