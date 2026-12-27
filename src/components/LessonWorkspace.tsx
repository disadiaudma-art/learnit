import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  FileText,
  Lock,
  RotateCcw,
} from 'lucide-react';
import {
  computeCourseCompletion,
  computeSectionQuizScore,
  hasCompletedSectionReading,
  isSectionCompletedWithQuiz,
  isSectionUnlocked,
  type CourseItem,
  type LearnerProgress,
} from '../utils/academy';
import { InteractiveLab } from './InteractiveLabs';

interface LessonWorkspaceProps {
  course: CourseItem;
  lessonId: string;
  progress: LearnerProgress;
  isSignedIn: boolean;
  onBackToCatalog: () => void;
  onSelectLesson: (lessonId: string) => void;
  onMarkLessonRead: (lessonId: string) => void;
  onAnswerQuiz: (lessonId: string, questionId: string, optionIndex: number) => void;
  onResetSectionQuiz: (lessonId: string) => void;
  onSaveNote: (lessonId: string, text: string) => void;
}

type WorkspaceTab = 'learn' | 'quiz' | 'notes';

function renderRichText(text: string): React.ReactNode {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*\n]+\*)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className="px-1 py-0.5 rounded bg-[#EEEDE6] font-mono text-[0.88em] text-[#141517]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong key={idx} className="font-semibold text-[#141517]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length >= 3) {
      return (
        <em key={idx} className="italic text-[#1F2225]">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

export function LessonWorkspace({
  course,
  lessonId,
  progress,
  isSignedIn,
  onBackToCatalog,
  onSelectLesson,
  onMarkLessonRead,
  onAnswerQuiz,
  onResetSectionQuiz,
  onSaveNote,
}: LessonWorkspaceProps) {
  const [rightTab, setRightTab] = useState<WorkspaceTab>('learn');
  const prevLessonRef = useRef(lessonId);

  // Reset cleanly back to the reading passage whenever the active section changes
  useEffect(() => {
    if (prevLessonRef.current !== lessonId) {
      prevLessonRef.current = lessonId;
      setRightTab('learn');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [lessonId]);

  const lessonIndex = Math.max(0, course.lessons.findIndex((l) => l.id === lessonId));
  const lesson = course.lessons[lessonIndex] ?? course.lessons[0];
  const hasRead = hasCompletedSectionReading(lesson.id, progress);
  const sectionQuiz = computeSectionQuizScore(lesson, progress.quizAnswers[lesson.id]);
  const sectionPassed = isSectionCompletedWithQuiz(lesson, progress);
  const completion = computeCourseCompletion(course, progress.completedLessonIds);
  const nextLesson = course.lessons[lessonIndex + 1];
  const nextLessonUnlocked = nextLesson
    ? isSectionUnlocked(course, lessonIndex + 1, progress)
    : false;
  const noteValue = progress.notes[lesson.id] ?? '';

  const jumpLinks: Array<{ href: string; label: string }> = [];
  if (lesson.learningObjectives && lesson.learningObjectives.length > 0) {
    jumpLinks.push({ href: '#sec-objectives', label: 'Objectives' });
  }
  if (lesson.sections && lesson.sections.length > 0) {
    jumpLinks.push({ href: '#sec-deep-dive', label: 'Deep dive' });
  }
  if (lesson.comparisonTable) {
    jumpLinks.push({ href: '#sec-table', label: 'Comparison' });
  }
  if (lesson.labKind) {
    jumpLinks.push({ href: '#sec-lab', label: 'Interactive lab' });
  }
  if (lesson.realWorldExamples && lesson.realWorldExamples.length > 0) {
    jumpLinks.push({ href: '#sec-examples', label: 'Examples' });
  }
  if (lesson.glossary && lesson.glossary.length > 0) {
    jumpLinks.push({ href: '#sec-glossary', label: 'Glossary' });
  }

  const handleFinishReadingAndStartQuiz = () => {
    onMarkLessonRead(lesson.id);
    setRightTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row max-w-[1320px] w-full mx-auto">
      {/* Left Course Syllabus */}
      <aside
        aria-label="Course syllabus"
        className="w-full lg:w-[310px] lg:shrink-0 lg:sticky lg:top-[57px] lg:self-start lg:max-h-[calc(100vh-57px)] lg:overflow-y-auto border-b lg:border-b-0 lg:border-r border-[#E2E0D9] bg-[#F9F8F5] px-5 py-6 space-y-5"
      >
        <button
          type="button"
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#585B60] hover:text-[#141517]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          All IT courses
        </button>

        <div className="space-y-2">
          <p className="text-[11.5px] text-[#787B80]">
            {course.disciplineLabel} · {course.level}
          </p>
          <h2 className="text-[18px] font-semibold leading-snug text-[#141517]">{course.title}</h2>
          <p className="text-[12px] text-[#585B60]">
            {course.instructor} · {course.instructorRole}
          </p>
          <div className="flex items-center justify-between text-[11.5px] font-mono tabular-nums text-[#585B60] pt-2">
            <span>
              {completion.completed}/{completion.total} sections passed
            </span>
            <span>{completion.percent}%</span>
          </div>
          <div className="h-1.5 bg-[#E6E4DC] rounded-full overflow-hidden">
            <div style={{ width: `${completion.percent}%` }} className="h-full bg-[#1E4D3B]" />
          </div>
        </div>

        {(course.overview || course.prerequisites || course.toolsCovered) && (
          <details className="group border border-[#E2E0D9] bg-white rounded-md">
            <summary className="cursor-pointer select-none px-3 py-2 text-[12.5px] font-medium text-[#141517] hover:bg-[#F4F3EE] rounded-md list-none flex items-center justify-between">
              <span>Course overview &amp; prerequisites</span>
              <span
                aria-hidden="true"
                className="font-mono text-[#787B80] text-[13px] group-open:rotate-45 transition-transform"
              >
                +
              </span>
            </summary>
            <div className="px-3 pb-3 pt-1.5 space-y-2.5 border-t border-[#F0EEE7] text-[12.5px] leading-relaxed text-[#52555A]">
              {course.overview && <p>{course.overview}</p>}
              {course.prerequisites && (
                <div>
                  <span className="font-semibold text-[#141517]">Prerequisites: </span>
                  {course.prerequisites}
                </div>
              )}
              {course.toolsCovered && course.toolsCovered.length > 0 && (
                <div>
                  <span className="font-semibold text-[#141517]">Covered: </span>
                  {course.toolsCovered.join(' · ')}
                </div>
              )}
            </div>
          </details>
        )}

        <nav aria-label="Course sections" className="space-y-1.5">
          {course.lessons.map((item, idx) => {
            const unlocked = isSectionUnlocked(course, idx, progress);
            const active = item.id === lesson.id;
            const passed = isSectionCompletedWithQuiz(item, progress);
            const readDone = hasCompletedSectionReading(item.id, progress);
            const qStats = computeSectionQuizScore(item, progress.quizAnswers[item.id]);

            return (
              <button
                key={item.id}
                type="button"
                disabled={!unlocked}
                aria-disabled={!unlocked}
                aria-current={active ? 'step' : undefined}
                onClick={() => {
                  if (unlocked) onSelectLesson(item.id);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-md border flex items-start gap-2.5 transition-colors ${
                  !unlocked
                    ? 'bg-[#F2F1EC] border-transparent text-[#8A8D91] cursor-not-allowed'
                    : active
                      ? 'bg-white border-[#1E4D3B] text-[#141517]'
                      : 'bg-transparent border-transparent hover:bg-[#EEEDE6] text-[#46494E]'
                }`}
              >
                {!unlocked ? (
                  <Lock className="w-4 h-4 text-[#9A9DA2] shrink-0 mt-0.5" aria-hidden="true" />
                ) : passed ? (
                  <CheckCircle2 className="w-4 h-4 text-[#1E4D3B] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <Circle className="w-4 h-4 text-[#A0A3A8] shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span className="min-w-0">
                  <span className="block text-[11px] text-[#787B80]">{item.moduleTitle}</span>
                  <span className="block text-[13px] font-medium leading-snug">{item.title}</span>
                  <span className="block text-[11px] font-mono tabular-nums text-[#787B80] mt-0.5">
                    {!unlocked
                      ? `Pass Section ${idx} & quiz to unlock`
                      : passed
                        ? `Passed · Quiz ${qStats.correct}/${qStats.total}`
                        : readDone
                          ? `Read · Quiz ${qStats.correct}/${qStats.total}`
                          : `${item.durationMin} min read · Quiz ${qStats.total} Qs`}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Workspace: Separated Learn, Quiz & Notes phases */}
      <main className="flex-1 min-w-0 px-5 sm:px-8 lg:px-12 py-8 space-y-8">
        <header className="space-y-4 border-b border-[#E2E0D9] pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[12.5px] text-[#585B60] font-mono tabular-nums">
              {lesson.moduleTitle} · {lesson.durationMin} min read
            </p>
            <div
              role="tablist"
              aria-label="Section steps"
              className="inline-flex p-0.5 bg-[#ECEAE2] rounded-md"
            >
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'learn'}
                onClick={() => setRightTab('learn')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 text-[12px] font-medium rounded-[5px] ${
                  rightTab === 'learn' ? 'bg-white text-[#141517] shadow-xs' : 'text-[#585B60]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                1. Learn
              </button>
              <button
                type="button"
                role="tab"
                disabled={!hasRead}
                aria-disabled={!hasRead}
                aria-selected={rightTab === 'quiz'}
                title={hasRead ? 'Open section quiz' : 'Finish reading the passage first'}
                onClick={() => {
                  if (hasRead) setRightTab('quiz');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1 text-[12px] font-medium rounded-[5px] ${
                  !hasRead
                    ? 'text-[#9A9DA2] cursor-not-allowed'
                    : rightTab === 'quiz'
                      ? 'bg-white text-[#141517] shadow-xs'
                      : 'text-[#585B60] hover:text-[#141517]'
                }`}
              >
                {!hasRead && <Lock className="w-3 h-3" aria-hidden="true" />}
                2. Quiz ({sectionQuiz.correct}/{sectionQuiz.total})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'notes'}
                onClick={() => setRightTab('notes')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 text-[12px] font-medium rounded-[5px] ${
                  rightTab === 'notes' ? 'bg-white text-[#141517] shadow-xs' : 'text-[#585B60]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Notes
              </button>
            </div>
          </div>

          <h1 className="text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tracking-[-0.025em] leading-[1.12] text-[#141517]">
            {lesson.title}
          </h1>
          <p className="text-[16px] leading-relaxed text-[#52555A] max-w-[70ch]">{lesson.summary}</p>

          {/* Compact Step Status Strip */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#585B60] pt-1">
            <span className={hasRead ? 'text-[#1E4D3B] font-medium' : 'text-[#141517] font-medium'}>
              {hasRead ? 'Step 1 complete · Passage read' : 'Step 1 · Read passage completely'}
            </span>
            <span aria-hidden="true" className="text-[#C9C6BC]">→</span>
            <span
              className={
                sectionPassed
                  ? 'text-[#1E4D3B] font-medium'
                  : hasRead
                    ? 'text-[#141517] font-medium'
                    : 'text-[#8A8D91]'
              }
            >
              {sectionPassed
                ? `Step 2 passed · ${sectionQuiz.correct}/${sectionQuiz.total} correct`
                : `Step 2 · Pass all ${sectionQuiz.total} quiz questions`}
            </span>
            {nextLesson && (
              <>
                <span aria-hidden="true" className="text-[#C9C6BC]">→</span>
                <span className={nextLessonUnlocked ? 'text-[#1E4D3B] font-medium' : 'text-[#8A8D91]'}>
                  {nextLessonUnlocked
                    ? `Section ${lessonIndex + 2} unlocked`
                    : `Unlocks Section ${lessonIndex + 2}`}
                </span>
              </>
            )}
          </div>

          {rightTab === 'learn' && jumpLinks.length > 0 && (
            <nav
              aria-label="On this page"
              className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-[#585B60]"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#8A8D91]">
                Jump to:
              </span>
              {jumpLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-medium text-[#1E4D3B] hover:text-[#163A2C] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}
        </header>

        {rightTab === 'notes' ? (
          <section className="bg-white border border-[#E2E0D9] rounded-lg p-6 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label htmlFor="lesson-notes" className="text-[15px] font-semibold text-[#141517]">
                Personal notes for this section
              </label>
              <span className="text-[11.5px] font-mono text-[#787B80]">
                {isSignedIn ? 'Synced to your account' : 'Saved on this device'}
              </span>
            </div>
            <textarea
              id="lesson-notes"
              rows={12}
              value={noteValue}
              onChange={(e) => onSaveNote(lesson.id, e.target.value)}
              placeholder="Write key definitions, commands, or questions to review later..."
              className="w-full p-4 text-[14px] leading-relaxed bg-[#F9F8F5] border border-[#E2E0D9] rounded-md text-[#141517] placeholder:text-[#888B90] focus:outline-none focus:bg-white focus:border-[#1E4D3B]"
            />
          </section>
        ) : rightTab === 'quiz' ? (
          /* Dedicated Step 2: Quiz ONLY (separated from reading passage) */
          <section
            id="sec-quiz"
            aria-label="Section question session"
            className="bg-white border border-[#E2E0D9] rounded-lg p-5 sm:p-7 space-y-6 max-w-[920px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEECE5] pb-4">
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => setRightTab('learn')}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#585B60] hover:text-[#141517] mb-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Review passage
                </button>
                <h2 className="text-[22px] font-semibold text-[#141517]">
                  Section Question Session
                </h2>
                <p className="text-[13.5px] text-[#585B60]">
                  Answer all {lesson.quiz.length} questions correctly to confirm your understanding
                  of {lesson.moduleTitle}
                  {nextLesson ? ` and unlock Section ${lessonIndex + 2}.` : '.'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  data-testid="section-quiz-score"
                  className="font-mono text-[13px] font-medium tabular-nums text-[#141517]"
                >
                  Score: {sectionQuiz.correct}/{sectionQuiz.total}
                </span>
                {sectionQuiz.answered > 0 && (
                  <button
                    type="button"
                    onClick={() => onResetSectionQuiz(lesson.id)}
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#585B60] hover:text-[#141517]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Retry quiz
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-6">
              {lesson.quiz.map((q, qIdx) => {
                const picked = progress.quizAnswers[lesson.id]?.[q.id];
                const hasAnswered = typeof picked === 'number';
                const isCorrect = picked === q.correctIndex;

                return (
                  <div key={q.id} className="space-y-2.5">
                    <p className="text-[15px] font-medium text-[#141517] leading-snug">
                      {qIdx + 1}. {renderRichText(q.prompt)}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, oIdx) => {
                        const selected = picked === oIdx;
                        const correctChoice = oIdx === q.correctIndex;
                        let stateStyle =
                          'border-[#DCD9D0] bg-[#FAF9F6] text-[#141517] hover:border-[#1E4D3B]';
                        if (hasAnswered && selected && isCorrect) {
                          stateStyle =
                            'border-[#1E4D3B] bg-[#EDF3F0] text-[#163A2C] font-medium';
                        } else if (hasAnswered && selected && !isCorrect) {
                          stateStyle =
                            'border-[#B91C1C] bg-[#FDF2F2] text-[#7F1D1D] font-medium';
                        } else if (hasAnswered && !isCorrect && correctChoice) {
                          stateStyle = 'border-[#1E4D3B]/60 bg-[#EDF3F0]/60 text-[#163A2C]';
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => onAnswerQuiz(lesson.id, q.id, oIdx)}
                            className={`text-left px-4 py-3 text-[13.5px] rounded-md border transition-colors ${stateStyle}`}
                          >
                            {renderRichText(opt)}
                          </button>
                        );
                      })}
                    </div>
                    {hasAnswered && (
                      <p
                        role="status"
                        className={`text-[13px] leading-relaxed ${
                          isCorrect ? 'text-[#1E4D3B]' : 'text-[#991B1B]'
                        }`}
                      >
                        <strong>{isCorrect ? 'Correct:' : 'Not quite:'}</strong>{' '}
                        {renderRichText(q.explanation)}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {sectionQuiz.answered === sectionQuiz.total && (
              <div
                className={`p-4 rounded-md border flex flex-wrap items-center justify-between gap-3 ${
                  sectionPassed
                    ? 'bg-[#EDF3F0] border-[#1E4D3B]/40 text-[#163A2C]'
                    : 'bg-[#FDF2F2] border-[#B91C1C]/30 text-[#7F1D1D]'
                }`}
              >
                <div className="space-y-0.5 text-[13.5px]">
                  <p className="font-semibold">
                    {sectionPassed
                      ? nextLesson
                        ? `Section ${lessonIndex + 1} complete — Section ${lessonIndex + 2} is now unlocked.`
                        : `Course complete — all ${course.lessons.length} sections passed.`
                      : `You answered ${sectionQuiz.correct} of ${sectionQuiz.total} correctly.`}
                  </p>
                  <p className="text-[12.5px] opacity-90">
                    {sectionPassed
                      ? nextLesson
                        ? 'Great work mastering these fundamentals. Proceed whenever you are ready.'
                        : 'Your course certificate is now ready in the Certificates tab.'
                      : 'Review the explanations above or re-read the passage, then retry to pass all questions and unlock the next section.'}
                  </p>
                </div>

                {sectionPassed && nextLesson ? (
                  <button
                    type="button"
                    onClick={() => onSelectLesson(nextLesson.id)}
                    className="px-4 py-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-white bg-[#1E4D3B] hover:bg-[#163A2C] rounded-md transition-colors"
                  >
                    Enter Section {lessonIndex + 2}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : !sectionPassed ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setRightTab('learn')}
                      className="px-3.5 py-2 text-[12.5px] font-medium text-[#141517] bg-white border border-[#DCD9D0] hover:border-[#141517] rounded-md"
                    >
                      Review passage
                    </button>
                    <button
                      type="button"
                      onClick={() => onResetSectionQuiz(lesson.id)}
                      className="px-3.5 py-2 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-white bg-[#991B1B] hover:bg-[#7F1D1D] rounded-md"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Retry quiz
                    </button>
                  </div>
                ) : null}
              </div>
            )}
          </section>
        ) : (
          /* Dedicated Step 1: Reading & Interactive Lab ONLY (no quiz mixed in) */
          <>
            <article className="space-y-8 max-w-[72ch] text-[15.5px] leading-[1.72] text-[#26282B]">
              {/* Learning Objectives */}
              {lesson.learningObjectives && lesson.learningObjectives.length > 0 && (
                <section
                  id="sec-objectives"
                  className="scroll-mt-20 bg-[#F9F8F5] border border-[#E2E0D9] rounded-lg p-5 space-y-2.5"
                >
                  <h2 className="text-[14px] font-semibold text-[#141517]">
                    What you will learn in this section
                  </h2>
                  <ul className="space-y-1.5 text-[14.5px] text-[#3F4247]">
                    {lesson.learningObjectives.map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-[12px] text-[#1E4D3B] mt-1 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{renderRichText(obj)}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Introductory Paragraphs */}
              <div className="space-y-4">
                {lesson.paragraphs.map((p, idx) => (
                  <p key={idx}>{renderRichText(p)}</p>
                ))}
              </div>

              {lesson.formula && (
                <div className="px-5 py-4 bg-[#F9F8F5] border border-[#E2E0D9] rounded-md font-mono text-[13.5px] text-[#141517] overflow-x-auto">
                  {lesson.formula}
                </div>
              )}

              {lesson.codeSnippet && (
                <pre className="px-5 py-4 bg-[#1A1D1B] text-[#DCE6E1] rounded-md font-mono text-[13px] leading-relaxed overflow-x-auto">
                  <code>{lesson.codeSnippet}</code>
                </pre>
              )}

              {/* Extended Subsections */}
              {lesson.sections && lesson.sections.length > 0 && (
                <div id="sec-deep-dive" className="scroll-mt-20 space-y-8 pt-2">
                  {lesson.sections.map((sub, sIdx) => (
                    <section
                      key={sIdx}
                      className="space-y-4 border-t border-[#E6E4DC] pt-6 first:border-t-0 first:pt-0"
                    >
                      <h2 className="text-[22px] font-semibold tracking-[-0.015em] leading-snug text-[#141517]">
                        {sub.heading}
                      </h2>
                      <div className="space-y-3.5">
                        {sub.body.map((para, pIdx) => (
                          <p key={pIdx}>{renderRichText(para)}</p>
                        ))}
                      </div>

                      {sub.code && (
                        <figure className="my-4 rounded-md overflow-hidden border border-[#2C312E] bg-[#1A1D1B]">
                          <figcaption className="px-4 py-2 bg-[#232725] border-b border-[#2C312E] text-[11.5px] font-mono text-[#B7C4BD]">
                            {sub.code.label}
                          </figcaption>
                          <pre className="px-4 py-3.5 text-[#DCE6E1] font-mono text-[12.8px] leading-relaxed overflow-x-auto">
                            <code>{sub.code.snippet}</code>
                          </pre>
                        </figure>
                      )}

                      {sub.noteTitle && sub.noteText && (
                        <aside className="bg-[#F9F8F5] border border-[#DCD9D0] rounded-md p-4 space-y-1">
                          <p className="text-[12.5px] font-semibold text-[#1E4D3B]">
                            {sub.noteTitle}
                          </p>
                          <p className="text-[14px] leading-relaxed text-[#3F4247]">
                            {renderRichText(sub.noteText)}
                          </p>
                        </aside>
                      )}
                    </section>
                  ))}
                </div>
              )}
            </article>

            {/* Comparison Table */}
            {lesson.comparisonTable && (
              <section id="sec-table" className="scroll-mt-20 space-y-2.5 max-w-[920px]">
                <div className="bg-white border border-[#E2E0D9] rounded-lg overflow-hidden">
                  <div className="px-5 py-3.5 bg-[#F9F8F5] border-b border-[#E2E0D9]">
                    <h2 className="text-[15px] font-semibold text-[#141517]">
                      {lesson.comparisonTable.caption}
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-[13.5px]">
                      <caption className="sr-only">{lesson.comparisonTable.caption}</caption>
                      <thead>
                        <tr className="border-b border-[#E2E0D9] bg-[#FAF9F6]">
                          {lesson.comparisonTable.headers.map((head, hIdx) => (
                            <th
                              key={hIdx}
                              scope="col"
                              className="px-4 py-2.5 font-semibold text-[#141517] whitespace-nowrap"
                            >
                              {head}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EEECE5]">
                        {lesson.comparisonTable.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="align-top hover:bg-[#FAF9F6]">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 leading-relaxed ${
                                  cIdx === 0
                                    ? 'font-medium text-[#141517] whitespace-nowrap'
                                    : 'text-[#3F4247]'
                                }`}
                              >
                                {renderRichText(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}

            {/* Interactive Lab */}
            {lesson.labKind && (
              <div id="sec-lab" className="scroll-mt-20">
                <InteractiveLab kind={lesson.labKind} />
              </div>
            )}

            {/* Real-World Applications */}
            {lesson.realWorldExamples && lesson.realWorldExamples.length > 0 && (
              <section id="sec-examples" className="scroll-mt-20 space-y-4 max-w-[920px]">
                <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#141517]">
                  Real-world applications
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {lesson.realWorldExamples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-[#E2E0D9] rounded-lg p-5 space-y-1.5"
                    >
                      <h3 className="text-[15px] font-semibold text-[#141517]">{ex.title}</h3>
                      <p className="text-[13.5px] leading-relaxed text-[#46494E]">
                        {renderRichText(ex.description)}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Key Terms Glossary */}
            {lesson.glossary && lesson.glossary.length > 0 && (
              <section
                id="sec-glossary"
                className="scroll-mt-20 bg-[#F9F8F5] border border-[#E2E0D9] rounded-lg p-5 sm:p-6 space-y-4 max-w-[920px]"
              >
                <h2 className="text-[18px] font-semibold text-[#141517]">Key terms glossary</h2>
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  {lesson.glossary.map((entry, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <dt className="text-[13.5px] font-semibold text-[#141517]">{entry.term}</dt>
                      <dd className="text-[13.5px] leading-relaxed text-[#4A4D52]">
                        {renderRichText(entry.definition)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* Key Takeaways */}
            <section className="max-w-[72ch] border-t border-[#E2E0D9] pt-6 space-y-2.5">
              <h2 className="text-[17px] font-semibold text-[#141517]">Key takeaways</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[14.5px] leading-relaxed text-[#3F4247]">
                {lesson.keyTakeaways.map((item, idx) => (
                  <li key={idx}>{renderRichText(item)}</li>
                ))}
              </ul>
            </section>

            {/* Clear Transition Card: Finish Reading -> Take Quiz */}
            <section className="max-w-[920px] bg-white border border-[#E2E0D9] rounded-lg p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-[17px] font-semibold text-[#141517]">
                  {hasRead ? 'Ready to check your understanding?' : 'Finished reading this passage?'}
                </h2>
                <p className="text-[13.5px] text-[#585B60]">
                  {sectionPassed
                    ? `You have passed all ${sectionQuiz.total} quiz questions for this section.`
                    : `Complete the ${lesson.quiz.length}-question check after reading to verify these fundamentals${
                        nextLesson ? ` and unlock Section ${lessonIndex + 2}.` : '.'
                      }`}
                </p>
              </div>
              <button
                type="button"
                onClick={handleFinishReadingAndStartQuiz}
                className="shrink-0 px-5 py-2.5 inline-flex items-center justify-center gap-2 text-[13.5px] font-medium text-white bg-[#1E4D3B] hover:bg-[#163A2C] rounded-md transition-colors whitespace-nowrap"
              >
                {hasRead
                  ? sectionPassed
                    ? 'View Quiz Results'
                    : 'Continue to Quiz'
                  : 'I finished reading — Start Quiz'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </section>
          </>
        )}

        {/* Footer Next Section Gate */}
        <footer className="pt-5 border-t border-[#E2E0D9] flex flex-wrap items-center justify-between gap-3 max-w-[920px]">
          <div className="text-[13px] text-[#585B60]">
            {sectionPassed ? (
              <span className="inline-flex items-center gap-1.5 text-[#1E4D3B] font-medium">
                <CheckCircle2 className="w-4 h-4" />
                Section passed ({sectionQuiz.correct}/{sectionQuiz.total})
              </span>
            ) : hasRead ? (
              <span>Pass the section quiz ({sectionQuiz.correct}/{sectionQuiz.total}) to complete this section.</span>
            ) : (
              <span>Step 1 of 2: Read the passage carefully before taking the quiz.</span>
            )}
          </div>

          {nextLesson && (
            <button
              type="button"
              disabled={!nextLessonUnlocked}
              aria-disabled={!nextLessonUnlocked}
              onClick={() => {
                if (nextLessonUnlocked) onSelectLesson(nextLesson.id);
              }}
              className={`px-4 py-2.5 inline-flex items-center gap-2 text-[13.5px] font-medium rounded-md border transition-colors ${
                nextLessonUnlocked
                  ? 'text-[#141517] bg-white border-[#DCD9D0] hover:border-[#141517]'
                  : 'text-[#8A8D91] bg-[#F2F1EC] border-[#E2E0D9] cursor-not-allowed'
              }`}
            >
              {!nextLessonUnlocked && <Lock className="w-3.5 h-3.5" aria-hidden="true" />}
              {nextLessonUnlocked
                ? `Next: ${nextLesson.title}`
                : `Section ${lessonIndex + 2} locked`}
              {nextLessonUnlocked && <ArrowRight className="w-4 h-4" />}
            </button>
          )}
        </footer>
      </main>
    </div>
  );
}
