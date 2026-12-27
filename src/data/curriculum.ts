import type { CourseItem, LearnerProgress } from '../utils/academy';
import { COURSES_AI_DATA } from './coursesAiData';
import { COURSES_FOUNDATIONS } from './coursesFoundations';
import { COURSES_SECURITY_NETWORK } from './coursesSecurityNetwork';
import { COURSES_WEB_REACT } from './coursesWebReact';

export const COURSES: CourseItem[] = [
  COURSES_AI_DATA[0], // intro-to-ai
  COURSES_AI_DATA[1], // history-of-ai
  ...COURSES_FOUNDATIONS, // computer-fundamentals, history-of-computer, file-management
  ...COURSES_WEB_REACT, // web-design, web-development, react-js
  COURSES_AI_DATA[2], // data-science
  ...COURSES_SECURITY_NETWORK, // cybersecurity, networking, databases-cloud
];

export const DEFAULT_GUEST_PROGRESS: LearnerProgress = {
  learnerName: 'Guest Learner',
  completedLessonIds: [],
  readLessonIds: [],
  quizAnswers: {},
  notes: {},
  lastCourseId: 'intro-to-ai',
  lastLessonId: 'ai-intro-1',
  streakDays: 1,
};

export const GUEST_STORAGE_KEY = 'cairn_it_guest_progress_v1';

export function loadGuestProgress(): LearnerProgress {
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    if (!raw) return DEFAULT_GUEST_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearnerProgress>;
    return {
      learnerName:
        typeof parsed.learnerName === 'string'
          ? parsed.learnerName
          : DEFAULT_GUEST_PROGRESS.learnerName,
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      readLessonIds: Array.isArray(parsed.readLessonIds)
        ? parsed.readLessonIds
        : [],
      quizAnswers:
        parsed.quizAnswers && typeof parsed.quizAnswers === 'object'
          ? parsed.quizAnswers
          : {},
      notes:
        parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      lastCourseId:
        typeof parsed.lastCourseId === 'string'
          ? parsed.lastCourseId
          : DEFAULT_GUEST_PROGRESS.lastCourseId,
      lastLessonId:
        typeof parsed.lastLessonId === 'string'
          ? parsed.lastLessonId
          : DEFAULT_GUEST_PROGRESS.lastLessonId,
      streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 1,
    };
  } catch {
    return DEFAULT_GUEST_PROGRESS;
  }
}

export function saveGuestProgress(progress: LearnerProgress): void {
  try {
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Gracefully skip if storage is unavailable
  }
}
