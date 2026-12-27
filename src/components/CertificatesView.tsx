import React from 'react';
import { Award, Download } from 'lucide-react';
import { computeCourseCompletion, type CourseItem, type LearnerProgress } from '../utils/academy';

interface CertificatesViewProps {
  courses: CourseItem[];
  progress: LearnerProgress;
  onUpdateName: (name: string) => void;
  onOpenCourse: (course: CourseItem) => void;
}

function downloadCertificateSvg(learnerName: string, course: CourseItem) {
  const dateStr = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const refId = `CA-${course.id.toUpperCase()}-${String(new Date().getFullYear())}`;
  const escapeXml = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <rect width="1200" height="800" fill="#F9F8F5"/>
  <rect x="36" y="36" width="1128" height="728" fill="#FFFFFF" stroke="#1E4D3B" stroke-width="2"/>
  <rect x="52" y="52" width="1096" height="696" fill="none" stroke="#E2E0D9" stroke-width="1"/>
  <text x="600" y="160" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#1E4D3B">Cairn Academy</text>
  <text x="600" y="235" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#787B80">CERTIFICATE OF COMPLETION</text>
  <text x="600" y="340" text-anchor="middle" font-family="Georgia, serif" font-size="52" fill="#141517">${escapeXml(learnerName || 'Independent Learner')}</text>
  <line x1="340" y1="368" x2="860" y2="368" stroke="#C9C6BC" stroke-width="1"/>
  <text x="600" y="430" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#585B60">has completed all interactive lessons and assessments in</text>
  <text x="600" y="492" text-anchor="middle" font-family="Georgia, serif" font-size="32" fill="#141517">${escapeXml(course.title)}</text>
  <text x="600" y="540" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#787B80">${escapeXml(course.disciplineLabel)} · Instructed by ${escapeXml(course.instructor)}</text>
  <text x="200" y="670" font-family="monospace" font-size="14" fill="#585B60">${escapeXml(dateStr)}</text>
  <text x="1000" y="670" text-anchor="end" font-family="monospace" font-size="14" fill="#585B60">${escapeXml(refId)}</text>
</svg>`;

  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `cairn-certificate-${course.id}.svg`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function CertificatesView({
  courses,
  progress,
  onUpdateName,
  onOpenCourse,
}: CertificatesViewProps) {
  return (
    <main className="max-w-[1120px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2E0D9] pb-5">
        <div>
          <h1 className="text-[28px] font-semibold tracking-[-0.025em] text-[#141517]">
            Course certificates
          </h1>
          <p className="mt-1 text-[14.5px] text-[#585B60]">
            Complete every lesson in a course to unlock and download a crisp vector certificate.
          </p>
        </div>

        <label className="flex flex-col gap-1 min-w-[240px]">
          <span className="text-[12px] font-medium text-[#585B60]">Name on certificates</span>
          <input
            type="text"
            value={progress.learnerName}
            onChange={(e) => onUpdateName(e.target.value)}
            placeholder="Your full name"
            className="h-9 px-3 text-[13.5px] bg-white border border-[#DCD9D0] rounded-md text-[#141517] focus:outline-none focus:border-[#1E4D3B]"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => {
          const stats = computeCourseCompletion(course, progress.completedLessonIds);
          const unlocked = stats.percent === 100;

          return (
            <article
              key={course.id}
              className={`bg-white border rounded-lg p-6 flex flex-col gap-4 ${
                unlocked ? 'border-[#1E4D3B]' : 'border-[#E2E0D9]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[12px] text-[#787B80]">{course.disciplineLabel}</p>
                  <h2 className="text-[20px] font-semibold text-[#141517] mt-0.5">
                    {course.title}
                  </h2>
                </div>
                <Award
                  className={`w-6 h-6 shrink-0 ${unlocked ? 'text-[#1E4D3B]' : 'text-[#C9C6BC]'}`}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-[12px] font-mono tabular-nums text-[#585B60]">
                  <span>{unlocked ? 'Certificate ready' : `${stats.completed}/${stats.total} lessons complete`}</span>
                  <span>{stats.percent}%</span>
                </div>
                <div className="h-1.5 bg-[#ECEAE2] rounded-full overflow-hidden">
                  <div style={{ width: `${stats.percent}%` }} className="h-full bg-[#1E4D3B]" />
                </div>
              </div>

              <div className="mt-auto pt-2">
                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => downloadCertificateSvg(progress.learnerName, course)}
                    className="px-4 py-2 inline-flex items-center gap-2 text-[13px] font-medium text-white bg-[#1E4D3B] hover:bg-[#163A2C] rounded-md"
                  >
                    <Download className="w-4 h-4" />
                    Download certificate (.svg)
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenCourse(course)}
                    className="px-4 py-2 text-[13px] font-medium text-[#141517] bg-[#F5F4F0] hover:bg-[#E9E7DF] rounded-md"
                  >
                    Finish remaining {stats.total - stats.completed} {stats.total - stats.completed === 1 ? 'lesson' : 'lessons'}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
