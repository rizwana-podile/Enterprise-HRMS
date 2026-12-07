import React, { useEffect, useState } from "react";
import { GitMerge, Building2, User, ChevronDown } from "lucide-react";
import { api } from "../../services/api.js";

export const OrgChartPage: React.FC = () => {
  const [hierarchy, setHierarchy] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchChart = async () => {
      try {
        const res = await api.get<{ success: boolean; data: any }>("/organizations");
        if (res.data && res.data.length > 0) {
          const orgId = res.data[0]._id;
          const hRes = await api.get<{ success: boolean; data: any }>(`/organizations/${orgId}/hierarchy`);
          setHierarchy(hRes.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchChart();
  }, []);

  if (isLoading) {
    return <div className="py-20 text-center text-slate-400">Loading organizational tree...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Organizational Hierarchy</h1>
        <p className="text-xs text-slate-500 mt-1">
          Interactive reporting structure: Organization → Departments → Leadership → Teams & Employees.
        </p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm overflow-x-auto custom-scrollbar">
        {/* Org Root Card */}
        <div className="flex flex-col items-center">
          <div className="px-6 py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 text-white shadow-xl flex items-center gap-3">
            <Building2 className="w-6 h-6" />
            <div>
              <div className="text-xs uppercase tracking-wider text-brand-200 font-bold">Enterprise Organization</div>
              <div className="text-lg font-extrabold">{hierarchy?.organization?.name || "Acme Global Enterprise"}</div>
            </div>
          </div>

          <div className="w-0.5 h-8 bg-slate-300 my-1" />

          {/* Department Row */}
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            {hierarchy?.departments?.map((dept: any) => (
              <div key={dept._id} className="flex flex-col items-center w-64">
                <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 shadow-sm hover:border-brand-400 transition-colors">
                  <div className="text-xs font-bold text-slate-900">{dept.name}</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5 font-semibold">
                    Code: {dept.code}
                  </div>
                  {dept.managerId && (
                    <div className="mt-3 pt-3 border-t border-slate-200/60 flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-[10px]">
                        {dept.managerId.firstName?.[0]}{dept.managerId.lastName?.[0]}
                      </div>
                      <div className="text-xs">
                        <span className="text-slate-500 text-[10px]">Head: </span>
                        <span className="font-bold text-slate-800">{dept.managerId.firstName} {dept.managerId.lastName}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
