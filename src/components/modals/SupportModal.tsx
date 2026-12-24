import React from 'react';
import { Icon } from '../Icon';
import { Sheet } from './Sheet';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  caseId: string | null;
  onShowToast: (message: string) => void;
}

/** Demo only: nothing here calls, chats or messages anyone. */
const OPTIONS: [icon: string, title: string, detail: string, toast: string][] = [
  ['call', 'Ask for a call back', 'We call you, so you never need to look for a number', 'Demo only: no call is made'],
  ['chat', 'Chat with support', 'They can already see your case', 'Demo only: no chat opens'],
];

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose, caseId, onShowToast }) => {
  if (!isOpen) return null;

  return (
    <Sheet title={caseId ? 'Help with your case' : 'Help'} onClose={onClose}>
      {caseId && (
        <p className="a-text mb-6">
          Case <strong className="text-[var(--s-ink)]">{caseId}</strong>, ₹4,500 to Ramesh Kumar
        </p>
      )}

      <div className="flex flex-col gap-5">
        {OPTIONS.map(([icon, title, detail, toast]) => (
          <button
            key={title}
            type="button"
            onClick={() => {
              onShowToast(toast);
              onClose();
            }}
            className="a-btn !justify-start !gap-4 !min-h-[84px] !py-4 !px-5 !rounded-[30px] text-left"
          >
            <Icon name={icon} className="a-ink !text-[25px]" />
            <span>
              <span className="block text-[17px] font-bold tracking-tight">{title}</span>
              <span className="a-label block font-normal tracking-normal mt-0.5">{detail}</span>
            </span>
          </button>
        ))}
      </div>
    </Sheet>
  );
};
