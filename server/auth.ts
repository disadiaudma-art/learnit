import crypto from 'node:crypto';

export interface PasswordRecord {
  salt: string;
  hash: string;
}

export interface ValidationResult<T> {
  ok: boolean;
  value?: T;
  error?: string;
}

const USERNAME_PATTERN = /^[a-zA-Z0-9_.-]+$/;

export function validateUsername(raw: unknown): ValidationResult<{
  username: string;
  usernameNormalized: string;
}> {
  if (typeof raw !== 'string') {
    return { ok: false, error: 'Username must be a text value.' };
  }
  const trimmed = raw.trim();
  if (trimmed.length < 3 || trimmed.length > 28) {
    return { ok: false, error: 'Username must be between 3 and 28 characters.' };
  }
  if (!USERNAME_PATTERN.test(trimmed)) {
    return { ok: false, error: 'Username may only contain letters, numbers, dots, hyphens, or underscores.' };
  }
  return {
    ok: true,
    value: {
      username: trimmed,
      usernameNormalized: trimmed.toLowerCase(),
    },
  };
}

export function validatePassword(raw: unknown): ValidationResult<string> {
  if (typeof raw !== 'string') {
    return { ok: false, error: 'Password must be a text value.' };
  }
  if (raw.length < 6 || raw.length > 128) {
    return { ok: false, error: 'Password must be between 6 and 128 characters.' };
  }
  return { ok: true, value: raw };
}

export function validateDisplayName(raw: unknown, fallback: string): string {
  if (typeof raw !== 'string') return fallback;
  const cleaned = raw.trim().replace(/\s+/g, ' ').slice(0, 60);
  return cleaned.length > 0 ? cleaned : fallback;
}

export function hashPassword(password: string): PasswordRecord {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64);
  return {
    salt,
    hash: derived.toString('hex'),
  };
}

export function verifyPassword(password: string, record: PasswordRecord): boolean {
  if (!record || typeof record.salt !== 'string' || typeof record.hash !== 'string') {
    return false;
  }
  try {
    const derived = crypto.scryptSync(password, record.salt, 64);
    const stored = Buffer.from(record.hash, 'hex');
    if (derived.length !== stored.length) return false;
    return crypto.timingSafeEqual(derived, stored);
  } catch {
    return false;
  }
}

export function createSessionToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export function hashSessionToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export interface ProgressPayload {
  learnerName: string;
  completedLessonIds: string[];
  readLessonIds: string[];
  quizAnswers: Record<string, Record<string, number>>;
  notes: Record<string, string>;
  lastCourseId: string;
  lastLessonId: string;
  streakDays: number;
}

const SAFE_ID_PATTERN = /^[a-zA-Z0-9_-]{1,80}$/;

export function sanitizeProgressPayload(raw: unknown, fallbackName: string): ValidationResult<ProgressPayload> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'Progress payload must be a JSON object.' };
  }
  const obj = raw as Record<string, unknown>;

  const learnerName = validateDisplayName(obj.learnerName, fallbackName);

  const completedLessonIds: string[] = [];
  if (Array.isArray(obj.completedLessonIds)) {
    const seen = new Set<string>();
    for (const item of obj.completedLessonIds.slice(0, 500)) {
      if (typeof item === 'string' && SAFE_ID_PATTERN.test(item) && !seen.has(item)) {
        seen.add(item);
        completedLessonIds.push(item);
      }
    }
  }

  const readLessonIds: string[] = [];
  if (Array.isArray(obj.readLessonIds)) {
    const seen = new Set<string>();
    for (const item of obj.readLessonIds.slice(0, 500)) {
      if (typeof item === 'string' && SAFE_ID_PATTERN.test(item) && !seen.has(item)) {
        seen.add(item);
        readLessonIds.push(item);
      }
    }
  }

  const quizAnswers: Record<string, Record<string, number>> = {};
  if (obj.quizAnswers && typeof obj.quizAnswers === 'object' && !Array.isArray(obj.quizAnswers)) {
    const lessonEntries = Object.entries(obj.quizAnswers as Record<string, unknown>).slice(0, 200);
    for (const [lessonId, value] of lessonEntries) {
      if (!SAFE_ID_PATTERN.test(lessonId)) continue;
      if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
      const sanitizedLessonAnswers: Record<string, number> = {};
      for (const [qId, opt] of Object.entries(value as Record<string, unknown>).slice(0, 50)) {
        if (!SAFE_ID_PATTERN.test(qId)) continue;
        if (typeof opt === 'number' && Number.isInteger(opt) && opt >= 0 && opt <= 10) {
          sanitizedLessonAnswers[qId] = opt;
        }
      }
      quizAnswers[lessonId] = sanitizedLessonAnswers;
    }
  }

  const notes: Record<string, string> = {};
  if (obj.notes && typeof obj.notes === 'object' && !Array.isArray(obj.notes)) {
    for (const [lessonId, text] of Object.entries(obj.notes as Record<string, unknown>).slice(0, 200)) {
      if (!SAFE_ID_PATTERN.test(lessonId)) continue;
      if (typeof text === 'string') {
        notes[lessonId] = text.slice(0, 10000);
      }
    }
  }

  const lastCourseId =
    typeof obj.lastCourseId === 'string' && SAFE_ID_PATTERN.test(obj.lastCourseId)
      ? obj.lastCourseId
      : 'intro-to-ai';
  const lastLessonId =
    typeof obj.lastLessonId === 'string' && SAFE_ID_PATTERN.test(obj.lastLessonId)
      ? obj.lastLessonId
      : 'ai-intro-1';
  const streakDays =
    typeof obj.streakDays === 'number' && Number.isInteger(obj.streakDays) && obj.streakDays >= 0 && obj.streakDays <= 3650
      ? obj.streakDays
      : 1;

  return {
    ok: true,
    value: {
      learnerName,
      completedLessonIds,
      readLessonIds,
      quizAnswers,
      notes,
      lastCourseId,
      lastLessonId,
      streakDays,
    },
  };
}
