import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { MongoClient, type Db } from 'mongodb';
import type { PasswordRecord, ProgressPayload } from './auth.ts';

export interface StoredUser {
  id: string;
  username: string;
  usernameNormalized: string;
  displayName: string;
  passwordSalt: string;
  passwordHash: string;
  createdAt: string;
}

export interface PublicUser {
  id: string;
  username: string;
  displayName: string;
  createdAt: string;
}

export interface StoredSession {
  tokenHash: string;
  userId: string;
  createdAt: string;
  expiresAt: string;
}

export interface StoredProgress {
  userId: string;
  data: ProgressPayload;
  updatedAt: string;
}

export interface DatabaseStatus {
  engine: 'mongodb' | 'local-document-store';
  label: string;
  dbName: string;
  configured: boolean;
}

interface LocalDocumentStore {
  users: StoredUser[];
  sessions: StoredSession[];
  progress: StoredProgress[];
}

export interface AcademyRepository {
  getStatus(): DatabaseStatus;
  findUserByUsername(usernameNormalized: string): Promise<StoredUser | null>;
  findUserById(userId: string): Promise<StoredUser | null>;
  createUser(params: {
    username: string;
    usernameNormalized: string;
    displayName: string;
    password: PasswordRecord;
  }): Promise<StoredUser>;
  createSession(tokenHash: string, userId: string, expiresAtIso: string): Promise<void>;
  findSession(tokenHash: string): Promise<StoredSession | null>;
  deleteSession(tokenHash: string): Promise<void>;
  getProgress(userId: string): Promise<StoredProgress | null>;
  saveProgress(userId: string, data: ProgressPayload): Promise<StoredProgress>;
}

export function toPublicUser(user: StoredUser): PublicUser {
  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    createdAt: user.createdAt,
  };
}

class MongoAcademyRepository implements AcademyRepository {
  private readonly db: Db;
  private readonly dbName: string;

  constructor(db: Db, dbName: string) {
    this.db = db;
    this.dbName = dbName;
  }

  getStatus(): DatabaseStatus {
    return {
      engine: 'mongodb',
      label: 'MongoDB connected',
      dbName: this.dbName,
      configured: true,
    };
  }

  async ensureIndexes(): Promise<void> {
    await Promise.all([
      this.db.collection<StoredUser>('users').createIndex({ usernameNormalized: 1 }, { unique: true }),
      this.db.collection<StoredUser>('users').createIndex({ id: 1 }, { unique: true }),
      this.db.collection<StoredSession>('sessions').createIndex({ tokenHash: 1 }, { unique: true }),
      this.db.collection<StoredSession>('sessions').createIndex({ expiresAt: 1 }),
      this.db.collection<StoredProgress>('progress').createIndex({ userId: 1 }, { unique: true }),
    ]);
  }

  async findUserByUsername(usernameNormalized: string): Promise<StoredUser | null> {
    return this.db.collection<StoredUser>('users').findOne(
      { usernameNormalized: String(usernameNormalized) },
      { projection: { _id: 0 } }
    );
  }

  async findUserById(userId: string): Promise<StoredUser | null> {
    return this.db.collection<StoredUser>('users').findOne(
      { id: String(userId) },
      { projection: { _id: 0 } }
    );
  }

  async createUser(params: {
    username: string;
    usernameNormalized: string;
    displayName: string;
    password: PasswordRecord;
  }): Promise<StoredUser> {
    const user: StoredUser = {
      id: crypto.randomUUID(),
      username: params.username,
      usernameNormalized: params.usernameNormalized,
      displayName: params.displayName,
      passwordSalt: params.password.salt,
      passwordHash: params.password.hash,
      createdAt: new Date().toISOString(),
    };
    await this.db.collection<StoredUser>('users').insertOne({ ...user });
    return user;
  }

  async createSession(tokenHash: string, userId: string, expiresAtIso: string): Promise<void> {
    await this.db.collection<StoredSession>('sessions').insertOne({
      tokenHash: String(tokenHash),
      userId: String(userId),
      createdAt: new Date().toISOString(),
      expiresAt: String(expiresAtIso),
    });
  }

  async findSession(tokenHash: string): Promise<StoredSession | null> {
    return this.db.collection<StoredSession>('sessions').findOne(
      { tokenHash: String(tokenHash) },
      { projection: { _id: 0 } }
    );
  }

  async deleteSession(tokenHash: string): Promise<void> {
    await this.db.collection<StoredSession>('sessions').deleteOne({ tokenHash: String(tokenHash) });
  }

  async getProgress(userId: string): Promise<StoredProgress | null> {
    return this.db.collection<StoredProgress>('progress').findOne(
      { userId: String(userId) },
      { projection: { _id: 0 } }
    );
  }

  async saveProgress(userId: string, data: ProgressPayload): Promise<StoredProgress> {
    const record: StoredProgress = {
      userId: String(userId),
      data,
      updatedAt: new Date().toISOString(),
    };
    await this.db.collection<StoredProgress>('progress').updateOne(
      { userId: String(userId) },
      { $set: { data: record.data, updatedAt: record.updatedAt }, $setOnInsert: { userId: record.userId } },
      { upsert: true }
    );
    return record;
  }
}

class LocalDocumentRepository implements AcademyRepository {
  private readonly filePath: string;
  private readonly dbName: string;
  private diskWritable = true;
  private state: LocalDocumentStore;

  constructor(dbName: string) {
    this.dbName = dbName;
    const dataDir = path.resolve(process.cwd(), 'data');
    try {
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
    } catch {
      this.diskWritable = false;
    }
    this.filePath = path.join(dataDir, 'mongodb_store.json');
    this.state = this.readFromDisk();
  }

  private readFromDisk(): LocalDocumentStore {
    try {
      if (!fs.existsSync(this.filePath)) {
        return { users: [], sessions: [], progress: [] };
      }
      const raw = fs.readFileSync(this.filePath, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<LocalDocumentStore>;
      return {
        users: Array.isArray(parsed.users) ? parsed.users : [],
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
        progress: Array.isArray(parsed.progress) ? parsed.progress : [],
      };
    } catch {
      return { users: [], sessions: [], progress: [] };
    }
  }

  private writeToDisk(): void {
    if (!this.diskWritable) return;
    try {
      const tmpPath = `${this.filePath}.tmp`;
      fs.writeFileSync(tmpPath, JSON.stringify(this.state, null, 2), 'utf-8');
      fs.renameSync(tmpPath, this.filePath);
    } catch {
      this.diskWritable = false;
    }
  }

  getStatus(): DatabaseStatus {
    return {
      engine: 'local-document-store',
      label: 'Local document store (set MONGODB_URI for MongoDB)',
      dbName: this.dbName,
      configured: false,
    };
  }

  async findUserByUsername(usernameNormalized: string): Promise<StoredUser | null> {
    return this.state.users.find((u) => u.usernameNormalized === usernameNormalized) ?? null;
  }

  async findUserById(userId: string): Promise<StoredUser | null> {
    return this.state.users.find((u) => u.id === userId) ?? null;
  }

  async createUser(params: {
    username: string;
    usernameNormalized: string;
    displayName: string;
    password: PasswordRecord;
  }): Promise<StoredUser> {
    const existing = await this.findUserByUsername(params.usernameNormalized);
    if (existing) {
      const err = new Error('DUPLICATE_USERNAME') as Error & { code?: number };
      err.code = 11000;
      throw err;
    }
    const user: StoredUser = {
      id: crypto.randomUUID(),
      username: params.username,
      usernameNormalized: params.usernameNormalized,
      displayName: params.displayName,
      passwordSalt: params.password.salt,
      passwordHash: params.password.hash,
      createdAt: new Date().toISOString(),
    };
    this.state.users.push(user);
    this.writeToDisk();
    return user;
  }

  async createSession(tokenHash: string, userId: string, expiresAtIso: string): Promise<void> {
    this.state.sessions = this.state.sessions.filter(
      (s) => new Date(s.expiresAt).getTime() > Date.now()
    );
    this.state.sessions.push({
      tokenHash,
      userId,
      createdAt: new Date().toISOString(),
      expiresAt: expiresAtIso,
    });
    this.writeToDisk();
  }

  async findSession(tokenHash: string): Promise<StoredSession | null> {
    return this.state.sessions.find((s) => s.tokenHash === tokenHash) ?? null;
  }

  async deleteSession(tokenHash: string): Promise<void> {
    const before = this.state.sessions.length;
    this.state.sessions = this.state.sessions.filter((s) => s.tokenHash !== tokenHash);
    if (this.state.sessions.length !== before) {
      this.writeToDisk();
    }
  }

  async getProgress(userId: string): Promise<StoredProgress | null> {
    return this.state.progress.find((p) => p.userId === userId) ?? null;
  }

  async saveProgress(userId: string, data: ProgressPayload): Promise<StoredProgress> {
    const record: StoredProgress = {
      userId,
      data,
      updatedAt: new Date().toISOString(),
    };
    const idx = this.state.progress.findIndex((p) => p.userId === userId);
    if (idx >= 0) {
      this.state.progress[idx] = record;
    } else {
      this.state.progress.push(record);
    }
    this.writeToDisk();
    return record;
  }
}

export async function createAcademyRepository(): Promise<{
  repo: AcademyRepository;
  close: () => Promise<void>;
}> {
  const uri = (process.env.MONGODB_URI ?? '').trim();
  const dbName = (process.env.MONGODB_DB_NAME ?? 'cairn_it_academy').trim() || 'cairn_it_academy';

  if (uri && (uri.startsWith('mongodb://') || uri.startsWith('mongodb+srv://'))) {
    try {
      const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
      await client.connect();
      const db = client.db(dbName);
      await db.command({ ping: 1 });
      const repo = new MongoAcademyRepository(db, dbName);
      await repo.ensureIndexes();
      console.log(`Connected to MongoDB database "${dbName}".`);
      return {
        repo,
        close: async () => {
          await client.close();
        },
      };
    } catch (error) {
      console.warn(
        'MongoDB connection failed; falling back to local document store:',
        error instanceof Error ? error.message : 'Unknown connection error'
      );
    }
  }

  console.log(`Using local document store for database "${dbName}" (set MONGODB_URI to connect MongoDB).`);
  return {
    repo: new LocalDocumentRepository(dbName),
    close: async () => {},
  };
}
