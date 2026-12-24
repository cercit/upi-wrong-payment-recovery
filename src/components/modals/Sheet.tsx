import React from 'react';
import { Icon } from '../Icon';

/** The frame every bottom sheet shares: shade, surface, title and close button. */
export const Sheet: React.FC<{ title: React.ReactNode; icon?: string; onClose: () => void; children: React.ReactNode }> = ({
  title,
  icon,
  onClose,
  children,
}) => (
  <div className="a-dim">
    <div className="a-sheet">
      <div className="a-sheet-head">
        <h3>
          {icon && <Icon name={icon} />}
          {title}
        </h3>
        <button type="button" aria-label="Close" className="a-disc" onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>
      {children}
    </div>
  </div>
);
