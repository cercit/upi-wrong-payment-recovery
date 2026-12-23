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
    <header className="sticky top-0 w-full z-40 bg-[#f8f9ff]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-[#e6eeff]/60">
      <div className="h-16 px-4 flex items-center justify-between gap-3 max-w-lg mx-auto">
        <div className="flex items-center gap-2.5 min-w-0">
          {showBack ? (
            <button
              type="button"
              aria-label="Go back"
              onClick={onBack}
              className="w-10 h-10 -ml-1 flex items-center justify-center rounded-full text-[#121c2a] hover:text-[#470085] hover:bg-[#e6eeff] transition-colors active:scale-95"
            >
              <Icon name="arrow_back" className="text-[24px]" />
            </button>
          ) : (
            <img
              alt="UPI Recover logo"
              className="h-8 w-auto object-contain flex-shrink-0"
              src={LOGO}
            />
          )}

          <div className="flex flex-col min-w-0">
            {!showBack && (
              <span className="text-[12px] text-[#470085] font-bold leading-none mb-1">Concept demo</span>
            )}
            <h1 className="text-[16px] text-[#121c2a] font-semibold truncate leading-tight">
              {title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            type="button"
            aria-label="Help"
            onClick={onHelpClick}
            className="w-10 h-10 flex items-center justify-center rounded-full text-[#4b4452] hover:text-[#470085] hover:bg-[#e6eeff] transition-colors active:scale-95"
          >
            <Icon name="help" className="text-[22px]" />
          </button>
          <button
            type="button"
            aria-label="Profile"
            onClick={onProfileClick}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#e6eeff] transition-colors"
          >
            <span className="w-8 h-8 rounded-full bg-[#ffddb8] text-[#653e00] text-[12px] font-bold flex items-center justify-center">
              {initials}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
