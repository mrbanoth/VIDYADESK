import React, { useMemo, useState } from 'react';
import { Award, BookOpen, Mail, Pencil, Phone, Plus, Search, Trash2, X } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { AVATARS } from '../data/mockData';
import { Avatar } from '../components/ui/Avatar';
import { AvatarPicker } from '../components/ui/AvatarPicker';
import { TeacherRecord } from '../types/school';

export const TeachersPage: React.FC = () => {
  const { teachers, addTeacher, updateTeacher, deleteTeacher, can, activeRole } = useSchool();
  const isFinanceOrAdmin = activeRole === 'admin' || activeRole === 'accountant';
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherRecord | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<TeacherRecord | null>(null);

  const [form, setForm] = useState({
    name: '',
    avatar: AVATARS.teacherFemale,
    department: 'Mathematics',
    designation: 'TGT Mathematics',
    qualification: 'M.Sc., B.Ed.',
    phone: '+91 98490 ',
    weeklyPeriods: 22,
    salaryMonthly: 52000,
  });

  const [editForm, setEditForm] = useState({
    name: '',
    avatar: AVATARS.teacherFemale,
    department: 'Mathematics',
    designation: '',
    qualification: '',
    phone: '',
    weeklyPeriods: 22,
    salaryMonthly: 52000,
    status: 'Active' as TeacherRecord['status'],
  });

  const departments = useMemo(
    () => ['All', ...Array.from(new Set(teachers.map((t) => t.department)))],
    [teachers]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return teachers.filter((t) => {
      const matchesQ =
        !q || t.name.toLowerCase().includes(q) || t.department.toLowerCase().includes(q);
      const matchesDept = deptFilter === 'All' || t.department === deptFilter;
      return matchesQ && matchesDept;
    });
  }, [teachers, search, deptFilter]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    addTeacher({
      empId: `EMP-2026-${Math.floor(30 + Math.random() * 60)}`,
      name: form.name.trim(),
      avatar: form.avatar,
      department: form.department,
      designation: form.designation,
      qualification: form.qualification,
      email: `${form.name.toLowerCase().replace(/\s+/g, '.')}@vidyadesk.edu.in`,
      phone: form.phone,
      assignedClasses: ['Class 09-A', 'Class 10-B'],
      weeklyPeriods: Number(form.weeklyPeriods),
      experienceYears: 5,
      salaryMonthly: Number(form.salaryMonthly),
      status: 'Active',
    });
    setShowAdd(false);
    setForm({
      name: '',
      avatar: AVATARS.teacherFemale,
      department: 'Mathematics',
      designation: 'TGT Mathematics',
      qualification: 'M.Sc., B.Ed.',
      phone: '+91 98490 ',
      weeklyPeriods: 22,
      salaryMonthly: 52000,
    });
  };

  const openEdit = (teacher: TeacherRecord) => {
    setEditingTeacher(teacher);
    setEditForm({
      name: teacher.name,
      avatar: teacher.avatar || AVATARS.teacherFemale,
      department: teacher.department,
      designation: teacher.designation,
      qualification: teacher.qualification,
      phone: teacher.phone,
      weeklyPeriods: teacher.weeklyPeriods,
      salaryMonthly: teacher.salaryMonthly,
      status: teacher.status,
    });
  };

  const handleEditSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTeacher || !editForm.name.trim()) return;
    updateTeacher(editingTeacher.id, {
      name: editForm.name.trim(),
      avatar: editForm.avatar,
      department: editForm.department.trim(),
      designation: editForm.designation.trim(),
      qualification: editForm.qualification.trim(),
      phone: editForm.phone.trim(),
      weeklyPeriods: Number(editForm.weeklyPeriods),
      salaryMonthly: Number(editForm.salaryMonthly),
      status: editForm.status,
    });
    if (selectedTeacher?.id === editingTeacher.id) {
      setSelectedTeacher({
        ...editingTeacher,
        ...editForm,
      });
    }
    setEditingTeacher(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Faculty &amp; Teachers</h1>
          <p className="text-sm text-slate-500 mt-1">
            Academic departments, weekly teaching workloads, and class mentors
          </p>
        </div>

        {can('teachers', 'create') && (
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B46F6] text-white text-sm font-medium hover:bg-[#4B36E0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            Add Faculty
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search faculty or subject..."
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-[#F7F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#5B46F6]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {departments.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setDeptFilter(dept)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                deptFilter === dept
                  ? 'bg-[#EFEAFF] text-[#5B46F6]'
                  : 'bg-[#F7F8FC] text-slate-600 hover:text-slate-900'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Faculty Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((teacher) => (
          <div
            key={teacher.id}
            className="bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <Avatar src={teacher.avatar} name={teacher.name} size="lg" />
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-slate-900 truncate">{teacher.name}</h3>
                  <p className="text-xs text-slate-500 truncate">{teacher.designation}</p>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">{teacher.empId}</p>
                </div>
              </div>
              <span
                className={`text-xs font-semibold shrink-0 ${
                  teacher.status === 'Active' ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {teacher.status}
              </span>
            </div>

            <div className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3.5">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Department</span>
                <span className="font-medium text-slate-800">{teacher.department}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Classes</span>
                <span className="font-medium text-slate-800 truncate max-w-[180px]">
                  {teacher.assignedClasses.join(', ')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Weekly Load</span>
                <span className="font-mono font-semibold text-slate-800 tabular-nums">
                  {teacher.weeklyPeriods} periods
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <div className="flex items-center gap-1.5">
                {can('teachers', 'edit') && (
                  <>
                    <button
                      type="button"
                      onClick={() => openEdit(teacher)}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-[#5B46F6] hover:border-[#5B46F6] cursor-pointer"
                      title="Edit faculty"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteTeacher(teacher.id)}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-300 cursor-pointer"
                      title="Remove faculty"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedTeacher(teacher)}
                className="text-xs font-semibold text-[#5B46F6] hover:underline cursor-pointer"
              >
                View Faculty Profile →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Teacher Profile Modal */}
      {selectedTeacher && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 space-y-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-4">
                <Avatar src={selectedTeacher.avatar} name={selectedTeacher.name} size="xl" />
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{selectedTeacher.name}</h2>
                  <p className="text-sm text-slate-500">{selectedTeacher.designation}</p>
                  <p className="text-xs font-mono text-[#5B46F6] mt-0.5">
                    {selectedTeacher.empId} · {selectedTeacher.department}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTeacher(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs border-y border-slate-100 py-4">
              <div className="flex items-center gap-2 text-slate-600">
                <Award className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{selectedTeacher.qualification}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <BookOpen className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{selectedTeacher.weeklyPeriods} periods / week</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="truncate">{selectedTeacher.email}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-mono">{selectedTeacher.phone}</span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700">Assigned Classes</p>
              <p className="text-sm text-slate-600">
                {selectedTeacher.assignedClasses.join(' · ')}
              </p>
            </div>

            {isFinanceOrAdmin && (
              <div className="rounded-xl bg-[#F7F8FC] p-3.5 flex items-center justify-between text-sm">
                <span className="text-slate-600">Monthly Remuneration</span>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  ₹{selectedTeacher.salaryMonthly.toLocaleString('en-IN')}
                </span>
              </div>
            )}

            {can('teachers', 'edit') && (
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => openEdit(selectedTeacher)}
                  className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  Edit Faculty &amp; Photo
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add Faculty Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Onboard Faculty Member</h2>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAdd} className="space-y-3.5">
              <AvatarPicker
                value={form.avatar}
                name={form.name || 'Faculty'}
                onChange={(avatar) => setForm({ ...form, avatar })}
              />

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Lakshmi Narasimhan"
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Department</label>
                  <input
                    required
                    type="text"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Designation</label>
                  <input
                    required
                    type="text"
                    value={form.designation}
                    onChange={(e) => setForm({ ...form, designation: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Qualification</label>
                  <input
                    required
                    type="text"
                    value={form.qualification}
                    onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Phone</label>
                  <input
                    required
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  Save Faculty
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Faculty Modal */}
      {editingTeacher && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Edit Faculty Member</h2>
              <button
                type="button"
                onClick={() => setEditingTeacher(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleEditSave} className="space-y-3.5">
              <AvatarPicker
                value={editForm.avatar}
                name={editForm.name}
                onChange={(avatar) => setEditForm({ ...editForm, avatar })}
              />

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Department</label>
                  <input
                    required
                    type="text"
                    value={editForm.department}
                    onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Designation</label>
                  <input
                    required
                    type="text"
                    value={editForm.designation}
                    onChange={(e) => setEditForm({ ...editForm, designation: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Status</label>
                  <select
                    value={editForm.status}
                    onChange={(e) =>
                      setEditForm({ ...editForm, status: e.target.value as TeacherRecord['status'] })
                    }
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Weekly Periods</label>
                  <input
                    type="number"
                    min={1}
                    max={40}
                    value={editForm.weeklyPeriods}
                    onChange={(e) =>
                      setEditForm({ ...editForm, weeklyPeriods: Number(e.target.value) })
                    }
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
              </div>

              {isFinanceOrAdmin && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Monthly Salary (₹)
                  </label>
                  <input
                    type="number"
                    value={editForm.salaryMonthly}
                    onChange={(e) =>
                      setEditForm({ ...editForm, salaryMonthly: Number(e.target.value) })
                    }
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingTeacher(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  Save Faculty
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
