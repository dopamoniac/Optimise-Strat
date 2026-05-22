'use client';

import { useEffect, useRef, useCallback } from 'react';

/**
 * useFocusTrap — Traps keyboard focus within a container element.
 * Returns focus to the trigger element on close.
 *
 * @param isActive - Whether the trap is active
 * @param options.restoreFocus - Whether to return focus to trigger on deactivate (default: true)
 *
 * Usage:
 *   const containerRef = useRef<HTMLDivElement>(null);
 *   useFocusTrap(containerRef, isOpen);
 */
export function useFocusTrap(
  containerRef: React.RefObject<HTMLElement | null>,
  isActive: boolean,
  options: { restoreFocus?: boolean } = {}
) {
  const { restoreFocus = true } = options;
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const getFocusableElements = useCallback((container: HTMLElement): HTMLElement[] => {
    const selectors = [
      'a[href]',
      'button:not([disabled])',
      'textarea:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ];
    return Array.from(container.querySelectorAll<HTMLElement>(selectors.join(',')))
      .filter(el => {
        try {
          // Skip hidden elements
          return !el.hasAttribute('aria-hidden') &&
                 el.offsetParent !== null &&
                 getComputedStyle(el).visibility !== 'hidden';
        } catch {
          return false;
        }
      });
  }, []);

  useEffect(() => {
    if (!isActive) return;

    // Save the currently focused element
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const container = containerRef.current;
    if (!container) return;

    // Focus the first focusable element
    const focusableElements = getFocusableElements(container);
    if (focusableElements.length > 0) {
      // Delay focus slightly to allow animation to start
      const timer = setTimeout(() => {
        focusableElements[0]?.focus({ preventScroll: true });
      }, 50);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key !== 'Tab') return;

        const currentFocusable = getFocusableElements(container);
        if (currentFocusable.length === 0) return;

        const first = currentFocusable[0];
        const last = currentFocusable[currentFocusable.length - 1];

        if (e.shiftKey) {
          // Shift+Tab: if focus is on first, wrap to last
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus({ preventScroll: true });
          }
        } else {
          // Tab: if focus is on last, wrap to first
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus({ preventScroll: true });
          }
        }
      };

      container.addEventListener('keydown', handleKeyDown);

      return () => {
        clearTimeout(timer);
        container.removeEventListener('keydown', handleKeyDown);
        // Restore focus to previously focused element
        if (restoreFocus && previousFocusRef.current) {
          previousFocusRef.current.focus({ preventScroll: true });
        }
      };
    }

    return undefined;
  }, [isActive, containerRef, getFocusableElements, restoreFocus]);
}
