import React from 'react';
import { ScreenTab } from '../types';
import { Icon } from './Icon';

interface BottomNavProps {
  currentTab: ScreenTab;
  onTabChange: (tab: ScreenTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onTabChange }) => {
  const tabs = [
    {
      id: 'transaction-receipt' as ScreenTab,
      label: 'Receipt',
      icon: 'receipt_long',
    },
    {
      id: 'recovery-request' as ScreenTab,
      label: 'Request',
      icon: 'undo',
    },
    {
      id: 'easy-return' as ScreenTab,
      label: 'Ramesh',
      icon: 'person',
    },
    {
      id: 'live-recovery-tracker' as ScreenTab,
      label: 'Tracker',
      icon: 'timeline',
    },
  ];

  return (
    <nav aria-label="Screens" className="a-nav">
      <div className="a-track">
        <span
          className="a-knob"
          style={{ transform: `translateX(${tabs.findIndex((t) => t.id === currentTab) * 100}%)` }}
          aria-hidden="true"
        />
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onTabChange(tab.id)}
              className="a-tab"
            >
              <Icon name={tab.icon} fill={isActive} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
