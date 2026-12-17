import { useEffect } from 'react';

interface ShortcutHandlers {
  onSearchFocus?: () => void;
  onToggleShortcuts?: () => void;
}

export function useKeyboardShortcuts({ onSearchFocus, onToggleShortcuts }: ShortcutHandlers) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onSearchFocus?.();
        return;
      }

      if (isTyping) return;

      if (event.key === '/') {
        event.preventDefault();
        onSearchFocus?.();
      } else if (event.key === '?') {
        event.preventDefault();
        onToggleShortcuts?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSearchFocus, onToggleShortcuts]);
}
