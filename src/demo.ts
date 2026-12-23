// The one demo case behind every screen, so names, numbers and dates always agree.
export type CaseState = 'none' | 'requested' | 'returned' | 'review';

export const CASE_ID = 'REC-884920';
export const TXN_ID = '429188201948';
export const UTR = 'AXIS9921004123';
export const AMOUNT = 4500;
export const RAMESH_UPI = 'ramesh.k98@demo';   // "@demo" is not a real UPI handle, so nobody can pay it by accident
export const SURESH_UPI = 'suresh.k@demo';

const HOUR = 3600 * 1000;
export const addHours = (d: Date, h: number) => new Date(d.getTime() + h * HOUR);

export const when = (d: Date) =>
  d.toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true });
export const day = (d: Date) => d.toLocaleString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

/** PRD section 7: a request is allowed for 90 days, and gets the fast path in the first 24 hours. */
export const fastPathLeft = (paidAt: Date, now: Date) => {
  const left = Math.max(0, addHours(paidAt, 24).getTime() - now.getTime());
  return left ? `${Math.floor(left / HOUR)}h ${Math.floor((left % HOUR) / 60000)}m left` : 'over';
};

/** Copies text and returns the message to show. Never says "copied" when the browser refused. */
export const copyText = async (text: string, done: string): Promise<string> => {
  try {
    await navigator.clipboard.writeText(text);
    return done;
  } catch {
    return "This browser didn't allow copying";
  }
};
