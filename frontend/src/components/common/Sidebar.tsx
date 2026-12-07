import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Users, GitMerge, Clock, CalendarDays,
  CreditCard, Award, GraduationCap, Laptop, Receipt,
  Plane, FileText, LifeBuoy, Megaphone, ShieldCheck,
  BarChart3, History, Settings, ChevronRight
} from "lucide-react";
import { useAuth } from "../../context/AuthContext.js";
import { UserRole } from "../../types/index.js";

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const role = user?.role;

  const navItems = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Employees", path: "/employees", icon: Users, roles: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER, UserRole.DEPARTMENT_MANAGER] },
    { label: "Organization Chart", path: "/org-chart", icon: GitMerge },
    { label: "Recruitment (ATS)", path: "/recruitment", icon: Award, roles: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.RECRUITER] },
    { label: "Onboarding", path: "/onboarding", icon: ShieldCheck, roles: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER] },
    { label: "Attendance", path: "/attendance", icon: Clock },
    { label: "Leaves", path: "/leaves", icon: CalendarDays },
    { label: "Shift Roster", path: "/shifts", icon: Clock },
    { label: "Payroll", path: "/payroll", icon: CreditCard, roles: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.PAYROLL_ADMIN, UserRole.FINANCE_MANAGER] },
    { label: "My Payslips", path: "/my-payslips", icon: CreditCard },
    { label: "Performance & OKRs", path: "/performance", icon: Award },
    { label: "Training & Learning", path: "/training", icon: GraduationCap },
    { label: "Asset Management", path: "/assets", icon: Laptop },
    { label: "Expense Claims", path: "/expenses", icon: Receipt },
    { label: "Travel Requests", path: "/travel", icon: Plane },
    { label: "Document Vault", path: "/documents", icon: FileText },
    { label: "Helpdesk Tickets", path: "/helpdesk", icon: LifeBuoy },
    { label: "Announcements", path: "/announcements", icon: Megaphone },
    { label: "Company Policies", path: "/policies", icon: ShieldCheck },
    { label: "Reports & Analytics", path: "/reports", icon: BarChart3, roles: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.PAYROLL_ADMIN, UserRole.AUDITOR] },
    { label: "Audit Trail", path: "/audit", icon: History, roles: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.AUDITOR] },
    { label: "System Settings", path: "/settings", icon: Settings, roles: [UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN] },
  ];

  const allowedNav = navItems.filter((item) => {
    if (!item.roles) return true;
    if (role === UserRole.SUPER_ADMIN) return true;
    return item.roles.includes(role as UserRole);
  });

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen shrink-0 border-r border-slate-800 select-none">
      <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-800">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center font-extrabold text-white text-base shadow-lg shadow-brand-500/20">
          HR
        </div>
        <div>
          <div className="text-sm font-extrabold text-white tracking-tight">Enterprise HRMS</div>
          <div className="text-[10px] text-slate-400 font-medium">Enterprise SaaS Suite</div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-1">
        {allowedNav.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                isActive
                  ? "bg-brand-600 text-white shadow-md shadow-brand-600/30"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }`
            }
          >
            <div className="flex items-center gap-3">
              <item.icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
              <span>{item.label}</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800 text-[11px] text-slate-500 text-center">
        Enterprise HRMS v1.0.0
      </div>
    </aside>
  );
};
