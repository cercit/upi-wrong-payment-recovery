import React from 'react';
import { copyText } from '../../demo';
import { Icon } from '../Icon';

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
    <div className="fixed inset-0 z-[100] flex flex-col justify-end bg-[#27313f]/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-t-3xl p-5 shadow-2xl w-full max-w-lg mx-auto pb-safe">
        <div className="flex items-center justify-between pb-3 border-b border-[#e6eeff]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#eff4ff] text-[#470085] flex items-center justify-center">
              <Icon name="share" className="text-[18px]" />
            </div>
            <h3 className="text-base font-bold text-[#121c2a]">Share Receipt</h3>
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

        <div className="grid grid-cols-4 gap-3 my-5">
          <button
            type="button"
            onClick={handleCopy}
            className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-[#eff4ff] hover:bg-[#dee9fc] active:scale-95 transition-all text-center"
          >
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#470085] shadow-xs">
              <Icon name="content_copy" className="text-[20px]" />
            </div>
            <span className="text-xs font-semibold text-[#121c2a]">Copy Text</span>
          </button>

          <button
            type="button"
            onClick={() => {
              window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, '_blank');
              onClose();
            }}
            className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-[#eff4ff] hover:bg-[#dee9fc] active:scale-95 transition-all text-center"
          >
            <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-xs">
              <Icon name="chat" className="text-[20px]" />
            </div>
            <span className="text-xs font-semibold text-[#121c2a]">WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={() => {
              window.open(`sms:?body=${encodeURIComponent(shareText)}`, '_blank');
              onClose();
            }}
            className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-[#eff4ff] hover:bg-[#dee9fc] active:scale-95 transition-all text-center"
          >
            <div className="w-10 h-10 rounded-full bg-[#5f259f] flex items-center justify-center text-white shadow-xs">
              <Icon name="sms" className="text-[20px]" />
            </div>
            <span className="text-xs font-semibold text-[#121c2a]">Messages</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onShowToast('Demo only: no file is made');
              onClose();
            }}
            className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-[#eff4ff] hover:bg-[#dee9fc] active:scale-95 transition-all text-center"
          >
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#ba1a1a] shadow-xs">
              <Icon name="picture_as_pdf" className="text-[20px]" />
            </div>
            <span className="text-xs font-semibold text-[#121c2a]">PDF Receipt</span>
          </button>
        </div>

        <button
          type="button"
          className="w-full py-3 rounded-full bg-[#eff4ff] text-[#121c2a] text-sm font-semibold hover:bg-[#dee9fc] transition-colors"
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};
