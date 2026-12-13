import { createContext, useContext } from 'react';

const RecruitmentContext = createContext(null);

export function RecruitmentProvider({ value, children }) {
  return <RecruitmentContext.Provider value={value}>{children}</RecruitmentContext.Provider>;
}

export function useRecruitment() {
  const context = useContext(RecruitmentContext);
  if (!context) throw new Error('useRecruitment must be used inside RecruitmentProvider');
  return context;
}
