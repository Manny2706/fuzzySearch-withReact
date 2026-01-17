import { useEffect, useRef } from 'react';

/**
 * Traps focus within the referenced element when active.
 */
export function useFocusTrap(isActive: boolean) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isActive) return;

        const element = ref.current;
        if (!element) return;

        // Save previous focus to restore later
        const previousFocus = document.activeElement as HTMLElement;

        // Find all focusable elements
        const focusableElementsString = 'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex="0"], [contenteditable]';

        const focusableElements = element.querySelectorAll<HTMLElement>(focusableElementsString);
        const firstTabStop = focusableElements[0];
        const lastTabStop = focusableElements[focusableElements.length - 1];

        if (firstTabStop) {
            firstTabStop.focus();
        }

        const handleTab = (e: KeyboardEvent) => {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    // Shift + Tab
                    if (document.activeElement === firstTabStop) {
                        e.preventDefault();
                        lastTabStop?.focus();
                    }
                } else {
                    // Tab
                    if (document.activeElement === lastTabStop) {
                        e.preventDefault();
                        firstTabStop?.focus();
                    }
                }
            }
        };

        element.addEventListener('keydown', handleTab);

        return () => {
            element.removeEventListener('keydown', handleTab);
            // Restore focus on close
            previousFocus?.focus();
        };
    }, [isActive]);

    return ref;
}
