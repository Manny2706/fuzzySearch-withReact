# React Command Palette
A flexible, accessible command palette for React/Next.js applications, built with Tailwind CSS and Tabler Icons.
## Features
- 🎹 **Global Shortcut**: Toggle with `Ctrl+K` (Windows/Linux) or `Cmd+K` (Mac).
- 🔌 **Plug & Play**: Easy integration via `CommandProvider`.
- ⚡ **Dynamic Commands**: Register and unregister commands at runtime from any component.
- 🎨 **Themeable**: Built with Tailwind CSS.
- ♿ **Accessible**: Keyboard navigation support.
## Project Structure
Here's an overview of the project's file structure and the purpose of key directories:
```
src/
├── app/
│   ├── globals.css      # Global styles and Tailwind directives
│   ├── layout.tsx       # Root layout, wraps app with CommandProvider
│   └── page.tsx         # Home page
├── components/
│   ├── AppCommands.tsx  # Example component defining global app commands
│   └── CommandPalette/  # The core Command Palette component files
├── context/
│   └── CommandContext.tsx # Context provider for command state & logic
├── hooks/               # Custom hooks (e.g., useKeyPress)
└── stories/             # Storybook stories for UI testing
```
### Key Components
- **`CommandContext.tsx`**: The brain of the operation. It manages the `open`/`closed` state and the list of registered registered commands. It provides the `useCommandPalette` hook.
- **`AppCommands.tsx`**: A logical component that doesn't render anything visible but registers global commands (like "Go to Home", "Toggle Theme") when the app mounts.
- **`CommandPalette/`**: Contains the UI for the modal, search input, and command list.
## Installation
This project is built with [Next.js](https://nextjs.org/).
1. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```

3. Start Storybook (Component Development):
   ```bash
   npm run storybook
   ```
   Open [http://localhost:6006](http://localhost:6006) to view your component library in isolation.

## Development & Testing

### 📚 Storybook
This project uses **Storybook** for UI development and testing. It allows you to build the `CommandPalette` component in isolation without needing to navigate the full app.

- **Stories Location**: `src/components/CommandPalette/` (Co-located with components)
- **Run Storybook**: `npm run storybook`
- **Build Static Storybook**: `npm run build-storybook`

Check out `src/components/CommandPalette/CommandPalette.stories.tsx` to see how the palette is mocked with different command sets.

## Usage
### 1. Wrap your application
Wrap your root layout or application component with `CommandProvider`:
```tsx
import { CommandProvider } from '@/context/CommandContext';
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CommandProvider>
          {children}
        </CommandProvider>
      </body>
    </html>
  );
}
```
### 2. Register Commands
Use the `useCommandPalette` hook to register commands from any component. The `AppCommands` component demonstrates this:
```tsx
import { useEffect } from 'react';
import { useCommandPalette } from '@/context/CommandContext';
import { IconHome } from '@tabler/icons-react';
export const MyComponent = () => {
    const { registerCommand } = useCommandPalette();
    useEffect(() => {
        const unregister = registerCommand({
            id: 'home',
            label: 'Go to Home',
            keywords: ['start', 'index'],
            action: () => console.log('Navigating home...'),
            icon: <IconHome />,
            shortcut: ['G', 'H']
        });
        // Cleanup on unmount
        return () => unregister();
    }, [registerCommand]);
    return null;
};
```
## Built With
- Next.js 15
- Tailwind CSS 4
- Tabler Icons