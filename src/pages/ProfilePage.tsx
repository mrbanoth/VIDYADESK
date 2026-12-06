import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Bus,
  Calendar,
  CheckCircle2,
  Droplets,
  Home,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Printer,
  Shield,
  UserCheck,
  Wallet,
  X,
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { MODULE_META } from '../data/mockData';
import { Avatar } from '../components/ui/Avatar';
import { AvatarPicker } from '../components/ui/AvatarPicker';
import { StoreBadges } from '../components/pwa/PWAInstallButton';
import { RealisticQRCode } from '../components/ui/RealisticQRCode';
import { RealisticReportCardModal } from '../components/academics/RealisticReportCardModal';
import { RoleId } from '../types/school';

export const ProfilePage: React.FC = () => {
  const {
    activeRole,
    setActiveRole,
    personas,
    currentUser,
    updateCurrentProfile,
    students,
    teachers,
    fees,
    books,
    routine,
    transportRoutes,
    permissions,
    navigate,
  } = useSchool();

  const [activeTab, setActiveTab] = useState<'overview' | 'academics' | 'services' | 'permissions'>('overview');
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showReportCard, setShowReportCard] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: currentUser.name,
    phone: currentUser.phone,
    bloodGroup: currentUser.bloodGroup,
    address: currentUser.address,
    avatar: currentUser.avatar,
  });

  const openEditProfile = () => {
    setProfileForm({
      name: currentUser.name,
      phone: currentUser.phone,
      bloodGroup: currentUser.bloodGroup,
      address: currentUser.address,
      avatar: currentUser.avatar,
    });
    setShowEditProfile(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileForm.name.trim()) return;
    updateCurrentProfile({
      name: profileForm.name.trim(),
      phone: profileForm.phone.trim(),
      bloodGroup: profileForm.bloodGroup.trim(),
      address: profileForm.address.trim(),
      avatar: profileForm.avatar,
    });
    setShowEditProfile(false);
  };

  const linkedStudent = useMemo(() => {
    if (!currentUser.linkedStudentId) return null;
    return students.find((s) => s.id === currentUser.linkedStudentId) || students[0];
  }, [currentUser.linkedStudentId, students]);

  const linkedTeacher = useMemo(() => {
    if (!currentUser.linkedTeacherId) return null;
    return teachers.find((t) => t.id === currentUser.linkedTeacherId) || teachers[0];
  }, [currentUser.linkedTeacherId, teachers]);

  const myFees = useMemo(() => {
    if (!linkedStudent) return [];
    return fees.filter((f) => f.studentId === linkedStudent.id);
  }, [fees, linkedStudent]);

  const myBooks = useMemo(() => {
    if (!linkedStudent) return [];
    return books.filter((b) => b.issuedTo?.includes(linkedStudent.id));
  }, [books, linkedStudent]);

  const myRoute = useMemo(() => {
    if (!linkedStudent?.transportRoute) return null;
    const code = linkedStudent.transportRoute.split(' ')[0];
    return transportRoutes.find((r) => r.routeNo.includes(code)) || transportRoutes[0];
  }, [linkedStudent, transportRoutes]);

  const permittedModules = useMemo(() => {
    return MODULE_META.filter((m) => permissions[activeRole]?.[m.id]?.view);
  }, [activeRole, permissions]);

  return (
    <div className="space-y-6">
      {/* Top Role Showcase Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">End-to-End Profile &amp; ID</h1>
          <p className="text-sm text-slate-500 mt-1">
            Personal identity card, role-scoped records, and campus services for {currentUser.name}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={openEditProfile}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer whitespace-nowrap"
          >
            <Pencil className="w-3.5 h-3.5" />
            Edit Profile &amp; Photo
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            Print Digital ID
          </button>
        </div>
      </div>

      {/* Digital Campus Identity Card + Quick Persona Showcase Switcher */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-8 bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <Avatar src={currentUser.avatar} name={currentUser.name} size="xl" />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {currentUser.name}
                </h2>
                <span className="font-mono text-xs font-semibold text-[#5B46F6]">
                  {currentUser.id}
                </span>
              </div>
              <p className="text-sm font-medium text-slate-700">{currentUser.designation}</p>
              <p className="text-xs text-slate-500">
                {currentUser.roleLabel} · {currentUser.campus}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  {currentUser.email}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  {currentUser.phone}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-rose-500" />
                  Blood Group {currentUser.bloodGroup}
                </span>
              </div>
            </div>
          </div>

          {/* Realistic Scannable Verification QR Block */}
          <div className="rounded-2xl bg-[#F7F8FC] border border-slate-200/80 p-3.5 flex flex-row sm:flex-col items-center gap-3 sm:gap-1.5 shrink-0 w-full sm:w-auto justify-between">
            <div className="p-1.5 bg-white rounded-xl border border-slate-200/70 shadow-2xs">
              <RealisticQRCode
                value={`VIDYADESK|PASS|${currentUser.id}|${activeRole}|${currentUser.name}|TERM2026-27`}
                size={76}
                label={`Digital ID QR for ${currentUser.name}`}
              />
            </div>
            <div className="text-right sm:text-center">
              <p className="text-[11px] font-mono font-semibold text-slate-800">VERIFIED PASS</p>
              <p className="text-[10px] text-slate-400">Term 2026–27</p>
            </div>
          </div>
        </div>

        {/* Role Showcase Switcher Card */}
        <div className="xl:col-span-4 bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#5B46F6]">Role View Showcase</p>
            <p className="text-xs text-slate-500 mt-0.5">
              Switch active role to preview strictly scoped screens &amp; profiles
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(personas) as RoleId[]).map((roleKey) => {
              const p = personas[roleKey];
              const active = activeRole === roleKey;
              return (
                <button
                  key={roleKey}
                  type="button"
                  onClick={() => setActiveRole(roleKey)}
                  className={`min-h-[40px] px-2.5 py-1.5 rounded-xl border text-left transition-colors cursor-pointer flex items-center gap-2 ${
                    active
                      ? 'bg-[#EFEAFF] border-[#5B46F6] text-[#5B46F6]'
                      : 'bg-[#F7F8FC] border-transparent text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Avatar src={p.avatar} name={p.name} size="xs" />
                  <span className="text-xs font-semibold truncate">{p.roleLabel.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-2xl bg-white border border-slate-200/80 overflow-x-auto">
        {(
          [
            { id: 'overview', label: 'Personal & Role Summary' },
            ...(linkedStudent
              ? [
                  {
                    id: 'academics' as const,
                    label: activeRole === 'parent' ? "Ward's Academics" : 'My Academics & Marks',
                  },
                ]
              : []),
            { id: 'services', label: 'Campus Services & Records' },
            { id: 'permissions', label: 'My Screen Access' },
          ] as { id: 'overview' | 'academics' | 'services' | 'permissions'; label: string }[]
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === t.id
                ? 'bg-[#5B46F6] text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Contact &amp; Residential Info</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
                <dt className="text-slate-500 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  Address
                </dt>
                <dd className="text-right font-medium text-slate-900">{currentUser.address}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
                <dt className="text-slate-500 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                  {activeRole === 'student' ? 'Admission Date' : 'Joined Campus'}
                </dt>
                <dd className="font-mono text-xs text-slate-800">{currentUser.joinedDate}</dd>
              </div>
              {linkedStudent && (
                <>
                  <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
                    <dt className="text-slate-500">Guardian</dt>
                    <dd className="font-medium text-slate-900">{linkedStudent.guardianName}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">House &amp; Class</dt>
                    <dd className="font-medium text-slate-900">
                      {linkedStudent.house} House · {linkedStudent.className}-{linkedStudent.section}
                    </dd>
                  </div>
                </>
              )}
              {linkedTeacher && (
                <>
                  <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
                    <dt className="text-slate-500">Qualification</dt>
                    <dd className="font-medium text-slate-900">{linkedTeacher.qualification}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Assigned Classes</dt>
                    <dd className="font-medium text-slate-900">
                      {linkedTeacher.assignedClasses.join(', ')}
                    </dd>
                  </div>
                </>
              )}
            </dl>
          </div>

          <div className="lg:col-span-6 bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Role Highlights</h3>
            {linkedStudent ? (
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#F3F0FF] p-4">
                  <p className="text-xs text-slate-600">Attendance</p>
                  <p className="text-2xl font-bold text-slate-900 font-display tabular-nums mt-1">
                    {linkedStudent.attendancePct}%
                  </p>
                </div>
                <div className="rounded-xl bg-[#EFF7FF] p-4">
                  <p className="text-xs text-slate-600">Term Aggregate</p>
                  <p className="text-2xl font-bold text-[#5B46F6] font-display tabular-nums mt-1">
                    {linkedStudent.percentage}%
                  </p>
                </div>
                <div className="rounded-xl bg-[#EEFBF3] p-4">
                  <p className="text-xs text-slate-600">Library Loans</p>
                  <p className="text-2xl font-bold text-emerald-700 font-display tabular-nums mt-1">
                    {myBooks.length} Active
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFF5EE] p-4">
                  <p className="text-xs text-slate-600">Fee Dues</p>
                  <p className="text-2xl font-bold text-slate-900 font-display tabular-nums mt-1">
                    ₹{linkedStudent.feeBalance.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            ) : linkedTeacher ? (
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#F3F0FF] p-4">
                  <p className="text-xs text-slate-600">Weekly Periods</p>
                  <p className="text-2xl font-bold text-slate-900 font-display tabular-nums mt-1">
                    {linkedTeacher.weeklyPeriods}
                  </p>
                </div>
                <div className="rounded-xl bg-[#EFF7FF] p-4">
                  <p className="text-xs text-slate-600">Experience</p>
                  <p className="text-2xl font-bold text-slate-900 font-display tabular-nums mt-1">
                    {linkedTeacher.experienceYears} Yrs
                  </p>
                </div>
                <div className="rounded-xl bg-[#EEFBF3] p-4">
                  <p className="text-xs text-slate-600">Own Pay Scale</p>
                  <p className="text-xl font-bold text-emerald-700 font-display tabular-nums mt-1">
                    ₹{linkedTeacher.salaryMonthly.toLocaleString('en-IN')}/mo
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFF5EE] p-4">
                  <p className="text-xs text-slate-600">Leave Balance</p>
                  <p className="text-2xl font-bold text-slate-900 font-display tabular-nums mt-1">
                    8 Days
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-slate-600">
                <p>
                  Logged in with <strong className="text-slate-900">{currentUser.roleLabel}</strong> privileges across{' '}
                  <strong className="text-slate-900">{permittedModules.length}</strong> active modules.
                </p>
                <div className="rounded-xl bg-[#F7F8FC] p-4 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-600">Campus Security Status</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    2FA &amp; RBAC Verified
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-12 bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">VidyaDesk Mobile App (Android &amp; iOS)</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Install on your phone for instant routine, bus stop alerts, and digital ID access.
              </p>
            </div>
            <StoreBadges variant="dark" size="sm" />
          </div>
        </div>
      )}

      {activeTab === 'academics' && linkedStudent && (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {linkedStudent.name} · Subject Performance
              </h3>
              <p className="text-xs text-slate-500">
                {linkedStudent.className}-{linkedStudent.section} · Total {linkedStudent.marksTotal} /{' '}
                {linkedStudent.maxMarks} ({linkedStudent.percentage}%)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowReportCard(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EFEAFF] text-[#5B46F6] text-xs font-semibold hover:bg-indigo-100 cursor-pointer"
            >
              <Award className="w-3.5 h-3.5" />
              Open Official Report Card
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {linkedStudent.subjectScores.map((sc) => (
              <div key={sc.subject} className="rounded-xl bg-[#F7F8FC] p-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-800">{sc.subject}</span>
                  <span className="font-mono text-xs font-bold text-[#5B46F6] tabular-nums">
                    {sc.marks} / {sc.max}
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#5B46F6] rounded-full"
                    style={{ width: `${(sc.marks / sc.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'services' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Fee / Financial Card */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
              <Wallet className="w-4 h-4 text-[#5B46F6]" />
              <span>{linkedStudent ? 'Fee Receipts' : 'Campus Account'}</span>
            </div>
            {myFees.length > 0 ? (
              <div className="space-y-2.5">
                {myFees.map((f) => (
                  <div key={f.id} className="rounded-xl bg-[#F7F8FC] p-3 text-xs space-y-1">
                    <div className="flex justify-between font-semibold text-slate-900">
                      <span>{f.term}</span>
                      <span className="font-mono tabular-nums">₹{f.amount.toLocaleString('en-IN')}</span>
                    </div>
                    <p className="text-slate-500 font-mono">
                      {f.receiptNo} · {f.status}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                All staff &amp; campus financial records follow your assigned role scope.
              </p>
            )}
          </div>

          {/* Library Loans */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
              <BookOpen className="w-4 h-4 text-sky-600" />
              <span>Issued Library Books</span>
            </div>
            {myBooks.length > 0 ? (
              <div className="space-y-2.5">
                {myBooks.map((b) => (
                  <div key={b.id} className="rounded-xl bg-[#F7F8FC] p-3 text-xs space-y-1">
                    <p className="font-semibold text-slate-900">{b.title}</p>
                    <p className="text-slate-500">Due {b.dueDate} · Shelf {b.shelfCode}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">No active book checkouts right now.</p>
            )}
          </div>

          {/* Transport / Schedule */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
              {myRoute ? <Bus className="w-4 h-4 text-amber-600" /> : <Home className="w-4 h-4 text-emerald-600" />}
              <span>{myRoute ? 'Assigned Bus Pass' : 'Weekly Class Load'}</span>
            </div>
            {myRoute ? (
              <div className="rounded-xl bg-[#F7F8FC] p-3.5 text-xs space-y-1.5">
                <p className="font-semibold text-slate-900">{myRoute.routeNo} · {myRoute.routeName}</p>
                <p className="text-slate-500 font-mono">{myRoute.vehicleNo} · {myRoute.departureTime}</p>
                <p className="text-slate-600">Driver: {myRoute.driverName}</p>
              </div>
            ) : (
              <div className="space-y-2">
                {routine.slice(0, 3).map((r) => (
                  <div key={r.id} className="rounded-xl bg-[#F7F8FC] p-2.5 text-xs flex justify-between">
                    <span className="font-medium text-slate-800">{r.subject}</span>
                    <span className="font-mono text-slate-500">{r.timeRange}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'permissions' && (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-[#5B46F6]" />
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Screens Visible to {currentUser.roleLabel}
              </h3>
              <p className="text-xs text-slate-500">
                Only modules permitted for your role are shown in navigation and accessible here.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {permittedModules.map((mod) => {
              const p = permissions[activeRole][mod.id];
              const caps = [
                p.view && 'View',
                p.create && 'Create',
                p.edit && 'Edit',
                p.export && 'Export',
              ]
                .filter(Boolean)
                .join(' · ');
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => navigate(mod.path)}
                  className="text-left rounded-xl border border-slate-200/80 p-3.5 hover:border-[#5B46F6] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900">{mod.label}</span>
                    <UserCheck className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-[11px] font-mono text-[#5B46F6] mt-1">{caps}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {showEditProfile && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Edit Profile &amp; Photo</h2>
              <button
                type="button"
                onClick={() => setShowEditProfile(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3.5">
              <AvatarPicker
                value={profileForm.avatar}
                name={profileForm.name}
                onChange={(avatar) => setProfileForm({ ...profileForm, avatar })}
              />

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#5B46F6]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Phone</label>
                  <input
                    required
                    type="text"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#5B46F6]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Blood Group</label>
                  <input
                    required
                    type="text"
                    value={profileForm.bloodGroup}
                    onChange={(e) => setProfileForm({ ...profileForm, bloodGroup: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#5B46F6]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Residential Address</label>
                <input
                  required
                  type="text"
                  value={profileForm.address}
                  onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#5B46F6]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditProfile(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <RealisticReportCardModal
        student={showReportCard ? linkedStudent : null}
        onClose={() => setShowReportCard(false)}
      />
    </div>
  );
};
