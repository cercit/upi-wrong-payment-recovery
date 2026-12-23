import React from 'react';
import { Icon } from '../Icon';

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
    <div className="fixed inset-0 z-[100] flex flex-col justify-end bg-[#27313f]/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-t-3xl p-5 shadow-2xl w-full max-w-lg mx-auto max-h-[85vh] overflow-y-auto pb-safe">
        <div className="flex items-center justify-between pb-3 border-b border-[#e6eeff]">
          <h3 className="text-base font-bold text-[#121c2a]">{caseId ? 'Help with your case' : 'Help'}</h3>
          <button
            type="button"
            aria-label="Close"
            className="w-10 h-10 rounded-full bg-[#eff4ff] flex items-center justify-center text-[#121c2a] hover:bg-[#dee9fc]"
            onClick={onClose}
          >
            <Icon name="close" className="text-[18px]" />
          </button>
        </div>

        {caseId && (
          <p className="mt-4 p-3 rounded-xl bg-[#eff4ff] border border-[#d9e3f6] text-[13px]">
            Case <strong>{caseId}</strong>, ₹4,500 to Ramesh Kumar
          </p>
        )}

        <div className="space-y-3 mt-4">
          {OPTIONS.map(([icon, title, detail, toast]) => (
            <button
              key={title}
              type="button"
              onClick={() => {
                onShowToast(toast);
                onClose();
              }}
              className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#e6eeff] hover:border-[#470085] hover:bg-[#eff4ff] transition-all text-left"
            >
              <span className="w-10 h-10 rounded-full bg-[#eff4ff] text-[#470085] flex items-center justify-center flex-shrink-0">
                <Icon name={icon} className="text-[20px]" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-[#121c2a]">{title}</span>
                <span className="block text-[13px] text-[#4b4452]">{detail}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
