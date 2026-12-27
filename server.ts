import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {
  createSessionToken,
  hashPassword,
  hashSessionToken,
  sanitizeProgressPayload,
  validateDisplayName,
  validatePassword,
  validateUsername,
  verifyPassword,
  type ProgressPayload,
} from './server/auth.ts';
import { createAcademyRepository, toPublicUser, type PublicUser } from './server/db.ts';

const PORT = Number(process.env.PORT ?? 3000);
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

interface AuthenticatedRequest extends Request {
  authUser?: PublicUser;
  authTokenHash?: string;
}

function defaultProgressForUser(displayName: string): ProgressPayload {
  return {
    learnerName: displayName,
    completedLessonIds: [],
    readLessonIds: [],
    quizAnswers: {},
    notes: {},
    lastCourseId: 'intro-to-ai',
    lastLessonId: 'ai-intro-1',
    streakDays: 1,
  };
}

// Simple in-memory rate limiter for auth endpoints
const authAttempts = new Map<string, { count: number; resetAt: number }>();

function checkAuthRateLimit(key: string): boolean {
  const now = Date.now();
  const entry = authAttempts.get(key);
  if (!entry || entry.resetAt <= now) {
    authAttempts.set(key, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 20) return false;
  entry.count += 1;
  return true;
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  const token = header.slice('Bearer '.length).trim();
  if (token.length < 32 || token.length > 256) return null;
  return token;
}

async function startServer() {
  const { repo, close } = await createAcademyRepository();
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '256kb' }));

  // Allow cross-origin requests from a separate frontend host (e.g. Render backend + hosted SPA)
  const allowedOrigins = (process.env.CORS_ORIGIN ?? '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  app.use('/api', (req, res, next) => {
    const reqOrigin = typeof req.headers.origin === 'string' ? req.headers.origin : '';
    if (allowedOrigins.length === 0) {
      res.setHeader('Access-Control-Allow-Origin', '*');
    } else if (reqOrigin && allowedOrigins.includes(reqOrigin)) {
      res.setHeader('Access-Control-Allow-Origin', reqOrigin);
      res.setHeader('Vary', 'Origin');
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  const requireAuth = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const token = extractBearerToken(req);
      if (!token) {
        res.status(401).json({ error: 'Authentication required.' });
        return;
      }
      const tokenHash = hashSessionToken(token);
      const session = await repo.findSession(tokenHash);
      if (!session || new Date(session.expiresAt).getTime() <= Date.now()) {
        if (session) await repo.deleteSession(tokenHash);
        res.status(401).json({ error: 'Session expired. Please sign in again.' });
        return;
      }
      const user = await repo.findUserById(session.userId);
      if (!user) {
        await repo.deleteSession(tokenHash);
        res.status(401).json({ error: 'Account not found.' });
        return;
      }
      req.authUser = toPublicUser(user);
      req.authTokenHash = tokenHash;
      next();
    } catch {
      res.status(500).json({ error: 'Could not verify session.' });
    }
  };

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      database: repo.getStatus(),
    });
  });

  app.post('/api/auth/register', async (req, res) => {
    try {
      const ipKey = `reg:${req.ip ?? 'unknown'}`;
      if (!checkAuthRateLimit(ipKey)) {
        res.status(429).json({ error: 'Too many registration attempts. Please wait a minute.' });
        return;
      }

      const usernameCheck = validateUsername(req.body?.username);
      if (!usernameCheck.ok || !usernameCheck.value) {
        res.status(400).json({ error: usernameCheck.error });
        return;
      }

      const passwordCheck = validatePassword(req.body?.password);
      if (!passwordCheck.ok || !passwordCheck.value) {
        res.status(400).json({ error: passwordCheck.error });
        return;
      }

      const { username, usernameNormalized } = usernameCheck.value;
      const existing = await repo.findUserByUsername(usernameNormalized);
      if (existing) {
        res.status(409).json({ error: 'That username is already registered. Please choose another.' });
        return;
      }

      const displayName = validateDisplayName(req.body?.displayName, username);
      const password = hashPassword(passwordCheck.value);
      const user = await repo.createUser({
        username,
        usernameNormalized,
        displayName,
        password,
      });

      const initialProgress = defaultProgressForUser(displayName);
      await repo.saveProgress(user.id, initialProgress);

      const token = createSessionToken();
      const expiresAt = new Date(Date.now() + SESSION_TTL_MS).toISOString();
      await repo.createSession(hashSessionToken(token), user.id, expiresAt);

      res.status(201).json({
        token,
        user: toPublicUser(user),
        progress: initialProgress,
        database: repo.getStatus(),
      });
    } catch (error) {
      const code = (error as { code?: number })?.code;
      if (code === 11000) {
        res.status(409).json({ error: 'That username is already registered. Please choose another.' });
        return;
      }
      res.status(500).json({ error: 'Could not create account.' });
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    try {
      const usernameCheck = validateUsername(req.body?.username);
      if (!usernameCheck.ok || !usernameCheck.value) {
        res.status(400).json({ error: 'Please enter a valid username.' });
        return;
      }
      const passwordCheck = validatePassword(req.body?.password);
      if (!passwordCheck.ok || !passwordCheck.value) {
        res.status(400).json({ error: 'Please enter a valid password.' });
        return;
      }

      const { usernameNormalized } = usernameCheck.value;
      const limitKey = `login:${req.ip ?? 'unknown'}:${usernameNormalized}`;
      if (!checkAuthRateLimit(limitKey)) {
        res.status(429).json({ error: 'Too many sign-in attempts. Please wait a minute.' });
        return;
      }

      const user = await repo.findUserByUsername(usernameNormalized);
      if (
        !user ||
        !verifyPassword(passwordCheck.value, { salt: user.passwordSalt, hash: user.passwordHash })
      ) {
        res.status(401).json({ error: 'Invalid username or password.' });
        return;
      }

      const token = createSessionToken();
      const expiresAt = new Date(Date.now() + SESSION_TTL_MS).toISOString();
      await repo.createSession(hashSessionToken(token), user.id, expiresAt);

      const saved = await repo.getProgress(user.id);
      const progress = saved?.data ?? defaultProgressForUser(user.displayName);

      res.json({
        token,
        user: toPublicUser(user),
        progress,
        database: repo.getStatus(),
      });
    } catch {
      res.status(500).json({ error: 'Could not sign in.' });
    }
  });

  app.post('/api/auth/logout', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      if (req.authTokenHash) {
        await repo.deleteSession(req.authTokenHash);
      }
      res.json({ ok: true });
    } catch {
      res.status(500).json({ error: 'Could not sign out.' });
    }
  });

  app.get('/api/auth/me', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const user = req.authUser!;
      const saved = await repo.getProgress(user.id);
      res.json({
        user,
        progress: saved?.data ?? defaultProgressForUser(user.displayName),
        database: repo.getStatus(),
      });
    } catch {
      res.status(500).json({ error: 'Could not load profile.' });
    }
  });

  app.get('/api/progress', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const user = req.authUser!;
      const saved = await repo.getProgress(user.id);
      res.json({
        progress: saved?.data ?? defaultProgressForUser(user.displayName),
        updatedAt: saved?.updatedAt ?? null,
      });
    } catch {
      res.status(500).json({ error: 'Could not fetch progress.' });
    }
  });

  app.put('/api/progress', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const user = req.authUser!;
      const sanitized = sanitizeProgressPayload(req.body?.progress, user.displayName);
      if (!sanitized.ok || !sanitized.value) {
        res.status(400).json({ error: sanitized.error });
        return;
      }
      const saved = await repo.saveProgress(user.id, sanitized.value);
      res.json({
        progress: saved.data,
        updatedAt: saved.updatedAt,
      });
    } catch {
      res.status(500).json({ error: 'Could not save progress.' });
    }
  });

  // Unknown API routes return JSON 404
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cairn Academy running on http://localhost:${PORT}`);
  });

  const shutdown = async () => {
    server.close();
    await close();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
