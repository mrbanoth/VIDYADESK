import React from 'react';
import { createPortal } from 'react-dom';
import { Award, CheckCircle2, Printer, ShieldCheck, X } from 'lucide-react';
import { StudentRecord } from '../../types/school';
import { Avatar } from '../ui/Avatar';
import { RealisticQRCode } from '../ui/RealisticQRCode';

interface RealisticReportCardModalProps {
  student: StudentRecord | null;
  onClose: () => void;
}

function getGradeMeta(marks: number, max: number) {
  const pct = (marks / Math.max(1, max)) * 100;
  if (pct >= 91) return { grade: 'A1', gp: '10.0', remark: 'Outstanding' };
  if (pct >= 81) return { grade: 'A2', gp: '9.0', remark: 'Excellent' };
  if (pct >= 71) return { grade: 'B1', gp: '8.0', remark: 'Very Good' };
  if (pct >= 61) return { grade: 'B2', gp: '7.0', remark: 'Good' };
  if (pct >= 51) return { grade: 'C1', gp: '6.0', remark: 'Satisfactory' };
  return { grade: 'C2', gp: '5.0', remark: 'Needs Focus' };
}

export const RealisticReportCardModal: React.FC<RealisticReportCardModalProps> = ({
  student,
  onClose,
}) => {
  if (!student || typeof document === 'undefined') return null;

  const cgpa = (student.percentage / 9.5).toFixed(1);
  const overallGrade = getGradeMeta(student.percentage, 100);
  const workingDays = 210;
  const presentDays = Math.round((student.attendancePct / 100) * workingDays);
  const verifyPayload = `VIDYADESK|TRANSCRIPT|${student.id}|${student.name}|${student.percentage}%|TERM2026-27`;

  return createPortal(
    <div className="fixed inset-0 z-[110] bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border-2 border-[#5B46F6]/25 max-w-3xl w-full shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col">
        {/* Top Action Bar */}
        <div className="px-5 py-3 bg-[#F7F8FC] border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#5B46F6]" />
            <span className="text-xs font-mono font-semibold text-slate-700">
              OFFICIAL ACADEMIC TRANSCRIPT · {student.id}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Report Card
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              aria-label="Close report card"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Official Marksheet Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-5 bg-white">
          {/* School Affiliation Banner */}
          <div className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5B46F6] to-[#3724C6] text-white flex items-center justify-center shrink-0">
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
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-extrabold tracking-tight text-slate-950 uppercase">
                  VidyaDesk Public School
                </h2>
                <p className="text-[11px] text-slate-600">
                  Senior Secondary · Affiliated to CBSE, New Delhi (Aff. No. 3630198 · Code 57142)
                </p>
                <p className="text-[10px] text-slate-400">
                  Road No. 12, Banjara Hills, Hyderabad – 500034 · Progress Report Session 2026–27
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <span className="inline-block px-2.5 py-1 rounded-lg bg-[#EFEAFF] text-[#5B46F6] text-[11px] font-mono font-bold">
                HALF-YEARLY ASSESSMENT
              </span>
              <p className="text-[11px] font-mono text-slate-500 mt-1">
                Issued: 06 Dec 2026
              </p>
            </div>
          </div>

          {/* Student Profile Dossier Grid */}
          <div className="rounded-xl bg-[#F7F8FC] border border-slate-200/80 p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex items-center gap-3.5">
              <Avatar src={student.avatar} name={student.name} size="lg" />
              <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs">
                <div>
                  <span className="text-slate-400">Scholar Name: </span>
                  <span className="font-bold text-slate-900">{student.name}</span>
                </div>
                <div>
                  <span className="text-slate-400">Admission ID: </span>
                  <span className="font-mono font-semibold text-[#5B46F6]">{student.id}</span>
                </div>
                <div>
                  <span className="text-slate-400">Class &amp; Sec: </span>
                  <span className="font-semibold text-slate-800">
                    {student.className} - {student.section} (Roll {student.rollNo})
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">Guardian: </span>
                  <span className="font-medium text-slate-800">{student.guardianName}</span>
                </div>
                <div>
                  <span className="text-slate-400">House: </span>
                  <span className="font-medium text-slate-800">{student.house} House</span>
                </div>
                <div>
                  <span className="text-slate-400">Attendance: </span>
                  <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                    {presentDays}/{workingDays} Days ({student.attendancePct}%)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Scholastic Marks Table */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-4 py-2 bg-slate-900 text-white text-[11px] font-bold tracking-wider uppercase flex justify-between">
              <span>Part I — Scholastic Areas (100-Point Scale)</span>
              <span className="font-mono text-indigo-200">CBSE CCE Grading</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-600">
                    <th className="py-2.5 px-3">Code</th>
                    <th className="py-2.5 px-3">Subject</th>
                    <th className="py-2.5 px-3 text-right">Theory (80)</th>
                    <th className="py-2.5 px-3 text-right">Internal (20)</th>
                    <th className="py-2.5 px-3 text-right">Total (100)</th>
                    <th className="py-2.5 px-3 text-center">Grade</th>
                    <th className="py-2.5 px-3 text-right">Remark</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {student.subjectScores.map((sc, idx) => {
                    const internal = Math.min(20, Math.max(15, Math.round(sc.marks * 0.2)));
                    const theory = Math.max(0, sc.marks - internal);
                    const meta = getGradeMeta(sc.marks, sc.max);
                    const code = `${sc.subject.slice(0, 3).toUpperCase()}-10${idx + 1}`;
                    return (
                      <tr key={sc.subject} className="hover:bg-slate-50/70">
                        <td className="py-2.5 px-3 font-mono text-[11px] text-slate-500">{code}</td>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">{sc.subject}</td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700">
                          {theory}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700">
                          {internal}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold tabular-nums text-slate-900">
                          {sc.marks} / {sc.max}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <span className="inline-block min-w-[28px] px-1.5 py-0.5 rounded bg-[#EFEAFF] text-[#5B46F6] font-mono font-bold">
                            {meta.grade}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right text-slate-600">{meta.remark}</td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="bg-[#F8F6FF] border-t border-indigo-200 font-bold text-slate-900">
                    <td colSpan={4} className="py-3 px-3 text-right">
                      Grand Total &amp; Aggregate
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-[#5B46F6]">
                      {student.marksTotal} / {student.maxMarks}
                    </td>
                    <td className="py-3 px-3 text-center font-mono text-[#5B46F6]">
                      {overallGrade.grade}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums">
                      {student.percentage}% · CGPA {Math.min(10, Number(cgpa))}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Co-Scholastic + Remarks Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-slate-200 rounded-xl p-3.5 space-y-2">
              <p className="text-[11px] font-bold text-slate-800 uppercase tracking-wider">
                Part II — Co-Scholastic Activities
              </p>
              <div className="space-y-1.5 text-xs">
                {[
                  { area: 'Work Education & STEM Lab', grade: 'A+' },
                  { area: 'Visual & Performing Arts', grade: 'A' },
                  { area: 'Health & Physical Education', grade: 'A+' },
                  { area: 'Discipline & Campus Conduct', grade: 'A+' },
                ].map((co) => (
                  <div key={co.area} className="flex items-center justify-between">
                    <span className="text-slate-600">{co.area}</span>
                    <span className="font-mono font-bold text-emerald-700">{co.grade}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-3.5 flex flex-col justify-between gap-2 bg-emerald-50/40">
              <div>
                <p className="text-[11px] font-bold text-slate-800 uppercase tracking-wider">
                  Class Teacher&rsquo;s Remarks
                </p>
                <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">
                  &ldquo;{student.name.split(' ')[0]} exhibits consistent conceptual clarity, active
                  participation in practical labs, and exemplary conduct across Term 1.&rdquo;
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-emerald-200/70">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  RESULT: PASSED &amp; PROMOTED
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                  <Award className="w-4 h-4 text-amber-500" />
                  Merit List
                </span>
              </div>
            </div>
          </div>

          {/* Official Signatures, Stamp Seal & Scannable QR */}
          <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="grid grid-cols-3 gap-6 flex-1 w-full text-center">
              <div className="pt-4">
                <p className="font-serif italic text-sm text-slate-700">S. Deshpande</p>
                <div className="h-px bg-slate-300 my-1" />
                <p className="text-[10px] font-semibold text-slate-500 uppercase">Class Teacher</p>
              </div>

              <div className="flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-full border-2 border-dashed border-[#5B46F6]/60 flex flex-col items-center justify-center text-[#5B46F6] rotate-[-10deg]">
                  <span className="text-[7px] font-mono font-bold leading-tight">VIDYADESK</span>
                  <span className="text-[6px] font-mono font-semibold leading-tight">VERIFIED</span>
                  <span className="text-[7px] font-mono font-bold leading-tight">2026–27</span>
                </div>
              </div>

              <div className="pt-4">
                <p className="font-serif italic text-sm text-slate-700">Dr. R. Nair</p>
                <div className="h-px bg-slate-300 my-1" />
                <p className="text-[10px] font-semibold text-slate-500 uppercase">Principal</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-[#F7F8FC] border border-slate-200 p-2.5 shrink-0">
              <RealisticQRCode
                value={verifyPayload}
                size={68}
                label={`Report Card Verification QR for ${student.name}`}
              />
              <div className="text-left">
                <p className="text-[10px] font-mono font-bold text-slate-800">SCAN TO VERIFY</p>
                <p className="text-[10px] text-slate-500">Digital Transcript</p>
                <p className="text-[9px] font-mono text-[#5B46F6] mt-0.5">
                  VD-RC-{student.id}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
