
"use client";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start text-center sm:text-left">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
          Command Palette
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-md">
          A purely accessible, accessible, and fast command palette built from scratch.
        </p>

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <div className="px-6 py-3 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 flex items-center gap-3 shadow-sm">
            <span className="text-sm font-medium">Press</span>
            <kbd className="bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded text-sm text-gray-700 dark:text-gray-300 font-mono">
              Ctrl
            </kbd>
            <span className="text-sm text-gray-400">+</span>
            <kbd className="bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded text-sm text-gray-700 dark:text-gray-300 font-mono">
              K
            </kbd>
            <span className="text-sm font-medium">to start</span>
          </div>
        </div>

        <div className="text-sm text-gray-500 mt-8">
          Try commands like <strong>"Theme"</strong>, <strong>"Docs"</strong>, or <strong>"Async"</strong>.
        </div>
      </main>
    </div>
  );
}
