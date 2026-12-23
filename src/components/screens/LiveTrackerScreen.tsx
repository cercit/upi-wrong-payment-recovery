import React, { useState } from 'react';
import { CASE_ID, CaseState, addHours, copyText, day, when } from '../../demo';
import { Icon } from '../Icon';

interface Props {
  caseState: CaseState;
  requestedAt: Date;
  closedAt: Date;
  reviewReason: string;
  onStart: () => void;
  onSeeRamesh: () => void;
  onStartAgain: () => void;
  onShowToast: (message: string) => void;
  onOpenSupport: () => void;
}

type Step = [title: string, detail: string, state: 'done' | 'now' | 'later'];

const PRIMARY =
  'w-full h-12 rounded-full flex items-center justify-center gap-2 text-sm font-bold shadow-md transition-all active:scale-98 bg-[#470085] hover:bg-[#5f259f] text-white';
const SECONDARY =
  'w-full h-12 bg-[#e6eeff] hover:bg-[#dee9fc] transition-colors rounded-full flex items-center justify-center gap-2 text-[#470085] text-sm font-bold active:scale-98';

export const LiveTrackerScreen: React.FC<Props> = ({
  caseState,
  requestedAt,
  closedAt,
  reviewReason,
  onStart,
  onSeeRamesh,
  onStartAgain,
  onShowToast,
  onOpenSupport,
}) => {
  const [reminded, setReminded] = useState(false);

  const copyCase = async () => onShowToast(await copyText(CASE_ID, 'Case number copied'));

  if (caseState === 'none') {
    return (
      <div className="px-4 pt-1">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#e6eeff] text-center">
          <Icon name="timeline" className="text-[34px] text-[#470085]" />
          <h2 className="text-base font-bold mt-2">No case yet</h2>
          <p className="text-[13px] text-[#4b4452] mt-1 leading-relaxed">
            Tap "Recover payment" on the receipt first. Then you can follow your case here.
          </p>
          <button type="button" onClick={onStart} className={`${PRIMARY} mt-4`}>
            Go to the receipt
          </button>
        </div>
      </div>
    );
  }

  const deadline = addHours(requestedAt, 48);
  const bankDeadline = addHours(closedAt, 7 * 24);

  // PRD AC-3.1: owner, next step, deadline and outcome, always visible and in plain words
  const view: Record<Exclude<CaseState, 'none'>, { chip: string; tone: string; head: string; rows: [string, string][]; steps: Step[] }> = {
    requested: {
      chip: 'Waiting for Ramesh',
      tone: 'bg-[#ffddb8] text-[#2a1700]',
      head: 'Ramesh has your request',
      rows: [
        ['Who has it now', 'Ramesh Kumar'],
        ['What happens next', "He returns it, or says it wasn't a mistake"],
        ['By when', when(deadline)],
        ["If he doesn't reply", 'The case moves to his bank, Axis Bank'],
      ],
      steps: [
        ['You sent the request', when(requestedAt), 'done'],
        ['Ramesh got the message', when(requestedAt), 'done'],
        ['Ramesh answers', `By ${when(deadline)}`, 'now'],
        ['Case closed', 'You will see how it ended', 'later'],
      ],
    },
    returned: {
      chip: 'Closed',
      tone: 'bg-[#6cf8bb] text-[#00482f]',
      head: 'Your ₹4,500 is back',
      rows: [
        ['How it ended', 'Money returned in full'],
        ['When', when(closedAt)],
        ['Where', 'Your HDFC Bank account •••• 4821'],
      ],
      steps: [
        ['You sent the request', when(requestedAt), 'done'],
        ['Ramesh got the message', when(requestedAt), 'done'],
        ['Ramesh returned the money', when(closedAt), 'done'],
        ['Case closed', when(closedAt), 'done'],
      ],
    },
    review: {
      chip: 'With the bank',
      tone: 'bg-[#eedbff] text-[#2d0057]',
      head: "Ramesh says it wasn't a mistake",
      rows: [
        ['Who has it now', "Axis Bank, Ramesh's bank"],
        ['His reason', reviewReason || 'Not given'],
        ['What happens next', 'The bank checks with both of you'],
        ['By when', day(bankDeadline)],
      ],
      steps: [
        ['You sent the request', when(requestedAt), 'done'],
        ['Ramesh gave a reason', when(closedAt), 'done'],
        ['The bank checks', `By ${day(bankDeadline)}`, 'now'],
        ['Case closed', 'You will see how it ended', 'later'],
      ],
    },
  };
  const v = view[caseState];

  return (
    <div className="flex flex-col w-full px-4 space-y-3 pb-8">
      <div className="w-full bg-white rounded-2xl p-4 shadow-sm border border-[#e6eeff]">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={copyCase}
            aria-label={`Copy case number ${CASE_ID}`}
            className="flex items-center gap-1 text-[13px] text-[#4b4452] hover:text-[#470085] h-8"
          >
            Case {CASE_ID}
            <Icon name="content_copy" className="text-[16px]" />
          </button>
          <span className={`px-2.5 py-1 rounded-full text-[12px] font-bold ${v.tone}`}>{v.chip}</span>
        </div>
        <h2 className="text-lg font-bold mt-2 leading-snug">{v.head}</h2>
        <p className="text-[13px] text-[#4b4452] mt-0.5">₹4,500 sent to Ramesh Kumar</p>

        <dl className="mt-3 border-t border-[#e6eeff]">
          {v.rows.map(([k, val]) => (
            <div key={k} className="py-2.5 border-b border-[#eff4ff] last:border-0 last:pb-0">
              <dt className="text-[12px] text-[#4b4452]">{k}</dt>
              <dd className="text-[14px] font-semibold leading-snug mt-0.5">{val}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="w-full bg-white rounded-2xl p-4 shadow-sm border border-[#e6eeff]">
        <h3 className="text-sm font-bold mb-3">Steps so far</h3>
        <ol className="relative space-y-4">
          <span className="absolute left-[11px] top-3 bottom-4 w-0.5 bg-[#dee9fc]" aria-hidden="true" />
          {v.steps.map(([title, detail, state]) => (
            <li key={title} className="relative flex gap-3">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                  state === 'done'
                    ? 'bg-[#006c49] text-white'
                    : state === 'now'
                      ? 'bg-[#470085] text-white ring-4 ring-[#eedbff]'
                      : 'bg-[#d9e3f6] text-[#4b4452]'
                }`}
              >
                <Icon name={state === 'done' ? 'check' : state === 'now' ? 'hourglass_top' : 'schedule'} className="text-[15px]" />
              </span>
              <div>
                <p className={`text-[14px] leading-snug ${state === 'later' ? 'text-[#4b4452]' : 'font-semibold'}`}>{title}</p>
                <p className="text-[12px] text-[#4b4452] mt-0.5">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {caseState === 'requested' && (
        <>
          <button
            type="button"
            id="reminder-btn"
            disabled={reminded}
            onClick={() => {
              setReminded(true);
              onShowToast('Reminder sent to Ramesh');
            }}
            className={reminded ? `${SECONDARY} opacity-70` : PRIMARY}
          >
            <Icon name={reminded ? 'done_all' : 'notifications'} className="text-[19px]" />
            {reminded ? 'Reminder sent' : 'Remind Ramesh'}
          </button>
          <button type="button" onClick={onSeeRamesh} className={SECONDARY}>
            See what Ramesh sees
          </button>
        </>
      )}

      {caseState === 'review' && (
        <p className="p-3 bg-[#e6eeff] rounded-xl text-[13px] text-[#4b4452] leading-relaxed border border-[#d9e3f6]/60">
          Don't agree with the bank? You can take it to the NPCI portal, and to the RBI Ombudsman after 30 days.
        </p>
      )}

      {caseState !== 'requested' && (
        <button type="button" onClick={onStartAgain} className={PRIMARY}>
          Start the demo again
        </button>
      )}

      <button type="button" onClick={onOpenSupport} className={SECONDARY}>
        <Icon name="headset_mic" className="text-[19px]" />
        Get help with this case
      </button>
    </div>
  );
};
