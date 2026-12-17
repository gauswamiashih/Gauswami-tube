import { useState, type ReactNode } from 'react';
import { FocusModeContext } from './focusModeStore';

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
