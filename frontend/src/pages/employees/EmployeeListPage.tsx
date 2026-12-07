import React, { useEffect, useState } from "react";
import { Plus, Download, UserCheck, ShieldAlert, Eye, Edit3, UserX } from "lucide-react";
import { DataTable, Column } from "../../components/common/DataTable.js";
import { Badge } from "../../components/common/Badge.js";
import { Modal } from "../../components/common/Modal.js";
import { Employee } from "../../types/index.js";
import { api } from "../../services/api.js";
import { useNotification } from "../../context/NotificationContext.js";

export const EmployeeListPage: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedEmp, setSelectedEmp] = useState<Employee | null>(null);

  // Edit fields
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingEmp, setEditingEmp] = useState<Employee | null>(null);
  const [editFormData, setEditFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    departmentId: "",
    designationId: "",
    employmentStatus: "ACTIVE",
  });

  // Form fields
  const [formData, setFormData] = useState({
    employeeCode: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    departmentId: "",
    designationId: "",
    joiningDate: new Date().toISOString().split("T")[0],
  });

  const [departments, setDepartments] = useState<any[]>([]);
  const [designations, setDesignations] = useState<any[]>([]);

  const { success, error } = useNotification();

  const fetchEmployees = async () => {
    try {
      const res = await api.get<{ success: boolean; employees: Employee[] }>("/employees");
      setEmployees(res.employees);

      const deptRes = await api.get<{ success: boolean; data: any[] }>("/departments");
      setDepartments(deptRes.data);

      const desigRes = await api.get<{ success: boolean; data: any[] }>("/designations");
      setDesignations(desigRes.data);
    } catch (err: any) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/employees", formData);
      success("Employee created successfully!");
      setIsAddOpen(false);
      fetchEmployees();
    } catch (err: any) {
      error(err.message || "Failed to create employee");
    }
  };

  const handleOpenEdit = (emp: Employee) => {
    setEditingEmp(emp);
    setEditFormData({
      firstName: emp.firstName,
      lastName: emp.lastName,
      email: emp.email,
      phone: emp.phone || "",
      departmentId: (emp.departmentId as any)?._id || (emp.departmentId as any) || "",
      designationId: (emp.designationId as any)?._id || (emp.designationId as any) || "",
      employmentStatus: emp.employmentStatus || "ACTIVE",
    });
    setIsEditOpen(true);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEmp) return;
    try {
      await api.put(`/employees/${editingEmp._id}`, editFormData);
      success("Employee updated successfully!");
      setIsEditOpen(false);
      fetchEmployees();
    } catch (err: any) {
      error(err.message || "Failed to update employee");
    }
  };

  const handleToggleStatus = async (emp: Employee) => {
    try {
      const isDeactivating = emp.employmentStatus === "ACTIVE";
      await api.patch(`/employees/${emp._id}/deactivate`, {
        reason: isDeactivating ? "Deactivated by Administrator" : "Reactivated by Administrator",
      });
      success(`Employee ${isDeactivating ? "deactivated" : "reactivated"} successfully!`);
      fetchEmployees();
    } catch (err: any) {
      error(err.message || "Failed to update employee status");
    }
  };

  const handleExportCsv = () => {
    window.open("/api/employees/export/csv", "_blank");
  };

  const columns: Column<Employee>[] = [
    {
      header: "Employee",
      accessorKey: "employeeCode",
      sortable: true,
      cell: (emp) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 font-bold flex items-center justify-center text-xs border border-indigo-200">
            {emp.firstName[0]}{emp.lastName[0]}
          </div>
          <div>
            <div className="font-bold text-slate-900">{emp.firstName} {emp.lastName}</div>
            <div className="text-[11px] text-slate-400">{emp.employeeCode} • {emp.email}</div>
          </div>
        </div>
      ),
    },
    {
      header: "Department",
      accessorKey: "departmentId.name",
      cell: (emp) => emp.departmentId?.name || "General",
    },
    {
      header: "Designation",
      accessorKey: "designationId.title",
      cell: (emp) => emp.designationId?.title || "Staff",
    },
    {
      header: "Status",
      accessorKey: "employmentStatus",
      cell: (emp) => (
        <Badge variant={emp.employmentStatus === "ACTIVE" ? "success" : "warning"}>
          {emp.employmentStatus}
        </Badge>
      ),
    },
    {
      header: "Actions",
      cell: (emp) => (
        <div className="flex items-center gap-1">
          <button
            onClick={() => setSelectedEmp(emp)}
            className="p-1.5 text-slate-500 hover:text-brand-600 hover:bg-slate-100 rounded-lg transition-colors"
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleOpenEdit(emp)}
            className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-slate-100 rounded-lg transition-colors"
            title="Edit Employee"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleToggleStatus(emp)}
            className={`p-1.5 rounded-lg transition-colors ${
              emp.employmentStatus === "ACTIVE"
                ? "text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                : "text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
            }`}
            title={emp.employmentStatus === "ACTIVE" ? "Deactivate Employee" : "Reactivate Employee"}
          >
            {emp.employmentStatus === "ACTIVE" ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Employee Directory</h1>
          <p className="text-xs text-slate-500 mt-1">Manage personnel, roles, assignments, and organizational records.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCsv}
            className="flex items-center gap-2 px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition-all shadow-sm"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => setIsAddOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-brand-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>Add Employee</span>
          </button>
        </div>
      </div>

      <DataTable columns={columns} data={employees} searchPlaceholder="Search employees by name, code, email..." isLoading={isLoading} />

      {/* Add Employee Modal */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Add New Employee" maxWidth="lg">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Employee Code</label>
              <input
                type="text"
                required
                placeholder="EMP-050"
                value={formData.employeeCode}
                onChange={(e) => setFormData({ ...formData, employeeCode: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Joining Date</label>
              <input
                type="date"
                required
                value={formData.joiningDate}
                onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">First Name</label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Last Name</label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Corporate Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Department</label>
              <select
                required
                value={formData.departmentId}
                onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              >
                <option value="">Select Department</option>
                {departments.map((d) => (
                  <option key={d._id} value={d._id}>{d.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Designation</label>
              <select
                required
                value={formData.designationId}
                onChange={(e) => setFormData({ ...formData, designationId: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              >
                <option value="">Select Designation</option>
                {designations.map((d) => (
                  <option key={d._id} value={d._id}>{d.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t">
            <button
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="px-4 py-2 border rounded-xl text-xs font-semibold hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold"
            >
              Save Employee
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Employee Modal */}
      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title="Edit Employee" maxWidth="lg">
        <form onSubmit={handleUpdate} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">First Name</label>
              <input
                type="text"
                required
                value={editFormData.firstName}
                onChange={(e) => setEditFormData({ ...editFormData, firstName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Last Name</label>
              <input
                type="text"
                required
                value={editFormData.lastName}
                onChange={(e) => setEditFormData({ ...editFormData, lastName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Corporate Email</label>
              <input
                type="email"
                required
                value={editFormData.email}
                onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
              <input
                type="text"
                value={editFormData.phone}
                onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Department</label>
              <select
                required
                value={editFormData.departmentId}
                onChange={(e) => setEditFormData({ ...editFormData, departmentId: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              >
                <option value="">Select Department</option>
                {departments.map((d) => (
                  <option key={d._id} value={d._id}>{d.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Designation</label>
              <select
                required
                value={editFormData.designationId}
                onChange={(e) => setEditFormData({ ...editFormData, designationId: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              >
                <option value="">Select Designation</option>
                {designations.map((d) => (
                  <option key={d._id} value={d._id}>{d.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Employment Status</label>
            <select
              value={editFormData.employmentStatus}
              onChange={(e) => setEditFormData({ ...editFormData, employmentStatus: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
            >
              <option value="ACTIVE">ACTIVE</option>
              <option value="PROBATION">PROBATION</option>
              <option value="NOTICE_PERIOD">NOTICE_PERIOD</option>
              <option value="TERMINATED">TERMINATED</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t">
            <button
              type="button"
              onClick={() => setIsEditOpen(false)}
              className="px-4 py-2 border rounded-xl text-xs font-semibold hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold"
            >
              Update Employee
            </button>
          </div>
        </form>
      </Modal>

      {/* Employee Detail Modal */}
      {selectedEmp && (
        <Modal isOpen={!!selectedEmp} onClose={() => setSelectedEmp(null)} title="Employee Profile" maxWidth="lg">
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
              <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-700 font-extrabold text-xl flex items-center justify-center border border-brand-200">
                {selectedEmp.firstName[0]}{selectedEmp.lastName[0]}
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">{selectedEmp.firstName} {selectedEmp.lastName}</h4>
                <div className="text-xs text-slate-500">{selectedEmp.employeeCode} • {selectedEmp.email}</div>
                <div className="mt-1 flex gap-2">
                  <Badge variant="success">{selectedEmp.employmentStatus}</Badge>
                  <Badge variant="neutral">{selectedEmp.employmentType}</Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-slate-400 font-medium">Department</div>
                <div className="font-bold text-slate-800 mt-0.5">{selectedEmp.departmentId?.name || "N/A"}</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-slate-400 font-medium">Designation</div>
                <div className="font-bold text-slate-800 mt-0.5">{selectedEmp.designationId?.title || "N/A"}</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-slate-400 font-medium">Joining Date</div>
                <div className="font-bold text-slate-800 mt-0.5">
                  {selectedEmp.joiningDate ? new Date(selectedEmp.joiningDate).toLocaleDateString() : "N/A"}
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-slate-400 font-medium">Phone</div>
                <div className="font-bold text-slate-800 mt-0.5">{selectedEmp.phone || "Not recorded"}</div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
