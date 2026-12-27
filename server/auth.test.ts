import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createSessionToken,
  hashPassword,
  hashSessionToken,
  sanitizeProgressPayload,
  validatePassword,
  validateUsername,
  verifyPassword,
} from './auth';

test('validateUsername accepts safe handles and rejects NoSQL objects or invalid characters', () => {
  const valid = validateUsername('  Alex_Dev.01 ');
  assert.equal(valid.ok, true);
  assert.equal(valid.value?.username, 'Alex_Dev.01');
  assert.equal(valid.value?.usernameNormalized, 'alex_dev.01');

  assert.equal(validateUsername('ab').ok, false);
  assert.equal(validateUsername('bad user!').ok, false);
  assert.equal(validateUsername({ $gt: '' }).ok, false);
});

test('validatePassword enforces minimum and maximum lengths and string type', () => {
  assert.equal(validatePassword('12345').ok, false);
  assert.equal(validatePassword({ $ne: null }).ok, false);
  assert.equal(validatePassword('securepass1').ok, true);
});

test('hashPassword and verifyPassword use salted scrypt with constant-time check', () => {
  const record1 = hashPassword('correct-horse-battery');
  const record2 = hashPassword('correct-horse-battery');
  assert.notEqual(record1.salt, record2.salt);
  assert.notEqual(record1.hash, record2.hash);
  assert.equal(verifyPassword('correct-horse-battery', record1), true);
  assert.equal(verifyPassword('wrong-password', record1), false);
});

test('session tokens are hashed deterministically before storage', () => {
  const token = createSessionToken();
  assert.equal(token.length, 64);
  assert.notEqual(hashSessionToken(token), token);
  assert.equal(hashSessionToken(token).length, 64);
});

test('sanitizeProgressPayload strips unsafe keys and out-of-range values', () => {
  const result = sanitizeProgressPayload(
    {
      learnerName: 'Ada Lovelace',
      completedLessonIds: ['ai-intro-1', 'ai-intro-1', '$bad.key', 123],
      readLessonIds: ['ai-intro-1', 'ai-intro-1', 'bad.id', 42],
      quizAnswers: {
        'ai-intro-1': { 'ai-q1': 2, '$gt': 1, 'ai-q2': 99 },
      },
      notes: {
        'ai-intro-1': 'Neural nets stack linear transforms with nonlinearities.',
        'bad.key': 'ignored',
      },
      streakDays: -5,
    },
    'Fallback'
  );
  assert.equal(result.ok, true);
  assert.deepEqual(result.value?.completedLessonIds, ['ai-intro-1']);
  assert.deepEqual(result.value?.readLessonIds, ['ai-intro-1']);
  assert.deepEqual(result.value?.quizAnswers, { 'ai-intro-1': { 'ai-q1': 2 } });
  assert.deepEqual(Object.keys(result.value?.notes ?? {}), ['ai-intro-1']);
  assert.equal(result.value?.streakDays, 1);
});
