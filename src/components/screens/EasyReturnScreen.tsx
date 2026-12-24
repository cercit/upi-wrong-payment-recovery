import React, { useState } from 'react';
import { CaseState, when } from '../../demo';
import { Dial } from '../Dial';
import { Icon } from '../Icon';

interface Props {
  caseState: CaseState;
  paidAt: Date;
  note: string;
  onOpenUpiPin: () => void;
  onOpenDispute: () => void;
  onSeeTracker: () => void;
}

const FAQ: [string, string][] = [
  ['Will I be charged anything?', 'No. The full ₹4,500 goes back to the account it came from.'],
  [
    'What if I already sent it back?',
    'Tap "This isn\'t a mistake" and choose that reason. Your bank will check it before anything moves.',
  ],
];

export const EasyReturnScreen: React.FC<Props> = ({ caseState, paidAt, note, onOpenUpiPin, onOpenDispute, onSeeTracker }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const answered = caseState === 'returned' || caseState === 'review';

  return (
    <div className="a-screen flex-1 !gap-7">
      <p className="a-field text-[15px]">
        <Icon name="smartphone" className="a-ink text-[22px] ml-1.5" />
        <span>
          You are now <strong>Ramesh</strong>, who got the money.
        </span>
      </p>

      {answered ? (
        <div className="flex flex-col items-center pt-5 text-center">
          <Dial />
          <h2 className="a-h mt-6">
            {caseState === 'returned' ? 'You returned ₹4,500 to Suresh' : 'Thanks, we passed it on'}
          </h2>
          <p className="a-text mt-2 max-w-[34ch]">
            {caseState === 'returned'
              ? 'The case is closed. Nothing more to do.'
              : 'No money has moved. Your bank will look at it and contact you.'}
          </p>
          <button type="button" onClick={onSeeTracker} className="a-main-btn mt-6">
            See the tracker as Suresh
          </button>
        </div>
      ) : (
        <>
          <section>
            <div className="flex items-center gap-4">
              <span className="a-disc a-ink">S</span>
              <div className="min-w-0">
                <h2 className="text-[19px]">Suresh says it was a mistake</h2>
                <p className="a-label mt-1">{when(paidAt)}</p>
              </div>
            </div>
            <p className="a-well a-text px-5 py-4 mt-5">{note}</p>

            <p className="a-money text-center mt-7">₹4,500</p>
            <button type="button" id="easyReturnBtn" onClick={onOpenUpiPin} className="a-main-btn mt-5">
              <Icon name="keyboard_return" />
              Return ₹4,500 to Suresh
            </button>
            <p className="a-label text-center mt-4">You'll enter your UPI PIN. There is no fee.</p>
            <button type="button" onClick={onOpenDispute} className="a-link w-full mt-1">
              This isn't a mistake
            </button>
          </section>

          <div className="flex items-start gap-3">
            <Icon name="lock" className="a-ink text-[20px] mt-0.5" />
            <p className="a-text">
              <strong className="text-[var(--s-ink)]">It's your choice.</strong> Suresh can't see your phone number or bank details.
              We never send a link that asks for your PIN.
            </p>
          </div>

          <div>
            {FAQ.map(([q, a], i) => (
              <div key={q} className="a-row py-1.5">
                <button
                  type="button"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full min-h-[58px] flex justify-between items-center gap-3 text-[16px] font-semibold tracking-tight text-left"
                >
                  {q}
                  <span className={`a-disc a-disc-s ${openFaq === i ? 'is-in' : ''}`}>
                    <Icon name={openFaq === i ? 'expand_less' : 'expand_more'} />
                  </span>
                </button>
                {openFaq === i && <p className="a-text pb-4 pr-12">{a}</p>}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
