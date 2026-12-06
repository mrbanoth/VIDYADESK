import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  CreditCard,
  Download,
  FileText,
  GraduationCap,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { Avatar } from '../components/ui/Avatar';
import { BestPerformersTrack, CourseStatisticsDonut } from '../components/ui/Infographics';
import { RoleId } from '../types/school';

export const DashboardPage: React.FC = () => {
  const {
    activeRole,
    setActiveRole,
    personas,
    currentUser,
    students,
    teachers,
    books,
    exams,
    notices,
    fees,
    routine,
    navigate,
    setSelectedStudentId,
  } = useSchool();

  const [selectedDay, setSelectedDay] = useState<'Monday' | 'Tuesday' | 'Wednesday'>('Monday');
  const [selectedClass, setSelectedClass] = useState<string>('Class 10');
  const [selectedSection, setSelectedSection] = useState<string>('A');
  const [performerRange, setPerformerRange] = useState<'Weekly' | 'Monthly'>('Weekly');
  const [checkedIds, setCheckedIds] = useState<string[]>(['VD26104']);
  const [routineToast, setRoutineToast] = useState<string | null>(null);

  const isStudentOrParent = activeRole === 'student' || activeRole === 'parent';
  const isStaffSpecialist = activeRole === 'accountant' || activeRole === 'librarian';

  const linkedStudent = useMemo(
    () => students.find((s) => s.id === currentUser.linkedStudentId) || students[0],
    [students, currentUser.linkedStudentId]
  );

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const starStudents = useMemo(() => {
    return [...students].sort((a, b) => b.percentage - a.percentage).slice(0, 4);
  }, [students]);

  const filteredRoutine = useMemo(() => {
    return routine.filter(
      (r) => r.day === selectedDay && r.className === selectedClass && r.section === selectedSection
    );
  }, [routine, selectedDay, selectedClass, selectedSection]);

  const quickActions = useMemo(() => {
    if (activeRole === 'admin') {
      return [
        { label: 'New Admission & Collect Fee', path: '/students', Icon: UserPlus, primary: true },
        { label: 'Fee Gateway & Ledger', path: '/account', Icon: CreditCard, primary: false },
        { label: 'Publish Notice', path: '/notice', Icon: FileText, primary: false },
      ];
    }
    if (activeRole === 'teacher') {
      return [
        { label: 'Take Daily Attendance', path: '/attendance', Icon: GraduationCap, primary: true },
        { label: 'Enter Exam Marks', path: '/exam', Icon: Award, primary: false },
        { label: 'View My Routine', path: '/routine', Icon: Calendar, primary: false },
      ];
    }
    if (activeRole === 'parent' || activeRole === 'student') {
      return [
        { label: 'Pay Term Fee (Razorpay)', path: '/account', Icon: CreditCard, primary: true },
        { label: 'View Report Card', path: '/exam', Icon: Award, primary: false },
        { label: 'Open Digital ID Pass', path: '/profile', Icon: GraduationCap, primary: false },
      ];
    }
    if (activeRole === 'accountant') {
      return [
        { label: 'Collect Fee via Gateway', path: '/account', Icon: CreditCard, primary: true },
        { label: 'Student Fee Status', path: '/students', Icon: Users, primary: false },
      ];
    }
    return [
      { label: 'Issue / Return Books', path: '/library', Icon: BookOpen, primary: true },
      { label: 'Post Library Notice', path: '/notice', Icon: FileText, primary: false },
    ];
  }, [activeRole]);

  const roleKpis = useMemo(() => {
    if (isStudentOrParent) {
      return [
        {
          label: activeRole === 'parent' ? `${linkedStudent.name.split(' ')[0]}'s Attendance` : 'My Attendance',
          value: `${linkedStudent.attendancePct}%`,
          bg: 'bg-[#F3F0FF]',
          iconBg: 'bg-white text-[#5B46F6]',
          Icon: GraduationCap,
        },
        {
          label: 'Term Aggregate',
          value: `${linkedStudent.percentage}%`,
          bg: 'bg-[#EFF7FF]',
          iconBg: 'bg-white text-sky-600',
          Icon: Award,
        },
        {
          label: 'Fee Balance Due',
          value: `₹${linkedStudent.feeBalance.toLocaleString('en-IN')}`,
          bg: 'bg-[#FFF5EE]',
          iconBg: 'bg-white text-amber-600',
          Icon: Wallet,
        },
      ];
    }

    if (activeRole === 'teacher') {
      return [
        {
          label: 'My Assigned Classes',
          value: '3 Batches',
          bg: 'bg-[#F3F0FF]',
          iconBg: 'bg-white text-[#5B46F6]',
          Icon: GraduationCap,
        },
        {
          label: 'Weekly Periods',
          value: '24 Slots',
          bg: 'bg-[#EFF7FF]',
          iconBg: 'bg-white text-sky-600',
          Icon: Clock,
        },
        {
          label: 'Pending Evaluations',
          value: '2 Exams',
          bg: 'bg-[#FFF5EE]',
          iconBg: 'bg-white text-amber-600',
          Icon: Award,
        },
      ];
    }

    if (activeRole === 'accountant') {
      const collected = fees.reduce((acc, f) => acc + f.paidAmount, 0);
      const pending = fees.reduce((acc, f) => acc + (f.amount - f.paidAmount), 0);
      return [
        {
          label: 'Fees Collected',
          value: `₹${collected.toLocaleString('en-IN')}`,
          bg: 'bg-[#EEFBF3]',
          iconBg: 'bg-white text-emerald-600',
          Icon: Wallet,
        },
        {
          label: 'Pending Receivables',
          value: `₹${pending.toLocaleString('en-IN')}`,
          bg: 'bg-[#FFF5EE]',
          iconBg: 'bg-white text-amber-600',
          Icon: FileText,
        },
        {
          label: 'Payroll Staff Count',
          value: `${teachers.length} Faculty`,
          bg: 'bg-[#EFF7FF]',
          iconBg: 'bg-white text-sky-600',
          Icon: Users,
        },
      ];
    }

    if (activeRole === 'librarian') {
      const totalBooks = books.reduce((s, b) => s + b.totalCopies, 0);
      const issued = books.filter((b) => b.issuedTo).length;
      return [
        {
          label: 'Catalog Volumes',
          value: `${totalBooks} Books`,
          bg: 'bg-[#F3F0FF]',
          iconBg: 'bg-white text-[#5B46F6]',
          Icon: BookOpen,
        },
        {
          label: 'Active Loans',
          value: `${issued} Issued`,
          bg: 'bg-[#FFF5EE]',
          iconBg: 'bg-white text-amber-600',
          Icon: FileText,
        },
        {
          label: 'Digital e-PDFs',
          value: '3,610',
          bg: 'bg-[#EFF7FF]',
          iconBg: 'bg-white text-sky-600',
          Icon: GraduationCap,
        },
      ];
    }

    return [
      {
        label: 'Students',
        value: '1,480',
        bg: 'bg-[#F3F0FF]',
        iconBg: 'bg-white text-[#5B46F6]',
        Icon: GraduationCap,
      },
      {
        label: 'Teachers',
        value: `${teachers.length * 15 + 4}`,
        bg: 'bg-[#EFF7FF]',
        iconBg: 'bg-white text-sky-600',
        Icon: Users,
      },
      {
        label: 'Academic Awards',
        value: '312',
        bg: 'bg-[#FFF5EE]',
        iconBg: 'bg-white text-amber-600',
        Icon: Award,
      },
    ];
  }, [activeRole, books, fees, isStudentOrParent, linkedStudent, teachers.length]);

  const handleDownloadRoutine = (monthLabel: string) => {
    setRoutineToast(`${selectedClass}-${selectedSection} ${monthLabel} timetable exported.`);
    setTimeout(() => setRoutineToast(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Welcome + Role Switcher Showcase */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight text-balance">
            Welcome, {currentUser.name.split(' ')[0]}.
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {currentUser.designation} · {currentUser.campus}
          </p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {(Object.keys(personas) as RoleId[]).map((roleKey) => {
            const p = personas[roleKey];
            const active = activeRole === roleKey;
            return (
              <button
                key={roleKey}
                type="button"
                onClick={() => setActiveRole(roleKey)}
                className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2 border ${
                  active
                    ? 'bg-[#5B46F6] text-white border-[#5B46F6]'
                    : 'bg-white text-slate-600 border-slate-200/80 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                <Avatar src={p.avatar} name={p.name} size="xs" />
                <span>{p.roleLabel.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clear, Simple Role-Specific Quick Actions */}
      <div className="flex flex-wrap items-center gap-2.5">
        {quickActions.map((act) => (
          <button
            key={act.label}
            type="button"
            onClick={() => navigate(act.path)}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
              act.primary
                ? 'bg-[#5B46F6] text-white hover:bg-[#4B36E0]'
                : 'bg-white border border-slate-200/90 text-slate-700 hover:border-[#5B46F6] hover:text-[#5B46F6]'
            }`}
          >
            <act.Icon className="w-4 h-4" />
            <span>{act.label}</span>
          </button>
        ))}
      </div>

      {routineToast && (
        <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
          {routineToast}
        </div>
      )}

      {/* Top 3 Role-Scoped KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {roleKpis.map((kpi) => (
          <div
            key={kpi.label}
            className={`${kpi.bg} border border-slate-200/60 rounded-2xl p-5 flex items-center justify-between transition-transform duration-150 hover:-translate-y-0.5`}
          >
            <div>
              <p className="text-xs font-medium text-slate-600">{kpi.label}</p>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5 font-display tabular-nums">
                {kpi.value}
              </p>
            </div>
            <div className={`w-12 h-12 rounded-2xl ${kpi.iconBg} flex items-center justify-center shadow-xs`}>
              <kpi.Icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      {/* Role-Specific Mid Row */}
      {isStudentOrParent ? (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          {/* Today's Routine */}
          <section className="xl:col-span-4 bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {linkedStudent.className}-{linkedStudent.section} Daily Timetable
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Monday · Room 301</p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/routine')}
                className="text-xs font-semibold text-[#5B46F6] hover:underline cursor-pointer"
              >
                Full Week →
              </button>
            </div>

            <div className="space-y-2.5">
              {routine
                .filter((r) => r.day === 'Monday' && r.className === 'Class 10' && r.section === 'A')
                .map((slot) => (
                  <div
                    key={slot.id}
                    className="rounded-xl bg-[#F7F8FC] px-3.5 py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{slot.subject}</p>
                      <p className="text-xs text-slate-500">
                        {slot.teacher} · Rm {slot.room}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-[#5B46F6] tabular-nums shrink-0">
                      {slot.timeRange}
                    </span>
                  </div>
                ))}
            </div>
          </section>

          {/* Subject Scores */}
          <section className="xl:col-span-4 bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {activeRole === 'parent' ? `${linkedStudent.name}'s Scores` : 'My Subject Scores'}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {linkedStudent.marksTotal} / {linkedStudent.maxMarks} Marks
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/exam')}
                className="text-xs font-semibold text-[#5B46F6] hover:underline cursor-pointer"
              >
                Report Card →
              </button>
            </div>

            <div className="space-y-3">
              {linkedStudent.subjectScores.slice(0, 5).map((sc) => (
                <div key={sc.subject} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-slate-800">{sc.subject}</span>
                    <span className="font-mono font-semibold text-slate-700 tabular-nums">
                      {sc.marks}/{sc.max}
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#5B46F6] rounded-full"
                      style={{ width: `${(sc.marks / sc.max) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Avatar-Rich Campus Notifications for Student / Parent */}
          <section className="xl:col-span-4 bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">Recent Updates</h2>
              <button
                type="button"
                onClick={() => navigate('/notice')}
                className="text-xs font-semibold text-[#5B46F6] hover:underline cursor-pointer"
              >
                All Notices
              </button>
            </div>
            <div className="space-y-3">
              {notices.slice(0, 3).map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => navigate('/notice')}
                  className="w-full flex items-start gap-3 p-3 rounded-xl bg-[#F8F9FD] hover:bg-slate-100/70 text-left transition-colors cursor-pointer"
                >
                  <Avatar src={n.authorAvatar} name={n.author} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-900 truncate">{n.title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {n.author} · {n.date}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      ) : isStaffSpecialist ? (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <section className="xl:col-span-7 bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                {activeRole === 'accountant' ? 'Recent Fee Transactions' : 'Active Library Circulation'}
              </h2>
              <button
                type="button"
                onClick={() => navigate(activeRole === 'accountant' ? '/account' : '/library')}
                className="text-xs font-semibold text-[#5B46F6] hover:underline cursor-pointer"
              >
                Open Workspace →
              </button>
            </div>

            {activeRole === 'accountant' ? (
              <div className="divide-y divide-slate-100">
                {fees.slice(0, 4).map((f) => (
                  <div key={f.id} className="py-3 flex items-center justify-between text-sm">
                    <div>
                      <p className="font-semibold text-slate-900">{f.studentName}</p>
                      <p className="text-xs text-slate-500">
                        {f.className} · {f.term}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-semibold text-slate-900 tabular-nums">
                        ₹{f.amount.toLocaleString('en-IN')}
                      </p>
                      <p
                        className={`text-xs font-semibold ${
                          f.status === 'Paid'
                            ? 'text-emerald-700'
                            : f.status === 'Pending'
                            ? 'text-amber-700'
                            : 'text-rose-600'
                        }`}
                      >
                        {f.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {books.slice(0, 4).map((b) => (
                  <div key={b.id} className="py-3 flex items-center justify-between text-sm">
                    <div className="min-w-0 pr-3">
                      <p className="font-semibold text-slate-900 truncate">{b.title}</p>
                      <p className="text-xs text-slate-500">
                        {b.issuedTo ? `Issued to ${b.issuedTo}` : `Available on Shelf ${b.shelfCode}`}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums shrink-0">
                      {b.availableCopies}/{b.totalCopies}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="xl:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">Campus Circulars</h2>
              <button
                type="button"
                onClick={() => navigate('/notice')}
                className="text-xs font-semibold text-[#5B46F6] hover:underline cursor-pointer"
              >
                View All
              </button>
            </div>
            <div className="space-y-3">
              {notices.slice(0, 3).map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => navigate('/notice')}
                  className="w-full flex items-start gap-3 rounded-xl bg-[#F7F8FC] hover:bg-slate-100 p-3.5 text-left cursor-pointer"
                >
                  <Avatar src={n.authorAvatar} name={n.author} size="sm" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{n.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {n.author} · {n.date}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      ) : (
        /* Principal & Teacher Academic Analytics */
        <>
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            <section className="xl:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2 className="text-base font-bold text-slate-900">Class Routine</h2>
                  <button
                    type="button"
                    onClick={() => navigate('/routine')}
                    className="text-xs font-medium text-[#5B46F6] hover:underline cursor-pointer"
                  >
                    View All
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2.5 mb-5">
                  <select
                    aria-label="Select day"
                    value={selectedDay}
                    onChange={(e) => setSelectedDay(e.target.value as 'Monday' | 'Tuesday' | 'Wednesday')}
                    className="h-10 px-2.5 rounded-xl border border-slate-200 bg-[#F7F8FC] text-xs font-medium text-slate-700"
                  >
                    <option value="Monday">Monday</option>
                    <option value="Tuesday">Tuesday</option>
                    <option value="Wednesday">Wednesday</option>
                  </select>
                  <select
                    aria-label="Select class"
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="h-10 px-2.5 rounded-xl border border-slate-200 bg-[#F7F8FC] text-xs font-medium text-slate-700"
                  >
                    <option value="Class 10">Class 10</option>
                    <option value="Class 09">Class 09</option>
                  </select>
                  <select
                    aria-label="Select section"
                    value={selectedSection}
                    onChange={(e) => setSelectedSection(e.target.value)}
                    className="h-10 px-2.5 rounded-xl border border-slate-200 bg-[#F7F8FC] text-xs font-medium text-slate-700"
                  >
                    <option value="A">Sec A</option>
                    <option value="B">Sec B</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#F8F9FD] border border-slate-200/70 p-4 flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">
                      {filteredRoutine.length || 3} periods
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">December, 2026</p>
                    <div className="h-1.5 w-full bg-slate-200 rounded-full mt-2 overflow-hidden">
                      <div className="h-full w-3/4 bg-sky-500 rounded-full" />
                    </div>
                    <p className="text-[11px] text-slate-500 mt-2">
                      {selectedClass}-{selectedSection} {selectedDay} schedule ready.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDownloadRoutine('December 2026')}
                    className="w-full min-h-[40px] py-2 px-3 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download routine
                  </button>
                </div>

                <div className="rounded-xl bg-[#F8F9FD] border border-slate-200/70 p-4 flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                      <Clock className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">Pre-Board</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">January, 2027</p>
                    <div className="h-1.5 w-full bg-slate-200 rounded-full mt-2 overflow-hidden">
                      <div className="h-full w-2/3 bg-amber-500 rounded-full" />
                    </div>
                    <p className="text-[11px] text-slate-500 mt-2">
                      Special revision &amp; lab practical routine.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDownloadRoutine('January 2027')}
                    className="w-full min-h-[40px] py-2 px-3 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download routine
                  </button>
                </div>
              </div>
            </section>

            {/* Library */}
            <section className="xl:col-span-4 bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-900">Library</h2>
                <button
                  type="button"
                  onClick={() => navigate('/library')}
                  className="text-xs font-medium text-[#5B46F6] hover:underline cursor-pointer"
                >
                  View All
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                {books.slice(0, 4).map((book, idx) => {
                  const iconColors = [
                    'bg-amber-50 text-amber-700',
                    'bg-indigo-50 text-indigo-700',
                    'bg-sky-50 text-sky-700',
                    'bg-emerald-50 text-emerald-700',
                  ];
                  return (
                    <div
                      key={book.id}
                      className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-xl ${iconColors[idx % iconColors.length]} flex items-center justify-center shrink-0`}
                        >
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-800 truncate">{book.category}</p>
                          <p className="text-xs text-slate-500 tabular-nums">
                            {book.digitalFilesCount.toLocaleString('en-IN')} files · Shelf {book.shelfCode}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate('/library')}
                        className="text-xs font-medium text-slate-600 hover:text-[#5B46F6] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Read now
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Course Statistics Donut */}
            <section className="xl:col-span-3 bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-900">Course Statistics</h2>
                <button
                  type="button"
                  onClick={() => navigate('/subject')}
                  className="text-xs font-medium text-slate-500 hover:text-[#5B46F6] cursor-pointer"
                >
                  Subjects
                </button>
              </div>
              <div className="flex-1">
                <CourseStatisticsDonut totalStudents={1480} />
              </div>
            </section>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            <div className="xl:col-span-6 space-y-5">
              {/* Star Students */}
              <section className="bg-white border border-slate-200/80 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Star Students</h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Click any scholar to open their full academic profile
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/students')}
                    className="text-xs font-medium text-[#5B46F6] hover:underline cursor-pointer"
                  >
                    All Students
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 text-xs font-medium text-slate-400">
                        <th className="pb-2.5 w-8"></th>
                        <th className="pb-2.5">Name</th>
                        <th className="pb-2.5">ID</th>
                        <th className="pb-2.5 text-right">Marks</th>
                        <th className="pb-2.5 text-right">Percent</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {starStudents.map((stu) => {
                        const checked = checkedIds.includes(stu.id);
                        return (
                          <tr
                            key={stu.id}
                            className={`transition-colors ${checked ? 'bg-[#F8F6FF]' : 'hover:bg-slate-50/80'}`}
                          >
                            <td className="py-3 pr-2">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleCheck(stu.id)}
                                aria-label={`Select ${stu.name}`}
                                className="w-4 h-4 rounded border-slate-300 accent-[#5B46F6] cursor-pointer"
                              />
                            </td>
                            <td className="py-3 pr-3">
                              <button
                                type="button"
                                onClick={() => {
                                  navigate('/students');
                                  setTimeout(() => setSelectedStudentId(stu.id), 240);
                                }}
                                className="flex items-center gap-2.5 text-left hover:text-[#5B46F6] transition-colors cursor-pointer"
                              >
                                <Avatar src={stu.avatar} name={stu.name} size="sm" />
                                <span className="font-medium text-slate-800 whitespace-nowrap">
                                  {stu.name}
                                </span>
                              </button>
                            </td>
                            <td className="py-3 font-mono text-xs text-slate-500 tabular-nums">
                              {stu.id}
                            </td>
                            <td className="py-3 text-right font-mono text-xs font-medium text-slate-700 tabular-nums">
                              {stu.marksTotal}
                            </td>
                            <td className="py-3 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                              {stu.percentage}%
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Avatar-Rich Notifications Feed */}
              <section className="bg-white border border-slate-200/80 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold text-slate-900">Notifications &amp; Circulars</h2>
                  <button
                    type="button"
                    onClick={() => navigate('/notice')}
                    className="text-xs font-medium text-[#5B46F6] hover:underline cursor-pointer"
                  >
                    View All
                  </button>
                </div>

                <div className="space-y-3">
                  {notices.slice(0, 3).map((notice) => (
                    <button
                      key={notice.id}
                      type="button"
                      onClick={() => navigate('/notice')}
                      className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F8F9FD] hover:bg-slate-100/70 transition-colors text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Avatar src={notice.authorAvatar} name={notice.author} size="md" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-800 truncate">
                            {notice.title}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5 tabular-nums truncate">
                            {notice.author} ({notice.authorRole || notice.category}) · {notice.date}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div className="xl:col-span-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <section className="bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-slate-900">Total Exams</h2>
                    <span className="text-xs font-mono font-semibold text-emerald-700 tabular-nums">
                      +12% Term
                    </span>
                  </div>
                  <div className="my-4">
                    <p className="text-3xl font-bold text-slate-900 font-display tabular-nums">
                      {exams.length * 48 + 16}
                    </p>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      Assessments scheduled &amp; graded across Classes 1–12 this term.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/exam')}
                    className="text-xs font-semibold text-[#5B46F6] hover:underline text-left cursor-pointer"
                  >
                    View exam schedule &amp; results →
                  </button>
                </section>

                <section className="bg-white border border-slate-200/80 rounded-2xl p-5 flex items-center gap-4">
                  <div className="w-20 h-24 rounded-xl bg-gradient-to-br from-[#5B46F6] to-[#3626B8] flex items-center justify-center shrink-0 text-white p-2">
                    <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
                      <rect x="10" y="14" width="44" height="36" rx="6" stroke="currentColor" strokeWidth="2.5" />
                      <path d="M24 27L18 32L24 37" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M40 27L46 32L40 37" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M34 24L30 40" stroke="#A5B4FC" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <p className="text-[11px] font-medium text-[#5B46F6]">STEM Lab · New Batch</p>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      Python &amp; Robotics Olympiad Prep
                    </h3>
                    <button
                      type="button"
                      onClick={() => navigate('/subject')}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Explore Curriculum
                    </button>
                  </div>
                </section>
              </div>

              <section className="bg-white border border-slate-200/80 rounded-2xl p-6">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <h2 className="text-base font-bold text-slate-900">Best Performers</h2>
                  <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F7F8FC] border border-slate-200/70">
                    {(['Weekly', 'Monthly'] as const).map((range) => (
                      <button
                        key={range}
                        type="button"
                        onClick={() => setPerformerRange(range)}
                        className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          performerRange === range
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                </div>

                <BestPerformersTrack
                  students={students}
                  timeframe={performerRange}
                  onSelectStudent={(id) => {
                    navigate('/students');
                    setTimeout(() => setSelectedStudentId(id), 240);
                  }}
                />
              </section>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
