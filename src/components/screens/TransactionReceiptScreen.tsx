import React, { useEffect, useState } from 'react';
import { CaseState, RAMESH_UPI, TXN_ID, UTR, copyText, fastPathLeft, when } from '../../demo';
import { Icon } from '../Icon';

interface Props {
  caseState: CaseState;
  paidAt: Date;
  onRecover: () => void;
  onSeeCase: () => void;
  onShowToast: (message: string) => void;
  onOpenSplitBill: () => void;
  onOpenCheckBalance: () => void;
  onOpenShareModal: () => void;
}

const BANNER: Record<CaseState, [string, string]> = {
  none: ['Sent to the wrong person?', 'Ask for it back in one step. Ramesh has to agree, so sooner is better.'],
  requested: ['You asked for this back', 'Ramesh has your request. You can follow it any time.'],
  returned: ['Money returned', 'Ramesh sent back the full ₹4,500. This case is closed.'],
  review: ["With Ramesh's bank", "Ramesh said it wasn't a mistake, so his bank is checking."],
};

export const TransactionReceiptScreen: React.FC<Props> = ({
  caseState,
  paidAt,
  onRecover,
  onSeeCase,
  onShowToast,
  onOpenSplitBill,
  onOpenCheckBalance,
  onOpenShareModal,
}) => {
  const [now, setNow] = useState(() => new Date());
  const [showExplainer, setShowExplainer] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  const copy = async (text: string, label: string) => onShowToast(await copyText(text, `${label} copied`));
  const [title, body] = BANNER[caseState];
  const noCase = caseState === 'none';

  const details: [string, string, string | null][] = [
    ['UPI transaction ID', TXN_ID, TXN_ID],
    ['UTR number', UTR, UTR],
    ['Paid from', 'HDFC Bank •••• 4821', null],
  ];
  const actions: [string, string, () => void][] = [
    ['share', 'Share receipt', onOpenShareModal],
    ['call_split', 'Split bill', onOpenSplitBill],
    ['account_balance_wallet', 'Check balance', onOpenCheckBalance],
  ];

  return (
    <div className="flex flex-col w-full px-4 space-y-3 pb-8">
      <div className="relative overflow-hidden bg-white rounded-2xl shadow-sm p-4 border border-[#e6eeff] flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-full bg-[#006c49] flex items-center justify-center shadow-md mb-2">
          <Icon name="check" className="text-white text-[30px]" />
        </div>
        <span className="text-[13px] text-[#006c49] font-bold mb-1">Payment successful</span>
        <div className="text-[34px] leading-tight text-[#121c2a] font-extrabold tracking-tight font-currency">₹4,500</div>
        <p className="text-[13px] text-[#4b4452] mt-0.5">{when(paidAt)}</p>

        <div className="w-full text-left mt-4 bg-[#eff4ff] rounded-xl p-3 border border-[#d9e3f6]/60 flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-[#eedbff] flex items-center justify-center text-[#470085] font-bold text-sm flex-shrink-0">
            RK
          </div>
          <div className="min-w-0">
            <p className="text-[12px] text-[#4b4452]">Paid to</p>
            <p className="text-sm text-[#121c2a] font-semibold leading-tight">Ramesh Kumar</p>
            <p className="text-[13px] text-[#4b4452] break-all">{RAMESH_UPI}</p>
          </div>
        </div>
      </div>

      {/* P0: One-tap Recover (PRD 8.1) */}
      <div className="relative overflow-hidden bg-gradient-to-br from-white via-[#eff4ff] to-[#e6eeff] rounded-2xl shadow-sm p-4 border border-[#e6eeff]">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ffb95f] via-[#5f259f] to-[#006c49]" />
        <h2 className="text-base text-[#121c2a] font-bold leading-snug mt-1">{title}</h2>
        <p className="text-[13px] text-[#4b4452] leading-relaxed mt-1">{body}</p>

        {noCase && (
          <p className="inline-flex items-center gap-1 bg-[#d9e3f6] px-2.5 py-1 rounded-full text-[#121c2a] text-[12px] font-medium mt-3">
            <Icon name="timer" className="text-[15px] text-[#653e00]" />
            Fast path: {fastPathLeft(paidAt, now)}
          </p>
        )}

        <button
          type="button"
          id="recover-cta-btn"
          onClick={noCase ? onRecover : onSeeCase}
          className="w-full mt-3 flex items-center justify-center gap-2 py-3.5 px-3 rounded-full shadow-md active:scale-98 transition-all bg-[#470085] hover:bg-[#5f259f] text-white text-sm font-bold"
        >
          <Icon name={noCase ? 'undo' : 'timeline'} className="text-[19px]" />
          {noCase ? 'Recover payment' : 'See your case'}
        </button>

        <button
          type="button"
          onClick={() => setShowExplainer(!showExplainer)}
          aria-expanded={showExplainer}
          className="mt-2 -mb-1 py-2 flex items-center gap-1 text-[#470085] text-[13px] font-semibold"
        >
          How does this work?
          <Icon name={showExplainer ? 'expand_less' : 'expand_more'} className="text-[18px]" />
        </button>
        {showExplainer && (
          <ol className="mt-1 p-3 bg-[#d9e3f6]/60 rounded-xl text-[#121c2a] text-[13px] leading-relaxed space-y-1.5 list-decimal list-inside">
            <li>We send Ramesh a request with the payment details filled in.</li>
            <li>He can return the money in one tap, with his own UPI PIN.</li>
            <li>If he doesn't reply in 48 hours, the case moves to his bank.</li>
            <li className="list-none text-[#4b4452]">
              Nobody can promise the money comes back. You will always see who has your case.
            </li>
          </ol>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-4 border border-[#e6eeff]">
        <h2 className="text-sm text-[#121c2a] font-bold pb-2 border-b border-[#e6eeff]">Payment details</h2>
        {details.map(([label, value, copyText]) => (
          <div key={label} className="flex items-center justify-between min-h-11 text-[13px]">
            <span className="text-[#4b4452]">{label}</span>
            <span className="flex items-center font-medium text-[#121c2a]">
              {value}
              {copyText && (
                <button
                  type="button"
                  aria-label={`Copy ${label}`}
                  onClick={() => copy(copyText, label)}
                  className="w-10 h-10 -mr-2.5 flex items-center justify-center text-[#4b4452] hover:text-[#470085]"
                >
                  <Icon name="content_copy" className="text-[18px]" />
                </button>
              )}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {actions.map(([icon, label, onClick]) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            className="flex flex-col items-center justify-center p-3 bg-white hover:bg-[#eff4ff] rounded-2xl border border-[#e6eeff] active:scale-95 transition-all text-center"
          >
            <span className="w-9 h-9 rounded-full bg-[#eff4ff] flex items-center justify-center text-[#470085] mb-1">
              <Icon name={icon} className="text-[19px]" />
            </span>
            <span className="text-[12px] text-[#121c2a] font-semibold">{label}</span>
          </button>
        ))}
      </div>

      <p className="p-3 bg-[#eff4ff] rounded-xl text-[#4b4452] text-center text-[12px] leading-relaxed border border-[#d9e3f6]/40">
        Concept demo for a case study. No real money moves, and this is not a PhonePe app.
      </p>
    </div>
  );
};
