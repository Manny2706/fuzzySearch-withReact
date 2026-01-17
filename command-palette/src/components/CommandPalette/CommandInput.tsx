import React, { forwardRef, useEffect } from 'react';

interface CommandInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    value: string;
    onValueChange: (value: string) => void;
    isLoading?: boolean;
}

export const CommandInput = forwardRef<HTMLInputElement, CommandInputProps>(

    ({ value, onValueChange, isLoading, ...props }, ref) => {
        return (
            <div className="flex items-center border-b border-gray-200 dark:border-gray-700 px-4 py-3">
                {/* Search Icon */}
                <svg
                    className={`w-4 h-4 text-gray-400 mr-3 ${isLoading ? 'animate-spin' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                >
                    {isLoading ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v4m0 4v4m0 4v4M4 12h4m4 0h4m4 0h4" />//if loading show spinner
                    ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />//if not loading show search icon
                    )}
                </svg>

                <input
                    ref={ref}
                    type="text"
                    role="combobox"
                    aria-expanded="true"
                    aria-autocomplete="list"
                    className="flex-1 bg-transparent outline-none text-lg text-gray-900 dark:text-white placeholder-gray-400"
                    placeholder="Type a command or search..."
                    value={value}
                    onChange={(e) => onValueChange(e.target.value)}
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck="false"
                    aria-controls="command-list"
                    {...props}
                />

                {/* Esc */}
                <kbd className="hidden sm:inline-block bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-xs text-gray-500">

                    ESC
                </kbd>
            </div>
        );
    }
);

CommandInput.displayName = 'CommandInput';
