import { createContext, useContext } from 'react';

export interface FocusModeContextValue {
  focusMode: boolean;
  toggleFocusMode: () => void;
  setFocusMode: (enabled: boolean) => void;
}

export const FocusModeContext = createContext<FocusModeContextValue | null>(null);

export function useFocusMode() {
  const ctx = useContext(FocusModeContext);
  if (!ctx) {
    throw new Error('useFocusMode must be used inside FocusModeProvider');
  }
  return ctx;
}
