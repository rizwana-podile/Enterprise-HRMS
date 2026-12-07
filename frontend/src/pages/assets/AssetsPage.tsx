import React, { useEffect, useState } from "react";
import { Laptop, Plus, UserCheck, RotateCcw } from "lucide-react";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { StatCard } from "../../components/common/StatCard";
import { useNotification } from "../../context/NotificationContext";
import { api } from "../../services/api";

export const AssetsPage: React.FC = () => {
  const { success, error } = useNotification();
  const [assets, setAssets] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);

  const [assetForm, setAssetForm] = useState({
    name: "MacBook Pro 16",
    category: "Laptops",
    brand: "Apple",
    modelName: "M3 Max 36GB",
    serialNumber: "SN-" + Math.floor(Math.random() * 899999 + 100000),
  });

  const [assignForm, setAssignForm] = useState({
    employeeId: "",
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [assetsRes, empRes] = await Promise.all([
        api.get<any>("/assets"),
        api.get<any>("/employees"),
      ]);
      setAssets(assetsRes.data || []);
      setEmployees(empRes.data || []);
    } catch (err: any) {
      error(err.message || "Failed to load assets");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/assets", assetForm);
      success("Asset registered in inventory");
      setIsAssetModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to register asset");
    }
  };

  const handleAssignAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssetId) return;
    try {
      await api.post(`/assets/${selectedAssetId}/assign`, { employeeId: assignForm.employeeId });
      success("Asset assigned to employee");
      setIsAssignModalOpen(false);
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to assign asset");
    }
  };

  const handleReturnAsset = async (assetId: string) => {
    try {
      await api.post(`/assets/${assetId}/return`, {});
      success("Asset marked as returned to inventory");
      fetchData();
    } catch (err: any) {
      error(err.message || "Failed to return asset");
    }
  };

  const totalAssigned = assets.filter((a) => a.status === "ASSIGNED").length;
  const totalAvailable = assets.filter((a) => a.status === "AVAILABLE").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">IT & Physical Asset Management</h1>
          <p className="text-xs text-slate-500 mt-1">
            Track enterprise hardware inventory, equipment allocation, and returns.
          </p>
        </div>
        <button
          onClick={() => setIsAssetModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Add New Asset
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Hardware Inventory" value={assets.length} icon={Laptop} color="brand" />
        <StatCard title="Assigned / In Use" value={totalAssigned} icon={UserCheck} color="emerald" />
        <StatCard title="Available in Stock" value={totalAvailable} icon={RotateCcw} color="indigo" />
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400">Loading asset inventory...</div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Asset Code</th>
                <th className="p-3">Item Name</th>
                <th className="p-3">Category</th>
                <th className="p-3">Brand & Model</th>
                <th className="p-3">Serial No</th>
                <th className="p-3">Current Holder</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {assets.map((a) => (
                <tr key={a._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-bold text-brand-600">{a.assetCode}</td>
                  <td className="p-3 font-semibold text-slate-900">{a.name}</td>
                  <td className="p-3 text-slate-600">{a.category}</td>
                  <td className="p-3 text-slate-600">{a.brand} {a.modelName}</td>
                  <td className="p-3 text-slate-500 font-mono text-[11px]">{a.serialNumber}</td>
                  <td className="p-3 text-slate-700">
                    {a.currentEmployeeId ? `${a.currentEmployeeId.firstName} ${a.currentEmployeeId.lastName}` : "--"}
                  </td>
                  <td className="p-3">
                    <Badge variant={a.status === "AVAILABLE" ? "success" : a.status === "ASSIGNED" ? "brand" : "warning"}>
                      {a.status}
                    </Badge>
                  </td>
                  <td className="p-3 text-right">
                    {a.status === "AVAILABLE" ? (
                      <button
                        onClick={() => {
                          setSelectedAssetId(a._id);
                          setIsAssignModalOpen(true);
                        }}
                        className="px-2.5 py-1 bg-brand-600 hover:bg-brand-700 text-white rounded text-[11px] font-bold shadow"
                      >
                        Assign
                      </button>
                    ) : (
                      <button
                        onClick={() => handleReturnAsset(a._id)}
                        className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-bold"
                      >
                        Return
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {assets.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-400">No assets in inventory.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Asset Modal */}
      <Modal isOpen={isAssetModalOpen} onClose={() => setIsAssetModalOpen(false)} title="Register Asset">
        <form onSubmit={handleCreateAsset} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Asset Name</label>
            <input
              type="text"
              required
              value={assetForm.name}
              onChange={(e) => setAssetForm({ ...assetForm, name: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <select
                value={assetForm.category}
                onChange={(e) => setAssetForm({ ...assetForm, category: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              >
                <option value="Laptops">Laptops</option>
                <option value="Monitors">Monitors</option>
                <option value="Mobile Devices">Mobile Devices</option>
                <option value="Office Furniture">Office Furniture</option>
                <option value="Networking">Networking</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Brand</label>
              <input
                type="text"
                required
                value={assetForm.brand}
                onChange={(e) => setAssetForm({ ...assetForm, brand: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Model Name</label>
              <input
                type="text"
                required
                value={assetForm.modelName}
                onChange={(e) => setAssetForm({ ...assetForm, modelName: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Serial Number</label>
              <input
                type="text"
                required
                value={assetForm.serialNumber}
                onChange={(e) => setAssetForm({ ...assetForm, serialNumber: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAssetModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Register Asset
            </button>
          </div>
        </form>
      </Modal>

      {/* Assign Modal */}
      <Modal isOpen={isAssignModalOpen} onClose={() => setIsAssignModalOpen(false)} title="Assign Asset to Employee">
        <form onSubmit={handleAssignAsset} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Employee</label>
            <select
              required
              value={assignForm.employeeId}
              onChange={(e) => setAssignForm({ ...assignForm, employeeId: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-500"
            >
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp._id} value={emp._id}>
                  {emp.firstName} {emp.lastName} ({emp.employeeCode})
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAssignModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Confirm Assignment
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
