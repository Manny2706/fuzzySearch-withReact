import React from 'react';
import { Command } from './types';

interface CommandItemProps {
    command: Command;
    isActive: boolean;
    onClick: () => void;
    matches?: number[];
}

export const CommandItem: React.FC<CommandItemProps> = ({
    command,
    isActive,
    onClick,
    matches,
}) => {
    const renderLabel = () => {
        if (!matches || matches.length === 0) return command.label;

        const chars = command.label.split('');
        return chars.map((char, i) => {
            const isMatch = matches.includes(i);
            return (
                <span
                    key={i}
                    className={isMatch ? 'font-bold text-blue-600 dark:text-blue-400' : ''}
                >
                    {char}
                </span>
            );
        });
    };

    return (
        <div
            role="option"
            aria-selected={isActive}
            className={`
        px-4 py-3 flex items-center justify-between cursor-pointer text-sm
        transition-colors duration-75
        ${isActive ? 'bg-gray-100 dark:bg-gray-800' : 'bg-transparent'}
      `}
            onClick={onClick}
            id={`command-item-${command.id}`}
        >
            <div className="flex items-center gap-3">
                {command.icon && <span className="text-gray-400 w-5 h-5 flex items-center justify-center">{command.icon}</span>}
                <div className="flex flex-col">
                    <span className="text-gray-900 dark:text-gray-100">
                        {renderLabel()}
                    </span>
                    {command.description && (
                        <span className="text-xs text-gray-500">{command.description}</span>
                    )}
                </div>
            </div>

            {command.shortcut && (
                <div className="flex items-center gap-1">
                    {command.shortcut.map((key, i) => (
                        <kbd
                            key={i}
                            className="bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded text-xs text-gray-500 dark:text-gray-400 min-w-[20px] text-center"
                        >
                            {key}
                        </kbd>
                    ))}
                </div>
            )}
        </div>
    );
};
