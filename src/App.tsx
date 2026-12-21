import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Terminal as TerminalIcon,
  FlaskConical,
  ClipboardCheck,
  Menu,
  X,
  CheckCircle2,
} from 'lucide-react';
import { ALL_CHAPTERS, getChapterById } from './data/chapters';
import { createInitialSystemState } from './lib/virtualFs';
import type { CourseProgress, ViewRoute, VirtualSystemState } from './types/course';
import { DashboardView } from './components/views/DashboardView';
import { CourseOverviewView } from './components/views/CourseOverviewView';
import { ChapterView } from './components/chapter/ChapterView';
import { SimulatedTerminal } from './components/terminal/SimulatedTerminal';
import { PracticeLabView } from './components/views/PracticeLabView';
import { AssessmentHubView } from './components/views/AssessmentHubView';

const STORAGE_PROGRESS_KEY = 'linux_master_course_progress_v1';
const STORAGE_FS_KEY = 'linux_master_course_vfs_v1';

const EMPTY_PROGRESS: CourseProgress = {
  chapters: {},
  completedLabs: [],
  lastVisitedRoute: 'dashboard',
};

function loadProgress(): CourseProgress {
  try {
    const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
    if (!raw) return EMPTY_PROGRESS;
    return { ...EMPTY_PROGRESS, ...(JSON.parse(raw) as CourseProgress) };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function loadSystemState(): VirtualSystemState {
  try {
    const raw = localStorage.getItem(STORAGE_FS_KEY);
    if (!raw) return createInitialSystemState();
    const parsed = JSON.parse(raw) as VirtualSystemState;
    if (!parsed.root || !parsed.cwd) return createInitialSystemState();
    return parsed;
  } catch {
    return createInitialSystemState();
  }
}

export default function App() {
  const [route, setRoute] = useState<ViewRoute>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [progress, setProgress] = useState<CourseProgress>(() => loadProgress());
  const [systemState, setSystemState] = useState<VirtualSystemState>(() => loadSystemState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota failures
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FS_KEY, JSON.stringify(systemState));
    } catch {
      // ignore storage quota failures
    }
  }, [systemState]);

  const handleNavigate = (nextRoute: ViewRoute) => {
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    setProgress((prev) => ({ ...prev, lastVisitedRoute: nextRoute }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteActivity = (chapterId: number, activityId: string) => {
    setProgress((prev) => {
      const existing = prev.chapters[chapterId] ?? { completedSections: [], completedActivities: [] };
      if (existing.completedActivities.includes(activityId)) return prev;
      return {
        ...prev,
        chapters: {
          ...prev.chapters,
          [chapterId]: {
            ...existing,
            completedActivities: [...existing.completedActivities, activityId],
          },
        },
      };
    });
  };

  const handleSaveQuizScore = (chapterId: number, score: number, total: number) => {
    setProgress((prev) => {
      const existing = prev.chapters[chapterId] ?? { completedSections: [], completedActivities: [] };
      const best = typeof existing.bestQuizScore === 'number' ? Math.max(existing.bestQuizScore, score) : score;
      return {
        ...prev,
        chapters: {
          ...prev.chapters,
          [chapterId]: {
            ...existing,
            bestQuizScore: best,
            quizTotal: total,
          },
        },
      };
    });
  };

  const handleCompleteLab = (labId: string) => {
    setProgress((prev) => {
      if (prev.completedLabs.includes(labId)) return prev;
      return { ...prev, completedLabs: [...prev.completedLabs, labId] };
    });
  };

  const handleSaveFinalScore = (score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      finalAssessmentScore:
        typeof prev.finalAssessmentScore === 'number' ? Math.max(prev.finalAssessmentScore, score) : score,
      finalAssessmentTotal: total,
    }));
  };

  const handleResetSystem = () => {
    setSystemState(createInitialSystemState());
  };

  const activeChapterId = route.startsWith('chapter-') ? Number(route.split('-')[1]) : null;
  const activeChapter = activeChapterId ? getChapterById(activeChapterId) : null;

  const renderSidebarNav = () => (
    <div className="flex flex-col h-full bg-[#0D1424] border-r border-slate-800/90">
      <div className="px-5 py-5 border-b border-slate-800/80 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => handleNavigate('dashboard')}
          className="font-display text-base font-bold text-white tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
        >
          Linux Master Course
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 text-slate-400 hover:text-white cursor-pointer"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Course Navigation">
        {/* Core Views */}
        <div className="space-y-1">
          {[
            { id: 'dashboard' as ViewRoute, label: 'Dashboard', icon: LayoutDashboard },
            { id: 'overview' as ViewRoute, label: 'Course Overview', icon: BookOpen },
          ].map((item) => {
            const Icon = item.icon;
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Chapters 1–13 */}
        <div className="space-y-1">
          <div className="px-3 pb-1 text-[11px] font-medium text-slate-500">Chapters (1–13)</div>
          {ALL_CHAPTERS.map((ch) => {
            const chRoute: ViewRoute = `chapter-${ch.id}`;
            const active = route === chRoute;
            const quizDone = typeof progress.chapters[ch.id]?.bestQuizScore === 'number';
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleNavigate(chRoute)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 text-xs rounded-lg transition-colors cursor-pointer ${
                  active
                    ? 'bg-emerald-500/15 text-emerald-300 font-medium'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                }`}
              >
                <span className="truncate">
                  {ch.id}. {ch.shortTitle}
                </span>
                {quizDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Labs & Assessments */}
        <div className="space-y-1 pt-2 border-t border-slate-800/80">
          <div className="px-3 pb-1 text-[11px] font-medium text-slate-500">Practice &amp; Testing</div>
          {[
            { id: 'terminal' as ViewRoute, label: 'Linux Terminal', icon: TerminalIcon },
            { id: 'lab' as ViewRoute, label: 'Practice Lab', icon: FlaskConical },
            { id: 'assessment' as ViewRoute, label: 'Quiz and Assessment', icon: ClipboardCheck },
          ].map((item) => {
            const Icon = item.icon;
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#0B1120] text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {renderSidebarNav()}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-72 max-w-[85vw] h-full">{renderSidebarNav()}</div>
          <button
            type="button"
            aria-label="Close overlay"
            onClick={() => setMobileMenuOpen(false)}
            className="flex-1 bg-black/60"
          />
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Mobile Header */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between gap-4 px-4 py-3 bg-[#0D1424]/95 backdrop-blur border-b border-slate-800">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 cursor-pointer"
          >
            <Menu className="w-5 h-5" />
            <span>Menu</span>
          </button>
          <span className="font-display text-sm font-bold text-white truncate">Linux Master Course</span>
        </header>

        {/* View Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {route === 'dashboard' && (
            <DashboardView progress={progress} onNavigate={handleNavigate} />
          )}

          {route === 'overview' && (
            <CourseOverviewView onNavigate={handleNavigate} />
          )}

          {activeChapter && (
            <ChapterView
              key={activeChapter.id}
              chapter={activeChapter}
              progress={
                progress.chapters[activeChapter.id] ?? {
                  completedSections: [],
                  completedActivities: [],
                }
              }
              systemState={systemState}
              onUpdateState={setSystemState}
              onResetSystem={handleResetSystem}
              onCompleteActivity={handleCompleteActivity}
              onSaveQuizScore={handleSaveQuizScore}
              onNavigateChapter={(id) => handleNavigate(`chapter-${id}`)}
            />
          )}

          {route === 'terminal' && (
            <div className="max-w-5xl mx-auto space-y-5 pb-12">
              <div className="space-y-1">
                <div className="text-xs text-emerald-400 font-medium">Safe In-Browser Virtual Filesystem</div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Interactive Linux Terminal</h1>
                <p className="text-sm text-slate-300">
                  Experiment freely with files, folders, permissions, pipes, grep, awk, find, tar, processes, scripts, and cron jobs. All output is safely simulated in your browser.
                </p>
              </div>
              <SimulatedTerminal
                systemState={systemState}
                onUpdateState={setSystemState}
                onResetSystem={handleResetSystem}
                quickCommands={[
                  { label: 'help', command: 'help' },
                  { label: 'ls -la', command: 'ls -la' },
                  { label: 'grep -n ERROR log.txt', command: 'grep -n ERROR log.txt' },
                  { label: "awk '$2 > 27' data.txt", command: "awk '$2 > 27 {print $1, $2}' data.txt" },
                  { label: 'ps aux', command: 'ps aux' },
                  { label: 'df -h', command: 'df -h' },
                  { label: 'crontab -l', command: 'crontab -l' },
                ]}
                heightClass="h-[520px]"
              />
            </div>
          )}

          {route === 'lab' && (
            <PracticeLabView
              systemState={systemState}
              completedLabs={progress.completedLabs}
              onUpdateState={setSystemState}
              onResetSystem={handleResetSystem}
              onCompleteLab={handleCompleteLab}
            />
          )}

          {route === 'assessment' && (
            <AssessmentHubView
              progress={progress}
              onSaveChapterQuiz={handleSaveQuizScore}
              onSaveFinalScore={handleSaveFinalScore}
            />
          )}
        </main>
      </div>
    </div>
  );
}
