'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type FormType = 'enquiry' | 'schedule';

interface EnquiryFormContextType {
  isOpen: boolean;
  formType: FormType;
  openForm: (type: FormType) => void;
  closeForm: () => void;
}

const EnquiryFormContext = createContext<EnquiryFormContextType | undefined>(undefined);

export function EnquiryFormProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formType, setFormType] = useState<FormType>('enquiry');

  const openForm = (type: FormType) => {
    setFormType(type);
    setIsOpen(true);
  };
  const closeForm = () => setIsOpen(false);

  return (
    <EnquiryFormContext.Provider value={{ isOpen, formType, openForm, closeForm }}>
      {children}
    </EnquiryFormContext.Provider>
  );
}

export function useEnquiryForm() {
  const context = useContext(EnquiryFormContext);
  if (context === undefined) {
    throw new Error('useEnquiryForm must be used within an EnquiryFormProvider');
  }
  return context;
}
