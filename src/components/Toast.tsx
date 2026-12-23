import React from 'react';
import { Icon } from './Icon';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onDismiss }) => {
  if (!message) return null;

  return (
    <div role="status" className="fixed top-[72px] left-4 right-4 max-w-sm mx-auto bg-[#27313f] text-[#eaf1ff] rounded-xl p-3.5 shadow-2xl flex items-center justify-between z-50 border border-white/10 animate-fadeIn">
      <div className="flex items-center space-x-2.5">
        <Icon name="check_circle" fill className="text-[#6ffbbe] text-[20px] flex-shrink-0" />
        <span className="text-[13px] font-medium leading-snug">{message}</span>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className="text-[#eaf1ff]/70 hover:text-white ml-2 w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10"
      >
        <Icon name="close" className="text-[18px]" />
      </button>
    </div>
  );
};
