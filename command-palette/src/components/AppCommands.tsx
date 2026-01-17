"use client";

import { useEffect } from 'react';
import { useCommandPalette } from '@/context/CommandContext';
import { useRouter } from 'next/navigation';
import { IconHome, IconBook, IconSun, IconClock } from '@tabler/icons-react';

export const AppCommands = () => {
    const { registerCommand } = useCommandPalette();
    const router = useRouter();

    useEffect(() => {
        // Register global commands
        const unregisterHome = registerCommand({
            id: 'home',
            label: 'Go to Home',
            keywords: ['start', 'index'],
            action: () => router.push('/'),
            icon: <IconHome />,
            shortcut: ['G', 'H']
        });

        const unregisterDocs = registerCommand({
            id: 'docs',
            label: 'Read Documentation',
            keywords: ['help', 'readme'],
            action: () => { window.open('https://nextjs.org', '_blank'); },
            icon: < IconBook />
        });

        const unregisterTheme = registerCommand({
            id: 'theme',
            label: 'Toggle Theme',
            keywords: ['dark', 'light', 'mode'],
            action: () => {
                // Toggle class on documentElement
                document.documentElement.classList.toggle('dark');
            },
            icon: <IconSun />
        });

        const unregisterAsync = registerCommand({
            id: 'async-demo',
            label: 'Simulate Async Action',
            keywords: ['fetch', 'loading'],
            action: async () => {
                await new Promise(resolve => setTimeout(resolve, 2000));
                alert('Async action complete!');
            },
            icon: <IconClock />
        });

        return () => {
            unregisterHome();
            unregisterDocs();
            unregisterTheme();
            unregisterAsync();
        };
    }, [registerCommand, router]);

    return null;
};
