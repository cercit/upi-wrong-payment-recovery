import React from 'react';

/** Decorative icon. Hidden from screen readers, which would otherwise read out its name. */
export const Icon: React.FC<{ name: string; className?: string; fill?: boolean }> = ({ name, className = '', fill }) => (
  <span
    aria-hidden="true"
    className={`material-symbols-outlined ${className}`}
    style={fill ? { fontVariationSettings: "'FILL' 1" } : undefined}
  >
    {name}
  </span>
);
