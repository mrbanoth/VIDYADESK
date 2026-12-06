import React, { useState } from 'react';
import { Avatar } from './Avatar';
import { StudentRecord } from '../../types/school';

interface CourseDonutProps {
  totalStudents: number;
}

const SEGMENTS = [
  { label: 'Math', value: 420, color: '#F59E0B', pct: '28%' },
  { label: 'Science', value: 640, color: '#5B46F6', pct: '43%' },
  { label: 'English', value: 240, color: '#22C55E', pct: '16%' },
  { label: 'Comp. Sci', value: 180, color: '#0EA5E9', pct: '13%' },
];

export const CourseStatisticsDonut: React.FC<CourseDonutProps> = ({ totalStudents }) => {
  const [hovered, setHovered] = useState<string | null>(null);

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const sum = SEGMENTS.reduce((acc, s) => acc + s.value, 0);

  let cumulativeOffset = 0;

  return (
    <div className="flex flex-col items-center justify-between h-full">
      <div className="relative w-40 h-40 flex items-center justify-center">
        <svg viewBox="0 0 144 144" className="w-full h-full -rotate-90" role="img" aria-label="Course Statistics Donut Chart">
          <circle
            cx="72"
            cy="72"
            r={radius}
            fill="none"
            stroke="#F1F4F9"
            strokeWidth="16"
          />
          {SEGMENTS.map((seg) => {
            const segLength = (seg.value / sum) * circumference;
            const gap = 6;
            const dashArray = `${Math.max(0, segLength - gap)} ${circumference}`;
            const dashOffset = -cumulativeOffset;
            cumulativeOffset += segLength;
            const isActive = hovered === seg.label;

            return (
              <circle
                key={seg.label}
                cx="72"
                cy="72"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={isActive ? 19 : 16}
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                className="transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setHovered(seg.label)}
                onMouseLeave={() => setHovered(null)}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xs text-slate-400 font-medium">
            {hovered ? hovered : 'Total'}
          </span>
          <span className="text-xl font-bold text-slate-900 tabular-nums font-display">
            {hovered
              ? SEGMENTS.find((s) => s.label === hovered)?.value.toLocaleString('en-IN')
              : totalStudents.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-5 gap-y-2 w-full mt-4 pt-3 border-t border-slate-100">
        {SEGMENTS.map((seg) => (
          <button
            key={seg.label}
            type="button"
            onMouseEnter={() => setHovered(seg.label)}
            onMouseLeave={() => setHovered(null)}
            className="flex items-center justify-between text-xs text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: seg.color }}
              />
              <span>{seg.label}</span>
            </span>
            <span className="font-mono text-slate-500 tabular-nums">{seg.pct}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

interface BestPerformersProps {
  students: StudentRecord[];
  timeframe: 'Weekly' | 'Monthly';
  onSelectStudent: (id: string) => void;
}

export const BestPerformersTrack: React.FC<BestPerformersProps> = ({
  students,
  timeframe,
  onSelectStudent,
}) => {
  const rows = [
    {
      classLabel: 'Class 10',
      subject: 'Mathematics',
      pct: timeframe === 'Weekly' ? 88 : 94,
      trackBg: 'bg-indigo-50',
      barBg: 'bg-[#5B46F6]',
      textClass: 'text-white',
      startOffset: 'ml-[12%]',
      student: students[0],
    },
    {
      classLabel: 'Class 09',
      subject: 'General Sci.',
      pct: timeframe === 'Weekly' ? 79 : 85,
      trackBg: 'bg-amber-50',
      barBg: 'bg-amber-500',
      textClass: 'text-white',
      startOffset: 'ml-[6%]',
      student: students[3] || students[1],
    },
    {
      classLabel: 'Class 12',
      subject: 'Computer Sci.',
      pct: timeframe === 'Weekly' ? 84 : 91,
      trackBg: 'bg-sky-50',
      barBg: 'bg-sky-500',
      textClass: 'text-white',
      startOffset: 'ml-[18%]',
      student: students[5] || students[2],
    },
    {
      classLabel: 'Class 08',
      subject: 'English Core',
      pct: timeframe === 'Weekly' ? 74 : 82,
      trackBg: 'bg-rose-50',
      barBg: 'bg-rose-500',
      textClass: 'text-white',
      startOffset: 'ml-[24%]',
      student: students[4] || students[0],
    },
  ];

  const days = timeframe === 'Weekly' ? ['Mon', 'Tue', 'Wed', 'Thu'] : ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'];

  return (
    <div className="space-y-4">
      <div className="space-y-3.5">
        {rows.map((row) => (
          <div key={row.classLabel} className="flex items-center gap-3">
            <span className="w-16 text-xs font-medium text-slate-500 shrink-0 tabular-nums">
              {row.classLabel}
            </span>
            <div className={`flex-1 h-9 rounded-full ${row.trackBg} flex items-center px-1.5 relative overflow-hidden`}>
              <button
                type="button"
                onClick={() => row.student && onSelectStudent(row.student.id)}
                style={{ width: `${Math.min(78, Math.max(46, row.pct - 12))}%` }}
                className={`${row.startOffset} h-7 rounded-full ${row.barBg} px-1.5 pr-3 flex items-center justify-between gap-2 transition-transform duration-150 hover:scale-[1.01] cursor-pointer`}
                title={`View ${row.student?.name}'s profile`}
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  {row.student && (
                    <Avatar
                      src={row.student.avatar}
                      name={row.student.name}
                      size="xs"
                      className="border-white/70"
                    />
                  )}
                  <span className={`text-[11px] font-medium truncate ${row.textClass}`}>
                    {row.subject}
                  </span>
                </div>
              </button>
              <span className="ml-auto pr-2.5 text-xs font-semibold font-mono text-slate-700 tabular-nums">
                {row.pct}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pl-20 pr-4 pt-2 border-t border-slate-100 text-[11px] text-slate-400">
        {days.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
    </div>
  );
};

export const AttendanceTrendBars: React.FC = () => {
  const data = [
    { day: 'Mon', present: 96 },
    { day: 'Tue', present: 94 },
    { day: 'Wed', present: 97 },
    { day: 'Thu', present: 93 },
    { day: 'Fri', present: 95 },
    { day: 'Sat', present: 91 },
  ];

  return (
    <div className="flex items-end justify-between gap-3 h-32 pt-3">
      {data.map((d) => (
        <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
          <span className="text-[11px] font-mono text-slate-500 tabular-nums">{d.present}%</span>
          <div className="w-full max-w-[30px] bg-slate-100 rounded-lg h-20 flex items-end overflow-hidden">
            <div
              className="w-full bg-[#5B46F6] rounded-t-lg transition-all duration-300"
              style={{ height: `${d.present}%` }}
            />
          </div>
          <span className="text-xs text-slate-500">{d.day}</span>
        </div>
      ))}
    </div>
  );
};

export const FeeCollectionBars: React.FC = () => {
  const months = [
    { label: 'Jul', collected: 92, target: 100 },
    { label: 'Aug', collected: 88, target: 100 },
    { label: 'Sep', collected: 95, target: 100 },
    { label: 'Oct', collected: 91, target: 100 },
    { label: 'Nov', collected: 86, target: 100 },
    { label: 'Dec', collected: 74, target: 100 },
  ];

  return (
    <div className="flex items-end justify-between gap-3 h-36 pt-2">
      {months.map((m) => (
        <div key={m.label} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
          <span className="text-[11px] font-mono text-slate-600 tabular-nums">{m.collected}%</span>
          <div className="w-full max-w-[34px] h-24 bg-slate-100 rounded-lg relative overflow-hidden flex items-end">
            <div
              className="w-full bg-emerald-500 rounded-t-lg"
              style={{ height: `${m.collected}%` }}
            />
          </div>
          <span className="text-xs text-slate-500">{m.label}</span>
        </div>
      ))}
    </div>
  );
};
