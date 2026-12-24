import React, { useState } from 'react';
import { Icon } from '../Icon';
import { Sheet } from './Sheet';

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
    <Sheet title="This isn't a mistake" onClose={onClose}>
      <p className="a-text">Why did Suresh pay you ₹4,500?</p>

      <div className="flex flex-col gap-4 mt-5">
        {reasons.map((reason) => (
          <label key={reason} className="a-opt">
            <input
              type="radio"
              name="disputeReason"
              checked={selectedReason === reason}
              onChange={() => setSelectedReason(reason)}
            />
            <span>{reason}</span>
          </label>
        ))}
      </div>

      <div className="mt-6 flex items-start gap-3 a-label">
        <Icon name="info" className="a-ink text-[20px]" />
        <span>No money moves. Your bank will check with both of you.</span>
      </div>

      <div className="mt-7 flex gap-4">
        <button type="button" className="a-btn !w-auto" onClick={onClose}>
          Cancel
        </button>
        <button type="button" className="a-main-btn flex-1" onClick={handleSubmit}>
          Send to my bank
        </button>
      </div>
    </Sheet>
  );
};
