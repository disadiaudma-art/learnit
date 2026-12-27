/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  COURSES,
  DEFAULT_GUEST_PROGRESS,
  loadGuestProgress,
  saveGuestProgress,
} from './data/curriculum';
import {
  computeSectionQuizScore,
  getFirstUnlockedIncompleteLesson,
  resolveAccessibleLesson,
  type CourseItem,
  type LearnerProgress,
} from './utils/academy';
import {
  fetchHealthStatus,
  logoutAccount,
  saveProgressToServer,
  type AuthResponse,
  type AuthUser,
  type DatabaseStatus,
} from './utils/api';
import { TopBar, type PortalView } from './components/TopBar';
import { CatalogView } from './components/CatalogView';
import { LessonWorkspace } from './components/LessonWorkspace';
import { ProgressView } from './components/ProgressView';
import { CertificatesView } from './components/CertificatesView';
import { AuthModal } from './components/AuthModal';

export default function App() {
  const [activeView, setActiveView] = useState<PortalView>('catalog');
  const [progress, setProgress] = useState<LearnerProgress>(() => loadGuestProgress());
  const [activeCourseId, setActiveCourseId] = useState<string>(
    progress.lastCourseId || COURSES[0].id
  );
  const [activeLessonId, setActiveLessonId] = useState<string>(() => {
    const initialCourse =
      COURSES.find((c) => c.id === (progress.lastCourseId || COURSES[0].id)) ?? COURSES[0];
    return resolveAccessibleLesson(
      initialCourse,
      progress.lastLessonId || initialCourse.lessons[0].id,
      progress
    ).id;
  });

  // Auth session token kept strictly in React memory (never localStorage/sessionStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [dbStatus, setDbStatus] = useState<DatabaseStatus | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const skipNextSyncRef = useRef(false);

  useEffect(() => {
    fetchHealthStatus()
      .then((status) => setDbStatus(status))
      .catch(() => {});
  }, []);

  // Persist guest progress locally OR authenticated progress to MongoDB backend (debounced)
  useEffect(() => {
    if (!authToken || !user) {
      saveGuestProgress(progress);
      return;
    }
    if (skipNextSyncRef.current) {
      skipNextSyncRef.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      saveProgressToServer(authToken, progress)
        .then(() => setSyncError(null))
        .catch((err) => {
          setSyncError(err instanceof Error ? err.message : 'Could not sync progress.');
        });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [authToken, user, progress]);

  const activeCourse = COURSES.find((c) => c.id === activeCourseId) ?? COURSES[0];
  const resolvedActiveLesson = resolveAccessibleLesson(activeCourse, activeLessonId, progress);

  const handleAuthenticated = useCallback((auth: AuthResponse) => {
    skipNextSyncRef.current = true;
    const nextCourse =
      COURSES.find((c) => c.id === (auth.progress.lastCourseId || COURSES[0].id)) ?? COURSES[0];
    const safeLesson = resolveAccessibleLesson(
      nextCourse,
      auth.progress.lastLessonId || nextCourse.lessons[0].id,
      auth.progress
    );
    setAuthToken(auth.token);
    setUser(auth.user);
    setDbStatus(auth.database);
    setProgress({
      ...auth.progress,
      readLessonIds: auth.progress.readLessonIds ?? [],
    });
    setActiveCourseId(nextCourse.id);
    setActiveLessonId(safeLesson.id);
    setSyncError(null);
  }, []);

  const handleSignOut = useCallback(() => {
    if (authToken) {
      void logoutAccount(authToken);
    }
    const guest = loadGuestProgress();
    const nextCourse =
      COURSES.find((c) => c.id === (guest.lastCourseId || COURSES[0].id)) ?? COURSES[0];
    const safeLesson = resolveAccessibleLesson(
      nextCourse,
      guest.lastLessonId || nextCourse.lessons[0].id,
      guest
    );
    setAuthToken(null);
    setUser(null);
    setSyncError(null);
    setProgress(guest);
    setActiveCourseId(nextCourse.id);
    setActiveLessonId(safeLesson.id);
  }, [authToken]);

  const handleOpenLesson = useCallback(
    (courseId: string, lessonId: string) => {
      const targetCourse = COURSES.find((c) => c.id === courseId) ?? COURSES[0];
      const safeLesson = resolveAccessibleLesson(targetCourse, lessonId, progress);
      setActiveCourseId(targetCourse.id);
      setActiveLessonId(safeLesson.id);
      setProgress((prev) => ({
        ...prev,
        lastCourseId: targetCourse.id,
        lastLessonId: safeLesson.id,
      }));
      setActiveView('lesson');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [progress]
  );

  const handleSelectLessonInCourse = useCallback(
    (lessonId: string) => {
      const safeLesson = resolveAccessibleLesson(activeCourse, lessonId, progress);
      setActiveLessonId(safeLesson.id);
      setProgress((prev) => ({
        ...prev,
        lastCourseId: activeCourse.id,
        lastLessonId: safeLesson.id,
      }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeCourse, progress]
  );

  const handleMarkLessonRead = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const existing = prev.readLessonIds ?? [];
      if (existing.includes(lessonId)) return prev;
      return {
        ...prev,
        readLessonIds: [...existing, lessonId],
      };
    });
  }, []);

  const handleAnswerQuiz = useCallback(
    (lessonId: string, questionId: string, optionIndex: number) => {
      setProgress((prev) => {
        const nextAnswersForLesson = {
          ...(prev.quizAnswers[lessonId] ?? {}),
          [questionId]: optionIndex,
        };
        const nextReadIds = prev.readLessonIds?.includes(lessonId)
          ? prev.readLessonIds
          : [...(prev.readLessonIds ?? []), lessonId];

        const lessonObj = COURSES.flatMap((c) => c.lessons).find((l) => l.id === lessonId);
        const passed = lessonObj
          ? computeSectionQuizScore(lessonObj, nextAnswersForLesson).passed
          : false;

        let nextCompleted = prev.completedLessonIds;
        if (passed && !prev.completedLessonIds.includes(lessonId)) {
          nextCompleted = [...prev.completedLessonIds, lessonId];
        } else if (!passed && prev.completedLessonIds.includes(lessonId)) {
          nextCompleted = prev.completedLessonIds.filter((id) => id !== lessonId);
        }

        return {
          ...prev,
          readLessonIds: nextReadIds,
          completedLessonIds: nextCompleted,
          quizAnswers: {
            ...prev.quizAnswers,
            [lessonId]: nextAnswersForLesson,
          },
        };
      });
    },
    []
  );

  const handleResetSectionQuiz = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const nextQuiz = { ...prev.quizAnswers };
      delete nextQuiz[lessonId];
      return {
        ...prev,
        quizAnswers: nextQuiz,
        completedLessonIds: prev.completedLessonIds.filter((id) => id !== lessonId),
      };
    });
  }, []);

  const handleSaveNote = useCallback((lessonId: string, text: string) => {
    setProgress((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [lessonId]: text,
      },
    }));
  }, []);

  const handleUpdateName = useCallback((learnerName: string) => {
    setProgress((prev) => ({ ...prev, learnerName }));
  }, []);

  const handleOpenCourseFromCertificates = useCallback(
    (course: CourseItem) => {
      const next = getFirstUnlockedIncompleteLesson(course, progress);
      handleOpenLesson(course.id, next.id);
    },
    [handleOpenLesson, progress]
  );

  const handleResetProgress = useCallback(() => {
    setProgress({
      ...DEFAULT_GUEST_PROGRESS,
      learnerName: user?.displayName ?? DEFAULT_GUEST_PROGRESS.learnerName,
      completedLessonIds: [],
      readLessonIds: [],
      quizAnswers: {},
      notes: {},
      streakDays: 0,
      lastCourseId: COURSES[0].id,
      lastLessonId: COURSES[0].lessons[0].id,
    });
    setActiveCourseId(COURSES[0].id);
    setActiveLessonId(COURSES[0].lessons[0].id);
  }, [user]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F4F0] text-[#141517]">
      <TopBar
        activeView={activeView}
        user={user}
        onSelectView={setActiveView}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      {syncError && (
        <div
          role="alert"
          className="bg-[#FDF2F2] border-b border-[#F5C6CB] px-4 py-2 text-center text-[12.5px] text-[#991B1B]"
        >
          {syncError}
        </div>
      )}

      {activeView === 'catalog' && (
        <CatalogView
          courses={COURSES}
          progress={progress}
          user={user}
          onOpenLesson={handleOpenLesson}
          onOpenAuth={() => setAuthModalOpen(true)}
        />
      )}

      {activeView === 'lesson' && (
        <LessonWorkspace
          course={activeCourse}
          lessonId={resolvedActiveLesson.id}
          progress={progress}
          isSignedIn={Boolean(user)}
          onBackToCatalog={() => setActiveView('catalog')}
          onSelectLesson={handleSelectLessonInCourse}
          onMarkLessonRead={handleMarkLessonRead}
          onAnswerQuiz={handleAnswerQuiz}
          onResetSectionQuiz={handleResetSectionQuiz}
          onSaveNote={handleSaveNote}
        />
      )}

      {activeView === 'progress' && (
        <ProgressView
          courses={COURSES}
          progress={progress}
          user={user}
          dbStatus={dbStatus}
          onOpenLesson={handleOpenLesson}
          onResetProgress={handleResetProgress}
          onOpenAuth={() => setAuthModalOpen(true)}
        />
      )}

      {activeView === 'certificates' && (
        <CertificatesView
          courses={COURSES}
          progress={progress}
          onUpdateName={handleUpdateName}
          onOpenCourse={handleOpenCourseFromCertificates}
        />
      )}

      <AuthModal
        open={authModalOpen}
        user={user}
        dbStatus={dbStatus}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={handleAuthenticated}
        onSignOut={handleSignOut}
      />

      <footer className="mt-auto border-t border-[#E2E0D9] bg-[#F5F4F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#787B80]">
          <span>Cairn Academy · Interactive IT Learning Portal</span>
          <span>
            {dbStatus ? dbStatus.label : '12 IT courses · Section question sessions'}
          </span>
        </div>
      </footer>
    </div>
  );
}
