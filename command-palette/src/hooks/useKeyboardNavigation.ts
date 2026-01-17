import { useState, useCallback, useEffect } from 'react';

interface UseKeyboardNavigationOptions {
    listLength: number;
    isOpen: boolean;
    onSelect?: (index: number) => void;
}

export function useKeyboardNavigation({ listLength, isOpen, onSelect }: UseKeyboardNavigationOptions) {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        setActiveIndex(0);
    }, [listLength, isOpen]);

    const onKeyDown = useCallback((event: React.KeyboardEvent | KeyboardEvent) => {
        if (!isOpen) return;

        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                setActiveIndex((prev) => (prev + 1 < listLength ? prev + 1 : prev));
                break;

            case 'ArrowUp':
                event.preventDefault();
                setActiveIndex((prev) => (prev - 1 >= 0 ? prev - 1 : listLength - 1)); // Loop back to bottom
                break;

            case 'Enter':
                event.preventDefault();
                onSelect?.(activeIndex);
                break;

            case 'Home':
                event.preventDefault();
                setActiveIndex(0);
                break;

            case 'End':
                event.preventDefault();
                setActiveIndex(listLength - 1);
                break;
        }
    }, [isOpen, listLength, onSelect, activeIndex]);

    return { activeIndex, onKeyDown, setActiveIndex };
}
