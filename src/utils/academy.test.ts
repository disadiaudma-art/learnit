import test from 'node:test';
import assert from 'node:assert/strict';
import {
  bitsToSigned,
  bitsToUnsigned,
  computeChmod,
  computeCourseCompletion,
  computeQuizAccuracy,
  computeSectionQuizScore,
  contrastRatio,
  estimatePasswordEntropy,
  evaluateWcag,
  formatHexByte,
  generateSortFrames,
  getFirstUnlockedIncompleteLesson,
  hasCompletedSectionReading,
  isSectionCompletedWithQuiz,
  isSectionUnlocked,
  printableAsciiLabel,
  resolveAccessibleLesson,
  theoreticalTwoDiceProbability,
} from './academy';

test('binary math converts unsigned, signed, hex, and ASCII accurately', () => {
  assert.equal(bitsToUnsigned([0, 1, 0, 0, 0, 0, 0, 1]), 65);
  assert.equal(formatHexByte(65), '0x41');
  assert.equal(printableAsciiLabel(65), 'A');
  assert.equal(bitsToSigned([1, 1, 1, 1, 1, 1, 1, 1]), -1);
  assert.equal(bitsToSigned([1, 0, 0, 0, 0, 0, 0, 0]), -128);
});

test('sorting algorithm stepper produces a correctly sorted final state', () => {
  const sample = [38, 12, 47, 5, 29];
  for (const algo of ['bubble', 'selection', 'insertion'] as const) {
    const frames = generateSortFrames(sample, algo);
    assert.ok(frames.length >= 2);
    assert.deepEqual(frames[frames.length - 1].array, [5, 12, 29, 38, 47]);
  }
});

test('WCAG contrast calculation matches black-on-white and AAA/AA grades', () => {
  assert.equal(contrastRatio('#000000', '#FFFFFF'), 21);
  assert.equal(contrastRatio('#FFFFFF', '#FFFFFF'), 1);
  assert.equal(evaluateWcag(21).grade, 'AAA');
  assert.equal(evaluateWcag(5.1).grade, 'AA');
  assert.equal(evaluateWcag(3.4).grade, 'AA Large');
  assert.equal(evaluateWcag(2.2).grade, 'Fail');
});

test('computeChmod returns exact octal and symbolic permissions', () => {
  const res = computeChmod({
    isDirectory: true,
    owner: { read: true, write: true, execute: true },
    group: { read: true, write: false, execute: true },
    other: { read: true, write: false, execute: true },
  });
  assert.equal(res.octal, '755');
  assert.equal(res.symbolic, 'drwxr-xr-x');
  assert.equal(res.command, 'chmod 755 projects/');
});

test('estimatePasswordEntropy distinguishes weak and strong passwords', () => {
  const weak = estimatePasswordEntropy('abc');
  const strong = estimatePasswordEntropy('Cairn!2026#SecureNet');
  assert.equal(weak.strength, 'Weak');
  assert.ok(strong.bits > weak.bits);
  assert.equal(strong.strength, 'Very strong');
});

test('probability, section quiz score, completion, and overall quiz accuracy helpers work', () => {
  assert.equal(Math.round(theoreticalTwoDiceProbability(7) * 36), 6);
  assert.equal(theoreticalTwoDiceProbability(13), 0);

  const mockCourse = {
    id: 'c1',
    discipline: 'ai-data' as const,
    disciplineLabel: 'AI & Data',
    level: 'Foundations' as const,
    title: 'Intro AI',
    subtitle: 'Sub',
    instructor: 'Dr. A',
    instructorRole: 'Lead',
    coverUrl: '',
    lessons: [
      {
        id: 'l1',
        courseId: 'c1',
        moduleTitle: 'Section 1',
        title: 'L1',
        durationMin: 10,
        summary: 'S',
        paragraphs: ['P'],
        keyTakeaways: ['K'],
        quiz: [
          { id: 'q1', prompt: 'Q1', options: ['A', 'B'], correctIndex: 1, explanation: 'E' },
          { id: 'q2', prompt: 'Q2', options: ['A', 'B'], correctIndex: 0, explanation: 'E' },
        ],
      },
      {
        id: 'l2',
        courseId: 'c1',
        moduleTitle: 'Section 2',
        title: 'L2',
        durationMin: 10,
        summary: 'S',
        paragraphs: ['P'],
        keyTakeaways: ['K'],
        quiz: [
          { id: 'q3', prompt: 'Q3', options: ['A', 'B'], correctIndex: 0, explanation: 'E' },
        ],
      },
    ],
  };

  assert.deepEqual(computeSectionQuizScore(mockCourse.lessons[0], { q1: 1, q2: 0 }), {
    correct: 2,
    answered: 2,
    total: 2,
    percent: 100,
    passed: true,
  });

  assert.deepEqual(computeCourseCompletion(mockCourse, ['l1']), {
    completed: 1,
    total: 2,
    percent: 50,
  });

  assert.deepEqual(
    computeQuizAccuracy([mockCourse], { l1: { q1: 1, q2: 1 }, l2: { q3: 0 } }),
    { correct: 2, answered: 3, totalQuestions: 3, percent: 67 }
  );
});

test('sequential section gating locks Section 2 until Section 1 reading and quiz are passed', () => {
  const course = {
    id: 'gate-c1',
    discipline: 'ai-data' as const,
    disciplineLabel: 'AI & Data',
    level: 'Foundations' as const,
    title: 'Gating Course',
    subtitle: 'Sub',
    instructor: 'Dr. A',
    instructorRole: 'Lead',
    lessons: [
      {
        id: 'sec1',
        courseId: 'gate-c1',
        moduleTitle: 'Section 1',
        title: 'First',
        durationMin: 10,
        summary: 'S1',
        paragraphs: ['P1'],
        keyTakeaways: ['K1'],
        quiz: [
          { id: 'q1', prompt: 'Q1', options: ['A', 'B'], correctIndex: 0, explanation: 'E1' },
          { id: 'q2', prompt: 'Q2', options: ['A', 'B'], correctIndex: 1, explanation: 'E2' },
        ],
      },
      {
        id: 'sec2',
        courseId: 'gate-c1',
        moduleTitle: 'Section 2',
        title: 'Second',
        durationMin: 10,
        summary: 'S2',
        paragraphs: ['P2'],
        keyTakeaways: ['K2'],
        quiz: [
          { id: 'q3', prompt: 'Q3', options: ['A', 'B'], correctIndex: 0, explanation: 'E3' },
        ],
      },
    ],
  };

  // Fresh learner: Section 1 unlocked, Section 2 locked
  const fresh = { readLessonIds: [], completedLessonIds: [], quizAnswers: {} };
  assert.equal(hasCompletedSectionReading('sec1', fresh), false);
  assert.equal(isSectionUnlocked(course, 0, fresh), true);
  assert.equal(isSectionUnlocked(course, 1, fresh), false);
  assert.equal(resolveAccessibleLesson(course, 'sec2', fresh).id, 'sec1');

  // Read Section 1 only (quiz not taken): Section 2 still locked
  const readOnly = { readLessonIds: ['sec1'], completedLessonIds: [], quizAnswers: {} };
  assert.equal(hasCompletedSectionReading('sec1', readOnly), true);
  assert.equal(isSectionCompletedWithQuiz(course.lessons[0], readOnly), false);
  assert.equal(isSectionUnlocked(course, 1, readOnly), false);

  // Quiz passed without reading recorded: Section 2 still locked
  const quizWithoutRead = {
    readLessonIds: [],
    completedLessonIds: [],
    quizAnswers: { sec1: { q1: 0, q2: 1 } },
  };
  assert.equal(isSectionUnlocked(course, 1, quizWithoutRead), false);

  // Read Section 1 + wrong answer on quiz: Section 2 still locked
  const failedQuiz = {
    readLessonIds: ['sec1'],
    completedLessonIds: [],
    quizAnswers: { sec1: { q1: 0, q2: 0 } },
  };
  assert.equal(isSectionUnlocked(course, 1, failedQuiz), false);
  assert.equal(getFirstUnlockedIncompleteLesson(course, failedQuiz).id, 'sec1');

  // Read Section 1 + passed quiz (100%): Section 2 unlocks!
  const passedSec1 = {
    readLessonIds: ['sec1'],
    completedLessonIds: ['sec1'],
    quizAnswers: { sec1: { q1: 0, q2: 1 } },
  };
  assert.equal(isSectionCompletedWithQuiz(course.lessons[0], passedSec1), true);
  assert.equal(isSectionUnlocked(course, 1, passedSec1), true);
  assert.equal(resolveAccessibleLesson(course, 'sec2', passedSec1).id, 'sec2');
  assert.equal(getFirstUnlockedIncompleteLesson(course, passedSec1).id, 'sec2');
});
