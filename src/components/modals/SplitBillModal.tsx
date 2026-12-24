import React, { useState } from 'react';
import { Icon } from '../Icon';
import { Sheet } from './Sheet';
import { SURESH_UPI, copyText } from '../../demo';

interface SplitBillModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalAmount: number;
  onShowToast: (message: string) => void;
}

export const SplitBillModal: React.FC<SplitBillModalProps> = ({
  isOpen,
  onClose,
  totalAmount,
  onShowToast,
}) => {
  const [peopleCount, setPeopleCount] = useState<number>(3);
  const [splitEqually, setSplitEqually] = useState<boolean>(true);

  if (!isOpen) return null;

  const perPerson = Math.round(totalAmount / peopleCount);

  return (
    <Sheet title="Split the bill" icon="call_split" onClose={onClose}>
      <div className="text-center">
        <p className="a-label">Total Transaction Amount</p>
        <p className="a-money mt-1">₹{totalAmount.toLocaleString('en-IN')}</p>
      </div>

      {/* Counter */}
      <div className="mt-7 flex items-center justify-between gap-3">
        <span className="text-[16px] font-semibold tracking-tight">Number of people</span>
        <div className="flex items-center gap-1 p-1.5 rounded-full shadow-[var(--s-in-1)]">
          <button
            type="button"
            aria-label="Fewer people"
            onClick={() => setPeopleCount((c) => Math.max(2, c - 1))}
            className="a-disc !w-11 !h-11 !shadow-[var(--s-knob)] !bg-[var(--s-face)] active:!shadow-[var(--s-in-1)] text-[20px]"
          >
            -
          </button>
          <span className="text-[19px] font-bold w-10 text-center tabular-nums" aria-live="polite">
            {peopleCount}
          </span>
          <button
            type="button"
            aria-label="More people"
            onClick={() => setPeopleCount((c) => Math.min(10, c + 1))}
            className="a-disc !w-11 !h-11 !shadow-[var(--s-knob)] !bg-[var(--s-face)] active:!shadow-[var(--s-in-1)] text-[20px]"
          >
            +
          </button>
        </div>
      </div>

      <div className="a-well mt-6 p-5 flex items-center justify-between gap-3">
        <div>
          <p className="a-label">Each person owes</p>
          <p className="text-[25px] font-bold tracking-tight leading-tight tabular-nums">₹{perPerson.toLocaleString('en-IN')}</p>
        </div>
        <button
          type="button"
          onClick={async () => {
            onShowToast(
              await copyText(
                `Demo message from a design prototype, please do not pay. Your share of ₹${totalAmount} is ₹${perPerson}, to ${SURESH_UPI}.`,
                'Demo message copied'
              )
            );
            onClose();
          }}
          className="a-btn !w-auto !min-h-[46px] !px-5 !text-[15px] whitespace-nowrap"
        >
          Copy message
        </button>
      </div>

      <button type="button" className="a-main-btn mt-7" onClick={onClose}>
        Done
      </button>
    </Sheet>
  );
};
