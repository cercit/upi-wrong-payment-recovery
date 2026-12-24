import React, { useEffect, useRef, useState } from 'react';
import { CaseState, RAMESH_UPI, when } from '../../demo';
import { Dial } from '../Dial';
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
  const scamNotice = useRef<HTMLDivElement>(null);

  // The fraud advice can open below the sending bar, so bring it into view
  useEffect(() => {
    if (isScam) scamNotice.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [isScam]);

  // PRD AC-1.5: one open case per payment
  if (caseState !== 'none' && !sending) {
    return (
      <div className="a-screen items-center text-center !gap-0 !pt-14">
        <Dial icon="assignment_turned_in" />
        <h2 className="a-h mt-6">You already have a case for this payment</h2>
        <p className="a-text mt-2 max-w-[34ch]">Each payment can have one open case, so Ramesh isn't asked twice.</p>
        <button type="button" onClick={onSeeCase} className="a-main-btn mt-6">
          See your case
        </button>
      </div>
    );
  }

  const send = () => {
    setSending(true);
    setTimeout(onSend, 900);
  };

  return (
    <>
      <div className="a-screen flex-1">
        <section>
          <p className="a-label">Filled in from your payment</p>
          <p className="a-money mt-1">₹4,500</p>
          <div className="a-field mt-5">
            <span className="a-disc a-ink">RK</span>
            <div className="min-w-0 leading-snug">
              <p className="text-[16px] font-bold tracking-tight">Ramesh Kumar</p>
              <p className="a-label break-all">{RAMESH_UPI}</p>
              <p className="a-label">{when(paidAt)}</p>
            </div>
          </div>
        </section>

        <fieldset className="min-w-0">
          <legend className="sr-only">What happened?</legend>
          <h2 className="text-[17px] mb-4">What happened?</h2>
          <div className="flex flex-col gap-3.5 md:gap-4">
            {REASONS.map((r) => (
              <label key={r.id} className="a-opt">
                <Icon name={r.icon} className="text-[21px]" />
                <span className="flex-1">{r.title}</span>
                <input type="radio" name="recovery_reason" checked={reason === r.id} onChange={() => setReason(r.id)} />
              </label>
            ))}
          </div>
        </fieldset>

        {isScam ? (
          /* PRD AC-1.4: a scam never becomes a return request */
          <div ref={scamNotice} className="a-scam a-well p-5 flex items-start gap-3.5" role="status">
            <Icon name="warning" fill className="text-[24px] text-[var(--s-warn)]" />
            <div>
              <h2 className="text-[17px] pt-0.5">Report it as fraud instead</h2>
              <p className="a-text mt-1.5">
                Call the national cyber fraud helpline on 1930, or report it at cybercrime.gov.in. The first hour matters most.
                We won't send a message to the person who cheated you.
              </p>
            </div>
          </div>
        ) : (
          <section>
            <div className="flex items-center justify-between mb-4">
              <label htmlFor="recovery-note" className="text-[17px] font-bold tracking-tight">
                Message to Ramesh
              </label>
              <span className="a-label tabular-nums">{note.length}/200</span>
            </div>
            <textarea
              id="recovery-note"
              maxLength={200}
              rows={4}
              value={note}
              onChange={(e) => onNoteChange(e.target.value)}
              className="a-well"
            />
            <div className="flex items-start gap-3 mt-5">
              <Icon name="lock" className="a-ink text-[20px] mt-0.5" />
              <p className="a-label">
                Ramesh sees the amount, your first name, the date and this message. He never sees your phone number or bank details.
              </p>
            </div>
          </section>
        )}
      </div>

      <div className="a-send">
        {isScam ? (
          <button type="button" onClick={onBackToReceipt} className="a-main-btn">
            Back to the receipt
          </button>
        ) : (
          <button type="button" id="confirm-recovery-btn" onClick={send} disabled={sending} className="a-main-btn">
            {sending ? (
              <>
                <span className="w-[18px] h-[18px] border-2 border-current/30 border-t-current rounded-full animate-spin" />
                Sending…
              </>
            ) : (
              'Send request to Ramesh'
            )}
          </button>
        )}
      </div>
    </>
  );
};
