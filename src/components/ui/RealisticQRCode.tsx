import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, QrCode, ScanLine, ShieldCheck, X } from 'lucide-react';
import { Avatar } from './Avatar';

interface RealisticQRCodeProps {
  value: string;
  size?: number;
  className?: string;
  showCenterBadge?: boolean;
  label?: string;
}

/**
 * Generates a crisp, deterministic 25x25 Version-2-style QR matrix SVG
 * with authentic 7x7 finder patterns, timing tracks, alignment module,
 * and seeded data cells unique to `value`.
 */
export const RealisticQRCode: React.FC<RealisticQRCodeProps> = ({
  value,
  size = 88,
  className = '',
  showCenterBadge = true,
  label = 'Verification QR Code',
}) => {
  const modules = useMemo(() => {
    const dim = 25;
    const grid: (boolean | null)[][] = Array.from({ length: dim }, () =>
      Array<boolean | null>(dim).fill(null)
    );

    const drawFinder = (ox: number, oy: number) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = oy + r;
          const cc = ox + c;
          if (rr < 0 || rr >= dim || cc < 0 || cc >= dim) continue;
          if (r === -1 || r === 7 || c === -1 || c === 7) {
            grid[rr][cc] = false; // quiet separator
          } else if (
            r === 0 ||
            r === 6 ||
            c === 0 ||
            c === 6 ||
            (r >= 2 && r <= 4 && c >= 2 && c <= 4)
          ) {
            grid[rr][cc] = true;
          } else {
            grid[rr][cc] = false;
          }
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(dim - 7, 0);
    drawFinder(0, dim - 7);

    // Alignment pattern at (16, 16)
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const rr = 16 + r;
        const cc = 16 + c;
        grid[rr][cc] = r === 0 || r === 4 || c === 0 || c === 4 || (r === 2 && c === 2);
      }
    }

    // Timing patterns
    for (let i = 8; i <= dim - 9; i++) {
      if (grid[6][i] === null) grid[6][i] = i % 2 === 0;
      if (grid[i][6] === null) grid[i][6] = i % 2 === 0;
    }

    // Reserve center logo space (3x3) if badge enabled
    if (showCenterBadge) {
      for (let r = 11; r <= 13; r++) {
        for (let c = 11; c <= 13; c++) {
          grid[r][c] = false;
        }
      }
    }

    // Seed PRNG deterministically from string value
    let seed = 2166136261;
    for (let i = 0; i < value.length; i++) {
      seed ^= value.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }

    const nextBit = () => {
      seed ^= seed << 13;
      seed ^= seed >>> 17;
      seed ^= seed << 5;
      return (seed >>> 0) % 100 < 52;
    };

    for (let r = 0; r < dim; r++) {
      for (let c = 0; c < dim; c++) {
        if (grid[r][c] === null) {
          grid[r][c] = nextBit();
        }
      }
    }

    return grid;
  }, [value, showCenterBadge]);

  const dim = 25;
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < dim; r++) {
    for (let c = 0; c < dim; c++) {
      if (modules[r][c]) {
        cells.push(<rect key={`${r}-${c}`} x={c + 1} y={r + 1} width={1} height={1} rx={0.14} />);
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${dim + 2} ${dim + 2}`}
      width={size}
      height={size}
      className={`bg-white rounded-lg ${className}`}
      role="img"
      aria-label={label}
    >
      <rect x={0} y={0} width={dim + 2} height={dim + 2} fill="#FFFFFF" rx={1.5} />
      <g fill="#0F172A">{cells}</g>
      {showCenterBadge && (
        <g transform="translate(11.3, 11.3)">
          <rect x={0} y={0} width={4.4} height={4.4} rx={1} fill="#5B46F6" />
          <path
            d="M1.15 1.35L2.2 3.15L3.25 1.35"
            stroke="#FFFFFF"
            strokeWidth={0.55}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
      )}
    </svg>
  );
};

interface SmartQRScannerModalProps {
  open: boolean;
  studentName: string;
  studentId: string;
  studentClass: string;
  studentAvatar: string;
  onClose: () => void;
  onVerifiedLogin: () => void;
}

export const SmartQRScannerModal: React.FC<SmartQRScannerModalProps> = ({
  open,
  studentName,
  studentId,
  studentClass,
  studentAvatar,
  onClose,
  onVerifiedLogin,
}) => {
  const [scanState, setScanState] = useState<'ready' | 'scanning' | 'verified'>('ready');

  useEffect(() => {
    if (open) setScanState('ready');
  }, [open]);

  if (!open || typeof document === 'undefined') return null;

  const startScan = () => {
    setScanState('scanning');
    setTimeout(() => {
      setScanState('verified');
      setTimeout(() => {
        onVerifiedLogin();
      }, 650);
    }, 950);
  };

  return createPortal(
    <div className="fixed inset-0 z-[120] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#EFEAFF] text-[#5B46F6] flex items-center justify-center">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Student Smart ID QR Pass</h3>
              <p className="text-xs text-slate-500">
                Point webcam or tap Verify to authenticate with Digital Pass
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 cursor-pointer"
            aria-label="Close Smart QR Scanner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Realistic ID Card + Viewfinder Frame */}
        <div className="rounded-2xl bg-gradient-to-br from-[#19153E] to-[#3B28CC] p-5 text-white relative overflow-hidden">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3 min-w-0">
              <Avatar src={studentAvatar} name={studentName} size="md" />
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">{studentName}</p>
                <p className="text-[11px] font-mono text-indigo-200">
                  {studentId} · {studentClass}
                </p>
              </div>
            </div>
            <ShieldCheck className="w-5 h-5 text-emerald-300 shrink-0" />
          </div>

          <div className="bg-white/10 rounded-xl p-4 flex flex-col items-center justify-center relative border border-white/15">
            <div className="relative p-2 bg-white rounded-xl shadow-md">
              <RealisticQRCode
                value={`VIDYADESK|STUDENT|${studentId}|${studentName}|TERM:2026-27`}
                size={132}
                label={`Smart ID QR for ${studentName}`}
              />
              {scanState === 'scanning' && (
                <div className="absolute inset-x-2 top-3 h-0.5 bg-[#5B46F6] shadow-[0_0_12px_2px_rgba(91,70,246,0.9)] animate-bounce" />
              )}
              {scanState === 'verified' && (
                <div className="absolute inset-0 bg-emerald-600/90 rounded-xl flex flex-col items-center justify-center text-white gap-1">
                  <CheckCircle2 className="w-8 h-8" />
                  <span className="text-xs font-bold">Pass Verified</span>
                </div>
              )}
            </div>
            <p className="text-[10px] font-mono text-indigo-100 mt-2.5 tracking-wider">
              ENCRYPTED CAMPUS PASS · TERM 2026–27
            </p>
          </div>
        </div>

        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 min-h-[44px] rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={scanState !== 'ready'}
            onClick={startScan}
            className="flex-[1.5] min-h-[44px] rounded-xl bg-[#5B46F6] hover:bg-[#4B36E0] disabled:opacity-75 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <ScanLine className="w-4 h-4" />
            {scanState === 'ready'
              ? 'Scan & Verify Smart Pass'
              : scanState === 'scanning'
              ? 'Verifying Digital Pass...'
              : 'Signing In...'}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
