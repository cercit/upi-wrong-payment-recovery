import React, { useState } from 'react';
import { Icon } from '../Icon';
import { Sheet } from './Sheet';

interface UpiPinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  amount: number;
  recipientName: string;
}

export const UpiPinModal: React.FC<UpiPinModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  amount,
  recipientName,
}) => {
  const [pin, setPin] = useState<string>('');
  const [showPin, setShowPin] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleKeyPress = (num: string) => {
    if (pin.length < 6) {
      setPin((prev) => prev + num);
      setError(null);
    }
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
    setError(null);
  };

  const handleSubmit = () => {
    if (pin.length < 4) {
      setError('Please enter your 4 or 6-digit UPI PIN');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess();
      setPin('');
      onClose();
    }, 1200);
  };

  return (
    <Sheet
      title={
        <span className="text-[17px]">
          UPI PIN
          <span className="sr-only">|</span>
          <span className="a-label block font-normal tracking-normal mt-0.5">Axis Bank •••• 9012</span>
        </span>
      }
      onClose={onClose}
    >
      {/* Transaction Summary Header */}
      <div className="text-center -mt-1">
        <p className="a-text">
          Returning to <strong className="text-[var(--s-ink)]">{recipientName}</strong>
        </p>
        <p className="a-money mt-1">₹{amount.toLocaleString('en-IN')}</p>
        <p className="a-chip mt-3">
          <i />
          Demo: any 4 digits will work
        </p>
      </div>

      {/* PIN Input Stage */}
      <div className="mt-6 flex flex-col items-center">
        <div className="flex items-center justify-between w-full max-w-[256px]">
          <span className="a-label">Enter UPI PIN</span>
          <button type="button" onClick={() => setShowPin(!showPin)} className="a-link">
            <Icon name={showPin ? 'visibility_off' : 'visibility'} className="text-[18px]" />
            {showPin ? 'Hide' : 'Show'}
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex items-center justify-between w-full max-w-[256px] mt-1">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <span key={idx} className="a-pin">
              {pin.length > idx ? showPin ? pin[idx] : <i /> : null}
            </span>
          ))}
        </div>

        {error && <p className="text-[14px] text-[var(--s-bad)] mt-3 font-medium">{error}</p>}

        {/* Keypad */}
        <div className="a-keys mt-7">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <button key={digit} type="button" onClick={() => handleKeyPress(digit)} className="a-key">
              {digit}
            </button>
          ))}
          <button type="button" aria-label="Delete last digit" onClick={handleDelete} className="a-key">
            <Icon name="backspace" className="text-[22px]" />
          </button>
          <button type="button" onClick={() => handleKeyPress('0')} className="a-key">
            0
          </button>
          <button
            type="button"
            aria-label="Confirm PIN"
            onClick={handleSubmit}
            disabled={isSubmitting || pin.length < 4}
            className="a-key a-key-ok"
          >
            {isSubmitting ? <Icon name="refresh" className="text-[24px] animate-spin" /> : <Icon name="check" className="text-[27px]" />}
          </button>
        </div>
      </div>
    </Sheet>
  );
};
