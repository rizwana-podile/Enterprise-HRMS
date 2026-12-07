import { writeFrontend } from "./frontend_writer.mjs";

writeFrontend("components/common/Badge.tsx", `
import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "success" | "danger" | "warning" | "info" | "neutral" | "brand";
  size?: "sm" | "md";
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = "neutral", size = "md" }) => {
  const variantStyles = {
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    danger: "bg-rose-50 text-rose-700 border-rose-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    info: "bg-sky-50 text-sky-700 border-sky-200",
    neutral: "bg-slate-100 text-slate-700 border-slate-200",
    brand: "bg-indigo-50 text-indigo-700 border-indigo-200",
  };

  const sizeStyles = {
    sm: "px-2 py-0.5 text-[11px]",
    md: "px-2.5 py-1 text-xs",
  };

  return (
    <span
      className={\`inline-flex items-center font-semibold rounded-full border \${variantStyles[variant]} \${sizeStyles[size]}\`}
    >
      {children}
    </span>
  );
};
`);

writeFrontend("components/common/StatCard.tsx", `
import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  trend?: {
    value: number;
    isPositive: boolean;
    label?: string;
  };
  color?: "indigo" | "emerald" | "amber" | "rose" | "sky";
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  trend,
  color = "indigo",
}) => {
  const colorMap = {
    indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
    amber: "bg-amber-50 text-amber-600 border-amber-100",
    rose: "bg-rose-50 text-rose-600 border-rose-100",
    sky: "bg-sky-50 text-sky-600 border-sky-100",
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow transition-all duration-200">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</span>
        <div className={\`w-10 h-10 rounded-xl flex items-center justify-center border \${colorMap[color]}\`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-2xl font-extrabold text-slate-900 tracking-tight">{value}</span>
      </div>
      {trend && (
        <div className="mt-2 flex items-center gap-1.5 text-xs">
          {trend.isPositive ? (
            <span className="text-emerald-600 font-semibold flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +{trend.value}%
            </span>
          ) : (
            <span className="text-rose-600 font-semibold flex items-center">
              <TrendingDown className="w-3.5 h-3.5 mr-0.5" /> -{trend.value}%
            </span>
          )}
          <span className="text-slate-400">{trend.label || "from last month"}</span>
        </div>
      )}
    </div>
  );
};
`);

writeFrontend("components/common/Modal.tsx", `
import React, { useEffect } from "react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "4xl";
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = "lg",
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const maxWidthClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
    "4xl": "max-w-4xl",
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        <div
          className={\`w-full \${maxWidthClasses[maxWidth]} transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-2xl transition-all border border-slate-200/80 relative z-10\`}
        >
          <div className="flex items-start justify-between border-b border-slate-100 pb-4 mb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">{title}</h3>
              {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="mt-2">{children}</div>
        </div>
      </div>
    </div>
  );
};
`);

writeFrontend("components/common/DataTable.tsx", `
import React, { useState, useMemo } from "react";
import { Search, ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react";

export interface Column<T> {
  header: string;
  accessorKey?: keyof T | string;
  cell?: (item: T) => React.ReactNode;
  sortable?: boolean;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  searchPlaceholder?: string;
  searchKey?: keyof T;
  isLoading?: boolean;
  actions?: React.ReactNode;
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  searchPlaceholder = "Search records...",
  searchKey,
  isLoading = false,
  actions,
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortCol, setSortCol] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const filteredData = useMemo(() => {
    let list = [...data];
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      list = list.filter((item) => {
        if (searchKey) {
          return String(item[searchKey] || "").toLowerCase().includes(term);
        }
        return Object.values(item).some((val) =>
          String(val || "").toLowerCase().includes(term)
        );
      });
    }

    if (sortCol) {
      list.sort((a, b) => {
        const valA = a[sortCol];
        const valB = b[sortCol];
        if (valA < valB) return sortAsc ? -1 : 1;
        if (valA > valB) return sortAsc ? 1 : -1;
        return 0;
      });
    }

    return list;
  }, [data, searchTerm, searchKey, sortCol, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const paginatedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, page]);

  const handleSort = (key: string) => {
    if (sortCol === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortCol(key);
      setSortAsc(true);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
          />
        </div>
        {actions && <div className="flex items-center gap-2 w-full sm:w-auto justify-end">{actions}</div>}
      </div>

      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-100">
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  onClick={() => col.sortable && col.accessorKey && handleSort(String(col.accessorKey))}
                  className={\`px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500 \${
                    col.sortable ? "cursor-pointer select-none hover:text-slate-800" : ""
                  }\`}
                >
                  <div className="flex items-center gap-1.5">
                    {col.header}
                    {col.sortable && <ArrowUpDown className="w-3 h-3 text-slate-400" />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {isLoading ? (
              <tr>
                <td colSpan={columns.length} className="py-12 text-center text-slate-400">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600 mb-2" />
                  <div>Loading records...</div>
                </td>
              </tr>
            ) : paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="py-12 text-center text-slate-400">
                  <div className="text-base font-semibold text-slate-700">No records found</div>
                  <div className="text-xs text-slate-400 mt-1">Try refining your search query or filters.</div>
                </td>
              </tr>
            ) : (
              paginatedData.map((item, rowIdx) => (
                <tr key={rowIdx} className="hover:bg-slate-50/60 transition-colors">
                  {columns.map((col, colIdx) => (
                    <td key={colIdx} className="px-5 py-3.5 text-slate-700">
                      {col.cell
                        ? col.cell(item)
                        : col.accessorKey
                        ? String(item[col.accessorKey as keyof T] ?? "")
                        : ""}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div>
          Showing <span className="font-semibold text-slate-700">{(page - 1) * pageSize + 1}</span> to{" "}
          <span className="font-semibold text-slate-700">
            {Math.min(page * pageSize, filteredData.length)}
          </span>{" "}
          of <span className="font-semibold text-slate-700">{filteredData.length}</span> entries
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-3 py-1 font-medium text-slate-700">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
`);

writeFrontend("components/common/Header.tsx", `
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
              {employee ? \`\${employee.firstName[0]}\${employee.lastName[0]}\` : "U"}
            </div>
            <div className="hidden md:block">
              <div className="text-xs font-bold text-slate-900 leading-none">
                {employee ? \`\${employee.firstName} \${employee.lastName}\` : user?.email}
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
`);

writeFrontend("components/common/Sidebar.tsx", `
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
              \`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group \${
                isActive
                  ? "bg-brand-600 text-white shadow-md shadow-brand-600/30"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }\`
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
`);

writeFrontend("layouts/DashboardLayout.tsx", `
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
`);
console.log("Common components and layout written.");
