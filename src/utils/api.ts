import type { LearnerProgress } from './academy';

export interface AuthUser {
  id: string;
  username: string;
  displayName: string;
  createdAt: string;
}

export interface DatabaseStatus {
  engine: 'mongodb' | 'local-document-store';
  label: string;
  dbName: string;
  configured: boolean;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
  progress: LearnerProgress;
  database: DatabaseStatus;
}

async function parseJsonOrThrow(res: Response) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = typeof data?.error === 'string' ? data.error : 'Request failed. Please try again.';
    throw new Error(message);
  }
  return data;
}

export async function fetchHealthStatus(): Promise<DatabaseStatus> {
  const res = await fetch('/api/health');
  const data = await parseJsonOrThrow(res);
  return data.database as DatabaseStatus;
}

export async function registerAccount(params: {
  username: string;
  displayName: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  return (await parseJsonOrThrow(res)) as AuthResponse;
}

export async function loginAccount(params: {
  username: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  return (await parseJsonOrThrow(res)) as AuthResponse;
}

export async function logoutAccount(token: string): Promise<void> {
  await fetch('/api/auth/logout', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  }).catch(() => {});
}

export async function saveProgressToServer(
  token: string,
  progress: LearnerProgress
): Promise<LearnerProgress> {
  const res = await fetch('/api/progress', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ progress }),
  });
  const data = await parseJsonOrThrow(res);
  return data.progress as LearnerProgress;
}
