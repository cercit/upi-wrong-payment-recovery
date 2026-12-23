import React, { useState } from 'react';
import { CaseState, RAMESH_UPI, when } from '../../demo';
import { Icon } from '../Icon';

interface Props {
  caseState: CaseState;
  paidAt: Date;
  note: string;
  onNoteChange: (note: string) => void;
  onSend: () => void;
  onSeeCase: () => void;
  onBackToReceipt: () => void;
}

const REASONS = [
  { id: 'typo', title: 'I typed the wrong UPI ID', icon: 'keyboard' },
  { id: 'contact', title: 'I picked the wrong contact', icon: 'contacts' },
  { id: 'twice', title: 'I paid twice', icon: 'content_copy' },
  { id: 'scam', title: 'This was a scam', icon: 'warning' },
];

const MAIN_BUTTON =
  'w-full h-12 text-white rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-md active:scale-99 transition-all bg-[#470085] hover:bg-[#5f259f]';

export const RecoveryRequestScreen: React.FC<Props> = ({
  caseState,
  paidAt,
  note,
  onNoteChange,
  onSend,
  onSeeCase,
  onBackToReceipt,
}) => {
  const [reason, setReason] = useState('typo');
  const [sending, setSending] = useState(false);
  const isScam = reason === 'scam';

  // PRD AC-1.5: one open case per payment
  if (caseState !== 'none' && !sending) {
    return (
      <div className="px-4 pt-1">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#e6eeff] text-center">
          <Icon name="assignment_turned_in" className="text-[34px] text-[#470085]" />
          <h2 className="text-base font-bold mt-2">You already have a case for this payment</h2>
          <p className="text-[13px] text-[#4b4452] mt-1 leading-relaxed">Each payment can have one open case, so Ramesh isn't asked twice.</p>
          <button type="button" onClick={onSeeCase} className={`${MAIN_BUTTON} mt-4`}>
            See your case
          </button>
        </div>
      </div>
    );
  }

  const send = () => {
    setSending(true);
    setTimeout(onSend, 900);
  };

  return (
    <div className="flex flex-col w-full pb-24">
      <div className="px-4 pt-1 flex flex-col gap-3">
        <div className="w-full bg-white rounded-2xl p-4 shadow-sm border border-[#e6eeff]">
          <p className="text-[12px] text-[#4b4452] font-medium">Filled in from your payment</p>
          <p className="text-3xl text-[#470085] font-extrabold tracking-tight font-currency mt-1">₹4,500</p>
          <div className="flex items-center gap-3 mt-3 pt-3 border-t border-[#e6eeff]">
            <div className="w-11 h-11 rounded-full bg-[#eedbff] flex items-center justify-center text-[#470085] font-bold flex-shrink-0">
              RK
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold">Ramesh Kumar</p>
              <p className="text-[13px] text-[#4b4452] break-all">{RAMESH_UPI}</p>
              <p className="text-[13px] text-[#4b4452]">{when(paidAt)}</p>
            </div>
          </div>
        </div>

        <fieldset className="w-full bg-white rounded-2xl p-4 shadow-sm border border-[#e6eeff]">
          <legend className="sr-only">What happened?</legend>
          <h2 className="text-sm font-bold mb-3">What happened?</h2>
          <div className="flex flex-col gap-2">
            {REASONS.map((r) => {
              const on = reason === r.id;
              return (
                <label
                  key={r.id}
                  className={`flex items-center gap-3 px-3 min-h-12 rounded-xl cursor-pointer transition-all border ${
                    on ? 'bg-[#eedbff]/30 border-[#470085]' : 'bg-[#eff4ff] border-transparent hover:bg-[#e6eeff]'
                  }`}
                >
                  <Icon name={r.icon} className={`text-[20px] ${on ? 'text-[#470085]' : 'text-[#4b4452]'}`} />
                  <span className="text-[13px] font-semibold flex-1">{r.title}</span>
                  <input
                    type="radio"
                    name="recovery_reason"
                    checked={on}
                    onChange={() => setReason(r.id)}
                    className="accent-[#470085] w-4 h-4 flex-shrink-0"
                  />
                </label>
              );
            })}
          </div>
        </fieldset>

        {isScam ? (
          /* PRD AC-1.4: a scam never becomes a return request */
          <div className="w-full bg-[#ffddb8] rounded-2xl p-4 border border-[#ffb95f]/50" role="status">
            <h2 className="text-sm font-bold text-[#2a1700]">Report it as fraud instead</h2>
            <p className="text-[13px] text-[#4a2d00] mt-1 leading-relaxed">
              Call the national cyber fraud helpline on 1930, or report it at cybercrime.gov.in. The first hour matters most.
              We won't send a message to the person who cheated you.
            </p>
          </div>
        ) : (
          <>
            <div className="w-full bg-white rounded-2xl p-4 shadow-sm border border-[#e6eeff]">
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="recovery-note" className="text-sm font-bold">
                  Message to Ramesh
                </label>
                <span className="text-[12px] text-[#4b4452]">{note.length}/200</span>
              </div>
              <textarea
                id="recovery-note"
                maxLength={200}
                rows={3}
                value={note}
                onChange={(e) => onNoteChange(e.target.value)}
                className="w-full bg-[#eff4ff] rounded-xl p-3 border border-[#d9e3f6] focus:bg-white focus:border-[#470085] resize-none text-[14px] outline-none leading-relaxed"
              />
            </div>
            <div className="w-full bg-[#eff4ff] rounded-xl p-3 flex items-start gap-2.5 border border-[#d9e3f6]/60">
              <Icon name="lock" className="text-[19px] text-[#470085] mt-0.5" />
              <p className="text-[13px] text-[#4b4452] leading-relaxed">
                Ramesh sees the amount, your first name, the date and this message. He never sees your phone number or bank details.
              </p>
            </div>
          </>
        )}
      </div>

      <div className="fixed bottom-16 left-0 right-0 mx-auto max-w-[440px] z-30 bg-[#f8f9ff]/95 backdrop-blur-md px-4 py-3 border-t border-[#e6eeff]">
        {isScam ? (
          <button type="button" onClick={onBackToReceipt} className={MAIN_BUTTON}>
            Back to the receipt
          </button>
        ) : (
          <button type="button" id="confirm-recovery-btn" onClick={send} disabled={sending} className={MAIN_BUTTON}>
            {sending ? (
              <>
                <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Sending…
              </>
            ) : (
              'Send request to Ramesh'
            )}
          </button>
        )}
      </div>
    </div>
  );
};
