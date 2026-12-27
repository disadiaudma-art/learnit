import React, { useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import {
  buildNotesMarkdown,
  computeCourseCompletion,
  computeQuizAccuracy,
  computeSectionQuizScore,
  getFirstUnlockedIncompleteLesson,
  isSectionCompletedWithQuiz,
  isSectionUnlocked,
  type CourseItem,
  type LearnerProgress,
} from '../utils/academy';
import type { AuthUser, DatabaseStatus } from '../utils/api';

interface ProgressViewProps {
  courses: CourseItem[];
  progress: LearnerProgress;
  user: AuthUser | null;
  dbStatus: DatabaseStatus | null;
  onOpenLesson: (courseId: string, lessonId: string) => void;
  onResetProgress: () => void;
  onOpenAuth: () => void;
}

export function ProgressView({
  courses,
  progress,
  user,
  dbStatus,
  onOpenLesson,
  onResetProgress,
  onOpenAuth,
}: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const quiz = computeQuizAccuracy(courses, progress.quizAnswers);

  const noteEntries = courses.flatMap((course) =>
    course.lessons
      .filter((lesson) => (progress.notes[lesson.id] || '').trim().length > 0)
      .map((lesson) => ({
        courseId: course.id,
        courseTitle: course.title,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        text: progress.notes[lesson.id].trim(),
      }))
  );

  const handleDownloadNotes = () => {
    const markdown = buildNotesMarkdown(courses, progress.notes);
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cairn-it-notes.md';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <main className="max-w-[1120px] mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2E0D9] pb-5">
        <div>
          <h1 className="text-[28px] font-semibold tracking-[-0.025em] text-[#141517]">
            My learning progress
          </h1>
          <p className="mt-1 text-[14.5px] text-[#585B60]">
            {user
              ? `Synced for @${user.username} (${dbStatus?.label ?? 'account storage'}).`
              : 'Track mastery across all 12 IT courses. Sign in to save progress to the database.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {!user && (
            <button
              type="button"
              onClick={onOpenAuth}
              className="h-9 px-3.5 text-[12.5px] font-medium text-[#1E4D3B] bg-[#EDF3F0] border border-[#1E4D3B]/40 hover:border-[#1E4D3B] rounded-md"
            >
              Sign in / Register
            </button>
          )}
          <button
            type="button"
            onClick={handleDownloadNotes}
            className="h-9 px-3.5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-white bg-[#1E4D3B] hover:bg-[#163A2C] rounded-md"
          >
            <Download className="w-3.5 h-3.5" />
            Export Notes (.md)
          </button>
          {confirmReset ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="h-9 px-3 text-[12.5px] font-medium text-white bg-[#B91C1C] rounded-md"
              >
                Confirm reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="h-9 px-2.5 text-[12.5px] text-[#585B60] hover:text-[#141517]"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="h-9 px-3 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#585B60] bg-white border border-[#DCD9D0] hover:border-[#141517] rounded-md"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Course-by-course Mastery & Section Question Scores */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-[20px] font-semibold text-[#141517]">Course progress &amp; quiz scores</h2>
          <span className="text-[12.5px] font-mono tabular-nums text-[#585B60]">
            Overall quiz accuracy: {quiz.correct}/{quiz.answered} ({quiz.percent}%)
          </span>
        </div>

        <div className="bg-white border border-[#E2E0D9] rounded-lg divide-y divide-[#EEECE5]">
          {courses.map((course) => {
            const stats = computeCourseCompletion(course, progress.completedLessonIds);
            const targetLesson = getFirstUnlockedIncompleteLesson(course, progress);
            const sectionScores = course.lessons.map((l, idx) => ({
              title: l.moduleTitle,
              unlocked: isSectionUnlocked(course, idx, progress),
              passed: isSectionCompletedWithQuiz(l, progress),
              score: computeSectionQuizScore(l, progress.quizAnswers[l.id]),
            }));

            return (
              <div
                key={course.id}
                className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="text-[16px] font-semibold text-[#141517]">{course.title}</h3>
                    <span className="text-[12px] text-[#787B80]">{course.disciplineLabel}</span>
                  </div>
                  <div className="flex items-center gap-3 max-w-[460px]">
                    <div className="flex-1 h-1.5 bg-[#ECEAE2] rounded-full overflow-hidden">
                      <div style={{ width: `${stats.percent}%` }} className="h-full bg-[#1E4D3B]" />
                    </div>
                    <span className="font-mono text-[12px] tabular-nums text-[#585B60] shrink-0">
                      {stats.completed}/{stats.total} · {stats.percent}%
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] font-mono tabular-nums text-[#787B80]">
                    {sectionScores.map((s) => (
                      <span
                        key={s.title}
                        className={s.passed ? 'text-[#1E4D3B]' : !s.unlocked ? 'text-[#9A9DA2]' : ''}
                      >
                        {s.title}:{' '}
                        {!s.unlocked
                          ? 'Locked'
                          : s.passed
                            ? `Passed (${s.score.correct}/${s.score.total})`
                            : `${s.score.correct}/${s.score.total}`}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLesson(course.id, targetLesson.id)}
                  className="text-[13px] font-medium text-[#1E4D3B] hover:text-[#163A2C] whitespace-nowrap shrink-0 self-start lg:self-center"
                >
                  Open course
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Study Notes Archive */}
      <section className="space-y-4">
        <h2 className="text-[20px] font-semibold text-[#141517]">
          Saved study notes ({noteEntries.length})
        </h2>
        {noteEntries.length === 0 ? (
          <div className="bg-white border border-[#E2E0D9] rounded-lg px-6 py-12 text-center text-[13.5px] text-[#585B60]">
            Notes you write inside any course section will appear here automatically.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {noteEntries.map((entry) => (
              <article
                key={entry.lessonId}
                className="bg-white border border-[#E2E0D9] rounded-lg p-5 flex flex-col gap-2"
              >
                <p className="text-[11.5px] text-[#787B80]">{entry.courseTitle}</p>
                <h3 className="text-[16px] font-semibold text-[#141517]">{entry.lessonTitle}</h3>
                <p className="text-[13.5px] leading-relaxed text-[#46494E] whitespace-pre-wrap">
                  {entry.text}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenLesson(entry.courseId, entry.lessonId)}
                  className="mt-auto pt-2 text-left text-[12.5px] font-medium text-[#1E4D3B] hover:text-[#163A2C]"
                >
                  Open section
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
