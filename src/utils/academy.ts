// Pure learning & interactive simulation engines for Cairn Academy IT Portal

export type DisciplineId =
  | 'all'
  | 'foundations'
  | 'ai-data'
  | 'web-react'
  | 'security-network';

export type DifficultyLevel = 'Foundations' | 'Intermediate';

export type LabKind =
  | 'binary-logic'
  | 'sorting-stepper'
  | 'contrast-lab'
  | 'probability-sim'
  | 'permissions-lab'
  | 'network-packet-lab'
  | 'react-state-lab'
  | 'password-entropy-lab';

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonSubsection {
  heading: string;
  body: string[];
  noteTitle?: string;
  noteText?: string;
  code?: {
    label: string;
    snippet: string;
  };
}

export interface ComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}

export interface RealWorldExample {
  title: string;
  description: string;
}

export interface LessonItem {
  id: string;
  courseId: string;
  moduleTitle: string;
  title: string;
  durationMin: number;
  summary: string;
  learningObjectives?: string[];
  paragraphs: string[];
  sections?: LessonSubsection[];
  comparisonTable?: ComparisonTable;
  realWorldExamples?: RealWorldExample[];
  glossary?: GlossaryEntry[];
  keyTakeaways: string[];
  formula?: string;
  codeSnippet?: string;
  labKind?: LabKind;
  quiz: QuizQuestion[];
}

export interface CourseItem {
  id: string;
  discipline: Exclude<DisciplineId, 'all'>;
  disciplineLabel: string;
  level: DifficultyLevel;
  title: string;
  subtitle: string;
  overview?: string;
  prerequisites?: string;
  toolsCovered?: string[];
  instructor: string;
  instructorRole: string;
  coverUrl?: string;
  coverPlate?: 'file-systems' | 'web-dev';
  lessons: LessonItem[];
}

export interface LearnerProgress {
  learnerName: string;
  completedLessonIds: string[];
  readLessonIds?: string[];
  quizAnswers: Record<string, Record<string, number>>; // lessonId -> questionId -> selectedIndex
  notes: Record<string, string>; // lessonId -> markdown text
  lastCourseId: string;
  lastLessonId: string;
  streakDays: number;
}

// ---------- 1. Binary & Bitwise Math ----------
export function bitsToUnsigned(bits: number[]): number {
  return bits.reduce((acc, bit, idx) => acc + (bit ? 1 << (bits.length - 1 - idx) : 0), 0);
}

export function bitsToSigned(bits: number[]): number {
  const unsigned = bitsToUnsigned(bits);
  const signBit = bits[0] === 1;
  if (!signBit) return unsigned;
  return unsigned - (1 << bits.length);
}

export function formatHexByte(value: number): string {
  return `0x${value.toString(16).toUpperCase().padStart(2, '0')}`;
}

export function printableAsciiLabel(value: number): string {
  if (value >= 33 && value <= 126) return String.fromCharCode(value);
  if (value === 32) return 'SPACE';
  return 'Control / Non-printing';
}

// ---------- 2. Sorting Stepper ----------
export interface SortFrame {
  array: number[];
  comparing: [number, number] | null;
  swapped: boolean;
  sortedIndices: number[];
  comparisons: number;
  swaps: number;
  note: string;
}

export type SortAlgorithmId = 'bubble' | 'insertion' | 'selection';

export function generateSortFrames(input: number[], algorithm: SortAlgorithmId): SortFrame[] {
  const arr = [...input];
  const frames: SortFrame[] = [
    {
      array: [...arr],
      comparing: null,
      swapped: false,
      sortedIndices: [],
      comparisons: 0,
      swaps: 0,
      note: `Initial list of ${arr.length} values ready to sort.`,
    },
  ];
  let comparisons = 0;
  let swaps = 0;

  if (algorithm === 'bubble') {
    const sorted = new Set<number>();
    for (let i = 0; i < arr.length - 1; i += 1) {
      for (let j = 0; j < arr.length - 1 - i; j += 1) {
        comparisons += 1;
        const shouldSwap = arr[j] > arr[j + 1];
        if (shouldSwap) {
          const tmp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = tmp;
          swaps += 1;
        }
        frames.push({
          array: [...arr],
          comparing: [j, j + 1],
          swapped: shouldSwap,
          sortedIndices: Array.from(sorted),
          comparisons,
          swaps,
          note: shouldSwap
            ? `Swapped index ${j} and ${j + 1} to bubble larger value rightward.`
            : `Compared index ${j} and ${j + 1} — already ordered.`,
        });
      }
      sorted.add(arr.length - 1 - i);
    }
    frames.push({
      array: [...arr],
      comparing: null,
      swapped: false,
      sortedIndices: arr.map((_, i) => i),
      comparisons,
      swaps,
      note: 'List is completely sorted.',
    });
  } else if (algorithm === 'selection') {
    const sorted: number[] = [];
    for (let i = 0; i < arr.length - 1; i += 1) {
      let minIdx = i;
      for (let j = i + 1; j < arr.length; j += 1) {
        comparisons += 1;
        if (arr[j] < arr[minIdx]) minIdx = j;
        frames.push({
          array: [...arr],
          comparing: [minIdx, j],
          swapped: false,
          sortedIndices: [...sorted],
          comparisons,
          swaps,
          note: `Scanning for smallest value (current min at index ${minIdx}).`,
        });
      }
      if (minIdx !== i) {
        const tmp = arr[i];
        arr[i] = arr[minIdx];
        arr[minIdx] = tmp;
        swaps += 1;
        frames.push({
          array: [...arr],
          comparing: [i, minIdx],
          swapped: true,
          sortedIndices: [...sorted, i],
          comparisons,
          swaps,
          note: `Placed smallest remaining value (${arr[i]}) at index ${i}.`,
        });
      }
      sorted.push(i);
    }
    frames.push({
      array: [...arr],
      comparing: null,
      swapped: false,
      sortedIndices: arr.map((_, i) => i),
      comparisons,
      swaps,
      note: 'Selection sort complete.',
    });
  } else {
    for (let i = 1; i < arr.length; i += 1) {
      let j = i;
      while (j > 0) {
        comparisons += 1;
        if (arr[j - 1] > arr[j]) {
          const tmp = arr[j - 1];
          arr[j - 1] = arr[j];
          arr[j] = tmp;
          swaps += 1;
          frames.push({
            array: [...arr],
            comparing: [j - 1, j],
            swapped: true,
            sortedIndices: Array.from({ length: i }, (_, k) => k),
            comparisons,
            swaps,
            note: 'Shifted value leftward into the sorted prefix.',
          });
          j -= 1;
        } else {
          frames.push({
            array: [...arr],
            comparing: [j - 1, j],
            swapped: false,
            sortedIndices: Array.from({ length: i + 1 }, (_, k) => k),
            comparisons,
            swaps,
            note: `Found insertion position at index ${j}.`,
          });
          break;
        }
      }
    }
    frames.push({
      array: [...arr],
      comparing: null,
      swapped: false,
      sortedIndices: arr.map((_, i) => i),
      comparisons,
      swaps,
      note: 'Insertion sort complete.',
    });
  }

  return frames;
}

// ---------- 3. WCAG Contrast Math ----------
export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return [20, 21, 23];
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(foregroundHex: string, backgroundHex: string): number {
  const l1 = relativeLuminance(foregroundHex);
  const l2 = relativeLuminance(backgroundHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

export function evaluateWcag(ratio: number): {
  aaLarge: boolean;
  aaNormal: boolean;
  aaaNormal: boolean;
  grade: 'AAA' | 'AA' | 'AA Large' | 'Fail';
} {
  const aaLarge = ratio >= 3.0;
  const aaNormal = ratio >= 4.5;
  const aaaNormal = ratio >= 7.0;
  const grade = aaaNormal ? 'AAA' : aaNormal ? 'AA' : aaLarge ? 'AA Large' : 'Fail';
  return { aaLarge, aaNormal, aaaNormal, grade };
}

// ---------- 4. Probability (2d6) ----------
export function theoreticalTwoDiceProbability(sum: number): number {
  if (sum < 2 || sum > 12) return 0;
  const ways = 6 - Math.abs(7 - sum);
  return ways / 36;
}

// ---------- 5. File Permissions (POSIX chmod) ----------
export interface PermissionTriplet {
  read: boolean;
  write: boolean;
  execute: boolean;
}

export interface FilePermissionMatrix {
  isDirectory: boolean;
  owner: PermissionTriplet;
  group: PermissionTriplet;
  other: PermissionTriplet;
}

export function computeChmod(matrix: FilePermissionMatrix): {
  octal: string;
  symbolic: string;
  command: string;
} {
  const tripletToDigit = (t: PermissionTriplet) =>
    (t.read ? 4 : 0) + (t.write ? 2 : 0) + (t.execute ? 1 : 0);
  const tripletToSym = (t: PermissionTriplet) =>
    `${t.read ? 'r' : '-'}${t.write ? 'w' : '-'}${t.execute ? 'x' : '-'}`;

  const octal = `${tripletToDigit(matrix.owner)}${tripletToDigit(matrix.group)}${tripletToDigit(matrix.other)}`;
  const symbolic = `${matrix.isDirectory ? 'd' : '-'}${tripletToSym(matrix.owner)}${tripletToSym(matrix.group)}${tripletToSym(matrix.other)}`;
  return {
    octal,
    symbolic,
    command: `chmod ${octal} ${matrix.isDirectory ? 'projects/' : 'report.pdf'}`,
  };
}

// ---------- 6. Cybersecurity Password Entropy ----------
export function estimatePasswordEntropy(password: string): {
  bits: number;
  charsetSize: number;
  strength: 'Weak' | 'Fair' | 'Strong' | 'Very strong';
  crackTimeLabel: string;
} {
  if (!password) {
    return { bits: 0, charsetSize: 0, strength: 'Weak', crackTimeLabel: 'Instant' };
  }
  let charsetSize = 0;
  if (/[a-z]/.test(password)) charsetSize += 26;
  if (/[A-Z]/.test(password)) charsetSize += 26;
  if (/[0-9]/.test(password)) charsetSize += 10;
  if (/[^a-zA-Z0-9]/.test(password)) charsetSize += 32;
  if (charsetSize === 0) charsetSize = 26;

  const bits = Math.round(password.length * Math.log2(charsetSize) * 10) / 10;
  const strength =
    bits >= 80 ? 'Very strong' : bits >= 56 ? 'Strong' : bits >= 36 ? 'Fair' : 'Weak';

  // Illustrative offline guess rate: 10^10 guesses/sec
  const seconds = Math.pow(2, Math.min(bits, 120)) / 1e10;
  let crackTimeLabel = 'Less than 1 second';
  if (seconds >= 3.15e10) crackTimeLabel = 'Millennia+';
  else if (seconds >= 3.15e7) crackTimeLabel = `${Math.round(seconds / 3.15e7)} years`;
  else if (seconds >= 86400) crackTimeLabel = `${Math.round(seconds / 86400)} days`;
  else if (seconds >= 3600) crackTimeLabel = `${Math.round(seconds / 3600)} hours`;
  else if (seconds >= 60) crackTimeLabel = `${Math.round(seconds / 60)} minutes`;

  return { bits, charsetSize, strength, crackTimeLabel };
}

// ---------- 7. Progress, Section Quizzes & Grading ----------
export function computeSectionQuizScore(
  lesson: LessonItem,
  answersForLesson?: Record<string, number>
): { correct: number; answered: number; total: number; percent: number; passed: boolean } {
  const total = lesson.quiz.length;
  let correct = 0;
  let answered = 0;
  if (answersForLesson) {
    for (const q of lesson.quiz) {
      const picked = answersForLesson[q.id];
      if (typeof picked === 'number') {
        answered += 1;
        if (picked === q.correctIndex) correct += 1;
      }
    }
  }
  const percent = total === 0 ? 100 : Math.round((correct / total) * 100);
  return {
    correct,
    answered,
    total,
    percent,
    passed: total > 0 && answered === total && correct === total,
  };
}

export function computeCourseCompletion(
  course: CourseItem,
  completedLessonIds: string[]
): { completed: number; total: number; percent: number } {
  const total = course.lessons.length;
  const completed = course.lessons.filter((l) => completedLessonIds.includes(l.id)).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percent };
}

export type SectionProgressSlice = Pick<
  LearnerProgress,
  'readLessonIds' | 'completedLessonIds' | 'quizAnswers'
>;

export function hasCompletedSectionReading(
  lessonId: string,
  progress: Pick<LearnerProgress, 'readLessonIds' | 'completedLessonIds'>
): boolean {
  return (
    Boolean(progress.readLessonIds?.includes(lessonId)) ||
    progress.completedLessonIds.includes(lessonId)
  );
}

export function isSectionCompletedWithQuiz(
  lesson: LessonItem,
  progress: SectionProgressSlice
): boolean {
  if (!hasCompletedSectionReading(lesson.id, progress)) return false;
  if (lesson.quiz.length === 0) return true;
  return computeSectionQuizScore(lesson, progress.quizAnswers[lesson.id]).passed;
}

export function isSectionUnlocked(
  course: CourseItem,
  lessonIndex: number,
  progress: SectionProgressSlice
): boolean {
  if (lessonIndex <= 0) return true;
  for (let i = 0; i < lessonIndex; i += 1) {
    const prevLesson = course.lessons[i];
    if (!prevLesson || !isSectionCompletedWithQuiz(prevLesson, progress)) {
      return false;
    }
  }
  return true;
}

export function getFirstUnlockedIncompleteLesson(
  course: CourseItem,
  progress: SectionProgressSlice
): LessonItem {
  const next = course.lessons.find((lesson) => !isSectionCompletedWithQuiz(lesson, progress));
  return next ?? course.lessons[0];
}

export function resolveAccessibleLesson(
  course: CourseItem,
  requestedLessonId: string,
  progress: SectionProgressSlice
): LessonItem {
  const idx = course.lessons.findIndex((l) => l.id === requestedLessonId);
  if (idx >= 0 && isSectionUnlocked(course, idx, progress)) {
    return course.lessons[idx];
  }
  return getFirstUnlockedIncompleteLesson(course, progress);
}

export function computeQuizAccuracy(
  courses: CourseItem[],
  quizAnswers: Record<string, Record<string, number>>
): { correct: number; answered: number; totalQuestions: number; percent: number } {
  let correct = 0;
  let answered = 0;
  let totalQuestions = 0;
  for (const course of courses) {
    for (const lesson of course.lessons) {
      totalQuestions += lesson.quiz.length;
      const answers = quizAnswers[lesson.id];
      if (!answers) continue;
      for (const question of lesson.quiz) {
        const picked = answers[question.id];
        if (typeof picked === 'number') {
          answered += 1;
          if (picked === question.correctIndex) correct += 1;
        }
      }
    }
  }
  return {
    correct,
    answered,
    totalQuestions,
    percent: answered === 0 ? 0 : Math.round((correct / answered) * 100),
  };
}

export function buildNotesMarkdown(courses: CourseItem[], notes: Record<string, string>): string {
  const lines: string[] = ['# Cairn Academy IT Study Notes', ''];
  let count = 0;
  for (const course of courses) {
    const withNotes = course.lessons.filter((l) => (notes[l.id] || '').trim().length > 0);
    if (withNotes.length === 0) continue;
    lines.push(`## ${course.title}`, '');
    for (const lesson of withNotes) {
      count += 1;
      lines.push(`### ${lesson.title}`, '', notes[lesson.id].trim(), '');
    }
  }
  if (count === 0) {
    lines.push('_No lesson notes saved yet._');
  }
  return lines.join('\n');
}
