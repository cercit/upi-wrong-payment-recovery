import React, { useState } from 'react';
import { Icon } from '../Icon';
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
    <div className="fixed inset-0 z-[100] flex flex-col justify-end bg-[#27313f]/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-t-3xl p-5 shadow-2xl w-full max-w-lg mx-auto pb-safe">
        <div className="flex items-center justify-between pb-3 border-b border-[#e6eeff]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#eff4ff] text-[#470085] flex items-center justify-center">
              <Icon name="call_split" className="text-[18px]" />
            </div>
            <h3 className="text-base font-bold text-[#121c2a]">Split the bill</h3>
          </div>
          <button
            type="button"
            aria-label="Close"
            className="w-10 h-10 rounded-full bg-[#eff4ff] flex items-center justify-center text-[#121c2a]"
            onClick={onClose}
          >
            <Icon name="close" className="text-[18px]" />
          </button>
        </div>

        <div className="mt-4 p-4 rounded-xl bg-[#eff4ff] text-center">
          <p className="text-xs text-[#4b4452]">Total Transaction Amount</p>
          <p className="text-2xl font-black text-[#470085]">₹{totalAmount.toLocaleString('en-IN')}</p>
        </div>

        {/* Counter */}
        <div className="mt-4 flex items-center justify-between p-3.5 rounded-xl border border-[#e6eeff]">
          <span className="text-sm font-semibold text-[#121c2a]">Number of people</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPeopleCount((c) => Math.max(2, c - 1))}
              className="w-8 h-8 rounded-full bg-[#eff4ff] text-[#470085] font-bold flex items-center justify-center active:scale-90"
            >
              -
            </button>
            <span className="text-base font-bold text-[#121c2a] w-5 text-center">
              {peopleCount}
            </span>
            <button
              type="button"
              onClick={() => setPeopleCount((c) => Math.min(10, c + 1))}
              className="w-8 h-8 rounded-full bg-[#eff4ff] text-[#470085] font-bold flex items-center justify-center active:scale-90"
            >
              +
            </button>
          </div>
        </div>

        <div className="mt-4 p-4 rounded-xl bg-[#6cf8bb]/20 border border-[#006c49]/20 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#005236] font-medium">Each person owes</p>
            <p className="text-xl font-extrabold text-[#006c49]">₹{perPerson.toLocaleString('en-IN')}</p>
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
            className="px-4 py-2 rounded-full bg-[#006c49] text-white text-xs font-bold shadow-sm active:scale-95"
          >
            Copy message
          </button>
        </div>

        <button
          type="button"
          className="w-full mt-4 py-3 rounded-full bg-[#470085] text-white text-sm font-semibold shadow-md active:scale-98"
          onClick={onClose}
        >
          Done
        </button>
      </div>
    </div>
  );
};
