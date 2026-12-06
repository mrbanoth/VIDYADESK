import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Download,
  FileSpreadsheet,
  Pencil,
  Plus,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { AVATARS } from '../data/mockData';
import { Avatar } from '../components/ui/Avatar';
import { AttendanceTrendBars } from '../components/ui/Infographics';
import { RealisticReportCardModal } from '../components/academics/RealisticReportCardModal';
import {
  AttendanceStatus,
  ClassRoomRecord,
  ExamScheduleItem,
  RoutineSlot,
  StudentRecord,
  SubjectRecord,
} from '../types/school';

export const ClassPage: React.FC = () => {
  const { classes, addClass, updateClass, deleteClass, can, navigate } = useSchool();
  const [floorFilter, setFloorFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<ClassRoomRecord | null>(null);

  const [form, setForm] = useState({
    className: 'Class 07',
    section: 'A',
    roomNo: '104',
    floor: 'Ground Floor',
    classTeacherName: 'Sunita Deshpande',
    totalStudents: 38,
    capacity: 42,
    subjectsCount: 6,
  });

  const floors = ['All', 'Ground Floor', 'First Floor', 'Second Floor', 'Third Floor'];
  const filtered = classes.filter((c) => floorFilter === 'All' || c.floor === floorFilter);

  const openAdd = () => {
    setEditing(null);
    setForm({
      className: 'Class 07',
      section: 'A',
      roomNo: '104',
      floor: 'Ground Floor',
      classTeacherName: 'Sunita Deshpande',
      totalStudents: 38,
      capacity: 42,
      subjectsCount: 6,
    });
    setShowModal(true);
  };

  const openEdit = (cls: ClassRoomRecord) => {
    setEditing(cls);
    setForm({
      className: cls.className,
      section: cls.section,
      roomNo: cls.roomNo,
      floor: cls.floor,
      classTeacherName: cls.classTeacherName,
      totalStudents: cls.totalStudents,
      capacity: cls.capacity,
      subjectsCount: cls.subjectsCount,
    });
    setShowModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      updateClass(editing.id, {
        ...form,
        totalStudents: Number(form.totalStudents),
        capacity: Number(form.capacity),
        subjectsCount: Number(form.subjectsCount),
      });
    } else {
      addClass({
        ...form,
        classTeacherAvatar: AVATARS.teacherFemale,
        totalStudents: Number(form.totalStudents),
        capacity: Number(form.capacity),
        subjectsCount: Number(form.subjectsCount),
      });
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Classes &amp; Sections</h1>
          <p className="text-sm text-slate-500 mt-1">
            Homeroom allocations, seat capacity, and assigned mentors
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1.5">
            {floors.map((fl) => (
              <button
                key={fl}
                type="button"
                onClick={() => setFloorFilter(fl)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  floorFilter === fl
                    ? 'bg-[#EFEAFF] text-[#5B46F6]'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {fl}
              </button>
            ))}
          </div>
          {can('class', 'create') && (
            <button
              type="button"
              onClick={openAdd}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Class
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((cls) => {
          const pct = Math.min(100, Math.round((cls.totalStudents / Math.max(1, cls.capacity)) * 100));
          return (
            <div
              key={cls.id}
              className="bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {cls.className} · Section {cls.section}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Room {cls.roomNo} · {cls.floor}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-mono text-xs font-semibold text-[#5B46F6] tabular-nums mr-1">
                    {cls.subjectsCount} Sub
                  </span>
                  {can('class', 'edit') && (
                    <>
                      <button
                        type="button"
                        onClick={() => openEdit(cls)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-[#5B46F6] hover:bg-slate-50 cursor-pointer"
                        title="Edit class"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteClass(cls.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title="Delete class"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 py-3 border-y border-slate-100">
                <Avatar src={cls.classTeacherAvatar} name={cls.classTeacherName} size="sm" />
                <div>
                  <p className="text-xs text-slate-400">Class Mentor</p>
                  <p className="text-sm font-medium text-slate-800">{cls.classTeacherName}</p>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    Seat Occupancy
                  </span>
                  <span className="font-mono font-semibold text-slate-800 tabular-nums">
                    {cls.totalStudents} / {cls.capacity} ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#5B46F6] rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/routine')}
                  className="text-xs font-semibold text-[#5B46F6] hover:underline cursor-pointer"
                >
                  Class Routine
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/attendance')}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Open Attendance →
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {editing ? 'Edit Class & Section' : 'Add New Class Section'}
              </h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Class</label>
                  <input
                    required
                    type="text"
                    value={form.className}
                    onChange={(e) => setForm({ ...form, className: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Section</label>
                  <input
                    required
                    type="text"
                    value={form.section}
                    onChange={(e) => setForm({ ...form, section: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Room No</label>
                  <input
                    required
                    type="text"
                    value={form.roomNo}
                    onChange={(e) => setForm({ ...form, roomNo: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Floor</label>
                  <select
                    value={form.floor}
                    onChange={(e) => setForm({ ...form, floor: e.target.value })}
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    <option>Ground Floor</option>
                    <option>First Floor</option>
                    <option>Second Floor</option>
                    <option>Third Floor</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Class Mentor</label>
                <input
                  required
                  type="text"
                  value={form.classTeacherName}
                  onChange={(e) => setForm({ ...form, classTeacherName: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Enrolled</label>
                  <input
                    type="number"
                    value={form.totalStudents}
                    onChange={(e) => setForm({ ...form, totalStudents: Number(e.target.value) })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Capacity</label>
                  <input
                    type="number"
                    value={form.capacity}
                    onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Subjects</label>
                  <input
                    type="number"
                    value={form.subjectsCount}
                    onChange={(e) => setForm({ ...form, subjectsCount: Number(e.target.value) })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  {editing ? 'Save Changes' : 'Add Class'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export const SubjectPage: React.FC = () => {
  const { subjects, addSubject, updateSubject, deleteSubject, can } = useSchool();
  const [dept, setDept] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<SubjectRecord | null>(null);
  const [form, setForm] = useState({
    code: 'PHY-10',
    name: '',
    department: 'Sciences',
    classes: 'Class 09–12',
    leadTeacher: 'Raghavendra Kulkarni',
    weeklyHours: 5,
    syllabusProgress: 75,
    enrolledCount: 240,
  });

  const depts = ['All', 'Mathematics', 'Sciences', 'Languages', 'Technology', 'Humanities'];
  const filtered = subjects.filter((s) => dept === 'All' || s.department === dept);

  const openAdd = () => {
    setEditing(null);
    setForm({
      code: `SUB-${Math.floor(10 + Math.random() * 89)}`,
      name: '',
      department: 'Sciences',
      classes: 'Class 09–10',
      leadTeacher: 'Sunita Deshpande',
      weeklyHours: 5,
      syllabusProgress: 70,
      enrolledCount: 220,
    });
    setShowModal(true);
  };

  const openEdit = (sub: SubjectRecord) => {
    setEditing(sub);
    setForm({
      code: sub.code,
      name: sub.name,
      department: sub.department,
      classes: sub.classes,
      leadTeacher: sub.leadTeacher,
      weeklyHours: sub.weeklyHours,
      syllabusProgress: sub.syllabusProgress,
      enrolledCount: sub.enrolledCount,
    });
    setShowModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const payload = {
      ...form,
      name: form.name.trim(),
      weeklyHours: Number(form.weeklyHours),
      syllabusProgress: Number(form.syllabusProgress),
      enrolledCount: Number(form.enrolledCount),
    };
    if (editing) {
      updateSubject(editing.id, payload);
    } else {
      addSubject(payload);
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Subjects &amp; Syllabus</h1>
          <p className="text-sm text-slate-500 mt-1">
            CBSE curriculum catalog, lead faculty, and term completion pacing
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1.5">
            {depts.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDept(d)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  dept === d
                    ? 'bg-[#EFEAFF] text-[#5B46F6]'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          {can('subject', 'create') && (
            <button
              type="button"
              onClick={openAdd}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Subject
            </button>
          )}
        </div>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 text-xs font-medium text-slate-400">
              <th className="pb-3 pr-4">Code</th>
              <th className="pb-3 pr-4">Subject Name</th>
              <th className="pb-3 pr-4">Scope</th>
              <th className="pb-3 pr-4">Lead Faculty</th>
              <th className="pb-3 pr-4 text-right">Hrs/Wk</th>
              <th className="pb-3 pr-4 text-right">Enrolled</th>
              <th className="pb-3 w-44">Syllabus Progress</th>
              {can('subject', 'edit') && <th className="pb-3 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.map((sub) => (
              <tr key={sub.id} className="hover:bg-slate-50/70 transition-colors">
                <td className="py-4 pr-4 font-mono text-xs font-semibold text-[#5B46F6]">
                  {sub.code}
                </td>
                <td className="py-4 pr-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 text-[#5B46F6] flex items-center justify-center shrink-0">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{sub.name}</p>
                      <p className="text-xs text-slate-400">{sub.department}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 pr-4 text-xs text-slate-600">{sub.classes}</td>
                <td className="py-4 pr-4 text-xs font-medium text-slate-800">{sub.leadTeacher}</td>
                <td className="py-4 pr-4 text-right font-mono text-xs text-slate-700 tabular-nums">
                  {sub.weeklyHours}h
                </td>
                <td className="py-4 pr-4 text-right font-mono text-xs text-slate-700 tabular-nums">
                  {sub.enrolledCount.toLocaleString('en-IN')}
                </td>
                <td className="py-4 pr-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${sub.syllabusProgress}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums w-9 text-right">
                      {sub.syllabusProgress}%
                    </span>
                  </div>
                </td>
                {can('subject', 'edit') && (
                  <td className="py-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(sub)}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-[#5B46F6] cursor-pointer"
                        title="Edit subject"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteSubject(sub.id)}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-rose-600 cursor-pointer"
                        title="Delete subject"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {editing ? 'Edit Subject' : 'Add Curriculum Subject'}
              </h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-3">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Code</label>
                  <input
                    required
                    type="text"
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Subject Name</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Applied Physics"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Department</label>
                  <select
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    {depts.filter((d) => d !== 'All').map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Lead Teacher</label>
                  <input
                    required
                    type="text"
                    value={form.leadTeacher}
                    onChange={(e) => setForm({ ...form, leadTeacher: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Syllabus Progress ({form.syllabusProgress}%)
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={form.syllabusProgress}
                    onChange={(e) => setForm({ ...form, syllabusProgress: Number(e.target.value) })}
                    className="w-full accent-[#5B46F6]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Hours / Week</label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={form.weeklyHours}
                    onChange={(e) => setForm({ ...form, weeklyHours: Number(e.target.value) })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  {editing ? 'Save Changes' : 'Add Subject'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export const RoutinePage: React.FC = () => {
  const { routine, addRoutineSlot, updateRoutineSlot, deleteRoutineSlot, can } = useSchool();
  const [cls, setCls] = useState('Class 10');
  const [sec, setSec] = useState('A');
  const [toast, setToast] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<RoutineSlot | null>(null);
  const [form, setForm] = useState({
    day: 'Monday' as RoutineSlot['day'],
    period: 1,
    timeRange: '09:00 – 09:45',
    subject: 'Mathematics',
    teacher: 'Sunita Deshpande',
    room: '302',
  });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;

  const filtered = useMemo(
    () => routine.filter((r) => r.className === cls && r.section === sec),
    [routine, cls, sec]
  );

  const openAdd = () => {
    setEditing(null);
    setForm({
      day: 'Thursday',
      period: 2,
      timeRange: '10:00 – 10:45',
      subject: 'Science Lab',
      teacher: 'Raghavendra Rao',
      room: 'Lab-2',
    });
    setShowModal(true);
  };

  const openEdit = (slot: RoutineSlot) => {
    setEditing(slot);
    setForm({
      day: slot.day,
      period: slot.period,
      timeRange: slot.timeRange,
      subject: slot.subject,
      teacher: slot.teacher,
      room: slot.room,
    });
    setShowModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.subject.trim()) return;
    if (editing) {
      updateRoutineSlot(editing.id, {
        ...form,
        period: Number(form.period),
      });
    } else {
      addRoutineSlot({
        ...form,
        period: Number(form.period),
        className: cls,
        section: sec,
      });
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Class Routine &amp; Timetable</h1>
          <p className="text-sm text-slate-500 mt-1">
            Weekly period schedule, room numbers, and subject faculty
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Select class"
            value={cls}
            onChange={(e) => setCls(e.target.value)}
            className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700"
          >
            <option value="Class 10">Class 10</option>
            <option value="Class 09">Class 09</option>
          </select>
          <select
            aria-label="Select section"
            value={sec}
            onChange={(e) => setSec(e.target.value)}
            className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700"
          >
            <option value="A">Section A</option>
            <option value="B">Section B</option>
          </select>
          {can('routine', 'create') && (
            <button
              type="button"
              onClick={openAdd}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Period
            </button>
          )}
          {can('routine', 'export') && (
            <button
              type="button"
              onClick={() => {
                setToast(`Timetable exported for ${cls} - Section ${sec}.`);
                setTimeout(() => setToast(null), 2800);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
          )}
        </div>
      </div>

      {toast && (
        <div className="px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
          {toast}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {days.map((day) => {
          const slots = filtered.filter((s) => s.day === day);
          return (
            <div key={day} className="bg-white border border-slate-200/80 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="font-bold text-slate-900 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#5B46F6]" />
                  {day}
                </span>
                <span className="text-xs font-mono text-slate-400 tabular-nums">
                  {slots.length} periods
                </span>
              </div>

              {slots.length > 0 ? (
                <div className="space-y-3">
                  {slots.map((slot) => (
                    <div
                      key={slot.id}
                      className="rounded-xl bg-[#F7F8FC] p-3.5 flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">{slot.subject}</p>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">
                          {slot.teacher} · Room {slot.room}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <span className="text-[11px] font-mono text-[#5B46F6] font-medium flex items-center gap-1 tabular-nums">
                          <Clock className="w-3 h-3" />
                          {slot.timeRange}
                        </span>
                        {can('routine', 'edit') && (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => openEdit(slot)}
                              className="p-1 rounded text-slate-400 hover:text-[#5B46F6] cursor-pointer"
                              title="Edit period"
                            >
                              <Pencil className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteRoutineSlot(slot.id)}
                              className="p-1 rounded text-slate-400 hover:text-rose-600 cursor-pointer"
                              title="Delete period"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 py-4 text-center">
                  Co-curricular &amp; lab self-study block scheduled.
                </p>
              )}
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {editing ? 'Edit Period Slot' : `Add Period (${cls}-${sec})`}
              </h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Day</label>
                  <select
                    value={form.day}
                    onChange={(e) => setForm({ ...form, day: e.target.value as RoutineSlot['day'] })}
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    {days.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Time Range</label>
                  <input
                    required
                    type="text"
                    value={form.timeRange}
                    onChange={(e) => setForm({ ...form, timeRange: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Subject</label>
                <input
                  required
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Teacher</label>
                  <input
                    required
                    type="text"
                    value={form.teacher}
                    onChange={(e) => setForm({ ...form, teacher: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Room</label>
                  <input
                    required
                    type="text"
                    value={form.room}
                    onChange={(e) => setForm({ ...form, room: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  {editing ? 'Save Changes' : 'Add Period'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export const AttendancePage: React.FC = () => {
  const { students, attendanceMap, setAttendanceStatus, can, activeRole, currentUser } = useSchool();
  const [date, setDate] = useState('2026-12-06');
  const [savedBanner, setSavedBanner] = useState(false);

  const canEdit = can('attendance', 'edit');
  const isPersonalScope = activeRole === 'student' || activeRole === 'parent';

  const visibleStudents = useMemo(() => {
    if (isPersonalScope) {
      return students.filter((s) => s.id === currentUser.linkedStudentId);
    }
    return students;
  }, [isPersonalScope, students, currentUser.linkedStudentId]);

  const counts = useMemo(() => {
    let present = 0;
    let absent = 0;
    let late = 0;
    visibleStudents.forEach((s) => {
      const st = attendanceMap[s.id] || 'Present';
      if (st === 'Present') present++;
      else if (st === 'Absent') absent++;
      else late++;
    });
    return { present, absent, late };
  }, [visibleStudents, attendanceMap]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {isPersonalScope ? 'Attendance Record' : 'Daily Attendance Register'}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {isPersonalScope
              ? 'Personal daily presence log and minimum 75% exam eligibility'
              : 'Mark student presence and monitor weekly campus attendance rate'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="date"
            aria-label="Attendance date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs font-mono text-slate-700"
          />
          {canEdit && (
            <button
              type="button"
              onClick={() => {
                setSavedBanner(true);
                setTimeout(() => setSavedBanner(false), 2500);
              }}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer whitespace-nowrap"
            >
              <Check className="w-4 h-4" />
              Save Roll Call
            </button>
          )}
        </div>
      </div>

      {savedBanner && (
        <div className="px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
          Attendance register for {date} saved cleanly.
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-8 bg-white border border-slate-200/80 rounded-2xl p-6 overflow-x-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">
              {isPersonalScope ? 'Today’s Status' : 'Student Roll Call'}
            </h2>
            {!isPersonalScope && (
              <p className="text-xs text-slate-500 tabular-nums">
                Present: <span className="font-semibold text-emerald-700">{counts.present}</span> ·
                Absent: <span className="font-semibold text-rose-600">{counts.absent}</span> · Late:{' '}
                <span className="font-semibold text-amber-700">{counts.late}</span>
              </p>
            )}
          </div>

          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-medium text-slate-400">
                <th className="pb-3 pr-4">Student</th>
                <th className="pb-3 pr-4">Class</th>
                <th className="pb-3 pr-4 text-right">Term %</th>
                <th className="pb-3 text-right">{canEdit ? 'Mark Status' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {visibleStudents.map((stu) => {
                const status = attendanceMap[stu.id] || 'Present';
                return (
                  <tr key={stu.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <Avatar src={stu.avatar} name={stu.name} size="sm" />
                        <div>
                          <p className="font-medium text-slate-900">{stu.name}</p>
                          <p className="text-xs font-mono text-slate-400">{stu.rollNo}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-600">
                      {stu.className}-{stu.section}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-xs text-slate-700 tabular-nums">
                      {stu.attendancePct}%
                    </td>
                    <td className="py-3 text-right">
                      {canEdit ? (
                        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F7F8FC] border border-slate-200/70">
                          {(['Present', 'Late', 'Absent'] as AttendanceStatus[]).map((opt) => {
                            const active = status === opt;
                            const activeTone =
                              opt === 'Present'
                                ? 'bg-emerald-600 text-white'
                                : opt === 'Late'
                                ? 'bg-amber-500 text-white'
                                : 'bg-rose-600 text-white';
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setAttendanceStatus(stu.id, opt)}
                                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                                  active ? activeTone : 'text-slate-600 hover:text-slate-900'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <span
                          className={`text-xs font-semibold ${
                            status === 'Present'
                              ? 'text-emerald-700'
                              : status === 'Late'
                              ? 'text-amber-700'
                              : 'text-rose-600'
                          }`}
                        >
                          {status}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="xl:col-span-4 bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Weekly Attendance Trend</h2>
            <p className="text-xs text-slate-500 mt-1">
              {isPersonalScope ? 'Monthly presence consistency' : 'Campus average across Classes 01–12'}
            </p>
            <div className="mt-4">
              <AttendanceTrendBars />
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>Term Attendance</span>
              <span className="font-mono font-bold text-slate-900 tabular-nums">
                {isPersonalScope && visibleStudents[0]
                  ? `${visibleStudents[0].attendancePct}%`
                  : '94.6%'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>75% Exam Eligibility</span>
              <span className="font-semibold text-emerald-700">Eligible</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ExamPage: React.FC = () => {
  const {
    exams,
    addExam,
    updateExam,
    deleteExam,
    students,
    updateStudentMarks,
    can,
    activeRole,
    currentUser,
  } = useSchool();
  const [activeTab, setActiveTab] = useState<'schedule' | 'gradebook'>('schedule');
  const [reportStudent, setReportStudent] = useState<StudentRecord | null>(null);
  const [showExamModal, setShowExamModal] = useState(false);
  const [editingExam, setEditingExam] = useState<ExamScheduleItem | null>(null);
  const [examForm, setExamForm] = useState({
    title: 'Unit Test III',
    className: 'Class 10',
    subject: 'Mathematics',
    date: '18 Dec 2026',
    time: '09:30 AM',
    room: 'Hall A',
    maxMarks: 100,
    status: 'Scheduled' as ExamScheduleItem['status'],
  });

  const canEdit = can('exam', 'edit');
  const canCreate = can('exam', 'create');
  const isPersonalScope = activeRole === 'student' || activeRole === 'parent';

  const visibleStudents = useMemo(() => {
    if (isPersonalScope) {
      return students.filter((s) => s.id === currentUser.linkedStudentId);
    }
    return students;
  }, [isPersonalScope, students, currentUser.linkedStudentId]);

  const openAddExam = () => {
    setEditingExam(null);
    setExamForm({
      title: 'Pre-Board Assessment',
      className: 'Class 10',
      subject: 'Physics',
      date: '20 Dec 2026',
      time: '09:30 AM',
      room: 'Exam Hall B',
      maxMarks: 100,
      status: 'Scheduled',
    });
    setShowExamModal(true);
  };

  const openEditExam = (ex: ExamScheduleItem) => {
    setEditingExam(ex);
    setExamForm({
      title: ex.title,
      className: ex.className,
      subject: ex.subject,
      date: ex.date,
      time: ex.time,
      room: ex.room,
      maxMarks: ex.maxMarks,
      status: ex.status,
    });
    setShowExamModal(true);
  };

  const handleSaveExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!examForm.title.trim()) return;
    if (editingExam) {
      updateExam(editingExam.id, { ...examForm, maxMarks: Number(examForm.maxMarks) });
    } else {
      addExam({ ...examForm, maxMarks: Number(examForm.maxMarks) });
    }
    setShowExamModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Examinations &amp; Report Cards</h1>
          <p className="text-sm text-slate-500 mt-1">
            {isPersonalScope
              ? 'Upcoming exam timetable and personal term report card'
              : 'Pre-board schedules, interactive marksheets, and scholar rankings'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200">
            <button
              type="button"
              onClick={() => setActiveTab('schedule')}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                activeTab === 'schedule' ? 'bg-[#EFEAFF] text-[#5B46F6]' : 'text-slate-600'
              }`}
            >
              Exam Schedule
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('gradebook')}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                activeTab === 'gradebook' ? 'bg-[#EFEAFF] text-[#5B46F6]' : 'text-slate-600'
              }`}
            >
              {isPersonalScope ? 'My Report Card' : 'Marks & Report Cards'}
            </button>
          </div>
          {canCreate && activeTab === 'schedule' && (
            <button
              type="button"
              onClick={openAddExam}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Schedule Exam
            </button>
          )}
        </div>
      </div>

      {activeTab === 'schedule' ? (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-medium text-slate-400">
                <th className="pb-3 pr-4">Assessment</th>
                <th className="pb-3 pr-4">Class &amp; Subject</th>
                <th className="pb-3 pr-4">Date &amp; Time</th>
                <th className="pb-3 pr-4">Venue</th>
                <th className="pb-3 pr-4 text-right">Max Marks</th>
                <th className="pb-3 pr-4 text-right">Status</th>
                {canEdit && <th className="pb-3 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {exams.map((ex) => (
                <tr key={ex.id} className="hover:bg-slate-50/70">
                  <td className="py-4 pr-4">
                    <p className="font-semibold text-slate-900">{ex.title}</p>
                    <p className="text-xs font-mono text-slate-400">{ex.id}</p>
                  </td>
                  <td className="py-4 pr-4">
                    <p className="font-medium text-slate-800">{ex.subject}</p>
                    <p className="text-xs text-slate-500">{ex.className}</p>
                  </td>
                  <td className="py-4 pr-4 text-xs text-slate-600 tabular-nums">
                    {ex.date} · {ex.time}
                  </td>
                  <td className="py-4 pr-4 text-xs text-slate-600">{ex.room}</td>
                  <td className="py-4 pr-4 text-right font-mono text-xs font-semibold tabular-nums">
                    {ex.maxMarks}
                  </td>
                  <td className="py-4 pr-4 text-right">
                    <span
                      className={`text-xs font-semibold ${
                        ex.status === 'Results Published'
                          ? 'text-emerald-700'
                          : ex.status === 'Scheduled'
                          ? 'text-[#5B46F6]'
                          : 'text-slate-600'
                      }`}
                    >
                      {ex.status}
                    </span>
                  </td>
                  {canEdit && (
                    <td className="py-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditExam(ex)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-[#5B46F6] cursor-pointer"
                          title="Edit exam"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteExam(ex.id)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-rose-600 cursor-pointer"
                          title="Delete exam"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-medium text-slate-400">
                <th className="pb-3 pr-4">Student</th>
                <th className="pb-3 pr-4">Class</th>
                <th className="pb-3 pr-4 text-right">Mathematics</th>
                <th className="pb-3 pr-4 text-right">Total Marks</th>
                <th className="pb-3 pr-4 text-right">Percentage</th>
                <th className="pb-3 text-right">Report Card</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {visibleStudents.map((stu) => {
                const mathScore = stu.subjectScores[0]?.marks ?? 90;
                return (
                  <tr key={stu.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-3">
                        <Avatar src={stu.avatar} name={stu.name} size="sm" />
                        <span className="font-medium text-slate-900">{stu.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-slate-600">
                      {stu.className}-{stu.section}
                    </td>
                    <td className="py-3.5 pr-4 text-right">
                      {canEdit ? (
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={mathScore}
                          onChange={(e) =>
                            updateStudentMarks(
                              stu.id,
                              stu.subjectScores[0]?.subject || 'Mathematics',
                              Number(e.target.value)
                            )
                          }
                          aria-label={`Mathematics marks for ${stu.name}`}
                          className="w-16 h-8 px-2 text-right rounded-lg border border-slate-200 font-mono text-xs tabular-nums focus:outline-none focus:border-[#5B46F6]"
                        />
                      ) : (
                        <span className="font-mono text-xs tabular-nums">{mathScore}</span>
                      )}
                    </td>
                    <td className="py-3.5 pr-4 text-right font-mono text-xs text-slate-700 tabular-nums">
                      {stu.marksTotal} / {stu.maxMarks}
                    </td>
                    <td className="py-3.5 pr-4 text-right font-mono text-xs font-bold text-[#5B46F6] tabular-nums">
                      {stu.percentage}%
                    </td>
                    <td className="py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setReportStudent(stu)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-[#5B46F6] hover:text-[#5B46F6] cursor-pointer"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5" />
                        Report Card
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Exam Create/Edit Modal */}
      {showExamModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {editingExam ? 'Edit Exam Schedule' : 'Schedule Assessment'}
              </h2>
              <button
                type="button"
                onClick={() => setShowExamModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveExam} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Exam Title</label>
                <input
                  required
                  type="text"
                  value={examForm.title}
                  onChange={(e) => setExamForm({ ...examForm, title: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Class</label>
                  <input
                    required
                    type="text"
                    value={examForm.className}
                    onChange={(e) => setExamForm({ ...examForm, className: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Subject</label>
                  <input
                    required
                    type="text"
                    value={examForm.subject}
                    onChange={(e) => setExamForm({ ...examForm, subject: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Date</label>
                  <input
                    required
                    type="text"
                    value={examForm.date}
                    onChange={(e) => setExamForm({ ...examForm, date: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Venue / Room</label>
                  <input
                    required
                    type="text"
                    value={examForm.room}
                    onChange={(e) => setExamForm({ ...examForm, room: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Max Marks</label>
                  <input
                    type="number"
                    value={examForm.maxMarks}
                    onChange={(e) => setExamForm({ ...examForm, maxMarks: Number(e.target.value) })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Status</label>
                  <select
                    value={examForm.status}
                    onChange={(e) =>
                      setExamForm({
                        ...examForm,
                        status: e.target.value as ExamScheduleItem['status'],
                      })
                    }
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Results Published">Results Published</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowExamModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  {editingExam ? 'Save Changes' : 'Create Exam'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Official CBSE-Style Report Card Modal */}
      <RealisticReportCardModal
        student={reportStudent}
        onClose={() => setReportStudent(null)}
      />
    </div>
  );
};
