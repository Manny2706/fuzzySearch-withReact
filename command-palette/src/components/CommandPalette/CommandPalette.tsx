"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Command } from './types';
import { CommandInput } from './CommandInput';
import { CommandList } from './CommandList';
import { useFuzzySearch } from '@/hooks/useFuzzySearch';
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation';
import { useFocusTrap } from '@/hooks/useFocusTrap';

/**
 * Props for the CommandPalette component.
 */
interface CommandPaletteProps {
    /** Array of commands to display and search through */
    commands: Command[];
    /** Whether the palette is currently visible */
    isOpen: boolean;
    /** Callback fired when the palette should be closed (e.g. backdrop click, Escape) */
    onClose: () => void;
    /** Optional loading state to show a spinner in the input */
    isLoading?: boolean;
    /** Force the component to render inline (absolute) instead of fixed. Useful for Storybook/Docs. */
    renderInline?: boolean;
}

/**
 * A modal command palette component that provides global search and execution of commands.
 * 
 * Features:
 * - Fuzzy search
 * - Keyboard navigation (Arrows, Enter)
 * - Focus trap
 * - Responsive design
 */
export const CommandPalette: React.FC<CommandPaletteProps> = ({
    commands,
    isOpen,
    onClose,
    isLoading,
    renderInline = false,
}) => {
    const [query, setQuery] = useState('');


    const searchKeys: (keyof Command)[] = ['label', 'keywords'];

    const results = useFuzzySearch({
        query,
        items: commands,
        keys: searchKeys,
    });

    const { activeIndex, onKeyDown, setActiveIndex } = useKeyboardNavigation({
        listLength: results.length,
        isOpen,
        onSelect: (index) => {
            const item = results[index]?.item;
            if (item) handleSelect(item);
        },
    });

    // Focus management
    const containerRef = useFocusTrap(isOpen);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            requestAnimationFrame(() => inputRef.current?.focus());
            if (!renderInline) {
                document.body.style.overflow = 'hidden';
            }
        } else {
            document.body.style.overflow = '';
            setQuery(''); // Reset query on close
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen, renderInline]);

    // Scroll active item into view
    const listRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (!isOpen) return;
        const list = listRef.current;
        if (!list) return;

        const activeItem = list.children[activeIndex] as HTMLElement;
        if (activeItem) {
            // Simple scrollIntoView or manual calc
            // block: 'nearest' ensures minimal scrolling
            activeItem.scrollIntoView({ block: 'nearest' });
        }
    }, [activeIndex, isOpen]);

    const handleSelect = async (command: Command) => {
        if (!command) return;

        // Check if it's a submenu or action
        if (command.subCommands) {
            // TODO: enter submenu
            console.log("Enter submenu", command.label);
        } else if (command.action) {
            // Execute
            await command.action();
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div
            className={`${renderInline ? 'absolute' : 'fixed'} inset-0 z-50 flex items-start justify-center pt-[20vh] px-4`}
        >
            {/* Backdrop */}
            <div
                className={`${renderInline ? 'absolute' : 'fixed'} inset-0 bg-black/50 backdrop-blur-sm transition-opacity`}
                onClick={onClose}
            />

            {/* Modal */}
            <div
                ref={containerRef}
                className="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-800 flex flex-col"
                onKeyDown={(e) => {
                    // Handle Global Escape
                    if (e.key === 'Escape') onClose();
                    onKeyDown(e);
                }}
                role="dialog"
                aria-modal="true"
                aria-label="Command Palette"
            >
                <CommandInput
                    ref={inputRef}
                    value={query}
                    onValueChange={(val) => {
                        setQuery(val);
                        setActiveIndex(0); // Reset selection on search
                    }}
                    isLoading={isLoading}
                    aria-activedescendant={results[activeIndex]?.item?.id ? `command-item-${results[activeIndex].item.id}` : undefined}
                />

                <CommandList
                    items={results}
                    activeIndex={activeIndex}
                    onSelect={(index) => {
                        const item = results[index]?.item;
                        if (item) handleSelect(item);
                    }}
                    listRef={listRef}
                />

                <div className="px-4 py-2 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 text-xs text-gray-500 flex justify-between">
                    <span><strong>{results.length}</strong> results</span>
                    <div className="flex gap-2">
                        <span>Use <strong>↑↓</strong> to navigate</span>
                        <span><strong>↵</strong> to select</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
