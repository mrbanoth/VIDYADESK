import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  FileSpreadsheet,
  LayoutDashboard,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
  X,
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { Avatar } from '../ui/Avatar';

interface AppTourOverlayProps {
  open: boolean;
  onClose: () => void;
}

export const AppTourOverlay: React.FC<AppTourOverlayProps> = ({ open, onClose }) => {
  const { currentUser, activeRole, navigate } = useSchool();
  const [stepIndex, setStepIndex] = useState(0);

  const steps = useMemo(() => {
    const isPersonal = activeRole === 'student' || activeRole === 'parent';
    return [
      {
        title: `Welcome to VidyaDesk, ${currentUser.name.split(' ')[0]}`,
        badge: `${currentUser.roleLabel} View`,
        desc: isPersonal
          ? 'Your workspace is strictly isolated to your personal academic routine, marks, attendance, fees, and Digital ID — private staff payroll and admin directories remain hidden.'
          : 'You are viewing the role-isolated campus workspace. Every sidebar module, action button, and KPI adapts strictly to your active role permissions.',
        icon: LayoutDashboard,
        actionLabel: 'Go to Dashboard',
        actionPath: '/',
      },
      {
        title: 'Responsive Navigation & Mobile Menu',
        badge: 'Step 2 · Always Accessible',
        desc: 'Use the fixed left sidebar on desktop, or tap the top Menu button and scrollable module bar on tablets and phones — zero hidden controls.',
        icon: Compass,
        actionLabel: 'Open My Profile',
        actionPath: '/profile',
      },
      {
        title: 'Official Report Cards & Scannable QR Pass',
        badge: 'Step 3 · Verified Records',
        desc: 'Open CBSE-grade term report cards with theory/internal breakdowns, official school seal, and deterministic QR codes on your Digital ID Card.',
        icon: FileSpreadsheet,
        actionLabel: isPersonal ? 'Preview Report Card' : 'Open Exams & Marks',
        actionPath: '/exam',
      },
      {
        title: isPersonal ? '1-Tap Razorpay Fee Payments' : 'Finance & Razorpay Fee Desk',
        badge: 'Step 4 · Instant Receipts',
        desc: isPersonal
          ? 'Parents and students can clear pending term dues instantaneously via UPI, Cards, or NetBanking and download verified fee receipts.'
          : 'Collect admissions and term fees instantly with Razorpay UPI/NetBanking checkout or inspect live collections and fee ledgers.',
        icon: Wallet,
        actionLabel: 'Open Fee Ledger',
        actionPath: '/account',
      },
      {
        title: 'Mobile PWA App & Role Preview',
        badge: 'Step 5 · Ready Anywhere',
        desc: 'Install VidyaDesk on Android (Play Store PWA) or iPhone (App Store Safari guide), preview Loading/Offline/404 UI states, or switch roles anytime.',
        icon: Smartphone,
        actionLabel: 'Finish Tour',
        actionPath: null as string | null,
      },
    ];
  }, [activeRole, currentUser.name, currentUser.roleLabel]);

  if (!open || typeof document === 'undefined') return null;

  const current = steps[stepIndex] || steps[0];
  const Icon = current.icon;
  const isLast = stepIndex === steps.length - 1;

  const handleFinish = () => {
    setStepIndex(0);
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-[140] bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full overflow-hidden shadow-2xl">
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-[#5B46F6] to-[#3B28CC] px-6 py-4 text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-mono text-indigo-200 uppercase tracking-wider">
                Guided Walkthrough · {stepIndex + 1} of {steps.length}
              </p>
              <p className="text-sm font-bold truncate">{current.badge}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleFinish}
            className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
          >
            Skip Tour
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#EFEAFF] text-[#5B46F6] flex items-center justify-center shrink-0">
              <Icon className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 min-w-0 flex-1">
              <h3 className="text-lg font-bold text-slate-900">{current.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{current.desc}</p>
            </div>
          </div>

          {/* Active User & Feature Callout Strip */}
          <div className="rounded-xl bg-[#F7F8FC] border border-slate-200/80 p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Avatar src={currentUser.avatar} name={currentUser.name} size="sm" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">{currentUser.name}</p>
                <p className="text-[11px] text-slate-500 truncate">{currentUser.designation}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 text-[11px] font-mono text-[#5B46F6]">
              {stepIndex === 2 ? <QrCode className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
              <span>{currentUser.id}</span>
            </div>
          </div>

          {/* Step Dots */}
          <div className="flex items-center gap-1.5">
            {steps.map((st, idx) => (
              <button
                key={st.title}
                type="button"
                onClick={() => setStepIndex(idx)}
                aria-label={`Jump to tour step ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === stepIndex
                    ? 'w-8 bg-[#5B46F6]'
                    : idx < stepIndex
                    ? 'w-3 bg-indigo-300'
                    : 'w-2 bg-slate-200'
                }`}
              />
            ))}
          </div>

          {/* Footer Controls */}
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-2">
              {stepIndex > 0 ? (
                <button
                  type="button"
                  onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                  className="min-h-[40px] px-3.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="min-h-[40px] px-3.5 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                >
                  Skip Tour
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              {current.actionPath && (
                <button
                  type="button"
                  onClick={() => {
                    if (current.actionPath) navigate(current.actionPath);
                  }}
                  className="min-h-[40px] px-3.5 rounded-xl bg-[#EFEAFF] text-[#5B46F6] text-xs font-semibold hover:bg-indigo-100 cursor-pointer hidden sm:inline-flex items-center"
                >
                  {current.actionLabel}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  if (isLast) {
                    handleFinish();
                  } else {
                    setStepIndex((i) => i + 1);
                  }
                }}
                className="min-h-[40px] px-4 rounded-xl bg-[#5B46F6] hover:bg-[#4B36E0] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{isLast ? 'Start Using VidyaDesk' : 'Next'}</span>
                {!isLast && <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleFinish}
          className="sr-only"
          aria-label="Close guided tour"
        >
          <X />
        </button>
      </div>
    </div>,
    document.body
  );
};
