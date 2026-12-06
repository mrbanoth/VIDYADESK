import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const CreatorBadge: React.FC = () => {
  return (
    <a
      href="https://mrbanoth.cc"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Built by Mr Banoth - Visit mrbanoth.cc"
      className="fixed bottom-4 right-4 z-[65] group inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_10px_28px_-8px_rgba(15,23,42,0.22)] hover:border-[#5B46F6] hover:shadow-[0_12px_30px_-8px_rgba(91,70,246,0.35)] transition-all"
    >
      <img
        src="/assets/aistudio/108915548_c9edd6aa.png"
        alt="Mr. Banoth"
        className="w-8 h-8 rounded-full object-cover ring-2 ring-[#5B46F6]/30 shrink-0"
      />
      <div className="leading-none text-left">
        <span className="block text-[9px] font-medium text-slate-400">Built by</span>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 group-hover:text-[#5B46F6] transition-colors mt-0.5">
          mrbanoth.cc
          <ArrowUpRight className="w-3 h-3 text-slate-400 group-hover:text-[#5B46F6] transition-colors" />
        </span>
      </div>
    </a>
  );
};
