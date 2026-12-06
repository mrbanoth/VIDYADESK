import React from 'react';

export const DashboardSkeleton: React.FC = () => {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading dashboard content">
      <div className="space-y-2">
        <div className="h-7 w-56 rounded-lg skeleton-pulse" />
        <div className="h-4 w-80 rounded-md skeleton-pulse" />
      </div>

      {/* Top 3 KPI Skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="bg-white border border-slate-200/80 rounded-2xl p-5 flex items-center justify-between"
          >
            <div className="space-y-2.5">
              <div className="h-3.5 w-20 rounded skeleton-pulse" />
              <div className="h-8 w-28 rounded-lg skeleton-pulse" />
            </div>
            <div className="w-11 h-11 rounded-xl skeleton-pulse" />
          </div>
        ))}
      </div>

      {/* Main Grid Skeletons */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-6 space-y-5">
          <div className="flex justify-between items-center">
            <div className="h-5 w-32 rounded skeleton-pulse" />
            <div className="h-4 w-16 rounded skeleton-pulse" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="h-36 rounded-xl skeleton-pulse" />
            <div className="h-36 rounded-xl skeleton-pulse" />
          </div>
        </div>

        <div className="xl:col-span-4 bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4">
          <div className="flex justify-between items-center">
            <div className="h-5 w-24 rounded skeleton-pulse" />
            <div className="h-4 w-16 rounded skeleton-pulse" />
          </div>
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg skeleton-pulse" />
                <div className="space-y-1.5">
                  <div className="h-3.5 w-28 rounded skeleton-pulse" />
                  <div className="h-3 w-16 rounded skeleton-pulse" />
                </div>
              </div>
              <div className="h-4 w-14 rounded skeleton-pulse" />
            </div>
          ))}
        </div>

        <div className="xl:col-span-3 bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col items-center justify-center space-y-4">
          <div className="w-36 h-36 rounded-full skeleton-pulse" />
          <div className="h-4 w-40 rounded skeleton-pulse" />
        </div>
      </div>

      {/* Table + Chart Skeleton */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-7 bg-white border border-slate-200/80 rounded-2xl p-6 space-y-3">
          <div className="h-5 w-36 rounded skeleton-pulse mb-4" />
          {[0, 1, 2, 3].map((r) => (
            <div key={r} className="h-11 w-full rounded-lg skeleton-pulse" />
          ))}
        </div>
        <div className="xl:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4">
          <div className="h-5 w-36 rounded skeleton-pulse" />
          {[0, 1, 2, 3].map((b) => (
            <div key={b} className="h-9 w-full rounded-full skeleton-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
};

export const TablePageSkeleton: React.FC = () => {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading module data">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-7 w-48 rounded-lg skeleton-pulse" />
          <div className="h-4 w-72 rounded skeleton-pulse" />
        </div>
        <div className="h-10 w-36 rounded-xl skeleton-pulse" />
      </div>

      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap gap-3 justify-between">
          <div className="h-10 w-64 rounded-xl skeleton-pulse" />
          <div className="flex gap-2">
            <div className="h-10 w-28 rounded-xl skeleton-pulse" />
            <div className="h-10 w-28 rounded-xl skeleton-pulse" />
          </div>
        </div>
        <div className="space-y-2.5 pt-2">
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <div key={row} className="h-12 w-full rounded-xl skeleton-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
};
