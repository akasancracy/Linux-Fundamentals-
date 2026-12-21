import React from 'react';
import {
  DirectoryTreeAnimation,
  LinuxArchitectureAnimation,
  SystemUserProbeAnimation,
} from './IntroAnimations';
import {
  DiskArchiveAnimation,
  PermissionsLinksAnimation,
  ProcessMonitorAnimation,
} from './SystemAnimations';
import {
  CareerRevisionAnimation,
  CronClockAnimation,
  LogPipelineAnimation,
  PackageWgetAnimation,
  PipeRedirectionAnimation,
  ShellScriptAnimation,
  SshTunnelAnimation,
} from './AdvancedAnimations';

interface ChapterAnimationStageProps {
  chapterId: number;
}

export const ChapterAnimationStage: React.FC<ChapterAnimationStageProps> = ({ chapterId }) => {
  switch (chapterId) {
    case 1:
      return <LinuxArchitectureAnimation />;
    case 2:
      return <DirectoryTreeAnimation />;
    case 3:
      return <SystemUserProbeAnimation />;
    case 4:
      return <ProcessMonitorAnimation />;
    case 5:
      return <DiskArchiveAnimation />;
    case 6:
      return <PermissionsLinksAnimation />;
    case 7:
      return <LogPipelineAnimation />;
    case 8:
      return <SshTunnelAnimation />;
    case 9:
      return <PackageWgetAnimation />;
    case 10:
      return <ShellScriptAnimation />;
    case 11:
      return <CronClockAnimation />;
    case 12:
      return <PipeRedirectionAnimation />;
    case 13:
      return <CareerRevisionAnimation />;
    default:
      return <LinuxArchitectureAnimation />;
  }
};
