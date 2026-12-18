'use client';

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { ContactModal } from '@/components/sections/contact/ContactModal';

type ContactContextValue = {
  openContact: () => void;
};

const ContactContext = createContext<ContactContextValue | undefined>(undefined);

export const ContactProvider = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openContact = useCallback(() => setIsOpen(true), []);
  const closeContact = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ openContact }), [openContact]);

  return (
    <ContactContext.Provider value={value}>
      {children}
      <ContactModal isOpen={isOpen} onClose={closeContact} />
    </ContactContext.Provider>
  );
};

export const useContact = (): ContactContextValue => {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error('useContact must be used within a ContactProvider');
  }
  return context;
};
