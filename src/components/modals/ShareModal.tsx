import React from 'react';
import { copyText } from '../../demo';
import { Icon } from '../Icon';
import { Sheet } from './Sheet';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (message: string) => void;
  amount: number;
  recipientName: string;
  utr: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
  amount,
  recipientName,
  utr,
}) => {
  if (!isOpen) return null;

  const shareText = `DEMO from a design prototype. This is not a real payment.\nAmount: ₹${amount}\nTo: ${recipientName}\nUTR: ${utr}`;

  const handleCopy = async () => {
    onShowToast(await copyText(shareText, 'Demo receipt copied'));
    onClose();
  };

  return (
    <Sheet title="Share Receipt" icon="share" onClose={onClose}>
      <div className="grid grid-cols-4 gap-2 mt-2 mb-8">
        <button
          type="button"
          onClick={handleCopy}
          className="a-act"
        >
          <span className="a-disc a-disc-l">
            <Icon name="content_copy" />
          </span>
          Copy Text
        </button>

        <button
          type="button"
          onClick={() => {
            window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, '_blank');
            onClose();
          }}
          className="a-act"
        >
          <span className="a-disc a-disc-l">
            <Icon name="chat" />
          </span>
          WhatsApp
        </button>

        <button
          type="button"
          onClick={() => {
            window.open(`sms:?body=${encodeURIComponent(shareText)}`, '_blank');
            onClose();
          }}
          className="a-act"
        >
          <span className="a-disc a-disc-l">
            <Icon name="sms" />
          </span>
          Messages
        </button>

        <button
          type="button"
          onClick={() => {
            onShowToast('Demo only: no file is made');
            onClose();
          }}
          className="a-act"
        >
          <span className="a-disc a-disc-l">
            <Icon name="picture_as_pdf" />
          </span>
          PDF Receipt
        </button>
      </div>

      <button type="button" className="a-btn" onClick={onClose}>
        Cancel
      </button>
    </Sheet>
  );
};
