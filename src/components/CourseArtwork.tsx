import React, { useState } from 'react';
import type { CourseItem } from '../utils/academy';

interface CourseArtworkProps {
  course: CourseItem;
  className?: string;
}

function FileSystemsPlate() {
  return (
    <svg
      viewBox="0 0 640 400"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Architectural diagram of a hierarchical file directory tree"
    >
      <rect width="640" height="400" fill="#ECEAE2" />
      <g stroke="#D5D2C8" strokeWidth="1">
        <line x1="0" y1="80" x2="640" y2="80" />
        <line x1="0" y1="160" x2="640" y2="160" />
        <line x1="0" y1="240" x2="640" y2="240" />
        <line x1="0" y1="320" x2="640" y2="320" />
        <line x1="160" y1="0" x2="160" y2="400" />
        <line x1="320" y1="0" x2="320" y2="400" />
        <line x1="480" y1="0" x2="480" y2="400" />
      </g>
      {/* Tree lines */}
      <g stroke="#585B60" strokeWidth="2.5" fill="none">
        <path d="M 110 120 H 200 V 270" />
        <line x1="200" y1="120" x2="290" y2="120" />
        <line x1="200" y1="195" x2="290" y2="195" />
        <line x1="200" y1="270" x2="290" y2="270" />
        <path d="M 410 195 H 455 V 300" />
        <line x1="455" y1="195" x2="495" y2="195" />
        <line x1="455" y1="250" x2="495" y2="250" />
        <line x1="455" y1="300" x2="495" y2="300" />
      </g>
      {/* Root folder */}
      <rect x="64" y="96" width="90" height="48" rx="6" fill="#1E4D3B" />
      <rect x="64" y="88" width="38" height="12" rx="3" fill="#1E4D3B" />
      <text x="109" y="126" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="14">/</text>
      {/* Level 1 */}
      <rect x="290" y="96" width="120" height="48" rx="6" fill="#FFFFFF" stroke="#C9C6BC" strokeWidth="1.5" />
      <rect x="304" y="114" width="60" height="6" rx="3" fill="#C9C6BC" />
      <rect x="304" y="125" width="40" height="5" rx="2.5" fill="#E2E0D9" />
      <rect x="290" y="171" width="120" height="48" rx="6" fill="#FFFFFF" stroke="#1E4D3B" strokeWidth="2" />
      <rect x="304" y="189" width="68" height="6" rx="3" fill="#1E4D3B" />
      <rect x="304" y="200" width="46" height="5" rx="2.5" fill="#DCE6E1" />
      <rect x="290" y="246" width="120" height="48" rx="6" fill="#FFFFFF" stroke="#C9C6BC" strokeWidth="1.5" />
      <rect x="304" y="264" width="54" height="6" rx="3" fill="#C9C6BC" />
      <rect x="304" y="275" width="70" height="5" rx="2.5" fill="#E2E0D9" />
      {/* Leaf files */}
      <rect x="495" y="179" width="84" height="32" rx="5" fill="#9A6518" />
      <rect x="495" y="234" width="84" height="32" rx="5" fill="#FFFFFF" stroke="#C9C6BC" strokeWidth="1.5" />
      <rect x="495" y="284" width="84" height="32" rx="5" fill="#FFFFFF" stroke="#C9C6BC" strokeWidth="1.5" />
      <text x="537" y="199" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="11">755</text>
      <text x="537" y="254" textAnchor="middle" fill="#585B60" fontFamily="JetBrains Mono, monospace" fontSize="11">644</text>
      <text x="537" y="304" textAnchor="middle" fill="#585B60" fontFamily="JetBrains Mono, monospace" fontSize="11">600</text>
    </svg>
  );
}

function WebDevPlate() {
  return (
    <svg
      viewBox="0 0 640 400"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Architectural browser wireframe representing modern web development"
    >
      <rect width="640" height="400" fill="#E8E6DF" />
      <rect x="76" y="54" width="488" height="292" rx="10" fill="#FFFFFF" stroke="#C9C6BC" strokeWidth="1.5" />
      <line x1="76" y1="98" x2="564" y2="98" stroke="#E2E0D9" strokeWidth="1.5" />
      <circle cx="104" cy="76" r="5" fill="#C9C6BC" />
      <circle cx="122" cy="76" r="5" fill="#C9C6BC" />
      <circle cx="140" cy="76" r="5" fill="#C9C6BC" />
      <rect x="172" y="67" width="220" height="18" rx="4" fill="#F5F4F0" />
      {/* Hero layout block */}
      <rect x="108" y="128" width="206" height="186" rx="6" fill="#F9F8F5" stroke="#E2E0D9" strokeWidth="1" />
      <rect x="128" y="152" width="116" height="12" rx="3" fill="#141517" />
      <rect x="128" y="176" width="160" height="7" rx="3" fill="#C9C6BC" />
      <rect x="128" y="191" width="142" height="7" rx="3" fill="#DCD9D0" />
      <rect x="128" y="206" width="120" height="7" rx="3" fill="#DCD9D0" />
      <rect x="128" y="236" width="88" height="28" rx="5" fill="#1E4D3B" />
      {/* Code panel */}
      <rect x="336" y="128" width="196" height="186" rx="6" fill="#1A1D1B" />
      <text x="356" y="164" fill="#89B4A1" fontFamily="JetBrains Mono, monospace" fontSize="13">&lt;main&gt;</text>
      <text x="372" y="192" fill="#E6E4DC" fontFamily="JetBrains Mono, monospace" fontSize="13">&lt;section /&gt;</text>
      <text x="372" y="220" fill="#D8A756" fontFamily="JetBrains Mono, monospace" fontSize="13">fetch(api)</text>
      <text x="372" y="248" fill="#B5BCB7" fontFamily="JetBrains Mono, monospace" fontSize="13">.then(json)</text>
      <text x="356" y="276" fill="#89B4A1" fontFamily="JetBrains Mono, monospace" fontSize="13">&lt;/main&gt;</text>
    </svg>
  );
}

export function CourseArtwork({ course, className = '' }: CourseArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (course.coverPlate === 'file-systems') {
    return <FileSystemsPlate />;
  }
  if (course.coverPlate === 'web-dev') {
    return <WebDevPlate />;
  }
  if (!course.coverUrl || imgFailed) {
    return (
      <div className="w-full h-full bg-[#ECEAE2] flex items-center justify-center p-6 text-center">
        <div>
          <p className="text-[11px] font-mono text-[#787B80]">{course.disciplineLabel}</p>
          <p
            className="mt-1 text-[18px] font-semibold text-[#141517]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {course.title}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={course.coverUrl}
      alt={`${course.title} course artwork`}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={className || 'w-full h-full object-cover'}
    />
  );
}
