import React, { useState } from 'react';
import { LogOut, User, X } from 'lucide-react';
import {
  loginAccount,
  registerAccount,
  type AuthResponse,
  type AuthUser,
  type DatabaseStatus,
} from '../utils/api';

interface AuthModalProps {
  open: boolean;
  user: AuthUser | null;
  dbStatus: DatabaseStatus | null;
  onClose: () => void;
  onAuthenticated: (auth: AuthResponse) => void;
  onSignOut: () => void;
}

export function AuthModal({
  open,
  user,
  dbStatus,
  onClose,
  onAuthenticated,
  onSignOut,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmedUser = username.trim();
    if (trimmedUser.length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const response =
        mode === 'register'
          ? await registerAccount({
              username: trimmedUser,
              displayName: displayName.trim() || trimmedUser,
              password,
            })
          : await loginAccount({ username: trimmedUser, password });
      setPassword('');
      onAuthenticated(response);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4 py-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[440px] bg-white border border-[#E2E0D9] rounded-lg p-6 space-y-5 shadow-lg">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="auth-dialog-title"
              className="text-[22px] font-semibold tracking-[-0.02em] text-[#141517]"
            >
              {user
                ? 'Learner account'
                : mode === 'register'
                  ? 'Create learner account'
                  : 'Sign in'}
            </h2>
            <p className="mt-1 text-[13px] text-[#585B60]">
              {user
                ? 'Your course progress, notes, and quiz answers sync to the database.'
                : 'Save course completion, section quiz scores, and notes across sessions.'}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close account dialog"
            onClick={onClose}
            className="p-1.5 text-[#585B60] hover:text-[#141517] rounded-md"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {user ? (
          <div className="space-y-4">
            <div className="p-4 bg-[#F9F8F5] border border-[#E6E4DC] rounded-md flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1E4D3B] text-white flex items-center justify-center shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[15px] font-semibold text-[#141517] truncate">
                  {user.displayName}
                </p>
                <p className="text-[12.5px] font-mono text-[#585B60] truncate">@{user.username}</p>
              </div>
            </div>

            {dbStatus && (
              <div className="text-[12px] text-[#585B60] border-t border-[#EEECE5] pt-3 space-y-0.5">
                <p>
                  Storage: <strong className="text-[#141517]">{dbStatus.label}</strong>
                </p>
                <p className="font-mono text-[11.5px] text-[#787B80]">Database: {dbStatus.dbName}</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                onSignOut();
                onClose();
              }}
              className="w-full h-10 inline-flex items-center justify-center gap-2 text-[13.5px] font-medium text-[#141517] bg-[#F5F4F0] border border-[#DCD9D0] hover:border-[#141517] rounded-md transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign out
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div
              role="tablist"
              aria-label="Account mode"
              className="grid grid-cols-2 p-0.5 bg-[#ECEAE2] rounded-md"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => {
                  setMode('register');
                  setError(null);
                }}
                className={`py-1.5 text-[12.5px] font-medium rounded-[5px] transition-colors ${
                  mode === 'register'
                    ? 'bg-white text-[#141517] shadow-xs'
                    : 'text-[#585B60] hover:text-[#141517]'
                }`}
              >
                Create account
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => {
                  setMode('login');
                  setError(null);
                }}
                className={`py-1.5 text-[12.5px] font-medium rounded-[5px] transition-colors ${
                  mode === 'login'
                    ? 'bg-white text-[#141517] shadow-xs'
                    : 'text-[#585B60] hover:text-[#141517]'
                }`}
              >
                Sign in
              </button>
            </div>

            <div className="space-y-3">
              <label className="block space-y-1">
                <span className="text-[12.5px] font-medium text-[#141517]">Username</span>
                <input
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. alex_dev"
                  className="w-full h-10 px-3 text-[13.5px] bg-[#F9F8F5] border border-[#DCD9D0] rounded-md text-[#141517] focus:outline-none focus:bg-white focus:border-[#1E4D3B]"
                />
              </label>

              {mode === 'register' && (
                <label className="block space-y-1">
                  <span className="text-[12.5px] font-medium text-[#141517]">
                    Display name <span className="font-normal text-[#787B80]">(for certificates)</span>
                  </span>
                  <input
                    type="text"
                    autoComplete="name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Alex Mercer"
                    className="w-full h-10 px-3 text-[13.5px] bg-[#F9F8F5] border border-[#DCD9D0] rounded-md text-[#141517] focus:outline-none focus:bg-white focus:border-[#1E4D3B]"
                  />
                </label>
              )}

              <label className="block space-y-1">
                <span className="text-[12.5px] font-medium text-[#141517]">Password</span>
                <input
                  type="password"
                  autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full h-10 px-3 text-[13.5px] bg-[#F9F8F5] border border-[#DCD9D0] rounded-md text-[#141517] focus:outline-none focus:bg-white focus:border-[#1E4D3B]"
                />
              </label>
            </div>

            {error && (
              <p role="alert" className="text-[12.5px] text-[#991B1B] bg-[#FDF2F2] border border-[#F5C6CB] rounded-md px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-10 text-[13.5px] font-medium text-white bg-[#1E4D3B] hover:bg-[#163A2C] rounded-md transition-colors disabled:opacity-60"
            >
              {submitting
                ? mode === 'register'
                  ? 'Creating account…'
                  : 'Signing in…'
                : mode === 'register'
                  ? 'Register & start tracking'
                  : 'Sign in'}
            </button>

            {dbStatus && (
              <p className="text-[11.5px] text-[#787B80] text-center">
                Backend: {dbStatus.label}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
