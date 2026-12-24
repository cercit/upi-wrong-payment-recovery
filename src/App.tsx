import { useState, useEffect } from 'react';
import { ScreenTab } from './types';
import { AMOUNT, CASE_ID, CaseState, UTR } from './demo';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Toast } from './components/Toast';
import { TransactionReceiptScreen } from './components/screens/TransactionReceiptScreen';
import { RecoveryRequestScreen } from './components/screens/RecoveryRequestScreen';
import { EasyReturnScreen } from './components/screens/EasyReturnScreen';
import { LiveTrackerScreen } from './components/screens/LiveTrackerScreen';
import { UpiPinModal } from './components/modals/UpiPinModal';
import { DisputeModal } from './components/modals/DisputeModal';
import { SupportModal } from './components/modals/SupportModal';
import { SplitBillModal } from './components/modals/SplitBillModal';
import { BalanceModal } from './components/modals/BalanceModal';
import { ShareModal } from './components/modals/ShareModal';

const TITLES: Record<ScreenTab, string> = {
  'transaction-receipt': 'Payment receipt',
  'recovery-request': 'Ask for it back',
  'easy-return': "Ramesh's phone",
  'live-recovery-tracker': 'Your case',
};
const STEPS: [ScreenTab, string][] = [
  ['transaction-receipt', '1. Receipt'],
  ['recovery-request', '2. Request'],
  ['easy-return', "3. Ramesh's phone"],
  ['live-recovery-tracker', '4. Tracker'],
];
const minutesAgo = (m: number) => new Date(Date.now() - m * 60000);

export default function App() {
  const [currentTab, setCurrentTab] = useState<ScreenTab>('transaction-receipt');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // One case, shared by all four screens
  const [caseState, setCaseState] = useState<CaseState>('none');
  const [paidAt, setPaidAt] = useState(() => minutesAgo(3));
  const [requestedAt, setRequestedAt] = useState(() => new Date());
  const [closedAt, setClosedAt] = useState(() => new Date());
  const [note, setNote] = useState(
    'Hi Ramesh, I sent ₹4,500 to your UPI ID by mistake. Please return it here when you can. Thank you.'
  );
  const [reviewReason, setReviewReason] = useState('');

  const [isUpiPinOpen, setIsUpiPinOpen] = useState(false);
  const [isDisputeOpen, setIsDisputeOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isSplitBillOpen, setIsSplitBillOpen] = useState(false);
  const [isBalanceOpen, setIsBalanceOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  const go = (tab: ScreenTab) => {
    setToastMessage(null);
    setCurrentTab(tab);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentTab, caseState]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 4000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const sendRequest = () => {
    setRequestedAt(new Date());
    setCaseState('requested');
    go('live-recovery-tracker');
    setToastMessage('Request sent to Ramesh');
  };

  // Ramesh can act before Suresh's request in this demo, so a case is opened for him if there isn't one
  const close = (state: 'returned' | 'review') => {
    if (caseState === 'none') setRequestedAt(minutesAgo(1));
    setClosedAt(new Date());
    setCaseState(state);
  };

  const startAgain = () => {
    setCaseState('none');
    setPaidAt(minutesAgo(3));
    setReviewReason('');
    go('transaction-receipt');
  };

  const step = STEPS.findIndex(([tab]) => tab === currentTab);

  return (
    <div className="min-h-screen flex flex-col items-center">
      {/* Step switcher on larger screens */}
      <aside aria-label="Demo steps" className="hidden lg:flex w-[min(1240px,calc(100%-96px))] pt-5 items-center justify-between gap-8">
        <div className="text-[15px] leading-snug">
          <span className="font-bold">UPI Recover, a concept demo</span>
          <span className="sr-only">|</span>
          <span className="a-label block">Both sides of one wrong payment. No real money moves.</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="a-label whitespace-nowrap">Go to:</span>
          <div className="a-track w-[610px] !h-[50px]">
            <span className="a-knob" style={{ transform: `translateX(${step * 100}%)` }} aria-hidden="true" />
            {STEPS.map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                aria-current={currentTab === tab ? 'step' : undefined}
                onClick={() => go(tab)}
                className="text-[15px] font-semibold tracking-tight whitespace-nowrap"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div className="a-shell">
        <div className="a-top">
          <Header
            title={TITLES[currentTab]}
            showBack={currentTab === 'recovery-request' || currentTab === 'easy-return'}
            onBack={() => go(currentTab === 'easy-return' ? 'live-recovery-tracker' : 'transaction-receipt')}
            onHelpClick={() => setIsSupportOpen(true)}
            initials={currentTab === 'easy-return' ? 'RK' : 'SK'}
            onProfileClick={() =>
              setToastMessage(`Signed in as ${currentTab === 'easy-return' ? 'Ramesh' : 'Suresh'} Kumar, a demo user`)
            }
          />
          <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
        </div>

        <main className="a-main">
          {currentTab === 'transaction-receipt' && (
            <TransactionReceiptScreen
              caseState={caseState}
              paidAt={paidAt}
              onRecover={() => go('recovery-request')}
              onSeeCase={() => go('live-recovery-tracker')}
              onShowToast={setToastMessage}
              onOpenSplitBill={() => setIsSplitBillOpen(true)}
              onOpenCheckBalance={() => setIsBalanceOpen(true)}
              onOpenShareModal={() => setIsShareOpen(true)}
            />
          )}

          {currentTab === 'recovery-request' && (
            <RecoveryRequestScreen
              caseState={caseState}
              paidAt={paidAt}
              note={note}
              onNoteChange={setNote}
              onSend={sendRequest}
              onSeeCase={() => go('live-recovery-tracker')}
              onBackToReceipt={() => go('transaction-receipt')}
            />
          )}

          {currentTab === 'easy-return' && (
            <EasyReturnScreen
              caseState={caseState}
              paidAt={paidAt}
              note={note}
              onOpenUpiPin={() => setIsUpiPinOpen(true)}
              onOpenDispute={() => setIsDisputeOpen(true)}
              onSeeTracker={() => go('live-recovery-tracker')}
            />
          )}

          {currentTab === 'live-recovery-tracker' && (
            <LiveTrackerScreen
              caseState={caseState}
              requestedAt={requestedAt}
              closedAt={closedAt}
              reviewReason={reviewReason}
              onStart={() => go('transaction-receipt')}
              onSeeRamesh={() => go('easy-return')}
              onStartAgain={startAgain}
              onShowToast={setToastMessage}
              onOpenSupport={() => setIsSupportOpen(true)}
            />
          )}
        </main>

        <BottomNav currentTab={currentTab} onTabChange={go} />

        <UpiPinModal
          isOpen={isUpiPinOpen}
          amount={AMOUNT}
          recipientName="Suresh"
          onClose={() => setIsUpiPinOpen(false)}
          onSuccess={() => close('returned')}
        />
        <DisputeModal
          isOpen={isDisputeOpen}
          onClose={() => setIsDisputeOpen(false)}
          onSubmit={(reason) => {
            setReviewReason(reason);
            close('review');
          }}
        />
        <SupportModal
          isOpen={isSupportOpen}
          onClose={() => setIsSupportOpen(false)}
          caseId={caseState === 'none' ? null : CASE_ID}
          onShowToast={setToastMessage}
        />
        <SplitBillModal
          isOpen={isSplitBillOpen}
          totalAmount={AMOUNT}
          onClose={() => setIsSplitBillOpen(false)}
          onShowToast={setToastMessage}
        />
        <BalanceModal isOpen={isBalanceOpen} onClose={() => setIsBalanceOpen(false)} />
        <ShareModal
          isOpen={isShareOpen}
          amount={AMOUNT}
          recipientName="Ramesh Kumar"
          utr={UTR}
          onClose={() => setIsShareOpen(false)}
          onShowToast={setToastMessage}
        />
      </div>
    </div>
  );
}
