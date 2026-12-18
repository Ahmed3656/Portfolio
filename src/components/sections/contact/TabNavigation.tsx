'use client';

import React from 'react';
import { motion } from 'framer-motion';

import { clx } from '@/utils';

type Tab = 'message' | 'connect';

type TabNavigationProps = {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
};

const tabs: { id: Tab; label: string }[] = [
  { id: 'message', label: 'Send a message' },
  { id: 'connect', label: 'Connect directly' },
];

export const TabNavigation = ({ activeTab, onTabChange }: TabNavigationProps) => (
  <div className="flex border-b border-line" role="tablist">
    {tabs.map((tab) => {
      const active = activeTab === tab.id;
      return (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => onTabChange(tab.id)}
          className={clx(
            'relative flex-1 px-4 py-3 text-sm font-medium transition-colors',
            active ? 'text-fg' : 'text-fg-faint hover:text-fg-muted',
          )}
        >
          {tab.label}
          {active && (
            <motion.span
              layoutId="contact-tab"
              className="absolute inset-x-4 -bottom-px h-0.5 rounded-full bg-signal"
            />
          )}
        </button>
      );
    })}
  </div>
);
