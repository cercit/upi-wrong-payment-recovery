import React, { useState } from 'react';
import { Icon } from '../Icon';
import { Sheet } from './Sheet';

interface BalanceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BalanceModal: React.FC<BalanceModalProps> = ({ isOpen, onClose }) => {
  const [pinEntered, setPinEntered] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleCheck = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPinEntered(true);
    }, 800);
  };

  return (
    <Sheet title="Bank Balance" icon="account_balance_wallet" onClose={onClose}>
      <div className="flex items-center gap-4">
        <span className="a-disc a-ink">
          <Icon name="account_balance" />
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-[16px] font-bold tracking-tight">HDFC Bank</p>
          <p className="a-label">Savings A/c •••• 4821</p>
        </div>
        <span className="a-chip">
          <i />
          Primary
        </span>
      </div>

      {pinEntered ? (
        <div className="a-well my-7 text-center px-5 py-6 animate-fadeIn">
          <p className="a-label">Available Balance</p>
          <p className="a-money !text-[38px] mt-1">₹38,940.50</p>
          <p className="a-label mt-2 flex items-center justify-center gap-1.5">
            <Icon name="sync" className="text-[16px]" />
            Demo balance
          </p>
        </div>
      ) : (
        <button type="button" onClick={handleCheck} disabled={loading} className="a-main-btn mt-8 mb-5">
          {loading ? (
            <>
              <Icon name="sync" className="animate-spin" />
              <span>Checking…</span>
            </>
          ) : (
            <>
              <Icon name="pin" />
              <span>Show balance</span>
            </>
          )}
        </button>
      )}

      <button type="button" className="a-btn" onClick={onClose}>
        Close
      </button>
    </Sheet>
  );
};
