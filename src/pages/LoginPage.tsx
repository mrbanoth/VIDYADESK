import React, { useState } from 'react';
import {
  Calendar,
  CreditCard,
  Fingerprint,
  KeyRound,
  Lock,
  MessageSquareCode,
  QrCode,
  ShieldCheck,
  Smartphone,
  User,
  X,
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { AVATARS } from '../data/mockData';
import { RoleId } from '../types/school';
import { Avatar } from '../components/ui/Avatar';
import { AvatarPicker } from '../components/ui/AvatarPicker';
import { StoreBadges } from '../components/pwa/PWAInstallButton';
import { DeskLoginIllustration } from '../components/auth/DeskLoginIllustration';
import { SmartQRScannerModal } from '../components/ui/RealisticQRCode';
import { GoogleLogoSvg, GoogleSignInModal } from '../components/auth/GoogleSignInModal';
import { CheckoutOrder, RazorpayCheckoutModal } from '../components/payments/RazorpayCheckoutModal';

type AuthMode = 'signin' | 'signup';
type SignUpTrack = 'admission' | 'school' | 'staff';

const ROLE_LOGIN_PROFILES: Record<
  RoleId,
  {
    shortTitle: string;
    heading: string;
    methodName: string;
    subtitle: string;
  }
> = {
  student: {
    shortTitle: 'Student',
    heading: 'Student Login',
    methodName: 'Admission ID + DOB',
    subtitle: 'make sure your account is secure',
  },
  parent: {
    shortTitle: 'Parent',
    heading: 'Parent Login',
    methodName: 'Mobile + WhatsApp OTP',
    subtitle: 'verify with your registered mobile OTP',
  },
  teacher: {
    shortTitle: 'Teacher',
    heading: 'Teacher Login',
    methodName: 'Faculty ID + PIN',
    subtitle: 'make sure your account is secure',
  },
  admin: {
    shortTitle: 'Principal',
    heading: 'Principal Login',
    methodName: 'Campus Code + 2FA',
    subtitle: 'protected with 2FA & Google Workspace',
  },
  accountant: {
    shortTitle: 'Accounts',
    heading: 'Accounts Login',
    methodName: 'Desk ID + Settlement PIN',
    subtitle: 'fee ledger & Razorpay desk access',
  },
  librarian: {
    shortTitle: 'Librarian',
    heading: 'Library Login',
    methodName: 'Barcode ID + Passcode',
    subtitle: 'make sure your account is secure',
  },
};

const ORDERED_ROLES: RoleId[] = [
  'student',
  'parent',
  'teacher',
  'admin',
  'accountant',
  'librarian',
];

export const LoginPage: React.FC = () => {
  const { personas, loginAsRole, addStudent } = useSchool();

  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const [selectedRole, setSelectedRole] = useState<RoleId>('student');

  const [googleOpen, setGoogleOpen] = useState(false);
  const [googleTitle, setGoogleTitle] = useState('Choose a Google Account');
  const [qrScannerOpen, setQrScannerOpen] = useState(false);

  // Role-distinct Sign-In states
  const [campusCode, setCampusCode] = useState('VD-HYD-01');
  const [adminAuthCode, setAdminAuthCode] = useState('842910');

  const [teacherEmpId, setTeacherEmpId] = useState('TCH-101');
  const [teacherPin, setTeacherPin] = useState('4412');

  const [studentAdmId, setStudentAdmId] = useState('VD26104');
  const [studentDob, setStudentDob] = useState('2010-08-14');

  const [parentPhone, setParentPhone] = useState('+91 98480 41101');
  const [otpSent, setOtpSent] = useState(true);
  const [parentOtp, setParentOtp] = useState('4829');

  const [accountDeskId, setAccountDeskId] = useState('VD-ACC-04');
  const [accountPin, setAccountPin] = useState('9081');

  const [libraryId, setLibraryId] = useState('VD-LIB-02');
  const [libraryPasscode, setLibraryPasscode] = useState('3319');

  const [authFeedback, setAuthFeedback] = useState<string | null>(null);

  // Sign-Up tracks
  const [signUpTrack, setSignUpTrack] = useState<SignUpTrack>('admission');
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentClass, setNewStudentClass] = useState('Class 08');
  const [newStudentAvatar, setNewStudentAvatar] = useState(AVATARS.studentGirl);
  const [newParentName, setNewParentName] = useState('');
  const [newParentPhone, setNewParentPhone] = useState('+91 98490 ');
  const [signupOtpSent, setSignupOtpSent] = useState(false);
  const [signupOtp, setSignupOtp] = useState('');
  const [payOnSignup, setPayOnSignup] = useState(true);
  const [signupCheckout, setSignupCheckout] = useState<CheckoutOrder | null>(null);
  const [pendingSignupStudent, setPendingSignupStudent] = useState<{
    name: string;
    className: string;
    avatar: string;
    guardianName: string;
    guardianPhone: string;
  } | null>(null);

  const [schoolName, setSchoolName] = useState('');
  const [schoolBoard, setSchoolBoard] = useState('CBSE');
  const [schoolCity, setSchoolCity] = useState('Hyderabad');
  const [principalName, setPrincipalName] = useState('');

  const [inviteCode, setInviteCode] = useState('VD-FAC-2026');
  const [staffName, setStaffName] = useState('');
  const [staffRole, setStaffRole] = useState<'teacher' | 'accountant' | 'librarian'>('teacher');
  const [staffPin, setStaffPin] = useState('');

  const activeProfile = ROLE_LOGIN_PROFILES[selectedRole];
  const activePersona = personas[selectedRole];

  const openGoogleModal = (customTitle?: string) => {
    setGoogleTitle(customTitle || `Sign in as ${activePersona.roleLabel}`);
    setGoogleOpen(true);
  };

  const handleRoleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthFeedback(null);

    if (selectedRole === 'parent' && parentOtp.trim().length < 4) {
      setAuthFeedback('Enter the 4-digit WhatsApp / SMS OTP to continue.');
      return;
    }
    if (selectedRole === 'admin' && adminAuthCode.trim().length < 6) {
      setAuthFeedback('Enter the 6-digit Authenticator verification code.');
      return;
    }

    loginAsRole(selectedRole);
  };

  const handleAdmissionSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim() || !newParentName.trim()) return;

    if (payOnSignup) {
      setPendingSignupStudent({
        name: newStudentName.trim(),
        className: newStudentClass,
        avatar: newStudentAvatar,
        guardianName: newParentName.trim(),
        guardianPhone: newParentPhone.trim() || '+91 98490 55441',
      });
      setSignupCheckout({
        title: `New Admission · ${newStudentName.trim()}`,
        studentName: newStudentName.trim(),
        classLabel: `${newStudentClass}-A`,
        amount: 32500,
        customerPhone: newParentPhone.trim() || '+91 98490 55441',
        customerEmail: 'admissions@vidyadesk.edu.in',
      });
      return;
    }

    addStudent(
      {
        rollNo: `${Math.floor(25 + Math.random() * 60)}`,
        name: newStudentName.trim(),
        avatar: newStudentAvatar,
        gender: 'Female',
        className: newStudentClass,
        section: 'A',
        guardianName: newParentName.trim(),
        guardianPhone: newParentPhone.trim() || '+91 98490 55441',
        email: `${newStudentName.trim().toLowerCase().replace(/\s+/g, '.')}@vidyadesk.edu.in`,
        attendancePct: 100,
        marksTotal: 450,
        maxMarks: 500,
        percentage: 90,
        feeStatus: 'Pending',
        feeBalance: 32500,
        house: 'Aravalli',
        admissionDate: '06 Dec 2026',
        subjectScores: [
          { subject: 'Mathematics', marks: 90, max: 100 },
          { subject: 'Science', marks: 91, max: 100 },
          { subject: 'English', marks: 88, max: 100 },
          { subject: 'Social Studies', marks: 89, max: 100 },
          { subject: 'Computer Science', marks: 92, max: 100 },
        ],
      },
      { amount: 32500, paidNow: false }
    );

    loginAsRole('parent');
  };

  const handleSignupPaymentSuccess = (method: 'UPI' | 'NetBanking' | 'Cheque' | 'Cash') => {
    if (pendingSignupStudent) {
      addStudent(
        {
          rollNo: `${Math.floor(25 + Math.random() * 60)}`,
          name: pendingSignupStudent.name,
          avatar: pendingSignupStudent.avatar,
          gender: 'Female',
          className: pendingSignupStudent.className,
          section: 'A',
          guardianName: pendingSignupStudent.guardianName,
          guardianPhone: pendingSignupStudent.guardianPhone,
          email: `${pendingSignupStudent.name.toLowerCase().replace(/\s+/g, '.')}@vidyadesk.edu.in`,
          attendancePct: 100,
          marksTotal: 460,
          maxMarks: 500,
          percentage: 92,
          feeStatus: 'Paid',
          feeBalance: 0,
          house: 'Nilgiri',
          admissionDate: '06 Dec 2026',
          subjectScores: [
            { subject: 'Mathematics', marks: 92, max: 100 },
            { subject: 'Science', marks: 93, max: 100 },
            { subject: 'English', marks: 90, max: 100 },
            { subject: 'Social Studies', marks: 91, max: 100 },
            { subject: 'Computer Science', marks: 94, max: 100 },
          ],
        },
        { amount: 32500, paidNow: true, method }
      );
    }
    setSignupCheckout(null);
    setPendingSignupStudent(null);
    loginAsRole('parent');
  };

  const handleSchoolSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    openGoogleModal(`Link Google Workspace for ${schoolName.trim() || 'Your School'}`);
  };

  const handleStaffInviteSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsRole(staffRole);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#5B46F6] via-[#4F3AE8] to-[#3B28CC] text-slate-900 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-10 gap-5">
      {/* Main Pure-White Floating Auth Card matching reference */}
      <div className="w-full max-w-[940px] bg-white rounded-2xl shadow-[0_24px_60px_-15px_rgba(24,16,84,0.42)] overflow-hidden relative">
        {/* Top-Right Close / Switch Mode Action */}
        <button
          type="button"
          onClick={() => {
            setAuthFeedback(null);
            if (authMode === 'signup') {
              setAuthMode('signin');
            } else {
              setSelectedRole('student');
            }
          }}
          title={authMode === 'signup' ? 'Back to Sign In' : 'Reset selection'}
          aria-label={authMode === 'signup' ? 'Back to Sign In' : 'Reset selection'}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-center">
          {/* Left Panel: Centered Title, Subtitle, Flat Vector Illustration & Role Chips */}
          <div className="md:col-span-6 px-6 pt-9 pb-6 sm:px-10 sm:py-10 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-slate-100">
            <div className="space-y-1 mb-5">
              <h1 className="text-2xl font-medium tracking-tight text-slate-900">
                {authMode === 'signin' ? activeProfile.heading : 'Register Account'}
              </h1>
              <p className="text-xs text-slate-400">
                {authMode === 'signin'
                  ? activeProfile.subtitle
                  : 'choose an admission, campus or staff track'}
              </p>
            </div>

            <div className="w-full py-1">
              <DeskLoginIllustration role={selectedRole} mode={authMode} />
            </div>

            {authMode === 'signin' ? (
              <div className="w-full mt-5 space-y-2.5">
                <p className="text-[11px] font-medium text-slate-400">
                  Switch Campus Role
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  {ORDERED_ROLES.map((roleKey) => {
                    const p = personas[roleKey];
                    const active = selectedRole === roleKey;
                    return (
                      <button
                        key={roleKey}
                        type="button"
                        onClick={() => {
                          setSelectedRole(roleKey);
                          setAuthFeedback(null);
                        }}
                        className={`p-1.5 rounded-xl border transition-all cursor-pointer flex flex-col items-center gap-1 ${
                          active
                            ? 'bg-[#EFEAFF] border-[#5B46F6] text-[#5B46F6] shadow-2xs'
                            : 'bg-slate-50/80 border-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                        }`}
                      >
                        <Avatar src={p.avatar} name={p.name} size="sm" />
                        <span className="text-[10px] font-semibold leading-tight truncate w-full">
                          {ROLE_LOGIN_PROFILES[roleKey].shortTitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="w-full mt-5 grid grid-cols-3 gap-1.5">
                {[
                  { id: 'admission' as const, label: 'Student' },
                  { id: 'school' as const, label: 'New Campus' },
                  { id: 'staff' as const, label: 'Staff Invite' },
                ].map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSignUpTrack(track.id)}
                    className={`min-h-[38px] px-2 rounded-xl border text-[11px] font-semibold transition-colors cursor-pointer ${
                      signUpTrack === track.id
                        ? 'bg-[#EFEAFF] border-[#5B46F6] text-[#5B46F6]'
                        : 'bg-slate-50 border-transparent text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {track.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Panel: Centered Stacked Logo + Clean Underline Form + Bold Yellow Pill CTA */}
          <div className="md:col-span-6 px-6 py-8 sm:px-10 sm:py-10 flex flex-col justify-center">
            <div className="max-w-[330px] w-full mx-auto">
              {/* Centered Stacked VidyaDesk Emblem */}
              <div className="flex flex-col items-center text-center mb-7">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#5B46F6] via-[#4F3AE8] to-[#3724C6] flex items-center justify-center text-white shadow-sm mb-2">
                  <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
                    <path
                      d="M7 7.5C7 6.12 8.12 5 9.5 5H22.5C23.88 5 25 6.12 25 7.5V16.5C25 22.1 20.4 25.8 16 27.5C11.6 25.8 7 22.1 7 16.5V7.5Z"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11.2 12.5L16 20L20.8 12.5"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="16" cy="10.2" r="1.7" fill="#A5B4FC" />
                  </svg>
                </div>
                <span className="font-display font-extrabold text-lg tracking-wider text-slate-900 uppercase">
                  VIDYA<span className="text-[#5B46F6]">DESK</span>
                </span>
                <span className="text-[10px] font-medium tracking-widest text-slate-400 uppercase mt-0.5">
                  {authMode === 'signin'
                    ? `${activePersona.name} · ${activeProfile.methodName}`
                    : 'Campus Onboarding Portal'}
                </span>
              </div>

              {authMode === 'signin' ? (
                <form onSubmit={handleRoleSignIn} className="space-y-5">
                  {selectedRole === 'student' && (
                    <>
                      <div className="relative border-b border-slate-200 focus-within:border-[#5B46F6] transition-colors">
                        <input
                          type="text"
                          value={studentAdmId}
                          onChange={(e) => setStudentAdmId(e.target.value)}
                          placeholder="Type Your Student ID Number"
                          aria-label="Student Admission Number"
                          className="w-full h-11 pr-8 bg-transparent text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none"
                        />
                        <User className="w-4 h-4 text-slate-300 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                      <div className="relative border-b border-slate-200 focus-within:border-[#5B46F6] transition-colors">
                        <input
                          type="date"
                          value={studentDob}
                          onChange={(e) => setStudentDob(e.target.value)}
                          aria-label="Student Date of Birth"
                          className="w-full h-11 pr-8 bg-transparent text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none"
                        />
                        <Calendar className="w-4 h-4 text-slate-300 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </>
                  )}

                  {selectedRole === 'parent' && (
                    <>
                      <div className="relative border-b border-slate-200 focus-within:border-[#5B46F6] transition-colors flex items-center gap-2">
                        <input
                          type="tel"
                          value={parentPhone}
                          onChange={(e) => setParentPhone(e.target.value)}
                          placeholder="Registered Parent Mobile (+91)"
                          aria-label="Registered Parent Mobile"
                          className="flex-1 h-11 bg-transparent text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setOtpSent(true)}
                          className="text-[11px] font-semibold text-[#5B46F6] hover:underline cursor-pointer shrink-0"
                        >
                          {otpSent ? 'Resend' : 'Send OTP'}
                        </button>
                        <Smartphone className="w-4 h-4 text-slate-300 shrink-0" />
                      </div>
                      <div className="relative border-b border-slate-200 focus-within:border-[#5B46F6] transition-colors">
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={4}
                          value={parentOtp}
                          onChange={(e) => setParentOtp(e.target.value)}
                          placeholder="4-Digit WhatsApp OTP (4829)"
                          aria-label="4-Digit WhatsApp OTP"
                          className="w-full h-11 pr-8 bg-transparent text-sm font-mono tracking-widest text-slate-800 placeholder:text-slate-300 placeholder:font-sans placeholder:tracking-normal focus:outline-none"
                        />
                        <MessageSquareCode className="w-4 h-4 text-slate-300 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </>
                  )}

                  {selectedRole === 'teacher' && (
                    <>
                      <div className="relative border-b border-slate-200 focus-within:border-[#5B46F6] transition-colors">
                        <input
                          type="text"
                          value={teacherEmpId}
                          onChange={(e) => setTeacherEmpId(e.target.value)}
                          placeholder="Type Faculty Employee ID"
                          aria-label="Faculty Employee ID"
                          className="w-full h-11 pr-8 bg-transparent text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none"
                        />
                        <User className="w-4 h-4 text-slate-300 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                      <div className="relative border-b border-slate-200 focus-within:border-[#5B46F6] transition-colors">
                        <input
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          value={teacherPin}
                          onChange={(e) => setTeacherPin(e.target.value)}
                          placeholder="4-Digit Campus PIN"
                          aria-label="4-Digit Campus PIN"
                          className="w-full h-11 pr-8 bg-transparent text-sm font-mono tracking-widest text-slate-800 placeholder:text-slate-300 placeholder:font-sans placeholder:tracking-normal focus:outline-none"
                        />
                        <Lock className="w-4 h-4 text-slate-300 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </>
                  )}

                  {selectedRole === 'admin' && (
                    <>
                      <div className="relative border-b border-slate-200 focus-within:border-[#5B46F6] transition-colors">
                        <input
                          type="text"
                          value={campusCode}
                          onChange={(e) => setCampusCode(e.target.value)}
                          placeholder="Type Campus Code"
                          aria-label="Campus Code"
                          className="w-full h-11 pr-8 bg-transparent text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none"
                        />
                        <ShieldCheck className="w-4 h-4 text-slate-300 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                      <div className="relative border-b border-slate-200 focus-within:border-[#5B46F6] transition-colors">
                        <input
                          type="text"
                          maxLength={6}
                          value={adminAuthCode}
                          onChange={(e) => setAdminAuthCode(e.target.value)}
                          placeholder="6-Digit Authenticator Code"
                          aria-label="6-Digit Authenticator Code"
                          className="w-full h-11 pr-8 bg-transparent text-sm font-mono tracking-widest text-slate-800 placeholder:text-slate-300 placeholder:font-sans placeholder:tracking-normal focus:outline-none"
                        />
                        <KeyRound className="w-4 h-4 text-slate-300 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </>
                  )}

                  {selectedRole === 'accountant' && (
                    <>
                      <div className="relative border-b border-slate-200 focus-within:border-[#5B46F6] transition-colors">
                        <input
                          type="text"
                          value={accountDeskId}
                          onChange={(e) => setAccountDeskId(e.target.value)}
                          placeholder="Type Finance Desk ID"
                          aria-label="Finance Desk ID"
                          className="w-full h-11 pr-8 bg-transparent text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none"
                        />
                        <CreditCard className="w-4 h-4 text-slate-300 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                      <div className="relative border-b border-slate-200 focus-within:border-[#5B46F6] transition-colors">
                        <input
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          value={accountPin}
                          onChange={(e) => setAccountPin(e.target.value)}
                          placeholder="Settlement Security PIN"
                          aria-label="Settlement Security PIN"
                          className="w-full h-11 pr-8 bg-transparent text-sm font-mono tracking-widest text-slate-800 placeholder:text-slate-300 placeholder:font-sans placeholder:tracking-normal focus:outline-none"
                        />
                        <Lock className="w-4 h-4 text-slate-300 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </>
                  )}

                  {selectedRole === 'librarian' && (
                    <>
                      <div className="relative border-b border-slate-200 focus-within:border-[#5B46F6] transition-colors">
                        <input
                          type="text"
                          value={libraryId}
                          onChange={(e) => setLibraryId(e.target.value)}
                          placeholder="Type Library Barcode ID"
                          aria-label="Library Barcode ID"
                          className="w-full h-11 pr-8 bg-transparent text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none"
                        />
                        <User className="w-4 h-4 text-slate-300 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                      <div className="relative border-b border-slate-200 focus-within:border-[#5B46F6] transition-colors">
                        <input
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          value={libraryPasscode}
                          onChange={(e) => setLibraryPasscode(e.target.value)}
                          placeholder="Library Desk Passcode"
                          aria-label="Library Desk Passcode"
                          className="w-full h-11 pr-8 bg-transparent text-sm font-mono tracking-widest text-slate-800 placeholder:text-slate-300 placeholder:font-sans placeholder:tracking-normal focus:outline-none"
                        />
                        <Lock className="w-4 h-4 text-slate-300 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </>
                  )}

                  {/* Micro-links row matching reference ("Forgot Password?" / "Register") */}
                  <div className="flex items-center justify-between text-xs pt-0.5">
                    {selectedRole === 'student' ? (
                      <button
                        type="button"
                        onClick={() => setQrScannerOpen(true)}
                        className="text-slate-400 hover:text-slate-700 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        <span>Scan Smart ID QR</span>
                      </button>
                    ) : selectedRole === 'admin' ? (
                      <button
                        type="button"
                        onClick={() => loginAsRole('admin')}
                        className="text-slate-400 hover:text-slate-700 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Fingerprint className="w-3.5 h-3.5" />
                        <span>Use Passkey / TouchID</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => loginAsRole(selectedRole)}
                        className="text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        1-Tap Demo Access
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setAuthMode('signup')}
                      className="text-slate-500 hover:text-slate-900 font-medium cursor-pointer"
                    >
                      Register
                    </button>
                  </div>

                  {authFeedback && (
                    <p className="text-xs font-medium text-rose-600">{authFeedback}</p>
                  )}

                  {/* Bold Rounded-Full Royal Indigo Pill LOGIN CTA */}
                  <div className="pt-2 space-y-2.5">
                    <button
                      type="submit"
                      className="w-full h-11 rounded-full bg-[#5B46F6] hover:bg-[#4B36E0] text-white text-sm font-bold tracking-wider uppercase shadow-[0_10px_24px_-6px_rgba(91,70,246,0.55)] transition-all cursor-pointer"
                    >
                      {selectedRole === 'parent' ? 'VERIFY OTP & LOGIN' : 'LOGIN'}
                    </button>

                    <button
                      type="button"
                      onClick={() => openGoogleModal(`Continue as ${activePersona.roleLabel}`)}
                      className="w-full h-10 rounded-full bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <GoogleLogoSvg className="w-4 h-4" />
                      <span>Continue with Google</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Clean Sign-Up Mode inside the exact same card */
                <div className="space-y-4">
                  {signUpTrack === 'admission' && (
                    <form onSubmit={handleAdmissionSignUp} className="space-y-3.5">
                      <AvatarPicker
                        value={newStudentAvatar}
                        name={newStudentName || 'New Scholar'}
                        onChange={setNewStudentAvatar}
                      />

                      <div className="grid grid-cols-3 gap-3">
                        <div className="col-span-2 border-b border-slate-200 focus-within:border-[#5B46F6]">
                          <input
                            required
                            type="text"
                            placeholder="Student Full Name"
                            value={newStudentName}
                            onChange={(e) => setNewStudentName(e.target.value)}
                            className="w-full h-10 bg-transparent text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none"
                          />
                        </div>
                        <div className="border-b border-slate-200 focus-within:border-[#5B46F6]">
                          <select
                            value={newStudentClass}
                            onChange={(e) => setNewStudentClass(e.target.value)}
                            className="w-full h-10 bg-transparent text-xs font-medium text-slate-700 focus:outline-none"
                          >
                            {['Class 06', 'Class 07', 'Class 08', 'Class 09', 'Class 10'].map((c) => (
                              <option key={c}>{c}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="border-b border-slate-200 focus-within:border-[#5B46F6]">
                        <input
                          required
                          type="text"
                          placeholder="Parent / Guardian Full Name"
                          value={newParentName}
                          onChange={(e) => setNewParentName(e.target.value)}
                          className="w-full h-10 bg-transparent text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none"
                        />
                      </div>

                      <div className="border-b border-slate-200 focus-within:border-[#5B46F6] flex items-center gap-2">
                        <input
                          required
                          type="tel"
                          placeholder="Parent Mobile (+91)"
                          value={newParentPhone}
                          onChange={(e) => setNewParentPhone(e.target.value)}
                          className="flex-1 min-w-0 h-10 bg-transparent text-sm font-mono text-slate-800 placeholder:text-slate-300 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setSignupOtpSent(true);
                            setSignupOtp('7391');
                          }}
                          className="text-[11px] font-semibold text-[#5B46F6] hover:underline cursor-pointer shrink-0"
                        >
                          {signupOtpSent ? `OTP: ${signupOtp}` : 'Send OTP'}
                        </button>
                      </div>

                      <label className="flex items-center justify-between p-2.5 rounded-xl bg-[#F8F6FF] border border-indigo-200/80 cursor-pointer">
                        <div>
                          <p className="text-xs font-semibold text-slate-900">
                            Pay Admission Fee Now (₹32,500)
                          </p>
                          <p className="text-[10px] text-slate-500">
                            Instant Razorpay UPI / Card checkout
                          </p>
                        </div>
                        <input
                          type="checkbox"
                          checked={payOnSignup}
                          onChange={(e) => setPayOnSignup(e.target.checked)}
                          className="w-4 h-4 accent-[#5B46F6]"
                        />
                      </label>

                      <button
                        type="submit"
                        className="w-full h-11 rounded-full bg-[#5B46F6] hover:bg-[#4B36E0] text-white text-xs font-bold tracking-wider uppercase shadow-[0_10px_24px_-6px_rgba(91,70,246,0.55)] transition-all cursor-pointer"
                      >
                        {payOnSignup ? 'PAY & REGISTER STUDENT' : 'REGISTER STUDENT'}
                      </button>
                    </form>
                  )}

                  {signUpTrack === 'school' && (
                    <form onSubmit={handleSchoolSignUp} className="space-y-4">
                      <div className="border-b border-slate-200 focus-within:border-[#5B46F6]">
                        <input
                          required
                          type="text"
                          placeholder="School / Institution Name"
                          value={schoolName}
                          onChange={(e) => setSchoolName(e.target.value)}
                          className="w-full h-10 bg-transparent text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="border-b border-slate-200 focus-within:border-[#5B46F6]">
                          <select
                            value={schoolBoard}
                            onChange={(e) => setSchoolBoard(e.target.value)}
                            className="w-full h-10 bg-transparent text-sm text-slate-700 focus:outline-none"
                          >
                            <option>CBSE</option>
                            <option>ICSE</option>
                            <option>State Board</option>
                            <option>IB / Cambridge</option>
                          </select>
                        </div>
                        <div className="border-b border-slate-200 focus-within:border-[#5B46F6]">
                          <input
                            required
                            type="text"
                            placeholder="City"
                            value={schoolCity}
                            onChange={(e) => setSchoolCity(e.target.value)}
                            className="w-full h-10 bg-transparent text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none"
                          />
                        </div>
                      </div>
                      <div className="border-b border-slate-200 focus-within:border-[#5B46F6]">
                        <input
                          required
                          type="text"
                          placeholder="Principal Full Name"
                          value={principalName}
                          onChange={(e) => setPrincipalName(e.target.value)}
                          className="w-full h-10 bg-transparent text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full h-11 rounded-full bg-[#5B46F6] hover:bg-[#4B36E0] text-white text-xs font-bold tracking-wide inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_-6px_rgba(91,70,246,0.55)] cursor-pointer"
                      >
                        <GoogleLogoSvg className="w-4 h-4" />
                        <span>LINK GOOGLE &amp; LAUNCH CAMPUS</span>
                      </button>
                    </form>
                  )}

                  {signUpTrack === 'staff' && (
                    <form onSubmit={handleStaffInviteSignUp} className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="border-b border-slate-200 focus-within:border-[#5B46F6]">
                          <input
                            required
                            type="text"
                            placeholder="Invite Code"
                            value={inviteCode}
                            onChange={(e) => setInviteCode(e.target.value)}
                            className="w-full h-10 bg-transparent text-sm font-mono text-slate-800 focus:outline-none"
                          />
                        </div>
                        <div className="border-b border-slate-200 focus-within:border-[#5B46F6]">
                          <select
                            value={staffRole}
                            onChange={(e) =>
                              setStaffRole(
                                e.target.value as 'teacher' | 'accountant' | 'librarian'
                              )
                            }
                            className="w-full h-10 bg-transparent text-xs font-medium text-slate-700 focus:outline-none"
                          >
                            <option value="teacher">Teacher</option>
                            <option value="accountant">Accounts</option>
                            <option value="librarian">Librarian</option>
                          </select>
                        </div>
                      </div>
                      <div className="border-b border-slate-200 focus-within:border-[#5B46F6]">
                        <input
                          required
                          type="text"
                          placeholder="Your Full Name"
                          value={staffName}
                          onChange={(e) => setStaffName(e.target.value)}
                          className="w-full h-10 bg-transparent text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none"
                        />
                      </div>
                      <div className="border-b border-slate-200 focus-within:border-[#5B46F6]">
                        <input
                          required
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          placeholder="Set 4-Digit Quick PIN"
                          value={staffPin}
                          onChange={(e) => setStaffPin(e.target.value)}
                          className="w-full h-10 bg-transparent text-sm font-mono tracking-widest text-slate-800 placeholder:text-slate-300 placeholder:font-sans placeholder:tracking-normal focus:outline-none"
                        />
                      </div>
                      <div className="space-y-2 pt-1">
                        <button
                          type="submit"
                          className="w-full h-11 rounded-full bg-[#5B46F6] hover:bg-[#4B36E0] text-white text-xs font-bold tracking-wider uppercase shadow-[0_10px_24px_-6px_rgba(91,70,246,0.55)] cursor-pointer"
                        >
                          ACTIVATE PIN &amp; ENTER
                        </button>
                        <button
                          type="button"
                          onClick={() => openGoogleModal('Claim Invite with Google Workspace')}
                          className="w-full h-10 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <GoogleLogoSvg className="w-4 h-4" />
                          <span>Claim Invite with Google</span>
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="flex items-center justify-between pt-1 text-xs">
                    <span className="text-slate-400">Already registered?</span>
                    <button
                      type="button"
                      onClick={() => setAuthMode('signin')}
                      className="font-semibold text-slate-800 hover:text-[#5B46F6] cursor-pointer"
                    >
                      Back to Login
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Compact Google Play & Apple App Store PWA Strip directly below the card */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <StoreBadges variant="light" size="sm" />
      </div>

      {/* Google Account Chooser */}
      <GoogleSignInModal
        isOpen={googleOpen}
        preferredRole={selectedRole}
        title={googleTitle}
        onClose={() => setGoogleOpen(false)}
        onSelectAccount={(role) => {
          setGoogleOpen(false);
          loginAsRole(role);
        }}
      />

      {/* Smart ID QR Scanner Modal */}
      <SmartQRScannerModal
        open={qrScannerOpen}
        studentName={personas.student.name}
        studentId={studentAdmId || personas.student.id}
        studentClass={personas.student.designation}
        studentAvatar={personas.student.avatar}
        onClose={() => setQrScannerOpen(false)}
        onVerifiedLogin={() => {
          setQrScannerOpen(false);
          loginAsRole('student');
        }}
      />

      {/* Razorpay Checkout inside Sign-Up New Admission */}
      <RazorpayCheckoutModal
        open={!!signupCheckout}
        order={signupCheckout}
        onClose={() => {
          setSignupCheckout(null);
          setPendingSignupStudent(null);
        }}
        onSuccess={(method) => handleSignupPaymentSuccess(method)}
      />
    </div>
  );
};
