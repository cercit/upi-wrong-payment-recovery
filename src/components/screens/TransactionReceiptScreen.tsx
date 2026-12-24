import React, { useEffect, useState } from 'react';
import { CaseState, RAMESH_UPI, TXN_ID, UTR, copyText, fastPathLeft, when } from '../../demo';
import { Dial } from '../Dial';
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
    <div className="a-screen">
      <section className="flex flex-col items-center text-center">
        <div className="a-paid">
          <Dial />
          <div>
            <p className="a-paid-state text-[15px] font-semibold text-[color-mix(in_srgb,var(--s-ok)_78%,var(--s-ink))]">Payment successful</p>
            <p className="a-money mt-1">₹4,500</p>
            <p className="a-label mt-1.5">{when(paidAt)}</p>
          </div>
        </div>

        <div className="a-field w-full text-left mt-5">
          <span className="a-disc a-ink">RK</span>
          <div className="min-w-0 leading-snug">
            <p className="a-label">Paid to</p>
            <p className="text-[16px] font-bold tracking-tight">Ramesh Kumar</p>
            <p className="a-label break-all">{RAMESH_UPI}</p>
          </div>
        </div>
      </section>

      {/* P0: One-tap Recover (PRD 8.1) */}
      <section>
        <h2 className="a-h">{title}</h2>
        <p className="a-text mt-2">{body}</p>

        {noCase && (
          <p className="a-chip mt-3.5">
            <Icon name="timer" className="a-ink text-[17px]" />
            Fast path: {fastPathLeft(paidAt, now)}
          </p>
        )}

        <button type="button" id="recover-cta-btn" onClick={noCase ? onRecover : onSeeCase} className="a-main-btn mt-4">
          <Icon name={noCase ? 'undo' : 'timeline'} />
          {noCase ? 'Recover payment' : 'See your case'}
        </button>

        <button
          type="button"
          onClick={() => setShowExplainer(!showExplainer)}
          aria-expanded={showExplainer}
          className="a-link w-full mt-3"
        >
          How does this work?
          <Icon name={showExplainer ? 'expand_less' : 'expand_more'} className="text-[20px]" />
        </button>
        {showExplainer && (
          <ol className="a-text mt-1 space-y-2 list-decimal pl-5 marker:text-[var(--s-accent-ink)] marker:font-bold">
            <li>We send Ramesh a request with the payment details filled in.</li>
            <li>He can return the money in one tap, with his own UPI PIN.</li>
            <li>If he doesn't reply in 48 hours, the case moves to his bank.</li>
            <li className="list-none -ml-5 pt-1">
              Nobody can promise the money comes back. You will always see who has your case.
            </li>
          </ol>
        )}
      </section>

      <section>
        <h2 className="text-[17px] mb-4">Payment details</h2>
        <div className="a-well px-5 py-2">
          {details.map(([label, value, copyText]) => (
            <div key={label} className="a-row flex items-center justify-between gap-3 min-h-[66px] py-2.5">
              <span className="min-w-0">
                <span className="a-label block">{label}</span>
                <span className="block text-[16px] font-semibold tracking-tight">{value}</span>
              </span>
              {copyText && (
                <button
                  type="button"
                  aria-label={`Copy ${label}`}
                  onClick={() => copy(copyText, label)}
                  className="a-disc a-disc-s"
                >
                  <Icon name="content_copy" />
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-3 gap-3">
        {actions.map(([icon, label, onClick]) => (
          <button key={label} type="button" onClick={onClick} className="a-act">
            <span className="a-disc a-disc-l">
              <Icon name={icon} />
            </span>
            {label}
          </button>
        ))}
      </div>

      <p className="a-label text-center text-balance">
        Concept demo for a case study. No real money moves, and this is not a PhonePe app.
      </p>
    </div>
  );
};
