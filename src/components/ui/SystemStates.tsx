import React from 'react';
import { ArrowLeft, Compass, Lock, RefreshCw, ShieldAlert, WifiOff } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { MODULE_META } from '../../data/mockData';
import { ModuleId } from '../../types/school';

export const NotFoundView: React.FC = () => {
  const { navigate, currentPath } = useSchool();

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white border border-slate-200/80 rounded-2xl p-8 text-center space-y-6">
        <div className="mx-auto w-24 h-24 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
          <svg viewBox="0 0 96 96" className="w-16 h-16" fill="none" aria-hidden="true">
            <circle cx="48" cy="48" r="36" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 4" />
            <path d="M35 38L44 48L35 58" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M61 38L52 48L61 58" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="48" cy="48" r="4" fill="#5B46F6" />
          </svg>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-mono font-semibold tracking-wider text-indigo-600">
            ERROR 404 · PAGE NOT FOUND
          </p>
          <h1 className="text-2xl font-bold text-slate-900 text-balance">
            This campus wing could not be located
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed">
            No academic record or module exists at{' '}
            <span className="font-mono text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">
              {currentPath}
            </span>
            . Check the address or return to your primary workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5B46F6] text-white text-sm font-medium hover:bg-[#4B36E0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Dashboard
          </button>
          <button
            type="button"
            onClick={() => navigate('/students')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            Explore Students
          </button>
        </div>
      </div>
    </div>
  );
};

export const OfflineView: React.FC = () => {
  const { setOfflineSimulation, navigate } = useSchool();

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white border border-slate-200/80 rounded-2xl p-8 text-center space-y-6">
        <div className="mx-auto w-20 h-20 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600">
          <WifiOff className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-mono font-semibold tracking-wider text-amber-700">
            CONNECTION PAUSED · OFFLINE MODE
          </p>
          <h1 className="text-2xl font-bold text-slate-900 text-balance">
            You are currently viewing VidyaDesk offline
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed">
            Network connectivity is unavailable. Attendance drafts and routine timetables remain cached locally in this browser until your connection resumes.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 text-left border-t border-b border-slate-100 py-4">
          <div>
            <p className="text-xs text-slate-400">Cached Routine</p>
            <p className="text-sm font-semibold text-slate-800 mt-0.5">Available</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Local Drafts</p>
            <p className="text-sm font-semibold text-slate-800 mt-0.5 tabular-nums">Synced Ready</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Fee Gateway</p>
            <p className="text-sm font-semibold text-amber-700 mt-0.5">Requires Network</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setOfflineSimulation(false);
              navigate('/');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5B46F6] text-white text-sm font-medium hover:bg-[#4B36E0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Reconnect Workspace
          </button>
        </div>
      </div>
    </div>
  );
};

export const AccessRestrictedView: React.FC<{ moduleId: ModuleId }> = ({ moduleId }) => {
  const { currentUser, navigate, setActiveRole } = useSchool();
  const moduleInfo = MODULE_META.find((m) => m.id === moduleId);

  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white border border-slate-200/80 rounded-2xl p-8 text-center space-y-6">
        <div className="mx-auto w-20 h-20 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600">
          <Lock className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-mono font-semibold tracking-wider text-rose-600">
            RBAC GUARD · ACCESS RESTRICTED
          </p>
          <h1 className="text-2xl font-bold text-slate-900 text-balance">
            {moduleInfo?.label || 'This module'} is locked for {currentUser.roleLabel}
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed">
            Your active persona (<span className="font-medium text-slate-800">{currentUser.name}</span>) does not hold{' '}
            <span className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">view</span> permission for this screen. Switch to an authorized role or adjust rules in Roles &amp; RBAC.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5B46F6] text-white text-sm font-medium hover:bg-[#4B36E0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveRole('admin');
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShieldAlert className="w-4 h-4" />
            Switch to Principal (Admin)
          </button>
        </div>
      </div>
    </div>
  );
};
