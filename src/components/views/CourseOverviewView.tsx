import React from 'react';
import { ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import { ALL_CHAPTERS } from '../../data/chapters';
import type { ViewRoute } from '../../types/course';

interface CourseOverviewViewProps {
  onNavigate: (route: ViewRoute) => void;
}

export const CourseOverviewView: React.FC<CourseOverviewViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <div className="p-6 sm:p-8 rounded-2xl bg-[#111827] border border-slate-800 space-y-3">
        <div className="flex items-center gap-2 text-xs text-sky-400 font-medium">
          <BookOpen className="w-4 h-4" /> Course Syllabus &amp; Teaching Design
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Linux Master Course — Complete Overview
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-3xl">
          Adapted directly from the uploaded course reference <strong>“Linux Master Course” by Prakash S</strong> (34 pages). Every chapter transforms textbook notes into visual explanations, interactive animations, simulated terminal exercises, hands-on activities, and instant assessments.
        </p>
      </div>

      {/* Safety & Accuracy Notes */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs sm:text-sm text-slate-300">
          <div className="font-semibold text-white">Safe Simulated Environment &amp; Instructor Accuracy Notes</div>
          <p className="leading-relaxed">
            All terminal demonstrations run inside a safe, browser-local virtual filesystem. No real operating-system commands are ever executed. Where the source PDF includes minor syntax slips (such as <code className="font-mono text-emerald-300">ls -lstr</code> vs <code className="font-mono text-emerald-300">ls -lSr</code>, BSD <code className="font-mono text-emerald-300">ps aux</code> vs <code className="font-mono text-emerald-300">ps -aux</code>, and <code className="font-mono text-emerald-300">wget -O</code> vs <code className="font-mono text-emerald-300">-0</code>), clearly labeled Instructor Notes clarify real Linux behavior.
          </p>
        </div>
      </div>

      {/* Syllabus Table */}
      <div className="rounded-xl bg-[#111827] border border-slate-800 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800">
          <h2 className="font-display text-base font-semibold text-white">13-Chapter Curriculum Roadmap</h2>
        </div>
        <div className="divide-y divide-slate-800/80">
          {ALL_CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => onNavigate(`chapter-${ch.id}`)}
              className="w-full text-left px-6 py-4 hover:bg-slate-800/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
            >
              <div className="space-y-1 min-w-0">
                <div className="text-xs text-slate-400 tabular-nums">
                  Chapter {ch.id} · PDF {ch.pdfPages} · {ch.estimatedMinutes} min
                </div>
                <div className="font-display text-sm sm:text-base font-semibold text-white">{ch.title}</div>
                <div className="text-xs text-slate-400 truncate max-w-2xl">{ch.subtitle}</div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 whitespace-nowrap shrink-0">
                Open <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
