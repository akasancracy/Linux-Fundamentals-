import type { ChapterData } from '../../types/course';
import { chaptersPart1 } from './part1';
import { chaptersPart2 } from './part2';
import { chaptersPart3 } from './part3';

export const ALL_CHAPTERS: ChapterData[] = [
  ...chaptersPart1,
  ...chaptersPart2,
  ...chaptersPart3,
];

export function getChapterById(id: number): ChapterData {
  return ALL_CHAPTERS.find((ch) => ch.id === id) ?? ALL_CHAPTERS[0];
}
