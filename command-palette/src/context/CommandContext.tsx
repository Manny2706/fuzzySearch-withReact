"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Command } from '@/components/CommandPalette/types';
import { CommandPalette } from '@/components/CommandPalette/CommandPalette';

interface CommandContextType {
    open: () => void;
    close: () => void;
    toggle: () => void;
    registerCommand: (command: Command) => () => void; // returns unregister function
    commands: Command[];
}

const CommandContext = createContext<CommandContextType | null>(null);

export const useCommandPalette = () => {
    const context = useContext(CommandContext);
    if (!context) {
        throw new Error('useCommandPalette must be used within a CommandProvider');
    }
    return context;
};

export const CommandProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [commands, setCommands] = useState<Command[]>([]);

    const open = useCallback(() => setIsOpen(true), []);
    const close = useCallback(() => setIsOpen(false), []);
    const toggle = useCallback(() => setIsOpen(prev => !prev), []);

    const registerCommand = useCallback((command: Command) => {
        setCommands(prev => {
            // Avoid duplicates if HMR runs
            if (prev.find(c => c.id === command.id)) return prev;
            return [...prev, command];
        });

        return () => {
            setCommands(prev => prev.filter(c => c.id !== command.id));
        };
    }, []);

    // Global Keyboard listener for Ctrl+K / Cmd+K

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.code === 'KeyK') { // for case senstivity usiing e.key === 'k' is better
                e.preventDefault();
                console.log("Toggling Command Palette");
                toggle();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [toggle]);

    return (
        <CommandContext.Provider value={{ open, close, toggle, registerCommand, commands }}>
            {children}
            <CommandPalette
                isOpen={isOpen}
                onClose={close}
                commands={commands}
            />
        </CommandContext.Provider>
    );
};
