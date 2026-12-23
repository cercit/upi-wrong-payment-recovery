import React, { useState } from 'react';
import { Icon } from '../Icon';

interface DisputeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (reason: string) => void;
}

export const DisputeModal: React.FC<DisputeModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [selectedReason, setSelectedReason] = useState<string>(
    'It was for goods, services or rent'
  );

  if (!isOpen) return null;

  const reasons = [
    'It was for goods, services or rent',
    'I already sent it back another way',
    'We know each other and agreed on it',
  ];

  const handleSubmit = () => {
    onSubmit(selectedReason);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col justify-end bg-[#27313f]/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-t-3xl p-5 shadow-2xl w-full max-w-lg mx-auto max-h-[85vh] overflow-y-auto pb-safe">
        <div className="flex items-center justify-between pb-2 border-b border-[#e6eeff]">
          <h3 className="text-base font-bold text-[#121c2a]">
            This isn't a mistake
          </h3>
          <button
            type="button"
            aria-label="Close"
            className="w-10 h-10 rounded-full bg-[#eff4ff] flex items-center justify-center text-[#121c2a] hover:bg-[#dee9fc]"
            onClick={onClose}
          >
            <Icon name="close" className="text-[18px]" />
          </button>
        </div>

        <p className="text-sm text-[#4b4452] mt-3">
          Why did Suresh pay you ₹4,500?
        </p>

        <div className="space-y-2 mt-4">
          {reasons.map((reason) => (
            <label
              key={reason}
              className={`flex items-start gap-3 p-3.5 rounded-xl cursor-pointer transition-all border ${
                selectedReason === reason
                  ? 'bg-[#eedbff]/30 border-[#470085]'
                  : 'bg-[#eff4ff] border-transparent hover:bg-[#e6eeff]'
              }`}
            >
              <input
                type="radio"
                name="disputeReason"
                checked={selectedReason === reason}
                onChange={() => setSelectedReason(reason)}
                className="accent-[#470085] w-4 h-4 mt-0.5"
              />
              <span className="text-sm text-[#121c2a] leading-tight font-medium">
                {reason}
              </span>
            </label>
          ))}
        </div>

        <div className="mt-5 p-3 rounded-xl bg-[#eff4ff] flex items-start gap-2 text-xs text-[#4b4452]">
          <Icon name="info" className="text-[#470085] text-[18px] shrink-0 mt-0.5" />
          <span>
            No money moves. Your bank will check with both of you.
          </span>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            className="flex-1 py-3 rounded-full bg-[#eff4ff] hover:bg-[#dee9fc] text-[#121c2a] text-sm font-semibold transition-colors"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className="flex-1 py-3 rounded-full bg-[#5f259f] hover:bg-[#470085] text-white text-sm font-semibold shadow-md active:scale-98 transition-all"
            onClick={handleSubmit}
          >
            Send to my bank
          </button>
        </div>
      </div>
    </div>
  );
};
