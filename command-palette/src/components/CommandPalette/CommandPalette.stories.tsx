import type { Meta, StoryObj } from '@storybook/react';
import { userEvent, within, expect } from '@storybook/test';
import { CommandPalette } from './CommandPalette';
import { Command } from './types';
import { IconHome, IconSettings, IconSun, IconClock, IconLogout, IconUser } from '@tabler/icons-react';


// Mock Data
const mockCommands: Command[] = [
    { id: '1', label: 'Go to Home', icon: <IconHome size={18} />, action: () => alert('Home') },
    { id: '2', label: 'Open Settings', icon: <IconSettings size={18} />, action: () => alert('Settings') },
    { id: '3', label: 'Dark Mode', icon: <IconSun size={18} />, keywords: ['theme', 'dark'], action: () => { } },
    { id: '4', label: 'Light Mode', icon: <IconClock size={18} />, keywords: ['theme', 'light'], action: () => { } },
    { id: '5', label: 'Profile', icon: <IconUser size={18} />, action: () => { } },
    { id: '6', label: 'Logout', icon: <IconLogout size={18} />, action: () => { } },
];

const meta: Meta<typeof CommandPalette> = {
    title: 'Components/CommandPalette',
    component: CommandPalette,
    parameters: {
        // layout: 'fullscreen', // Removed to allow docs to render inline nicely
        docs: {
            story: {
                inline: false, // Forces iframe for stories in docs, preventing style bleed
                height: '100px', // Sets iframe height
            }
        }
    },
    tags: ['autodocs'],
    args: {
        isOpen: true,
        commands: mockCommands,
        onClose: () => console.log('Close requested'),
        renderInline: true, // Default to inline for stories
    },
    decorators: [
        (Story) => (
            // Wrapper simulates a viewport
            <div className="relative h-[500px] w-full bg-gray-50 dark:bg-gray-900 overflow-hidden border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof CommandPalette>;

// 1. Happy Path / Default
export const Default: Story = {};

// 2. Loading State
export const Loading: Story = {
    args: {
        isLoading: true,
    },
};

// 3. Failure State / Empty Results
export const NoResults: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole('combobox');
        await userEvent.type(input, 'Supercalifragilisticexpialidocious', { delay: 50 });
        // Expect visual feedback
        await expect(canvas.getByText('No results found.')).toBeInTheDocument();
    },
};

// 4. Edge Case: Many Items (Scroll)
const manyCommands = Array.from({ length: 100 }, (_, i) => ({
    id: `cmd-${i}`,
    label: `Command ${i + 1}`,
    description: `Description for command ${i + 1}`,
    icon: '📎',
}));

export const ManyItems: Story = {
    args: {
        commands: manyCommands,
    },
};

// 5. Edge Case: Mobile Viewport
export const Mobile: Story = {
    parameters: {
        viewport: {
            defaultViewport: 'mobile1',
        },
    },
};

// 6. Keyboard Interaction (Play function)
export const KeyboardNavigation: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole('combobox');

        // Focus input
        await userEvent.click(input);

        // Arrow Down (Select second item)
        await userEvent.keyboard('{ArrowDown}');

        // Check if second item is active (we can check aria-activedescendant or class)
        // For now, let's type something to filter
        await userEvent.type(input, 'Dark', { delay: 100 });

        // Should filter to Dark Mode
        await expect(canvas.getByText('Dark Mode')).toBeInTheDocument();

        // Press Enter to trigger action (mocked)
        await userEvent.keyboard('{Enter}');
    },
};

// 7. High Contrast (Simulated via Dark Mode wrapper in decorator or parameters)
export const HighContrastDark: Story = {
    parameters: {
        backgrounds: { default: 'dark' },
    },
    decorators: [
        (Story) => (
            <div className="dark">
                <Story />
            </div>
        )
    ]
};
