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

export function buildApiUrl(path: string, baseUrl?: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const rawBase = (baseUrl ?? '').trim();
  if (!rawBase) return normalizedPath;

  // Allow only http(s) origins when pointing to a remote backend (e.g. Render)
  if (!/^https?:\/\//i.test(rawBase)) return normalizedPath;

  const trimmed = rawBase.replace(/\/+$/, '').replace(/\/api$/i, '');
  return `${trimmed}${normalizedPath}`;
}

const API_BASE_URL =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL
    ? String(import.meta.env.VITE_API_URL)
    : '';

function apiUrl(path: string): string {
  return buildApiUrl(path, API_BASE_URL);
}

async function parseJsonOrThrow(res: Response) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      typeof data?.error === 'string' ? data.error : 'Request failed. Please try again.';
    throw new Error(message);
  }
  return data;
}

export async function fetchHealthStatus(): Promise<DatabaseStatus> {
  const res = await fetch(apiUrl('/api/health'));
  const data = await parseJsonOrThrow(res);
  return data.database as DatabaseStatus;
}

export async function registerAccount(params: {
  username: string;
  displayName: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await fetch(apiUrl('/api/auth/register'), {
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
  const res = await fetch(apiUrl('/api/auth/login'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  return (await parseJsonOrThrow(res)) as AuthResponse;
}

export async function logoutAccount(token: string): Promise<void> {
  await fetch(apiUrl('/api/auth/logout'), {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  }).catch(() => {});
}

export async function saveProgressToServer(
  token: string,
  progress: LearnerProgress
): Promise<LearnerProgress> {
  const res = await fetch(apiUrl('/api/progress'), {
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
