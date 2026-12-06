import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bus,
  CreditCard,
  Download,
  Home,
  Mail,
  Pencil,
  Phone,
  Plus,
  Search,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { AVATARS } from '../data/mockData';
import { Avatar } from '../components/ui/Avatar';
import { AvatarPicker } from '../components/ui/AvatarPicker';
import { RealisticQRCode } from '../components/ui/RealisticQRCode';
import { RealisticReportCardModal } from '../components/academics/RealisticReportCardModal';
import {
  CheckoutOrder,
  RazorpayCheckoutModal,
} from '../components/payments/RazorpayCheckoutModal';
import { StudentRecord } from '../types/school';

export const StudentsPage: React.FC = () => {
  const {
    students,
    addStudent,
    updateStudent,
    deleteStudent,
    markFeePaid,
    can,
    selectedStudentId,
    setSelectedStudentId,
    activeRole,
    currentUser,
  } = useSchool();

  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [feeFilter, setFeeFilter] = useState<'All' | 'Paid' | 'Pending' | 'Overdue'>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<StudentRecord | null>(null);
  const [reportCardStudent, setReportCardStudent] = useState<StudentRecord | null>(null);
  const [checkoutOrder, setCheckoutOrder] = useState<CheckoutOrder | null>(null);
  const [pendingFeeId, setPendingFeeId] = useState<string | null>(null);

  const [formState, setFormState] = useState({
    name: '',
    avatar: AVATARS.studentGirl,
    gender: 'Female' as 'Female' | 'Male',
    className: 'Class 10',
    section: 'A',
    guardianName: '',
    guardianPhone: '+91 98490 ',
    house: 'Nilgiri' as StudentRecord['house'],
    feePlanAmount: 32500,
    payMode: 'gateway' as 'gateway' | 'later',
  });

  const [editForm, setEditForm] = useState({
    name: '',
    avatar: AVATARS.studentGirl,
    gender: 'Female' as 'Female' | 'Male',
    className: 'Class 10',
    section: 'A',
    guardianName: '',
    guardianPhone: '',
    house: 'Nilgiri' as StudentRecord['house'],
    attendancePct: 95,
    feeStatus: 'Paid' as StudentRecord['feeStatus'],
    feeBalance: 0,
  });

  const scopedStudents = useMemo(() => {
    if (activeRole === 'student' || activeRole === 'parent') {
      const own = students.filter((s) => s.id === currentUser.linkedStudentId);
      return own.length > 0 ? own : students.slice(0, 1);
    }
    return students;
  }, [activeRole, currentUser.linkedStudentId, students]);

  const filtered = useMemo(() => {
    return scopedStudents.filter((s) => {
      const q = search.trim().toLowerCase();
      const matchesQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.rollNo.toLowerCase().includes(q);
      const matchesClass = classFilter === 'All' || s.className === classFilter;
      const matchesFee = feeFilter === 'All' || s.feeStatus === feeFilter;
      return matchesQ && matchesClass && matchesFee;
    });
  }, [scopedStudents, search, classFilter, feeFilter]);

  const selectedStudent = useMemo(
    () => students.find((s) => s.id === selectedStudentId) || null,
    [students, selectedStudentId]
  );

  const openEditModal = (stu: StudentRecord) => {
    setEditingStudent(stu);
    setEditForm({
      name: stu.name,
      avatar: stu.avatar || AVATARS.studentGirl,
      gender: stu.gender,
      className: stu.className,
      section: stu.section,
      guardianName: stu.guardianName,
      guardianPhone: stu.guardianPhone,
      house: stu.house,
      attendancePct: stu.attendancePct,
      feeStatus: stu.feeStatus,
      feeBalance: stu.feeBalance,
    });
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStudent || !editForm.name.trim()) return;
    updateStudent(editingStudent.id, {
      name: editForm.name.trim(),
      avatar: editForm.avatar,
      gender: editForm.gender,
      className: editForm.className,
      section: editForm.section,
      guardianName: editForm.guardianName.trim(),
      guardianPhone: editForm.guardianPhone.trim(),
      house: editForm.house,
      attendancePct: Number(editForm.attendancePct),
      feeStatus: editForm.feeStatus,
      feeBalance: editForm.feeStatus === 'Paid' ? 0 : Number(editForm.feeBalance),
    });
    setEditingStudent(null);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim()) return;
    const created = addStudent(
      {
        rollNo: `${formState.className.replace('Class ', '')}${formState.section}-${Math.floor(15 + Math.random() * 40)}`,
        name: formState.name.trim(),
        avatar: formState.avatar,
        gender: formState.gender,
        className: formState.className,
        section: formState.section,
        guardianName: formState.guardianName.trim() || 'Guardian Name',
        guardianPhone: formState.guardianPhone.trim(),
        email: `${formState.name.toLowerCase().replace(/\s+/g, '.')}@vidyadesk.edu.in`,
        attendancePct: 96.0,
        marksTotal: 525,
        maxMarks: 600,
        percentage: 88,
        feeStatus: 'Pending',
        feeBalance: formState.feePlanAmount,
        house: formState.house,
        admissionDate: '06 Dec 2026',
        subjectScores: [
          { subject: 'Mathematics', marks: 90, max: 100 },
          { subject: 'Science', marks: 88, max: 100 },
          { subject: 'English', marks: 87, max: 100 },
          { subject: 'Social Science', marks: 85, max: 100 },
          { subject: 'Hindi / Telugu', marks: 86, max: 100 },
          { subject: 'Computer Appl.', marks: 89, max: 100 },
        ],
      },
      { amount: formState.feePlanAmount, paidNow: false }
    );

    const studentLabel = formState.name.trim();
    const classLabel = `${formState.className}-${formState.section}`;
    const amount = formState.feePlanAmount;
    const payNow = formState.payMode === 'gateway';

    setShowAddModal(false);
    setFormState({
      name: '',
      avatar: AVATARS.studentGirl,
      gender: 'Female',
      className: 'Class 10',
      section: 'A',
      guardianName: '',
      guardianPhone: '+91 98490 ',
      house: 'Nilgiri',
      feePlanAmount: 32500,
      payMode: 'gateway',
    });

    if (payNow) {
      setPendingFeeId(created.feeId);
      setCheckoutOrder({
        title: 'New Admission + Term 1 Fee',
        studentName: studentLabel,
        classLabel,
        amount,
      });
    }
  };

  // Student Inner Profile Detail View
  if (selectedStudent) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedStudentId(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Student Directory
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setReportCardStudent(selectedStudent)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EFEAFF] text-[#5B46F6] text-xs font-semibold hover:bg-indigo-100 cursor-pointer"
            >
              Official Report Card
            </button>
            {can('students', 'edit') && (
              <button
                type="button"
                onClick={() => openEditModal(selectedStudent)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit Profile &amp; Photo
              </button>
            )}
            {can('students', 'export') && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Print Student Dossier
              </button>
            )}
          </div>
        </div>

        {/* Profile Overview Banner */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <Avatar src={selectedStudent.avatar} name={selectedStudent.name} size="xl" />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-900">{selectedStudent.name}</h1>
                <span className="font-mono text-xs text-[#5B46F6] font-semibold">
                  {selectedStudent.id}
                </span>
              </div>
              <p className="text-sm text-slate-500">
                {selectedStudent.className} · Section {selectedStudent.section} · Roll{' '}
                <span className="font-mono">{selectedStudent.rollNo}</span> · {selectedStudent.house} House
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  {selectedStudent.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  {selectedStudent.guardianPhone}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
            <div className="grid grid-cols-3 gap-5">
              <div>
                <p className="text-xs text-slate-400">Attendance</p>
                <p className="text-xl font-bold text-slate-900 font-display tabular-nums mt-0.5">
                  {selectedStudent.attendancePct}%
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Aggregate</p>
                <p className="text-xl font-bold text-[#5B46F6] font-display tabular-nums mt-0.5">
                  {selectedStudent.percentage}%
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Fee Status</p>
                <p
                  className={`text-sm font-semibold mt-1.5 ${
                    selectedStudent.feeStatus === 'Paid'
                      ? 'text-emerald-700'
                      : selectedStudent.feeStatus === 'Pending'
                      ? 'text-amber-700'
                      : 'text-rose-600'
                  }`}
                >
                  {selectedStudent.feeStatus}
                </p>
              </div>
            </div>
            <div className="p-1.5 rounded-xl bg-[#F7F8FC] border border-slate-200 shrink-0">
              <RealisticQRCode
                value={`VIDYADESK|STUDENT|${selectedStudent.id}|${selectedStudent.name}`}
                size={58}
                label={`ID QR for ${selectedStudent.name}`}
              />
            </div>
          </div>
        </div>

        {/* Guardian + Campus Allocation + Academic Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 bg-white border border-slate-200/80 rounded-2xl p-6 space-y-5">
            <h2 className="text-base font-bold text-slate-900">Guardian &amp; Campus Details</h2>
            <dl className="space-y-3.5 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2.5">
                <dt className="text-slate-500">Guardian</dt>
                <dd className="font-medium text-slate-900">{selectedStudent.guardianName}</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2.5">
                <dt className="text-slate-500">Admission Date</dt>
                <dd className="font-mono text-xs text-slate-800">{selectedStudent.admissionDate}</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2.5">
                <dt className="text-slate-500 flex items-center gap-1.5">
                  <Bus className="w-3.5 h-3.5 text-slate-400" />
                  Transport
                </dt>
                <dd className="font-medium text-slate-900">
                  {selectedStudent.transportRoute || 'Day Scholar (Private)'}
                </dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2.5">
                <dt className="text-slate-500 flex items-center gap-1.5">
                  <Home className="w-3.5 h-3.5 text-slate-400" />
                  Hostel Room
                </dt>
                <dd className="font-medium text-slate-900">
                  {selectedStudent.hostelRoom || 'Non-Resident'}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Fee Balance</dt>
                <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                  ₹{selectedStudent.feeBalance.toLocaleString('en-IN')}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-base font-bold text-slate-900">Subject-Wise Performance</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Half-Yearly Term Assessment · Total {selectedStudent.marksTotal} /{' '}
                  {selectedStudent.maxMarks}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {selectedStudent.subjectScores.map((sub) => (
                <div key={sub.subject} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-800">{sub.subject}</span>
                    <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                      {sub.marks} / {sub.max}
                    </span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#5B46F6] rounded-full transition-all duration-300"
                      style={{ width: `${(sub.marks / sub.max) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <RealisticReportCardModal
          student={reportCardStudent}
          onClose={() => setReportCardStudent(null)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Students Directory</h1>
          <p className="text-sm text-slate-500 mt-1">
            {activeRole === 'student' || activeRole === 'parent'
              ? 'Viewing linked student profile and academic standing'
              : `Manage ${students.length} enrolled scholars across Classes 06–12`}
          </p>
        </div>

        {can('students', 'create') && (
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B46F6] text-white text-sm font-medium hover:bg-[#4B36E0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <UserPlus className="w-4 h-4" />
            Admit Student
          </button>
        )}
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by student name, ID, roll..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-[#F7F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#5B46F6]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by class"
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 focus:outline-none focus:border-[#5B46F6]"
            >
              <option value="All">All Classes</option>
              <option value="Class 06">Class 06</option>
              <option value="Class 07">Class 07</option>
              <option value="Class 08">Class 08</option>
              <option value="Class 09">Class 09</option>
              <option value="Class 10">Class 10</option>
              <option value="Class 11">Class 11</option>
              <option value="Class 12">Class 12</option>
            </select>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F7F8FC] border border-slate-200/80">
              {(['All', 'Paid', 'Pending', 'Overdue'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFeeFilter(status)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    feeFilter === status
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Students Table */}
        {filtered.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-medium text-slate-400">
                  <th className="pb-3 pr-4">Student</th>
                  <th className="pb-3 pr-4">Class &amp; Roll</th>
                  <th className="pb-3 pr-4">Guardian</th>
                  <th className="pb-3 pr-4 text-right">Attendance</th>
                  <th className="pb-3 pr-4 text-right">Marks</th>
                  <th className="pb-3 pr-4">Fee Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((stu) => (
                  <tr key={stu.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-3">
                        <Avatar src={stu.avatar} name={stu.name} size="md" />
                        <div>
                          <p className="font-semibold text-slate-900">{stu.name}</p>
                          <p className="text-xs font-mono text-slate-400 tabular-nums">{stu.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-slate-600">
                      {stu.className}-{stu.section} · <span className="font-mono">{stu.rollNo}</span>
                    </td>
                    <td className="py-3.5 pr-4">
                      <p className="text-xs font-medium text-slate-800">{stu.guardianName}</p>
                      <p className="text-[11px] font-mono text-slate-400">{stu.guardianPhone}</p>
                    </td>
                    <td className="py-3.5 pr-4 text-right font-mono text-xs font-medium text-slate-700 tabular-nums">
                      {stu.attendancePct}%
                    </td>
                    <td className="py-3.5 pr-4 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      {stu.percentage}%
                    </td>
                    <td className="py-3.5 pr-4">
                      <span
                        className={`text-xs font-semibold ${
                          stu.feeStatus === 'Paid'
                            ? 'text-emerald-700'
                            : stu.feeStatus === 'Pending'
                            ? 'text-amber-700'
                            : 'text-rose-600'
                        }`}
                      >
                        {stu.feeStatus}
                      </span>
                    </td>
                    <td className="py-3.5 text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedStudentId(stu.id)}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-[#5B46F6] hover:text-[#5B46F6] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Dossier
                        </button>
                        {can('students', 'edit') && (
                          <>
                            <button
                              type="button"
                              onClick={() => openEditModal(stu)}
                              className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-[#5B46F6] hover:border-[#5B46F6] cursor-pointer"
                              title="Edit student"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteStudent(stu.id)}
                              className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-300 cursor-pointer"
                              title="Remove student"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-800">No matching students found</p>
            <p className="text-xs text-slate-500">Try clearing your search or class filter.</p>
          </div>
        )}
      </div>

      {/* Admit Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">New Student Admission</h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3.5">
              <AvatarPicker
                value={formState.avatar}
                name={formState.name || 'Student'}
                onChange={(avatar) => setFormState({ ...formState, avatar })}
              />

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="e.g. Siddharth Sharma"
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#5B46F6]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Gender</label>
                  <select
                    value={formState.gender}
                    onChange={(e) =>
                      setFormState({ ...formState, gender: e.target.value as 'Female' | 'Male' })
                    }
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Class</label>
                  <select
                    value={formState.className}
                    onChange={(e) => setFormState({ ...formState, className: e.target.value })}
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="Class 08">Class 08</option>
                    <option value="Class 09">Class 09</option>
                    <option value="Class 10">Class 10</option>
                    <option value="Class 11">Class 11</option>
                    <option value="Class 12">Class 12</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Section</label>
                  <select
                    value={formState.section}
                    onChange={(e) => setFormState({ ...formState, section: e.target.value })}
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="A">A</option>
                    <option value="B">B</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Guardian Name
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.guardianName}
                    onChange={(e) => setFormState({ ...formState, guardianName: e.target.value })}
                    placeholder="e.g. Mahesh Sharma"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Guardian Phone
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.guardianPhone}
                    onChange={(e) => setFormState({ ...formState, guardianPhone: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Admission Fee Plan
                  </label>
                  <select
                    value={formState.feePlanAmount}
                    onChange={(e) =>
                      setFormState({ ...formState, feePlanAmount: Number(e.target.value) })
                    }
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-xs font-medium"
                  >
                    <option value={32500}>Admission + Term 1 (₹32,500)</option>
                    <option value={48500}>Annual Plan + Lab (₹48,500)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Parent Fee Action
                  </label>
                  <select
                    value={formState.payMode}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        payMode: e.target.value as 'gateway' | 'later',
                      })
                    }
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-xs font-medium"
                  >
                    <option value="gateway">Pay Now via Razorpay</option>
                    <option value="later">Send Invoice Link</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  {formState.payMode === 'gateway' ? (
                    <CreditCard className="w-3.5 h-3.5" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                  {formState.payMode === 'gateway' ? 'Admit & Collect Fee' : 'Confirm Admission'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Edit Student Record</h2>
              <button
                type="button"
                onClick={() => setEditingStudent(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-3.5">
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
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#5B46F6]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Class</label>
                  <select
                    value={editForm.className}
                    onChange={(e) => setEditForm({ ...editForm, className: e.target.value })}
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="Class 06">Class 06</option>
                    <option value="Class 08">Class 08</option>
                    <option value="Class 09">Class 09</option>
                    <option value="Class 10">Class 10</option>
                    <option value="Class 11">Class 11</option>
                    <option value="Class 12">Class 12</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Section</label>
                  <select
                    value={editForm.section}
                    onChange={(e) => setEditForm({ ...editForm, section: e.target.value })}
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="A">A</option>
                    <option value="B">B</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">House</label>
                  <select
                    value={editForm.house}
                    onChange={(e) =>
                      setEditForm({ ...editForm, house: e.target.value as StudentRecord['house'] })
                    }
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="Aravalli">Aravalli</option>
                    <option value="Nilgiri">Nilgiri</option>
                    <option value="Shivalik">Shivalik</option>
                    <option value="Udaygiri">Udaygiri</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Guardian Name
                  </label>
                  <input
                    required
                    type="text"
                    value={editForm.guardianName}
                    onChange={(e) => setEditForm({ ...editForm, guardianName: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Guardian Phone
                  </label>
                  <input
                    required
                    type="text"
                    value={editForm.guardianPhone}
                    onChange={(e) => setEditForm({ ...editForm, guardianPhone: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Attendance (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={editForm.attendancePct}
                    onChange={(e) =>
                      setEditForm({ ...editForm, attendancePct: Number(e.target.value) })
                    }
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Fee Status</label>
                  <select
                    value={editForm.feeStatus}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        feeStatus: e.target.value as StudentRecord['feeStatus'],
                      })
                    }
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingStudent(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <RazorpayCheckoutModal
        open={!!checkoutOrder}
        order={checkoutOrder}
        onClose={() => {
          setCheckoutOrder(null);
          setPendingFeeId(null);
        }}
        onSuccess={(method, txnId) => {
          if (pendingFeeId) {
            markFeePaid(pendingFeeId, method, txnId);
          }
        }}
      />
    </div>
  );
};
