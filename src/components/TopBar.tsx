import React from 'react';
import { User } from 'lucide-react';
import type { AuthUser } from '../utils/api';

export type PortalView = 'catalog' | 'lesson' | 'progress' | 'certificates';

interface TopBarProps {
  activeView: PortalView;
  user: AuthUser | null;
  onSelectView: (view: PortalView) => void;
  onOpenAuth: () => void;
}

export function TopBar({ activeView, user, onSelectView, onOpenAuth }: TopBarProps) {
  const navItems: Array<{ id: PortalView; label: string; shortLabel?: string }> = [
    { id: 'catalog', label: 'Courses' },
    { id: 'progress', label: 'My Progress', shortLabel: 'Progress' },
    { id: 'certificates', label: 'Certificates', shortLabel: 'Awards' },
  ];

  return (
    <header className="sticky top-0 z-30 h-14 bg-[#F5F4F0]/95 backdrop-blur-sm border-b border-[#E2E0D9]">
      <div className="h-full max-w-[1320px] mx-auto px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-8">
        {/* Zone 1: Single-line display wordmark */}
        <button
          type="button"
          onClick={() => onSelectView('catalog')}
          className="text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em] text-[#141517] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4D3B] rounded-xs"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="sm:hidden">Cairn</span>
          <span className="hidden sm:inline">Cairn Academy</span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="flex items-center gap-3.5 sm:gap-7">
          {navItems.map((item) => {
            const active = activeView === item.id || (item.id === 'catalog' && activeView === 'lesson');
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onSelectView(item.id)}
                className={`relative h-14 inline-flex items-center text-[12.5px] sm:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-[#1E4D3B] ${
                  active ? 'text-[#141517]' : 'text-[#585B60] hover:text-[#141517]'
                }`}
              >
                {item.shortLabel ? (
                  <>
                    <span className="sm:hidden">{item.shortLabel}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </>
                ) : (
                  item.label
                )}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1E4D3B]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (Sign In or authenticated account button) */}
        <button
          type="button"
          aria-label={user ? `Account ${user.username}` : 'Sign In'}
          onClick={onOpenAuth}
          className="inline-flex items-center justify-center px-2.5 sm:px-4 h-9 sm:h-auto sm:py-2 text-[12.5px] sm:text-[13px] font-medium text-white bg-[#1E4D3B] hover:bg-[#163A2C] rounded-md transition-colors whitespace-nowrap shrink-0 max-w-[160px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D3B]"
        >
          <span className="sm:hidden inline-flex items-center gap-1.5">
            {user ? <User className="w-4 h-4" /> : 'Sign In'}
          </span>
          <span className="hidden sm:inline truncate">{user ? `@${user.username}` : 'Sign In'}</span>
        </button>
      </div>
    </header>
  );
}
