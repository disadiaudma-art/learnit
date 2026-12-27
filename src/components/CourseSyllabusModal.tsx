import React, { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, Lock, X } from 'lucide-react';
import {
  computeCourseCompletion,
  computeSectionQuizScore,
  getFirstUnlockedIncompleteLesson,
  isSectionCompletedWithQuiz,
  isSectionUnlocked,
  type CourseItem,
  type LearnerProgress,
} from '../utils/academy';

interface CourseSyllabusModalProps {
  course: CourseItem | null;
  progress: LearnerProgress;
  onClose: () => void;
  onOpenLesson: (courseId: string, lessonId: string) => void;
}

export function CourseSyllabusModal({
  course,
  progress,
  onClose,
  onOpenLesson,
}: CourseSyllabusModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!course) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [course, onClose]);

  if (!course) return null;

  const stats = computeCourseCompletion(course, progress.completedLessonIds);
  const totalMinutes = course.lessons.reduce((sum, l) => sum + l.durationMin, 0);
  const totalQuizCount = course.lessons.reduce((sum, l) => sum + l.quiz.length, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141517]/45 backdrop-blur-[2px] p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="syllabus-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[780px] max-h-[88vh] bg-[#FAF9F6] border border-[#DCD9D0] rounded-lg shadow-xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-[#E2E0D9] flex items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="text-[12px] text-[#585B60] font-mono tabular-nums">
              {course.disciplineLabel} · {course.level} · {totalMinutes} min · {totalQuizCount}{' '}
              questions
            </p>
            <h2
              id="syllabus-modal-title"
              className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] leading-tight text-[#141517]"
            >
              {course.title}
            </h2>
            <p className="text-[13px] text-[#585B60]">
              Instructor: <span className="text-[#141517] font-medium">{course.instructor}</span>{' '}
              — {course.instructorRole}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close syllabus"
            className="shrink-0 p-1.5 rounded-md text-[#585B60] hover:text-[#141517] hover:bg-[#EEEDE6] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {/* Course Overview */}
          <section className="space-y-2.5">
            <h3 className="text-[14px] font-semibold text-[#141517]">Course overview</h3>
            <p className="text-[14.5px] leading-[1.68] text-[#2F3236] max-w-[70ch]">
              {course.overview || course.subtitle}
            </p>
          </section>

          {/* Prerequisites & Tools */}
          {(course.prerequisites || (course.toolsCovered && course.toolsCovered.length > 0)) && (
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#E2E0D9]">
              {course.prerequisites && (
                <div className="space-y-1">
                  <span className="block text-[12px] font-semibold text-[#141517]">
                    Prerequisites
                  </span>
                  <p className="text-[13.5px] leading-relaxed text-[#52555A]">
                    {course.prerequisites}
                  </p>
                </div>
              )}
              {course.toolsCovered && course.toolsCovered.length > 0 && (
                <div className="space-y-1">
                  <span className="block text-[12px] font-semibold text-[#141517]">
                    Topics &amp; tools covered
                  </span>
                  <p className="text-[13.5px] leading-relaxed text-[#52555A]">
                    {course.toolsCovered.join(' · ')}
                  </p>
                </div>
              )}
            </section>
          )}

          {/* Sections Breakdown */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[14px] font-semibold text-[#141517]">
                Detailed syllabus ({course.lessons.length} sections)
              </h3>
              <span className="text-[12px] font-mono tabular-nums text-[#585B60]">
                {stats.completed}/{stats.total} completed · {stats.percent}%
              </span>
            </div>

            <div className="space-y-4">
              {course.lessons.map((lesson, idx) => {
                const unlocked = isSectionUnlocked(course, idx, progress);
                const passed = isSectionCompletedWithQuiz(lesson, progress);
                const qScore = computeSectionQuizScore(lesson, progress.quizAnswers[lesson.id]);
                const subCount = lesson.sections?.length ?? 0;

                return (
                  <article
                    key={lesson.id}
                    className={`border rounded-lg p-5 space-y-3 ${
                      unlocked
                        ? 'bg-white border-[#E2E0D9]'
                        : 'bg-[#F4F3EE] border-[#E6E4DC]'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 text-[11.5px] font-mono tabular-nums text-[#585B60]">
                          {passed && (
                            <CheckCircle2
                              aria-label="Passed"
                              className="w-3.5 h-3.5 text-[#1E4D3B]"
                            />
                          )}
                          {!unlocked && (
                            <Lock
                              aria-label="Locked"
                              className="w-3.5 h-3.5 text-[#8A8D91]"
                            />
                          )}
                          <span>{lesson.moduleTitle}</span>
                          <span aria-hidden="true">·</span>
                          <span>{lesson.durationMin} min read</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            Quiz {qScore.correct}/{qScore.total}
                          </span>
                          {subCount > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{subCount} deep-dive topics</span>
                            </>
                          )}
                        </div>
                        <h4
                          className={`text-[17px] font-semibold leading-snug ${
                            unlocked ? 'text-[#141517]' : 'text-[#5E6166]'
                          }`}
                        >
                          {lesson.title}
                        </h4>
                      </div>

                      {unlocked ? (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenLesson(course.id, lesson.id);
                          }}
                          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium text-[#1E4D3B] bg-[#EDF3F0] hover:bg-[#DCEAE2] rounded-md transition-colors"
                        >
                          Open section
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-[#6C6F75] bg-[#E8E6DF] rounded-md">
                          <Lock className="w-3 h-3" aria-hidden="true" />
                          Complete Section {idx} &amp; quiz
                        </span>
                      )}
                    </div>

                    <p className="text-[13.5px] leading-relaxed text-[#52555A]">{lesson.summary}</p>

                    {lesson.learningObjectives && lesson.learningObjectives.length > 0 && (
                      <div className="pt-2 border-t border-[#F0EEE7] space-y-1.5">
                        <p className="text-[12px] font-semibold text-[#141517]">
                          Learning objectives
                        </p>
                        <ul className="list-disc pl-5 space-y-1 text-[13px] text-[#46494E]">
                          {lesson.learningObjectives.map((obj, i) => (
                            <li key={i}>{obj}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white border-t border-[#E2E0D9] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="text-[13px] font-medium text-[#585B60] hover:text-[#141517]"
          >
            Back to catalog
          </button>
          <button
            type="button"
            onClick={() => {
              const targetLesson = getFirstUnlockedIncompleteLesson(course, progress);
              onClose();
              onOpenLesson(course.id, targetLesson.id);
            }}
            className="px-4 py-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-white bg-[#1E4D3B] hover:bg-[#163A2C] rounded-md transition-colors"
          >
            {stats.completed > 0 ? 'Continue course' : 'Start course'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
