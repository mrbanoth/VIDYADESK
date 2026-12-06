import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Download, Share, Smartphone, Star, X } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { RealisticQRCode } from '../ui/RealisticQRCode';

export const GooglePlayIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.46-1.2V3.014c0-.46.17-.89.46-1.2z"
      fill="#00D2FF"
    />
    <path
      d="M17.246 8.547L13.793 12l3.453 3.453 3.896-2.21c.73-.414.73-1.472 0-1.886l-3.896-2.81z"
      fill="#FFD500"
    />
    <path
      d="M13.793 12L3.61 22.186c.35.37.88.53 1.44.21l12.196-6.943L13.793 12z"
      fill="#FF3A44"
    />
    <path
      d="M3.61 1.814L13.793 12l3.453-3.453L5.05 1.604c-.56-.32-1.09-.16-1.44.21z"
      fill="#00F076"
    />
  </svg>
);

export const AppleStoreIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
  </svg>
);

interface InstallModalProps {
  platform: 'android' | 'ios';
  onClose: () => void;
  isInstallable: boolean;
  onTriggerNativeInstall: () => void;
}

const InstallGuideModal: React.FC<InstallModalProps> = ({
  platform,
  onClose,
  isInstallable,
  onTriggerNativeInstall,
}) => {
  if (typeof document === 'undefined') return null;

  const mobileUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://vidyadesk.edu.in';

  return createPortal(
    <div
      className="fixed inset-0 z-[130] bg-slate-950/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-5 shadow-2xl">
        <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto sm:hidden" />

        {/* Realistic Store Listing Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#5B46F6] to-[#3B28CC] text-white flex items-center justify-center shrink-0 shadow-md">
              <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" aria-hidden="true">
                <path
                  d="M7 7.5C7 6.12 8.12 5 9.5 5H22.5C23.88 5 25 6.12 25 7.5V16.5C25 22.1 20.4 25.8 16 27.5C11.6 25.8 7 22.1 7 16.5V7.5Z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M11.2 12.5L16 20L20.8 12.5"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                {platform === 'android' ? (
                  <GooglePlayIcon className="w-3.5 h-3.5" />
                ) : (
                  <AppleStoreIcon className="w-3.5 h-3.5 text-slate-900" />
                )}
                <span className="text-[11px] font-mono font-semibold text-[#5B46F6]">
                  {platform === 'android' ? 'GOOGLE PLAY · ANDROID PWA' : 'APPLE APP STORE · iOS'}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 leading-tight mt-0.5">
                VidyaDesk Campus OS
              </h3>
              <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1">
                <span className="inline-flex items-center gap-0.5 font-semibold text-amber-600">
                  4.9 <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                </span>
                <span>· 2.4K School Reviews · 8.4 MB</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 cursor-pointer"
            aria-label="Close install preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* QR Mobile Hand-Off + Install Steps */}
        <div className="rounded-2xl bg-[#F7F8FC] border border-slate-200/80 p-4 flex items-center gap-4">
          <div className="p-1.5 bg-white rounded-xl border border-slate-200 shrink-0 shadow-2xs">
            <RealisticQRCode
              value={mobileUrl}
              size={84}
              label="Scan to install VidyaDesk on mobile"
            />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-900">Scan to Open on Your Phone</p>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Point your Android or iPhone camera at this QR code to launch &amp; install the mobile app instantly.
            </p>
          </div>
        </div>

        {platform === 'ios' ? (
          <div className="space-y-2.5 bg-white rounded-2xl p-4 border border-slate-200">
            <p className="text-xs font-bold text-slate-900">iPhone / iPad Quick Install</p>
            <ol className="text-xs text-slate-600 space-y-2 list-decimal pl-4">
              <li>
                Open this campus portal in <strong className="text-slate-900">Safari</strong>.
              </li>
              <li>
                Tap the{' '}
                <strong className="text-slate-900 inline-flex items-center gap-1">
                  Share <Share className="w-3.5 h-3.5 text-[#5B46F6]" />
                </strong>{' '}
                button in the Safari toolbar.
              </li>
              <li>
                Tap <strong className="text-slate-900">Add to Home Screen</strong> for full-screen access.
              </li>
            </ol>
          </div>
        ) : (
          <div className="space-y-2 bg-white rounded-2xl p-4 border border-slate-200">
            <p className="text-xs font-bold text-slate-900">Included Mobile Capabilities</p>
            <ul className="text-xs text-slate-600 space-y-1.5">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Offline class timetable, Digital ID &amp; Exam Hall Pass
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                1-Tap Razorpay fee checkout &amp; instant WhatsApp alerts
              </li>
            </ul>
          </div>
        )}

        <div className="flex gap-2.5">
          {isInstallable && platform === 'android' ? (
            <button
              type="button"
              onClick={onTriggerNativeInstall}
              className="flex-1 min-h-[44px] rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Install App Now
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="flex-1 min-h-[44px] rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              Got It
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

interface StoreBadgesProps {
  variant?: 'dark' | 'light' | 'sidebar';
  size?: 'sm' | 'md';
}

export const StoreBadges: React.FC<StoreBadgesProps> = ({
  variant = 'dark',
  size = 'md',
}) => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [modalPlatform, setModalPlatform] = useState<'android' | 'ios' | null>(null);

  if (isInstalled && variant === 'sidebar') {
    return null;
  }

  const handleAndroid = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok) return;
    }
    setModalPlatform('android');
  };

  const handleIOS = () => {
    setModalPlatform('ios');
  };

  const baseClass =
    variant === 'dark'
      ? 'bg-slate-950 hover:bg-slate-900 text-white border border-slate-800'
      : variant === 'sidebar'
      ? 'bg-white/15 hover:bg-white/25 text-white border border-white/15'
      : 'bg-white hover:bg-slate-50 text-slate-900 border border-slate-200/90 shadow-xs';

  const padClass = size === 'sm' ? 'px-3 py-2 min-h-[40px]' : 'px-3.5 py-2.5 min-h-[46px]';

  return (
    <>
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleAndroid}
          className={`${baseClass} ${padClass} rounded-xl inline-flex items-center gap-2.5 transition-all cursor-pointer text-left`}
          title="Install VidyaDesk on Android / Google Play"
        >
          <GooglePlayIcon className={size === 'sm' ? 'w-4 h-4 shrink-0' : 'w-5 h-5 shrink-0'} />
          <div className="leading-none">
            <span
              className={`block text-[9px] uppercase tracking-wider ${
                variant === 'light' ? 'text-slate-500' : 'text-slate-300'
              }`}
            >
              Get it on
            </span>
            <span className="block text-xs font-bold mt-0.5 whitespace-nowrap">Google Play</span>
          </div>
        </button>

        <button
          type="button"
          onClick={handleIOS}
          className={`${baseClass} ${padClass} rounded-xl inline-flex items-center gap-2.5 transition-all cursor-pointer text-left`}
          title="Install VidyaDesk on iPhone / App Store"
        >
          <AppleStoreIcon
            className={`${size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} shrink-0 ${
              variant === 'light' ? 'text-slate-900' : 'text-white'
            }`}
          />
          <div className="leading-none">
            <span
              className={`block text-[9px] tracking-wide ${
                variant === 'light' ? 'text-slate-500' : 'text-slate-300'
              }`}
            >
              Download on the
            </span>
            <span className="block text-xs font-bold mt-0.5 whitespace-nowrap">App Store</span>
          </div>
        </button>
      </div>

      {modalPlatform && (
        <InstallGuideModal
          platform={modalPlatform}
          onClose={() => setModalPlatform(null)}
          isInstallable={isInstallable}
          onTriggerNativeInstall={async () => {
            await install();
            setModalPlatform(null);
          }}
        />
      )}
    </>
  );
};

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [modalPlatform, setModalPlatform] = useState<'android' | 'ios' | null>(null);

  if (isInstalled) {
    return null;
  }

  const handleAndroid = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok) return;
    }
    setModalPlatform('android');
  };

  return (
    <>
      {compact ? (
        <div className="inline-flex items-center rounded-xl border border-slate-200/90 bg-white p-0.5 shadow-2xs shrink-0">
          <button
            type="button"
            onClick={handleAndroid}
            className="min-h-[36px] px-2.5 rounded-lg hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            title="Install Android App (Google Play PWA)"
          >
            <GooglePlayIcon className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden xl:inline">Play Store</span>
          </button>
          <span className="w-px h-4 bg-slate-200" />
          <button
            type="button"
            onClick={() => setModalPlatform('ios')}
            className="min-h-[36px] px-2.5 rounded-lg hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            title="Install iOS App (Apple App Store Guide)"
          >
            <AppleStoreIcon className="w-3.5 h-3.5 text-slate-900 shrink-0" />
            <span className="hidden xl:inline">App Store</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={handleAndroid}
            className="min-h-[40px] px-2.5 py-1.5 rounded-xl bg-slate-950/80 hover:bg-slate-950 text-white text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            title="Get Android App"
          >
            <GooglePlayIcon className="w-3.5 h-3.5 shrink-0" />
            <span>Play Store</span>
          </button>
          <button
            type="button"
            onClick={() => setModalPlatform('ios')}
            className="min-h-[40px] px-2.5 py-1.5 rounded-xl bg-slate-950/80 hover:bg-slate-950 text-white text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            title="Get iOS App"
          >
            <AppleStoreIcon className="w-3.5 h-3.5 text-white shrink-0" />
            <span>App Store</span>
          </button>
        </div>
      )}

      {modalPlatform && (
        <InstallGuideModal
          platform={modalPlatform}
          onClose={() => setModalPlatform(null)}
          isInstallable={isInstallable}
          onTriggerNativeInstall={async () => {
            await install();
            setModalPlatform(null);
          }}
        />
      )}
    </>
  );
};
