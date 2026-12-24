import React from 'react';
import { LOGO } from '../data/mockData';
import { Icon } from './Icon';

interface HeaderProps {
  title: string;
  initials: string;
  showBack?: boolean;
  onBack?: () => void;
  onHelpClick?: () => void;
  onProfileClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  initials,
  showBack,
  onBack,
  onHelpClick,
  onProfileClick,
}) => {
  return (
    <header className="flex items-center justify-between gap-3 px-[var(--a-pad)] pt-3 pb-4 md:pt-6 md:pb-6">
      <div className="flex items-center gap-3 min-w-0">
        {showBack ? (
          <button type="button" aria-label="Go back" onClick={onBack} className="a-disc">
            <Icon name="arrow_back" />
          </button>
        ) : (
          <img alt="UPI Recover logo" src={LOGO} />
        )}

        <div className="min-w-0">
          {!showBack && <span className="a-ink block text-[13px] font-semibold leading-tight mb-0.5">Concept demo</span>}
          <h1 className="truncate">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-3.5 flex-none">
        <button type="button" aria-label="Help" onClick={onHelpClick} className="a-disc">
          <Icon name="help" />
        </button>
        <button type="button" aria-label="Profile" onClick={onProfileClick} className="a-disc">
          <span>{initials}</span>
        </button>
      </div>
    </header>
  );
};
