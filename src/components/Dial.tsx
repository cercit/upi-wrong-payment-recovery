import React from 'react';
import { Icon } from './Icon';

/** The round dial. The ring draws one full circle and stays; inside is a tick that draws itself, or an icon. Decorative. */
export const Dial: React.FC<{ icon?: string }> = ({ icon }) => (
  <div className="a-dial" aria-hidden="true">
    <svg viewBox="0 0 100 100">
      <circle className="a-draw" cx="50" cy="50" r="42" pathLength={100} strokeDasharray="100" />
    </svg>
    <div className="a-dial-disc">
      {icon ? (
        <Icon name={icon} />
      ) : (
        <svg viewBox="0 0 24 24">
          <path className="a-draw-tick" d="M4.5 12.8l4.8 4.7L19.5 6.8" pathLength={100} strokeDasharray="100" />
        </svg>
      )}
    </div>
  </div>
);
