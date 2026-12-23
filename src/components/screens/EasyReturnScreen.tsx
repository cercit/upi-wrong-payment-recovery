import React, { useState } from 'react';
import { CaseState, when } from '../../demo';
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
    <div className="flex flex-col w-full pb-8 px-4 space-y-3">
      <p className="bg-[#121c2a] text-white rounded-xl px-3.5 py-2.5 text-[13px] leading-snug flex items-center gap-2.5">
        <Icon name="smartphone" className="text-[20px] text-[#6ffbbe]" />
        <span>
          You are now <strong>Ramesh</strong>, who got the money.
        </span>
      </p>

      {answered ? (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#e6eeff] text-center">
          <span className="w-14 h-14 rounded-full bg-[#006c49] text-white inline-flex items-center justify-center">
            <Icon name="check" className="text-[30px]" />
          </span>
          <h2 className="text-lg font-bold mt-3">
            {caseState === 'returned' ? 'You returned ₹4,500 to Suresh' : 'Thanks, we passed it on'}
          </h2>
          <p className="text-[13px] text-[#4b4452] mt-1 leading-relaxed">
            {caseState === 'returned'
              ? 'The case is closed. Nothing more to do.'
              : 'No money has moved. Your bank will look at it and contact you.'}
          </p>
          <button
            type="button"
            onClick={onSeeTracker}
            className="w-full mt-4 h-12 bg-[#470085] hover:bg-[#5f259f] text-white rounded-full text-sm font-bold shadow-md active:scale-98 transition-all"
          >
            See the tracker as Suresh
          </button>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#e6eeff]">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#ffddb8] text-[#653e00] flex items-center justify-center font-bold flex-shrink-0">
                S
              </div>
              <div className="min-w-0">
                <h2 className="text-base font-bold leading-snug">Suresh says it was a mistake</h2>
                <p className="text-[13px] text-[#4b4452]">{when(paidAt)}</p>
              </div>
            </div>
            <p className="bg-[#eff4ff] rounded-xl p-3 mt-3 text-[13px] leading-relaxed border border-[#d9e3f6]/60">{note}</p>

            <p className="text-center text-3xl text-[#470085] font-black mt-4 font-currency">₹4,500</p>
            <button
              type="button"
              id="easyReturnBtn"
              onClick={onOpenUpiPin}
              className="w-full mt-3 h-12 bg-[#470085] hover:bg-[#5f259f] active:scale-98 transition-all text-white rounded-full flex items-center justify-center gap-2 shadow-md text-sm font-bold"
            >
              <Icon name="keyboard_return" className="text-[20px]" />
              Return ₹4,500 to Suresh
            </button>
            <p className="text-center text-[12px] text-[#4b4452] mt-2">You'll enter your UPI PIN. There is no fee.</p>
            <button
              type="button"
              onClick={onOpenDispute}
              className="w-full h-11 mt-1 text-[13px] text-[#470085] font-bold"
            >
              This isn't a mistake
            </button>
          </div>

          <div className="bg-[#e6eeff] rounded-2xl p-4 border border-[#d9e3f6]/60 flex items-start gap-3">
            <Icon name="lock" className="text-[20px] text-[#470085] mt-0.5" />
            <p className="text-[13px] text-[#4b4452] leading-relaxed">
              <strong className="text-[#121c2a]">It's your choice.</strong> Suresh can't see your phone number or bank details.
              We never send a link that asks for your PIN.
            </p>
          </div>

          <div className="bg-white rounded-2xl px-4 py-1 shadow-sm border border-[#e6eeff]">
            {FAQ.map(([q, a], i) => (
              <div key={q} className="border-b border-[#eff4ff] last:border-0">
                <button
                  type="button"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full min-h-12 flex justify-between items-center gap-2 text-[13px] font-semibold text-left"
                >
                  {q}
                  <Icon name={openFaq === i ? 'expand_less' : 'expand_more'} className="text-[20px] text-[#4b4452]" />
                </button>
                {openFaq === i && <p className="text-[13px] text-[#4b4452] pb-3 leading-relaxed">{a}</p>}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
