import React from 'react';
import { Command } from './types';
import { CommandItem } from './CommandItem';
import { FuzzyResult } from '@/hooks/useFuzzySearch';

interface CommandListProps {
    items: FuzzyResult<Command>[];
    activeIndex: number;
    onSelect: (index: number) => void;
    listRef?: React.RefObject<HTMLDivElement | null>;
}

export const CommandList: React.FC<CommandListProps> = ({
    items,
    activeIndex,
    onSelect,
    listRef,
}) => {
    if (items.length === 0) {
        return (
            <div className="py-12 px-4 text-center text-sm text-gray-500">
                No results found.
            </div>
        );
    }

    return (
        <div
            ref={listRef}
            className="max-h-[300px] overflow-y-auto py-2 scroll-smooth"
            role="listbox"
            id="command-list"
        >
            {items.map((result, index) => (
                <CommandItem
                    key={result.item.id}
                    command={result.item}
                    isActive={index === activeIndex}
                    matches={result.matches}
                    onClick={() => onSelect(index)}
                />
            ))}
        </div>
    );
};
