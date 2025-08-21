"use client";

import type { ParseResumeOutput } from '@/ai/flows/resume-parsing';
import { createContext, useContext, useState, type ReactNode } from 'react';

type ResumeContextType = {
  resumeData: ParseResumeOutput | null;
  setResumeData: (data: ParseResumeOutput | null) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resumeData, setResumeData] = useState<ParseResumeOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <ResumeContext.Provider value={{ resumeData, setResumeData, isLoading, setIsLoading }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
