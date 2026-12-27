import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  computeCourseCompletion,
  computeQuizAccuracy,
  getFirstUnlockedIncompleteLesson,
  resolveAccessibleLesson,
  type CourseItem,
  type DifficultyLevel,
  type DisciplineId,
  type LearnerProgress,
} from '../utils/academy';
import type { AuthUser } from '../utils/api';
import { CourseArtwork } from './CourseArtwork';
import { CourseSyllabusModal } from './CourseSyllabusModal';

interface CatalogViewProps {
  courses: CourseItem[];
  progress: LearnerProgress;
  user: AuthUser | null;
  onOpenLesson: (courseId: string, lessonId: string) => void;
  onOpenAuth: () => void;
}

const DISCIPLINE_TABS: ReadonlyArray<{ id: DisciplineId; label: string }> = [
  { id: 'all', label: 'All IT Courses' },
  { id: 'foundations', label: 'Foundations' },
  { id: 'ai-data', label: 'AI & Data' },
  { id: 'web-react', label: 'Web & React' },
  { id: 'security-network', label: 'Security & Networks' },
];

export function CatalogView({
  courses,
  progress,
  user,
  onOpenLesson,
  onOpenAuth,
}: CatalogViewProps) {
  const [discipline, setDiscipline] = useState<DisciplineId>('all');
  const [level, setLevel] = useState<'All' | DifficultyLevel>('All');
  const [query, setQuery] = useState('');
  const [syllabusCourseId, setSyllabusCourseId] = useState<string | null>(null);
  const syllabusCourse = syllabusCourseId
    ? courses.find((c) => c.id === syllabusCourseId) ?? null
    : null;

  const totalLessons = courses.reduce((sum, c) => sum + c.lessons.length, 0);
  const completedCount = progress.completedLessonIds.length;
  const quizStats = useMemo(
    () => computeQuizAccuracy(courses, progress.quizAnswers),
    [courses, progress.quizAnswers]
  );
  const completedCoursesCount = courses.filter(
    (c) => computeCourseCompletion(c, progress.completedLessonIds).percent === 100
  ).length;

  const resumeCourse = courses.find((c) => c.id === progress.lastCourseId) ?? courses[0];
  const resumeLesson = resolveAccessibleLesson(
    resumeCourse,
    progress.lastLessonId,
    progress
  );
  const resumePct = computeCourseCompletion(resumeCourse, progress.completedLessonIds).percent;

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((course) => {
      if (discipline !== 'all' && course.discipline !== discipline) return false;
      if (level !== 'All' && course.level !== level) return false;
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.subtitle.toLowerCase().includes(q) ||
        course.disciplineLabel.toLowerCase().includes(q) ||
        course.lessons.some((l) => l.title.toLowerCase().includes(q))
      );
    });
  }, [courses, discipline, level, query]);

  return (
    <main className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Split Hero: Welcome + Continue Learning Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <p className="text-[13px] text-[#585B60]">
            {user
              ? `Signed in as @${user.username} · Progress synced to your account`
              : '12 IT courses · Section question sessions · MongoDB account sync'}
          </p>
          <h1 className="text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#141517] max-w-[18ch]">
            Master IT fundamentals from AI to cybersecurity.
          </h1>
          <p className="text-[15.5px] leading-relaxed text-[#52555A] max-w-[58ch]">
            Study computing history, computer fundamentals, artificial intelligence, React JS, data science, networking, file management, and databases—each section concludes with an interactive lab or graded question session.
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLesson(resumeCourse.id, resumeLesson.id)}
              className="px-5 py-2.5 inline-flex items-center gap-2 text-[13.5px] font-medium text-white bg-[#1E4D3B] hover:bg-[#163A2C] rounded-md transition-colors"
            >
              {completedCount > 0 ? 'Continue learning' : 'Start learning'}
              <ArrowRight className="w-4 h-4" />
            </button>
            {user ? (
              <a
                href="#course-catalog"
                className="text-[13.5px] font-medium text-[#141517] underline decoration-[#C9C6BC] underline-offset-4 hover:decoration-[#141517]"
              >
                Browse all {courses.length} courses
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="text-[13.5px] font-medium text-[#141517] underline decoration-[#C9C6BC] underline-offset-4 hover:decoration-[#141517]"
              >
                Register free account
              </button>
            )}
          </div>
        </div>

        {/* Continue Learning Featured Card */}
        <article className="lg:col-span-5 bg-white border border-[#E2E0D9] rounded-lg overflow-hidden flex flex-col">
          <div className="aspect-[16/10] bg-[#E8E6DF] overflow-hidden">
            <CourseArtwork course={resumeCourse} />
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-[12px] text-[#585B60] font-mono tabular-nums">
                Up next · {resumeCourse.disciplineLabel} · {resumeLesson.durationMin} min
              </p>
              <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#141517]">
                {resumeLesson.title}
              </h2>
              <p className="text-[13.5px] text-[#585B60] line-clamp-2">{resumeLesson.summary}</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[12px] font-mono tabular-nums text-[#585B60]">
                <span className="truncate pr-2">{resumeCourse.title}</span>
                <span>{resumePct}%</span>
              </div>
              <div className="h-1.5 bg-[#ECEAE2] rounded-full overflow-hidden">
                <div
                  style={{ width: `${resumePct}%` }}
                  className="h-full bg-[#1E4D3B] transition-all duration-300"
                />
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* Full-width Quantitative Learner Summary Row */}
      <section
        aria-label="Learning overview"
        className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#E2E0D9] py-5 gap-y-5"
      >
        <div className="pr-4">
          <span className="block text-[12px] text-[#787B80]">Sections completed</span>
          <span className="mt-1 block text-[26px] font-mono font-medium tabular-nums text-[#141517]">
            {completedCount}/{totalLessons}
          </span>
        </div>
        <div className="lg:pl-6 lg:border-l border-[#E2E0D9] pr-4">
          <span className="block text-[12px] text-[#787B80]">Question accuracy</span>
          <span className="mt-1 block text-[26px] font-mono font-medium tabular-nums text-[#141517]">
            {quizStats.answered > 0 ? `${quizStats.percent}%` : '—'}
          </span>
        </div>
        <div className="lg:pl-6 lg:border-l border-[#E2E0D9] pr-4">
          <span className="block text-[12px] text-[#787B80]">Questions answered</span>
          <span className="mt-1 block text-[26px] font-mono font-medium tabular-nums text-[#141517]">
            {quizStats.answered}/{quizStats.totalQuestions}
          </span>
        </div>
        <div className="lg:pl-6 lg:border-l border-[#E2E0D9]">
          <span className="block text-[12px] text-[#787B80]">Certificates earned</span>
          <span className="mt-1 block text-[26px] font-mono font-medium tabular-nums text-[#141517]">
            {completedCoursesCount}/{courses.length}
          </span>
        </div>
      </section>

      {/* Filterable Course Catalog */}
      <section id="course-catalog" className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter courses by IT track"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#ECEAE2] rounded-md w-fit"
          >
            {DISCIPLINE_TABS.map((tab) => {
              const active = discipline === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDiscipline(tab.id)}
                  className={`px-3 py-1.5 text-[12.5px] font-medium rounded-[5px] whitespace-nowrap transition-colors ${
                    active ? 'bg-white text-[#141517] shadow-xs' : 'text-[#585B60] hover:text-[#141517]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-[240px]">
              <Search className="w-4 h-4 text-[#787B80] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="course-search" className="sr-only">
                Search IT courses
              </label>
              <input
                id="course-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search AI, React, DNS…"
                className="w-full h-9 pl-9 pr-3 text-[13px] bg-white border border-[#DCD9D0] rounded-md text-[#141517] placeholder:text-[#888B90] focus:outline-none focus:border-[#1E4D3B]"
              />
            </div>

            <label className="sr-only" htmlFor="level-filter">
              Filter by difficulty
            </label>
            <select
              id="level-filter"
              value={level}
              onChange={(e) => setLevel(e.target.value as 'All' | DifficultyLevel)}
              className="h-9 px-3 text-[13px] bg-white border border-[#DCD9D0] rounded-md text-[#141517] focus:outline-none focus:border-[#1E4D3B]"
            >
              <option value="All">All levels</option>
              <option value="Foundations">Foundations</option>
              <option value="Intermediate">Intermediate</option>
            </select>
          </div>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="bg-white border border-[#E2E0D9] rounded-lg px-6 py-14 text-center">
            <p className="text-[15px] font-medium text-[#141517]">No matching courses found</p>
            <p className="mt-1 text-[13px] text-[#585B60]">
              Try searching a different IT topic or clearing filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setDiscipline('all');
                setLevel('All');
                setQuery('');
              }}
              className="mt-4 px-4 py-2 text-[13px] font-medium text-white bg-[#141517] rounded-md hover:bg-[#2A2C30]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const stats = computeCourseCompletion(course, progress.completedLessonIds);
              const totalMinutes = course.lessons.reduce((s, l) => s + l.durationMin, 0);
              const totalQuizCount = course.lessons.reduce((s, l) => s + l.quiz.length, 0);
              const nextLesson = getFirstUnlockedIncompleteLesson(course, progress);

              return (
                <article
                  key={course.id}
                  data-testid={`course-card-${course.id}`}
                  className="bg-white border border-[#E2E0D9] rounded-lg overflow-hidden flex flex-col hover:border-[#C9C6BC] transition-colors"
                >
                  <div className="aspect-[16/10] bg-[#E8E6DF] overflow-hidden">
                    <CourseArtwork course={course} />
                  </div>
                  <div className="p-5 flex-1 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[#585B60]">
                      <span>{course.disciplineLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.level}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{totalMinutes} min</span>
                    </div>

                    <h3 className="text-[20px] font-semibold leading-snug tracking-[-0.015em] text-[#141517]">
                      {course.title}
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-[#52555A]">{course.subtitle}</p>

                    <div className="mt-auto pt-4 space-y-3 border-t border-[#F0EEE7]">
                      <div className="flex items-center justify-between text-[12px] text-[#585B60]">
                        <span className="font-mono tabular-nums">{totalQuizCount} quiz questions</span>
                        <span className="font-mono tabular-nums">
                          {stats.completed}/{stats.total} · {stats.percent}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-[#ECEAE2] rounded-full overflow-hidden">
                        <div style={{ width: `${stats.percent}%` }} className="h-full bg-[#1E4D3B]" />
                      </div>
                      <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenLesson(course.id, nextLesson.id)}
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#1E4D3B] hover:text-[#163A2C]"
                        >
                          {stats.percent === 100
                            ? 'Review course'
                            : stats.completed > 0
                              ? 'Continue course'
                              : 'Start course'}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSyllabusCourseId(course.id)}
                          className="text-[13px] font-medium text-[#585B60] hover:text-[#141517] underline decoration-[#C9C6BC] underline-offset-4 hover:decoration-[#141517]"
                        >
                          View syllabus
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <CourseSyllabusModal
        course={syllabusCourse}
        progress={progress}
        onClose={() => setSyllabusCourseId(null)}
        onOpenLesson={onOpenLesson}
      />
    </main>
  );
}
