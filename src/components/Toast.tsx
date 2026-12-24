import React from 'react';
import { Icon } from './Icon';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

/** Sits just under the header, so it never covers the title or the help button. */
export const Toast: React.FC<ToastProps> = ({ message, onDismiss }) => {
  if (!message) return null;

  return (
    <div role="status" className="a-note absolute z-10 top-full left-5 right-5 mt-1 animate-fadeIn">
      <Icon name="check_circle" fill className="a-ink text-[22px]" />
      <span className="flex-1">{message}</span>
      <button type="button" onClick={onDismiss} aria-label="Dismiss" className="a-disc a-disc-s">
        <Icon name="close" />
      </button>
    </div>
  );
};
