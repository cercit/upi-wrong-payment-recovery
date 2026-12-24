import React, { useState } from 'react';
import { CASE_ID, CaseState, addHours, copyText, day, when } from '../../demo';
import { Dial } from '../Dial';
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
      <div className="a-screen items-center text-center !gap-0 !pt-14">
        <Dial icon="timeline" />
        <h2 className="a-h mt-6">No case yet</h2>
        <p className="a-text mt-2 max-w-[34ch]">
          Tap "Recover payment" on the receipt first. Then you can follow your case here.
        </p>
        <button type="button" onClick={onStart} className="a-main-btn mt-6">
          Go to the receipt
        </button>
      </div>
    );
  }

  const deadline = addHours(requestedAt, 48);
  const bankDeadline = addHours(closedAt, 7 * 24);

  // PRD AC-3.1: owner, next step, deadline and outcome, always visible and in plain words
  const view: Record<Exclude<CaseState, 'none'>, { chip: string; dot: string; head: string; rows: [string, string][]; steps: Step[] }> = {
    requested: {
      chip: 'Waiting for Ramesh',
      dot: 'var(--s-accent)',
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
      dot: 'var(--s-ok)',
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
      dot: 'var(--s-warn)',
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
    <div className="a-screen">
      <section>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <button
            type="button"
            onClick={copyCase}
            aria-label={`Copy case number ${CASE_ID}`}
            className="a-label flex items-center gap-1.5 min-h-11 whitespace-nowrap hover:text-[var(--s-accent-ink)]"
          >
            Case {CASE_ID}
            <Icon name="content_copy" className="text-[17px]" />
          </button>
          <span className="a-chip">
            <i style={{ background: v.dot }} />
            {v.chip}
          </span>
        </div>
        <h2 className="text-[25px] mt-3">{v.head}</h2>
        <p className="a-text mt-1.5">₹4,500 sent to Ramesh Kumar</p>

        <dl className="a-well px-5 py-2 mt-5">
          {v.rows.map(([k, val]) => (
            <div key={k} className="a-row py-3.5">
              <dt className="a-label">{k}</dt>
              <dd className="text-[16px] font-semibold leading-snug tracking-tight mt-0.5">{val}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h3 className="text-[17px] mb-5">Steps so far</h3>
        <ol>
          {v.steps.map(([title, detail, state]) => (
            <li key={title} className={`a-step is-${state}`}>
              <span className="a-disc a-disc-s">
                <Icon name={state === 'done' ? 'check' : state === 'now' ? 'hourglass_top' : 'schedule'} />
              </span>
              <div className="pt-0.5">
                <p className={`text-[16px] leading-snug tracking-tight ${state === 'later' ? 'text-[var(--s-ink-2)]' : 'font-semibold'}`}>
                  {title}
                </p>
                <p className="a-label">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {caseState === 'review' && (
        <p className="a-text">
          Don't agree with the bank? You can take it to the NPCI portal, and to the RBI Ombudsman after 30 days.
        </p>
      )}

      <div className="flex flex-col gap-5">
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
              className={reminded ? 'a-btn' : 'a-main-btn'}
            >
              <Icon name={reminded ? 'done_all' : 'notifications'} />
              {reminded ? 'Reminder sent' : 'Remind Ramesh'}
            </button>
            <button type="button" onClick={onSeeRamesh} className="a-btn">
              See what Ramesh sees
            </button>
          </>
        )}

        {caseState !== 'requested' && (
          <button type="button" onClick={onStartAgain} className="a-main-btn">
            Start the demo again
          </button>
        )}

        <button type="button" onClick={onOpenSupport} className="a-btn">
          <Icon name="headset_mic" />
          Get help with this case
        </button>
      </div>
    </div>
  );
};
