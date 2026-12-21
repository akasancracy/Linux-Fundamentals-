export type ViewRoute =
  | 'dashboard'
  | 'overview'
  | 'terminal'
  | 'lab'
  | 'assessment'
  | `chapter-${number}`;

export type PresentationModeTab =
  | 'explanation'
  | 'animation'
  | 'terminal'
  | 'assessment';

export interface FsNode {
  type: 'file' | 'dir' | 'symlink';
  name: string;
  permissions: string; // e.g. 'rwxr-xr-x' or 'rw-r--r--'
  owner: string;
  group: string;
  size: number;
  mtime: string;
  content?: string;
  target?: string; // for symlink
  inode: number;
  children?: Record<string, FsNode>;
}

export interface VirtualProcess {
  pid: number;
  user: string;
  cpu: number;
  mem: number;
  stat: string;
  time: string;
  command: string;
  background?: boolean;
  nohup?: boolean;
}

export interface CronEntry {
  id: string;
  schedule: string;
  command: string;
  description: string;
}

export interface TerminalEntry {
  id: string;
  cwd: string;
  command: string;
  output: string;
  kind: 'normal' | 'error' | 'warning' | 'hint' | 'system';
  timestamp: string;
}

export interface VirtualSystemState {
  root: FsNode;
  cwd: string;
  prevCwd: string;
  user: string;
  hostname: string;
  history: string[];
  aliases: Record<string, string>;
  processes: VirtualProcess[];
  cronJobs: CronEntry[];
  installedPackages: string[];
  aptUpdated: boolean;
  nextInode: number;
  nextPid: number;
}

export interface CommandItem {
  syntax: string;
  description: string;
  example: string;
  expectedOutput?: string;
  flags?: Array<{ flag: string; meaning: string }>;
  safetyWarning?: string;
  instructorNote?: string;
}

export interface ComparisonRow {
  feature: string;
  linux: string;
  other: string;
}

export type ActivityType =
  | 'command-select'
  | 'command-build'
  | 'permission-builder'
  | 'order-steps'
  | 'cron-builder'
  | 'terminal-task'
  | 'match-pairs';

export interface ChapterActivity {
  id: string;
  title: string;
  type: ActivityType;
  prompt: string;
  scenario?: string;
  hint: string;
  // For command-select
  options?: Array<{ label: string; value: string; detail?: string }>;
  correctValue?: string;
  // For command-build / order-steps
  tokens?: string[];
  correctOrder?: string[];
  // For permission-builder
  targetOctal?: string;
  targetSymbolic?: string;
  // For cron-builder
  targetCron?: string;
  // For terminal-task
  starterHint?: string;
  checkCommandIncludes?: string;
  checkPathExists?: string;
  // For match-pairs
  pairs?: Array<{ left: string; right: string }>;
  explanation: string;
}

export type QuestionType =
  | 'mcq'
  | 'fill-blank'
  | 'predict-output'
  | 'identify-error'
  | 'scenario'
  | 'command-write'
  | 'match';

export interface QuizQuestion {
  id: string;
  chapterId: number;
  type: QuestionType;
  question: string;
  codeSnippet?: string;
  options?: string[];
  correctAnswer: string; // For MCQ: option text or index string; for others: expected answer string
  acceptableAnswers?: string[]; // Alternative valid strings for fill-blank/command-write
  explanation: string;
}

export interface ClassroomPoll {
  question: string;
  options: string[];
}

export interface ChapterData {
  id: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  estimatedMinutes: number;
  pdfPages: string;
  learningObjectives: string[];
  whyWeNeedIt: string;
  analogy: string;
  realWorldApplications: Array<{ domain: string; example: string }>;
  visualConcepts: Array<{ title: string; summary: string; keyPoints: string[] }>;
  animationTitle: string;
  animationDescription: string;
  commands: CommandItem[];
  stepByStepWalkthrough: Array<{ step: string; detail: string; code?: string }>;
  interactiveDemoCommands: Array<{ label: string; command: string; note: string }>;
  activities: ChapterActivity[];
  quiz: QuizQuestion[];
  summary: string[];
  instructorNotes: string[];
  discussionQuestions: string[];
  pauseAndAsk: string;
  poll: ClassroomPoll;
  comparisonTables?: Array<{
    title: string;
    otherLabel: string;
    rows: ComparisonRow[];
  }>;
  distros?: Array<{ name: string; focus: string; family: string; useCase: string }>;
}

export interface PracticeScenario {
  id: string;
  number: number;
  title: string;
  chapterRef: number;
  difficulty: 'Beginner' | 'Intermediate';
  objective: string;
  story: string;
  hints: string[];
  suggestedCommands: string[];
  verifyLabel: string;
  verify: (state: VirtualSystemState) => { passed: boolean; message: string };
}

export interface ChapterProgress {
  completedSections: string[];
  completedActivities: string[];
  bestQuizScore?: number;
  quizTotal?: number;
  visited?: boolean;
}

export interface CourseProgress {
  chapters: Record<number, ChapterProgress>;
  completedLabs: string[];
  finalAssessmentScore?: number;
  finalAssessmentTotal?: number;
  lastVisitedRoute: ViewRoute;
}
