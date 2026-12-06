import React, { useState } from 'react';
import { CheckCircle2, Loader2, ShieldCheck, X } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { RoleId } from '../../types/school';
import { Avatar } from '../ui/Avatar';

export const GoogleLogoSvg: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

interface GoogleSignInModalProps {
  isOpen: boolean;
  preferredRole?: RoleId;
  title?: string;
  onClose: () => void;
  onSelectAccount: (role: RoleId) => void;
}

export const GoogleSignInModal: React.FC<GoogleSignInModalProps> = ({
  isOpen,
  preferredRole,
  title = 'Choose a Google Account',
  onClose,
  onSelectAccount,
}) => {
  const { personas } = useSchool();
  const [verifyingRole, setVerifyingRole] = useState<RoleId | null>(null);

  if (!isOpen) return null;

  const rolesList = Object.keys(personas) as RoleId[];
  const sortedRoles = preferredRole
    ? [preferredRole, ...rolesList.filter((r) => r !== preferredRole)]
    : rolesList;

  const handlePick = (role: RoleId) => {
    setVerifyingRole(role);
    setTimeout(() => {
      setVerifyingRole(null);
      onSelectAccount(role);
    }, 550);
  };

  return (
    <div className="fixed inset-0 z-[90] bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 max-w-md w-full overflow-hidden shadow-2xl">
        {/* Google Header Strip */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <GoogleLogoSvg className="w-5 h-5" />
            <span className="text-sm font-semibold text-slate-800">Sign in with Google</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[36px] min-h-[36px] rounded-xl flex items-center justify-center text-slate-400 hover:bg-slate-100 cursor-pointer"
            aria-label="Close Google Sign In"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{title}</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              to continue to <span className="font-semibold text-slate-800">VidyaDesk Campus OS</span>
            </p>
          </div>

          <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-2xl overflow-hidden max-h-[340px] overflow-y-auto">
            {sortedRoles.map((roleKey) => {
              const persona = personas[roleKey];
              const isPreferred = preferredRole === roleKey;
              const isVerifying = verifyingRole === roleKey;

              return (
                <button
                  key={roleKey}
                  type="button"
                  disabled={!!verifyingRole}
                  onClick={() => handlePick(roleKey)}
                  className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer disabled:opacity-70 ${
                    isPreferred ? 'bg-[#F7F5FF] hover:bg-[#EFEAFF]' : 'bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar src={persona.avatar} name={persona.name} size="md" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {persona.name}
                        </p>
                        {isPreferred && (
                          <span className="text-[10px] font-semibold text-[#5B46F6]">
                            · Recommended
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 truncate font-mono">{persona.email}</p>
                      <p className="text-[11px] font-medium text-slate-600 mt-0.5">
                        {persona.roleLabel}
                      </p>
                    </div>
                  </div>

                  {isVerifying ? (
                    <Loader2 className="w-4 h-4 text-[#5B46F6] animate-spin shrink-0" />
                  ) : isPreferred ? (
                    <CheckCircle2 className="w-4 h-4 text-[#5B46F6] shrink-0" />
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Google Workspace SSO verifies your campus identity and enforces role-scoped portal permissions.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
