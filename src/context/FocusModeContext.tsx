import { createContext, useContext, useState, type ReactNode } from 'react';

interface FocusModeContextValue {
  focusMode: boolean;
  toggleFocusMode: () => void;
  setFocusMode: (enabled: boolean) => void;
}

const FocusModeContext = createContext<FocusModeContextValue | null>(null);

export function FocusModeProvider({ children }: { children: ReactNode }) {
  const [focusMode, setFocusMode] = useState(false);

  return (
    <FocusModeContext.Provider
      value={{
        focusMode,
        toggleFocusMode: () => setFocusMode((prev) => !prev),
        setFocusMode,
      }}
    >
      {children}
    </FocusModeContext.Provider>
  );
}

export function useFocusMode() {
  const ctx = useContext(FocusModeContext);
  if (!ctx) {
    throw new Error('useFocusMode must be used inside FocusModeProvider');
  }
  return ctx;
}
