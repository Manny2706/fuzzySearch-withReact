export interface Command {
    id: string;
    label: string;
    description?: string;
    icon?: React.ReactNode;
    keywords?: string[];
    shortcut?: string[]; // e.g. ["Ctrl", "P"]

    /**
     * Action to execute.
     * If returns a list of commands, it enters that submenu (parameterized).
     */
    action?: () => void | Promise<void> | Command[] | Promise<Command[]>;

    /**
     * If true, this command just opens a submenu defined in `subCommands` 
     * (static structure).
     */
    subCommands?: Command[];
}
